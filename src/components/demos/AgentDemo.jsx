import React, { useState, useEffect } from 'react';
import { Bot, Play, RotateCcw, CheckCircle, Search, FileEdit, CheckSquare } from 'lucide-react';

export default function AgentDemo() {
  const [stepIndex, setStepIndex] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const steps = [
    { label: 'Receive Goal', icon: Bot, desc: 'Goal: "Research quantum AI trends and send report to Pawan."', status: 'Perceiving' },
    { label: 'Plan Strategy', icon: CheckSquare, desc: 'Agent breaks goal into 3 sub-tasks: 1. Search web, 2. Synthesize, 3. Send email.', status: 'Reasoning' },
    { label: 'Execute Tool: Web Search', icon: Search, desc: 'Tool Call: web_search("Quantum AI breakthroughs 2026") -> 5 articles returned.', status: 'Acting' },
    { label: 'Execute Tool: Draft Report', icon: FileEdit, desc: 'Tool Call: write_file("quantum_ai_summary.md") -> Report written.', status: 'Acting' },
    { label: 'Goal Accomplished!', icon: CheckCircle, desc: 'Agent verifies objective complete and returns final confirmation to user.', status: 'Finished' }
  ];

  useEffect(() => {
    let timer;
    if (isRunning && stepIndex < steps.length - 1) {
      timer = setTimeout(() => setStepIndex((prev) => prev + 1), 1500);
    } else if (stepIndex === steps.length - 1) {
      setIsRunning(false);
    }
    return () => clearTimeout(timer);
  }, [isRunning, stepIndex]);

  const handleStart = () => { setStepIndex(0); setIsRunning(true); };
  const handleReset = () => { setStepIndex(0); setIsRunning(false); };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Bot style={{ width: 20, height: 20, color: '#0F766E' }} />
          <h4 style={{ fontWeight: 600, color: '#111827' }}>Autonomous Agent Loop Simulator</h4>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button onClick={handleStart} disabled={isRunning}
            style={{ fontSize: 12, padding: '4px 12px', backgroundColor: '#0F766E', color: '#FFFFFF', borderRadius: 8, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 4, opacity: isRunning ? 0.5 : 1 }}>
            <Play style={{ width: 12, height: 12 }} /> {isRunning ? 'Running Agent...' : 'Run Agent Goal'}
          </button>
          <button onClick={handleReset}
            style={{ fontSize: 12, padding: 4, backgroundColor: '#FFFFFF', border: '1px solid #D1D5DB', borderRadius: 8 }} title="Reset">
            <RotateCcw style={{ width: 14, height: 14, color: '#4B5563' }} />
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {steps.map((st, idx) => {
          const Icon = st.icon;
          const isActive = idx === stepIndex;
          const isPassed = idx < stepIndex;
          return (
            <div key={idx} style={{
              padding: 12, borderRadius: 12, border: '1px solid', transition: 'all 0.3s',
              display: 'flex', alignItems: 'flex-start', gap: 12,
              backgroundColor: isActive ? '#FFFBEB' : isPassed ? 'rgba(240,253,250,0.7)' : '#FFFFFF',
              borderColor: isActive ? '#FBBF24' : isPassed ? '#99F6E4' : '#E5E7EB',
              opacity: !isActive && !isPassed ? 0.4 : 1,
              boxShadow: isActive ? '0 4px 6px rgba(0,0,0,0.07), 0 0 0 3px #FDE68A' : 'none',
            }}>
              <div style={{
                padding: 6, borderRadius: 8, flexShrink: 0, marginTop: 2,
                backgroundColor: isActive ? '#D97706' : isPassed ? '#0F766E' : '#E5E7EB',
                color: isActive || isPassed ? '#FFFFFF' : '#6B7280',
              }}>
                <Icon style={{ width: 16, height: 16 }} />
              </div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: '#111827' }}>{st.label}</span>
                  <span className="font-mono" style={{
                    fontSize: 10, padding: '2px 8px', borderRadius: 4,
                    backgroundColor: isActive ? '#FDE68A' : 'transparent',
                    color: isActive ? '#78350F' : '#9CA3AF',
                    fontWeight: isActive ? 600 : 400,
                  }}>
                    {st.status}
                  </span>
                </div>
                <p className="font-mono" style={{ fontSize: 12, color: '#374151' }}>{st.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
