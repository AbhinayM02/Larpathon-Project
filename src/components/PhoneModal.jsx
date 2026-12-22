import React, { useState } from 'react';
import { Bell, MessageSquare, Wifi, BatteryCharging, X, CheckCircle2, Sparkles } from 'lucide-react';
import { CHARACTERS } from '../story/characters';
import { SIDE_QUESTS } from '../story/chapters';

export function PhoneModal({ state, onClose }) {
  const [tab, setTab] = useState('messages');
  const announcements = state.messages.filter((m) => m.type === 'announcement');
  const personal = state.messages.filter((m) => m.type !== 'announcement');
  const completedQuests = SIDE_QUESTS.filter((q) => state.sideQuests?.[q.id]).length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4 animate-fade-in">
      <div className="w-full max-w-[360px] rounded-[2.4rem] p-3 bg-[#0b1020] border-[3px] border-slate-700 shadow-2xl">
        {/* Phone screen */}
        <div className="rounded-[1.9rem] bg-gradient-to-b from-[#162038] to-[#0f1629] overflow-hidden border border-white/10">
          {/* Status Bar */}
          <div className="px-5 pt-3 pb-2 flex items-center justify-between text-[11px] text-slate-300">
            <span className="font-semibold">Day {state.day} • {state.timeOfDay}</span>
            <div className="w-16 h-4 rounded-full bg-black/60" />
            <div className="flex items-center gap-1.5">
              <Wifi className="w-3.5 h-3.5" />
              <BatteryCharging className="w-3.5 h-3.5 text-emerald-400" />
            </div>
          </div>

          {/* Header */}
          <div className="px-4 py-2 flex items-center justify-between border-b border-white/10">
            <h3 className="font-display font-bold text-base text-white">Campus Phone</h3>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-slate-200 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Tabs */}
          <div className="grid grid-cols-3 gap-1 p-2 bg-black/20">
            <button
              onClick={() => setTab('messages')}
              className={`py-2 rounded-xl text-[11px] font-semibold flex items-center justify-center gap-1 cursor-pointer transition-all ${
                tab === 'messages'
                  ? 'bg-amber-400/20 text-amber-200 border border-amber-300/40'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <MessageSquare className="w-3 h-3" /> Chats
            </button>
            <button
              onClick={() => setTab('quests')}
              className={`py-2 rounded-xl text-[11px] font-semibold flex items-center justify-center gap-1 cursor-pointer transition-all ${
                tab === 'quests'
                  ? 'bg-emerald-400/20 text-emerald-200 border border-emerald-300/40'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Sparkles className="w-3 h-3" /> Quests {completedQuests}/{SIDE_QUESTS.length}
            </button>
            <button
              onClick={() => setTab('notices')}
              className={`py-2 rounded-xl text-[11px] font-semibold flex items-center justify-center gap-1 cursor-pointer transition-all ${
                tab === 'notices'
                  ? 'bg-sky-400/20 text-sky-200 border border-sky-300/40'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Bell className="w-3 h-3" /> Notices
            </button>
          </div>

          {/* Feed */}
          <div className="p-3 space-y-2.5 max-h-[340px] overflow-y-auto">
            {tab === 'quests' ? (
              <div className="space-y-2">
                {SIDE_QUESTS.map((q) => {
                  const done = Boolean(state.sideQuests?.[q.id]);
                  return (
                    <div
                      key={q.id}
                      className={`rounded-2xl p-3 border space-y-1 ${
                        done
                          ? 'bg-emerald-500/12 border-emerald-400/35'
                          : 'bg-white/6 border-white/10'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className={`text-xs font-bold ${done ? 'text-emerald-200 line-through' : 'text-white'}`}>
                          {q.title}
                        </span>
                        <span className="text-[10px] font-semibold text-amber-300">{q.location}</span>
                      </div>
                      <p className="text-[11px] text-slate-300 leading-snug">{q.desc}</p>
                      <div className="text-[10px] text-emerald-300/90 font-semibold">
                        {done ? 'Completed!' : `${q.giver} • ${q.reward}`}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              (tab === 'messages' ? personal : announcements).map((msg) => {
                const char = CHARACTERS[msg.senderId];
                return (
                  <div
                    key={msg.id}
                    className="rounded-2xl p-3 bg-white/6 border border-white/10 space-y-1"
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span
                        className="font-bold"
                        style={{ color: char?.accent || '#fde68a' }}
                      >
                        {msg.sender}
                      </span>
                      <span className="text-slate-400">{msg.time}</span>
                    </div>
                    <p className="text-xs text-slate-200 leading-relaxed">{msg.text}</p>
                  </div>
                );
              })
            )}

            {/* Mini Assignment Checklist Widget */}
            <div className="rounded-2xl p-3 bg-emerald-500/10 border border-emerald-400/25 space-y-1.5 mt-3">
              <div className="text-[11px] font-bold text-emerald-300 uppercase tracking-wider">
                Semester 1 Checklist
              </div>
              <CheckItem done={state.flags.attendedIntroLecture} text="Attend intro lecture" />
              <CheckItem done={state.flags.canteenBonding} text="Meet the squad in Canteen" />
              <CheckItem done={state.flags.completedAssignment} text="Submit Assignment 1" />
              <CheckItem done={state.flags.completedExam} text="Complete Internal Exam Prep" />
              <CheckItem done={state.flags.resolvedBreakingPoint} text="Support Madhur in Chapter 4" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CheckItem({ done, text }) {
  return (
    <div className={`flex items-center gap-2 text-xs ${done ? 'text-emerald-200' : 'text-slate-400'}`}>
      <CheckCircle2 className={`w-3.5 h-3.5 ${done ? 'text-emerald-400' : 'text-slate-600'}`} />
      <span className={done ? 'line-through opacity-80' : ''}>{text}</span>
    </div>
  );
}
