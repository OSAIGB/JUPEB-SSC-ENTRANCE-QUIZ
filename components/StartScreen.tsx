import React from 'react';
import { QUIZ_DURATION_MINUTES, questions } from '../constants';

interface StartScreenProps {
  onStart: () => void;
  savedProgressExists: boolean;
  onContinue: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart, savedProgressExists, onContinue }) => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl text-center p-8 max-w-lg w-full">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-2">JUPEB ENTRANCE EXAM PREP QUIZ</h1>
        <p className="text-gray-600 mb-6">Prepare for your JUPEB entrance exam by testing your knowledge across four different subjects.</p>
        
        <div className="bg-blue-50 border-l-4 border-blue-400 text-blue-700 p-4 rounded-md text-left mb-8">
          <h3 className="font-bold">Instructions</h3>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li>There are a total of <span className="font-semibold">{questions.length} questions</span>.</li>
            <li>You will have <span className="font-semibold">{QUIZ_DURATION_MINUTES} minutes</span> to complete the quiz.</li>
            <li>Your progress can be saved at any time.</li>
            <li>Results are shown immediately after you answer a question.</li>
          </ul>
        </div>

        <div className="flex flex-col space-y-4">
            <button
                onClick={onStart}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg shadow-md transform hover:scale-105 transition-transform duration-200"
            >
                Start New Quiz
            </button>
            {savedProgressExists && (
                <button
                    onClick={onContinue}
                    className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg shadow-md transform hover:scale-105 transition-transform duration-200"
                >
                    Continue Saved Quiz
                </button>
            )}
        </div>
      </div>
    </div>
  );
};

export default StartScreen;