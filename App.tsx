
import React, { useState, useEffect } from 'react';
import { Language, UserProgress, Question } from './types';
import { SAMPLE_QUESTIONS } from './data/questions';
import { LanguageToggle } from './components/LanguageToggle';
import { QuestionCard } from './components/QuestionCard';
import { Trophy, BookOpen, GraduationCap, MapPin, Search } from 'lucide-react';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('ka');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [progress, setProgress] = useState<UserProgress>({
    answeredIds: [],
    correctIds: [],
    categoryProgress: {}
  });
  const [showResults, setShowResults] = useState(false);

  const currentQuestion = SAMPLE_QUESTIONS[currentQuestionIndex];

  const handleAnswer = (correct: boolean) => {
    setProgress(prev => ({
      ...prev,
      answeredIds: [...prev.answeredIds, currentQuestion.id],
      correctIds: correct ? [...prev.correctIds, currentQuestion.id] : prev.correctIds
    }));
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < SAMPLE_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setShowResults(true);
    }
  };

  const restart = () => {
    setCurrentQuestionIndex(0);
    setProgress({
      answeredIds: [],
      correctIds: [],
      categoryProgress: {}
    });
    setShowResults(false);
  };

  return (
    <div className="min-h-screen pb-12">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center text-white font-bold">
              FM
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900">Führerschein Mentor</h1>
              <div className="flex items-center gap-1 text-[10px] text-slate-500 uppercase font-bold tracking-tighter">
                <MapPin className="w-3 h-3" /> Munich Edition
              </div>
            </div>
          </div>
          <LanguageToggle current={lang} onChange={setLang} />
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 mt-8">
        {!showResults ? (
          <div className="space-y-6">
            {/* Progress Bar */}
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
              <div className="flex justify-between text-xs font-bold text-slate-500 mb-2">
                <span>PROGRESS</span>
                <span>{currentQuestionIndex + 1} / {SAMPLE_QUESTIONS.length}</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-500 transition-all duration-500"
                  style={{ width: `${((currentQuestionIndex + 1) / SAMPLE_QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>

            <QuestionCard 
              question={currentQuestion} 
              lang={lang} 
              onAnswer={handleAnswer} 
            />

            {progress.answeredIds.includes(currentQuestion.id) && (
              <button
                onClick={nextQuestion}
                className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 shadow-lg shadow-slate-200 transition-all transform active:scale-95"
              >
                {lang === 'de' ? 'Nächste Frage' : 'შემდეგი კითხვა'}
              </button>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-2xl p-8 text-center border border-slate-100">
            <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Trophy className="w-12 h-12 text-yellow-600" />
            </div>
            <h2 className="text-3xl font-black text-slate-900 mb-2">
              {lang === 'de' ? 'Training beendet!' : 'ვარჯიში დასრულდა!'}
            </h2>
            <p className="text-slate-500 mb-8 font-medium">
              {lang === 'de' 
                ? `Du hast ${progress.correctIds.length} von ${SAMPLE_QUESTIONS.length} richtig beantwortet.` 
                : `თქვენ სწორად უპასუხეთ ${progress.correctIds.length}-ს ${SAMPLE_QUESTIONS.length}-დან.`}
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-2xl font-black text-slate-900">
                  {Math.round((progress.correctIds.length / SAMPLE_QUESTIONS.length) * 100)}%
                </div>
                <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Score</div>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="text-2xl font-black text-slate-900">
                  {progress.correctIds.length}
                </div>
                <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Correct</div>
              </div>
            </div>

            <button
              onClick={restart}
              className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all mb-4"
            >
              {lang === 'de' ? 'Nochmal versuchen' : 'თავიდან დაწყება'}
            </button>
          </div>
        )}

        {/* Info Blocks for Learners */}
        <div className="mt-12 space-y-4">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest px-2">Learning Resources</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100 hover:bg-blue-50 transition-colors group">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mb-3 text-blue-600 group-hover:scale-110 transition-transform">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900 mb-1">Munich Rules</h4>
              <p className="text-xs text-slate-600">Specific info about environmental zones (Umweltzone) and biking in the city.</p>
            </div>
            <div className="bg-green-50/50 p-4 rounded-2xl border border-green-100 hover:bg-green-50 transition-colors group">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mb-3 text-green-600 group-hover:scale-110 transition-transform">
                <BookOpen className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900 mb-1">Theory Guide</h4>
              <p className="text-xs text-slate-600">Overview of the German driving license process for expats from Georgia.</p>
            </div>
          </div>
        </div>
      </main>

      {/* Floating Action Button (Mockup) */}
      <button className="fixed bottom-6 right-6 w-14 h-14 bg-blue-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-blue-700 transition-all hover:rotate-12 transform active:scale-90 z-50">
        <Search className="w-6 h-6" />
      </button>
    </div>
  );
};

export default App;
