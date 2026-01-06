
import { Movie } from './types';

export const MOVIES: Movie[] = [
  {
    id: '1',
    title: 'Interstellar: Origins',
    poster: 'https://picsum.photos/id/10/400/600',
    backdrop: 'https://picsum.photos/id/10/1200/600',
    rating: 8.9,
    genre: ['Sci-Fi', 'Drama'],
    duration: '2h 49m',
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
    releaseDate: '2024-12-01',
    showtimes: ['10:00 AM', '1:30 PM', '4:45 PM', '8:00 PM', '11:15 PM']
  },
  {
    id: '2',
    title: 'The Silent Horizon',
    poster: 'https://picsum.photos/id/20/400/600',
    backdrop: 'https://picsum.photos/id/20/1200/600',
    rating: 7.5,
    genre: ['Thriller', 'Mystery'],
    duration: '1h 55m',
    description: 'In a world where sound is the enemy, a family survives by maintaining absolute silence.',
    releaseDate: '2024-11-15',
    showtimes: ['11:30 AM', '2:00 PM', '6:15 PM', '9:30 PM']
  },
  {
    id: '3',
    title: 'Neon Nights',
    poster: 'https://picsum.photos/id/30/400/600',
    backdrop: 'https://picsum.photos/id/30/1200/600',
    rating: 8.2,
    genre: ['Action', 'Cyberpunk'],
    duration: '2h 10m',
    description: 'A renegade hacker discovers a conspiracy that could bring down the entire virtual world.',
    releaseDate: '2024-12-10',
    showtimes: ['12:45 PM', '4:00 PM', '7:30 PM', '10:45 PM']
  },
  {
    id: '4',
    title: 'Pastel Dreams',
    poster: 'https://picsum.photos/id/40/400/600',
    backdrop: 'https://picsum.photos/id/40/1200/600',
    rating: 7.1,
    genre: ['Romance', 'Fantasy'],
    duration: '1h 40m',
    description: 'Two souls find each other across parallel dimensions in this heart-warming tale.',
    releaseDate: '2024-11-20',
    showtimes: ['11:00 AM', '3:15 PM', '5:45 PM', '8:30 PM']
  }
];

export const GENRES = ['All', 'Action', 'Sci-Fi', 'Drama', 'Thriller', 'Mystery', 'Cyberpunk', 'Romance', 'Fantasy'];
