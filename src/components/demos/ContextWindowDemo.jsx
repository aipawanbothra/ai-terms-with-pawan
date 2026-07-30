import React, { useState } from 'react';
import { Sliders, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function ContextWindowDemo() {
  const [maxTokens, setMaxTokens] = useState(8000);
  const [historyCount, setHistoryCount] = useState(12);

  const systemPromptTokens = 800;
  const historyTokens = historyCount * 600;
  const userQueryTokens = 400;
  const ragContextTokens = 2500;
  const totalNeeded = systemPromptTokens + historyTokens + userQueryTokens + ragContextTokens;
  const isOverflow = totalNeeded > maxTokens;
  const overflowAmount = Math.max(0, totalNeeded - maxTokens);
  const usedPercentage = Math.min(100, Math.round((totalNeeded / maxTokens) * 100));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Sliders style={{ width: 20, height: 20, color: '#92400E' }} />
          <h4 style={{ fontWeight: 600, color: '#111827' }}>Context Window Capacity Simulator</h4>
        </div>
        <span className="font-mono" style={{ fontSize: 12, padding: '2px 8px', borderRadius: 4, backgroundColor: '#FEF3C7', color: '#78350F', border: '1px solid #FCD34D' }}>
          Limit: {maxTokens.toLocaleString()} tokens
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, backgroundColor: '#FFFFFF', padding: 12, border: '1px solid #E5E7EB', borderRadius: 8 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 500, color: '#374151' }}>
            <span>Model Context Limit</span>
            <span className="font-mono">{maxTokens.toLocaleString()} tokens</span>
          </div>
          <input type="range" min="4000" max="32000" step="4000" value={maxTokens}
            onChange={(e) => setMaxTokens(Number(e.target.value))}
            style={{ width: '100%', accentColor: '#D97706', cursor: 'pointer' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: '#9CA3AF' }}>
            <span>4k (Legacy)</span><span>16k</span><span>32k (Standard)</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 500, color: '#374151' }}>
            <span>Chat History Length</span>
            <span className="font-mono">{historyCount} messages</span>
          </div>
          <input type="range" min="2" max="30" step="2" value={historyCount}
            onChange={(e) => setHistoryCount(Number(e.target.value))}
            style={{ width: '100%', accentColor: '#0D9488', cursor: 'pointer' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: '#9CA3AF' }}>
            <span>Short Chat</span><span>Long Discussion</span>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 500, color: '#374151' }}>
          <span>Context Memory Usage</span>
          <span className="font-mono" style={{ fontWeight: 700, color: isOverflow ? '#E11D48' : '#047857' }}>
            {totalNeeded.toLocaleString()} / {maxTokens.toLocaleString()} tokens ({usedPercentage}%)
          </span>
        </div>
        <div style={{ width: '100%', height: 28, backgroundColor: '#E5E7EB', borderRadius: 8, overflow: 'hidden', display: 'flex', border: '1px solid #D1D5DB', position: 'relative' }}>
          <div style={{ width: `${(systemPromptTokens / maxTokens) * 100}%`, backgroundColor: '#8B5CF6', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: '#FFFFFF', fontWeight: 600 }} className="font-mono" title={`System Prompt: ${systemPromptTokens} tokens`}>System</div>
          <div style={{ width: `${(historyTokens / maxTokens) * 100}%`, backgroundColor: '#F59E0B', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: '#FFFFFF', fontWeight: 600 }} className="font-mono" title={`History: ${historyTokens} tokens`}>History ({historyTokens})</div>
          <div style={{ width: `${(ragContextTokens / maxTokens) * 100}%`, backgroundColor: '#14B8A6', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: '#FFFFFF', fontWeight: 600 }} className="font-mono" title={`RAG: ${ragContextTokens} tokens`}>RAG ({ragContextTokens})</div>
          <div style={{ width: `${(userQueryTokens / maxTokens) * 100}%`, backgroundColor: '#0EA5E9', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: '#FFFFFF', fontWeight: 600 }} className="font-mono" title={`User Query: ${userQueryTokens} tokens`}>Query</div>
        </div>
      </div>

      {isOverflow ? (
        <div style={{ backgroundColor: '#FFF1F2', border: '1px solid #FECDD3', color: '#9F1239', padding: 10, borderRadius: 8, fontSize: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
          <AlertCircle style={{ width: 16, height: 16, color: '#E11D48', flexShrink: 0 }} />
          <span><strong>Context Overflow!</strong> Exceeding window by {overflowAmount.toLocaleString()} tokens. Earlier chat messages will be truncated or dropped from memory!</span>
        </div>
      ) : (
        <div style={{ backgroundColor: '#ECFDF5', border: '1px solid #A7F3D0', color: '#065F46', padding: 10, borderRadius: 8, fontSize: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
          <CheckCircle2 style={{ width: 16, height: 16, color: '#059669', flexShrink: 0 }} />
          <span><strong>Within Window Capacity.</strong> All instructions, past conversation, and retrieved documents fit comfortably inside the working memory.</span>
        </div>
      )}
    </div>
  );
}
