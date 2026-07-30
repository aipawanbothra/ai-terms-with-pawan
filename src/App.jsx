import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import TermCard from './components/TermCard';
import QuizModal from './components/QuizModal';
import FlashcardModal from './components/FlashcardModal';
import { AI_TERMS, AI_CHAPTERS } from './data/aiTermsData';
import { Menu, Search, X, Bookmark, HelpCircle } from 'lucide-react';

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTermId, setActiveTermId] = useState('llm');
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isFlashcardsOpen, setIsFlashcardsOpen] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(true);

  const [bookmarks, setBookmarks] = useState(() => {
    try {
      const saved = localStorage.getItem('pawan_ai_bookmarks');
      return saved ? JSON.parse(saved) : ['llm', 'tokens', 'rag'];
    } catch (e) {
      return ['llm', 'tokens', 'rag'];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('pawan_ai_bookmarks', JSON.stringify(bookmarks));
    } catch (e) {
      console.error('Could not save bookmarks', e);
    }
  }, [bookmarks]);

  const toggleBookmark = (id) => {
    if (bookmarks.includes(id)) {
      setBookmarks(bookmarks.filter((b) => b !== id));
    } else {
      setBookmarks([...bookmarks, id]);
    }
  };

  const speakText = (text) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  };

  const filteredTerms = AI_TERMS.filter((term) => {
    const matchesSearch =
      searchTerm.trim() === '' ||
      term.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      term.tagline.toLowerCase().includes(searchTerm.toLowerCase()) ||
      term.analogy.toLowerCase().includes(searchTerm.toLowerCase()) ||
      term.explanation.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBookmark = !bookmarkedOnly || bookmarks.includes(term.id);
    return matchesSearch && matchesBookmark;
  });

  const getChapterName = (chapterId) => {
    const chap = AI_CHAPTERS.find((c) => c.id === chapterId);
    return chap ? chap.name.toUpperCase() : 'THE FOUNDATION';
  };

  const getGroupTerms = (chapterId) => {
    return filteredTerms.filter((t) => t.chapter === chapterId);
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#FAF5EC', color: '#2A2420' }}>
      {/* Left Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        activeTermId={activeTermId}
        onSelectTerm={(id) => {
          setActiveTermId(id);
          const el = document.getElementById(id);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenQuiz={() => setIsQuizOpen(true)}
        onOpenFlashcards={() => setIsFlashcardsOpen(true)}
        audioEnabled={audioEnabled}
        setAudioEnabled={setAudioEnabled}
      />

      {/* Main Reading Viewport */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, backgroundColor: '#FAF5EC' }}>
        {/* Top Header Bar */}
        <header style={{
          position: 'sticky', top: 0, zIndex: 20,
          borderBottom: '1px solid #E9DFD0',
          backgroundColor: 'rgba(250,245,236,0.92)',
          backdropFilter: 'blur(12px)',
          padding: '12px 32px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1, maxWidth: 480 }}>
            <button
              onClick={() => setIsSidebarOpen(true)}
              style={{
                padding: 6, borderRadius: 8, border: '1px solid #E9DFD0',
                color: '#2A2420', flexShrink: 0,
                display: window.innerWidth >= 1024 ? 'none' : 'flex',
              }}
              title="Toggle Menu"
            >
              <Menu style={{ width: 20, height: 20 }} />
            </button>

            {/* Search Input */}
            <div style={{ position: 'relative', width: '100%' }}>
              <Search style={{ width: 16, height: 16, color: '#8A7A6B', position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search AI terms, analogies, concepts..."
                className="font-mono"
                style={{
                  width: '100%', borderRadius: 12,
                  border: '1px solid #E9DFD0', backgroundColor: '#FFFFFF',
                  paddingLeft: 36, paddingRight: 32, paddingTop: 8, paddingBottom: 8,
                  fontSize: 12, color: '#2A2420',
                  outline: 'none', transition: 'border-color 0.15s',
                }}
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="search-clear"
                  style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', color: '#8A7A6B' }}
                >
                  <X style={{ width: 14, height: 14 }} />
                </button>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
            <button
              onClick={() => setBookmarkedOnly(!bookmarkedOnly)}
              className="font-mono"
              style={{
                padding: '6px 12px', borderRadius: 8,
                border: `1px solid ${bookmarkedOnly ? '#C8674C' : '#E9DFD0'}`,
                fontSize: 12, transition: 'all 0.15s',
                display: 'flex', alignItems: 'center', gap: 6,
                backgroundColor: bookmarkedOnly ? '#F4ECE1' : '#FFFFFF',
                color: bookmarkedOnly ? '#C8674C' : '#8A7A6B',
                fontWeight: bookmarkedOnly ? 700 : 400,
              }}
            >
              <Bookmark style={{ width: 14, height: 14, fill: bookmarkedOnly ? '#C8674C' : 'none' }} />
              <span>Bookmarks</span> ({bookmarks.length})
            </button>

            <button
              onClick={() => setIsQuizOpen(true)}
              className="font-mono btn-terracotta"
              style={{
                padding: '6px 14px', backgroundColor: '#C8674C', color: '#FFFFFF',
                borderRadius: 8, fontSize: 12, fontWeight: 500,
                transition: 'background-color 0.15s',
                display: 'flex', alignItems: 'center', gap: 6,
                boxShadow: '0 1px 2px rgba(0,0,0,0.08)',
              }}
            >
              <HelpCircle style={{ width: 14, height: 14 }} />
              <span>Quiz</span>
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main style={{ flex: 1, padding: '40px 64px', maxWidth: 780, width: '100%', margin: '0 auto' }}>
          {filteredTerms.length > 0 ? (
            AI_CHAPTERS.map((group) => {
              const terms = getGroupTerms(group.id);
              if (terms.length === 0) return null;
              return (
                <section key={group.id} style={{ marginBottom: 64 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                    {terms.map((term, index) => (
                      <TermCard
                        key={term.id}
                        term={term}
                        termIndex={index}
                        totalInChapter={terms.length}
                        chapterName={getChapterName(term.chapter)}
                        isBookmarked={bookmarks.includes(term.id)}
                        onToggleBookmark={toggleBookmark}
                        audioEnabled={audioEnabled}
                        onSpeak={speakText}
                      />
                    ))}
                  </div>
                </section>
              );
            })
          ) : (
            <div style={{
              borderRadius: 16, border: '1px solid #E9DFD0', backgroundColor: '#FFFFFF',
              padding: 48, textAlign: 'center', maxWidth: 400, margin: '48px auto',
              boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16,
            }}>
              <div className="font-mono" style={{ fontSize: 12, color: '#C8674C', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700 }}>No Terms Found</div>
              <p style={{ fontSize: 12, color: '#8A7A6B' }}>
                No terms match <strong>"{searchTerm}"</strong>.
              </p>
              <button
                onClick={() => { setSearchTerm(''); setBookmarkedOnly(false); }}
                className="font-mono btn-terracotta"
                style={{
                  padding: '8px 16px', backgroundColor: '#C8674C', color: '#FFFFFF',
                  borderRadius: 12, fontSize: 12, fontWeight: 500,
                  transition: 'background-color 0.15s',
                }}
              >
                Clear Search
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Student Modals */}
      <QuizModal isOpen={isQuizOpen} onClose={() => setIsQuizOpen(false)} />
      <FlashcardModal isOpen={isFlashcardsOpen} onClose={() => setIsFlashcardsOpen(false)} />
    </div>
  );
}
