// Main playable side-scrolling Phaser scene with 5 interconnected locations

import Phaser from 'phaser';
import { CHARACTERS } from '../../story/characters';
import { LOCATION_INFO } from '../../story/chapters';
import { CharacterSprite } from '../characters/CharacterSprite';
import { renderEnvironment } from './EnvironmentRenderer';
import { gameState } from '../systems/GameState';
import { audioManager } from '../systems/AudioManager';

const WORLD_SPECS = {
  entrance: { width: 1740, height: 640, groundY: 540 },
  classroom: { width: 1460, height: 640, groundY: 540 },
  canteen: { width: 1520, height: 640, groundY: 540 },
  lab: { width: 1400, height: 640, groundY: 540 },
  hostel: { width: 1220, height: 640, groundY: 540 },
};

export class CampusScene extends Phaser.Scene {
  constructor() {
    super('CampusScene');
    this.player = null;
    this.npcs = [];
    this.interactables = [];
    this.doors = [];
    this.activeTarget = null;
    this.vy = 0;
    this.onGround = true;
    this.isTransitioning = false;
    this.inputLocked = false;
    this.isMenuMode = true;
    this.animatedRefs = null;
    this.interactCooldown = 0;
  }

  init(data) {
    this.locationId = data?.location || gameState.getState().location || 'entrance';
    this.spawnX = data?.spawnX ?? gameState.getState().playerX ?? 260;
    this.isMenuMode = data?.menuMode ?? this.isMenuMode;
  }

  create() {
    const spec = WORLD_SPECS[this.locationId] || WORLD_SPECS.entrance;
    this.worldW = spec.width;
    this.worldH = spec.height;
    this.groundY = spec.groundY;
    this.isTransitioning = false;

    const st = gameState.getState();
    this.cameras.main.setBounds(0, 0, this.worldW, this.worldH);
    this.cameras.main.fadeIn(320, 14, 18, 32);

    // Draw anime-inspired environment
    this.animatedRefs = renderEnvironment(
      this,
      this.locationId,
      this.worldW,
      this.worldH,
      this.groundY,
      st.timeOfDay
    );

    // Sync background music vibe
    audioManager.setLocation(this.locationId);

    // Spawn player character
    const playerData = {
      ...CHARACTERS.player,
      name: st.playerName || 'Aarav',
    };
    const clampedSpawn = Phaser.Math.Clamp(this.spawnX, 80, this.worldW - 80);
    this.player = new CharacterSprite(this, clampedSpawn, this.groundY, playerData, {
      isPlayer: true,
      facing: 1,
      scale: 1.08,
      depth: 25,
    });
    this.vy = 0;
    this.onGround = true;

    // Spawn NPCs, doors & interactive objects per location
    this.npcs = [];
    this.interactables = [];
    this.doors = [];
    this.populateLocation(this.locationId, st);

    // Smooth camera follow
    this.cameras.main.startFollow(this.player.root, true, 0.1, 0.08);
    this.cameras.main.setFollowOffset(0, 40);

    // Keyboard controls
    this.cursors = this.input.keyboard.createCursorKeys();
    this.keys = this.input.keyboard.addKeys({
      left: Phaser.Input.Keyboard.KeyCodes.A,
      right: Phaser.Input.Keyboard.KeyCodes.D,
      jump: Phaser.Input.Keyboard.KeyCodes.SPACE,
      interact: Phaser.Input.Keyboard.KeyCodes.E,
    });

    // Notify React UI of location change
    this.game.events.emit('location-changed', {
      location: this.locationId,
      info: LOCATION_INFO[this.locationId],
    });

    // Trigger Prologue opening dialogue automatically on fresh Day 1 entry
    if (!this.isMenuMode && this.locationId === 'entrance' && !st.flags.seenPrologue) {
      this.time.delayedCall(450, () => {
        if (!this.isMenuMode && !gameState.getState().flags.seenPrologue) {
          this.game.events.emit('trigger-dialogue', 'prologue_intro');
        }
      });
    }
  }

  populateLocation(loc, st) {
    if (loc === 'entrance') {
      // Security gate ambient interaction
      this.addObjectInteractable(255, this.groundY - 95, 'campus_gate', '[E] Gate');
      // Notice Board (glows when Sem 1 results are ready!)
      this.addObjectInteractable(
        590,
        this.groundY - 125,
        'notice_board',
        st.chapter >= 5 ? '[E] Check Results!' : '[E] Notice Board',
        st.chapter >= 5
      );
      // Walking/ambient classmates
      this.addNpc('rohan', 870, { wander: true, minX: 760, maxX: 990, speed: 34 });
      this.addNpc('meera', 1170, { facing: -1 });
      if (st.chapter >= 5) {
        this.addNpc('arjun', 520, { facing: 1 });
        this.addNpc('karthik', 665, { facing: -1 });
      }
      // Door to Classroom (Main Building Archway)
      this.addDoor(1080, 'classroom', 'Enter Classroom →', 160);
      // Fast-walk markers along the right edge
      this.addDoor(1520, 'canteen', 'To Canteen →', 160);
    } else if (loc === 'classroom') {
      this.addNpc('professor', 410, { facing: 1 });
      this.addNpc('arjun', 725, { facing: -1 });
      this.addNpc('karthik', 940, { facing: -1 });
      this.addNpc('meera', 1135, { facing: -1 });
      this.addDoor(110, 'entrance', '← Campus Gate', 1050);
      this.addDoor(1355, 'lab', 'CS Lab →', 160);
    } else if (loc === 'canteen') {
      this.addNpc('uncle', 320, { facing: 1 });
      this.addNpc('ananya', 600, { facing: 1 });
      this.addNpc('karthik', 815, { facing: -1 });
      this.addNpc('meera', 1085, { facing: -1 });
      this.addNpc('rohan', 1310, { facing: -1 });
      this.addDoor(100, 'entrance', '← Campus Gate', 1460);
      this.addDoor(1430, 'hostel', 'Hostel Room →', 160);
    } else if (loc === 'lab') {
      this.addNpc('instructor', 560, { facing: 1 });
      this.addNpc('vikram', 390, { facing: 1 });
      this.addNpc('rohan', 920, { facing: -1 });
      this.addNpc('arjun', 1140, { facing: -1 });
      this.addDoor(100, 'classroom', '← Classroom', 1290);
      this.addDoor(1300, 'hostel', 'Hostel →', 160);
    } else if (loc === 'hostel') {
      this.addObjectInteractable(235, this.groundY - 72, 'hostel_bed', '[E] Sleep / Rest');
      this.addObjectInteractable(
        530,
        this.groundY - 96,
        'hostel_cake',
        st.sideQuests?.midnightBirthday ? '[E] Cake Crumbs' : '[E] Birthday Cake!',
        !st.sideQuests?.midnightBirthday
      );
      this.addObjectInteractable(695, this.groundY - 102, 'hostel_laptop', '[E] Use Laptop');
      this.addObjectInteractable(775, this.groundY - 94, 'hostel_phone', '[E] Check Phone');
      this.addObjectInteractable(990, this.groundY - 105, 'hostel_books', '[E] Study Books');
      if (st.chapter === 4 && !st.flags.resolvedBreakingPoint) {
        this.addNpc('arjun', 420, { facing: 1, highlight: true });
      } else {
        this.addNpc('karthik', 440, { facing: 1 });
      }
      this.addDoor(100, 'canteen', '← Back to Canteen', 1360);
    }
  }

  addNpc(charId, x, opts = {}) {
    const data = CHARACTERS[charId];
    if (!data) return;
    const sprite = new CharacterSprite(this, x, this.groundY, data, {
      facing: opts.facing ?? -1,
      scale: 1.05,
      depth: 20,
      showName: true,
    });
    const npc = {
      id: charId,
      sprite,
      wander: Boolean(opts.wander),
      minX: opts.minX ?? x - 90,
      maxX: opts.maxX ?? x + 90,
      speed: opts.speed ?? 32,
      dir: Math.random() > 0.5 ? 1 : -1,
      pauseTimer: 0.5 + Math.random() * 2,
      highlight: Boolean(opts.highlight),
    };
    this.npcs.push(npc);
    this.interactables.push({
      type: 'npc',
      id: charId,
      x: () => sprite.x,
      label: opts.highlight ? `[E] Talk to ${data.name}!` : `[E] ${data.name}`,
      sprite,
      radius: 92,
    });
  }

  addObjectInteractable(x, y, id, label, pulse = false) {
    const marker = this.add.container(x, y).setDepth(18);
    const pill = this.add.graphics();
    pill.fillStyle(0x111827, 0.9);
    pill.lineStyle(2, pulse ? 0x34d399 : 0xfbbf24, 1);
    pill.fillRoundedRect(-64, -14, 128, 28, 14);
    pill.strokeRoundedRect(-64, -14, 128, 28, 14);
    const txt = this.add
      .text(0, 0, label, {
        fontFamily: 'Outfit, Inter, sans-serif',
        fontSize: '12px',
        fontStyle: 'bold',
        color: pulse ? '#a7f3d0' : '#fef3c7',
      })
      .setOrigin(0.5);
    marker.add([pill, txt]);
    marker.setVisible(false);

    if (pulse) {
      const beacon = this.add.circle(x, y + 30, 26, 0x34d399, 0.25).setDepth(12);
      this.tweens.add({
        targets: beacon,
        scale: 1.8,
        alpha: 0,
        duration: 1200,
        repeat: -1,
      });
    }

    this.interactables.push({
      type: 'object',
      id,
      x: () => x,
      label,
      marker,
      baseY: y,
      radius: 88,
    });
  }

  addDoor(x, targetLoc, label, spawnX) {
    const container = this.add.container(x, this.groundY - 120).setDepth(18);
    const g = this.add.graphics();
    g.fillStyle(0x1e293b, 0.85);
    g.lineStyle(2, 0x60a5fa, 0.9);
    g.fillRoundedRect(-72, -16, 144, 32, 16);
    g.strokeRoundedRect(-72, -16, 144, 32, 16);
    const t = this.add
      .text(0, 0, `[E] ${label}`, {
        fontFamily: 'Outfit, Inter, sans-serif',
        fontSize: '11.5px',
        fontStyle: 'bold',
        color: '#e0f2fe',
      })
      .setOrigin(0.5);
    container.add([g, t]);

    // Subtle ground chevron beacon
    const glow = this.add.ellipse(x, this.groundY - 4, 62, 14, 0x60a5fa, 0.28).setDepth(4);
    this.tweens.add({
      targets: glow,
      alpha: 0.58,
      scaleX: 1.18,
      duration: 900,
      yoyo: true,
      repeat: -1,
    });

    this.doors.push({ x, targetLoc, label, spawnX, marker: container, radius: 86 });
  }

  setMenuMode(active) {
    this.isMenuMode = active;
    if (!active && this.locationId === 'entrance' && !gameState.getState().flags.seenPrologue) {
      this.time.delayedCall(380, () => {
        if (!this.isMenuMode && !gameState.getState().flags.seenPrologue) {
          this.game.events.emit('trigger-dialogue', 'prologue_intro');
        }
      });
    }
  }

  setInputLocked(locked) {
    const wasLocked = this.inputLocked;
    this.inputLocked = locked;
    if (this.keys?.interact) {
      this.keys.interact.reset();
    }
    if (locked && this.player) {
      this.player.setState('idle');
    } else if (wasLocked && !locked) {
      // Cooldown prevents the same 'E' press that closed dialogue from re-opening it
      this.interactCooldown = 0.5;
    }
  }

  travelTo(targetLoc, spawnX = 180) {
    if (this.isTransitioning) return;
    this.isTransitioning = true;
    audioManager.playClick();
    this.cameras.main.fadeOut(240, 14, 18, 32);
    this.cameras.main.once('camerafadeoutcomplete', () => {
      gameState.setLocation(targetLoc, spawnX);
      this.scene.restart({ location: targetLoc, spawnX, menuMode: false });
    });
  }

  update(_time, delta) {
    const dt = Math.min(delta / 1000, 0.05);

    // Update ambient animations (clouds, petals, fans, steam, stars)
    this.updateAmbience(dt);

    // Update NPC wandering & idle animations
    this.updateNpcs(dt);

    if (!this.player) return;

    // Gentle idle animation during menu or locked dialogue
    if (this.isMenuMode || this.inputLocked || this.isTransitioning) {
      if (this.keys?.interact) {
        Phaser.Input.Keyboard.JustDown(this.keys.interact);
      }
      this.player.update(dt, this.groundY);
      return;
    }

    if (this.interactCooldown > 0) {
      this.interactCooldown -= dt;
      if (this.keys?.interact) {
        Phaser.Input.Keyboard.JustDown(this.keys.interact);
      }
    }

    // Horizontal movement
    const leftDown = this.cursors.left.isDown || this.keys.left.isDown;
    const rightDown = this.cursors.right.isDown || this.keys.right.isDown;
    let moveDir = 0;
    if (leftDown) moveDir -= 1;
    if (rightDown) moveDir += 1;

    const speed = 285;
    if (moveDir !== 0) {
      this.player.x += moveDir * speed * dt;
      this.player.setFacing(moveDir);
      if (this.onGround) {
        this.player.setState('walk');
        audioManager.playFootstep();
      }
    } else if (this.onGround) {
      this.player.setState('idle');
    }

    // Clamp to world boundaries
    this.player.x = Phaser.Math.Clamp(this.player.x, 56, this.worldW - 56);
    gameState.setPlayerX(this.player.x);

    // Jumping + Gravity
    if (Phaser.Input.Keyboard.JustDown(this.keys.jump) && this.onGround) {
      this.vy = -510;
      this.onGround = false;
      this.player.setState('jump');
      audioManager.playJump();
      this.spawnDustPuff(this.player.x, this.groundY);
    }

    if (!this.onGround) {
      this.vy += 1280 * dt;
      this.player.y += this.vy * dt;
      if (this.player.y >= this.groundY) {
        this.player.y = this.groundY;
        this.vy = 0;
        this.onGround = true;
        this.spawnDustPuff(this.player.x, this.groundY);
      }
    }

    this.player.update(dt, this.groundY);

    // Detect closest interactable or door
    this.updatePrompts();

    // Handle [E] Interaction (only after cooldown clears)
    if (
      this.interactCooldown <= 0 &&
      Phaser.Input.Keyboard.JustDown(this.keys.interact) &&
      this.activeTarget
    ) {
      this.interactCooldown = 0.45;
      this.keys.interact.reset();
      this.player.setState('interact');
      if (this.activeTarget.kind === 'door') {
        this.travelTo(this.activeTarget.ref.targetLoc, this.activeTarget.ref.spawnX);
      } else {
        audioManager.playInteract();
        this.game.events.emit('trigger-dialogue', this.activeTarget.ref.id);
      }
    }
  }

  updateNpcs(dt) {
    this.npcs.forEach((npc) => {
      if (npc.wander && !this.inputLocked) {
        if (npc.pauseTimer > 0) {
          npc.pauseTimer -= dt;
          npc.sprite.setState('idle');
        } else {
          npc.sprite.x += npc.dir * npc.speed * dt;
          npc.sprite.setFacing(npc.dir);
          npc.sprite.setState('walk');
          if (npc.sprite.x <= npc.minX) {
            npc.dir = 1;
            npc.pauseTimer = 1.4 + Math.random() * 1.6;
          } else if (npc.sprite.x >= npc.maxX) {
            npc.dir = -1;
            npc.pauseTimer = 1.4 + Math.random() * 1.6;
          }
        }
      } else if (this.player) {
        // Turn gently toward player when nearby
        const dist = Math.abs(this.player.x - npc.sprite.x);
        if (dist < 140) {
          npc.sprite.setFacing(this.player.x > npc.sprite.x ? 1 : -1);
        }
      }
      npc.sprite.update(dt, this.groundY);
    });
  }

  updatePrompts() {
    let best = null;
    let bestDist = Infinity;

    this.interactables.forEach((item) => {
      const ix = item.x();
      const d = Math.abs(this.player.x - ix);
      if (item.sprite) item.sprite.setPromptVisible(false);
      if (item.marker) item.marker.setVisible(false);
      if (d <= item.radius && d < bestDist) {
        bestDist = d;
        best = { kind: 'interact', ref: item };
      }
    });

    this.doors.forEach((door) => {
      const d = Math.abs(this.player.x - door.x);
      door.marker.setAlpha(d <= door.radius ? 1 : 0.42);
      if (d <= door.radius && d < bestDist) {
        bestDist = d;
        best = { kind: 'door', ref: door };
      }
    });

    this.activeTarget = best;
    if (best && best.kind === 'interact') {
      const item = best.ref;
      if (item.sprite) item.sprite.setPromptVisible(true, item.label);
      if (item.marker) {
        item.marker.setVisible(true);
        item.marker.y = item.baseY + Math.sin(this.time.now * 0.006) * 4;
      }
    }
  }

  updateAmbience(dt) {
    if (!this.animatedRefs) return;
    const t = this.time.now * 0.001;

    this.animatedRefs.clouds.forEach((c) => {
      c.obj.x += c.speed * dt;
      if (c.obj.x > c.wrapW) c.obj.x = -120;
    });

    this.animatedRefs.fans.forEach((f) => {
      f.obj.scaleX = Math.cos(t * 7.5 + f.phase);
    });

    this.animatedRefs.petals.forEach((p) => {
      p.obj.x += p.vx * dt + Math.sin(t * 2 + p.phase) * 14 * dt;
      p.obj.y += p.vy * dt;
      p.obj.rotation += dt * 1.4;
      if (p.obj.y > p.H) {
        p.obj.y = -12;
        p.obj.x = Math.random() * p.W;
      }
      if (p.obj.x < -20) p.obj.x = p.W + 10;
    });

    this.animatedRefs.steam.forEach((s) => {
      s.obj.y -= s.speed * dt;
      s.obj.x = s.baseX + Math.sin(t * 2.2 + s.phase) * 8;
      const progress = (s.baseY - s.obj.y) / 95;
      s.obj.setAlpha(Math.max(0, 0.35 * (1 - progress)));
      s.obj.setScale(1 + progress * 0.8);
      if (progress >= 1) {
        s.obj.y = s.baseY;
      }
    });

    this.animatedRefs.stars.forEach((st) => {
      st.obj.setAlpha(0.35 + Math.abs(Math.sin(t * 2.2 + st.phase)) * 0.65);
    });
  }

  spawnDustPuff(x, y) {
    for (let i = 0; i < 4; i++) {
      const dust = this.add.circle(x + (Math.random() - 0.5) * 26, y - 4, 5, 0xfef3c7, 0.55).setDepth(22);
      this.tweens.add({
        targets: dust,
        y: y - 16 - Math.random() * 14,
        x: dust.x + (Math.random() - 0.5) * 32,
        alpha: 0,
        scale: 1.5,
        duration: 320,
        onComplete: () => dust.destroy(),
      });
    }
  }
}
