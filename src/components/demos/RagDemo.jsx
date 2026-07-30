import React, { useState } from 'react';
import { Database, Search, FileText, ArrowRight, CheckCircle, Sparkles } from 'lucide-react';

export default function RagDemo() {
  const [currentStep, setCurrentStep] = useState(1);

  const steps = [
    { step: 1, title: 'User Query', icon: Search, content: 'User asks: "What is Pawan\'s refund policy for the 2026 AI masterclass?"', desc: 'Standard LLMs don\'t know your private documents or recent updates.' },
    { step: 2, title: 'Vector Search', icon: Database, content: 'Query converted to embedding vector -> Searches Pinecone / Qdrant vector database.', desc: 'Scans thousands of document chunks in 15 milliseconds.' },
    { step: 3, title: 'Top-K Retrieval', icon: FileText, content: 'Found Chunk #42 (Similarity: 0.94): "Refunds are 100% guaranteed within 14 days of enrollment."', desc: 'Retrieves exact ground-truth facts from internal company PDFs.' },
    { step: 4, title: 'Augmented Prompt', icon: Sparkles, content: 'Assembles Payload: [Retrieved Chunk #42] + [User Query] into LLM Context.', desc: 'Gives the model an open-book exam with the exact source text attached.' },
    { step: 5, title: 'Grounded Answer', icon: CheckCircle, content: 'LLM Output: "Under Pawan\'s 2026 AI Masterclass policy, full 100% refunds are available within 14 days of enrollment (Source: Terms.pdf, Section 4.2)."', desc: 'Factual, accurate, and completely free of hallucinations.' }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Database style={{ width: 20, height: 20, color: '#0F766E' }} />
          <h4 style={{ fontWeight: 600, color: '#111827' }}>RAG Interactive Pipeline Walkthrough</h4>
        </div>
        <span className="font-mono" style={{ fontSize: 12, color: '#6B7280' }}>Step {currentStep} of 5</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6, backgroundColor: '#FFFFFF', padding: 8, border: '1px solid #E5E7EB', borderRadius: 12 }}>
        {steps.map((s) => {
          const Icon = s.icon;
          const isActive = s.step === currentStep;
          const isDone = s.step < currentStep;
          return (
            <button key={s.step} onClick={() => setCurrentStep(s.step)}
              style={{
                padding: 8, borderRadius: 8, textAlign: 'center', transition: 'all 0.15s',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                backgroundColor: isActive ? '#0F766E' : isDone ? '#F0FDFA' : '#F9FAFB',
                color: isActive ? '#FFFFFF' : isDone ? '#115E59' : '#9CA3AF',
                border: isDone ? '1px solid #99F6E4' : '1px solid transparent',
                fontWeight: isActive ? 600 : 400,
                boxShadow: isActive ? '0 1px 2px rgba(0,0,0,0.08)' : 'none',
              }}>
              <Icon style={{ width: 16, height: 16 }} />
              <span style={{ fontSize: 10 }}>{s.title}</span>
            </button>
          );
        })}
      </div>

      <div style={{ backgroundColor: '#FFFFFF', padding: 16, border: '1px solid #99F6E4', borderRadius: 12, display: 'flex', flexDirection: 'column', gap: 8, boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: '#115E59', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Step {steps[currentStep - 1].step}: {steps[currentStep - 1].title}
          </span>
          <span className="font-mono" style={{ fontSize: 12, color: '#9CA3AF' }}>Pipeline Node #{currentStep}</span>
        </div>
        <div className="font-mono" style={{ backgroundColor: 'rgba(240,253,250,0.7)', padding: 12, borderRadius: 8, border: '1px solid #CCFBF1', fontSize: 12, color: '#042F2E' }}>
          {steps[currentStep - 1].content}
        </div>
        <p style={{ fontSize: 12, color: '#4B5563', fontStyle: 'italic', paddingTop: 4 }}>{steps[currentStep - 1].desc}</p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 4 }}>
        <button disabled={currentStep === 1} onClick={() => setCurrentStep((prev) => Math.max(1, prev - 1))}
          style={{ fontSize: 12, padding: '6px 12px', backgroundColor: '#FFFFFF', border: '1px solid #D1D5DB', color: '#374151', borderRadius: 8, opacity: currentStep === 1 ? 0.4 : 1, cursor: currentStep === 1 ? 'default' : 'pointer' }}>
          Previous Step
        </button>
        <button disabled={currentStep === 5} onClick={() => setCurrentStep((prev) => Math.min(5, prev + 1))}
          style={{ fontSize: 12, padding: '6px 12px', backgroundColor: '#0F766E', color: '#FFFFFF', borderRadius: 8, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 4, opacity: currentStep === 5 ? 0.4 : 1, cursor: currentStep === 5 ? 'default' : 'pointer' }}>
          Next Step <ArrowRight style={{ width: 14, height: 14 }} />
        </button>
      </div>
    </div>
  );
}
