import React, { useEffect, useState } from 'react';
import { ChevronRight, History, X } from 'lucide-react';
import { CHARACTERS } from '../story/characters';
import { AnimePortrait } from './AnimePortrait';
import { audioManager } from '../game/systems/AudioManager';

export function DialogueBox({
  dialogue,
  playerName,
  history,
  onChoose,
  onAdvance,
}) {
  const [lineIndex, setLineIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  const lines = dialogue?.lines || [];
  const current = lines[lineIndex];
  const isLastLine = lineIndex >= lines.length - 1;
  const showChoices = isLastLine && !isTyping && Array.isArray(dialogue?.choices) && dialogue.choices.length > 0;

  useEffect(() => {
    setLineIndex(0);
    setShowHistory(false);
  }, [dialogue?.id]);

  useEffect(() => {
    if (!current?.text) return;
    setDisplayed('');
    setIsTyping(true);
    let idx = 0;
    const text = current.text;
    const timer = setInterval(() => {
      idx += 1;
      setDisplayed(text.slice(0, idx));
      if (idx >= text.length) {
        clearInterval(timer);
        setIsTyping(false);
      }
    }, 18);
    return () => clearInterval(timer);
  }, [current]);

  const handleNext = () => {
    if (!current) return;
    audioManager.playClick();
    if (isTyping) {
      setDisplayed(current.text);
      setIsTyping(false);
      return;
    }
    if (showChoices) return;
    if (!isLastLine) {
      setLineIndex((i) => i + 1);
    } else {
      onAdvance();
    }
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (showHistory || e.repeat) return;
      if (e.key === 'e' || e.key === 'E' || e.key === 'Enter' || e.key === ' ') {
        if (!showChoices) {
          e.preventDefault();
          e.stopPropagation();
          handleNext();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (!dialogue || !current) return null;

  const speakerChar = CHARACTERS[current.speaker] || CHARACTERS.narrator;
  const speakerName =
    current.speaker === 'player' ? playerName : speakerChar.name || '';
  const isNarrator = current.speaker === 'narrator';

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 p-4 md:p-6 pointer-events-none">
      {/* Dialogue History Popover */}
      {showHistory && (
        <div className="pointer-events-auto max-w-3xl mx-auto mb-3 glass-panel rounded-2xl p-4 max-h-56 overflow-y-auto animate-slide-up">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-300">
              Dialogue History
            </span>
            <button
              onClick={() => setShowHistory(false)}
              className="p-1 rounded-lg hover:bg-white/10 text-slate-300"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-2 text-xs text-slate-200">
            {history.length === 0 ? (
              <p className="text-slate-400 italic">No conversation history yet.</p>
            ) : (
              history.slice(-14).map((h, i) => (
                <div key={i} className="leading-relaxed">
                  {h.speaker && (
                    <span className="font-semibold text-amber-200 mr-1.5">{h.speaker}:</span>
                  )}
                  <span className={h.speaker ? 'text-slate-200' : 'text-slate-400 italic'}>
                    {h.text}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Choice Cards */}
      {showChoices && (
        <div className="pointer-events-auto max-w-3xl mx-auto mb-3 flex flex-col gap-2 animate-slide-up">
          {dialogue.choices.map((choice) => (
            <button
              key={choice.id}
              onClick={() => {
                audioManager.playClick();
                onChoose(choice);
              }}
              className="group w-full text-left rounded-xl px-4 py-3 bg-[#19223d]/95 hover:bg-[#243259] border border-amber-300/35 hover:border-amber-300 transition-all shadow-lg flex items-center justify-between gap-3 cursor-pointer"
            >
              <div>
                <div className="font-medium text-sm md:text-[15px] text-white group-hover:text-amber-200 transition-colors">
                  {choice.label}
                </div>
                {choice.hint && (
                  <div className="text-[11px] text-amber-200/75 mt-0.5">{choice.hint}</div>
                )}
              </div>
              <ChevronRight className="w-4 h-4 text-amber-300 shrink-0 group-hover:translate-x-1 transition-transform" />
            </button>
          ))}
        </div>
      )}

      {/* Main Dialogue Panel */}
      <div
        onClick={handleNext}
        className="pointer-events-auto max-w-4xl mx-auto dialogue-box-bg rounded-2xl p-4 md:p-5 flex items-center gap-4 cursor-pointer animate-slide-up"
      >
        {!isNarrator && (
          <AnimePortrait
            characterId={current.speaker}
            expression={current.expression || 'neutral'}
            size={92}
          />
        )}

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            {!isNarrator ? (
              <div className="flex items-center gap-2">
                <span
                  className="font-display font-bold text-sm md:text-base tracking-wide px-2.5 py-0.5 rounded-lg"
                  style={{
                    color: speakerChar.accent,
                    background: speakerChar.badgeBg,
                  }}
                >
                  {speakerName}
                </span>
                {speakerChar.role && (
                  <span className="text-[11px] text-slate-400 hidden sm:inline">
                    {speakerChar.role}
                  </span>
                )}
              </div>
            ) : (
              <span className="text-[11px] uppercase tracking-widest text-amber-300/80 font-semibold">
                Story
              </span>
            )}

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setShowHistory((v) => !v);
              }}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white transition-colors"
              title="Dialogue History"
            >
              <History className="w-3.5 h-3.5" />
            </button>
          </div>

          <p
            className={`text-sm md:text-[16px] leading-relaxed min-h-[3rem] ${
              isNarrator ? 'italic text-amber-100/95' : 'text-slate-100'
            }`}
          >
            {displayed}
            {isTyping && <span className="inline-block w-2 h-4 bg-amber-300 ml-0.5 animate-pulse align-middle" />}
          </p>

          {!showChoices && (
            <div className="flex justify-end items-center gap-1.5 text-[11px] text-amber-300/85 font-semibold mt-1">
              <span>{isTyping ? 'Skip' : isLastLine ? 'Continue' : 'Next'}</span>
              <span className="px-1.5 py-0.5 rounded bg-amber-300/15 border border-amber-300/35">
                E
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
