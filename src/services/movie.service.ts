import type { Movie, Episode, Genre } from '../types';

export const movieService = {
  getMovies: async () => {
    // Implementation will be added later
    return [] as Movie[];
  },

  getMovieById: async (id: string) => {
    // Implementation will be added later
    return {} as Movie;
  },

  getEpisodesByMovieId: async (movieId: string) => {
    // Implementation will be added later
    return [] as Episode[];
  },

  getEpisodeById: async (id: string) => {
    // Implementation will be added later
    return {} as Episode;
  },

  getGenres: async () => {
    // Implementation will be added later
    return [] as Genre[];
  },

  getMoviesByGenre: async (genreId: string) => {
    // Implementation will be added later
    return [] as Movie[];
  },

  searchMovies: async (query: string) => {
    // Implementation will be added later
    return [] as Movie[];
  },
};
