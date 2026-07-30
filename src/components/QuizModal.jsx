import React, { useState } from 'react';
import { X, Award, CheckCircle2, XCircle, RefreshCw, Trophy, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { AI_TERMS } from '../data/aiTermsData';

export default function QuizModal({ isOpen, onClose }) {
  const quizTerms = AI_TERMS.filter((t) => t.quiz);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  if (!isOpen) return null;

  const currentQuiz = quizTerms[currentIdx];

  const handleSelectOption = (idx) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    if (idx === currentQuiz.quiz.answer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx < quizTerms.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setIsFinished(true);
      if (score >= Math.floor(quizTerms.length * 0.7)) {
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      }
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setScore(0);
    setIsFinished(false);
  };

  const getOptionStyle = (optIdx) => {
    const isSelected = selectedOption === optIdx;
    const isCorrect = optIdx === currentQuiz.quiz.answer;
    const base = {
      width: '100%', padding: 12, borderRadius: 12,
      border: '1px solid #E9DFD0', textAlign: 'left',
      fontSize: 13, transition: 'all 0.15s',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      cursor: selectedOption !== null ? 'default' : 'pointer',
    };

    if (selectedOption === null) {
      return { ...base, backgroundColor: '#FFFFFF', color: '#2A2420' };
    }
    if (isCorrect) {
      return { ...base, backgroundColor: '#D1FAE5', borderColor: '#10B981', color: '#064E3B', fontWeight: 600 };
    }
    if (isSelected) {
      return { ...base, backgroundColor: '#FFE4E6', borderColor: '#F43F5E', color: '#881337' };
    }
    return { ...base, backgroundColor: '#F3F4F6', opacity: 0.5, borderColor: '#E5E7EB' };
  };

  return (
    <div className="animate-fade-in" style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      zIndex: 50, backgroundColor: 'rgba(0,0,0,0.6)',
      backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16,
    }}>
      <div style={{
        backgroundColor: '#FAF5EC', border: '1px solid #E9DFD0',
        borderRadius: 16, maxWidth: 560, width: '100%', padding: 24,
        boxShadow: '0 25px 50px rgba(0,0,0,0.25)',
        display: 'flex', flexDirection: 'column', gap: 20,
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E9DFD0', paddingBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Trophy style={{ width: 24, height: 24, color: '#C8674C' }} />
            <h3 className="font-serif" style={{ fontSize: 20, color: '#2A2420' }}>Student AI Mastery Quiz</h3>
          </div>
          <button onClick={onClose} style={{ padding: 4, borderRadius: 8, color: '#9CA3AF', transition: 'color 0.15s' }}>
            <X style={{ width: 20, height: 20 }} />
          </button>
        </div>

        {!isFinished ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Question Counter */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12, color: '#7A7267' }}>
              <span>Question {currentIdx + 1} of {quizTerms.length}</span>
              <span className="font-mono" style={{ backgroundColor: '#EBF3F0', color: '#3F6C5E', padding: '2px 8px', borderRadius: 4, fontWeight: 700 }}>
                Score: {score}
              </span>
            </div>

            {/* Topic */}
            <div style={{ fontSize: 12, fontWeight: 600, color: '#C8674C', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Topic: {currentQuiz.name}
            </div>

            {/* Question */}
            <p style={{ fontSize: 14, fontWeight: 600, color: '#2A2420', lineHeight: 1.4 }}>
              {currentQuiz.quiz.question}
            </p>

            {/* Options */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {currentQuiz.quiz.options.map((opt, optIdx) => (
                <button
                  key={optIdx}
                  onClick={() => handleSelectOption(optIdx)}
                  disabled={selectedOption !== null}
                  style={getOptionStyle(optIdx)}
                >
                  <span>{opt}</span>
                  {selectedOption !== null && optIdx === currentQuiz.quiz.answer && <CheckCircle2 style={{ width: 16, height: 16, color: '#059669', flexShrink: 0 }} />}
                  {selectedOption !== null && selectedOption === optIdx && optIdx !== currentQuiz.quiz.answer && <XCircle style={{ width: 16, height: 16, color: '#E11D48', flexShrink: 0 }} />}
                </button>
              ))}
            </div>

            {/* Explanation */}
            {selectedOption !== null && (
              <div className="animate-fade-in" style={{ backgroundColor: '#EBF3F0', border: '1px solid rgba(63,108,94,0.3)', padding: 12, borderRadius: 12, fontSize: 12, color: '#3F6C5E', display: 'flex', flexDirection: 'column', gap: 4 }}>
                <div style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Award style={{ width: 16, height: 16 }} /> Explanation:
                </div>
                <p>{currentQuiz.quiz.explanation}</p>
              </div>
            )}

            {/* Next */}
            {selectedOption !== null && (
              <button
                onClick={handleNext}
                className="btn-terracotta"
                style={{
                  width: '100%', padding: '10px 0', backgroundColor: '#C8674C', color: '#FFFFFF',
                  borderRadius: 12, fontSize: 12, fontWeight: 600, transition: 'background-color 0.15s',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4,
                  boxShadow: '0 1px 2px rgba(0,0,0,0.08)',
                }}
              >
                {currentIdx < quizTerms.length - 1 ? 'Next Question' : 'See Results'} <ArrowRight style={{ width: 16, height: 16 }} />
              </button>
            )}
          </div>
        ) : (
          /* Finished Screen */
          <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, padding: '16px 0' }}>
            <Trophy className="animate-bounce" style={{ width: 48, height: 48, color: '#D4A24C' }} />
            <h4 className="font-serif" style={{ fontSize: 24, color: '#2A2420' }}>Quiz Completed!</h4>
            <p style={{ fontSize: 14, color: '#7A7267' }}>
              You scored <strong className="font-mono" style={{ color: '#C8674C', fontSize: 18 }}>{score}</strong> out of <strong className="font-mono" style={{ fontSize: 18 }}>{quizTerms.length}</strong>!
            </p>

            <div style={{ padding: 16, backgroundColor: '#FFFFFF', borderRadius: 12, border: '1px solid #E9DFD0', fontSize: 12, color: '#2A2420' }}>
              {score === quizTerms.length ? '🎉 Perfect Score! You are an AI Terms Master!' :
               score >= quizTerms.length * 0.7 ? '👍 Great job! You have a solid grasp of AI concepts!' :
               '📚 Good try! Keep reviewing the interactive cards and try again.'}
            </div>

            <div style={{ display: 'flex', gap: 8, width: '100%' }}>
              <button
                onClick={handleRestart}
                className="btn-terracotta"
                style={{
                  flex: 1, padding: '10px 0', backgroundColor: '#C8674C', color: '#FFFFFF',
                  borderRadius: 12, fontSize: 12, fontWeight: 600, transition: 'background-color 0.15s',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                }}
              >
                <RefreshCw style={{ width: 16, height: 16 }} /> Try Quiz Again
              </button>
              <button
                onClick={onClose}
                className="btn-white"
                style={{
                  padding: '10px 20px', backgroundColor: '#FFFFFF', border: '1px solid #E9DFD0',
                  color: '#2A2420', borderRadius: 12, fontSize: 12, fontWeight: 600,
                  transition: 'background-color 0.15s',
                }}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
