# FitTrack - Fitness & Nutrition Tracker


## Features

- 🍽️ **Nutrition Tracking**: Search and log meals using the USDA FoodData Central API
- 🏋️ **Workout Logging**: Track your workouts with duration and calories burned
- 📊 **Dashboard**: View your daily stats and progress at a glance
- 🎯 **Goal Setting**: Set and track your fitness goals
- 👤 **User Profile**: Manage your account and view statistics

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Firebase account (for authentication)
- USDA FoodData Central API key (free)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd CPIT-405-Project
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
   - Copy `.env.example` to `.env`
   - Add your Firebase configuration
   - Add your USDA API key:
     ```
     VITE_API_KEY=your_api_key_here
     ```
   - Get your free API key from: https://fdc.nal.usda.gov/api-guide.html

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:5173`

## API Setup

### USDA FoodData Central API

This application uses the USDA FoodData Central API to search for food nutrition information.

1. Visit https://fdc.nal.usda.gov/api-guide.html
2. Sign up for a free API key
3. Add the key to your `.env` file as `VITE_API_KEY`

The API endpoint used is `/foods/search` which returns a list of foods matching search keywords.

## Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Firebase** - Authentication
- **React Router** - Routing
- **Tailwind CSS** - Styling
- **USDA FoodData Central API** - Nutrition data

## Project Structure

```
src/
├── components/       # Reusable components
│   ├── common/      # Common layout components
│   └── ...
├── context/         # React context providers
├── firebase/        # Firebase configuration
├── pages/           # Page components
├── services/        # API services
└── ...
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features in Detail

### Nutrition Tracker
- Search for foods using the USDA database
- View detailed nutrition information (calories, protein, carbs, fat, fiber, sugar)
- Log meals and track daily nutrition goals
- View daily summary statistics

### Workout Tracker
- Log workouts with type, duration, and calories burned
- View workout history
- Track total workout statistics

### Dashboard
- Quick overview of daily nutrition and workout stats
- Recent meals and workouts
- Progress towards goals

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is for educational purposes.
