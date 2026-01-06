
export interface Movie {
  id: string;
  title: string;
  poster: string;
  backdrop: string;
  rating: number;
  genre: string[];
  duration: string;
  description: string;
  releaseDate: string;
  showtimes: string[];
}

export interface Seat {
  id: string;
  row: string;
  number: number;
  type: 'standard' | 'premium' | 'vip';
  price: number;
  isOccupied: boolean;
}

export interface Booking {
  movieId: string;
  showtime: string;
  seats: string[];
  totalPrice: number;
  timestamp: number;
}

export interface AIRecommendation {
  movieTitle: string;
  reason: string;
  matchPercentage: number;
}
