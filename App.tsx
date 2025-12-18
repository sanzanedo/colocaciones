
import React, { useState } from 'react';
import Layout from './components/Layout';
import { ViewState, Collocation, VerbPreposition, Question } from './types';
import { collocations } from './data/collocations';
import { verbPrepositions } from './data/verbs';
import { questions } from './data/questions';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPrep, setSelectedPrep] = useState<string | 'all'>('all');
  
  // Practice State
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

  const filteredCollocations = collocations.filter(c => 
    c.phrase.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.meaning.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredVerbs = verbPrepositions.filter(v => 
    (selectedPrep === 'all' || v.preposition === selectedPrep) &&
    v.verb.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAnswer = (option: string) => {
    if (answered) return;
    setSelectedAnswer(option);
    setAnswered(true);
    if (option === questions[currentQuestionIdx].correctAnswer) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIdx < questions.length - 1) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
      setAnswered(false);
      setSelectedAnswer(null);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIdx(0);
    setScore(0);
    setShowResult(false);
    setAnswered(false);
    setSelectedAnswer(null);
  };

  const renderHome = () => (
    <div className="space-y-12 animate-in fade-in duration-700">
      <section className="relative overflow-hidden rounded-[2.5rem] bg-indigo-900 px-8 py-16 shadow-2xl text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-800 via-indigo-900 to-slate-900"></div>
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-indigo-400 opacity-20 blur-3xl"></div>
        <div className="absolute -left-16 -bottom-16 h-64 w-64 rounded-full bg-blue-400 opacity-20 blur-3xl"></div>
        
        <div className="relative z-10 max-w-3xl space-y-8">
          <div className="inline-flex items-center space-x-2 rounded-full bg-white/10 px-4 py-1.5 backdrop-blur-sm border border-white/10">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400"></span>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-100">Contenido Nivel B2</span>
          </div>
          
          <h1 className="text-5xl font-black leading-tight sm:text-6xl">
            Domina el <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-emerald-300">Español</span> de forma natural.
          </h1>
          
          <p className="text-xl text-slate-300 max-w-xl leading-relaxed">
            La guía interactiva definitiva para estudiantes italianos. Aprende las colocaciones y el régimen preposicional que marcan la diferencia.
          </p>
          
          <div className="flex flex-wrap gap-5 pt-4">
            <button 
              onClick={() => setView('collocations')} 
              className="group relative flex items-center justify-center space-x-3 overflow-hidden rounded-2xl bg-white px-8 py-4 text-indigo-900 transition-all hover:bg-indigo-50 hover:scale-105 active:scale-95 shadow-lg"
            >
              <span className="font-bold">Empezar a aprender</span>
              <span className="text-xl transition-transform group-hover:translate-x-1">🚀</span>
            </button>
            <button 
              onClick={() => setView('practice')} 
              className="flex items-center space-x-3 rounded-2xl border-2 border-white/20 px-8 py-4 font-bold text-white transition-all hover:bg-white/10 hover:border-white/40 shadow-sm"
            >
              <span>¡Ponme a prueba!</span>
              <span className="text-xl">✍️</span>
            </button>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="group flex flex-col items-center text-center p-8 bg-white rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-3xl group-hover:bg-indigo-600 group-hover:text-white transition-colors">🎯</div>
          <h3 className="mb-3 text-xl font-bold text-slate-900">Precisión Léxica</h3>
          <p className="text-slate-500 text-sm leading-relaxed">Aprende a combinar palabras como "hacer hincapié" o "tomar medidas" para sonar como un nativo.</p>
        </div>
        <div className="group flex flex-col items-center text-center p-8 bg-white rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-3xl group-hover:bg-emerald-600 group-hover:text-white transition-colors">🇮🇹</div>
          <h3 className="mb-3 text-xl font-bold text-slate-900">Enfoque Comparativo</h3>
          <p className="text-slate-500 text-sm leading-relaxed">Notas específicas diseñadas para italianos: resolvemos dudas sobre falsos amigos y preposiciones diferentes.</p>
        </div>
        <div className="group flex flex-col items-center text-center p-8 bg-white rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 text-3xl group-hover:bg-amber-600 group-hover:text-white transition-colors">🧠</div>
          <h3 className="mb-3 text-xl font-bold text-slate-900">Repaso Activo</h3>
          <p className="text-slate-500 text-sm leading-relaxed">No solo leas. Practica con ejercicios que refuerzan el régimen preposicional en contextos reales.</p>
        </div>
      </div>
    </div>
  );

  const renderCollocations = () => (
    <div className="space-y-8 animate-in slide-in-from-bottom-8 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div className="space-y-2">
          <h2 className="text-3xl font-black text-slate-900">Colocaciones Léxicas</h2>
          <p className="text-slate-500 text-lg">Combinaciones de palabras que dan naturalidad a tu español.</p>
        </div>
        <div className="relative w-full md:w-80 group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <span className="text-slate-400">🔍</span>
          </div>
          <input
            type="text"
            placeholder="Buscar..."
            className="w-full pl-11 pr-4 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none shadow-sm transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {filteredCollocations.map((col) => (
          <div key={col.id} className="group relative bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-indigo-100 transition-all flex flex-col overflow-hidden">
            <div className="absolute top-0 right-0 p-4">
              <span className="text-[10px] uppercase font-black tracking-widest px-3 py-1.5 bg-slate-50 text-slate-500 rounded-full border border-slate-100">
                {col.category}
              </span>
            </div>
            
            <div className="space-y-4 flex-grow">
              <h4 className="text-2xl font-black text-indigo-700 leading-tight group-hover:text-indigo-800 transition-colors">{col.phrase}</h4>
              <p className="text-slate-700 font-medium leading-relaxed">{col.meaning}</p>
              
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100/50">
                <p className="text-[10px] uppercase font-black text-slate-400 mb-2 tracking-widest">Ejemplo Contextual</p>
                <p className="text-slate-800 italic leading-relaxed">"{col.example}"</p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-50 flex flex-col gap-3">
              <div className="flex items-center text-sm">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 mr-3 text-xs font-bold ring-1 ring-emerald-100">IT</span>
                <span className="text-slate-600 font-medium">{col.italianEquivalent}</span>
              </div>
              {col.nuance && (
                <div className="flex items-start text-sm">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-50 text-amber-600 mr-3 text-xs font-bold ring-1 ring-amber-100">NB</span>
                  <span className="text-slate-500 italic flex-1">{col.nuance}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderVerbs = () => (
    <div className="space-y-10 animate-in slide-in-from-bottom-8 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div className="space-y-2">
          <h2 className="text-3xl font-black text-slate-900">Verbos y Preposiciones</h2>
          <p className="text-slate-500 text-lg">El régimen preposicional que todo estudiante B2 debe dominar.</p>
        </div>
        <div className="flex gap-2 flex-wrap p-1.5 bg-white rounded-2xl border border-slate-200 shadow-sm">
          {['all', 'a', 'de', 'en', 'con', 'por', 'para'].map(p => (
            <button
              key={p}
              onClick={() => setSelectedPrep(p)}
              className={`px-5 py-2.5 rounded-xl text-sm font-black transition-all ${
                selectedPrep === p 
                ? 'bg-indigo-600 text-white shadow-md ring-2 ring-indigo-600/20' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-indigo-600'
              }`}
            >
              {p === 'all' ? 'TODOS' : p.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredVerbs.map((v) => (
          <div key={v.id} className="group flex flex-col bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-2xl hover:border-indigo-50 transition-all">
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-2xl font-black text-indigo-900 leading-tight group-hover:text-indigo-600 transition-colors">{v.verb}</h3>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-indigo-700 font-black text-sm ring-4 ring-indigo-500/10">
                {v.preposition.toUpperCase()}
              </div>
            </div>
            
            <div className="flex-grow space-y-6">
              <p className="text-slate-600 font-medium">{v.meaning}</p>
              
              <div className="relative p-5 rounded-2xl bg-indigo-50/30 border border-indigo-100/50">
                <div className="absolute top-0 left-6 -translate-y-1/2 px-2 bg-white text-[10px] font-black text-indigo-400 tracking-tighter rounded-full border border-indigo-50">EJEMPLO</div>
                <p className="text-slate-800 leading-relaxed italic">"{v.example}"</p>
              </div>

              <div className="inline-flex items-center px-4 py-2 bg-emerald-50 text-emerald-800 rounded-xl text-xs font-bold border border-emerald-100 group-hover:bg-emerald-100 transition-colors">
                <span className="mr-2">🇮🇹</span>
                {v.italianNote}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredVerbs.length === 0 && (
        <div className="flex flex-col items-center justify-center py-24 bg-white rounded-[3rem] border-2 border-dashed border-slate-100">
          <span className="text-6xl mb-6">🏜️</span>
          <p className="text-slate-400 text-lg font-medium">No se encontraron resultados para tu búsqueda.</p>
          <button onClick={() => setSearchQuery('')} className="mt-4 text-indigo-600 font-bold hover:underline">Limpiar búsqueda</button>
        </div>
      )}
    </div>
  );

  const renderPractice = () => {
    if (showResult) {
      return (
        <div className="max-w-xl mx-auto text-center py-12 space-y-8 animate-in zoom-in duration-500">
          <div className="relative inline-block">
             <div className="text-8xl mb-4 animate-bounce">🏆</div>
             <div className="absolute -inset-4 bg-amber-400 blur-3xl opacity-20 -z-10"></div>
          </div>
          
          <h2 className="text-4xl font-black text-slate-900 leading-tight">¡Misión cumplida!</h2>
          
          <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-slate-50 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-slate-100">
              <div 
                className="h-full bg-emerald-500 transition-all duration-1000" 
                style={{ width: `${(score/questions.length)*100}%` }}
              ></div>
            </div>
            
            <p className="text-slate-500 font-bold uppercase tracking-widest text-xs mb-4">Puntuación Final</p>
            <div className="text-7xl font-black text-indigo-600 mb-6">{score} <span className="text-slate-300 text-3xl">/ {questions.length}</span></div>
            
            <p className="text-slate-600 text-lg mb-10 leading-relaxed px-4">
              {score === questions.length 
                ? "¡Increíble! Tienes un dominio excelente del español nivel B2. ¡Sigue así!" 
                : "Buen intento. Repasa un poco más las tarjetas de verbos para perfeccionar tu gramática."}
            </p>
            
            <button
              onClick={resetQuiz}
              className="group w-full flex items-center justify-center space-x-3 bg-indigo-600 text-white py-5 rounded-2xl font-black hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 active:scale-95"
            >
              <span>Reiniciar Entrenamiento</span>
              <span className="transition-transform group-hover:rotate-180">🔄</span>
            </button>
          </div>
        </div>
      );
    }

    const q = questions[currentQuestionIdx];
    const progress = ((currentQuestionIdx) / questions.length) * 100;

    return (
      <div className="max-w-2xl mx-auto space-y-10 animate-in slide-in-from-bottom-8 duration-500">
        <div className="space-y-4">
          <div className="flex justify-between items-end">
            <h2 className="text-3xl font-black text-slate-900">Entrenamiento</h2>
            <div className="text-right">
              <span className="text-xs font-black text-indigo-600 tracking-widest uppercase">Progreso</span>
              <p className="text-xl font-black text-slate-400">{currentQuestionIdx + 1} <span className="text-slate-200">/</span> {questions.length}</p>
            </div>
          </div>
          <div className="h-4 w-full bg-white rounded-full p-1 border border-slate-100 shadow-inner">
            <div 
              className="h-full bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full transition-all duration-500 shadow-sm"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-50 space-y-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-50 text-xl shadow-sm border border-slate-100">
              {q.type === 'collocation' ? '📚' : '🔗'}
            </span>
          </div>
          
          <div className="space-y-3">
            <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-[10px] uppercase font-black rounded-lg tracking-widest border border-indigo-100">
              {q.type === 'collocation' ? 'COLOCACIÓN' : 'RÉGIMEN PREPOSICIONAL'}
            </span>
            <p className="text-2xl font-bold text-slate-800 leading-snug">
              {q.text.split('______').map((part, i, arr) => (
                <React.Fragment key={i}>
                  {part}
                  {i < arr.length - 1 && (
                    <span className={`inline-block min-w-[5rem] border-b-4 mx-2 text-center transition-all ${answered ? 'border-indigo-600 text-indigo-600' : 'border-slate-200 text-slate-200'}`}>
                      {answered ? q.correctAnswer : '...'}
                    </span>
                  )}
                </React.Fragment>
              ))}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {q.options.map((option) => {
              let btnClass = "group relative p-5 text-left rounded-2xl border-2 transition-all font-bold ";
              if (!answered) {
                btnClass += "border-slate-100 hover:border-indigo-500 hover:bg-indigo-50/30 text-slate-700 hover:shadow-lg hover:-translate-y-0.5";
              } else {
                if (option === q.correctAnswer) {
                  btnClass += "border-emerald-500 bg-emerald-50 text-emerald-800 shadow-md ring-4 ring-emerald-500/10";
                } else if (option === selectedAnswer) {
                  btnClass += "border-rose-500 bg-rose-50 text-rose-800 opacity-80 shadow-inner";
                } else {
                  btnClass += "border-slate-50 text-slate-300 opacity-40";
                }
              }

              return (
                <button
                  key={option}
                  disabled={answered}
                  onClick={() => handleAnswer(option)}
                  className={btnClass}
                >
                  <span className="flex items-center justify-between">
                    <span>{option}</span>
                    {answered && option === q.correctAnswer && <span className="text-emerald-500">✓</span>}
                    {answered && option === selectedAnswer && option !== q.correctAnswer && <span className="text-rose-500">✕</span>}
                  </span>
                </button>
              );
            })}
          </div>

          {answered && (
            <div className="bg-slate-900 text-white p-8 rounded-[2rem] shadow-2xl animate-in slide-in-from-top-4 duration-500 border border-slate-800">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 mt-1 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 text-xl">💡</div>
                <div className="space-y-4 flex-grow">
                  <div className="space-y-1">
                    <p className="text-xs font-black uppercase tracking-widest text-indigo-400">Explicación</p>
                    <p className="text-slate-300 leading-relaxed font-medium">
                      {q.explanation}
                    </p>
                  </div>
                  <button
                    onClick={nextQuestion}
                    className="flex w-full items-center justify-center space-x-3 bg-white text-slate-900 py-4 rounded-xl font-black hover:bg-slate-100 transition-all active:scale-95 shadow-lg"
                  >
                    <span>{currentQuestionIdx < questions.length - 1 ? 'Siguiente Pregunta' : 'Ver Resultados'}</span>
                    <span className="text-xl">➔</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <Layout activeView={view} onViewChange={setView}>
      <div className="min-h-[80vh]">
        {view === 'home' && renderHome()}
        {view === 'collocations' && renderCollocations()}
        {view === 'verbs' && renderVerbs()}
        {view === 'practice' && renderPractice()}
      </div>
    </Layout>
  );
};

export default App;
