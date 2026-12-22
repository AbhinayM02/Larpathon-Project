import React, { useState } from 'react';
import {
  Play,
  RotateCcw,
  Save,
  Settings,
  Award,
  Volume2,
  VolumeX,
  Home,
  ArrowRight,
  Trash2,
} from 'lucide-react';
import { CHARACTERS, FRIEND_IDS } from '../story/characters';
import { AnimePortrait } from './AnimePortrait';

// ---------------------------------------------------------------------------
// MAIN MENU (Clean cartoon/anime style matching reference over live campus)
// ---------------------------------------------------------------------------
export function MainMenu({
  hasSave,
  muted,
  onToggleMute,
  onNewGame,
  onContinue,
}) {
  const [showNameInput, setShowNameInput] = useState(false);
  const [name, setName] = useState('Aarav');
  const [showSettings, setShowSettings] = useState(false);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 pointer-events-auto bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/menu-bg.jpg')" }}
    >
      <div className="w-full max-w-2xl flex flex-col items-center text-center gap-7 animate-slide-up -mt-4">
        {/* Bold Chunky Stacked Title */}
        <div className="flex flex-col items-center select-none leading-none">
          <h1 className="font-cartoon font-bold text-5xl sm:text-6xl md:text-7xl tracking-wide menu-title-stroke uppercase">
            CAMPUS :
          </h1>
          <h2 className="font-cartoon font-bold text-2xl sm:text-3xl md:text-4xl tracking-wider menu-title-stroke-sm uppercase mt-2">
            THE FIRST SEMESTER
          </h2>
        </div>

        {/* Name Entry Sub-card */}
        {showNameInput ? (
          <div className="w-full max-w-sm rounded-3xl p-6 space-y-4 text-left bg-[#16223b]/95 border-2 border-[#0f172a] shadow-[0_8px_0_#0b1120,0_18px_40px_rgba(0,0,0,0.45)]">
            <label className="block text-xs font-bold uppercase tracking-wider text-amber-300">
              Name your protagonist
            </label>
            <input
              type="text"
              maxLength={18}
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && onNewGame(name)}
              placeholder="Aarav"
              autoFocus
              className="w-full rounded-xl bg-black/35 border-2 border-white/15 focus:border-amber-300 outline-none px-4 py-3 text-white font-semibold"
            />
            <div className="flex gap-2.5">
              <button
                onClick={() => setShowNameInput(false)}
                className="flex-1 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-sm font-bold text-slate-200 cursor-pointer"
              >
                Back
              </button>
              <button
                onClick={() => onNewGame(name)}
                className="flex-[2] py-2.5 rounded-xl bg-[#fbd36d] hover:bg-[#fde08d] text-[#141f35] font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                Start Day 1 <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : showSettings ? (
          <div className="w-full max-w-sm rounded-3xl p-6 space-y-4 text-left bg-[#16223b]/95 border-2 border-[#0f172a] shadow-[0_8px_0_#0b1120,0_18px_40px_rgba(0,0,0,0.45)]">
            <h2 className="font-cartoon font-bold text-xl text-[#fbd36d] tracking-wide uppercase">
              Settings
            </h2>
            <button
              onClick={onToggleMute}
              className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-white/8 hover:bg-white/15 text-sm font-semibold text-white cursor-pointer"
            >
              <span>Background Music & SFX</span>
              {muted ? (
                <span className="flex items-center gap-1.5 text-slate-400">
                  <VolumeX className="w-4 h-4" /> Muted
                </span>
              ) : (
                <span className="flex items-center gap-1.5 text-emerald-300">
                  <Volume2 className="w-4 h-4" /> On
                </span>
              )}
            </button>
            <div className="text-xs text-slate-200 space-y-1.5 bg-black/30 rounded-xl p-3.5">
              <div className="font-bold text-[#fbd36d] uppercase tracking-wider text-[11px]">
                Controls
              </div>
              <div>• Move: A / D or Arrow Keys</div>
              <div>• Jump: Spacebar</div>
              <div>• Interact / Continue: E (or Click)</div>
              <div>• Pause Menu: ESC</div>
            </div>
            <button
              onClick={() => setShowSettings(false)}
              className="w-full py-2.5 rounded-xl bg-[#fbd36d] hover:bg-[#fde08d] text-[#141f35] text-sm font-extrabold uppercase tracking-wider cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          /* Stacked Navy Pill Buttons (matching reference) */
          <div className="flex flex-col gap-3.5 w-full max-w-[290px]">
            <button
              onClick={() => setShowNameInput(true)}
              className="menu-pill-btn w-full px-6 py-3.5 rounded-2xl flex items-center gap-4 text-left cursor-pointer"
            >
              <Play className="w-6 h-6 text-[#fbd36d] fill-[#fbd36d] shrink-0" />
              <span className="font-cartoon font-bold text-xl tracking-wider text-white uppercase">
                Play
              </span>
            </button>

            <button
              onClick={onContinue}
              disabled={!hasSave}
              className={`menu-pill-btn w-full px-6 py-3.5 rounded-2xl flex items-center gap-4 text-left ${
                hasSave ? 'cursor-pointer' : 'opacity-65 cursor-not-allowed'
              }`}
              title={hasSave ? 'Continue saved game' : 'No saved game yet'}
            >
              <RotateCcw className="w-6 h-6 text-[#fbd36d] shrink-0" />
              <span className="font-cartoon font-bold text-xl tracking-wider text-white uppercase">
                Continue
              </span>
            </button>

            <button
              onClick={() => setShowSettings(true)}
              className="menu-pill-btn w-full px-6 py-3.5 rounded-2xl flex items-center gap-4 text-left cursor-pointer"
            >
              <Settings className="w-6 h-6 text-[#fbd36d] shrink-0" />
              <span className="font-cartoon font-bold text-xl tracking-wider text-white uppercase">
                Settings
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// PAUSE MENU
// ---------------------------------------------------------------------------
export function PauseMenu({
  muted,
  onToggleMute,
  onResume,
  onSave,
  onReset,
  onMainMenu,
}) {
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
      <div className="w-full max-w-xs glass-panel rounded-3xl p-6 space-y-3 text-center">
        <h2 className="font-display font-bold text-2xl text-white mb-2">Paused</h2>
        <button
          onClick={onResume}
          className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm cursor-pointer"
        >
          Resume
        </button>
        <button
          onClick={onSave}
          className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
        >
          <Save className="w-4 h-4 text-emerald-300" /> Save Progress
        </button>
        <button
          onClick={onToggleMute}
          className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
        >
          {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-emerald-300" />}
          Audio: {muted ? 'Muted' : 'On'}
        </button>
        <button
          onClick={onMainMenu}
          className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
        >
          <Home className="w-4 h-4" /> Main Menu
        </button>

        {!confirmReset ? (
          <button
            onClick={() => setConfirmReset(true)}
            className="w-full py-2 rounded-xl text-rose-300 hover:bg-rose-500/15 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer mt-1"
          >
            <Trash2 className="w-3.5 h-3.5" /> Reset Save
          </button>
        ) : (
          <div className="p-2.5 rounded-xl bg-rose-500/15 border border-rose-400/35 space-y-2">
            <div className="text-[11px] text-rose-200">Erase all progress?</div>
            <div className="flex gap-2">
              <button
                onClick={() => setConfirmReset(false)}
                className="flex-1 py-1.5 rounded-lg bg-white/10 text-xs cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={onReset}
                className="flex-1 py-1.5 rounded-lg bg-rose-500 text-white font-bold text-xs cursor-pointer"
              >
                Erase
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// END-OF-CHAPTER SUMMARY / ENDING SCREEN
// ---------------------------------------------------------------------------
export function EndingScreen({ state, ending, onReplay }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b0f1e]/92 backdrop-blur-md p-4 overflow-y-auto animate-fade-in">
      <div
        className={`w-full max-w-3xl rounded-3xl p-6 md:p-8 bg-gradient-to-br ${ending.gradient} border ${ending.accentBorder} shadow-2xl space-y-6 my-auto`}
      >
        <div className="text-center space-y-2">
          <div
            className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-black/35 border border-white/15"
            style={{ color: ending.color }}
          >
            <Award className="w-3.5 h-3.5" /> {ending.badge} • SEMESTER 1 COMPLETE
          </div>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl text-white">
            {ending.title}
          </h1>
          <p className="text-sm text-slate-200 font-medium">{ending.subtitle}</p>
        </div>

        <blockquote className="text-center italic text-amber-200/95 text-sm md:text-base max-w-xl mx-auto">
          {ending.quote}
        </blockquote>

        {/* Epilogue */}
        <div className="bg-black/30 rounded-2xl p-4 md:p-5 space-y-2 text-xs md:text-sm text-slate-200 leading-relaxed">
          {ending.epilogue.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>

        {/* Final Stats + Friendships */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-black/30 rounded-2xl p-4 space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300">
              {state.playerName}’s Final Report
            </h3>
            <SummaryBar label="Attendance" value={state.stats.attendance} color="#34d399" />
            <SummaryBar label="Academics" value={state.stats.academics} color="#60a5fa" />
            <SummaryBar label="Energy" value={state.stats.energy} color="#fbbf24" />
            <SummaryBar label="Stress" value={state.stats.stress} color="#c084fc" />
          </div>

          <div className="bg-black/30 rounded-2xl p-4 space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300">
              Squad Bonds & Romance
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {FRIEND_IDS.map((fid) => {
                const c = CHARACTERS[fid];
                return (
                  <div key={fid} className="flex items-center gap-2 bg-white/5 rounded-xl p-2">
                    <AnimePortrait characterId={fid} expression={state.friendships[fid] >= 60 ? 'happy' : 'worried'} size={40} />
                    <div>
                      <div className="text-xs font-bold text-white">{c.name}</div>
                      <div className="text-[11px] font-semibold" style={{ color: c.accent }}>
                        {state.friendships[fid]} / 100
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            {state.romance?.score > 0 && (
              <div className="mt-2 rounded-xl bg-fuchsia-500/15 border border-fuchsia-400/35 px-3 py-2 text-xs text-fuchsia-200 flex items-center justify-between">
                <span>💗 {state.romance.target}: {state.romance.status}</span>
                <span className="font-bold">{state.romance.score}%</span>
              </div>
            )}
          </div>
        </div>

        {/* Key Decisions */}
        {state.decisionLog.length > 0 && (
          <div className="bg-black/25 rounded-2xl p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
              Choices That Shaped Your Story
            </h3>
            <div className="flex flex-wrap gap-2">
              {state.decisionLog.map((d, idx) => (
                <span
                  key={idx}
                  className="text-[11px] px-2.5 py-1 rounded-full bg-white/8 border border-white/10 text-slate-200"
                >
                  Day {d.day}: {d.label}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-center pt-1">
          <button
            onClick={onReplay}
            className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 hover:scale-[1.03] transition-all text-slate-950 font-display font-extrabold text-sm flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Play Again / Explore Other Endings
          </button>
        </div>
      </div>
    </div>
  );
}

function SummaryBar({ label, value, color }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs">
        <span className="text-slate-300">{label}</span>
        <span className="font-bold text-white">{value}%</span>
      </div>
      <div className="h-2 rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${value}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}
