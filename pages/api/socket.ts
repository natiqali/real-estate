import { Server as NetServer } from 'http'
import { NextApiRequest, NextApiResponse } from 'next'
import { Server as ServerIO } from 'socket.io'
import dbConnect from '@/lib/mongodb'
import Message from '@/models/Message'
import User from '@/models/User'

export const config = {
  api: {
    bodyParser: false,
  },
}

interface NextApiResponseServerIO extends NextApiResponse {
  socket: {
    server: NetServer & {
      io: ServerIO
    }
  }
}

const SocketHandler = (req: NextApiRequest, res: NextApiResponseServerIO) => {
  if (res.socket.server.io) {
    console.log('Socket is already running')
    res.end()
    return
  }

  console.log('Setting up socket')
  const io = new ServerIO(res.socket.server)
  res.socket.server.io = io

  io.on('connection', (socket) => {
    console.log('User connected:', socket.id)

    // Join user to their personal room
    socket.on('join', (userId: string) => {
      socket.join(`user_${userId}`)
      console.log(`User ${userId} joined their room`)
    })

    // Handle new message
    socket.on('send_message', async (data) => {
      try {
        await dbConnect()

        const { senderId, receiverId, content, propertyId, messageType = 'text' } = data

        // Save message to database
        const message = new Message({
          sender: senderId,
          receiver: receiverId,
          content,
          property: propertyId,
          messageType,
        })

        await message.save()

        // Populate sender and receiver info
        const populatedMessage = await Message.findById(message._id)
          .populate('sender', 'name avatar')
          .populate('receiver', 'name avatar')
          .populate('property', 'title images')

        // Emit to receiver
        io.to(`user_${receiverId}`).emit('new_message', populatedMessage)

        // Emit back to sender for confirmation
        socket.emit('message_sent', populatedMessage)

        console.log('Message sent:', message._id)
      } catch (error) {
        console.error('Error sending message:', error)
        socket.emit('message_error', { error: 'Failed to send message' })
      }
    })

    // Handle message read status
    socket.on('mark_read', async (messageId: string) => {
      try {
        await dbConnect()

        await Message.findByIdAndUpdate(messageId, {
          isRead: true,
          readAt: new Date(),
        })

        socket.emit('message_read', { messageId })
      } catch (error) {
        console.error('Error marking message as read:', error)
      }
    })

    // Handle typing indicator
    socket.on('typing_start', (data) => {
      const { senderId, receiverId, propertyId } = data
      io.to(`user_${receiverId}`).emit('user_typing', {
        senderId,
        propertyId,
        isTyping: true,
      })
    })

    socket.on('typing_stop', (data) => {
      const { senderId, receiverId, propertyId } = data
      io.to(`user_${receiverId}`).emit('user_typing', {
        senderId,
        propertyId,
        isTyping: false,
      })
    })

    // Handle property view
    socket.on('property_view', async (propertyId: string) => {
      try {
        await dbConnect()

        // Increment view count
        await Message.findByIdAndUpdate(propertyId, {
          $inc: { views: 1 },
        })

        console.log('Property view recorded:', propertyId)
      } catch (error) {
        console.error('Error recording property view:', error)
      }
    })

    // Handle user online status
    socket.on('user_online', (userId: string) => {
      socket.broadcast.emit('user_status', {
        userId,
        status: 'online',
      })
    })

    socket.on('user_offline', (userId: string) => {
      socket.broadcast.emit('user_status', {
        userId,
        status: 'offline',
      })
    })

    // Handle disconnection
    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id)
    })
  })

  res.end()
}

export default SocketHandler
