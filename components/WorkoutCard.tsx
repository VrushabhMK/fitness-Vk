
import React from 'react';
import type { WorkoutPlan, Exercise } from '../types';

const Section: React.FC<{ title: string; duration?: string; children: React.ReactNode }> = ({ title, duration, children }) => (
    <div className="mb-6 last:mb-0">
        <div className="flex justify-between items-baseline">
            <h4 className="text-lg font-bold text-cyan-300">{title}</h4>
            {duration && <span className="text-sm text-gray-400">{duration}</span>}
        </div>
        <div className="mt-3 text-gray-300">{children}</div>
    </div>
);

const ExerciseItem: React.FC<{ exercise: Exercise }> = ({ exercise }) => (
    <div className="flex justify-between items-center py-3 px-4 bg-gray-700/50 rounded-lg mb-3">
        <span className="font-medium text-white">{exercise.name}</span>
        <div className="text-right">
            <span className="text-gray-300 block sm:inline sm:mr-4">Sets: <span className="font-semibold text-white">{exercise.sets}</span></span>
            <span className="text-gray-300 block sm:inline">Reps: <span className="font-semibold text-white">{exercise.reps}</span></span>
        </div>
    </div>
);

const WorkoutCard: React.FC<{ plan: WorkoutPlan }> = ({ plan }) => {
  return (
    <div className="bg-gray-800 rounded-xl shadow-2xl p-6 md:p-8">
      <h3 className="text-3xl font-bold text-center text-white mb-6">{plan.workoutTitle}</h3>

      <div className="border-t border-gray-700 pt-6">
        <Section title={plan.warmUp.title} duration={plan.warmUp.duration}>
            <ul className="list-disc list-inside space-y-2">
                {plan.warmUp.exercises.map((ex, index) => <li key={index}>{ex}</li>)}
            </ul>
        </Section>
        
        <Section title={plan.mainWorkout.title}>
            <div className="space-y-3">
                {plan.mainWorkout.exercises.map((ex, index) => (
                    <ExerciseItem key={index} exercise={ex} />
                ))}
            </div>
        </Section>

        <Section title={plan.coolDown.title} duration={plan.coolDown.duration}>
            <ul className="list-disc list-inside space-y-2">
                {plan.coolDown.exercises.map((ex, index) => <li key={index}>{ex}</li>)}
            </ul>
        </Section>
      </div>
    </div>
  );
};

export default WorkoutCard;
