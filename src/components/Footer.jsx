import React from 'react';
import { Sparkles, Heart } from 'lucide-react';

export default function Footer({ onOpenQuiz, onOpenFlashcards }) {
  return (
    <footer className="mt-20 border-t border-[#E9DFD0] bg-[#FDFBF7] py-12 text-[#7A7267] text-xs">
      <div className="max-w-6xl mx-auto px-4 space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2 max-w-md">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-[#C8674C] text-white flex items-center justify-center font-serif font-bold text-lg">
                P
              </div>
              <span className="title-editorial text-xl text-[#2A2420]">AI Terms with Pawan</span>
            </div>
            <p className="text-xs leading-relaxed text-[#7A7267]">
              An interactive visual dictionary created for students, educators, and AI enthusiasts to understand complex machine learning concepts through intuitive analogies and live hands-on simulators.
            </p>
          </div>

          {/* Stats pills */}
          <div className="flex flex-wrap gap-4 text-center font-mono">
            <div className="bg-white p-3 rounded-xl border border-[#E9DFD0]">
              <div className="text-lg font-bold text-[#C8674C]">27</div>
              <div className="text-[10px] text-gray-500 uppercase">AI Terms</div>
            </div>
            <div className="bg-white p-3 rounded-xl border border-[#E9DFD0]">
              <div className="text-lg font-bold text-[#3F6C5E]">11</div>
              <div className="text-[10px] text-gray-500 uppercase">Interactive Demos</div>
            </div>
            <div className="bg-white p-3 rounded-xl border border-[#E9DFD0]">
              <div className="text-lg font-bold text-[#D4A24C]">100%</div>
              <div className="text-[10px] text-gray-500 uppercase">Free & Student Friendly</div>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-[#E9DFD0] flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px]">
          <div>
            © {new Date().getFullYear()} AI Terms with Pawan. Designed for master teaching & classroom presentations.
          </div>
          <div className="flex items-center space-x-4 font-medium">
            <button onClick={onOpenQuiz} className="hover:text-[#C8674C] transition">
              Quiz Mode
            </button>
            <button onClick={onOpenFlashcards} className="hover:text-[#3F6C5E] transition">
              Flashcards
            </button>
            <a href="https://ai-terms-with-mayank.netlify.app/" target="_blank" rel="noreferrer" className="hover:text-[#C8674C] transition">
              Reference Site
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
