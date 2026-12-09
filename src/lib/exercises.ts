export type MuscleGroup = "chest" | "back" | "legs" | "shoulders" | "arms" | "core" | "cardio";

export const EXERCISE_LIBRARY: Record<MuscleGroup, string[]> = {
  chest: ["Bench Press", "Incline Dumbbell Press", "Cable Fly", "Push-ups", "Chest Dips", "Pec Deck"],
  back: ["Deadlift", "Pull-ups", "Barbell Row", "Lat Pulldown", "Seated Cable Row", "Face Pull"],
  legs: ["Back Squat", "Romanian Deadlift", "Leg Press", "Walking Lunges", "Leg Curl", "Calf Raise"],
  shoulders: ["Overhead Press", "Lateral Raise", "Rear Delt Fly", "Arnold Press", "Upright Row"],
  arms: ["Barbell Curl", "Hammer Curl", "Tricep Pushdown", "Skull Crushers", "Preacher Curl"],
  core: ["Plank", "Hanging Leg Raise", "Cable Crunch", "Russian Twist", "Ab Wheel Rollout"],
  cardio: ["Treadmill Run", "Rowing Machine", "Assault Bike", "Jump Rope", "Stair Climber"],
};
