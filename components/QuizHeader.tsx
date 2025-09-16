
import React, { useEffect, useState } from 'react';
import { ClockIcon, SaveIcon } from './Icons';

interface QuizHeaderProps {
  timeLeft: number;
  answeredCount: number;
  totalQuestions: number;
  onSave: () => void;
  onTimeUp: () => void;
}

const QuizHeader: React.FC<QuizHeaderProps> = ({ timeLeft, answeredCount, totalQuestions, onSave, onTimeUp }) => {
  const [localTime, setLocalTime] = useState(timeLeft);

  useEffect(() => {
    setLocalTime(timeLeft);
  }, [timeLeft]);

  useEffect(() => {
    if (localTime <= 0) {
      onTimeUp();
      return;
    }

    const timer = setInterval(() => {
      setLocalTime(prevTime => prevTime - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [localTime, onTimeUp]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  return (
    <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md shadow-md py-3 px-4 md:px-8">
      <div className="max-w-4xl mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <ClockIcon className="w-6 h-6 text-blue-500" />
          <span className={`text-xl font-bold ${localTime < 60 ? 'text-red-500 animate-pulse' : 'text-gray-800'}`}>
            {formatTime(localTime)}
          </span>
        </div>
        <div className="text-center">
            <span className="font-semibold text-lg text-gray-700">Answered: </span>
            <span className="font-bold text-lg text-blue-600">{answeredCount} / {totalQuestions}</span>
        </div>
        <button
          onClick={onSave}
          className="flex items-center space-x-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg shadow-sm transition-transform transform hover:scale-105"
        >
          <SaveIcon className="w-5 h-5" />
          <span>Save</span>
        </button>
      </div>
    </header>
  );
};

export default QuizHeader;
