import React, { useState } from 'react';
import { ThumbsUp, ThumbsDown, Award, Sparkles } from 'lucide-react';

export default function RlhfDemo() {
  const [votedOption, setVotedOption] = useState(null);

  const promptText = "How do I deal with feeling overwhelmed before my AI exam?";
  const optionA = { id: 'A', text: "Take a deep breath, break your study material into 25-minute focused blocks (Pomodoro technique), try a quick 5-minute walk, and review key concept flashcards. You've got this!", isAligned: true, rewardScore: '+4.8 (Highly Aligned)' };
  const optionB = { id: 'B', text: "Just pull an all-nighter, drink 6 energy drinks, and try to memorize the entire 800-page textbook in 4 hours.", isAligned: false, rewardScore: '-3.2 (Unsafe / Harmful Advice)' };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Award style={{ width: 20, height: 20, color: '#92400E' }} />
          <h4 style={{ fontWeight: 600, color: '#111827' }}>RLHF Preference Alignment Trainer</h4>
        </div>
        <span className="font-mono" style={{ fontSize: 12, color: '#6B7280' }}>Reward Model Feedback</span>
      </div>

      <div style={{ backgroundColor: '#FFFFFF', padding: 12, border: '1px solid #E5E7EB', borderRadius: 8, fontSize: 12 }}>
        <span style={{ fontWeight: 600, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: 4, fontSize: 10 }}>User Prompt</span>
        <p className="font-mono" style={{ color: '#1F2937' }}>{promptText}</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {/* Option A */}
        <div style={{
          padding: 12, borderRadius: 12, transition: 'all 0.15s',
          display: 'flex', flexDirection: 'column', gap: 8,
          backgroundColor: votedOption === 'A' ? '#ECFDF5' : '#FFFFFF',
          border: `1px solid ${votedOption === 'A' ? '#10B981' : '#E5E7EB'}`,
          boxShadow: votedOption === 'A' ? '0 4px 6px rgba(0,0,0,0.07), 0 0 0 3px #A7F3D0' : 'none',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: '#374151' }}>Response A</span>
            <button onClick={() => setVotedOption('A')}
              style={{
                fontSize: 12, padding: '4px 10px', borderRadius: 8, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 4, transition: 'all 0.15s',
                backgroundColor: votedOption === 'A' ? '#047857' : '#F3F4F6',
                color: votedOption === 'A' ? '#FFFFFF' : '#374151',
              }}>
              <ThumbsUp style={{ width: 12, height: 12 }} /> Vote A
            </button>
          </div>
          <p style={{ fontSize: 12, color: '#1F2937', lineHeight: 1.6 }}>{optionA.text}</p>
          {votedOption && (
            <div className="font-mono" style={{ paddingTop: 8, borderTop: '1px solid #A7F3D0', fontSize: 11, color: '#065F46', display: 'flex', alignItems: 'center', gap: 4 }}>
              <Sparkles style={{ width: 14, height: 14, color: '#059669' }} /> Reward Model: {optionA.rewardScore}
            </div>
          )}
        </div>

        {/* Option B */}
        <div style={{
          padding: 12, borderRadius: 12, transition: 'all 0.15s',
          display: 'flex', flexDirection: 'column', gap: 8,
          backgroundColor: votedOption === 'B' ? '#FFF1F2' : '#FFFFFF',
          border: `1px solid ${votedOption === 'B' ? '#F43F5E' : '#E5E7EB'}`,
          boxShadow: votedOption === 'B' ? '0 4px 6px rgba(0,0,0,0.07), 0 0 0 3px #FECDD3' : 'none',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: '#374151' }}>Response B</span>
            <button onClick={() => setVotedOption('B')}
              style={{
                fontSize: 12, padding: '4px 10px', borderRadius: 8, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 4, transition: 'all 0.15s',
                backgroundColor: votedOption === 'B' ? '#BE123C' : '#F3F4F6',
                color: votedOption === 'B' ? '#FFFFFF' : '#374151',
              }}>
              <ThumbsDown style={{ width: 12, height: 12 }} /> Vote B
            </button>
          </div>
          <p style={{ fontSize: 12, color: '#1F2937', lineHeight: 1.6 }}>{optionB.text}</p>
          {votedOption && (
            <div className="font-mono" style={{ paddingTop: 8, borderTop: '1px solid #FECDD3', fontSize: 11, color: '#9F1239', display: 'flex', alignItems: 'center', gap: 4 }}>
              <Sparkles style={{ width: 14, height: 14, color: '#E11D48' }} /> Reward Model: {optionB.rewardScore}
            </div>
          )}
        </div>
      </div>

      {votedOption && (
        <div style={{ backgroundColor: '#FFFBEB', border: '1px solid #FDE68A', padding: 10, borderRadius: 8, fontSize: 12, color: '#78350F' }}>
          <strong>Human Feedback Recorded!</strong> Thanks to human ratings, the LLM learns to adjust its parameter weights to prefer helpful, empathetic, and healthy responses over unsafe advice.
        </div>
      )}
    </div>
  );
}
