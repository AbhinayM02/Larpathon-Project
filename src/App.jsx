import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createGameInstance } from './game/GameEngine';
import { gameState } from './game/systems/GameState';
import { audioManager } from './game/systems/AudioManager';
import { buildDialogueForInteraction } from './story/decisions';
import { computeEnding, ENDINGS } from './story/endings';
import { CHARACTERS } from './story/characters';
import { HUD } from './components/HUD';
import { DialogueBox } from './components/DialogueBox';
import { PhoneModal } from './components/PhoneModal';
import {
  AssignmentActivity,
  ExamActivity,
  CanteenRushActivity,
  OutingBillActivity,
  BirthdayMiniGame,
  RohanDebugActivity,
  CoffeeDateActivity,
} from './components/Activities';
import { MainMenu, PauseMenu, EndingScreen } from './components/Menus';

export default function App() {
  const gameRef = useRef(null);
  const [state, setState] = useState(() => gameState.getState());
  const [hasSave, setHasSave] = useState(() => gameState.hasSave());
  const [screen, setScreen] = useState('menu'); // 'menu' | 'playing' | 'paused' | 'ending'
  const [dialogue, setDialogue] = useState(null);
  const [activity, setActivity] = useState(null); // 'assignment' | 'exam' | null
  const [showPhone, setShowPhone] = useState(false);
  const [muted, setMuted] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 3400);
  }, []);

  const getScene = () => gameRef.current?.scene?.getScene('CampusScene') || null;

  // Keep React in sync with GameState store
  useEffect(() => {
    return gameState.subscribe((next) => setState(next));
  }, []);

  // Lock/unlock Phaser player input whenever an overlay is active
  useEffect(() => {
    const locked = screen !== 'playing' || Boolean(dialogue) || Boolean(activity) || showPhone;
    getScene()?.setInputLocked(locked);
  }, [screen, dialogue, activity, showPhone]);

  // Mount Phaser engine once
  useEffect(() => {
    const game = createGameInstance('phaser-container', gameState.getState().location, true);
    gameRef.current = game;

    const handleTriggerDialogue = (targetId) => {
      const curr = gameState.getState();
      const script = buildDialogueForInteraction(targetId, curr);
      if (script) {
        setDialogue(script);
      }
    };

    game.events.on('trigger-dialogue', handleTriggerDialogue);

    return () => {
      game.events.off('trigger-dialogue', handleTriggerDialogue);
      audioManager.stopMusic();
      game.destroy(true);
      gameRef.current = null;
    };
  }, []);

  // Global ESC key handler
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (showPhone) {
          setShowPhone(false);
        } else if (activity) {
          setActivity(null);
        } else if (screen === 'playing' && !dialogue) {
          setScreen('paused');
        } else if (screen === 'paused') {
          setScreen('playing');
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [screen, dialogue, activity, showPhone]);

  const handleToggleMute = () => {
    const nextMuted = audioManager.toggleMute();
    setMuted(nextMuted);
  };

  const handleNewGame = (playerName) => {
    audioManager.unlock();
    audioManager.playClick();
    gameState.reset(playerName);
    setHasSave(true);
    setDialogue(null);
    setActivity(null);
    setShowPhone(false);
    setScreen('playing');
    const scene = getScene();
    if (scene) {
      scene.scene.restart({ location: 'entrance', spawnX: 240, menuMode: false });
    }
  };

  const handleContinue = () => {
    audioManager.unlock();
    audioManager.playClick();
    gameState.load();
    const loaded = gameState.getState();
    setDialogue(null);
    setActivity(null);
    setShowPhone(false);
    setScreen('playing');
    const scene = getScene();
    if (scene) {
      scene.scene.restart({
        location: loaded.location || 'entrance',
        spawnX: loaded.playerX || 260,
        menuMode: false,
      });
    }
  };

  const handleTravel = (targetLoc) => {
    if (dialogue || activity || showPhone) return;
    getScene()?.travelTo(targetLoc, 180);
  };

  const finishDialogueMeta = (meta) => {
    if (!meta) return;
    gameState.applyOnComplete(meta);
    if (meta.addMessage) {
      audioManager.playNotification();
      showToast(`New message from ${meta.addMessage.sender}`);
    }
    if (meta.addToast) {
      showToast(meta.addToast);
    }
    if (meta.openActivity) {
      setActivity(meta.openActivity);
    }
    if (meta.openPhone) {
      gameState.markMessagesRead();
      setShowPhone(true);
    }
    if (meta.triggerEnding) {
      const ending = computeEnding(gameState.getState());
      gameState.setEnding(ending.id);
      audioManager.playSuccess();
      setScreen('ending');
    }
  };

  const handleDialogueAdvance = () => {
    if (!dialogue) return;
    // Save lines to dialogue history
    dialogue.lines?.forEach((l) => {
      const sName =
        l.speaker === 'player'
          ? state.playerName
          : CHARACTERS[l.speaker]?.name || '';
      gameState.addHistory({ speaker: sName, text: l.text });
    });

    const meta = dialogue.onComplete;
    setDialogue(null);
    if (meta) {
      finishDialogueMeta(meta);
    }
  };

  const handleDialogueChoose = (choice) => {
    if (!dialogue) return;
    if (choice.openActivityOnPick) {
      setDialogue(null);
      setActivity(choice.openActivityOnPick);
      return;
    }
    gameState.applyEffects(choice.effects || {}, choice.label);
    const pendingMeta = dialogue.onComplete;

    if (Array.isArray(choice.followUp) && choice.followUp.length > 0) {
      setDialogue({
        id: `${dialogue.id}_followup_${choice.id}`,
        lines: choice.followUp,
        onComplete: pendingMeta,
      });
    } else {
      setDialogue(null);
      if (pendingMeta) finishDialogueMeta(pendingMeta);
    }
  };

  const handleAssignmentComplete = ({ score, total }) => {
    setActivity(null);
    const acadGain = 8 + score * 5;
    gameState.applyEffects({
      academics: acadGain,
      energy: -10,
      stress: score === total ? -4 : 6,
      friendships: { rohan: 8, meera: 6, arjun: 4 },
    });
    gameState.applyOnComplete({
      setFlag: { completedAssignment: true },
      advanceChapterTo: 3,
      advanceTime: true,
      addMessage: {
        id: 'msg_internal_alert',
        sender: 'Department Notice',
        senderId: 'professor',
        text: 'Internal Exam 1 Prep Sprint is live! Visit Priya Ma’am in the CS Lab or open your Hostel Laptop.',
        time: '04:00 PM',
        unread: true,
        type: 'announcement',
      },
    });
    audioManager.playNotification();
    showToast(`Assignment submitted! (${score}/${total}) • Academics +${acadGain}%`);
  };

  const handleExamComplete = ({ score, total }) => {
    setActivity(null);
    const acadGain = 6 + score * 6;
    gameState.applyEffects({
      academics: acadGain,
      energy: -14,
      stress: score >= 3 ? -2 : 10,
      friendships: { arjun: 6, meera: 6 },
    });
    gameState.applyOnComplete({
      setFlag: { completedExam: true },
      advanceChapterTo: 4,
      timeOfDay: 'Evening',
      addMessage: {
        id: 'msg_arjun_hostel',
        sender: 'Urooj',
        senderId: 'meera',
        text: 'Hey... Madhur hasn’t answered my calls since the internal marks came out. I think he’s alone in Hostel Room 204. Please check on him.',
        time: '06:45 PM',
        unread: true,
        type: 'personal',
      },
    });
    audioManager.playNotification();
    showToast(`Exam Prep done! (${score}/${total}) • Check on Madhur in Hostel!`);
  };

  const handleCanteenRushComplete = ({ score, total }) => {
    setActivity(null);
    gameState.applyEffects({
      energy: 10,
      stress: -8,
      friendships: { arjun: 5, karthik: 6, meera: 5, rohan: 5 },
      decision: { canteenRush: 'done' },
    });
    gameState.completeSideQuest('canteenRush');
    audioManager.playSuccess();
    showToast(`Canteen Rush complete! (${score}/${total}) • Squad fed & happy!`);
  };

  const handleOutingComplete = ({ spot, style }) => {
    setActivity(null);
    gameState.applyEffects({
      stress: -12,
      energy: -6,
      friendships:
        style === 'cover'
          ? { arjun: 7, karthik: 12, meera: 7, rohan: 7 }
          : { arjun: 8, karthik: 6, meera: 10, rohan: 8 },
      decision: { firstOuting: `${spot} (${style})` },
    });
    gameState.completeSideQuest('firstOuting');
    audioManager.playSuccess();
    showToast(`First Outing at ${spot}! Core memory unlocked!`);
  };

  const handleBirthdayComplete = ({ candlesOut }) => {
    setActivity(null);
    gameState.applyEffects({
      stress: -14,
      energy: -8,
      friendships: { karthik: 14, arjun: 6, meera: 6, rohan: 8 },
      decision: { birthday: `Ashish Birthday (${candlesOut}/5 candles)` },
    });
    gameState.completeSideQuest('midnightBirthday');
    gameState.addMessage({
      id: 'msg_birthday_photo',
      sender: 'Ashish',
      senderId: 'karthik',
      text: 'BRO seriously thank you guys for the midnight cake. Best birthday I’ve ever had. 😭🎂',
      time: '12:04 AM',
      unread: true,
      type: 'personal',
    });
    audioManager.playNotification();
    showToast(`Happy Birthday Ashish!! (${candlesOut}/5 candles blown)`);
  };

  const handleRohanDemoComplete = ({ squashed, total }) => {
    setActivity(null);
    gameState.applyEffects({
      academics: 6,
      stress: -6,
      friendships: { rohan: 12, arjun: 3 },
      decision: { rohanDemo: `${squashed}/${total} bugs` },
    });
    gameState.completeSideQuest('rohanDemo');
    audioManager.playSuccess();
    showToast(`Rohan’s Demo debugged! (${squashed}/${total}) • Rohan +12`);
  };

  const handleAcademicRescueComplete = ({ score, total }) => {
    setActivity(null);
    gameState.applyEffects({
      academics: 8 + score * 3,
      energy: -8,
      friendships: { arjun: 10, meera: 4 },
      decision: { academicRescue: `${score}/${total}` },
    });
    gameState.completeSideQuest('academicRescue');
    audioManager.playSuccess();
    showToast(`Academic Rescue complete! (${score}/${total}) • Madhur +10`);
  };

  const handleCoffeeDateComplete = ({ confessed }) => {
    setActivity(null);
    gameState.applyEffects({
      stress: -15,
      energy: 6,
      friendships: { ananya: confessed ? 26 : 18 },
      romance: {
        target: 'Ananya',
        score: confessed ? 50 : 32,
        stage: confessed ? 3 : 2,
        status: confessed ? 'Mutual Crush 💗' : 'Sweet Spark ✨',
      },
      decision: { coffeeDate: confessed ? 'Confessed to Ananya' : 'Sunset Coffee with Ananya' },
    });
    gameState.completeSideQuest('coffeeDate');
    gameState.addMessage({
      id: 'msg_ananya_date',
      sender: 'Ananya',
      senderId: 'ananya',
      text: confessed
        ? 'Still blushing about what you said at sunset. Let’s walk home together tomorrow? 💗'
        : 'Thanks for the best coffee break all semester. Saved our song on repeat!',
      time: '06:15 PM',
      unread: true,
      type: 'personal',
    });
    audioManager.playNotification();
    showToast(confessed ? 'Mutual Crush unlocked with Ananya! 💗' : 'Sweet Spark with Ananya! ✨');
  };

  const activeEnding =
    state.endingId && ENDINGS[state.endingId]
      ? ENDINGS[state.endingId]
      : computeEnding(state);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#111524]">
      {/* Live Phaser 2D Canvas */}
      <div id="phaser-container" className="absolute inset-0 z-0" />

      {/* Main Menu */}
      {screen === 'menu' && (
        <MainMenu
          hasSave={hasSave}
          muted={muted}
          onToggleMute={handleToggleMute}
          onNewGame={handleNewGame}
          onContinue={handleContinue}
        />
      )}

      {/* In-Game HUD */}
      {screen !== 'menu' && screen !== 'ending' && (
        <HUD
          state={state}
          muted={muted}
          onToggleMute={handleToggleMute}
          onOpenPhone={() => {
            audioManager.playClick();
            gameState.markMessagesRead();
            setShowPhone(true);
          }}
          onPause={() => setScreen('paused')}
          onTravel={handleTravel}
          toast={toast}
        />
      )}

      {/* Subtle Controls Legend (Bottom-Left) */}
      {screen === 'playing' && !dialogue && !activity && !showPhone && (
        <div className="fixed bottom-4 left-4 z-20 pointer-events-none hidden sm:flex items-center gap-2 glass-panel rounded-full px-3.5 py-1.5 text-[11px] text-slate-200/90">
          <KeyCap>A</KeyCap>
          <KeyCap>D</KeyCap>
          <span className="mr-1.5">Move</span>
          <KeyCap>Space</KeyCap>
          <span className="mr-1.5">Jump</span>
          <KeyCap>E</KeyCap>
          <span>Interact</span>
        </div>
      )}

      {/* Dialogue Box */}
      {screen === 'playing' && dialogue && (
        <DialogueBox
          dialogue={dialogue}
          playerName={state.playerName}
          history={state.dialogueHistory}
          onChoose={handleDialogueChoose}
          onAdvance={handleDialogueAdvance}
        />
      )}

      {/* Smartphone Overlay */}
      {showPhone && (
        <PhoneModal state={state} onClose={() => setShowPhone(false)} />
      )}

      {/* Interactive Mini-Games */}
      {activity === 'assignment' && (
        <AssignmentActivity
          onComplete={handleAssignmentComplete}
          onCancel={() => setActivity(null)}
        />
      )}
      {activity === 'exam' && (
        <ExamActivity
          onComplete={handleExamComplete}
          onCancel={() => setActivity(null)}
        />
      )}
      {activity === 'academicRescue' && (
        <ExamActivity
          onComplete={handleAcademicRescueComplete}
          onCancel={() => setActivity(null)}
        />
      )}
      {activity === 'canteenRush' && (
        <CanteenRushActivity
          onComplete={handleCanteenRushComplete}
          onCancel={() => setActivity(null)}
        />
      )}
      {activity === 'firstOuting' && (
        <OutingBillActivity
          onComplete={handleOutingComplete}
          onCancel={() => setActivity(null)}
        />
      )}
      {activity === 'midnightBirthday' && (
        <BirthdayMiniGame
          onComplete={handleBirthdayComplete}
          onCancel={() => setActivity(null)}
        />
      )}
      {activity === 'rohanDemo' && (
        <RohanDebugActivity
          onComplete={handleRohanDemoComplete}
          onCancel={() => setActivity(null)}
        />
      )}
      {activity === 'coffeeDate' && (
        <CoffeeDateActivity
          onComplete={handleCoffeeDateComplete}
          onCancel={() => setActivity(null)}
        />
      )}

      {/* Pause Menu */}
      {screen === 'paused' && (
        <PauseMenu
          muted={muted}
          onToggleMute={handleToggleMute}
          onResume={() => setScreen('playing')}
          onSave={() => {
            gameState.save();
            setHasSave(true);
            showToast('Progress saved!');
            setScreen('playing');
          }}
          onReset={() => {
            gameState.clearSave();
            setHasSave(false);
            setDialogue(null);
            setActivity(null);
            setShowPhone(false);
            setScreen('menu');
            getScene()?.scene?.restart({ location: 'entrance', menuMode: true });
          }}
          onMainMenu={() => {
            gameState.save();
            setHasSave(true);
            setScreen('menu');
            getScene()?.setMenuMode(true);
          }}
        />
      )}

      {/* End-of-Chapter Summary / Ending Screen */}
      {screen === 'ending' && (
        <EndingScreen
          state={state}
          ending={activeEnding}
          onReplay={() => handleNewGame(state.playerName)}
        />
      )}
    </div>
  );
}

function KeyCap({ children }) {
  return (
    <span className="px-1.5 py-0.5 rounded bg-white/12 border border-white/25 font-mono-code text-[10px] font-semibold text-amber-200">
      {children}
    </span>
  );
}
