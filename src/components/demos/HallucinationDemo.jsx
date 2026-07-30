import React, { useState } from 'react';
import { AlertTriangle, ShieldAlert } from 'lucide-react';

export default function HallucinationDemo() {
  const [showFactCheck, setShowFactCheck] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <AlertTriangle style={{ width: 20, height: 20, color: '#BE123C' }} />
          <h4 style={{ fontWeight: 600, color: '#111827' }}>Hallucination Detector Simulator</h4>
        </div>
        <button onClick={() => setShowFactCheck(!showFactCheck)}
          style={{
            fontSize: 12, padding: '4px 12px', borderRadius: 20, fontWeight: 500, transition: 'all 0.15s',
            display: 'flex', alignItems: 'center', gap: 4,
            backgroundColor: showFactCheck ? '#BE123C' : '#FFFFFF',
            color: showFactCheck ? '#FFFFFF' : '#374151',
            border: showFactCheck ? '1px solid #BE123C' : '1px solid #D1D5DB',
          }}>
          {showFactCheck ? 'Hide Fact Check Overlay' : 'Run Ground-Truth Fact Check'}
        </button>
      </div>

      <div style={{ backgroundColor: '#FFFFFF', padding: 12, border: '1px solid #E5E7EB', borderRadius: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div className="font-mono" style={{ fontSize: 10, color: '#9CA3AF' }}>User Query: "Who won the 2029 Nobel Prize in Physics?"</div>

        <div style={{ padding: 12, backgroundColor: '#F9FAFB', borderRadius: 8, fontSize: 12, color: '#111827', display: 'flex', flexDirection: 'column', gap: 8, position: 'relative' }}>
          <p>
            "The 2029 Nobel Prize in Physics was awarded to Dr. Elena Vance for her groundbreaking discovery of room-temperature superconductors at MIT."
          </p>

          {showFactCheck && (
            <div className="animate-fade-in font-mono" style={{ backgroundColor: 'rgba(255,228,230,0.9)', border: '1px solid #FB7185', color: '#4C0519', padding: 10, borderRadius: 6, fontSize: 12, display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4, color: '#9F1239' }}>
                <ShieldAlert style={{ width: 16, height: 16, color: '#BE123C' }} /> Hallucination Detected!
              </div>
              <ul style={{ paddingLeft: 16, listStyleType: 'disc', display: 'flex', flexDirection: 'column', gap: 2, fontSize: 11 }}>
                <li>Fact Error: 2029 hasn't happened yet (Future temporal impossibility).</li>
                <li>Entity Error: Dr. Elena Vance is a fictional character.</li>
                <li>Root Cause: Model predicted plausible-sounding words without date boundaries.</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
