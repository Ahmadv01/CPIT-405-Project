const BASE_URL = "https://api.nal.usda.gov/fdc/v1";
const API_KEY = import.meta.env.VITE_USDA_API_KEY;


const NUTRIENT_MAP = {
    1008: "calories", 208: "calories",
    1003: "protein", 203: "protein",
    1005: "carbohydrates", 205: "carbohydrates",
    1004: "fat", 204: "fat",
    1079: "fiber", 291: "fiber",
    2000: "sugar", 269: "sugar"
};

export const searchFood = async (query) => {
    try {
        if (!API_KEY) {
            throw new Error("API key is missing. Please set VITE_USDA_API_KEY in your environment variables.");
        }

        if (!query || !query.trim()) {
            throw new Error("Search query cannot be empty");
        }

        const params = new URLSearchParams();
        params.append('api_key', API_KEY);
        params.append('query', query.trim());
        params.append('pageSize', '5');

        params.append('dataType', 'Foundation');
        params.append('dataType', 'Survey (FNDDS)');
        params.append('dataType', 'SR Legacy');

        const nutrientIds = ['203', '204', '205', '208', '269', '291'];
        nutrientIds.forEach(id => params.append('nutrients', id));

        const url = `${BASE_URL}/foods/search?${params.toString()}`;
        console.log("API Request URL:", url.replace(API_KEY, 'API_KEY_HIDDEN'));

        let response;
        try {
            response = await fetch(url, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
        } catch (networkError) {
            console.error("Network error details:", networkError);
            throw new Error("Network Error: This often means the API key is invalid or the 'DEMO_KEY' rate limit (30/hour) has been exceeded. Please use a valid USDA API key.");
        }
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            const errorMessage = errorData.error?.message || errorData.message || `HTTP ${response.status}: ${response.statusText}`;

            if (response.status === 429) {
                throw new Error("API Rate Limit Exceeded. If using 'DEMO_KEY', please sign up for a real API key at https://fdc.nal.usda.gov/api-key-signup.html");
            }

            throw new Error(`API Error: ${errorMessage}`);
        }

        const data = await response.json();

        if (!data || typeof data !== 'object') {
            throw new Error("Invalid API response format");
        }
        if (!data.foods || !Array.isArray(data.foods)) {
            console.warn("API response missing foods array:", data);
            return [];
        }

        if (data.foods.length === 0) {
            return [];
        }

        if (data.foods && data.foods.length > 0) {
            console.log("First food item raw data:", data.foods[0]);
        }
        const formattedFoods = data.foods
            .filter(food => food && food.description)
            .map(food => {
                const nutrients = {
                    name: food.description || 'Unknown Food',
                    calories: 0,
                    protein: 0,
                    carbohydrates: 0,
                    fat: 0,
                    fiber: 0,
                    sugar: 0,
                    fdcId: food.fdcId || null
                };

                const foodNutrients = food.foodNutrients || food.nutrients || [];

                foodNutrients.forEach(nutrient => {
                    const id = nutrient.nutrientId || nutrient.nutrientNumber || nutrient.number || nutrient.nutrient?.id;
                    const value = nutrient.value ?? nutrient.amount ?? nutrient.nutrient?.amount ?? 0;

                    const key = NUTRIENT_MAP[id];
                    if (key && value !== null && value !== undefined) {
                        const numValue = typeof value === 'number' ? value : parseFloat(value) || 0;
                        nutrients[key] = numValue;
                    }
                });

                return nutrients;
            })
            .filter(food => food.name !== 'Unknown Food');

        return formattedFoods;
    } catch (error) {
        console.error("Error searching food:", error);
        if (error instanceof Error) {
            throw error;
        }
        throw new Error(`Failed to search food: ${error.message || 'Unknown error'}`);
    }
};
