import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Create categories
  const categories = await Promise.all([
    prisma.category.create({
      data: {
        name: 'Adventure',
        slug: 'adventure',
        description: 'Thrilling adventures and outdoor activities',
        image: '/images/categories/adventure.jpg',
      },
    }),
    prisma.category.create({
      data: {
        name: 'Cultural',
        slug: 'cultural',
        description: 'Immerse yourself in local cultures and traditions',
        image: '/images/categories/cultural.jpg',
      },
    }),
    prisma.category.create({
      data: {
        name: 'Wildlife',
        slug: 'wildlife',
        description: 'Experience amazing wildlife and nature',
        image: '/images/categories/wildlife.jpg',
      },
    }),
    prisma.category.create({
      data: {
        name: 'Beach & Islands',
        slug: 'beach-islands',
        description: 'Relax on beautiful beaches and tropical islands',
        image: '/images/categories/beach.jpg',
      },
    }),
    prisma.category.create({
      data: {
        name: 'City Breaks',
        slug: 'city-breaks',
        description: 'Explore vibrant cities and urban destinations',
        image: '/images/categories/city.jpg',
      },
    }),
  ]);

  // Create destinations
  const destinations = await Promise.all([
    prisma.destination.create({
      data: {
        name: 'Bali',
        slug: 'bali',
        country: 'Indonesia',
        continent: 'Asia',
        description: 'Tropical paradise with stunning beaches and rich culture',
        image: '/images/destinations/bali.jpg',
        latitude: -8.3405,
        longitude: 115.0920,
      },
    }),
    prisma.destination.create({
      data: {
        name: 'Tokyo',
        slug: 'tokyo',
        country: 'Japan',
        continent: 'Asia',
        description: 'Modern metropolis blending tradition with innovation',
        image: '/images/destinations/tokyo.jpg',
        latitude: 35.6762,
        longitude: 139.6503,
      },
    }),
    prisma.destination.create({
      data: {
        name: 'Paris',
        slug: 'paris',
        country: 'France',
        continent: 'Europe',
        description: 'The City of Light with iconic landmarks and culture',
        image: '/images/destinations/paris.jpg',
        latitude: 48.8566,
        longitude: 2.3522,
      },
    }),
    prisma.destination.create({
      data: {
        name: 'Machu Picchu',
        slug: 'machu-picchu',
        country: 'Peru',
        continent: 'South America',
        description: 'Ancient Incan citadel high in the Andes Mountains',
        image: '/images/destinations/machu-picchu.jpg',
        latitude: -13.1631,
        longitude: -72.5450,
      },
    }),
    prisma.destination.create({
      data: {
        name: 'Serengeti',
        slug: 'serengeti',
        country: 'Tanzania',
        continent: 'Africa',
        description: 'Vast plains teeming with wildlife and the Great Migration',
        image: '/images/destinations/serengeti.jpg',
        latitude: -2.3333,
        longitude: 34.8333,
      },
    }),
  ]);

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 12);
  const adminUser = await prisma.user.create({
    data: {
      name: 'Admin User',
      email: 'admin@travelexplorer.com',
      role: 'ADMIN',
      emailVerified: new Date(),
    },
  });

  // Create sample tours
  const tours = await Promise.all([
    prisma.tour.create({
      data: {
        title: 'Bali Ultimate Adventure',
        slug: 'bali-ultimate-adventure',
        description: 'Experience the best of Bali with this comprehensive adventure tour. Visit ancient temples, trek through rice terraces, snorkel in crystal-clear waters, and immerse yourself in Balinese culture. This 7-day journey covers all the highlights of this tropical paradise.',
        shortDescription: 'Experience the best of Bali with temples, rice terraces, and crystal-clear waters',
        price: 1299.00,
        originalPrice: 1599.00,
        duration: 7,
        maxGroupSize: 12,
        difficulty: 'MODERATE',
        startDates: [
          new Date('2024-03-15'),
          new Date('2024-04-12'),
          new Date('2024-05-10'),
        ],
        images: [
          '/images/tours/bali-1.jpg',
          '/images/tours/bali-2.jpg',
          '/images/tours/bali-3.jpg',
        ],
        coverImage: '/images/tours/bali-cover.jpg',
        featured: true,
        startLocation: 'Denpasar, Bali',
        highlights: [
          'Visit iconic Tanah Lot Temple',
          'Trek through Jatiluwih Rice Terraces',
          'Snorkeling at Blue Lagoon',
          'Traditional Balinese cooking class',
          'Sunrise at Mount Batur',
        ],
        included: [
          'Accommodation (6 nights)',
          'All meals',
          'Professional guide',
          'Transportation',
          'Entry fees',
        ],
        excluded: [
          'International flights',
          'Travel insurance',
          'Personal expenses',
          'Tips',
        ],
        categoryId: categories[0].id, // Adventure
        destinationId: destinations[0].id, // Bali
        metaTitle: 'Bali Ultimate Adventure - 7 Days Tour',
        metaDescription: 'Discover Bali\'s beauty with our 7-day adventure tour including temples, rice terraces, and cultural experiences.',
      },
    }),
    prisma.tour.create({
      data: {
        title: 'Tokyo Cultural Discovery',
        slug: 'tokyo-cultural-discovery',
        description: 'Dive deep into Tokyo\'s rich culture and modern marvels. Visit ancient temples, experience traditional tea ceremonies, explore bustling markets, and discover the latest technology. This 5-day tour offers the perfect blend of old and new Japan.',
        shortDescription: 'Explore Tokyo\'s blend of ancient traditions and modern innovation',
        price: 899.00,
        duration: 5,
        maxGroupSize: 8,
        difficulty: 'EASY',
        startDates: [
          new Date('2024-03-20'),
          new Date('2024-04-17'),
          new Date('2024-05-15'),
        ],
        images: [
          '/images/tours/tokyo-1.jpg',
          '/images/tours/tokyo-2.jpg',
          '/images/tours/tokyo-3.jpg',
        ],
        coverImage: '/images/tours/tokyo-cover.jpg',
        featured: true,
        startLocation: 'Tokyo, Japan',
        highlights: [
          'Visit Senso-ji Temple',
          'Traditional tea ceremony',
          'Explore Shibuya Crossing',
          'Tsukiji Fish Market tour',
          'Imperial Palace gardens',
        ],
        included: [
          'Accommodation (4 nights)',
          'Daily breakfast',
          'Professional guide',
          'Public transportation pass',
          'Entry fees',
        ],
        excluded: [
          'International flights',
          'Lunch and dinner',
          'Travel insurance',
          'Personal expenses',
        ],
        categoryId: categories[1].id, // Cultural
        destinationId: destinations[1].id, // Tokyo
        metaTitle: 'Tokyo Cultural Discovery - 5 Days Tour',
        metaDescription: 'Experience Tokyo\'s culture with temple visits, tea ceremonies, and modern attractions in this 5-day tour.',
      },
    }),
    prisma.tour.create({
      data: {
        title: 'Serengeti Safari Experience',
        slug: 'serengeti-safari-experience',
        description: 'Witness the incredible wildlife of the Serengeti National Park. This 6-day safari takes you through the heart of Tanzania\'s most famous park, where you\'ll see lions, elephants, zebras, and if you\'re lucky, the Great Migration.',
        shortDescription: 'Witness incredible wildlife and the Great Migration in Tanzania',
        price: 2299.00,
        duration: 6,
        maxGroupSize: 6,
        difficulty: 'MODERATE',
        startDates: [
          new Date('2024-06-01'),
          new Date('2024-07-15'),
          new Date('2024-08-10'),
        ],
        images: [
          '/images/tours/serengeti-1.jpg',
          '/images/tours/serengeti-2.jpg',
          '/images/tours/serengeti-3.jpg',
        ],
        coverImage: '/images/tours/serengeti-cover.jpg',
        featured: true,
        startLocation: 'Arusha, Tanzania',
        highlights: [
          'Big Five game viewing',
          'Great Migration (seasonal)',
          'Olduvai Gorge visit',
          'Maasai village experience',
          'Hot air balloon safari (optional)',
        ],
        included: [
          'Accommodation (5 nights)',
          'All meals',
          'Professional safari guide',
          '4WD safari vehicle',
          'Park fees',
        ],
        excluded: [
          'International flights',
          'Visa fees',
          'Travel insurance',
          'Hot air balloon safari',
          'Tips',
        ],
        categoryId: categories[2].id, // Wildlife
        destinationId: destinations[4].id, // Serengeti
        metaTitle: 'Serengeti Safari Experience - 6 Days',
        metaDescription: 'Experience the Serengeti\'s wildlife with our 6-day safari including Big Five viewing and Great Migration.',
      },
    }),
  ]);

  console.log('Database seeded successfully!');
  console.log(`Created ${categories.length} categories`);
  console.log(`Created ${destinations.length} destinations`);
  console.log(`Created ${tours.length} tours`);
  console.log(`Created admin user: ${adminUser.email}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });