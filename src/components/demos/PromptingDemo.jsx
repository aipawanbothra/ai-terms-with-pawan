import React, { useState } from 'react';
import { MessageSquareText, Sparkles, Copy, Check } from 'lucide-react';

export default function PromptingDemo() {
  const [activeTab, setActiveTab] = useState('structured');
  const [copied, setCopied] = useState(false);

  const weakPrompt = "Explain machine learning.";
  const structuredPrompt = `System: You are an expert AI professor named Pawan.
Role: Patient teacher for high school students.
Task: Explain "Machine Learning" in 3 simple sentences.
Constraint: Use a sports training analogy. No complex jargon.
Format: 3 bullet points with emojis.`;

  const copyPrompt = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <MessageSquareText style={{ width: 20, height: 20, color: '#92400E' }} />
          <h4 style={{ fontWeight: 600, color: '#111827' }}>Prompt Engineering Comparison</h4>
        </div>
        <div style={{ display: 'flex', backgroundColor: '#FFFFFF', padding: 4, border: '1px solid #E5E7EB', borderRadius: 8, fontSize: 12, fontWeight: 500 }}>
          <button onClick={() => setActiveTab('weak')}
            style={{
              padding: '4px 12px', borderRadius: 6, transition: 'all 0.15s',
              backgroundColor: activeTab === 'weak' ? '#FFE4E6' : 'transparent',
              color: activeTab === 'weak' ? '#881337' : '#4B5563',
              fontWeight: activeTab === 'weak' ? 600 : 400,
            }}>
            Vague Prompt
          </button>
          <button onClick={() => setActiveTab('structured')}
            style={{
              padding: '4px 12px', borderRadius: 6, transition: 'all 0.15s',
              backgroundColor: activeTab === 'structured' ? '#D97706' : 'transparent',
              color: activeTab === 'structured' ? '#FFFFFF' : '#4B5563',
              fontWeight: activeTab === 'structured' ? 600 : 400,
            }}>
            Structured Prompt
          </button>
        </div>
      </div>

      <div style={{ backgroundColor: '#FFFFFF', padding: 12, border: '1px solid #E5E7EB', borderRadius: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div className="font-mono" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, color: '#6B7280' }}>
          <span>{activeTab === 'weak' ? 'Basic User Query' : 'Engineered System + User Payload'}</span>
          <button onClick={() => copyPrompt(activeTab === 'weak' ? weakPrompt : structuredPrompt)}
            style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#92400E', fontSize: 12 }}>
            {copied ? <Check style={{ width: 14, height: 14, color: '#059669' }} /> : <Copy style={{ width: 14, height: 14 }} />}
            {copied ? 'Copied!' : 'Copy Prompt'}
          </button>
        </div>

        <pre className="font-mono" style={{ padding: 12, backgroundColor: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: 8, fontSize: 12, color: '#1F2937', whiteSpace: 'pre-wrap', margin: 0 }}>
          {activeTab === 'weak' ? weakPrompt : structuredPrompt}
        </pre>
      </div>

      <div style={{ backgroundColor: 'rgba(255,251,235,0.7)', border: '1px solid #FDE68A', padding: 12, borderRadius: 12, fontSize: 12, display: 'flex', flexDirection: 'column', gap: 4, color: '#451A03' }}>
        <div style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4, color: '#78350F' }}>
          <Sparkles style={{ width: 16, height: 16, color: '#92400E' }} /> Expected Model Output Quality:
        </div>
        {activeTab === 'weak' ? (
          <p style={{ color: '#374151' }}>Generates a generic, textbook-style multi-paragraph essay that might be dry or too technical for students.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, color: '#78350F' }}>
            <p>🏈 1. Machine learning is like training a soccer player by practicing thousands of penalty kicks rather than just reading rulebooks.</p>
            <p>📈 2. Instead of writing rigid rules, we show the computer millions of examples until it learns how to score on its own.</p>
            <p>🏆 3. The more practice data the AI gets, the better its instinct becomes at making accurate predictions!</p>
          </div>
        )}
      </div>
    </div>
  );
}
