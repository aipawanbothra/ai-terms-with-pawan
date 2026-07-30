import React from 'react';
import { Bookmark, Volume2, Sparkles } from 'lucide-react';
import TokenDemo from './demos/TokenDemo';
import VectorDemo from './demos/VectorDemo';
import ContextWindowDemo from './demos/ContextWindowDemo';
import AttentionDemo from './demos/AttentionDemo';
import TemperatureDemo from './demos/TemperatureDemo';
import RagDemo from './demos/RagDemo';
import McpDemo from './demos/McpDemo';
import AgentDemo from './demos/AgentDemo';
import RlhfDemo from './demos/RlhfDemo';
import HallucinationDemo from './demos/HallucinationDemo';
import PromptingDemo from './demos/PromptingDemo';

export default function TermCard({ term, termIndex, totalInChapter, chapterName, isBookmarked, onToggleBookmark, audioEnabled, onSpeak }) {
  const renderDemoComponent = () => {
    switch (term.demo) {
      case 'tokens': return <TokenDemo />;
      case 'vectors': return <VectorDemo />;
      case 'context-window': return <ContextWindowDemo />;
      case 'attention': return <AttentionDemo />;
      case 'temperature': return <TemperatureDemo />;
      case 'rag': return <RagDemo />;
      case 'mcp': return <McpDemo />;
      case 'agents': return <AgentDemo />;
      case 'rlhf': return <RlhfDemo />;
      case 'hallucination': return <HallucinationDemo />;
      case 'prompting': return <PromptingDemo />;
      default: return null;
    }
  };

  return (
    <article id={term.id} style={{ scrollMarginTop: 32, display: 'flex', flexDirection: 'column', gap: 24, paddingBottom: 48, borderBottom: '1px solid #E9DFD0' }}>
      {/* Category Tracker Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div className="font-mono" style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
          <span style={{ color: '#C8674C' }}>{chapterName || 'THE FOUNDATION'}</span>
          <span style={{ color: '#9A8F82', fontWeight: 400, marginLeft: 8 }}>
            / {termIndex + 1} OF {totalInChapter || 5}
          </span>
        </div>

        {/* Top Right Action Icons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {audioEnabled && (
            <button
              onClick={() => onSpeak(`${term.name}. ${term.explanation}. ${term.analogy}`)}
              className="btn-speaker"
              style={{
                width: 32, height: 32, borderRadius: '50%',
                border: '1px solid rgba(200,103,76,0.4)', color: '#C8674C',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.15s',
              }}
              title="Listen to Explanation"
            >
              <Volume2 style={{ width: 16, height: 16 }} />
            </button>
          )}

          <button
            onClick={() => onToggleBookmark(term.id)}
            className={isBookmarked ? '' : 'btn-bookmark'}
            style={{
              width: 32, height: 32, borderRadius: '50%',
              border: `1px solid ${isBookmarked ? '#C8674C' : '#E9DFD0'}`,
              backgroundColor: isBookmarked ? '#C8674C' : 'transparent',
              color: isBookmarked ? '#FFFFFF' : '#8A7A6B',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.15s',
            }}
            title={isBookmarked ? 'Remove Bookmark' : 'Bookmark Term'}
          >
            <Bookmark style={{ width: 16, height: 16, fill: isBookmarked ? 'white' : 'none' }} />
          </button>
        </div>
      </div>

      {/* Term Main Heading & Subheading */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <h1 className="font-serif" style={{ fontSize: 42, fontWeight: 600, color: '#2A2420', lineHeight: 1.1, letterSpacing: '-0.01em' }}>
          {term.name}
        </h1>
        <p className="font-serif" style={{ fontSize: 20, color: '#C8674C', fontWeight: 500, lineHeight: 1.4 }}>
          {term.tagline}
        </p>
      </div>

      {/* Main Technical Explanation */}
      <p style={{ fontSize: 16, color: 'rgba(42,36,32,0.9)', lineHeight: 1.75 }}>
        {term.explanation}
      </p>

      {/* Analogy Box */}
      <div style={{
        borderRadius: 16, borderLeft: '3px solid #C8674C',
        backgroundColor: '#F4ECE1', padding: 24,
        display: 'flex', flexDirection: 'column', gap: 12,
      }}>
        <div className="font-mono" style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#C8674C' }}>
          THINK OF IT LIKE THIS
        </div>
        <p style={{ fontSize: 15, color: 'rgba(42,36,32,0.9)', lineHeight: 1.75 }}>
          {term.analogy}
        </p>
      </div>

      {/* Real World Example Box */}
      {term.example && (
        <div style={{
          borderRadius: 16, border: '1px solid #E9DFD0',
          backgroundColor: '#FFFFFF', padding: 24,
          display: 'flex', flexDirection: 'column', gap: 8,
        }}>
          <div className="font-mono" style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#8A7A6B' }}>
            IN PRACTICE
          </div>
          <p className="font-mono" style={{ fontSize: 13, color: 'rgba(42,36,32,0.9)', lineHeight: 1.65 }}>
            {term.example}
          </p>
        </div>
      )}

      {/* Interactive Visual Simulator Box */}
      {term.demo && (
        <div style={{
          borderRadius: 16, border: '1px solid #E9DFD0',
          backgroundColor: '#FFFFFF', padding: 24,
          display: 'flex', flexDirection: 'column', gap: 16,
          boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
        }}>
          <div className="font-mono" style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#C8674C', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Sparkles style={{ width: 16, height: 16, color: '#C8674C' }} /> INTERACTIVE VISUAL SIMULATOR
          </div>
          <div>{renderDemoComponent()}</div>
        </div>
      )}
    </article>
  );
}
