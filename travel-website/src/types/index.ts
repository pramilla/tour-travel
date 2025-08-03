import type { User, Tour, Booking, Review, Category, Destination } from '@prisma/client';

export type { User, Tour, Booking, Review, Category, Destination };

export interface TourWithDetails extends Tour {
  category: Category;
  destination: Destination;
  reviews: Review[];
  _count: {
    reviews: number;
    bookings: number;
  };
  avgRating: number;
}

export interface BookingWithDetails extends Booking {
  tour: TourWithDetails;
  user: User;
}

export interface ReviewWithUser extends Review {
  user: Pick<User, 'id' | 'name' | 'image'>;
}

export interface SearchFilters {
  category?: string;
  destination?: string;
  priceMin?: number;
  priceMax?: number;
  duration?: number;
  difficulty?: string;
  startDate?: Date;
  featured?: boolean;
}

export interface PaginationInfo {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface ApiResponse<T> {
  data: T;
  pagination?: PaginationInfo;
  message?: string;
  success: boolean;
}