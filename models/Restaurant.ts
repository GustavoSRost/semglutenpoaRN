// models/Restaurant.ts

// DTO: mirrors restaurants_nearby RPC return columns (snake_case = DB columns)
export interface RestaurantDTO {
  id: string;
  google_place_id: string;
  name: string;
  address: string | null;
  latitude: number;   // projected via ST_Y(location::geometry)
  longitude: number;  // projected via ST_X(location::geometry)
  phone: string | null;
  website: string | null;
  price_level: number | null;
  google_rating: number | null;
  is_dedicated_gf: boolean;
  has_gf_menu: boolean;
  has_gf_options: boolean;
  is_verified: boolean;
  distance_m: number | null;
  created_at: string;
  updated_at: string;
}

// Domain model: camelCase
export interface Restaurant {
  id: string;
  googlePlaceId: string;
  name: string;
  address: string | null;
  latitude: number;
  longitude: number;
  phone: string | null;
  website: string | null;
  priceLevel: number | null;
  googleRating: number | null;
  isDedicatedGF: boolean;
  hasGFMenu: boolean;
  hasGFOptions: boolean;
  isVerified: boolean;
  distanceMeters: number | null;
  createdAt: string;
  updatedAt: string;
}

export function restaurantFromDTO(dto: RestaurantDTO): Restaurant {
  return {
    id: dto.id,
    googlePlaceId: dto.google_place_id,
    name: dto.name,
    address: dto.address,
    latitude: dto.latitude,
    longitude: dto.longitude,
    phone: dto.phone,
    website: dto.website,
    priceLevel: dto.price_level,
    googleRating: dto.google_rating,
    isDedicatedGF: dto.is_dedicated_gf,
    hasGFMenu: dto.has_gf_menu,
    hasGFOptions: dto.has_gf_options,
    isVerified: dto.is_verified,
    distanceMeters: dto.distance_m,
    createdAt: dto.created_at,
    updatedAt: dto.updated_at,
  };
}
