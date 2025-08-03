# TravelExplorer - Tour & Travel Website

A modern, full-stack travel website built with Next.js 14, TypeScript, Tailwind CSS, and Prisma. Discover amazing tours and travel experiences around the world.

## 🌟 Features

### Phase 1 (Foundation) - ✅ Completed
- ✅ Next.js 14 project setup with TypeScript
- ✅ Complete folder structure
- ✅ Database schema with Prisma
- ✅ UI component library (Button, Input, Card, etc.)
- ✅ Layout components (Header, Footer)
- ✅ Beautiful homepage with hero section
- ✅ Responsive design with Tailwind CSS

### Upcoming Features
- 🔲 NextAuth.js authentication system
- 🔲 Tour listing and detail pages
- 🔲 Search and filtering system
- 🔲 User registration and profiles
- 🔲 Booking system
- 🔲 Payment integration with Stripe
- 🔲 Admin dashboard
- 🔲 Review and rating system
- 🔲 Email notifications

## 🛠️ Tech Stack

- **Frontend:** Next.js 14, React, TypeScript
- **Styling:** Tailwind CSS, CSS Modules
- **Database:** PostgreSQL with Prisma ORM
- **Authentication:** NextAuth.js
- **Payments:** Stripe
- **File Upload:** Cloudinary
- **Icons:** Lucide React
- **UI Components:** Radix UI

## 📁 Project Structure

```
travel-website/
├── src/
│   ├── app/                    # Next.js App Router
│   ├── components/             # Reusable components
│   │   ├── ui/                # Basic UI components
│   │   ├── layout/            # Layout components
│   │   ├── tour/              # Tour-specific components
│   │   └── ...
│   ├── lib/                   # Utility libraries
│   ├── hooks/                 # Custom React hooks
│   ├── types/                 # TypeScript definitions
│   └── utils/                 # Helper functions
├── prisma/                    # Database schema & migrations
├── public/                    # Static assets
└── docs/                      # Documentation
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- PostgreSQL database
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd travel-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Fill in your environment variables:
   - Database URL
   - NextAuth secret
   - OAuth provider credentials
   - Stripe keys
   - Cloudinary credentials

4. **Set up the database**
   ```bash
   # Generate Prisma client
   npx prisma generate
   
   # Run migrations
   npx prisma migrate dev
   
   # Seed the database (optional)
   npm run db:seed
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📊 Database Schema

The application uses a comprehensive database schema with the following main entities:

- **Users** - User accounts with authentication
- **Tours** - Tour packages with details, pricing, and availability
- **Categories** - Tour categories (Adventure, Cultural, Wildlife, etc.)
- **Destinations** - Geographic destinations
- **Bookings** - User tour bookings with payment info
- **Reviews** - User reviews and ratings
- **Favorites** - User saved tours

## 🎨 UI Components

The project includes a comprehensive UI component library:

- **Basic Components:** Button, Input, Card, Modal
- **Layout Components:** Header, Footer, Navigation
- **Tour Components:** TourCard, TourGrid, PricingCard
- **Booking Components:** BookingForm, PaymentForm
- **Review Components:** ReviewList, RatingStars

## 🔧 Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Database
npm run db:push      # Push schema changes
npm run db:migrate   # Run migrations
npm run db:seed      # Seed database
npm run db:studio    # Open Prisma Studio
```

## 🌍 Environment Variables

Create a `.env.local` file with the following variables:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/traveldb"

# NextAuth.js
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-nextauth-secret

# OAuth Providers
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Stripe
STRIPE_PUBLISHABLE_KEY=pk_test_your-stripe-key
STRIPE_SECRET_KEY=sk_test_your-stripe-secret

# Cloudinary
CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

## 📱 Responsive Design

The website is fully responsive and optimized for:
- Desktop (1920px+)
- Laptop (1024px+)
- Tablet (768px+)
- Mobile (320px+)

## 🎯 Current Status

**Phase 1 Foundation** is complete with:
- Project setup and configuration
- Database schema design
- Basic UI components
- Homepage with hero section
- Responsive layout components

**Next Phase** will focus on:
- Authentication system
- Tour listing pages
- Search functionality
- User profiles

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🔗 Links

- [Live Demo](#) (Coming soon)
- [API Documentation](docs/api.md)
- [Database Schema](docs/database.md)
- [Deployment Guide](docs/deployment.md)

---

Built with ❤️ using Next.js 14 and modern web technologies.