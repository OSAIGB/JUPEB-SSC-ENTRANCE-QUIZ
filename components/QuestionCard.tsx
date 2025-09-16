
import React from 'react';
import type { Question } from '../types';
import { CheckIcon, XIcon } from './Icons';

interface QuestionCardProps {
  questionData: Question;
  questionNumber: number;
  userAnswer: string | undefined;
  onAnswerSelect: (questionId: number, answer: string) => void;
}

const getSubjectColor = (subject: string) => {
    switch (subject.toLowerCase()) {
        case 'english': return 'bg-blue-100 text-blue-800';
        case 'mathematics': return 'bg-green-100 text-green-800';
        case 'economics': return 'bg-yellow-100 text-yellow-800';
        case 'government': return 'bg-purple-100 text-purple-800';
        default: return 'bg-gray-100 text-gray-800';
    }
}

const QuestionCard: React.FC<QuestionCardProps> = ({ questionData, questionNumber, userAnswer, onAnswerSelect }) => {
  const isAnswered = userAnswer !== undefined;

  const getOptionClasses = (option: string) => {
    let baseClasses = "w-full text-left p-4 rounded-lg border-2 transition-all duration-200 flex justify-between items-center";
    if (!isAnswered) {
      return `${baseClasses} bg-white hover:bg-blue-50 hover:border-blue-400 cursor-pointer`;
    }

    const isCorrect = option === questionData.correctAnswer;
    const isSelected = option === userAnswer;

    if (isCorrect) {
      return `${baseClasses} bg-green-100 border-green-500 text-green-900 font-semibold`;
    }
    if (isSelected && !isCorrect) {
      return `${baseClasses} bg-red-100 border-red-500 text-red-900 font-semibold`;
    }
    return `${baseClasses} bg-gray-50 border-gray-200 text-gray-500 cursor-not-allowed`;
  };

  const renderFeedbackIcon = (option: string) => {
    if (!isAnswered) return null;

    const isCorrect = option === questionData.correctAnswer;
    const isSelected = option === userAnswer;

    if (isCorrect) {
      return <CheckIcon className="w-6 h-6 text-green-600" />;
    }
    if (isSelected && !isCorrect) {
      return <XIcon className="w-6 h-6 text-red-600" />;
    }
    return null;
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg md:text-xl font-semibold text-gray-800">
          <span className="text-blue-500 mr-2">Q{questionNumber}.</span> 
          {questionData.question}
        </h3>
        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${getSubjectColor(questionData.subject)}`}>
            {questionData.subject}
        </span>
      </div>
      <div className="space-y-3">
        {questionData.options.map((option, index) => (
          <button
            key={index}
            onClick={() => onAnswerSelect(questionData.id, option)}
            className={getOptionClasses(option)}
            disabled={isAnswered}
          >
            <span>{option}</span>
            {renderFeedbackIcon(option)}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;
