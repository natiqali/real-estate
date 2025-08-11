import mongoose, { Schema, Document } from 'mongoose'

export interface IMessage extends Document {
  sender: mongoose.Types.ObjectId
  receiver: mongoose.Types.ObjectId
  property?: mongoose.Types.ObjectId
  content: string
  messageType: 'text' | 'image' | 'file' | 'location'
  isRead: boolean
  readAt?: Date
  attachments?: string[]
  createdAt: Date
  updatedAt: Date
}

const messageSchema = new Schema<IMessage>({
  sender: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Sender is required'],
  },
  receiver: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Receiver is required'],
  },
  property: {
    type: Schema.Types.ObjectId,
    ref: 'Property',
  },
  content: {
    type: String,
    required: [true, 'Message content is required'],
    maxlength: [1000, 'Message cannot exceed 1000 characters'],
  },
  messageType: {
    type: String,
    enum: ['text', 'image', 'file', 'location'],
    default: 'text',
  },
  isRead: {
    type: Boolean,
    default: false,
  },
  readAt: {
    type: Date,
  },
  attachments: [{
    type: String,
  }],
}, {
  timestamps: true,
})

// Create indexes for better query performance
messageSchema.index({ sender: 1, receiver: 1 })
messageSchema.index({ receiver: 1, isRead: 1 })
messageSchema.index({ createdAt: -1 })

export default mongoose.models.Message || mongoose.model<IMessage>('Message', messageSchema)
