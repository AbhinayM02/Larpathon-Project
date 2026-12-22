import React from 'react';
import {
  BookOpen,
  Calendar,
  MapPin,
  Pause,
  Smartphone,
  Volume2,
  VolumeX,
  Zap,
  Heart,
  Activity,
  GraduationCap,
} from 'lucide-react';
import { CHAPTERS, LOCATION_INFO } from '../story/chapters';
import { CHARACTERS, FRIEND_IDS } from '../story/characters';

const MAP_LOCS = ['entrance', 'classroom', 'canteen', 'lab', 'hostel'];

export function HUD({
  state,
  muted,
  onToggleMute,
  onOpenPhone,
  onPause,
  onTravel,
  toast,
}) {
  const ch = CHAPTERS[state.chapter] || CHAPTERS[0];
  const loc = LOCATION_INFO[state.location] || LOCATION_INFO.entrance;
  const unreadCount = state.messages.filter((m) => m.unread).length;
  const attDanger = state.stats.attendance < 75;

  return (
    <div className="fixed inset-x-0 top-0 z-30 pointer-events-none p-3 md:p-4 flex flex-col gap-2">
      <div className="flex items-start justify-between gap-3 flex-wrap">
        {/* Left: Day / Time / Chapter / Location */}
        <div className="pointer-events-auto glass-panel rounded-2xl px-3.5 py-2.5 flex items-center gap-3.5">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-amber-300">
              <span>{ch.code}</span>
              <span className="text-white/30">•</span>
              <span className="flex items-center gap-1 text-slate-200">
                <Calendar className="w-3 h-3" /> Day {state.day} ({state.timeOfDay})
              </span>
            </div>
            <div className="font-display font-bold text-sm md:text-base text-white flex items-center gap-1.5 mt-0.5">
              <MapPin className="w-3.5 h-3.5 text-sky-400" />
              <span>{loc.name}</span>
            </div>
          </div>

          <div className="hidden lg:block h-8 w-px bg-white/15" />

          {/* Quick Campus Map Travel Pills */}
          <div className="hidden lg:flex items-center gap-1">
            {MAP_LOCS.map((id) => {
              const info = LOCATION_INFO[id];
              const active = state.location === id;
              return (
                <button
                  key={id}
                  onClick={() => onTravel(id)}
                  disabled={active}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-amber-400/25 text-amber-200 border border-amber-300/50'
                      : 'bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white border border-transparent'
                  }`}
                >
                  {info.short}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Stats + Action Icons */}
        <div className="pointer-events-auto flex items-center gap-2">
          {/* Compact Stat Bars */}
          <div className="glass-panel rounded-2xl px-3 py-2 flex items-center gap-3 text-[11px]">
            <StatPill
              icon={<GraduationCap className="w-3.5 h-3.5" />}
              label="ATT"
              value={state.stats.attendance}
              suffix="%"
              color={attDanger ? '#fb7185' : '#34d399'}
              highlight={attDanger}
            />
            <StatPill
              icon={<BookOpen className="w-3.5 h-3.5" />}
              label="ACAD"
              value={state.stats.academics}
              suffix="%"
              color="#60a5fa"
            />
            <StatPill
              icon={<Zap className="w-3.5 h-3.5" />}
              label="ENG"
              value={state.stats.energy}
              color="#fbbf24"
            />
            <StatPill
              icon={<Activity className="w-3.5 h-3.5" />}
              label="STR"
              value={state.stats.stress}
              color={state.stats.stress > 65 ? '#fb7185' : '#c084fc'}
            />
          </div>

          {/* Phone */}
          <button
            onClick={onOpenPhone}
            className="relative glass-panel rounded-xl p-2.5 hover:bg-white/15 transition-colors cursor-pointer"
            title="Open Phone"
          >
            <Smartphone className="w-4 h-4 text-sky-300" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4.5 h-4.5 rounded-full bg-rose-500 text-[10px] font-bold flex items-center justify-center animate-pulse">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Mute */}
          <button
            onClick={onToggleMute}
            className="glass-panel rounded-xl p-2.5 hover:bg-white/15 transition-colors cursor-pointer"
            title={muted ? 'Unmute Audio' : 'Mute Audio'}
          >
            {muted ? (
              <VolumeX className="w-4 h-4 text-slate-400" />
            ) : (
              <Volume2 className="w-4 h-4 text-emerald-300" />
            )}
          </button>

          {/* Pause */}
          <button
            onClick={onPause}
            className="glass-panel rounded-xl p-2.5 hover:bg-white/15 transition-colors cursor-pointer"
            title="Pause (ESC)"
          >
            <Pause className="w-4 h-4 text-amber-200" />
          </button>
        </div>
      </div>

      {/* Second row: Objective + Compact Friendship Dots */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="glass-panel rounded-xl px-3 py-1.5 text-[11.5px] text-slate-200 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse-soft" />
          <span className="font-semibold text-amber-200">{ch.title}:</span>
          <span>{ch.objective}</span>
        </div>

        <div className="hidden sm:flex glass-panel rounded-xl px-2.5 py-1 items-center gap-2.5">
          <Heart className="w-3 h-3 text-rose-400" />
          {FRIEND_IDS.map((fid) => {
            const c = CHARACTERS[fid];
            return (
              <div key={fid} className="flex items-center gap-1 text-[11px]">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: c.accent }}
                />
                <span className="text-slate-300">{c.name}</span>
                <span className="font-bold text-white">{state.friendships[fid]}</span>
              </div>
            );
          })}
          {state.romance?.score > 0 && (
            <div className="flex items-center gap-1 text-[11px] pl-1.5 border-l border-white/15">
              <span className="text-fuchsia-300 font-bold">
                💗 {state.romance.target || 'Crush'} {state.romance.score}%
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Transient Toast Banner */}
      {toast && (
        <div className="self-center mt-2 glass-panel rounded-full px-4 py-1.5 text-xs font-medium text-amber-200 border border-amber-300/40 animate-slide-up">
          {toast}
        </div>
      )}
    </div>
  );
}

function StatPill({ icon, label, value, suffix = '', color, highlight = false }) {
  return (
    <div className="flex items-center gap-1.5" title={label}>
      <span style={{ color }}>{icon}</span>
      <div className="hidden sm:block">
        <div className="flex items-baseline gap-1 leading-none">
          <span className="text-[9.5px] text-slate-400 font-semibold">{label}</span>
          <span
            className={`font-bold text-[11.5px] ${highlight ? 'text-rose-400' : 'text-white'}`}
          >
            {value}
            {suffix}
          </span>
        </div>
        <div className="w-11 h-1 bg-white/10 rounded-full overflow-hidden mt-0.5">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{ width: `${Math.min(100, Math.max(0, value))}%`, backgroundColor: color }}
          />
        </div>
      </div>
    </div>
  );
}
