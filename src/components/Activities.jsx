import React, { useEffect, useState } from 'react';
import {
  Code2,
  Timer,
  CheckCircle2,
  XCircle,
  Sparkles,
  X,
  UtensilsCrossed,
  Cake,
  Bug,
  Compass,
  Flame,
} from 'lucide-react';
import { ASSIGNMENT_PUZZLES, EXAM_QUESTIONS } from '../story/decisions';
import { audioManager } from '../game/systems/AudioManager';

// ACTIVITY 2: Interactive Coding Assignment Mini-Game
export function AssignmentActivity({ onComplete, onCancel }) {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showHint, setShowHint] = useState(false);

  const puzzle = ASSIGNMENT_PUZZLES[step];

  const handlePick = (opt) => {
    if (selected) return;
    setSelected(opt);
    const correct = opt.correct;
    if (correct) {
      audioManager.playSuccess();
      setScore((s) => s + 1);
    } else {
      audioManager.playClick();
    }

    setTimeout(() => {
      if (step + 1 < ASSIGNMENT_PUZZLES.length) {
        setStep((i) => i + 1);
        setSelected(null);
        setShowHint(false);
      } else {
        onComplete({ score: correct ? score + 1 : score, total: ASSIGNMENT_PUZZLES.length });
      }
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4 animate-fade-in">
      <div className="w-full max-w-xl glass-panel rounded-3xl p-6 border border-cyan-400/35 space-y-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-2 text-cyan-300 text-xs font-bold uppercase tracking-wider">
              <Code2 className="w-4 h-4" /> Assignment 1 • Puzzle {step + 1}/{ASSIGNMENT_PUZZLES.length}
            </div>
            <h2 className="font-display font-bold text-xl text-white mt-1">{puzzle.title}</h2>
            <p className="text-xs text-slate-300 mt-1">{puzzle.description}</p>
          </div>
          <button
            onClick={onCancel}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Code Block */}
        <pre className="rounded-2xl bg-[#0a0f1e] border border-slate-700/80 p-4 text-sm font-mono-code text-cyan-100 overflow-x-auto leading-relaxed">
          {puzzle.codeBefore}
          <span className="inline-block px-2 py-0.5 rounded bg-amber-400/20 border border-amber-300/60 text-amber-200 mx-1">
            {selected ? selected.label : '___ ??? ___'}
          </span>
          {puzzle.codeAfter}
        </pre>

        {/* Hint toggle */}
        <div className="flex items-center justify-between text-xs">
          <button
            onClick={() => setShowHint(true)}
            className="text-amber-300 hover:text-amber-200 flex items-center gap-1 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" /> {showHint ? puzzle.hint : 'Ask a friend for a hint'}
          </button>
          <span className="text-slate-400">Score: {score}/{ASSIGNMENT_PUZZLES.length}</span>
        </div>

        {/* Options */}
        <div className="grid gap-2.5">
          {puzzle.options.map((opt) => {
            const isPicked = selected?.id === opt.id;
            const style = isPicked
              ? opt.correct
                ? 'bg-emerald-500/25 border-emerald-400 text-emerald-100'
                : 'bg-rose-500/25 border-rose-400 text-rose-100'
              : 'bg-white/5 hover:bg-white/12 border-white/15 text-white';
            return (
              <button
                key={opt.id}
                onClick={() => handlePick(opt)}
                className={`w-full text-left font-mono-code text-sm px-4 py-3 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${style}`}
              >
                <span>{opt.label}</span>
                {isPicked &&
                  (opt.correct ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <XCircle className="w-4 h-4 text-rose-400" />
                  ))}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ACTIVITY 3: Timed Internal Exam Preparation Sprint
export function ExamActivity({ onComplete, onCancel }) {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [feedback, setFeedback] = useState(null);

  const q = EXAM_QUESTIONS[step];

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timer);
          onComplete({ score, total: EXAM_QUESTIONS.length, timedOut: true });
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [score, onComplete]);

  const handleAnswer = (idx) => {
    if (feedback !== null) return;
    const isCorrect = idx === q.answer;
    setFeedback(idx);
    if (isCorrect) {
      audioManager.playSuccess();
      setScore((s) => s + 1);
    } else {
      audioManager.playClick();
    }

    setTimeout(() => {
      if (step + 1 < EXAM_QUESTIONS.length) {
        setStep((i) => i + 1);
        setFeedback(null);
      } else {
        onComplete({ score: isCorrect ? score + 1 : score, total: EXAM_QUESTIONS.length });
      }
    }, 650);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4 animate-fade-in">
      <div className="w-full max-w-lg glass-panel rounded-3xl p-6 border border-amber-400/40 space-y-4">
        <div className="flex items-center justify-between">
          <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
            Internal Exam Prep • Q{step + 1}/{EXAM_QUESTIONS.length}
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 ${
                timeLeft <= 10
                  ? 'bg-rose-500/25 text-rose-300 animate-pulse'
                  : 'bg-amber-400/20 text-amber-200'
              }`}
            >
              <Timer className="w-3.5 h-3.5" /> {timeLeft}s
            </span>
            <button
              onClick={onCancel}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <h2 className="font-display font-bold text-lg text-white leading-snug">{q.question}</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {q.options.map((opt, idx) => {
            const isPicked = feedback === idx;
            const isRight = idx === q.answer;
            let cls = 'bg-white/6 hover:bg-white/15 border-white/15 text-white';
            if (feedback !== null) {
              if (isRight) cls = 'bg-emerald-500/25 border-emerald-400 text-emerald-100';
              else if (isPicked) cls = 'bg-rose-500/25 border-rose-400 text-rose-100';
            }
            return (
              <button
                key={idx}
                onClick={() => handleAnswer(idx)}
                className={`p-3.5 rounded-xl border text-sm font-medium transition-all cursor-pointer ${cls}`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// SIDE QUEST 1: Canteen Order Rush (Serve the squad!)
const CANTEEN_MENU = [
  { id: 'chai', label: 'Masala Chai', price: '₹10', emoji: '☕' },
  { id: 'samosa', label: 'Hot Samosa', price: '₹15', emoji: '🥟' },
  { id: 'maggi', label: 'Cheese Maggi', price: '₹30', emoji: '🍜' },
  { id: 'coffee', label: 'Cold Coffee', price: '₹40', emoji: '🧋' },
  { id: 'dosa', label: 'Masala Dosa', price: '₹45', emoji: '🥞' },
];

const SQUAD_ORDERS = [
  { who: 'Ashish', want: 'maggi', quote: 'Extra cheese bro, exam tension hai!' },
  { who: 'Madhur', want: 'chai', quote: 'One strong chai so I stay awake for calculus.' },
  { who: 'Urooj', want: 'coffee', quote: 'Cold coffee—I have a club pitch in 10!' },
  { who: 'Rohan', want: 'samosa', quote: 'Samosa works great with one hand while coding.' },
];

export function CanteenRushActivity({ onComplete, onCancel }) {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(25);
  const [flash, setFlash] = useState(null);

  const order = SQUAD_ORDERS[idx];

  useEffect(() => {
    const t = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(t);
          onComplete({ score, total: SQUAD_ORDERS.length });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [score, onComplete]);

  const serve = (itemId) => {
    if (flash) return;
    const ok = itemId === order.want;
    setFlash(ok ? 'ok' : 'bad');
    if (ok) {
      audioManager.playSuccess();
      setScore((s) => s + 1);
    } else {
      audioManager.playClick();
    }
    setTimeout(() => {
      setFlash(null);
      if (idx + 1 < SQUAD_ORDERS.length) setIdx((i) => i + 1);
      else onComplete({ score: ok ? score + 1 : score, total: SQUAD_ORDERS.length });
    }, 450);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4 animate-fade-in">
      <div className="w-full max-w-lg glass-panel rounded-3xl p-6 border border-orange-400/40 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-orange-300 text-xs font-bold uppercase tracking-wider">
            <UtensilsCrossed className="w-4 h-4" /> Canteen Rush • {idx + 1}/{SQUAD_ORDERS.length}
          </div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-orange-400/20 text-orange-200 flex items-center gap-1">
              <Timer className="w-3.5 h-3.5" /> {timeLeft}s
            </span>
            <button onClick={onCancel} className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          className={`rounded-2xl p-4 border transition-all ${
            flash === 'ok'
              ? 'bg-emerald-500/20 border-emerald-400'
              : flash === 'bad'
                ? 'bg-rose-500/20 border-rose-400'
                : 'bg-black/30 border-white/15'
          }`}
        >
          <div className="text-xs text-amber-300 font-bold">{order.who} orders:</div>
          <div className="font-display font-bold text-lg text-white mt-0.5">
            {CANTEEN_MENU.find((m) => m.id === order.want)?.label}
          </div>
          <div className="text-xs italic text-slate-300 mt-1">“{order.quote}”</div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {CANTEEN_MENU.map((item) => (
            <button
              key={item.id}
              onClick={() => serve(item.id)}
              className="p-3 rounded-xl bg-white/6 hover:bg-amber-400/20 border border-white/15 hover:border-amber-300/60 transition-all text-center cursor-pointer"
            >
              <div className="text-2xl">{item.emoji}</div>
              <div className="text-xs font-bold text-white mt-1">{item.label}</div>
              <div className="text-[10px] text-amber-200/80">{item.price}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// SIDE QUEST 2: First Squad Outing & Bill Split
export function OutingBillActivity({ onComplete, onCancel }) {
  const [step, setStep] = useState(0);
  const [spot, setSpot] = useState(null);

  const SPOTS = [
    { id: 'lake', title: 'City Lake Sunset', bill: 400, desc: 'Evening breeze, momos, and way too many group selfies.' },
    { id: 'maggi', title: 'Midnight Maggi Point', bill: 320, desc: 'Two autos crammed with 5 people and unlimited laughs.' },
    { id: 'arcade', title: 'Mall Arcade Arena', bill: 600, desc: 'Ashish insists he’s undefeated at air hockey.' },
  ];

  const pickSpot = (s) => {
    audioManager.playClick();
    setSpot(s);
    setStep(1);
  };

  const finish = (choice) => {
    audioManager.playSuccess();
    onComplete({ spot: spot?.title || 'Outing', style: choice });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4 animate-fade-in">
      <div className="w-full max-w-lg glass-panel rounded-3xl p-6 border border-pink-400/40 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-pink-300 text-xs font-bold uppercase tracking-wider">
            <Compass className="w-4 h-4" /> First Squad Outing
          </div>
          <button onClick={onCancel} className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        {step === 0 ? (
          <>
            <h2 className="font-display font-bold text-xl text-white">Where should the squad go first?</h2>
            <div className="grid gap-2.5">
              {SPOTS.map((s) => (
                <button
                  key={s.id}
                  onClick={() => pickSpot(s)}
                  className="w-full text-left p-4 rounded-2xl bg-white/6 hover:bg-pink-500/20 border border-white/15 hover:border-pink-300/60 transition-all cursor-pointer"
                >
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-sm text-white">{s.title}</span>
                    <span className="text-xs text-amber-300 font-semibold">Est. ₹{s.bill}</span>
                  </div>
                  <div className="text-xs text-slate-300 mt-1">{s.desc}</div>
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <h2 className="font-display font-bold text-xl text-white">
              Bill arrived at {spot.title}: ₹{spot.bill}!
            </h2>
            <p className="text-xs text-slate-300">
              Ashish forgot his wallet at the hostel. How do you split the total among 5 friends?
            </p>
            <div className="grid gap-2.5">
              <button
                onClick={() => finish('cover')}
                className="w-full text-left p-3.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/40 text-sm text-white cursor-pointer"
              >
                <div className="font-bold">Cover Ashish’s share together (₹{Math.round(spot.bill / 4)} each)</div>
                <div className="text-[11px] text-emerald-200 mt-0.5">Ashish +10 • Everyone smiles • Core memory unlocked!</div>
              </button>
              <button
                onClick={() => finish('equal')}
                className="w-full text-left p-3.5 rounded-xl bg-white/6 hover:bg-white/15 border border-white/15 text-sm text-white cursor-pointer"
              >
                <div className="font-bold">Split equally: ₹{Math.round(spot.bill / 5)} each (UPI later!)</div>
                <div className="text-[11px] text-amber-200 mt-0.5">Fair & smart • Urooj logs it in her spreadsheet!</div>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// SIDE QUEST 3: Ashish's Surprise Midnight Birthday (Candle Blowout Mini-Game!)
export function BirthdayMiniGame({ onComplete, onCancel }) {
  const [candles, setCandles] = useState([true, true, true, true, true]);
  const [timeLeft, setTimeLeft] = useState(14);
  const litCount = candles.filter(Boolean).length;

  useEffect(() => {
    if (litCount === 0) {
      audioManager.playSuccess();
      const done = setTimeout(() => onComplete({ candlesOut: 5 }), 550);
      return () => clearTimeout(done);
    }
    const t = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(t);
          onComplete({ candlesOut: 5 - litCount });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [litCount, onComplete]);

  const blowCandle = (i) => {
    if (!candles[i]) return;
    audioManager.playJump();
    setCandles((prev) => prev.map((c, idx) => (idx === i ? false : c)));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-fade-in">
      <div className="w-full max-w-md glass-panel rounded-3xl p-6 border border-amber-400/50 space-y-5 text-center">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <Cake className="w-4 h-4" /> Ashish’s Midnight Birthday!
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-400/20 text-amber-200">
              {timeLeft}s
            </span>
            <button onClick={onCancel} className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <h2 className="font-display font-bold text-xl text-white">
          {litCount === 0 ? 'Happy Birthday, Ashish!! 🎉' : 'Click every candle to blow them out!'}
        </h2>

        {/* Interactive Cake */}
        <div className="py-6 flex flex-col items-center">
          <div className="flex items-end justify-center gap-5 mb-1">
            {candles.map((lit, i) => (
              <button
                key={i}
                onClick={() => blowCandle(i)}
                className="flex flex-col items-center group cursor-pointer focus:outline-none"
              >
                {lit ? (
                  <Flame className="w-6 h-6 text-amber-400 fill-amber-300 animate-pulse group-hover:scale-125 transition-transform" />
                ) : (
                  <div className="w-6 h-6 text-[11px] text-slate-400">💨</div>
                )}
                <div className="w-3 h-10 rounded-sm bg-gradient-to-b from-pink-300 to-rose-500 border border-white/20" />
              </button>
            ))}
          </div>
          <div className="w-64 h-16 rounded-2xl bg-gradient-to-b from-[#6b3f2b] to-[#3f2317] border-t-[6px] border-pink-200 shadow-xl flex items-center justify-center text-xs font-bold text-amber-100">
            HAPPY B’DAY ASHISH
          </div>
        </div>

        <p className="text-xs text-slate-300">
          {litCount} candle{litCount === 1 ? '' : 's'} left • Quick before the hostel warden hears us singing!
        </p>
      </div>
    </div>
  );
}

// SIDE QUEST 4: Rohan's Secret Game Bug-Squash Mini-Game
export function RohanDebugActivity({ onComplete, onCancel }) {
  const [squashed, setSquashed] = useState(0);
  const [pos, setPos] = useState({ x: 45, y: 40 });
  const [timeLeft, setTimeLeft] = useState(18);
  const GOAL = 5;

  useEffect(() => {
    const move = setInterval(() => {
      setPos({
        x: 12 + Math.random() * 72,
        y: 15 + Math.random() * 65,
      });
    }, 1050);
    return () => clearInterval(move);
  }, []);

  useEffect(() => {
    const t = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(t);
          onComplete({ squashed, total: GOAL });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [squashed, onComplete]);

  const hitBug = () => {
    audioManager.playSuccess();
    const next = squashed + 1;
    setSquashed(next);
    setPos({
      x: 12 + Math.random() * 72,
      y: 15 + Math.random() * 65,
    });
    if (next >= GOAL) {
      onComplete({ squashed: next, total: GOAL });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fade-in">
      <div className="w-full max-w-lg glass-panel rounded-3xl p-6 border border-emerald-400/40 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-emerald-300 text-xs font-bold uppercase tracking-wider">
            <Bug className="w-4 h-4" /> Debug Rohan’s Prototype • {squashed}/{GOAL}
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-400/20 text-emerald-200">
              {timeLeft}s
            </span>
            <button onClick={onCancel} className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="relative h-64 rounded-2xl bg-[#09121e] border border-emerald-500/35 overflow-hidden">
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#34d399_1px,transparent_1px)] [background-size:20px_20px]" />
          <button
            onClick={hitBug}
            style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 p-3 rounded-full bg-rose-500/25 border-2 border-rose-400 hover:scale-110 transition-all cursor-pointer shadow-[0_0_20px_rgba(251,113,133,0.5)]"
            title="Squash Bug!"
          >
            <Bug className="w-6 h-6 text-rose-300" />
          </button>
        </div>

        <p className="text-xs text-slate-300 text-center">
          Click the rogue bug sprite {GOAL} times before Priya Ma’am walks past!
        </p>
      </div>
    </div>
  );
}

// SIDE QUEST 6: Sunset Coffee Date with Ananya (Love Story Mini-Scene!)
export function CoffeeDateActivity({ onComplete, onCancel }) {
  const [step, setStep] = useState(0);
  const [drink, setDrink] = useState(null);
  const [song, setSong] = useState(null);

  const DRINKS = [
    { id: 'cold', label: 'Iced Hazelnut Coffee', vibe: '“You literally read my mind!”' },
    { id: 'chai', label: 'Two Cutting Masala Chai', vibe: '“Okay, that’s effortlessly romantic.”' },
    { id: 'hot', label: 'Hot Chocolate', vibe: '“Perfect for an evening breeze.”' },
  ];

  const SONGS = [
    { id: 'indie', label: 'Soft Indie Acoustic', vibe: 'Quiet smiles & head leaning gently.' },
    { id: 'bolly', label: '90s Sunset Classics', vibe: 'Both humming along off-key.' },
    { id: 'lofi', label: 'Rainy Lo-Fi Beats', vibe: 'No words needed, just the sky.' },
  ];

  const finish = (confess) => {
    audioManager.playSuccess();
    onComplete({ drink, song, confessed: confess });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fade-in">
      <div className="w-full max-w-lg glass-panel rounded-3xl p-6 border border-fuchsia-400/45 space-y-4">
        <div className="flex items-center justify-between">
          <div className="text-fuchsia-300 text-xs font-bold uppercase tracking-wider">
            💗 Sunset Coffee • Step {step + 1}/3
          </div>
          <button onClick={onCancel} className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        {step === 0 && (
          <>
            <h2 className="font-display font-bold text-xl text-white">What do you order for Ananya?</h2>
            <div className="grid gap-2.5">
              {DRINKS.map((d) => (
                <button
                  key={d.id}
                  onClick={() => {
                    audioManager.playClick();
                    setDrink(d.label);
                    setStep(1);
                  }}
                  className="text-left p-3.5 rounded-xl bg-white/6 hover:bg-fuchsia-500/20 border border-white/15 hover:border-fuchsia-300/60 cursor-pointer transition-all"
                >
                  <div className="font-bold text-sm text-white">{d.label}</div>
                  <div className="text-[11px] italic text-fuchsia-200/90 mt-0.5">{d.vibe}</div>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <h2 className="font-display font-bold text-xl text-white">She hands you one earbud. Pick the vibe:</h2>
            <div className="grid gap-2.5">
              {SONGS.map((s) => (
                <button
                  key={s.id}
                  onClick={() => {
                    audioManager.playClick();
                    setSong(s.label);
                    setStep(2);
                  }}
                  className="text-left p-3.5 rounded-xl bg-white/6 hover:bg-fuchsia-500/20 border border-white/15 hover:border-fuchsia-300/60 cursor-pointer transition-all"
                >
                  <div className="font-bold text-sm text-white">{s.label}</div>
                  <div className="text-[11px] text-fuchsia-200/90 mt-0.5">{s.vibe}</div>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h2 className="font-display font-bold text-xl text-white">
              The sky glows pink. She looks over and asks, “Glad we skipped the lecture?”
            </h2>
            <div className="grid gap-2.5">
              <button
                onClick={() => finish(true)}
                className="text-left p-4 rounded-xl bg-fuchsia-500/20 hover:bg-fuchsia-500/30 border border-fuchsia-300/60 cursor-pointer transition-all"
              >
                <div className="font-bold text-sm text-white">“Honestly? I think I’m starting to really like you.”</div>
                <div className="text-[11px] text-fuchsia-200 mt-0.5">Confess your feelings • Mutual Crush!</div>
              </button>
              <button
                onClick={() => finish(false)}
                className="text-left p-4 rounded-xl bg-white/6 hover:bg-white/15 border border-white/15 cursor-pointer transition-all"
              >
                <div className="font-bold text-sm text-white">“Best part of my first semester so far.”</div>
                <div className="text-[11px] text-amber-200 mt-0.5">Take it slow • Sweet Spark!</div>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
