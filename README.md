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

