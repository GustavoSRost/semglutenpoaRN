// services/SupabaseService.ts

import {supabase} from '../lib/supabase';
import {
  Restaurant,
  RestaurantDTO,
  restaurantFromDTO,
} from '../models/Restaurant';
import {Review, ReviewDTO, ReviewInsert, reviewFromDTO} from '../models/Review';
import {
  UserProfile,
  UserProfileDTO,
  UserProfileUpdate,
  userProfileFromDTO,
} from '../models/UserProfile';
import {GOOGLE_PLACES_CACHE_FUNCTION_NAME} from '../config';

class SupabaseService {
  // ── Auth ──────────────────────────────────────────────────────────────────

  async signInWithEmail(email: string, password: string) {
    const {data, error} = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
    return data.session!;
  }

  async signUpWithEmail(
    email: string,
    password: string,
    displayName: string,
  ) {
    const {data, error} = await supabase.auth.signUp({
      email,
      password,
      options: {data: {full_name: displayName}},
    });
    if (error) throw error;
    return data;
  }

  async signInWithApple(idToken: string, rawNonce: string) {
    const {data, error} = await supabase.auth.signInWithIdToken({
      provider: 'apple',
      token: idToken,
      nonce: rawNonce,
    });
    if (error) throw error;
    return data.session!;
  }

  async signOut() {
    const {error} = await supabase.auth.signOut();
    if (error) throw error;
  }

  async getCurrentSession() {
    const {data} = await supabase.auth.getSession();
    return data.session;
  }

  // ── Profile ───────────────────────────────────────────────────────────────

  async fetchProfile(userId: string): Promise<UserProfile> {
    const {data, error} = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    if (error) throw error;
    return userProfileFromDTO(data as UserProfileDTO);
  }

  async updateProfile(userId: string, update: UserProfileUpdate): Promise<void> {
    const {error} = await supabase
      .from('profiles')
      .update(update)
      .eq('id', userId);
    if (error) throw error;
  }

  // ── Restaurants ───────────────────────────────────────────────────────────

  async fetchNearby(
    lat: number,
    lng: number,
    radiusM = 5000,
  ): Promise<Restaurant[]> {
    const {data, error} = await supabase.rpc('restaurants_nearby', {
      lat,
      lng,
      radius_m: radiusM,
    });
    if (error) throw error;
    return (data as RestaurantDTO[]).map(restaurantFromDTO);
  }

  // ── Reviews ───────────────────────────────────────────────────────────────

  async fetchReviews(restaurantId: string): Promise<Review[]> {
    const {data, error} = await supabase
      .from('reviews')
      .select('*')
      .eq('restaurant_id', restaurantId)
      .order('created_at', {ascending: false});
    if (error) throw error;
    return (data as ReviewDTO[]).map(reviewFromDTO);
  }

  async insertReview(insert: ReviewInsert): Promise<Review> {
    const {data, error} = await supabase
      .from('reviews')
      .insert(insert)
      .select()
      .single();
    if (error) throw error;
    return reviewFromDTO(data as ReviewDTO);
  }

  async deleteReview(id: string): Promise<void> {
    const {error} = await supabase.from('reviews').delete().eq('id', id);
    if (error) throw error;
  }

  // ── Favorites ─────────────────────────────────────────────────────────────

  async fetchFavoriteIds(userId: string): Promise<string[]> {
    const {data, error} = await supabase
      .from('favorites')
      .select('restaurant_id')
      .eq('user_id', userId);
    if (error) throw error;
    return (data as {restaurant_id: string}[]).map(r => r.restaurant_id);
  }

  async addFavorite(userId: string, restaurantId: string): Promise<void> {
    const {error} = await supabase
      .from('favorites')
      .insert({user_id: userId, restaurant_id: restaurantId});
    if (error) throw error;
  }

  async removeFavorite(userId: string, restaurantId: string): Promise<void> {
    const {error} = await supabase
      .from('favorites')
      .delete()
      .eq('user_id', userId)
      .eq('restaurant_id', restaurantId);
    if (error) throw error;
  }

  // ── Google Places cache ───────────────────────────────────────────────────

  async fetchPlacesCache(placeId: string): Promise<unknown> {
    const {data, error} = await supabase.functions.invoke(
      GOOGLE_PLACES_CACHE_FUNCTION_NAME,
      {body: {place_id: placeId}},
    );
    if (error) throw error;
    return data;
  }

  // ── Account deletion (TODO) ───────────────────────────────────────────────

  async deleteAccount(): Promise<void> {
    // TODO: invoke `delete-account` Edge Function when implemented
    throw new Error('Not implemented');
  }
}

export const supabaseService = new SupabaseService();
