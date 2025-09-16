
import React from 'react';

interface QuizResultsProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
}

const QuizResults: React.FC<QuizResultsProps> = ({ score, totalQuestions, onRestart }) => {
  const percentage = Math.round((score / totalQuestions) * 100);

  const getFeedback = () => {
    if (percentage >= 80) return "Excellent work! You're a quiz master!";
    if (percentage >= 60) return "Great job! You know your stuff.";
    if (percentage >= 40) return "Good effort! Keep practicing.";
    return "Keep trying! Every attempt is a step forward.";
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 p-4">
        <div className="bg-white rounded-2xl shadow-xl text-center p-8 max-w-lg w-full">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Quiz Completed!</h2>
            <p className="text-gray-600 mb-6">{getFeedback()}</p>
            
            <div className="mb-8">
                <div className={`relative h-32 w-32 mx-auto flex items-center justify-center rounded-full bg-gradient-to-tr ${percentage >= 60 ? 'from-green-400 to-blue-500' : 'from-yellow-400 to-red-500'}`}>
                    <div className="absolute h-28 w-28 bg-white rounded-full flex items-center justify-center">
                        <span className="text-4xl font-extrabold text-gray-800">{percentage}%</span>
                    </div>
                </div>
            </div>

            <p className="text-xl text-gray-700 mb-6">
                You scored <span className="font-bold text-blue-600">{score}</span> out of <span className="font-bold text-blue-600">{totalQuestions}</span> correct.
            </p>
            
            <button
                onClick={onRestart}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg shadow-md transform hover:scale-105 transition-transform duration-200"
            >
                Try Again
            </button>
        </div>
    </div>
  );
};

export default QuizResults;
