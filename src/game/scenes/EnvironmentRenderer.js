// Rich anime-inspired procedural environments for all 5 campus locations

export function renderEnvironment(scene, location, worldW, worldH, groundY, timeOfDay = 'Morning') {
  const animatedRefs = { fans: [], clouds: [], petals: [], steam: [], stars: [] };
  const g = scene.add.graphics().setDepth(0);

  if (location === 'entrance') {
    drawEntrance(scene, g, worldW, worldH, groundY, timeOfDay, animatedRefs);
  } else if (location === 'classroom') {
    drawClassroom(scene, g, worldW, worldH, groundY, animatedRefs);
  } else if (location === 'canteen') {
    drawCanteen(scene, g, worldW, worldH, groundY, animatedRefs);
  } else if (location === 'lab') {
    drawLab(scene, g, worldW, worldH, groundY, animatedRefs);
  } else if (location === 'hostel') {
    drawHostel(scene, g, worldW, worldH, groundY, animatedRefs);
  }

  return animatedRefs;
}

function fillVerticalGradient(g, x, y, w, h, topColor, bottomColor) {
  g.fillGradientStyle(topColor, topColor, bottomColor, bottomColor, 1);
  g.fillRect(x, y, w, h);
}

// ---------------------------------------------------------------------------
// 1. COLLEGE ENTRANCE (Warm anime morning / golden sky, main block, trees)
// ---------------------------------------------------------------------------
function drawEntrance(scene, g, W, H, groundY, timeOfDay, refs) {
  const isEvening = timeOfDay === 'Evening' || timeOfDay === 'Night';
  const skyTop = isEvening ? 0x2d3561 : 0x56a3f0;
  const skyBot = isEvening ? 0xf29f6d : 0xffe4b8;
  fillVerticalGradient(g, 0, 0, W, groundY, skyTop, skyBot);

  // Soft sun glow
  const sunX = W * 0.78;
  const sunY = isEvening ? groundY - 190 : 120;
  g.fillStyle(isEvening ? 0xffa06b : 0xfff7d6, 0.25);
  g.fillCircle(sunX, sunY, 130);
  g.fillStyle(isEvening ? 0xffbe7d : 0xfffbeb, 0.55);
  g.fillCircle(sunX, sunY, 68);
  g.fillStyle(0xffffff, 0.92);
  g.fillCircle(sunX, sunY, 38);

  // Drifting fluffy clouds
  const cloudData = [
    { x: 180, y: 95, s: 1.0 },
    { x: 560, y: 140, s: 0.85 },
    { x: 1020, y: 88, s: 1.15 },
    { x: 1450, y: 130, s: 0.9 },
  ];
  cloudData.forEach((c) => {
    const cg = scene.add.container(c.x, c.y).setDepth(1);
    const cgfx = scene.add.graphics();
    cgfx.fillStyle(isEvening ? 0xffd2b8 : 0xffffff, 0.86);
    cgfx.fillEllipse(0, 0, 120 * c.s, 34 * c.s);
    cgfx.fillCircle(-32 * c.s, -10 * c.s, 26 * c.s);
    cgfx.fillCircle(6 * c.s, -18 * c.s, 32 * c.s);
    cgfx.fillCircle(36 * c.s, -6 * c.s, 22 * c.s);
    cg.add(cgfx);
    refs.clouds.push({ obj: cg, speed: 9 + Math.random() * 6, wrapW: W + 200 });
  });

  // Distant hills / trees silhouette
  g.fillStyle(isEvening ? 0x3b4d5e : 0x7cb092, 0.55);
  for (let x = 0; x < W; x += 180) {
    g.fillEllipse(x + 90, groundY - 40, 290, 120);
  }

  // Grand Engineering College Main Building
  const bX = 690;
  const bW = 780;
  const bH = 315;
  const bY = groundY - bH;
  // Shadow side
  g.fillStyle(0xd9cbb8, 1);
  g.fillRect(bX, bY, bW, bH);
  // Warm terracotta roof trim
  g.fillStyle(0xa84b36, 1);
  g.fillRect(bX - 18, bY - 18, bW + 36, 22);
  g.fillStyle(0x7c3425, 1);
  g.fillRect(bX - 12, bY + 4, bW + 24, 6);

  // Cream front facade
  g.fillStyle(0xf6efe4, 1);
  g.fillRect(bX + 20, bY + 12, bW - 40, bH - 12);

  // Arched windows (2 floors)
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 8; col++) {
      const wx = bX + 58 + col * 88;
      const wy = bY + 92 + row * 95;
      g.fillStyle(isEvening ? 0xfbbf24 : 0x6ea8d4, isEvening ? 0.65 : 0.72);
      g.fillRoundedRect(wx, wy, 48, 62, { tl: 22, tr: 22, bl: 4, br: 4 });
      g.lineStyle(3, 0xcabca6, 1);
      g.strokeRoundedRect(wx, wy, 48, 62, { tl: 22, tr: 22, bl: 4, br: 4 });
      // Window reflection streak
      g.fillStyle(0xffffff, 0.35);
      g.fillRect(wx + 8, wy + 12, 8, 42);
    }
  }

  // Grand College Name Board
  g.fillStyle(0x1e2b45, 1);
  g.lineStyle(4, 0xd4a359, 1);
  g.fillRoundedRect(bX + 120, bY + 26, bW - 240, 48, 8);
  g.strokeRoundedRect(bX + 120, bY + 26, bW - 240, 48, 8);
  scene.add
    .text(bX + bW / 2, bY + 50, 'STARK INDUSTRIES AND TECHNOLOGY', {
      fontFamily: 'Outfit, sans-serif',
      fontSize: '20px',
      fontStyle: 'bold',
      color: '#fde68a',
      letterSpacing: 1.5,
    })
    .setOrigin(0.5)
    .setDepth(2);

  // Grand entrance archway / door
  g.fillStyle(0x2d3748, 1);
  g.fillRoundedRect(bX + 335, groundY - 120, 110, 120, { tl: 52, tr: 52, bl: 0, br: 0 });
  g.fillStyle(0xfbbf24, 0.22);
  g.fillRoundedRect(bX + 350, groundY - 104, 80, 104, { tl: 40, tr: 40, bl: 0, br: 0 });

  // Boundary low wall & iron gate on the left
  g.fillStyle(0xe8dfd1, 1);
  g.fillRect(0, groundY - 76, 690, 76);
  g.fillStyle(0xa84b36, 1);
  g.fillRect(0, groundY - 82, 690, 9);

  // Wrought iron fence bars
  g.fillStyle(0x202837, 1);
  for (let x = 20; x < 680; x += 26) {
    if (x > 170 && x < 340) continue; // open gate gap
    g.fillRect(x, groundY - 175, 4, 96);
    g.fillTriangle(x - 2, groundY - 175, x + 6, groundY - 175, x + 2, groundY - 186);
  }
  // Gate pillars
  [148, 340].forEach((px) => {
    g.fillStyle(0xefe6d8, 1);
    g.lineStyle(2, 0xb8aa96, 1);
    g.fillRect(px, groundY - 210, 32, 210);
    g.strokeRect(px, groundY - 210, 32, 210);
    g.fillStyle(0xa84b36, 1);
    g.fillRect(px - 6, groundY - 220, 44, 14);
    // Warm gate lamp
    g.fillStyle(0xfde68a, 0.9);
    g.fillCircle(px + 16, groundY - 230, 10);
  });

  // Flowering Gulmohar / Blossom Trees
  drawTree(g, 90, groundY, 1.15, isEvening ? 0xe05d4f : 0xf47260);
  drawTree(g, 485, groundY, 1.0, isEvening ? 0x3f8f5f : 0x52a86f);
  drawTree(g, 1590, groundY, 1.2, isEvening ? 0xe05d4f : 0xfb8668);

  // Wooden Glass Notice Board (interactive!)
  const nbX = 590;
  g.fillStyle(0x5c3a21, 1);
  g.fillRect(nbX - 42, groundY - 132, 8, 132);
  g.fillRect(nbX + 34, groundY - 132, 8, 132);
  g.fillStyle(0x7c4f2d, 1);
  g.fillRoundedRect(nbX - 50, groundY - 150, 100, 82, 6);
  g.fillStyle(0xfffbeb, 1);
  g.fillRect(nbX - 42, groundY - 142, 84, 66);
  // Pinned flyers
  g.fillStyle(0xfca5a5, 1);
  g.fillRect(nbX - 36, groundY - 135, 28, 30);
  g.fillStyle(0x93c5fd, 1);
  g.fillRect(nbX - 2, groundY - 135, 36, 22);
  g.fillStyle(0xfde68a, 1);
  g.fillRect(nbX - 2, groundY - 106, 36, 24);
  g.fillStyle(0xd97706, 1);
  g.fillRect(nbX - 36, groundY - 98, 28, 16);

  // Ground: courtyard pavement + warm curb
  g.fillStyle(0xd4cbbd, 1);
  g.fillRect(0, groundY, W, H - groundY);
  g.fillStyle(0xb9ad9c, 1);
  g.fillRect(0, groundY, W, 10);
  for (let x = 0; x < W; x += 64) {
    g.lineStyle(1.5, 0xa89b8a, 0.45);
    g.lineBetween(x, groundY + 10, x - 18, H);
  }

  // Falling blossom petals
  for (let i = 0; i < 20; i++) {
    const p = scene.add
      .ellipse(Math.random() * W, Math.random() * groundY, 7, 4, 0xfda4af, 0.78)
      .setDepth(15);
    refs.petals.push({
      obj: p,
      vx: -18 - Math.random() * 20,
      vy: 20 + Math.random() * 24,
      phase: Math.random() * 6,
      W,
      H: groundY,
    });
  }
}

function drawTree(g, x, groundY, scale, leafColor) {
  // Trunk
  g.fillStyle(0x5c4033, 1);
  g.fillRect(x - 14 * scale, groundY - 180 * scale, 28 * scale, 180 * scale);
  g.fillStyle(0x473026, 1);
  g.fillRect(x + 2 * scale, groundY - 180 * scale, 12 * scale, 180 * scale);
  // Canopy puffs
  g.fillStyle(leafColor, 0.92);
  g.fillCircle(x, groundY - 235 * scale, 72 * scale);
  g.fillCircle(x - 58 * scale, groundY - 195 * scale, 52 * scale);
  g.fillCircle(x + 56 * scale, groundY - 200 * scale, 56 * scale);
  g.fillCircle(x - 28 * scale, groundY - 270 * scale, 48 * scale);
  // Highlight edge
  g.fillStyle(0xffffff, 0.16);
  g.fillCircle(x - 26 * scale, groundY - 268 * scale, 28 * scale);
}

// ---------------------------------------------------------------------------
// 2. CLASSROOM (Sunbeams through windows, chalkboard, spinning fans, desks)
// ---------------------------------------------------------------------------
function drawClassroom(scene, g, W, H, groundY, refs) {
  // Warm cream wall
  fillVerticalGradient(g, 0, 0, W, groundY, 0xefe5d4, 0xe2d3ba);
  // Wainscoting lower wall
  g.fillStyle(0xc5b296, 1);
  g.fillRect(0, groundY - 115, W, 115);
  g.fillStyle(0x8b6f4e, 1);
  g.fillRect(0, groundY - 118, W, 7);

  // Tall sunlit windows on left & right
  [110, 1020, 1240].forEach((wx) => {
    g.fillStyle(0xbde0fe, 1);
    g.fillRect(wx, 110, 150, 210);
    g.fillStyle(0x86efac, 0.35);
    g.fillRect(wx, 250, 150, 70);
    g.lineStyle(6, 0x6b4f35, 1);
    g.strokeRect(wx, 110, 150, 210);
    g.lineBetween(wx + 75, 110, wx + 75, 320);
    g.lineBetween(wx, 215, wx + 150, 215);

    // Diagonal sunbeam
    g.fillStyle(0xfffbeb, 0.14);
    g.fillTriangle(wx, 110, wx + 150, 110, wx + 320, groundY);
    g.fillTriangle(wx, 110, wx + 140, groundY, wx + 320, groundY);
  });

  // Big Green Chalkboard
  const cbX = 390;
  const cbY = 128;
  g.fillStyle(0x6b4423, 1);
  g.fillRoundedRect(cbX - 10, cbY - 10, 520, 200, 6);
  g.fillStyle(0x214c3b, 1);
  g.fillRect(cbX, cbY, 500, 180);
  // Chalk tray
  g.fillStyle(0x8d5e37, 1);
  g.fillRect(cbX - 14, cbY + 180, 528, 12);

  scene.add
    .text(cbX + 26, cbY + 24, 'CS101 — DATA STRUCTURES & C', {
      fontFamily: 'Fredoka, Inter, sans-serif',
      fontSize: '20px',
      color: '#f1f5f9',
    })
    .setDepth(2);
  scene.add
    .text(
      cbX + 26,
      cbY + 62,
      '• Attendance < 75%  =  DETAINED!\n• Assignment 1: Loops & Arrays (Due Soon)\n• Internal Exam 1: 40 Marks\n\n  printf("Welcome to BTech\\n");',
      {
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: '14px',
        color: '#e2f1e8',
        lineSpacing: 8,
      }
    )
    .setDepth(2);

  // Wall clock above board
  const cx = 650;
  const cy = 68;
  g.fillStyle(0xffffff, 1);
  g.lineStyle(4, 0x334155, 1);
  g.fillCircle(cx, cy, 28);
  g.strokeCircle(cx, cy, 28);
  g.lineStyle(3, 0x1e293b, 1);
  g.lineBetween(cx, cy, cx, cy - 16);
  g.lineBetween(cx, cy, cx + 11, cy + 5);

  // Spinning ceiling fans
  [360, 880].forEach((fx) => {
    const f = scene.add.container(fx, 44).setDepth(3);
    const fg = scene.add.graphics();
    fg.fillStyle(0x475569, 1);
    fg.fillRect(-3, -44, 6, 44);
    fg.fillStyle(0xe2e8f0, 1);
    fg.fillEllipse(-42, 0, 74, 10);
    fg.fillEllipse(42, 0, 74, 10);
    fg.fillStyle(0x334155, 1);
    fg.fillCircle(0, 0, 10);
    f.add(fg);
    refs.fans.push({ obj: f, phase: Math.random() * 6 });
  });

  // Wooden Teacher Podium
  g.fillStyle(0x7c4f2d, 1);
  g.fillRect(365, groundY - 96, 86, 96);
  g.fillStyle(0x9a643b, 1);
  g.fillRect(356, groundY - 104, 104, 14);

  // Rows of Student Wooden Benches (foreground/background accents)
  [660, 870, 1080].forEach((bx) => {
    g.fillStyle(0x8d5f3c, 1);
    g.fillRect(bx, groundY - 56, 132, 12);
    g.fillStyle(0x5c3c24, 1);
    g.fillRect(bx + 10, groundY - 44, 8, 44);
    g.fillRect(bx + 114, groundY - 44, 8, 44);
    // Open notebook on desk
    g.fillStyle(0xf8fafc, 1);
    g.fillRect(bx + 36, groundY - 62, 34, 6);
  });

  // Classroom tiled floor
  g.fillStyle(0xcabca6, 1);
  g.fillRect(0, groundY, W, H - groundY);
  g.fillStyle(0xb0a089, 1);
  g.fillRect(0, groundY, W, 10);
}

// ---------------------------------------------------------------------------
// 3. COLLEGE CANTEEN (Warm terracotta awning, menu board, chai steam!)
// ---------------------------------------------------------------------------
function drawCanteen(scene, g, W, H, groundY, refs) {
  // Warm golden afternoon wall
  fillVerticalGradient(g, 0, 0, W, groundY, 0xfde8c8, 0xf5cfa0);
  g.fillStyle(0xd99b66, 0.45);
  g.fillRect(0, groundY - 130, W, 130);

  // Open window to greenery
  g.fillStyle(0xbae6fd, 1);
  g.fillRect(880, 120, 420, 200);
  g.fillStyle(0x4ade80, 0.45);
  g.fillCircle(980, 290, 90);
  g.fillCircle(1180, 295, 110);
  g.lineStyle(8, 0x7c4a2d, 1);
  g.strokeRect(880, 120, 420, 200);

  // Hanging warm pendant lights
  for (let lx = 180; lx < W - 120; lx += 240) {
    g.lineStyle(2, 0x451a03, 0.8);
    g.lineBetween(lx, 0, lx, 110);
    g.fillStyle(0xfbbf24, 0.22);
    g.fillCircle(lx, 125, 58);
    g.fillStyle(0x78350f, 1);
    g.fillTriangle(lx - 22, 122, lx + 22, 122, lx, 100);
    g.fillStyle(0xfef3c7, 1);
    g.fillCircle(lx, 124, 7);
  }

  // Painted Menu Board
  g.fillStyle(0x27272a, 1);
  g.lineStyle(6, 0x92400e, 1);
  g.fillRoundedRect(160, 112, 260, 195, 8);
  g.strokeRoundedRect(160, 112, 260, 195, 8);
  scene.add
    .text(290, 136, '☕ CANTEEN MENU', {
      fontFamily: 'Fredoka, sans-serif',
      fontSize: '18px',
      fontStyle: 'bold',
      color: '#fde68a',
    })
    .setOrigin(0.5)
    .setDepth(2);
  scene.add
    .text(
      188,
      166,
      'Masala Chai ........ ₹10\nHot Samosa ......... ₹15\nCheese Maggi ....... ₹30\nCold Coffee ........ ₹40\nMasala Dosa ........ ₹45',
      {
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: '13px',
        color: '#f8fafc',
        lineSpacing: 11,
      }
    )
    .setDepth(2);

  // Striped Awning over Raju Uncle's counter
  for (let i = 0; i < 10; i++) {
    g.fillStyle(i % 2 === 0 ? 0xd9483b : 0xfff7ed, 1);
    g.fillRect(100 + i * 44, 330, 44, 32);
  }
  // Serving Counter
  g.fillStyle(0x9a3412, 1);
  g.fillRect(110, groundY - 94, 420, 94);
  g.fillStyle(0xe2e8f0, 1);
  g.fillRect(102, groundY - 102, 436, 12);

  // Rising Chai Steam particles
  for (let i = 0; i < 7; i++) {
    const s = scene.add
      .circle(260 + Math.random() * 60, groundY - 115 - Math.random() * 70, 6 + Math.random() * 5, 0xffffff, 0.32)
      .setDepth(16);
    refs.steam.push({ obj: s, baseX: s.x, baseY: groundY - 112, speed: 24 + Math.random() * 14, phase: Math.random() * 6 });
  }

  // Dining tables
  [740, 1020, 1280].forEach((tx) => {
    g.fillStyle(0x854d0e, 1);
    g.fillRect(tx, groundY - 58, 126, 12);
    g.fillStyle(0x451a03, 1);
    g.fillRect(tx + 58, groundY - 46, 10, 46);
    // Stools
    g.fillStyle(0xb45309, 1);
    g.fillRect(tx - 24, groundY - 34, 24, 34);
    g.fillRect(tx + 126, groundY - 34, 24, 34);
    // Chai cups
    g.fillStyle(0xffffff, 1);
    g.fillRect(tx + 44, groundY - 70, 10, 12);
    g.fillRect(tx + 72, groundY - 70, 10, 12);
  });

  // Floor (terracotta checkerboard accent)
  g.fillStyle(0xc8a98a, 1);
  g.fillRect(0, groundY, W, H - groundY);
  g.fillStyle(0xa8825e, 1);
  g.fillRect(0, groundY, W, 10);
}

// ---------------------------------------------------------------------------
// 4. COMPUTER LAB / LIBRARY (Mint-teal modern glow, bookshelves, code screens)
// ---------------------------------------------------------------------------
function drawLab(scene, g, W, H, groundY) {
  fillVerticalGradient(g, 0, 0, W, groundY, 0xd8eef0, 0xbfe0e3);
  g.fillStyle(0x8fb8bd, 0.5);
  g.fillRect(0, groundY - 110, W, 110);

  // Tall Library Bookshelves on left
  const bookColors = [0xef4444, 0x3b82f6, 0x10b981, 0xf59e0b, 0x8b5cf6, 0xec4899, 0x0ea5e9];
  [90, 260].forEach((sx) => {
    g.fillStyle(0x5c3d2e, 1);
    g.fillRect(sx, groundY - 290, 140, 290);
    g.fillStyle(0x3e271c, 1);
    for (let row = 0; row < 4; row++) {
      const ry = groundY - 270 + row * 66;
      g.fillRect(sx + 10, ry, 120, 54);
      // Colored book spines
      let bx = sx + 14;
      while (bx < sx + 116) {
        const bw = 10 + ((bx * 7) % 8);
        const bh = 36 + ((bx * 3) % 14);
        g.fillStyle(bookColors[(bx + row) % bookColors.length], 1);
        g.fillRect(bx, ry + 54 - bh, bw, bh);
        bx += bw + 3;
      }
    }
  });

  // Whiteboard
  g.fillStyle(0xffffff, 1);
  g.lineStyle(5, 0x475569, 1);
  g.fillRoundedRect(510, 120, 380, 175, 6);
  g.strokeRoundedRect(510, 120, 380, 175, 6);
  scene.add
    .text(535, 145, 'ASSIGNMENT 1 CHECKLIST\n\n[ ] Fix attendance < 75%\n[ ] Fix array loop index\n[ ] Parentheses in average()\n[ ] Ctrl + S before running!', {
      fontFamily: 'JetBrains Mono, monospace',
      fontSize: '14px',
      color: '#0f172a',
      lineSpacing: 8,
    })
    .setDepth(2);

  // Computer Workstations with glowing code screens
  [540, 740, 940, 1140].forEach((cx) => {
    // Desk
    g.fillStyle(0xe2e8f0, 1);
    g.fillRect(cx - 50, groundY - 62, 100, 10);
    g.fillStyle(0x64748b, 1);
    g.fillRect(cx - 42, groundY - 52, 8, 52);
    g.fillRect(cx + 34, groundY - 52, 8, 52);
    // Monitor
    g.fillStyle(0x0f172a, 1);
    g.fillRoundedRect(cx - 34, groundY - 118, 68, 46, 4);
    g.fillStyle(0x064e3b, 1);
    g.fillRect(cx - 29, groundY - 113, 58, 36);
    // Tiny code lines
    g.fillStyle(0x34d399, 0.9);
    g.fillRect(cx - 24, groundY - 106, 26, 3);
    g.fillStyle(0x38bdf8, 0.9);
    g.fillRect(cx - 20, groundY - 99, 36, 3);
    g.fillStyle(0xfbbf24, 0.9);
    g.fillRect(cx - 24, groundY - 92, 20, 3);
    g.fillStyle(0x34d399, 0.9);
    g.fillRect(cx - 20, groundY - 85, 30, 3);
    // Stand
    g.fillStyle(0x334155, 1);
    g.fillRect(cx - 5, groundY - 72, 10, 10);
  });

  // Cool smooth lab floor
  g.fillStyle(0x9cb9bf, 1);
  g.fillRect(0, groundY, W, H - groundY);
  g.fillStyle(0x7c9ba1, 1);
  g.fillRect(0, groundY, W, 10);
}

// ---------------------------------------------------------------------------
// 5. HOSTEL ROOM (Cozy sunset-night window, glowing lamp, laptop, bed, books)
// ---------------------------------------------------------------------------
function drawHostel(scene, g, W, H, groundY, refs) {
  // Warm cozy dusk-indigo interior wall
  fillVerticalGradient(g, 0, 0, W, groundY, 0x2f3659, 0x4b4a70);
  g.fillStyle(0x312e47, 1);
  g.fillRect(0, groundY - 110, W, 110);

  // Big Window showing sunset-to-night skyline + twinkling stars
  const wx = 520;
  const wy = 96;
  const ww = 360;
  const wh = 200;
  fillVerticalGradient(g, wx, wy, ww, wh, 0x191d3a, 0x6b456d);
  // Warm sunset horizon strip
  g.fillStyle(0xf59e6d, 0.45);
  g.fillRect(wx, wy + wh - 46, ww, 46);
  // Twinkling stars
  for (let i = 0; i < 16; i++) {
    const star = scene.add
      .circle(wx + 18 + Math.random() * (ww - 36), wy + 18 + Math.random() * 95, 1.5 + Math.random() * 1.5, 0xfef9c3, 0.85)
      .setDepth(2);
    refs.stars.push({ obj: star, phase: Math.random() * 6 });
  }
  // Crescent moon
  g.fillStyle(0xfef3c7, 0.95);
  g.fillCircle(wx + 290, wy + 48, 18);
  g.fillStyle(0x28294c, 1);
  g.fillCircle(wx + 298, wy + 44, 15);
  // Distant buildings
  [0, 50, 95, 150, 210, 260, 315].forEach((bx, idx) => {
    const bh = 40 + ((idx * 29) % 55);
    g.fillStyle(0x16192c, 1);
    g.fillRect(wx + bx, wy + wh - bh, 42, bh);
  });
  g.lineStyle(7, 0x5c4033, 1);
  g.strokeRect(wx, wy, ww, wh);
  g.lineBetween(wx + ww / 2, wy, wx + ww / 2, wy + wh);

  // Wall Poster
  g.fillStyle(0x0f172a, 1);
  g.lineStyle(3, 0xfbbf24, 0.8);
  g.fillRoundedRect(240, 128, 165, 130, 6);
  g.strokeRoundedRect(240, 128, 165, 130, 6);
  scene.add
    .text(322, 193, 'EAT.\nCODE.\nDEBUG.\nSLEEP?', {
      fontFamily: 'Outfit, sans-serif',
      fontSize: '20px',
      fontStyle: 'bold',
      color: '#fde68a',
      align: 'center',
      lineSpacing: 4,
    })
    .setOrigin(0.5)
    .setDepth(2);

  // Rotating Ceiling Fan
  const fan = scene.add.container(700, 42).setDepth(3);
  const fg = scene.add.graphics();
  fg.fillStyle(0x1e293b, 1);
  fg.fillRect(-3, -42, 6, 42);
  fg.fillStyle(0x94a3b8, 1);
  fg.fillEllipse(-44, 0, 76, 10);
  fg.fillEllipse(44, 0, 76, 10);
  fg.fillCircle(0, 0, 9);
  fan.add(fg);
  refs.fans.push({ obj: fan, phase: 0 });

  // Hostel Bed (Left side)
  const bedX = 110;
  g.fillStyle(0x5c3c24, 1);
  g.fillRect(bedX, groundY - 82, 16, 82);
  g.fillRect(bedX + 240, groundY - 58, 14, 58);
  g.fillRect(bedX, groundY - 40, 250, 14);
  // Mattress + cozy blanket
  g.fillStyle(0xf8fafc, 1);
  g.fillRoundedRect(bedX + 12, groundY - 62, 232, 24, 6);
  g.fillStyle(0x3b82f6, 1);
  g.fillRoundedRect(bedX + 76, groundY - 64, 168, 28, 6);
  // Pillow
  g.fillStyle(0xe2e8f0, 1);
  g.fillRoundedRect(bedX + 20, groundY - 76, 52, 18, 7);

  // Study Table with Glowing Laptop & Warm Desk Lamp (Center-Right)
  const deskX = 630;
  g.fillStyle(0x7c4f2d, 1);
  g.fillRect(deskX, groundY - 76, 220, 14);
  g.fillStyle(0x52341c, 1);
  g.fillRect(deskX + 12, groundY - 62, 10, 62);
  g.fillRect(deskX + 198, groundY - 62, 10, 62);

  // Warm Desk Lamp Light Cone
  g.fillStyle(0xfde68a, 0.16);
  g.fillTriangle(deskX + 178, groundY - 135, deskX + 86, groundY - 76, deskX + 250, groundY - 76);
  // Lamp base & shade
  g.fillStyle(0x1e293b, 1);
  g.fillRect(deskX + 168, groundY - 82, 24, 6);
  g.lineStyle(4, 0x334155, 1);
  g.lineBetween(deskX + 180, groundY - 82, deskX + 176, groundY - 132);
  g.fillStyle(0xf59e0b, 1);
  g.fillTriangle(deskX + 158, groundY - 125, deskX + 198, groundY - 125, deskX + 176, groundY - 146);

  // Glowing Laptop
  g.fillStyle(0x0f172a, 1);
  g.fillRect(deskX + 40, groundY - 82, 68, 6);
  g.fillRoundedRect(deskX + 48, groundY - 122, 56, 40, 4);
  g.fillStyle(0x38bdf8, 0.72);
  g.fillRect(deskX + 52, groundY - 118, 48, 32);

  // Stack of Engineering Textbooks on Right
  const bookX = 950;
  g.fillStyle(0x6b4423, 1);
  g.fillRect(bookX - 18, groundY - 70, 120, 70);
  g.fillStyle(0xef4444, 1);
  g.fillRect(bookX, groundY - 84, 78, 14);
  g.fillStyle(0x3b82f6, 1);
  g.fillRect(bookX + 4, groundY - 98, 70, 14);
  g.fillStyle(0x10b981, 1);
  g.fillRect(bookX + 8, groundY - 110, 62, 12);

  // Phone charging spot
  g.fillStyle(0x111827, 1);
  g.fillRoundedRect(deskX + 124, groundY - 84, 24, 9, 2);
  g.fillStyle(0x22d3ee, 0.9);
  g.fillRect(deskX + 128, groundY - 82, 16, 4);

  // Small side stool with Birthday Cake (Ashish's surprise!)
  const cakeX = 530;
  g.fillStyle(0x7c4f2d, 1);
  g.fillRect(cakeX - 28, groundY - 46, 56, 46);
  g.fillStyle(0x9a643b, 1);
  g.fillRect(cakeX - 34, groundY - 52, 68, 8);
  // Chocolate cake + pink frosting
  g.fillStyle(0x5c3422, 1);
  g.fillRoundedRect(cakeX - 22, groundY - 72, 44, 20, 4);
  g.fillStyle(0xf9a8d4, 1);
  g.fillRoundedRect(cakeX - 23, groundY - 74, 46, 7, 3);
  // Tiny candle flames
  [-10, 0, 10].forEach((ox) => {
    g.fillStyle(0xfef3c7, 1);
    g.fillRect(cakeX + ox - 1.5, groundY - 83, 3, 9);
    g.fillStyle(0xfbbf24, 0.95);
    g.fillCircle(cakeX + ox, groundY - 86, 3.2);
  });

  // Wooden hostel floor
  g.fillStyle(0x523c30, 1);
  g.fillRect(0, groundY, W, H - groundY);
  g.fillStyle(0x3d2c22, 1);
  g.fillRect(0, groundY, W, 10);
}
