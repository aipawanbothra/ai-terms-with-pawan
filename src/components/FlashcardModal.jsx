import React, { useState } from 'react';
import { X, RotateCw, ChevronLeft, ChevronRight, BookOpen, Lightbulb } from 'lucide-react';
import { AI_TERMS } from '../data/aiTermsData';

export default function FlashcardModal({ isOpen, onClose }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  if (!isOpen) return null;

  const term = AI_TERMS[currentIdx];

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIdx((prev) => (prev + 1) % AI_TERMS.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIdx((prev) => (prev - 1 + AI_TERMS.length) % AI_TERMS.length);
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
        borderRadius: 16, maxWidth: 480, width: '100%', padding: 24,
        boxShadow: '0 25px 50px rgba(0,0,0,0.25)',
        display: 'flex', flexDirection: 'column', gap: 20,
        position: 'relative',
      }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E9DFD0', paddingBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <BookOpen style={{ width: 20, height: 20, color: '#3F6C5E' }} />
            <h3 className="font-serif" style={{ fontSize: 20, color: '#2A2420' }}>Student Flashcard Study Mode</h3>
          </div>
          <button onClick={onClose} style={{ padding: 4, borderRadius: 8, color: '#9CA3AF', transition: 'color 0.15s' }}>
            <X style={{ width: 20, height: 20 }} />
          </button>
        </div>

        {/* Card Counter */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, color: '#7A7267' }}>
          <span>Card {currentIdx + 1} of {AI_TERMS.length}</span>
          <span className="font-mono" style={{ backgroundColor: '#F7EDE8', color: '#C8674C', padding: '2px 10px', borderRadius: 4, fontWeight: 700 }}>
            {term.level}
          </span>
        </div>

        {/* Flashcard */}
        <div
          onClick={() => setIsFlipped(!isFlipped)}
          style={{ width: '100%', height: 256, cursor: 'pointer', perspective: 1000 }}
        >
          <div style={{
            position: 'relative', width: '100%', height: '100%',
            borderRadius: 16, border: '1px solid #E9DFD0', padding: 24,
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
            backgroundColor: isFlipped ? '#FDFBF7' : '#FFFFFF',
            transition: 'transform 0.5s',
            transformStyle: 'preserve-3d',
            transform: isFlipped ? 'rotateY(180deg)' : 'none',
          }}>
            {!isFlipped ? (
              /* Front */
              <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', gap: 12 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#C8674C', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Concept</span>
                <h2 className="font-serif" style={{ fontSize: 28, color: '#2A2420' }}>{term.name}</h2>
                <p style={{ fontSize: 12, color: '#7A7267', fontStyle: 'italic', padding: '0 16px' }}>"{term.tagline}"</p>
                <div style={{ paddingTop: 16, fontSize: 11, color: '#3F6C5E', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 4 }}>
                  <RotateCw style={{ width: 14, height: 14 }} /> Click card to flip & reveal analogy
                </div>
              </div>
            ) : (
              /* Back */
              <div style={{
                height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                textAlign: 'left', gap: 8, transform: 'rotateY(180deg)',
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <span style={{ fontSize: 10, fontWeight: 700, color: '#B06000', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Lightbulb style={{ width: 14, height: 14, color: '#D4A24C' }} /> Intuitive Analogy
                  </span>
                  <p style={{ fontSize: 12, color: '#2A2420', lineHeight: 1.6, fontWeight: 500 }}>
                    "{term.analogy}"
                  </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 4, paddingTop: 8, borderTop: '1px solid #E9DFD0' }}>
                  <span style={{ fontSize: 10, fontWeight: 700, color: '#3F6C5E', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Core Takeaway
                  </span>
                  <p style={{ fontSize: 11, color: 'rgba(42,36,32,0.8)', lineHeight: 1.6, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' }}>
                    {term.explanation}
                  </p>
                </div>

                <div className="font-mono" style={{ fontSize: 10, color: '#9CA3AF', textAlign: 'center' }}>
                  Click card to flip back
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 8 }}>
          <button
            onClick={handlePrev}
            className="btn-white"
            style={{
              padding: '8px 16px', backgroundColor: '#FFFFFF', border: '1px solid #E9DFD0',
              borderRadius: 12, fontSize: 12, fontWeight: 600,
              display: 'flex', alignItems: 'center', gap: 4, color: '#2A2420',
              transition: 'background-color 0.15s',
            }}
          >
            <ChevronLeft style={{ width: 16, height: 16 }} /> Previous
          </button>

          <button
            onClick={() => setIsFlipped(!isFlipped)}
            style={{
              padding: '8px 16px', backgroundColor: '#F7EDE8', color: '#C8674C',
              borderRadius: 12, fontSize: 12, fontWeight: 600,
              display: 'flex', alignItems: 'center', gap: 4,
            }}
          >
            <RotateCw style={{ width: 14, height: 14 }} /> Flip Card
          </button>

          <button
            onClick={handleNext}
            className="btn-terracotta"
            style={{
              padding: '8px 16px', backgroundColor: '#C8674C', color: '#FFFFFF',
              borderRadius: 12, fontSize: 12, fontWeight: 600,
              display: 'flex', alignItems: 'center', gap: 4,
              transition: 'background-color 0.15s',
            }}
          >
            Next <ChevronRight style={{ width: 16, height: 16 }} />
          </button>
        </div>
      </div>
    </div>
  );
}
