
export interface Exercise {
  name: string;
  sets: string;
  reps: string;
}

export interface WorkoutPlan {
  workoutTitle: string;
  warmUp: {
    title: string;
    duration: string;
    exercises: string[];
  };
  mainWorkout: {
    title: string;
    exercises: Exercise[];
  };
  coolDown: {
    title: string;
    duration: string;
    exercises: string[];
  };
}

export interface MuscleGroup {
  name: string;
  value: string;
}
