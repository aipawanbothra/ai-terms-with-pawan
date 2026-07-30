import React, { useState } from 'react';
import { Eye, Sparkles } from 'lucide-react';

export default function AttentionDemo() {
  const sentence = ["The", "animal", "didn't", "cross", "the", "street", "because", "it", "was", "too", "tired"];
  const attentionWeights = {
    7: { 1: 0.85, 0: 0.1, 7: 0.95, 10: 0.72, 5: 0.05 },
    1: { 0: 0.4, 1: 1.0, 7: 0.85, 10: 0.6 },
    5: { 4: 0.5, 5: 1.0, 3: 0.45 },
    10: { 1: 0.75, 7: 0.8, 10: 1.0 }
  };
  const [selectedWordIdx, setSelectedWordIdx] = useState(7);
  const currentWeights = attentionWeights[selectedWordIdx] || { [selectedWordIdx]: 1.0 };

  const getWordStyle = (idx) => {
    const weight = currentWeights[idx] || 0;
    const isSelected = idx === selectedWordIdx;
    if (isSelected) return { backgroundColor: '#DC2626', color: '#FFFFFF', border: '2px solid #991B1B', fontWeight: 700, transform: 'scale(1.1)', boxShadow: '0 0 0 3px #FECACA' };
    if (weight > 0.7) return { backgroundColor: '#FBBF24', color: '#451A03', fontWeight: 600, border: '1px solid #F59E0B', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' };
    if (weight > 0.4) return { backgroundColor: '#FDE68A', color: '#78350F', border: '1px solid #FCD34D' };
    if (weight > 0.1) return { backgroundColor: '#FFFBEB', color: '#92400E', border: '1px solid #FDE68A' };
    return { backgroundColor: '#F3F4F6', color: '#374151', border: '1px solid #E5E7EB' };
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Eye style={{ width: 20, height: 20, color: '#0F766E' }} />
          <h4 style={{ fontWeight: 600, color: '#111827' }}>Self-Attention Weight Matrix</h4>
        </div>
        <span className="font-mono" style={{ fontSize: 12, color: '#6B7280' }}>Transformer Layer 12</span>
      </div>

      <p style={{ fontSize: 12, color: '#4B5563' }}>
        Click any word below to see which other words the model's <strong>Attention spotlight</strong> connects it with when calculating meaning.
      </p>

      <div style={{ backgroundColor: '#FFFFFF', padding: 16, border: '1px solid #E5E7EB', borderRadius: 12, boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {sentence.map((word, idx) => {
            const weight = currentWeights[idx] || 0;
            const isSelected = idx === selectedWordIdx;
            return (
              <button key={idx} onClick={() => setSelectedWordIdx(idx)} className="font-mono"
                style={{ padding: '6px 12px', fontSize: 12, borderRadius: 8, transition: 'all 0.2s', ...getWordStyle(idx) }}>
                {word}
                {weight > 0.1 && !isSelected && (
                  <span style={{ marginLeft: 4, fontSize: 9, opacity: 0.85 }}>({Math.round(weight * 100)}%)</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ backgroundColor: '#F0FDFA', border: '1px solid #99F6E4', padding: 12, borderRadius: 8, fontSize: 12, color: '#042F2E', display: 'flex', flexDirection: 'column', gap: 4 }}>
        <div style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4, color: '#134E4A' }}>
          <Sparkles style={{ width: 14, height: 14, color: '#0F766E' }} />
          Attention Insight for "{sentence[selectedWordIdx]}":
        </div>
        {selectedWordIdx === 7 ? (
          <p>When processing pronoun <strong>"it"</strong>, the model pays <strong>85% attention</strong> to <strong>"animal"</strong> and <strong>72% attention</strong> to <strong>"tired"</strong>. It correctly resolves that "it" refers to the animal, not the street!</p>
        ) : (
          <p>The model computes query-key vector dot products between <strong>"{sentence[selectedWordIdx]}"</strong> and all other tokens simultaneously to build context.</p>
        )}
      </div>
    </div>
  );
}
