
import { GoogleGenAI, Type } from "@google/genai";
import type { WorkoutPlan } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const workoutSchema = {
    type: Type.OBJECT,
    properties: {
        workoutTitle: {
            type: Type.STRING,
            description: "A catchy and motivational title for the workout plan. e.g., 'Ultimate Chest Builder' or 'Total Body Blitz'."
        },
        warmUp: {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING, description: "Title for the warm-up section, e.g., 'Dynamic Warm-Up'." },
                duration: { type: Type.STRING, description: "Estimated duration of the warm-up, e.g., '5-10 minutes'." },
                exercises: { 
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "A list of 3-4 dynamic warm-up exercises."
                }
            }
        },
        mainWorkout: {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING, description: "Title for the main workout section, reflecting the muscle group." },
                exercises: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            name: { type: Type.STRING, description: "Name of the exercise." },
                            sets: { type: Type.STRING, description: "Number of sets, e.g., '3-4'." },
                            reps: { type: Type.STRING, description: "Number of repetitions or duration, e.g., '8-12 reps' or '30 seconds'." }
                        },
                        required: ["name", "sets", "reps"]
                    },
                    description: "A list of 5-6 main exercises for the targeted muscle group."
                }
            }
        },
        coolDown: {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING, description: "Title for the cool-down section, e.g., 'Post-Workout Stretches'." },
                duration: { type: Type.STRING, description: "Estimated duration of the cool-down, e.g., '5 minutes'." },
                exercises: { 
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "A list of 3-4 static stretching exercises."
                }
            }
        }
    },
    required: ["workoutTitle", "warmUp", "mainWorkout", "coolDown"]
};


export const generateWorkoutPlan = async (muscleGroup: string): Promise<WorkoutPlan> => {
  const prompt = `You are an expert fitness coach. Create a comprehensive and effective workout plan focusing on the "${muscleGroup}" muscle group. The plan should be well-structured with a warm-up, a main workout section, and a cool-down. Ensure the exercises are common and suitable for an intermediate fitness level.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: workoutSchema,
        temperature: 0.8,
        topP: 0.9,
      },
    });

    const jsonText = response.text.trim();
    const workoutPlan = JSON.parse(jsonText);
    
    // Basic validation to ensure the parsed object matches the expected structure
    if (!workoutPlan.mainWorkout || !Array.isArray(workoutPlan.mainWorkout.exercises)) {
        throw new Error("Invalid workout plan structure received from API.");
    }
    
    return workoutPlan as WorkoutPlan;

  } catch (error) {
    console.error("Error generating workout plan from Gemini API:", error);
    throw new Error("Failed to communicate with the AI coach. Please try again.");
  }
};
