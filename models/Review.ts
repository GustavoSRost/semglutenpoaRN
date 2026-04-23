// models/Review.ts

export interface ReviewDTO {
  id: string;
  restaurant_id: string;
  user_id: string;
  rating: number;
  body: string | null;
  visited_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Review {
  id: string;
  restaurantId: string;
  userId: string;
  rating: number;
  body: string | null;
  visitedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ReviewInsert {
  restaurant_id: string;
  user_id: string;
  rating: number;
  body?: string | null;
  visited_at?: string | null;
}

export function reviewFromDTO(dto: ReviewDTO): Review {
  return {
    id: dto.id,
    restaurantId: dto.restaurant_id,
    userId: dto.user_id,
    rating: dto.rating,
    body: dto.body,
    visitedAt: dto.visited_at,
    createdAt: dto.created_at,
    updatedAt: dto.updated_at,
  };
}
