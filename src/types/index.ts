export interface User {
  id: string;
  email: string;
  name: string;
  password: string;
  role: Role;
  createdAt: Date;
  updatedAt: Date;
}

export interface Movie {
  id: string;
  title: string;
  description: string | null;
  releaseDate: Date | null;
  duration: number | null;
  posterUrl: string | null;
  trailerUrl: string | null;
  rating: number | null;
  views: number;
  isFeatured: boolean;
  createdAt: Date;
  updatedAt: Date;
  genres: Genre[];
  episodes: Episode[];
}

export interface Genre {
  id: string;
  name: string;
  description: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Episode {
  id: string;
  title: string;
  description: string | null;
  episodeNumber: number;
  seasonNumber: number;
  videoUrl: string;
  duration: number;
  thumbnailUrl: string | null;
  views: number;
  isPublic: boolean;
  releaseDate: Date;
  createdAt: Date;
  updatedAt: Date;
  movieId: string;
  movie: Movie;
}

export interface View {
  id: string;
  userId: string;
  episodeId: string;
  watchedAt: Date;
  user: User;
  episode: Episode;
}

export type Role = 'USER' | 'ADMIN';
