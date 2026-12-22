// Central game state + localStorage persistence store

import { INITIAL_MESSAGES } from '../../story/chapters';

const SAVE_KEY = 'four_years_one_backlog_save_v1';
const TIMES = ['Morning', 'Afternoon', 'Evening', 'Night'];

export function createInitialState(playerName = 'Aarav') {
  return {
    playerName: playerName.trim() || 'Aarav',
    chapter: 0,
    location: 'entrance',
    playerX: 260,
    day: 1,
    timeIndex: 0,
    timeOfDay: 'Morning',
    stats: {
      attendance: 82,
      academics: 48,
      energy: 92,
      stress: 22,
    },
    friendships: {
      arjun: 45,
      karthik: 50,
      meera: 45,
      rohan: 48,
      ananya: 42,
      vikram: 38,
    },
    romance: {
      target: null,
      stage: 0, // 0 none, 1 spark, 2 date, 3 mutual/confessed
      score: 0,
      status: 'Just Friends',
    },
    trustDynamics: {
      sidedWithVikram: false,
      backedSquad: false,
    },
    decisions: {},
    decisionLog: [],
    flags: {
      seenPrologue: false,
      attendedIntroLecture: false,
      canteenBonding: false,
      completedAssignment: false,
      completedExam: false,
      resolvedBreakingPoint: false,
    },
    sideQuests: {
      canteenRush: false,
      firstOuting: false,
      midnightBirthday: false,
      rohanDemo: false,
      academicRescue: false,
      coffeeDate: false,
      rivalryChoice: false,
    },
    chatCounts: {
      arjun: 0,
      karthik: 0,
      meera: 0,
      rohan: 0,
      uncle: 0,
      ananya: 0,
      vikram: 0,
    },
    messages: INITIAL_MESSAGES.map((m) => ({ ...m })),
    endingId: null,
    dialogueHistory: [],
    savedAt: null,
  };
}

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, Math.round(val)));
}

class GameStateManager {
  constructor() {
    this.state = createInitialState();
    this.listeners = new Set();
  }

  getState() {
    return this.state;
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  emit() {
    const snapshot = { ...this.state };
    this.listeners.forEach((fn) => fn(snapshot));
  }

  hasSave() {
    try {
      return Boolean(localStorage.getItem(SAVE_KEY));
    } catch {
      return false;
    }
  }

  save() {
    try {
      const toSave = { ...this.state, savedAt: new Date().toISOString() };
      this.state = toSave;
      localStorage.setItem(SAVE_KEY, JSON.stringify(toSave));
      return true;
    } catch {
      return false;
    }
  }

  load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      const base = createInitialState(parsed.playerName);
      this.state = {
        ...base,
        ...parsed,
        stats: { ...base.stats, ...(parsed.stats || {}) },
        friendships: { ...base.friendships, ...(parsed.friendships || {}) },
        romance: { ...base.romance, ...(parsed.romance || {}) },
        trustDynamics: { ...base.trustDynamics, ...(parsed.trustDynamics || {}) },
        flags: { ...base.flags, ...(parsed.flags || {}) },
        sideQuests: { ...base.sideQuests, ...(parsed.sideQuests || {}) },
        chatCounts: { ...base.chatCounts, ...(parsed.chatCounts || {}) },
        decisions: { ...(parsed.decisions || {}) },
        decisionLog: Array.isArray(parsed.decisionLog) ? parsed.decisionLog : [],
        messages: Array.isArray(parsed.messages) ? parsed.messages : base.messages,
      };
      this.emit();
      return true;
    } catch {
      return false;
    }
  }

  reset(playerName = 'Aarav') {
    this.state = createInitialState(playerName);
    this.save();
    this.emit();
  }

  clearSave() {
    try {
      localStorage.removeItem(SAVE_KEY);
    } catch {
      // ignore
    }
    this.state = createInitialState();
    this.emit();
  }

  setLocation(location, playerX = null) {
    this.state = {
      ...this.state,
      location,
      playerX: playerX !== null ? playerX : this.state.playerX,
    };
    this.save();
    this.emit();
  }

  setPlayerX(x) {
    this.state.playerX = x;
  }

  addHistory(entry) {
    const next = [...this.state.dialogueHistory, entry].slice(-40);
    this.state = { ...this.state, dialogueHistory: next };
  }

  markMessagesRead() {
    this.state = {
      ...this.state,
      messages: this.state.messages.map((m) => ({ ...m, unread: false })),
    };
    this.save();
    this.emit();
  }

  addMessage(msg) {
    if (this.state.messages.some((m) => m.id === msg.id)) return;
    this.state = {
      ...this.state,
      messages: [msg, ...this.state.messages],
    };
    this.save();
    this.emit();
  }

  applyEffects(effects = {}, choiceLabel = null) {
    const s = { ...this.state.stats };
    const f = { ...this.state.friendships };
    let day = this.state.day;
    let timeIndex = this.state.timeIndex;
    let timeOfDay = this.state.timeOfDay;
    const decisions = { ...this.state.decisions };
    const decisionLog = [...this.state.decisionLog];
    const romance = { ...this.state.romance };
    const trustDynamics = { ...this.state.trustDynamics };

    if (effects.romance) {
      if (effects.romance.target) romance.target = effects.romance.target;
      if (typeof effects.romance.score === 'number') {
        romance.score = clamp(romance.score + effects.romance.score, 0, 100);
      }
      if (typeof effects.romance.stage === 'number' && effects.romance.stage > romance.stage) {
        romance.stage = effects.romance.stage;
      }
      if (effects.romance.status) romance.status = effects.romance.status;
    }

    if (effects.trustDynamics) {
      Object.assign(trustDynamics, effects.trustDynamics);
    }

    if (typeof effects.attendance === 'number') s.attendance = clamp(s.attendance + effects.attendance, 0, 100);
    if (typeof effects.academics === 'number') s.academics = clamp(s.academics + effects.academics, 0, 100);
    if (typeof effects.energy === 'number') {
      s.energy = effects.energy === 100 ? 100 : clamp(s.energy + effects.energy, 0, 100);
    }
    if (typeof effects.stress === 'number') s.stress = clamp(s.stress + effects.stress, 0, 100);

    if (effects.friendships) {
      Object.entries(effects.friendships).forEach(([id, delta]) => {
        if (typeof f[id] === 'number') {
          f[id] = clamp(f[id] + delta, 0, 100);
        }
      });
    }

    if (effects.decision) {
      Object.assign(decisions, effects.decision);
      if (choiceLabel) {
        decisionLog.push({ day, chapter: this.state.chapter, label: choiceLabel });
      }
    }

    if (effects.nextDay) {
      day += 1;
      timeIndex = 0;
      timeOfDay = TIMES[0];
    }

    this.state = {
      ...this.state,
      stats: s,
      friendships: f,
      romance,
      trustDynamics,
      day,
      timeIndex,
      timeOfDay,
      decisions,
      decisionLog,
    };
    this.save();
    this.emit();
  }

  incrementChatCount(npcId) {
    if (typeof this.state.chatCounts[npcId] !== 'number') return;
    this.state = {
      ...this.state,
      chatCounts: {
        ...this.state.chatCounts,
        [npcId]: this.state.chatCounts[npcId] + 1,
      },
    };
    this.save();
    this.emit();
  }

  completeSideQuest(questKey) {
    if (!questKey || this.state.sideQuests[questKey]) return;
    this.state = {
      ...this.state,
      sideQuests: {
        ...this.state.sideQuests,
        [questKey]: true,
      },
    };
    this.save();
    this.emit();
  }

  applyOnComplete(meta = {}) {
    let chapter = this.state.chapter;
    let day = this.state.day;
    let timeIndex = this.state.timeIndex;
    let timeOfDay = this.state.timeOfDay;
    const flags = { ...this.state.flags, ...(meta.setFlag || {}) };
    const sideQuests = { ...this.state.sideQuests, ...(meta.setSideQuest || {}) };

    if (typeof meta.advanceChapterTo === 'number' && meta.advanceChapterTo > chapter) {
      chapter = meta.advanceChapterTo;
    }
    if (typeof meta.day === 'number') {
      day = meta.day;
    }
    if (meta.timeOfDay) {
      timeOfDay = meta.timeOfDay;
      const idx = TIMES.indexOf(meta.timeOfDay);
      if (idx >= 0) timeIndex = idx;
    } else if (meta.advanceTime) {
      timeIndex += 1;
      if (timeIndex >= TIMES.length) {
        timeIndex = 0;
        day += 1;
      }
      timeOfDay = TIMES[timeIndex];
    }

    this.state = { ...this.state, chapter, day, timeIndex, timeOfDay, flags, sideQuests };
    if (meta.incChat) {
      this.incrementChatCount(meta.incChat);
    }
    if (meta.effects) {
      this.applyEffects(meta.effects);
    }
    if (meta.addMessage) {
      this.addMessage(meta.addMessage);
    }
    this.save();
    this.emit();
  }

  setEnding(endingId) {
    this.state = { ...this.state, endingId };
    this.save();
    this.emit();
  }
}

export const gameState = new GameStateManager();
