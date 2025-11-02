# MovieFlix - Movie Discovery App

A modern, cross-platform mobile application built with React Native and Expo for discovering and managing your favorite movies. The app integrates with The Movie Database (TMDB) API to provide users with access to a vast collection of movies, detailed information, and personalized watch lists.

## Features

### 🎬 Movie Browsing

- **Home Screen**: Browse latest and popular movies in a beautiful grid layout
- **Movie Cards**: View movie posters, titles, ratings, and release years
- **Responsive Design**: Optimized for mobile devices with NativeWind styling

### 🔍 Search Functionality

- **Real-time Search**: Search movies with debounced input (500ms delay)
- **Search Results**: Display search results in a 3-column grid
- **Empty States**: User-friendly messages when no results are found

### 📱 Movie Details

- **Comprehensive Information**: View detailed movie information including:
  - Movie backdrop/poster
  - Title, release date, and runtime
  - Rating and vote count
  - Overview and genres
  - Budget and revenue
  - Production companies
- **Save to Watch Later**: Save movies directly from the details page
- **Toggle Save State**: Button dynamically changes based on save status

### 💾 Save & Watch Later

- **Save Movies**: Add movies to your personal watch list
- **Persistent Storage**: Movies are saved locally using AsyncStorage
- **Saved Movies Screen**: View all your saved movies in a dedicated tab
- **Remove Movies**: Easy removal from saved list with a single tap
- **Duplicate Prevention**: Automatically prevents saving the same movie twice
- **Auto-refresh**: Saved list refreshes when navigating to the screen

### 👤 User Profile

- **Profile Page**: View user information including:
  - Profile avatar
  - Email address
  - Member since date
  - Movies watched count

### 🎨 UI/UX Features

- **Modern Design**: Clean, glassmorphic UI with gradient backgrounds
- **Loading States**: Activity indicators during data fetching
- **Error Handling**: User-friendly error messages
- **Smooth Navigation**: Tab-based navigation with Expo Router
- **Dark Theme**: Dark color scheme optimized for movie viewing

## Tools and Libraries Used

### Core Framework

- **Expo** (~54.0.20) - React Native framework for cross-platform development
- **React** (19.1.0) - UI library
- **React Native** (0.81.5) - Mobile app framework
- **TypeScript** (5.9.2) - Type-safe JavaScript

### Navigation & Routing

- **Expo Router** (~6.0.13) - File-based routing system
- **React Navigation** (^7.1.8) - Navigation library with bottom tabs support

### Styling

- **NativeWind** (^4.2.1) - Tailwind CSS for React Native
- **Tailwind CSS** (^3.4.18) - Utility-first CSS framework

### Data Storage

- **@react-native-async-storage/async-storage** (2.2.0) - Local persistent storage for saved movies

### API Integration

- **The Movie Database (TMDB) API** - Movie data and images

### Additional Libraries

- **expo-image** (~3.0.10) - Optimized image component
- **react-native-gesture-handler** (~2.28.0) - Touch gesture system
- **react-native-reanimated** (~3.17.4) - Animation library
- **expo-constants** (~18.0.10) - System constants and environment variables

### Development Tools

- **ESLint** (^9.25.0) - Code linting
- **eslint-config-expo** (~10.0.0) - Expo ESLint configuration

## Prerequisites

Before running the app, make sure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** or **yarn** package manager
- **Expo CLI** (installed globally or via npx)
- **TMDB API Key** - Get your free API key from [The Movie Database](https://www.themoviedb.org/settings/api)

## Setup Instructions

### 1. Clone or Navigate to the Project

```bash
cd movie-app
```

### 2. Install Dependencies

Install all required npm packages:

```bash
npm install
```

### 3. Environment Configuration

Create a `.env` file in the project root and add your TMDB API key:

```env
EXPO_PUBLIC_MOVIE_API_KEY=your_tmdb_api_key_here
```

Replace `your_tmdb_api_key_here` with your actual TMDB API key.

### 4. Start the Development Server

Start the Expo development server:

```bash
npm start
```

Or alternatively:

```bash
npx expo start
```

### 5. Run on Your Device

After starting the server, you can:

- **Scan QR Code**: Use the Expo Go app on your iOS or Android device to scan the QR code
- **Press `i`**: Open in iOS Simulator (requires Xcode on macOS)
- **Press `a`**: Open in Android Emulator (requires Android Studio)
- **Press `w`**: Open in web browser

## Project Structure

```
movie-app/
├── app/                    # Main application directory (Expo Router)
│   ├── (tabs)/            # Tab navigation screens
│   │   ├── index.tsx     # Home screen
│   │   ├── search.tsx    # Search screen
│   │   ├── saved.tsx     # Saved movies screen
│   │   └── profile.tsx   # Profile screen
│   ├── movies/           # Movie detail pages
│   │   └── [id].tsx      # Dynamic movie detail route
│   └── _layout.tsx       # Root layout
├── components/            # Reusable React components
│   ├── movie-card.tsx    # Movie card component
│   └── search-bar.tsx    # Search bar component
├── lib/                  # Utility functions and hooks
│   ├── api.ts           # TMDB API integration
│   ├── use-fetch.ts     # Custom fetch hook
│   └── use-saved-movies.ts # Saved movies management hook
├── constants/            # App constants
│   ├── icons.ts         # Icon imports
│   └── images.ts        # Image imports
├── interfaces/           # TypeScript type definitions
└── assets/              # Images, icons, and fonts
```

## Available Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Start the app on Android emulator/device
- `npm run ios` - Start the app on iOS simulator/device
- `npm run web` - Start the app in a web browser
- `npm run lint` - Run ESLint to check code quality

## API Configuration

This app uses The Movie Database (TMDB) API. To get started:

1. Sign up for a free account at [TMDB](https://www.themoviedb.org/)
2. Navigate to Settings > API
3. Request an API key
4. Add the key to your `.env` file as `EXPO_PUBLIC_MOVIE_API_KEY`

## Notes

- The app uses AsyncStorage for local data persistence, so saved movies will persist across app restarts
- All images are loaded from TMDB CDN
- The app is optimized for mobile devices but can also run on web

---

Built with ❤️ using Expo and React Native
