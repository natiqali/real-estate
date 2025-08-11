# Real Estate Platform

A comprehensive real estate platform built with Next.js, MongoDB, and Socket.IO featuring property listings, advanced search filters, virtual tours, and real-time agent-client communication.

## 🚀 Features

### Core Features
- **Property Listings**: Browse and search through comprehensive property listings
- **Advanced Search Filters**: Filter by location, price, property type, bedrooms, and more
- **Virtual Tours**: 360° virtual tours and detailed photo galleries
- **Real-time Chat**: Socket.IO powered messaging between agents and clients
- **User Authentication**: Secure user registration and login system
- **Responsive Design**: Modern, mobile-first design with Tailwind CSS

### Advanced Features
- **Property Management**: Agents can manage their property listings
- **Favorites System**: Users can save and track favorite properties
- **View Analytics**: Track property views and engagement
- **Agent Profiles**: Detailed agent profiles with contact information
- **Interactive Maps**: Property location mapping with Mapbox integration
- **Image Gallery**: High-quality property image galleries with navigation

## 🛠️ Tech Stack

### Frontend
- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Smooth animations and transitions
- **React Query**: Server state management
- **Socket.IO Client**: Real-time communication

### Backend
- **Node.js**: JavaScript runtime
- **MongoDB**: NoSQL database with Mongoose ODM
- **Socket.IO**: Real-time bidirectional communication
- **NextAuth.js**: Authentication system
- **JWT**: JSON Web Tokens for secure authentication

### Additional Libraries
- **Lucide React**: Beautiful icons
- **React Hook Form**: Form handling
- **React Hot Toast**: Toast notifications
- **Zustand**: State management

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd real-estate-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   # Database
   MONGODB_URI=mongodb://localhost:27017/real-estate-platform

   # NextAuth
   NEXTAUTH_SECRET=your-nextauth-secret-key-here
   NEXTAUTH_URL=http://localhost:3000

   # Cloudinary (for image uploads)
   CLOUDINARY_CLOUD_NAME=your-cloud-name
   CLOUDINARY_API_KEY=your-api-key
   CLOUDINARY_API_SECRET=your-api-secret

   # Mapbox (for maps)
   MAPBOX_ACCESS_TOKEN=your-mapbox-access-token

   # JWT
   JWT_SECRET=your-jwt-secret-key-here
   ```

4. **Set up MongoDB**
   - Install MongoDB locally or use MongoDB Atlas
   - Create a database named `real-estate-platform`
   - Update the `MONGODB_URI` in your `.env.local` file

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
real-estate-app/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/            # Reusable components
│   ├── Header.tsx         # Navigation header
│   ├── Footer.tsx         # Footer component
│   ├── PropertyCard.tsx   # Property display card
│   ├── SearchFilters.tsx  # Search and filter component
│   └── ChatWidget.tsx     # Real-time chat widget
├── lib/                   # Utility libraries
│   └── mongodb.ts         # MongoDB connection
├── models/                # Database models
│   ├── User.ts           # User model
│   ├── Property.ts       # Property model
│   └── Message.ts        # Message model
├── pages/                 # API routes (Socket.IO)
│   └── api/
│       └── socket.ts      # Socket.IO server
└── public/                # Static assets
```

## 🔧 Configuration

### MongoDB Setup
The application uses MongoDB with Mongoose for data modeling. The connection is handled in `lib/mongodb.ts` with connection pooling and caching.

### Socket.IO Configuration
Real-time communication is handled through Socket.IO. The server is set up in `pages/api/socket.ts` and handles:
- User connections and disconnections
- Real-time messaging
- Typing indicators
- Online/offline status

### Authentication
User authentication is implemented with JWT tokens and includes:
- User registration and login
- Password hashing with bcrypt
- Role-based access control (client, agent, admin)

## 🎨 Styling

The application uses Tailwind CSS with a custom design system:
- **Primary Colors**: Blue gradient theme
- **Components**: Pre-built component classes
- **Responsive**: Mobile-first responsive design
- **Animations**: Framer Motion for smooth transitions

## 📱 Features in Detail

### Property Search & Filters
- **Text Search**: Search by property title, description, or location
- **Advanced Filters**: 
  - Property type (house, apartment, condo, etc.)
  - Status (for sale, for rent, sold, rented)
  - Price range
  - Number of bedrooms/bathrooms
  - Location-based filtering
- **Quick Filters**: Pre-defined price ranges and property types

### Real-time Chat System
- **Instant Messaging**: Real-time communication between users
- **Typing Indicators**: Shows when someone is typing
- **Message History**: Persistent message storage
- **File Attachments**: Support for images and documents
- **Online Status**: Real-time online/offline indicators

### Property Management
- **CRUD Operations**: Create, read, update, delete properties
- **Image Management**: Multiple image uploads with Cloudinary
- **Virtual Tours**: 360° tour integration
- **Analytics**: View tracking and engagement metrics

## 🚀 Deployment

### Vercel Deployment
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Environment Variables for Production
```env
MONGODB_URI=your-production-mongodb-uri
NEXTAUTH_SECRET=your-production-secret
NEXTAUTH_URL=https://your-domain.com
CLOUDINARY_CLOUD_NAME=your-cloudinary-name
CLOUDINARY_API_KEY=your-cloudinary-key
CLOUDINARY_API_SECRET=your-cloudinary-secret
MAPBOX_ACCESS_TOKEN=your-mapbox-token
JWT_SECRET=your-jwt-secret
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:
1. Check the [Issues](https://github.com/your-repo/issues) page
2. Create a new issue with detailed information
3. Contact the development team

## 🔮 Future Enhancements

- **AI-Powered Recommendations**: Machine learning for property suggestions
- **Advanced Analytics**: Detailed property and user analytics
- **Mobile App**: React Native mobile application
- **Payment Integration**: Stripe integration for deposits and payments
- **Document Management**: Digital contract and document signing
- **Video Tours**: Live video tour scheduling
- **Multi-language Support**: Internationalization (i18n)

---

Built with ❤️ using Next.js, MongoDB, and Socket.IO
