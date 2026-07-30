import React, { useState } from 'react';
import { Thermometer } from 'lucide-react';

export default function TemperatureDemo() {
  const [temperature, setTemperature] = useState(0.2);

  const logits = [
    { word: 'Python', rawLogit: 4.5 },
    { word: 'Julia', rawLogit: 2.2 },
    { word: 'C++', rawLogit: 1.8 },
    { word: 'JavaScript', rawLogit: 1.2 },
    { word: 'Rust', rawLogit: 0.9 }
  ];

  const barColors = ['#F43F5E', '#F59E0B', '#14B8A6', '#0EA5E9', '#8B5CF6'];

  const computeProbabilities = (temp) => {
    const T = Math.max(0.01, temp);
    const expValues = logits.map((l) => Math.exp(l.rawLogit / T));
    const sumExp = expValues.reduce((a, b) => a + b, 0);
    return logits.map((l, idx) => ({ ...l, prob: Math.round((expValues[idx] / sumExp) * 100) }));
  };

  const probabilities = computeProbabilities(temperature);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Thermometer style={{ width: 20, height: 20, color: '#BE123C' }} />
          <h4 style={{ fontWeight: 600, color: '#111827' }}>Sampling Temperature Simulator</h4>
        </div>
        <span className="font-mono" style={{ fontSize: 12, padding: '2px 10px', borderRadius: 4, backgroundColor: '#FFE4E6', color: '#881337', border: '1px solid #FDA4AF', fontWeight: 700 }}>
          Temp = {temperature.toFixed(2)}
        </span>
      </div>

      <div className="font-mono" style={{ backgroundColor: '#FFFFFF', padding: 10, border: '1px solid #E5E7EB', borderRadius: 8, fontSize: 12, color: '#1F2937' }}>
        <span style={{ color: '#9CA3AF' }}>Prompt:</span> "The most popular language for AI models is..."
      </div>

      <div style={{ backgroundColor: '#FFFFFF', padding: 12, border: '1px solid #E5E7EB', borderRadius: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 500, color: '#374151' }}>
          <span>Temperature Setting</span>
          <span className="font-mono" style={{ color: '#6B7280' }}>
            {temperature < 0.3 ? 'Deterministic & Precise' : temperature < 0.7 ? 'Balanced' : 'Creative & Random'}
          </span>
        </div>
        <input type="range" min="0.0" max="1.2" step="0.05" value={temperature}
          onChange={(e) => setTemperature(Number(e.target.value))}
          style={{ width: '100%', accentColor: '#E11D48', cursor: 'pointer' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: '#6B7280' }}>
          <span>0.0 (Math / Code)</span><span>0.5 (General Assistant)</span><span>1.2 (Creative Writing)</span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ fontSize: 12, fontWeight: 500, color: '#374151' }}>Next Token Probability Distribution:</div>
        {probabilities.map((item, idx) => (
          <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <div className="font-mono" style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
              <span style={{ fontWeight: 600, color: '#111827' }}>{item.word}</span>
              <span style={{ color: '#4B5563' }}>{item.prob}%</span>
            </div>
            <div style={{ width: '100%', height: 12, backgroundColor: '#E5E7EB', borderRadius: 20, overflow: 'hidden' }}>
              <div style={{ width: `${item.prob}%`, height: '100%', backgroundColor: barColors[idx], transition: 'width 0.3s ease', borderRadius: 20 }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
