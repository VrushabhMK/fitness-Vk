
import React, { useState, useCallback } from 'react';
import type { WorkoutPlan, MuscleGroup } from './types';
import { MUSCLE_GROUPS } from './constants';
import { generateWorkoutPlan } from './services/geminiService';
import Header from './components/Header';
import MuscleGroupSelector from './components/MuscleGroupSelector';
import WorkoutCard from './components/WorkoutCard';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorDisplay from './components/ErrorDisplay';

const App: React.FC = () => {
  const [selectedMuscleGroup, setSelectedMuscleGroup] = useState<MuscleGroup>(MUSCLE_GROUPS[0]);
  const [workoutPlan, setWorkoutPlan] = useState<WorkoutPlan | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState<string>('https://picsum.photos/1024/400?random=0');

  const handleGenerateWorkout = useCallback(async () => {
    if (!selectedMuscleGroup) {
      setError('Please select a muscle group first.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setWorkoutPlan(null);

    // Get a new random image for each generation
    const randomImageId = Math.floor(Math.random() * 1000);
    setImageUrl(`https://picsum.photos/1024/400?random=${randomImageId}`);

    try {
      const plan = await generateWorkoutPlan(selectedMuscleGroup.value);
      setWorkoutPlan(plan);
    } catch (err) {
      console.error(err);
      setError('Failed to generate workout. The AI coach might be resting. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  }, [selectedMuscleGroup]);

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl mx-auto">
        <Header />

        <main className="mt-8">
          <div className="bg-gray-800 rounded-xl shadow-2xl p-6 md:p-8">
            <h2 className="text-xl sm:text-2xl font-bold text-cyan-400">Select Muscle Group</h2>
            <p className="mt-2 text-gray-400">Choose a focus for today's workout.</p>
            <MuscleGroupSelector
              selectedMuscleGroup={selectedMuscleGroup}
              onSelect={setSelectedMuscleGroup}
            />

            <button
              onClick={handleGenerateWorkout}
              disabled={isLoading}
              className="mt-6 w-full flex items-center justify-center bg-cyan-500 hover:bg-cyan-600 disabled:bg-cyan-800 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg shadow-lg transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-cyan-300"
            >
              {isLoading ? (
                <>
                  <LoadingSpinner />
                  <span className="ml-2">Generating WOD...</span>
                </>
              ) : (
                'Generate Workout of the Day'
              )}
            </button>
          </div>
          
          <div className="mt-8">
            {error && <ErrorDisplay message={error} />}

            {!isLoading && !error && workoutPlan && (
              <div className="animate-fade-in">
                <div className="relative w-full h-64 rounded-xl overflow-hidden shadow-2xl mb-8">
                  <img src={imageUrl} alt="Motivational fitness" className="w-full h-full object-cover"/>
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <h3 className="text-3xl font-extrabold text-white tracking-wider">Your WOD is Ready!</h3>
                  </div>
                </div>
                <WorkoutCard plan={workoutPlan} />
              </div>
            )}
             {!isLoading && !error && !workoutPlan && (
                <div className="text-center py-16 px-6 bg-gray-800 rounded-xl mt-8">
                    <h3 className="text-2xl font-bold text-gray-300">Your AI Fitness Coach is waiting</h3>
                    <p className="mt-2 text-gray-400">Select a muscle group and hit "Generate" to create your personalized workout.</p>
                </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
