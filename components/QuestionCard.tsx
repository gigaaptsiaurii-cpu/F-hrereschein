
import React, { useState } from 'react';
import { Question, Language } from '../types';
import { CheckCircle2, XCircle, Info, Sparkles } from 'lucide-react';
import { gemini } from '../services/geminiService';

interface Props {
  question: Question;
  lang: Language;
  onAnswer: (correct: boolean) => void;
}

export const QuestionCard: React.FC<Props> = ({ question, lang, onAnswer }) => {
  const [selected, setSelected] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [aiExplanation, setAiExplanation] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  const toggleOption = (idx: number) => {
    if (submitted) return;
    setSelected(prev => 
      prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]
    );
  };

  const handleSubmit = () => {
    if (submitted || selected.length === 0) return;
    const isCorrect = 
      selected.length === question.correctIndices.length &&
      selected.every(idx => question.correctIndices.includes(idx));
    setSubmitted(true);
    onAnswer(isCorrect);
  };

  const askAi = async () => {
    setLoadingAi(true);
    const explanation = await gemini.explainConcept(question.questionDe, lang);
    setAiExplanation(explanation);
    setLoadingAi(false);
  };

  const isCorrect = (idx: number) => question.correctIndices.includes(idx);
  const isSelected = (idx: number) => selected.includes(idx);

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100 transition-all">
      <div className="flex justify-between items-start mb-4">
        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
          {question.category} • {question.points} Points
        </span>
      </div>

      <h2 className="text-xl font-bold mb-6 text-slate-800 leading-tight">
        {lang === 'de' ? question.questionDe : question.questionKa}
      </h2>

      <div className="space-y-3 mb-8">
        {(lang === 'de' ? question.optionsDe : question.optionsKa).map((option, idx) => {
          let styles = "p-4 rounded-xl border-2 transition-all flex items-start gap-3 cursor-pointer ";
          
          if (!submitted) {
            styles += isSelected(idx) 
              ? "border-blue-500 bg-blue-50" 
              : "border-slate-100 hover:border-slate-200 bg-white";
          } else {
            if (isCorrect(idx)) {
              styles += "border-green-500 bg-green-50";
            } else if (isSelected(idx)) {
              styles += "border-red-500 bg-red-50";
            } else {
              styles += "border-slate-100 opacity-60";
            }
          }

          return (
            <div key={idx} onClick={() => toggleOption(idx)} className={styles}>
              <div className={`mt-1 flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                isSelected(idx) ? 'bg-blue-500 border-blue-500' : 'border-slate-300'
              }`}>
                {isSelected(idx) && <div className="w-2 h-2 bg-white rounded-full" />}
              </div>
              <span className="text-slate-700 font-medium">{option}</span>
              {submitted && isCorrect(idx) && <CheckCircle2 className="ml-auto text-green-600 w-5 h-5" />}
              {submitted && !isCorrect(idx) && isSelected(idx) && <XCircle className="ml-auto text-red-600 w-5 h-5" />}
            </div>
          );
        })}
      </div>

      <div className="flex gap-4">
        {!submitted ? (
          <button
            onClick={handleSubmit}
            disabled={selected.length === 0}
            className="flex-1 bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {lang === 'de' ? 'Antwort prüfen' : 'პასუხის შემოწმება'}
          </button>
        ) : (
          <div className="flex-1 space-y-4">
            <div className="p-4 bg-blue-50 border-l-4 border-blue-500 text-blue-800 text-sm rounded-r-lg">
              <div className="flex items-center gap-2 mb-1 font-bold">
                <Info className="w-4 h-4" />
                {lang === 'de' ? 'Erklärung' : 'განმარტება'}
              </div>
              {lang === 'de' ? question.explanationDe : question.explanationKa}
            </div>

            <button
              onClick={askAi}
              disabled={loadingAi}
              className="w-full flex items-center justify-center gap-2 py-3 border-2 border-purple-200 text-purple-700 rounded-xl font-medium hover:bg-purple-50 transition-all"
            >
              <Sparkles className={`w-4 h-4 ${loadingAi ? 'animate-spin' : ''}`} />
              {loadingAi 
                ? (lang === 'de' ? 'AI Mentor denkt nach...' : 'AI მენტორი ფიქრობს...') 
                : (lang === 'de' ? 'KI-Mentor fragen' : 'ჰკითხე AI მენტორს')}
            </button>

            {aiExplanation && (
              <div className="p-4 bg-purple-50 border border-purple-100 rounded-xl text-slate-700 text-sm italic animate-in fade-in slide-in-from-top-2 duration-300">
                <div className="font-bold text-purple-800 mb-1 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" /> AI Mentor:
                </div>
                {aiExplanation}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
