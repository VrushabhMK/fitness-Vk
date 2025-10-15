
import React from 'react';
import type { MuscleGroup } from '../types';
import { MUSCLE_GROUPS } from '../constants';

interface MuscleGroupSelectorProps {
  selectedMuscleGroup: MuscleGroup;
  onSelect: (muscleGroup: MuscleGroup) => void;
}

const MuscleGroupSelector: React.FC<MuscleGroupSelectorProps> = ({ selectedMuscleGroup, onSelect }) => {
  return (
    <div className="flex flex-wrap gap-3 mt-4">
      {MUSCLE_GROUPS.map((group) => (
        <button
          key={group.value}
          onClick={() => onSelect(group)}
          className={`px-4 py-2 text-sm sm:text-base font-semibold rounded-full transition-all duration-200 ${
            selectedMuscleGroup.value === group.value
              ? 'bg-cyan-500 text-white shadow-md scale-105'
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          }`}
        >
          {group.name}
        </button>
      ))}
    </div>
  );
};

export default MuscleGroupSelector;
