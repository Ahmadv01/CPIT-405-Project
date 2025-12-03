import { createContext, useContext, useState, useEffect } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {
    const [meals, setMeals] = useState([]);
    const [workouts, setWorkouts] = useState([]);
    const [goals, setGoals] = useState({
        dailyCalories: 2000,
        dailyProtein: 150,
        targetWeight: 70,
    });

    // Load from local storage on mount (optional persistence)
    useEffect(() => {
        const storedMeals = localStorage.getItem("meals");
        const storedWorkouts = localStorage.getItem("workouts");
        const storedGoals = localStorage.getItem("goals");

        if (storedMeals) setMeals(JSON.parse(storedMeals));
        if (storedWorkouts) setWorkouts(JSON.parse(storedWorkouts));
        if (storedGoals) setGoals(JSON.parse(storedGoals));
    }, []);

    // Save to local storage on change
    useEffect(() => {
        localStorage.setItem("meals", JSON.stringify(meals));
        localStorage.setItem("workouts", JSON.stringify(workouts));
        localStorage.setItem("goals", JSON.stringify(goals));
    }, [meals, workouts, goals]);

    const addMeal = (meal) => {
        setMeals([...meals, { ...meal, id: Date.now() }]);
    };

    const deleteMeal = (id) => {
        setMeals(meals.filter((meal) => meal.id !== id));
    };

    const addWorkout = (workout) => {
        setWorkouts([...workouts, { ...workout, id: Date.now() }]);
    };

    const deleteWorkout = (id) => {
        setWorkouts(workouts.filter((workout) => workout.id !== id));
    };

    const updateGoals = (newGoals) => {
        setGoals({ ...goals, ...newGoals });
    };

    return (
        <AppContext.Provider
            value={{
                meals,
                addMeal,
                deleteMeal,
                workouts,
                addWorkout,
                deleteWorkout,
                goals,
                updateGoals,
            }}
        >
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    return useContext(AppContext);
}
