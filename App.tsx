
import React, { useState, useEffect, useCallback } from 'react';
import { questions, QUIZ_DURATION_MINUTES } from './constants';
import { QuizState } from './types';
import type { UserAnswers } from './types';
import QuizHeader from './components/QuizHeader';
import QuestionCard from './components/QuestionCard';
import StartScreen from './components/StartScreen';
import QuizResults from './components/QuizResults';

const App: React.FC = () => {
  const [quizState, setQuizState] = useState<QuizState>(QuizState.NotStarted);
  const [userAnswers, setUserAnswers] = useState<UserAnswers>({});
  const [timeLeft, setTimeLeft] = useState(QUIZ_DURATION_MINUTES * 60);
  const [score, setScore] = useState(0);
  const [savedProgressExists, setSavedProgressExists] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('quizProgress');
    if (saved) {
      setSavedProgressExists(true);
    }
  }, []);

  const calculateScore = useCallback(() => {
    let newScore = 0;
    questions.forEach(question => {
      if (userAnswers[question.id] === question.correctAnswer) {
        newScore++;
      }
    });
    setScore(newScore);
  }, [userAnswers]);

  const handleStart = () => {
    setUserAnswers({});
    setTimeLeft(QUIZ_DURATION_MINUTES * 60);
    localStorage.removeItem('quizProgress');
    setQuizState(QuizState.InProgress);
  };
  
  const handleContinue = () => {
    const saved = localStorage.getItem('quizProgress');
    if (saved) {
        const { savedAnswers, savedTimeLeft } = JSON.parse(saved);
        setUserAnswers(savedAnswers);
        setTimeLeft(savedTimeLeft);
        setQuizState(QuizState.InProgress);
    }
  };

  const handleAnswerSelect = (questionId: number, answer: string) => {
    setUserAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const handleSaveProgress = () => {
    const progress = {
      savedAnswers: userAnswers,
      savedTimeLeft: timeLeft,
    };
    localStorage.setItem('quizProgress', JSON.stringify(progress));
    alert('Your progress has been saved!');
  };

  const finishQuiz = useCallback(() => {
    calculateScore();
    setQuizState(QuizState.Completed);
    localStorage.removeItem('quizProgress');
    setSavedProgressExists(false);
  }, [calculateScore]);

  const handleRestart = () => {
    setQuizState(QuizState.NotStarted);
    setScore(0);
  };
  
  useEffect(() => {
    if (quizState === QuizState.InProgress && Object.keys(userAnswers).length === questions.length) {
      finishQuiz();
    }
  }, [userAnswers, quizState, finishQuiz]);

  const renderContent = () => {
    switch (quizState) {
      case QuizState.NotStarted:
        return <StartScreen onStart={handleStart} savedProgressExists={savedProgressExists} onContinue={handleContinue} />;
      case QuizState.InProgress:
        return (
          <div className="bg-slate-50 min-h-screen">
            <QuizHeader
              timeLeft={timeLeft}
              answeredCount={Object.keys(userAnswers).length}
              totalQuestions={questions.length}
              onSave={handleSaveProgress}
              onTimeUp={finishQuiz}
            />
            <main className="max-w-4xl mx-auto p-4 md:p-8">
              {questions.map((q, index) => (
                <QuestionCard
                  key={q.id}
                  questionData={q}
                  questionNumber={index + 1}
                  userAnswer={userAnswers[q.id]}
                  onAnswerSelect={handleAnswerSelect}
                />
              ))}
            </main>
          </div>
        );
      case QuizState.Completed:
        return <QuizResults score={score} totalQuestions={questions.length} onRestart={handleRestart} />;
      default:
        return <div>Loading...</div>;
    }
  };

  return <>{renderContent()}</>;
};

export default App;
