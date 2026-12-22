// Articulated anime-inspired 2D character sprite built with Phaser Graphics

import Phaser from 'phaser';

function hexToInt(hex) {
  return Phaser.Display.Color.HexStringToColor(hex).color;
}

export class CharacterSprite {
  constructor(scene, x, y, characterData, options = {}) {
    this.scene = scene;
    this.data = characterData;
    this.app = characterData.appearance;
    this.scale = options.scale ?? 1.05;
    this.facing = options.facing ?? 1; // 1 = right, -1 = left
    this.isPlayer = Boolean(options.isPlayer);
    this.animTime = Math.random() * 10;
    this.blinkTimer = 1.5 + Math.random() * 3.5;
    this.isBlinking = false;
    this.state = 'idle'; // 'idle' | 'walk' | 'jump' | 'interact'
    this.interactTimer = 0;

    // Root container positioned at character's feet (ground contact point)
    this.root = scene.add.container(x, y);
    this.root.setDepth(options.depth ?? 20);

    // Ground shadow
    this.shadow = scene.add.ellipse(0, 2, 42 * this.scale, 11 * this.scale, 0x0a0d18, 0.34);
    this.root.add(this.shadow);

    // Flippable body rig
    this.rig = scene.add.container(0, 0);
    this.rig.setScale(this.facing * this.scale, this.scale);
    this.root.add(this.rig);

    this.buildRig();

    // Optional NPC name tag
    if (options.showName && characterData.name) {
      this.nameTag = scene.add
        .text(0, -118 * this.scale, characterData.name, {
          fontFamily: 'Outfit, Inter, sans-serif',
          fontSize: '12px',
          fontStyle: 'bold',
          color: '#ffffff',
          backgroundColor: 'rgba(15, 23, 42, 0.72)',
          padding: { x: 7, y: 2 },
        })
        .setOrigin(0.5, 1);
      this.root.add(this.nameTag);
    }

    // Floating [E] prompt bubble
    this.prompt = scene.add.container(0, -142 * this.scale).setVisible(false);
    const pBg = scene.add.graphics();
    pBg.fillStyle(0x111827, 0.92);
    pBg.lineStyle(2, hexToInt(characterData.accent || '#fbbf24'), 1);
    pBg.fillRoundedRect(-44, -14, 88, 26, 13);
    pBg.strokeRoundedRect(-44, -14, 88, 26, 13);
    const pTxt = scene.add
      .text(0, -1, '[E] Talk', {
        fontFamily: 'Outfit, Inter, sans-serif',
        fontSize: '11.5px',
        fontStyle: 'bold',
        color: '#fef3c7',
      })
      .setOrigin(0.5, 0.5);
    this.prompt.add([pBg, pTxt]);
    this.root.add(this.prompt);
  }

  buildRig() {
    const a = this.app;
    const outline = 0x1a1d2b;

    // Back hair (for long hair characters like Meera / Priya Ma'am)
    if (a.hairStyle === 'long') {
      const backHair = this.scene.add.graphics();
      backHair.fillStyle(hexToInt(a.hair), 1);
      backHair.lineStyle(1.6, outline, 0.85);
      backHair.fillRoundedRect(-17, -96, 34, 48, 12);
      backHair.strokeRoundedRect(-17, -96, 34, 48, 12);
      this.rig.add(backHair);
    }

    // Backpack (behind torso for students)
    if (a.backpack) {
      const pack = this.scene.add.graphics();
      pack.fillStyle(hexToInt(a.backpack), 1);
      pack.lineStyle(1.6, outline, 0.85);
      pack.fillRoundedRect(-21, -67, 14, 30, 5);
      pack.strokeRoundedRect(-21, -67, 14, 30, 5);
      // Pocket stripe
      pack.fillStyle(0xffffff, 0.2);
      pack.fillRoundedRect(-19, -49, 10, 8, 2);
      this.rig.add(pack);
    }

    // Left & Right Legs (pivoted at hip y = -32)
    this.leftLeg = this.makeLeg(a.pants, a.shoes, -6);
    this.rightLeg = this.makeLeg(a.pants, a.shoes, 6);
    this.rig.add([this.leftLeg, this.rightLeg]);

    // Back Arm (pivoted at shoulder)
    this.backArm = this.makeArm(a.jacket, a.skin, -11, -64);
    this.rig.add(this.backArm);

    // Torso container (breathes up/down slightly)
    this.torso = this.scene.add.container(0, 0);
    const body = this.scene.add.graphics();
    // Inner shirt
    body.fillStyle(hexToInt(a.shirt), 1);
    body.lineStyle(1.8, outline, 0.9);
    body.fillRoundedRect(-12, -68, 24, 38, 7);
    body.strokeRoundedRect(-12, -68, 24, 38, 7);

    // Open jacket / hoodie panels
    body.fillStyle(hexToInt(a.jacket), 1);
    body.fillRoundedRect(-13.5, -67, 10, 36, 4);
    body.fillRoundedRect(3.5, -67, 10, 36, 4);
    body.lineStyle(1.4, outline, 0.75);
    body.strokeRoundedRect(-13.5, -67, 10, 36, 4);
    body.strokeRoundedRect(3.5, -67, 10, 36, 4);

    // Apron for Raju Uncle
    if (a.apron) {
      body.fillStyle(0xfef3c7, 0.95);
      body.lineStyle(1.2, outline, 0.6);
      body.fillRoundedRect(-10, -56, 20, 29, 3);
      body.strokeRoundedRect(-10, -56, 20, 29, 3);
    }

    // Collar triangle
    body.fillStyle(0xffffff, 0.9);
    body.fillTriangle(-5, -68, 5, -68, 0, -61);
    this.torso.add(body);

    // Headphones around neck (Rohan)
    if (a.headphones) {
      const hp = this.scene.add.graphics();
      hp.lineStyle(3.2, 0x1e293b, 1);
      hp.strokeRoundedRect(-10, -72, 20, 9, 5);
      hp.fillStyle(0x10b981, 1);
      hp.fillCircle(-10, -67, 4.5);
      hp.fillCircle(10, -67, 4.5);
      this.torso.add(hp);
    }

    // Head container (attached to torso so breathing carries it)
    this.head = this.scene.add.container(0, -84);
    this.buildHead(this.head, a, outline);
    this.torso.add(this.head);

    this.rig.add(this.torso);

    // Front Arm (pivoted at shoulder)
    this.frontArm = this.makeArm(a.jacket, a.skin, 11, -64);
    this.rig.add(this.frontArm);
  }

  makeLeg(pantsHex, shoeHex, x) {
    const leg = this.scene.add.container(x, -32);
    const g = this.scene.add.graphics();
    // Leg
    g.fillStyle(hexToInt(pantsHex), 1);
    g.lineStyle(1.6, 0x1a1d2b, 0.85);
    g.fillRoundedRect(-5, 0, 10, 26, 4);
    g.strokeRoundedRect(-5, 0, 10, 26, 4);
    // Shoe
    g.fillStyle(hexToInt(shoeHex), 1);
    g.fillRoundedRect(-5, 24, 15, 8, 4);
    g.strokeRoundedRect(-5, 24, 15, 8, 4);
    // Shoe sole highlight
    g.fillStyle(0xffffff, 0.45);
    g.fillRect(-4, 29, 13, 2);
    leg.add(g);
    return leg;
  }

  makeArm(sleeveHex, skinHex, x, y) {
    const arm = this.scene.add.container(x, y);
    const g = this.scene.add.graphics();
    g.fillStyle(hexToInt(sleeveHex), 1);
    g.lineStyle(1.5, 0x1a1d2b, 0.85);
    g.fillRoundedRect(-4, 0, 8, 22, 4);
    g.strokeRoundedRect(-4, 0, 8, 22, 4);
    // Hand
    g.fillStyle(hexToInt(skinHex), 1);
    g.fillCircle(0, 24, 4.2);
    g.strokeCircle(0, 24, 4.2);
    arm.add(g);
    return arm;
  }

  buildHead(container, a, outline) {
    const g = this.scene.add.graphics();

    // Neck
    g.fillStyle(hexToInt(a.skinShadow), 1);
    g.fillRect(-4, 11, 8, 8);

    // Face shape (soft anime oval)
    g.fillStyle(hexToInt(a.skin), 1);
    g.lineStyle(1.8, outline, 0.9);
    g.fillRoundedRect(-15, -14, 30, 29, 13);
    g.strokeRoundedRect(-15, -14, 30, 29, 13);

    // Subtle ear
    g.fillStyle(hexToInt(a.skin), 1);
    g.fillCircle(-15, 1, 4);
    g.strokeCircle(-15, 1, 4);

    // Soft anime cheek blush
    g.fillStyle(0xf87171, 0.2);
    g.fillEllipse(8, 6, 7, 3.5);
    g.fillEllipse(-4, 6, 6, 3);

    // Small smile
    g.lineStyle(1.6, 0x5c3a2e, 0.85);
    g.beginPath();
    g.arc(3, 7, 4, 0.15, Math.PI - 0.15, false);
    g.strokePath();

    // Optional mustache (Prof. Rao / Raju Uncle)
    if (a.hasMustache) {
      g.fillStyle(hexToInt(a.hair), 1);
      g.fillRoundedRect(-2, 4.5, 11, 3.2, 2);
    }

    container.add(g);

    // Expressive eyes container (scales Y to blink)
    this.eyes = this.scene.add.container(3, 0);
    const eg = this.scene.add.graphics();
    // Eye whites
    eg.fillStyle(0xffffff, 1);
    eg.fillEllipse(-4.5, 0, 7, 8);
    eg.fillEllipse(6.5, 0, 7, 8);
    // Irises
    eg.fillStyle(hexToInt(a.eyeColor), 1);
    eg.fillEllipse(-3.8, 0.5, 4.6, 6.2);
    eg.fillEllipse(7.2, 0.5, 4.6, 6.2);
    // Anime sparkle highlights
    eg.fillStyle(0xffffff, 0.95);
    eg.fillCircle(-5, -1.5, 1.6);
    eg.fillCircle(6, -1.5, 1.6);
    // Upper lash lines
    eg.lineStyle(2.2, outline, 1);
    eg.beginPath();
    eg.moveTo(-8.5, -3.5);
    eg.lineTo(-0.5, -3.5);
    eg.moveTo(2.5, -3.5);
    eg.lineTo(10.5, -3.5);
    eg.strokePath();
    this.eyes.add(eg);
    container.add(this.eyes);

    // Optional glasses
    if (a.hasGlasses) {
      const gl = this.scene.add.graphics();
      gl.lineStyle(1.8, 0x1e293b, 0.95);
      gl.strokeRoundedRect(-6.5, -4.5, 10, 9, 2);
      gl.strokeRoundedRect(5.5, -4.5, 10, 9, 2);
      gl.lineBetween(3.5, 0, 5.5, 0);
      gl.lineBetween(-14, -1, -6.5, -1);
      container.add(gl);
    }

    // Hair cap + stylized bangs
    const h = this.scene.add.graphics();
    h.fillStyle(hexToInt(a.hair), 1);
    h.lineStyle(1.6, outline, 0.9);

    if (a.hairStyle === 'spiky') {
      h.fillRoundedRect(-17, -19, 34, 15, 7);
      h.fillTriangle(-14, -15, -6, -27, 2, -15);
      h.fillTriangle(-3, -16, 6, -28, 13, -15);
      h.fillTriangle(8, -14, 18, -21, 16, -9);
      h.fillTriangle(-15, -8, -18, 4, -9, -5);
      h.fillTriangle(-2, -10, 3, -1, 8, -10);
    } else if (a.hairStyle === 'long') {
      h.fillRoundedRect(-17, -19, 34, 16, 9);
      h.fillRoundedRect(-18, -11, 8, 22, 4);
      h.fillTriangle(-8, -10, -2, -1, 4, -10);
      h.fillTriangle(3, -10, 10, -2, 15, -10);
    } else if (a.hairStyle === 'fluffy') {
      h.fillRoundedRect(-18, -20, 36, 17, 10);
      h.fillCircle(-11, -15, 7);
      h.fillCircle(0, -18, 8);
      h.fillCircle(10, -14, 7);
      h.fillTriangle(-6, -9, 1, 0, 7, -9);
      h.fillTriangle(5, -9, 12, -2, 16, -9);
    } else if (a.hairStyle === 'neat') {
      h.fillRoundedRect(-16, -18, 32, 14, 8);
      h.fillTriangle(-8, -11, 6, -10, 14, -4);
      h.fillRoundedRect(-16, -10, 5, 11, 2);
    } else {
      // Messy protagonist hair
      h.fillRoundedRect(-17, -19, 34, 15, 8);
      h.fillTriangle(-12, -15, -4, -24, 5, -15);
      h.fillTriangle(2, -15, 11, -22, 15, -12);
      h.fillTriangle(-9, -10, -2, -1, 4, -10);
      h.fillTriangle(2, -10, 9, -2, 14, -10);
      h.fillRoundedRect(-17, -9, 6, 11, 3);
    }

    // Specular anime hair highlight
    h.fillStyle(hexToInt(a.hairHighlight), 0.72);
    h.fillEllipse(-4, -12, 9, 3);
    h.fillEllipse(8, -11, 6, 2.2);
    container.add(h);
  }

  setFacing(dir) {
    if (dir === 0) return;
    this.facing = dir > 0 ? 1 : -1;
    this.rig.setScale(this.facing * this.scale, this.scale);
  }

  setState(newState) {
    this.state = newState;
    if (newState === 'interact') {
      this.interactTimer = 0.55;
    }
  }

  setPromptVisible(visible, text = '[E] Talk') {
    this.prompt.setVisible(visible);
    if (visible && this.prompt.list[1]) {
      this.prompt.list[1].setText(text);
    }
  }

  get x() {
    return this.root.x;
  }

  set x(val) {
    this.root.x = val;
  }

  get y() {
    return this.root.y;
  }

  set y(val) {
    this.root.y = val;
  }

  update(dt, groundY = null) {
    this.animTime += dt;

    // Natural eye blink
    this.blinkTimer -= dt;
    if (this.blinkTimer <= 0) {
      if (!this.isBlinking) {
        this.isBlinking = true;
        this.blinkTimer = 0.12;
        if (this.eyes) this.eyes.setScale(1, 0.12);
      } else {
        this.isBlinking = false;
        this.blinkTimer = 2.6 + Math.random() * 3.8;
        if (this.eyes) this.eyes.setScale(1, 1);
      }
    }

    // Prompt float bob
    if (this.prompt.visible) {
      this.prompt.y = -142 * this.scale + Math.sin(this.animTime * 5) * 3.5;
    }

    // Shadow shrinks gently when jumping higher
    if (groundY !== null) {
      const h = Math.max(0, groundY - this.root.y);
      const s = Math.max(0.45, 1 - h / 220);
      this.shadow.setScale(s, s);
      this.shadow.y = h + 2;
    }

    if (this.interactTimer > 0) {
      this.interactTimer -= dt;
      this.frontArm.rotation = -1.15 + Math.sin(this.animTime * 18) * 0.28;
      this.backArm.rotation = 0.12;
      this.torso.y = Math.sin(this.animTime * 8) * 2;
      return;
    }

    if (this.state === 'walk') {
      const cycle = this.animTime * 10.5;
      const swing = Math.sin(cycle) * 0.52;
      this.leftLeg.rotation = swing;
      this.rightLeg.rotation = -swing;
      this.frontArm.rotation = swing * 0.72;
      this.backArm.rotation = -swing * 0.72;
      this.torso.y = Math.abs(Math.cos(cycle)) * -4.2;
      this.head.rotation = Math.sin(cycle * 0.5) * 0.03;
    } else if (this.state === 'jump') {
      this.leftLeg.rotation = -0.35;
      this.rightLeg.rotation = 0.38;
      this.frontArm.rotation = -0.65;
      this.backArm.rotation = 0.55;
      this.torso.y = -2;
      this.head.rotation = -0.05;
    } else {
      // Soft idle breathing
      const b = Math.sin(this.animTime * 2.4);
      this.leftLeg.rotation = Phaser.Math.Linear(this.leftLeg.rotation, 0, 0.2);
      this.rightLeg.rotation = Phaser.Math.Linear(this.rightLeg.rotation, 0, 0.2);
      this.frontArm.rotation = Phaser.Math.Linear(this.frontArm.rotation, b * 0.04, 0.2);
      this.backArm.rotation = Phaser.Math.Linear(this.backArm.rotation, -b * 0.04, 0.2);
      this.torso.y = b * 1.8;
      this.head.rotation = b * 0.015;
    }
  }

  destroy() {
    this.root.destroy();
  }
}
