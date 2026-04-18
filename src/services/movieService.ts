import { Movie, Genre } from '../types';

export const GENRES: Genre[] = [
  'Action', 'Adventure', 'Animation', 'Comedy', 'Drama', 'Horror', 'Romance', 'Sci-Fi', 'Thriller'
];

export const MOCK_MOVIES: Movie[] = [
  {
    id: '1',
    title: 'NTWALI-COMING FROM HOME: Across the Spider-Verse',
    originalTitle: 'Spider-Man Vuba Vuba',
    description: 'Miles Morales returns for the next chapter of the Oscar-winning Spider-Verse saga, an epic adventure that will transport Brooklyn\'s full-time, friendly neighborhood Spider-Man across the Multiverse to join forces with Gwen Stacy and a new team of Spider-People.',
    year: 2023,
    ratingCount: 1250,
    ratingAverage: 4.9,
    genres: ['Animation', 'Action', 'Adventure'],
    posterUrl: 'https://wallpapers.com/images/high/animation-movies-1920-x-1178-wallpaper-qv5l98diz1f1nqey.webp',
    bannerUrl: 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?q=80&w=2070&auto=format&fit=crop',
    duration: '2h 20m',
    type: 'movie',
    isTranslated: true,
    isPopular: true,
    isNew: true
  },
  {
    id: '2',
    title: 'Deadpool & Wolverine',
    originalTitle: 'Gasumbahaza Deadpool na Wolverine',
    description: 'A listless Wade Wilson toils in civilian life. His days as the morally flexible mercenary, Deadpool, behind him. When his homeworld faces an existential threat, Wade must reluctantly suit-up again with an even more reluctant… reluctant? Reluctanter? He must convince a reluctant Wolverine to—fuck. Just watch it.',
    year: 2024,
    ratingCount: 5400,
    ratingAverage: 4.8,
    genres: ['Action', 'Comedy', 'Sci-Fi'],
    posterUrl: 'https://wallpapers.com/wallpapers/action-p2ltnz1ekfzpgt74.html',
    bannerUrl: 'https://images.unsplash.com/photo-1533488765986-dfa2a9939acd?q=80&w=2074&auto=format&fit=crop',
    duration: '2h 7m',
    type: 'movie',
    isTranslated: true,
    isPopular: true,
    isNew: true
  },
  {
    id: '3',
    title: 'Oppenheimer',
    description: 'The story of J. Robert Oppenheimer\'s role in the development of the atomic bomb.',
    year: 2023,
    ratingCount: 8900,
    ratingAverage: 4.7,
    genres: ['Drama', 'Thriller'],
    posterUrl: 'https://wallpapers.com/wallpapers/korean-drama-big-boss-dots-eambncmixxy7zucc.html',
    bannerUrl: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=2059&auto=format&fit=crop',
    duration: '3h 0m',
    type: 'movie',
    isTranslated: false,
    isPopular: true,
    isNew: false
  },
  {
    id: '4',
    title: 'The Dark Knight',
    description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
    year: 2008,
    ratingCount: 2800000,
    ratingAverage: 4.9,
    genres: ['Action', 'Drama', 'Thriller'],
    posterUrl: 'https://wallpapers.com/wallpapers/korean-drama-hotel-staff-p9iuhzeasd367f4e.html',
    bannerUrl: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=1976&auto=format&fit=crop',
    duration: '2h 32m',
    type: 'movie',
    isTranslated: true,
    isPopular: true,
    isNew: false
  },
  {
    id: '5',
    title: 'Dune: Part Two',
    description: 'Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.',
    year: 2024,
    ratingCount: 4200,
    ratingAverage: 4.9,
    genres: ['Action', 'Adventure', 'Sci-Fi'],
    posterUrl: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=2072&auto=format&fit=crop',
    bannerUrl: 'https://images.unsplash.com/photo-1542281286-9e0a16bb7366?q=80&w=2070&auto=format&fit=crop',
    duration: '2h 46m',
    type: 'movie',
    isTranslated: false,
    isPopular: true,
    isNew: true
  },
  {
    id: '15',
    title: 'Extraction 2',
    description: 'Tyler Rake must rescue the family of a ruthless Georgian gangster from the prison where they are being held.',
    year: 2023,
    ratingAverage: 4.4,
    ratingCount: 3000,
    genres: ['Action', 'Thriller'],
    posterUrl: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=2070&auto=format&fit=crop',
    bannerUrl: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=2025&auto=format&fit=crop',
    duration: '2h 3m',
    type: 'movie',
    isTranslated: true
  }
];

export const movieService = {
  getNewReleases: () => MOCK_MOVIES.filter(m => m.isNew),
  getPopular: () => MOCK_MOVIES.filter(m => m.isPopular),
  getByGenre: (genre: Genre) => MOCK_MOVIES.filter(m => m.genres.includes(genre)),
  searchMovies: (query: string) => 
    MOCK_MOVIES.filter(m => 
      m.title.toLowerCase().includes(query.toLowerCase()) || 
      m.originalTitle?.toLowerCase().includes(query.toLowerCase())
    )
};
