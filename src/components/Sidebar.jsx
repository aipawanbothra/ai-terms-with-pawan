import React, { useState } from 'react';
import { X, HelpCircle, BookOpen, Volume2, VolumeX } from 'lucide-react';
import { AI_CHAPTERS, AI_TERMS } from '../data/aiTermsData';

export default function Sidebar({
  isOpen,
  onClose,
  activeTermId,
  onSelectTerm,
  onOpenQuiz,
  onOpenFlashcards,
  audioEnabled,
  setAudioEnabled
}) {
  const [openGroups, setOpenGroups] = useState({
    foundation: true,
    'reads-you': false,
    learns: false,
    talking: false,
    smarter: false,
    beyond: false
  });

  const toggleGroup = (groupId) => {
    setOpenGroups((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  };

  const getGroupTerms = (chapterId) => {
    return AI_TERMS.filter((t) => t.chapter === chapterId);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="sidebar-backdrop"
          onClick={onClose}
          style={{ display: window.innerWidth >= 1024 ? 'none' : 'block' }}
        />
      )}

      {/* Sidebar */}
      <aside
        style={{
          position: window.innerWidth >= 1024 ? 'sticky' : 'fixed',
          left: 0,
          top: 0,
          zIndex: 40,
          display: 'flex',
          height: '100%',
          width: 260,
          flexDirection: 'column',
          borderRight: '1px solid #E9DFD0',
          backgroundColor: '#FFFFFF',
          transition: 'transform 0.3s ease',
          transform: window.innerWidth >= 1024 ? 'translateX(0)' : (isOpen ? 'translateX(0)' : 'translateX(-100%)'),
          flexShrink: 0,
        }}
      >
        {/* Sidebar Header */}
        <div style={{ padding: '28px 24px 24px', borderBottom: '1px solid transparent' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
            <h1 className="font-serif" style={{ fontSize: 23, fontWeight: 600, lineHeight: 1.15, color: '#2A2420' }}>
              AI Terms,<br />Properly Explained
            </h1>
            <button
              onClick={onClose}
              style={{ padding: 4, color: '#8A7A6B', display: window.innerWidth >= 1024 ? 'none' : 'block' }}
            >
              <X style={{ width: 20, height: 20 }} />
            </button>
          </div>
          <div className="font-mono" style={{ marginTop: 8, fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#C8674C' }}>
            27 TERMS • 6 GROUPS
          </div>
        </div>

        {/* Sidebar Navigation */}
        <nav style={{ flex: 1, overflowY: 'auto', padding: '8px 16px' }}>
          {AI_CHAPTERS.map((group) => {
            const terms = getGroupTerms(group.id);
            const isGroupOpen = openGroups[group.id];

            return (
              <div key={group.id} style={{ marginBottom: 8 }}>
                {/* Group Accordion Button */}
                <button
                  onClick={() => toggleGroup(group.id)}
                  className="font-serif btn-group-name"
                  style={{
                    display: 'flex',
                    width: '100%',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '6px 8px',
                    textAlign: 'left',
                    fontSize: 14,
                    fontWeight: 600,
                    color: '#2A2420',
                    transition: 'color 0.15s',
                    borderRadius: 4,
                  }}
                >
                  <span>{group.name}</span>
                  <span style={{ color: '#C8674C', fontSize: 9 }}>
                    {isGroupOpen ? '▼' : '►'}
                  </span>
                </button>

                {/* Sub-items */}
                {isGroupOpen && (
                  <div style={{ marginTop: 4, paddingLeft: 8, display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {terms.map((term) => {
                      const isActive = activeTermId === term.id;
                      return (
                        <button
                          key={term.id}
                          onClick={() => {
                            onSelectTerm(term.id);
                            if (window.innerWidth < 1024) onClose();
                          }}
                          className={isActive ? '' : 'sidebar-item'}
                          style={{
                            width: '100%',
                            textAlign: 'left',
                            padding: '6px 12px',
                            borderRadius: 6,
                            fontSize: 13,
                            fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                            transition: 'all 0.15s',
                            backgroundColor: isActive ? '#C8674C' : 'transparent',
                            color: isActive ? '#FFFFFF' : '#8A7A6B',
                            fontWeight: isActive ? 500 : 400,
                            boxShadow: isActive ? '0 1px 2px rgba(0,0,0,0.08)' : 'none',
                          }}
                        >
                          {term.name}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div style={{
          padding: '20px 24px',
          borderTop: '1px solid #E9DFD0',
          marginTop: 'auto',
          backgroundColor: '#FFFFFF',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}>
          <div className="font-mono" style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#8A7A6B' }}>
            PAWAN BOTHRA
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <div className="font-mono" style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#8A7A6B' }}>
              <span>LinkedIn</span>
              <a href="https://www.linkedin.com/in/pawanbothra7/" target="_blank" rel="noopener noreferrer" style={{ color: '#2A2420', textDecoration: 'none' }}>pawanbothra7</a>
            </div>
            <div className="font-mono" style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#8A7A6B' }}>
              <span>Email</span>
              <a href="mailto:aipawanbothra@gmail.com" style={{ color: '#2A2420', textDecoration: 'none' }}>aipawanbothra@gmail.com</a>
            </div>
            <div className="font-mono" style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#8A7A6B' }}>
              <span>Phone</span>
              <a href="tel:9595397474" style={{ color: '#2A2420', textDecoration: 'none' }}>9595397474</a>
            </div>
          </div>

          {/* Quick Actions */}
          <div style={{
            paddingTop: 8,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 4,
            borderTop: '1px solid rgba(233,223,208,0.6)',
          }}>
            <button
              onClick={onOpenQuiz}
              className="font-mono btn-terracotta"
              style={{
                padding: '4px 10px',
                backgroundColor: '#C8674C',
                color: '#FFFFFF',
                borderRadius: 4,
                fontSize: 10,
                fontWeight: 500,
                transition: 'background-color 0.15s',
                display: 'flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <HelpCircle style={{ width: 12, height: 12 }} /> Quiz
            </button>
            <button
              onClick={onOpenFlashcards}
              className="font-mono btn-white"
              style={{
                padding: '4px 10px',
                border: '1px solid #E9DFD0',
                backgroundColor: '#FAF5EC',
                color: '#2A2420',
                borderRadius: 4,
                fontSize: 10,
                transition: 'background-color 0.15s',
                display: 'flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <BookOpen style={{ width: 12, height: 12, color: '#3F6C5E' }} /> Cards
            </button>
            <button
              onClick={() => setAudioEnabled(!audioEnabled)}
              style={{
                padding: 4,
                color: '#8A7A6B',
                transition: 'color 0.15s',
              }}
              title="Voice Reader"
            >
              {audioEnabled ? <Volume2 style={{ width: 14, height: 14, color: '#3F6C5E' }} /> : <VolumeX style={{ width: 14, height: 14 }} />}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
