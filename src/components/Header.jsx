import React from 'react';
import { Sparkles, Search, Bookmark, HelpCircle, BookOpen, Volume2, VolumeX, X } from 'lucide-react';
import { AI_CHAPTERS } from '../data/aiTermsData';

export default function Header({
  searchTerm,
  setSearchTerm,
  activeChapter,
  setActiveChapter,
  activeLevel,
  setActiveLevel,
  bookmarkedOnly,
  setBookmarkedOnly,
  bookmarkCount,
  onOpenQuiz,
  onOpenFlashcards,
  audioEnabled,
  setAudioEnabled
}) {
  return (
    <header className="sticky top-0 z-40 bg-[#FAF5EC]/90 backdrop-blur-md border-b border-[#E9DFD0] transition-all">
      <div className="max-w-6xl mx-auto px-4 py-3 sm:py-4 space-y-4">
        {/* Top bar: Brand + Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-[#C8674C] text-white flex items-center justify-center shadow-md font-serif text-xl font-bold">
              P
            </div>
            <div>
              <h1 className="title-editorial text-2xl sm:text-3xl text-[#2A2420] flex items-center gap-2">
                AI Terms with Pawan
                <span className="text-xs font-sans font-medium px-2.5 py-0.5 rounded-full bg-[#F7EDE8] text-[#C8674C] border border-[#F3C7B9]">
                  Student Edition
                </span>
              </h1>
              <p className="text-xs text-[#7A7267]">
                Clear analogies, real-world examples, and hands-on visual simulators for master teaching.
              </p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={onOpenQuiz}
              className="px-3.5 py-1.5 bg-[#C8674C] text-white rounded-lg hover:bg-[#A85038] text-xs font-medium transition shadow-sm flex items-center gap-1.5"
            >
              <HelpCircle className="w-4 h-4" /> Quiz Mode
            </button>

            <button
              onClick={onOpenFlashcards}
              className="px-3.5 py-1.5 bg-white border border-[#E9DFD0] text-[#2A2420] rounded-lg hover:bg-[#FDFBF7] text-xs font-medium transition flex items-center gap-1.5"
            >
              <BookOpen className="w-4 h-4 text-[#3F6C5E]" /> Flashcards
            </button>

            <button
              onClick={() => setBookmarkedOnly(!bookmarkedOnly)}
              className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition flex items-center gap-1.5 ${
                bookmarkedOnly
                  ? 'bg-[#FBF3DE] text-[#B06000] border-[#FAD199]'
                  : 'bg-white text-[#7A7267] border-[#E9DFD0] hover:bg-[#FDFBF7]'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${bookmarkedOnly ? 'fill-amber-600 text-amber-600' : ''}`} />
              Bookmarks ({bookmarkCount})
            </button>

            <button
              onClick={() => setAudioEnabled(!audioEnabled)}
              className={`p-2 rounded-lg border transition ${
                audioEnabled ? 'bg-[#EBF3F0] text-[#3F6C5E] border-[#3F6C5E]/30' : 'bg-white text-gray-400 border-[#E9DFD0]'
              }`}
              title={audioEnabled ? 'Voice Reader Enabled' : 'Enable Voice Reader'}
            >
              {audioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col md:flex-row items-center gap-3 pt-1">
          {/* Search Input */}
          <div className="relative w-full md:w-80 shrink-0">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search term, analogy, or concept..."
              className="w-full pl-9 pr-8 py-2 text-xs bg-white border border-[#E9DFD0] rounded-xl focus:ring-2 focus:ring-[#C8674C] focus:outline-none text-[#2A2420]"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Chapter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full pb-1 md:pb-0 scrollbar-none">
            {AI_CHAPTERS.map((chap) => (
              <button
                key={chap.id}
                onClick={() => {
                  setActiveChapter(chap.id);
                  setBookmarkedOnly(false);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition border ${
                  activeChapter === chap.id && !bookmarkedOnly
                    ? 'bg-[#3F6C5E] text-white border-[#3F6C5E] shadow-sm'
                    : 'bg-white text-[#7A7267] border-[#E9DFD0] hover:bg-[#FDFBF7] hover:text-[#2A2420]'
                }`}
              >
                {chap.name}
              </button>
            ))}
          </div>

          {/* Difficulty Filter */}
          <div className="flex items-center gap-1 shrink-0 ml-auto text-xs">
            <span className="text-[#7A7267] hidden lg:inline">Level:</span>
            {['All', 'Beginner', 'Intermediate', 'Advanced'].map((lvl) => (
              <button
                key={lvl}
                onClick={() => setActiveLevel(lvl)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition ${
                  activeLevel === lvl
                    ? 'bg-[#2A2420] text-white font-semibold'
                    : 'text-[#7A7267] hover:text-[#2A2420]'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
