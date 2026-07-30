import React, { useState } from 'react';
import { Layers } from 'lucide-react';

export default function TokenDemo() {
  const [inputText, setInputText] = useState("AI terms with Pawan makes complex machine learning simple and fun!");

  const tokenizeText = (text) => {
    if (!text) return [];
    const words = text.match(/[\w']+|[^\w\s]|\s+/g) || [];
    const colorStyles = [
      { bg: '#FEF3C7', color: '#78350F', border: '#FCD34D' },
      { bg: '#CCFBF1', color: '#134E4A', border: '#5EEAD4' },
      { bg: '#FFE4E6', color: '#881337', border: '#FDA4AF' },
      { bg: '#E0F2FE', color: '#0C4A6E', border: '#7DD3FC' },
      { bg: '#F3E8FF', color: '#581C87', border: '#D8B4FE' },
      { bg: '#D1FAE5', color: '#064E3B', border: '#6EE7B7' },
    ];
    let colorIdx = 0;
    const tokens = [];
    words.forEach((w) => {
      if (w.length > 5 && !w.includes(' ')) {
        const mid = Math.floor(w.length / 2);
        tokens.push({ text: w.slice(0, mid), style: colorStyles[colorIdx % colorStyles.length] });
        colorIdx++;
        tokens.push({ text: w.slice(mid), style: colorStyles[colorIdx % colorStyles.length] });
        colorIdx++;
      } else {
        tokens.push({ text: w, style: colorStyles[colorIdx % colorStyles.length] });
        colorIdx++;
      }
    });
    return tokens;
  };

  const tokens = tokenizeText(inputText);
  const charCount = inputText.length;
  const tokenCount = tokens.length;
  const estCost = (tokenCount * 0.000005).toFixed(6);

  const presets = [
    "AI terms with Pawan makes complex machine learning simple!",
    "Attention is all you need for Transformer models.",
    "Prompt: Explain quantum entanglement in 3 bullet points."
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Layers style={{ width: 20, height: 20, color: '#92400E' }} />
          <h4 style={{ fontWeight: 600, color: '#111827' }}>Interactive Tokenizer Simulator</h4>
        </div>
        <span className="font-mono" style={{ fontSize: 12, color: '#6B7280' }}>BPE Tokenizer</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <label style={{ fontSize: 12, fontWeight: 500, color: '#374151' }}>Type or paste text to tokenize:</label>
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          rows={2}
          className="font-mono"
          style={{ width: '100%', padding: 10, fontSize: 14, backgroundColor: '#FFFFFF', border: '1px solid #D1D5DB', borderRadius: 8, outline: 'none', resize: 'vertical' }}
          placeholder="Type something..."
        />
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
        <span style={{ fontSize: 12, color: '#6B7280' }}>Presets:</span>
        {presets.map((preset, idx) => (
          <button key={idx} onClick={() => setInputText(preset)}
            style={{ fontSize: 12, backgroundColor: '#FFFFFF', border: '1px solid #E5E7EB', padding: '4px 10px', borderRadius: 20, fontWeight: 500, transition: 'background-color 0.15s' }}>
            Sample {idx + 1}
          </button>
        ))}
      </div>

      <div style={{ backgroundColor: '#FFFFFF', padding: 12, border: '1px solid #E5E7EB', borderRadius: 8, minHeight: 70 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
          {tokens.map((tok, idx) => (
            <span key={idx} className="font-mono"
              style={{ padding: '2px 8px', fontSize: 12, border: `1px solid ${tok.style.border}`, borderRadius: 4, backgroundColor: tok.style.bg, color: tok.style.color, transition: 'transform 0.15s' }}
              title={`Token #${idx + 1}`}>
              {tok.text === ' ' ? '␣' : tok.text}
            </span>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, paddingTop: 8, borderTop: '1px solid #E5E7EB', textAlign: 'center' }}>
        <div style={{ backgroundColor: '#FFFBEB', padding: 8, borderRadius: 8, border: '1px solid #FDE68A' }}>
          <div style={{ fontSize: 12, color: '#92400E', fontWeight: 500 }}>Token Count</div>
          <div className="font-mono" style={{ fontSize: 18, fontWeight: 700, color: '#78350F' }}>{tokenCount}</div>
        </div>
        <div style={{ backgroundColor: '#F0FDFA', padding: 8, borderRadius: 8, border: '1px solid #99F6E4' }}>
          <div style={{ fontSize: 12, color: '#115E59', fontWeight: 500 }}>Characters</div>
          <div className="font-mono" style={{ fontSize: 18, fontWeight: 700, color: '#134E4A' }}>{charCount}</div>
        </div>
        <div style={{ backgroundColor: '#FAF5FF', padding: 8, borderRadius: 8, border: '1px solid #E9D5FF' }}>
          <div style={{ fontSize: 12, color: '#6B21A8', fontWeight: 500 }}>Est. API Cost</div>
          <div className="font-mono" style={{ fontSize: 18, fontWeight: 700, color: '#581C87' }}>${estCost}</div>
        </div>
      </div>
    </div>
  );
}
