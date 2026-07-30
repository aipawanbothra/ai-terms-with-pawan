import React, { useState } from 'react';
import { Compass, Sparkles } from 'lucide-react';

export default function VectorDemo() {
  const words = [
    { id: 'king', label: 'King', x: 75, y: 25, category: 'Royalty' },
    { id: 'queen', label: 'Queen', x: 75, y: 75, category: 'Royalty' },
    { id: 'man', label: 'Man', x: 25, y: 25, category: 'Gender' },
    { id: 'woman', label: 'Woman', x: 25, y: 75, category: 'Gender' },
    { id: 'apple', label: 'Apple', x: 15, y: 50, category: 'Fruit' },
    { id: 'banana', label: 'Banana', x: 30, y: 50, category: 'Fruit' },
    { id: 'cat', label: 'Cat', x: 85, y: 50, category: 'Animal' },
  ];

  const [selectedWords, setSelectedWords] = useState(['king', 'man', 'woman', 'queen']);
  const [activeFormula, setActiveFormula] = useState(true);

  const toggleWord = (id) => {
    if (selectedWords.includes(id)) {
      setSelectedWords(selectedWords.filter((w) => w !== id));
    } else {
      setSelectedWords([...selectedWords, id]);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Compass style={{ width: 20, height: 20, color: '#0F766E' }} />
          <h4 style={{ fontWeight: 600, color: '#111827' }}>2D Vector Embedding Map</h4>
        </div>
        <button onClick={() => setActiveFormula(!activeFormula)}
          style={{
            fontSize: 12, padding: '4px 10px', borderRadius: 20, border: `1px solid ${activeFormula ? '#5EEAD4' : '#D1D5DB'}`,
            backgroundColor: activeFormula ? '#CCFBF1' : '#FFFFFF', color: activeFormula ? '#115E59' : '#4B5563',
            display: 'flex', alignItems: 'center', gap: 4, transition: 'all 0.15s',
          }}>
          <Sparkles style={{ width: 12, height: 12 }} /> Vector Math Formula
        </button>
      </div>

      <p style={{ fontSize: 12, color: '#4B5563' }}>
        In an embedding space, semantic meanings become geometric coordinates. Words with similar meanings sit close together.
      </p>

      {activeFormula && (
        <div className="font-mono" style={{ backgroundColor: '#F0FDFA', border: '1px solid #99F6E4', padding: 10, borderRadius: 8, fontSize: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ color: '#134E4A' }}>
            Vector(<strong style={{ color: '#0F766E' }}>King</strong>) - Vector(<strong style={{ color: '#0F766E' }}>Man</strong>) + Vector(<strong style={{ color: '#0F766E' }}>Woman</strong>) ≈ Vector(<strong style={{ color: '#0F766E' }}>Queen</strong>)
          </span>
          <span style={{ color: '#0D9488', fontSize: 10 }}>Dist: 0.98 Cosine Similarity</span>
        </div>
      )}

      <div style={{ position: 'relative', width: '100%', height: 224, backgroundColor: '#FFFFFF', border: '1px solid #E5E7EB', borderRadius: 12, overflow: 'hidden', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.06)' }}>
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
          <line x1="75%" y1="25%" x2="25%" y2="25%" stroke="#3F6C5E" strokeDasharray="4 4" strokeWidth="1.5" opacity="0.6" />
          <line x1="75%" y1="75%" x2="25%" y2="75%" stroke="#3F6C5E" strokeDasharray="4 4" strokeWidth="1.5" opacity="0.6" />
          <line x1="75%" y1="25%" x2="75%" y2="75%" stroke="#C8674C" strokeWidth="2" opacity="0.8" />
          <line x1="25%" y1="25%" x2="25%" y2="75%" stroke="#C8674C" strokeWidth="2" opacity="0.8" />
        </svg>

        {words.map((word) => {
          const isSelected = selectedWords.includes(word.id);
          return (
            <button key={word.id} onClick={() => toggleWord(word.id)}
              className="font-mono"
              style={{
                position: 'absolute', left: `${word.x}%`, top: `${word.y}%`,
                transform: `translate(-50%, -50%) ${isSelected ? 'scale(1.1)' : 'scale(1)'}`,
                padding: '4px 10px', borderRadius: 20, fontSize: 12, fontWeight: 500, transition: 'all 0.2s',
                backgroundColor: isSelected ? '#0F766E' : '#F3F4F6',
                color: isSelected ? '#FFFFFF' : '#374151',
                border: isSelected ? '2px solid #134E4A' : '1px solid #D1D5DB',
                boxShadow: isSelected ? '0 0 0 3px #99F6E4, 0 2px 4px rgba(0,0,0,0.1)' : '0 1px 2px rgba(0,0,0,0.05)',
              }}>
              {word.label}
            </button>
          );
        })}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12, color: '#6B7280', paddingTop: 4 }}>
        <span>Click points to select concepts</span>
        <span className="font-mono">Coordinates: 1,536 Dimensions reduced to 2D</span>
      </div>
    </div>
  );
}
