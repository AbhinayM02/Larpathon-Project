// All story dialogue trees, branching choices, and dynamic reactions

export function buildDialogueForInteraction(targetId, state) {
  const playerName = state.playerName || 'Aarav';
  const ch = state.chapter;
  const f = state.friendships;
  const d = state.decisions;
  const flags = state.flags;

  // --- PROLOGUE OPENING ---
  if (targetId === 'prologue_intro') {
    return {
      id: 'prologue_intro',
      lines: [
        { speaker: 'narrator', text: 'Everyone told you engineering would change your life.' },
        { speaker: 'narrator', text: 'New friends. New experiences. New beginnings.' },
        {
          speaker: 'narrator',
          text: 'But nobody told you how difficult the first semester could be.',
        },
        {
          speaker: 'player',
          expression: 'happy',
          text: `Okay ${playerName}, deep breath. Stark Industries and Technology. Four years start right here.`,
        },
        {
          speaker: 'player',
          expression: 'determined',
          text: 'Let’s look around the gate—and find Room 101 before the first attendance call.',
        },
      ],
      onComplete: {
        setFlag: { seenPrologue: true },
        addToast: 'Use A/D or Arrow keys to walk • Space to jump • E to interact',
      },
    };
  }

  // --- NOTICE BOARD (Entrance) ---
  if (targetId === 'notice_board') {
    if (ch >= 5) {
      return {
        id: 'sem1_results',
        lines: [
          {
            speaker: 'narrator',
            text: 'A crowd has thinned around the glass board. Crisp white sheets list the Semester 1 results.',
          },
          {
            speaker: 'arjun',
            expression: f.arjun >= 65 ? 'happy' : 'worried',
            text:
              f.arjun >= 65
                ? `Hey ${playerName}. Whatever is on that sheet... thanks for being here with me.`
                : `I got my grade. That's all I came to see.`,
          },
          {
            speaker: 'karthik',
            expression: 'laugh',
            text: 'Bro, my eyes are closed. Someone tell me if I passed Engineering Graphics or if I’m visiting this building forever.',
          },
          {
            speaker: 'meera',
            expression: 'determined',
            text: 'Three, two, one... let’s check together.',
          },
          {
            speaker: 'rohan',
            expression: 'happy',
            text: 'Remember: a backlog is a side quest, not a game over.',
          },
        ],
        onComplete: { triggerEnding: true },
      };
    }

    return {
      id: 'notice_board_info',
      lines: [
        {
          speaker: 'narrator',
          text: 'NOTICE: BTech CSE First Semester • Minimum Attendance: 75% STRICT. Internal Exam 1 in Week 4.',
        },
        {
          speaker: 'player',
          expression: 'shocked',
          text: '75% strict? Even before I learned where the washroom is?!',
        },
      ],
    };
  }

  // --- SECURITY GUARD / GATE ---
  if (targetId === 'campus_gate') {
    return {
      id: 'campus_gate',
      lines: [
        {
          speaker: 'narrator',
          text: 'The iron gate hums with honking autos, nervous parents, and seniors pretending they have their lives figured out.',
        },
        {
          speaker: 'player',
          expression: 'neutral',
          text: ch < 5 ? 'I should head inside toward the Classroom first.' : 'Almost time to check the results board.',
        },
      ],
    };
  }

  // --- CLASSROOM: PROFESSOR RAO ---
  if (targetId === 'professor') {
    if (!flags.attendedIntroLecture) {
      return {
        id: 'intro_lecture',
        lines: [
          {
            speaker: 'professor',
            expression: 'neutral',
            text: 'Silence, Section A! Welcome to Engineering. Leave your school habits at the gate.',
          },
          {
            speaker: 'professor',
            expression: 'determined',
            text: 'Rule number one: 75% attendance. Rule number two: Don’t copy assignments line-by-line from the same friend—at least change the variable names.',
          },
          {
            speaker: 'karthik',
            expression: 'laugh',
            text: '(Whispering) Bro, first day lone attendance gurinchi lecture icharu. Engineering start ayindha leka jail start ayindha?',
          },
          {
            speaker: 'arjun',
            expression: 'worried',
            text: '(Whispering) Shh, listen! We don’t even know the syllabus yet.',
          },
          {
            speaker: 'meera',
            expression: 'neutral',
            text: 'You both realize we have our first C programming assignment due next week, right?',
          },
          {
            speaker: 'rohan',
            expression: 'happy',
            text: 'Can we survive one week before worrying about the entire semester?',
          },
          {
            speaker: 'professor',
            expression: 'shocked',
            text: `Back row! ${playerName}, isn’t it? How do you plan to handle my lecture today?`,
          },
        ],
        choices: [
          {
            id: 'attend_front',
            label: 'Pay full attention & take neat notes',
            hint: 'Attendance +5 • Academics +6 • Madhur +8',
            effects: {
              attendance: 5,
              academics: 6,
              energy: -6,
              stress: 3,
              friendships: { arjun: 8, meera: 5, karthik: -3 },
              decision: { introLecture: 'focused' },
            },
            followUp: [
              {
                speaker: 'professor',
                expression: 'happy',
                text: 'Good. At least someone brought a pen instead of just vibes.',
              },
              {
                speaker: 'arjun',
                expression: 'happy',
                text: 'Nice notes! We should compare diagrams in the Canteen.',
              },
            ],
          },
          {
            id: 'joke_backbench',
            label: 'Crack a polite joke to ease the tension',
            hint: 'Ashish +10 • Rohan +6 • Attendance +3',
            effects: {
              attendance: 3,
              academics: 2,
              energy: 2,
              stress: -4,
              friendships: { karthik: 10, rohan: 6, arjun: -2 },
              decision: { introLecture: 'funny' },
            },
            followUp: [
              {
                speaker: 'professor',
                expression: 'neutral',
                text: '...Bold. I’ll remember your roll number. Sit down.',
              },
              {
                speaker: 'karthik',
                expression: 'laugh',
                text: 'Legend! Come to the Canteen right after—first samosa is on me!',
              },
            ],
          },
          {
            id: 'plan_bunk',
            label: 'Slip out quietly with Ashish for chai',
            hint: 'Attendance -8 • Ashish +14 • Stress -8',
            effects: {
              attendance: -8,
              academics: -3,
              energy: 10,
              stress: -8,
              friendships: { karthik: 14, rohan: 4, arjun: -8, meera: -6 },
              decision: { introLecture: 'bunked' },
            },
            followUp: [
              {
                speaker: 'karthik',
                expression: 'laugh',
                text: 'MY MAN! Nobody ever remembers Lecture 1 anyway. Canteen, let’s go!',
              },
              {
                speaker: 'narrator',
                text: 'You feel free for five minutes... until the attendance notification pings your phone.',
              },
            ],
          },
        ],
        onComplete: {
          setFlag: { attendedIntroLecture: true },
          advanceChapterTo: 1,
          advanceTime: true,
          addMessage: {
            id: 'msg_karthik_canteen',
            sender: 'Ashish',
            senderId: 'karthik',
            text: 'Squad assembling at Central Canteen! Raju Uncle just put fresh samosas out. Don’t be slow!',
            time: '11:15 AM',
            unread: true,
            type: 'personal',
          },
        },
      };
    }

    // Subsequent classroom attendance interaction
    return {
      id: 'extra_lecture',
      lines: [
        {
          speaker: 'professor',
          expression: 'neutral',
          text: 'Pop lecture on Pointers and Memory Allocation. Stay or leave—your attendance sheet remembers everything.',
        },
      ],
      choices: [
        {
          id: 'stay_lecture',
          label: 'Attend the full lecture',
          hint: 'Attendance +5 • Academics +5 • Energy -8',
          effects: {
            attendance: 5,
            academics: 5,
            energy: -8,
            stress: 2,
            friendships: { arjun: 3, meera: 2 },
          },
          followUp: [
            {
              speaker: 'professor',
              expression: 'happy',
              text: 'Well done. Pointers aren’t ghosts—just addresses.',
            },
          ],
        },
        {
          id: 'arrive_late',
          label: 'Walk in late after coffee',
          hint: 'Attendance +2 • Energy +4',
          effects: {
            attendance: 2,
            academics: 1,
            energy: 4,
            stress: -2,
          },
          followUp: [
            {
              speaker: 'professor',
              expression: 'worried',
              text: 'Half attendance only. Don’t make it a habit.',
            },
          ],
        },
        {
          id: 'skip_lecture',
          label: 'Bunk & recharge energy',
          hint: 'Attendance -6 • Energy +12 • Stress -6',
          effects: {
            attendance: -6,
            academics: -2,
            energy: 12,
            stress: -6,
            friendships: { karthik: 4 },
          },
          followUp: [
            {
              speaker: 'narrator',
              text: 'You sneak out into the warm corridor. Your stress drops—your attendance percentage drops faster.',
            },
          ],
        },
      ],
      onComplete: { advanceTime: true },
    };
  }

  // --- CANTEEN: KARTHIK (Chapter 1 Squad Gathering) ---
  if (targetId === 'karthik') {
    if (ch <= 1 && !flags.canteenBonding) {
      return {
        id: 'canteen_bonding',
        lines: [
          {
            speaker: 'karthik',
            expression: 'laugh',
            text: `Welcome to the real classroom, ${playerName}! One masala chai, two samosas, and zero stress.`,
          },
          {
            speaker: 'meera',
            expression: 'happy',
            text: 'Actually, I already made a WhatsApp group. Somebody needs to remind us about deadlines.',
          },
          {
            speaker: 'arjun',
            expression: 'neutral',
            text: 'My dad called twice during lunch. He asked if I’m sitting in the first row. ...Yeah, I told him yes.',
          },
          {
            speaker: 'rohan',
            expression: 'happy',
            text: 'Cool. While you guys argue about ranks, I’m just trying to build a game in C before finals.',
          },
          {
            speaker: 'karthik',
            expression: 'happy',
            text: 'Hold on, hold on—everybody chill. First bunk of the semester tomorrow? Just one class!',
          },
        ],
        choices: [
          {
            id: 'join_bunk',
            label: '“I’m in! College memories won’t make themselves.”',
            hint: 'Ashish +12 • Rohan +5 • Attendance -5',
            effects: {
              attendance: -5,
              stress: -8,
              energy: 6,
              friendships: { karthik: 12, rohan: 5, arjun: -4, meera: -2 },
              decision: { canteenBunk: 'joined' },
            },
            followUp: [
              {
                speaker: 'karthik',
                expression: 'laugh',
                text: 'WOO! Official squad formed! Tomorrow we hit the turf.',
              },
              {
                speaker: 'arjun',
                expression: 'worried',
                text: 'Just... don’t blame me if Prof. Rao checks the sheet.',
              },
            ],
          },
          {
            id: 'convince_attend',
            label: '“Let’s attend class together—then bunk the boring lab prep for Maggi.”',
            hint: 'Balanced • Everyone +7',
            effects: {
              attendance: 3,
              stress: -5,
              friendships: { arjun: 7, karthik: 7, meera: 7, rohan: 7 },
              decision: { canteenBunk: 'compromise' },
            },
            followUp: [
              {
                speaker: 'meera',
                expression: 'happy',
                text: 'Now THAT’S diplomacy. You should be our CR.',
              },
              {
                speaker: 'karthik',
                expression: 'happy',
                text: 'Fine, fine. Only because you promised Maggi.',
              },
            ],
          },
          {
            id: 'decline_bunk',
            label: '“Can’t risk attendance already. I’ll be in the lecture.”',
            hint: 'Attendance +5 • Madhur +10 • Urooj +8',
            effects: {
              attendance: 5,
              academics: 4,
              friendships: { arjun: 10, meera: 8, karthik: -7 },
              decision: { canteenBunk: 'declined' },
            },
            followUp: [
              {
                speaker: 'karthik',
                expression: 'sad',
                text: 'Haha... yeah, cool. No worries. I’ll just go alone I guess.',
              },
              {
                speaker: 'arjun',
                expression: 'happy',
                text: 'Smart choice. Honestly, I’m glad someone here takes it seriously.',
              },
            ],
          },
        ],
        onComplete: {
          setFlag: { canteenBonding: true },
          advanceChapterTo: 2,
          advanceTime: true,
          addMessage: {
            id: 'msg_meera_assignment',
            sender: 'Urooj',
            senderId: 'meera',
            text: 'Reminder!! C Programming Assignment 1 is live in the CS Lab. Go talk to Priya Ma’am or check your hostel laptop!',
            time: '02:30 PM',
            unread: true,
            type: 'personal',
          },
        },
      };
    }

    const count = state.chatCounts?.karthik || 0;
    const ashishChats = [
      {
        lines: [
          {
            speaker: 'karthik',
            expression: 'laugh',
            text: 'Bro, why does 10 rupees chai hit harder than any motivational quote?',
          },
          {
            speaker: 'player',
            expression: 'laugh',
            text: 'Because the chai doesn’t ask for your CGPA.',
          },
          {
            speaker: 'karthik',
            expression: 'happy',
            text: 'Facts! Also, Raju Uncle is slammed today—go help him take our squad’s order if you want free samosa karma.',
          },
        ],
        effects: { friendships: { karthik: 5 }, stress: -4 },
      },
      {
        lines: [
          {
            speaker: 'karthik',
            expression: 'happy',
            text: `Yo ${playerName}, real talk: what song are you playing on repeat during hostel nights?`,
          },
          {
            speaker: 'player',
            expression: 'happy',
            text: 'Anything loud enough to drown out the ceiling fan squeaking.',
          },
          {
            speaker: 'karthik',
            expression: 'laugh',
            text: 'We’re officially roommates in spirit. And hey—my birthday is literally this weekend. Better not forget the cake, or I’m giving everyone GPL.',
          },
        ],
        effects: { friendships: { karthik: 6 }, stress: -5 },
      },
      {
        lines: [
          {
            speaker: 'karthik',
            expression: 'worried',
            text: 'Hey... everyone thinks I don’t care about college. Truth is, my family expects me to take over the shop if I mess this up. I just laugh so nobody sees it.',
          },
          {
            speaker: 'player',
            expression: 'happy',
            text: 'I hear you, Ashish. You don’t have to hide behind jokes with us. We’ve got your back.',
          },
          {
            speaker: 'karthik',
            expression: 'happy',
            text: 'Thanks, seriously. Having this group makes the scary parts feel smaller.',
          },
        ],
        effects: { friendships: { karthik: 8 }, stress: -4 },
      },
      {
        lines: [
          {
            speaker: 'karthik',
            expression: 'determined',
            text: 'Update: I opened the textbook for 20 minutes WITHOUT checking Instagram. Where’s my Bharat Ratna?',
          },
          {
            speaker: 'player',
            expression: 'laugh',
            text: 'Right next to your 75% attendance certificate!',
          },
        ],
        effects: { friendships: { karthik: 5 }, academics: 2 },
      },
    ];
    const picked = ashishChats[count % ashishChats.length];
    return {
      id: `karthik_chat_${count}`,
      lines: picked.lines,
      onComplete: {
        effects: picked.effects,
        incChat: 'karthik',
      },
    };
  }

  // --- RAJU UNCLE (Canteen + Canteen Order Rush Side Quest!) ---
  if (targetId === 'uncle') {
    const rushDone = state.sideQuests?.canteenRush;
    return {
      id: 'raju_uncle',
      lines: [
        {
          speaker: 'uncle',
          expression: 'happy',
          text: rushDone
            ? 'Arre legend! Back for another round of chai and samosa?'
            : 'Arre beta! The lunch bell just rang and your whole squad is shouting five different orders at once! Help me serve them?',
        },
      ],
      choices: [
        ...(!rushDone
          ? [
              {
                id: 'do_canteen_rush',
                label: 'Play: Canteen Order Rush (Serve the squad!)',
                hint: 'Side Quest • All Friends +5 • Energy +10',
                effects: {},
                followUp: [],
                openActivityOnPick: 'canteenRush',
              },
            ]
          : []),
        {
          id: 'buy_chai',
          label: 'Have Masala Chai & Samosa',
          hint: 'Energy +18 • Stress -10',
          effects: { energy: 18, stress: -10 },
          followUp: [
            {
              speaker: 'uncle',
              expression: 'laugh',
              text: 'Drink slowly! Marks come and go, don’t burn your tongue over calculus.',
            },
          ],
        },
        {
          id: 'just_chat',
          label: 'Ask Uncle for advice on surviving BTech',
          hint: 'Stress -6 • Warmth +100',
          effects: { stress: -6 },
          followUp: [
            {
              speaker: 'uncle',
              expression: 'happy',
              text: 'Twelve batches passed through this counter. The ones who survived? They kept their friends close and never skipped breakfast.',
            },
          ],
        },
      ],
    };
  }

  // --- UROOJ (Multi-stage + First Squad Outing Side Quest!) ---
  if (targetId === 'meera') {
    const outingDone = state.sideQuests?.firstOuting;
    const count = state.chatCounts?.meera || 0;

    if (!outingDone && state.location === 'entrance') {
      return {
        id: 'first_outing_offer',
        lines: [
          {
            speaker: 'meera',
            expression: 'happy',
            text: `Okay ${playerName}, we’ve been stuck between classrooms and the canteen all week. We NEED our first real squad outing!`,
          },
          {
            speaker: 'karthik',
            expression: 'laugh',
            text: 'Did someone say outing?! My auto radar is already spinning!',
          },
        ],
        choices: [
          {
            id: 'start_outing',
            label: 'Play: Plan the First Outing & Split the Bill!',
            hint: 'Side Quest • All Friends +8 • Stress -12',
            effects: {},
            openActivityOnPick: 'firstOuting',
          },
          {
            id: 'outing_later',
            label: 'Maybe in a bit—let me explore first',
            hint: 'Talk to Urooj anytime',
            effects: {},
            followUp: [
              { speaker: 'meera', expression: 'happy', text: 'Sure, don’t take too long—sunset won’t wait!' },
            ],
          },
        ],
      };
    }

    const uroojChats = [
      {
        lines: [
          {
            speaker: 'meera',
            expression: 'determined',
            text: 'Did you check the lab? Assignment 1 is easy if you actually read the loop condition.',
          },
          {
            speaker: 'player',
            expression: 'happy',
            text: 'On my way before Prof. Rao notices.',
          },
          {
            speaker: 'meera',
            expression: 'happy',
            text: 'Also—meet me at the College Entrance sometime. I want to plan our first real outing outside campus!',
          },
        ],
        effects: { friendships: { meera: 5 }, stress: -2 },
      },
      {
        lines: [
          {
            speaker: 'meera',
            expression: 'worried',
            text: 'My parents keep asking why I’m not preparing for a government exam instead of coding. Sometimes I work twice as hard just to prove I belong here.',
          },
          {
            speaker: 'player',
            expression: 'happy',
            text: 'You’re literally the sharpest person in our batch, Urooj. Don’t forget to breathe.',
          },
          {
            speaker: 'meera',
            expression: 'happy',
            text: '...Honestly? I needed to hear that today.',
          },
        ],
        effects: { friendships: { meera: 8 }, stress: -3 },
      },
      {
        lines: [
          {
            speaker: 'meera',
            expression: 'laugh',
            text: 'Fun fact: I made a spreadsheet to track who owes whom chai money. Ashish currently owes 7 samosas.',
          },
          {
            speaker: 'player',
            expression: 'laugh',
            text: 'Send me the PDF before he tries to pay in “friendship points.”',
          },
        ],
        effects: { friendships: { meera: 6 }, stress: -5 },
      },
    ];
    const picked = uroojChats[count % uroojChats.length];
    return {
      id: `meera_chat_${count}`,
      lines: picked.lines,
      onComplete: {
        effects: picked.effects,
        incChat: 'meera',
      },
    };
  }

  // --- ROHAN (Multi-stage + Secret Game Demo Side Quest!) ---
  if (targetId === 'rohan') {
    const demoDone = state.sideQuests?.rohanDemo;
    const count = state.chatCounts?.rohan || 0;

    if (!demoDone && state.location === 'lab') {
      return {
        id: 'rohan_demo_offer',
        lines: [
          {
            speaker: 'rohan',
            expression: 'happy',
            text: `Psst... ${playerName}. Come see this. I built a tiny arcade mini-game at 2 AM instead of writing lab records.`,
          },
          {
            speaker: 'rohan',
            expression: 'worried',
            text: 'There’s just one problem—rogue bug sprites are flying across the screen. Help me squash 5 of them?',
          },
        ],
        choices: [
          {
            id: 'play_rohan_demo',
            label: 'Play: Debug Rohan’s Secret Game!',
            hint: 'Side Quest • Rohan +12 • Academics +6',
            effects: {},
            openActivityOnPick: 'rohanDemo',
          },
          {
            id: 'later_demo',
            label: 'I’ll test it after checking the lab',
            hint: 'Available anytime in CS Lab',
            effects: {},
            followUp: [
              { speaker: 'rohan', expression: 'happy', text: 'Cool, I’ll keep the tab hidden from Priya Ma’am.' },
            ],
          },
        ],
      };
    }

    const rohanChats = [
      {
        lines: [
          {
            speaker: 'rohan',
            expression: 'happy',
            text: 'Hey. If you get stuck on the assignment, think of variables like labeled boxes in your hostel shelf.',
          },
          {
            speaker: 'rohan',
            expression: 'neutral',
            text: 'Except mine has three tangled chargers and half a packet of biscuits.',
          },
        ],
        effects: { friendships: { rohan: 5 }, academics: 2 },
      },
      {
        lines: [
          {
            speaker: 'rohan',
            expression: 'worried',
            text: 'I bombed two questions in the C test... but last night I made a tiny bouncing sprite run on canvas. Feels way more real than memorizing definitions.',
          },
          {
            speaker: 'player',
            expression: 'determined',
            text: 'Keep building, Rohan. That’s going to matter way more than one quiz.',
          },
        ],
        effects: { friendships: { rohan: 8 }, stress: -4 },
      },
      {
        lines: [
          {
            speaker: 'rohan',
            expression: 'happy',
            text: 'Secret tip: I hid a chocolate cake under the extra blanket in Hostel Room 204 for Ashish’s midnight birthday. Go check the table there!',
          },
          {
            speaker: 'player',
            expression: 'laugh',
            text: 'Operation Midnight Cake is officially a go!',
          },
        ],
        effects: { friendships: { rohan: 6 }, stress: -3 },
      },
    ];
    const picked = rohanChats[count % rohanChats.length];
    return {
      id: `rohan_chat_${count}`,
      lines: picked.lines,
      onComplete: {
        effects: picked.effects,
        incChat: 'rohan',
      },
    };
  }

  // --- ANANYA (College Love Story / Senior Music Lead) ---
  if (targetId === 'ananya') {
    const count = state.chatCounts?.ananya || 0;
    const dateDone = state.sideQuests?.coffeeDate;

    if (count === 0) {
      return {
        id: 'ananya_meet',
        lines: [
          {
            speaker: 'ananya',
            expression: 'happy',
            text: `Hey freshman! Dropped this? Looks like a very nervous Section A ID card... or a guitar pick. Wait—just my pick.`,
          },
          {
            speaker: 'player',
            expression: 'shocked',
            text: 'Oh! Hi—I’m ' + playerName + '. Sorry, first week has me walking into everything.',
          },
          {
            speaker: 'ananya',
            expression: 'laugh',
            text: 'Ananya, Music Club. Don’t worry, you’ll survive. Actually... I could use an honest opinion on a song I’m writing before the Fresher’s evening.',
          },
        ],
        choices: [
          {
            id: 'ananya_flirt',
            label: '“I’d love to listen—especially if you’re singing it.”',
            hint: 'Romance Spark • Ananya +14',
            effects: {
              friendships: { ananya: 14 },
              stress: -8,
              romance: { target: 'Ananya', score: 25, stage: 1, status: 'First Spark' },
              decision: { ananyaMeet: 'romantic' },
            },
            followUp: [
              {
                speaker: 'ananya',
                expression: 'happy',
                text: '(Smiles, blushing slightly) Smooth for a first-year! Catch me at the Canteen at sunset—I owe you a coffee for that line.',
              },
            ],
          },
          {
            id: 'ananya_friendly',
            label: '“Sure! Always happy to help a senior out.”',
            hint: 'Friendly • Ananya +10',
            effects: {
              friendships: { ananya: 10 },
              stress: -5,
              romance: { target: 'Ananya', score: 12, stage: 1, status: 'Warm Vibe' },
            },
            followUp: [
              {
                speaker: 'ananya',
                expression: 'happy',
                text: 'Deal! Come find me in the Canteen whenever you need a break from Prof. Rao.',
              },
            ],
          },
        ],
        onComplete: { incChat: 'ananya' },
      };
    }

    if (!dateDone) {
      return {
        id: 'ananya_date_offer',
        lines: [
          {
            speaker: 'ananya',
            expression: 'happy',
            text: `Perfect timing, ${playerName}. The canteen terrace is empty right now, and the sky is turning gold.`,
          },
          {
            speaker: 'ananya',
            expression: 'happy',
            text: 'Two cold coffees and one pair of earphones—want to sit with me for a bit?',
          },
        ],
        choices: [
          {
            id: 'start_coffee_date',
            label: 'Play: Sunset Coffee Date with Ananya!',
            hint: 'Love Story Quest • Big Romance Boost',
            effects: {},
            openActivityOnPick: 'coffeeDate',
          },
          {
            id: 'date_later',
            label: 'Maybe in a little while',
            hint: 'Available anytime in Canteen',
            effects: {},
            followUp: [{ speaker: 'ananya', expression: 'happy', text: 'I’ll save a seat for you.' }],
          },
        ],
      };
    }

    return {
      id: `ananya_after_${count}`,
      lines: [
        {
          speaker: 'ananya',
          expression: 'happy',
          text:
            state.romance?.stage >= 3
              ? `Every time I see you walking past the notice board, I smile like an idiot. Good luck with Semester 1, ${playerName}.`
              : 'Still got that playlist saved on my phone. Next coffee is on you, deal?',
        },
        {
          speaker: 'player',
          expression: 'laugh',
          text: 'Deal. As long as Ashish doesn’t photobomb us again.',
        },
      ],
      onComplete: {
        effects: {
          friendships: { ananya: 6 },
          stress: -6,
          romance: { score: 8, target: 'Ananya' },
        },
        incChat: 'ananya',
      },
    };
  }

  // --- VIKRAM (Two-Sided Friendship Drama & Rivalry!) ---
  if (targetId === 'vikram') {
    const rivalDone = state.sideQuests?.rivalryChoice;
    if (!rivalDone) {
      return {
        id: 'vikram_offer',
        lines: [
          {
            speaker: 'vikram',
            expression: 'determined',
            text: `${playerName}, right? I saw your lab work. You’re sharper than the rest of Section A—especially the guy who sleeps in the back row.`,
          },
          {
            speaker: 'vikram',
            expression: 'neutral',
            text: 'My hackathon team needs one more coder tonight. Skip studying with your little group and join the winning side.',
          },
          {
            speaker: 'narrator',
            text: 'Ashish and Madhur are watching from across the room. This choice affects both sides of your friendships.',
          },
        ],
        choices: [
          {
            id: 'join_vikram',
            label: 'Accept Vikram’s solo invite (Leave your squad tonight)',
            hint: 'Academics +12 • Vikram +18 • Squad -10 (Rivalry!)',
            effects: {
              academics: 12,
              stress: 6,
              friendships: { vikram: 18, arjun: -10, karthik: -12, rohan: -8, meera: -6 },
              trustDynamics: { sidedWithVikram: true, backedSquad: false },
              decision: { vikramChoice: 'sided_with_vikram' },
            },
            followUp: [
              {
                speaker: 'vikram',
                expression: 'happy',
                text: 'Smart move. Friends don’t build résumés—winners do.',
              },
              {
                speaker: 'karthik',
                expression: 'sad',
                text: '(Overhearing) Oh. Cool. I guess we weren’t good enough for his team.',
              },
            ],
          },
          {
            id: 'negotiate_squad',
            label: '“I only join if my squad gets a shot too.”',
            hint: 'Mutual Respect • Vikram +10 • All Friends +7',
            effects: {
              academics: 6,
              friendships: { vikram: 10, arjun: 7, karthik: 7, meera: 7, rohan: 7 },
              trustDynamics: { sidedWithVikram: false, backedSquad: true },
              decision: { vikramChoice: 'brought_squad' },
            },
            followUp: [
              {
                speaker: 'vikram',
                expression: 'shocked',
                text: '...Huh. Most freshmen fold immediately. Fine—bring your quiet coder and the topper. We’ll see what you’ve got.',
              },
            ],
          },
          {
            id: 'reject_vikram',
            label: '“Hard pass. I’m sticking with my friends.”',
            hint: 'Squad +10 • Vikram -12 (Friendly Rivalry!)',
            effects: {
              stress: -4,
              friendships: { vikram: -12, arjun: 10, karthik: 12, meera: 8, rohan: 10 },
              trustDynamics: { sidedWithVikram: false, backedSquad: true },
              decision: { vikramChoice: 'rejected_vikram' },
            },
            followUp: [
              {
                speaker: 'vikram',
                expression: 'determined',
                text: 'Your loss. Don’t cry when my team takes first place at the fest.',
              },
              {
                speaker: 'karthik',
                expression: 'laugh',
                text: 'OHHH! Loyalty level 100! First samosa tomorrow is on me!',
              },
            ],
          },
        ],
        onComplete: {
          setSideQuest: { rivalryChoice: true },
          incChat: 'vikram',
          addMessage: {
            id: 'msg_vikram_after',
            sender: 'Vikram',
            senderId: 'vikram',
            text: 'We’ll see how your choices play out by Semester 1 Finals.',
            time: '05:20 PM',
            unread: true,
            type: 'personal',
          },
        },
      };
    }

    return {
      id: 'vikram_followup',
      lines: [
        {
          speaker: 'vikram',
          expression: state.trustDynamics?.sidedWithVikram ? 'happy' : 'determined',
          text: state.trustDynamics?.sidedWithVikram
            ? 'Good session earlier. Keep pushing—just don’t let your old friends drag your GPA down.'
            : 'Respect where it’s due, you actually care about your people. See you at the leaderboard.',
        },
      ],
      onComplete: { effects: { academics: 2 } },
    };
  }

  // --- HOSTEL BIRTHDAY CAKE (Ashish's Midnight Birthday Side Quest!) ---
  if (targetId === 'hostel_cake') {
    if (state.sideQuests?.midnightBirthday) {
      return {
        id: 'cake_done',
        lines: [
          {
            speaker: 'narrator',
            text: 'A few frosting crumbs and melted candle wax remain on the desk. Best midnight birthday ever.',
          },
        ],
      };
    }
    return {
      id: 'birthday_intro',
      lines: [
        {
          speaker: 'narrator',
          text: '11:58 PM. A slightly squished chocolate cake sits on the table next to a pack of birthday candles.',
        },
        {
          speaker: 'rohan',
          expression: 'happy',
          text: 'Ashish is in the hallway for two minutes! Quick—sneak the cake ready and blow out the candles together before he catches us!',
        },
      ],
      choices: [
        {
          id: 'start_birthday',
          label: 'Play: Surprise Midnight Birthday Mini-Game!',
          hint: 'Side Quest • Ashish +14 • All Friends +6',
          effects: {},
          openActivityOnPick: 'midnightBirthday',
        },
        {
          id: 'wait_birthday',
          label: 'Wait a minute',
          hint: 'Play anytime in Hostel Room',
          effects: {},
          followUp: [{ speaker: 'narrator', text: 'You tuck the cake safely behind the textbooks.' }],
        },
      ],
    };
  }

  // --- LAB INSTRUCTOR: PRIYA MA'AM (Triggers Assignment Activity) ---
  if (targetId === 'instructor') {
    if (!flags.completedAssignment) {
      return {
        id: 'lab_assignment_intro',
        lines: [
          {
            speaker: 'instructor',
            expression: 'neutral',
            text: 'Right on time! Assignment 1 is due today. Fix the buggy C/JS logic before the lab bell rings.',
          },
          {
            speaker: 'rohan',
            expression: 'happy',
            text: 'I’m sitting two systems over if you want a hint. You’ve got this.',
          },
        ],
        onComplete: { openActivity: 'assignment' },
      };
    }

    if (ch >= 3 && !flags.completedExam) {
      return {
        id: 'lab_exam_intro',
        lines: [
          {
            speaker: 'instructor',
            expression: 'determined',
            text: 'Internal Exam 1 Prep Sprint is open! Four rapid-fire questions. Ready to test your memory?',
          },
        ],
        onComplete: { openActivity: 'exam' },
      };
    }

    return {
      id: 'instructor_after',
      lines: [
        {
          speaker: 'instructor',
          expression: 'happy',
          text: 'Solid lab work! Keep practicing—and for heaven’s sake, press Ctrl+S before the power blinks.',
        },
      ],
    };
  }

  // --- ARJUN (Chapter 4 BREAKING POINT!) ---
  if (targetId === 'arjun') {
    if (ch === 4 && !flags.resolvedBreakingPoint) {
      return {
        id: 'breaking_point',
        lines: [
          {
            speaker: 'narrator',
            text: 'Madhur sits alone on the edge of the bed, staring at an internal exam sheet marked with red ink.',
          },
          {
            speaker: 'arjun',
            expression: 'sad',
            text: `...I failed the calculus section, ${playerName}. First time in my entire life.`,
          },
          {
            speaker: 'arjun',
            expression: 'worried',
            text: 'My dad took a loan for this semester. Everyone calls me the topper like it’s a badge. I can’t even tell them I’m scared.',
          },
          {
            speaker: 'narrator',
            text: 'The ceiling fan clicks softly. This moment will shape your entire first semester.',
          },
        ],
        choices: [
          {
            id: 'help_arjun',
            label: 'Sit with him all night & study together',
            hint: 'Madhur +22 • Energy -15 • Strong bond',
            effects: {
              energy: -15,
              stress: 6,
              academics: 5,
              friendships: { arjun: 22, meera: 6, rohan: 4, karthik: 4 },
              decision: { breakingPoint: 'help_arjun' },
            },
            followUp: [
              {
                speaker: 'arjun',
                expression: 'happy',
                text: 'You... you’re really staying? Even though you have your own prep?',
              },
              {
                speaker: 'player',
                expression: 'determined',
                text: 'We walked in through that gate together. Nobody falls behind on my watch.',
              },
            ],
          },
          {
            id: 'rally_group',
            label: 'Call Ashish, Urooj & Rohan to support him',
            hint: 'All Friends +12 • Stress -6 • Teamwork',
            effects: {
              energy: -8,
              stress: -6,
              academics: 6,
              friendships: { arjun: 15, karthik: 12, meera: 12, rohan: 12 },
              decision: { breakingPoint: 'rally_group' },
            },
            followUp: [
              {
                speaker: 'karthik',
                expression: 'happy',
                text: 'Bro, you really thought we’d let our topper cry alone? Move over—Urooj brought notes, I brought Maggi!',
              },
              {
                speaker: 'arjun',
                expression: 'happy',
                text: '...Thank you guys. I think I can breathe again.',
              },
            ],
          },
          {
            id: 'focus_self',
            label: 'Tell him to rest & focus on your own exam prep',
            hint: 'Academics +10 • Madhur -14 • Ashish -6',
            effects: {
              academics: 10,
              energy: -5,
              stress: 4,
              friendships: { arjun: -14, karthik: -6, meera: -4, rohan: -4 },
              decision: { breakingPoint: 'focus_self' },
            },
            followUp: [
              {
                speaker: 'arjun',
                expression: 'sad',
                text: 'Right. Of course. Everyone has to look out for themselves.',
              },
              {
                speaker: 'narrator',
                text: 'You score a few extra study hours—but the room feels strangely cold.',
              },
            ],
          },
          {
            id: 'ignore',
            label: 'Leave quietly so you don’t make it awkward',
            hint: 'Stress -4 • Major relationship penalty',
            effects: {
              stress: -4,
              friendships: { arjun: -22, karthik: -10, meera: -10, rohan: -8 },
              decision: { breakingPoint: 'ignore' },
            },
            followUp: [
              {
                speaker: 'narrator',
                text: 'You close the hostel door softly. The silence behind you lingers for the rest of the week.',
              },
            ],
          },
        ],
        onComplete: {
          setFlag: { resolvedBreakingPoint: true },
          advanceChapterTo: 5,
          day: 12,
          timeOfDay: 'Morning',
          addMessage: {
            id: 'msg_results_out',
            sender: 'Department Notice',
            senderId: 'professor',
            text: 'SEMESTER 1 RESULTS PUBLISHED! Visit the College Entrance Notice Board immediately.',
            time: '09:00 AM',
            unread: true,
            type: 'announcement',
          },
        },
      };
    }

    const count = state.chatCounts?.arjun || 0;
    const rescueDone = state.sideQuests?.academicRescue;

    if (!rescueDone && state.location !== 'hostel' && ch >= 1) {
      return {
        id: 'madhur_academic_rescue',
        lines: [
          {
            speaker: 'arjun',
            expression: 'determined',
            text: `Hey ${playerName}, I’m doing a quick study sprint for anyone who wants to survive the first viva. Want to quiz each other?`,
          },
        ],
        choices: [
          {
            id: 'start_rescue',
            label: 'Play: Academic Rescue Sprint with Madhur!',
            hint: 'Side Quest • Madhur +10 • Academics +8',
            effects: {},
            openActivityOnPick: 'academicRescue',
          },
          {
            id: 'just_chat_madhur',
            label: 'Just catch up for a minute',
            hint: 'Madhur +5',
            effects: { friendships: { arjun: 5 } },
            followUp: [
              { speaker: 'arjun', expression: 'happy', text: 'Always down for a short break. Let’s stay sharp!' },
            ],
          },
        ],
      };
    }

    const madhurChats = [
      {
        lines: [
          {
            speaker: 'arjun',
            expression: 'determined',
            text: 'If we solve five past-paper problems tonight, we might actually survive internals.',
          },
          {
            speaker: 'player',
            expression: 'laugh',
            text: 'You say “five problems” like it’s a snack.',
          },
        ],
        effects: { friendships: { arjun: 5 }, academics: 2 },
      },
      {
        lines: [
          {
            speaker: 'arjun',
            expression: 'worried',
            text: 'Back home, every uncle asks “95% or 98%?” Nobody ever asks if I actually like what I’m studying.',
          },
          {
            speaker: 'player',
            expression: 'happy',
            text: 'Well, I’m asking right now—are you doing okay?',
          },
          {
            speaker: 'arjun',
            expression: 'happy',
            text: '...Better, now that we’re talking.',
          },
        ],
        effects: { friendships: { arjun: 8 }, stress: -3 },
      },
      {
        lines: [
          {
            speaker: 'arjun',
            expression: ch >= 5 ? (f.arjun >= 65 ? 'happy' : 'sad') : 'happy',
            text:
              ch >= 5
                ? f.arjun >= 65
                  ? 'Ready for the notice board? Whatever happens, we survived Sem 1.'
                  : 'I’ll just check the results board and head home.'
                : 'Fun confession: I actually love cricket more than calculus. Don’t tell my dad.',
          },
        ],
        effects: { friendships: { arjun: 6 }, stress: -3 },
      },
    ];
    const picked = madhurChats[count % madhurChats.length];
    return {
      id: `arjun_chat_${count}`,
      lines: picked.lines,
      onComplete: {
        effects: picked.effects,
        incChat: 'arjun',
      },
    };
  }

  // --- HOSTEL OBJECTS ---
  if (targetId === 'hostel_laptop') {
    if (!flags.completedAssignment) {
      return {
        id: 'laptop_assignment',
        lines: [
          {
            speaker: 'player',
            expression: 'determined',
            text: 'Laptop warmed up, VS Code open. Time to knock out Assignment 1 before midnight!',
          },
        ],
        onComplete: { openActivity: 'assignment' },
      };
    }
    if (ch >= 3 && !flags.completedExam) {
      return {
        id: 'laptop_exam',
        lines: [
          {
            speaker: 'player',
            expression: 'worried',
            text: 'Internal Exam 1 mock quiz is open on the portal. Let’s do a quick timed sprint!',
          },
        ],
        onComplete: { openActivity: 'exam' },
      };
    }
    return {
      id: 'laptop_chill',
      lines: [
        {
          speaker: 'player',
          expression: 'happy',
          text: 'Browsing memes or practicing code?',
        },
      ],
      choices: [
        {
          id: 'practice_code',
          label: 'Practice C loops & arrays',
          hint: 'Academics +6 • Energy -8 • Stress +3',
          effects: { academics: 6, energy: -8, stress: 3 },
          followUp: [
            { speaker: 'narrator', text: 'Your code compiled on the second try! Small victories.' },
          ],
        },
        {
          id: 'watch_video',
          label: 'Watch Rohan’s game dev clip',
          hint: 'Stress -8 • Rohan +5 • Energy -2',
          effects: { stress: -8, energy: -2, friendships: { rohan: 5 } },
          followUp: [
            { speaker: 'narrator', text: 'It’s rough around the edges, but honestly? Pretty awesome.' },
          ],
        },
      ],
    };
  }

  if (targetId === 'hostel_books') {
    return {
      id: 'hostel_books',
      lines: [
        {
          speaker: 'narrator',
          text: 'A stack of heavy textbooks stares at you: “Discrete Math”, “Let Us C”, and a borrowed notebook filled with Madhur’s tiny handwriting.',
        },
      ],
      choices: [
        {
          id: 'study_hard',
          label: 'Study for an hour',
          hint: 'Academics +7 • Energy -10 • Stress +4',
          effects: { academics: 7, energy: -10, stress: 4 },
          followUp: [
            { speaker: 'player', expression: 'determined', text: 'Okay, that actually makes sense now!' },
          ],
        },
        {
          id: 'read_notes',
          label: 'Skim highlights lightly',
          hint: 'Academics +3 • Energy -3',
          effects: { academics: 3, energy: -3 },
          followUp: [
            { speaker: 'player', expression: 'neutral', text: 'Not bad. Better than staring at the ceiling.' },
          ],
        },
      ],
    };
  }

  if (targetId === 'hostel_bed') {
    return {
      id: 'hostel_bed',
      lines: [
        {
          speaker: 'narrator',
          text: 'Your bed looks dangerously comfortable. Sleep advances to the next morning and restores your energy.',
        },
      ],
      choices: [
        {
          id: 'sleep_now',
          label: 'Get a full night’s sleep',
          hint: 'Energy → 100 • Stress -15 • Next Day',
          effects: { energy: 100, stress: -15, nextDay: true },
          followUp: [
            {
              speaker: 'narrator',
              text: 'You drift off to the hum of the ceiling fan. Tomorrow is another chance.',
            },
          ],
        },
        {
          id: 'stay_up',
          label: 'Not yet—still things to do',
          hint: 'Stay awake',
          effects: {},
          followUp: [{ speaker: 'player', expression: 'neutral', text: 'Five more minutes of exploring.' }],
        },
      ],
    };
  }

  if (targetId === 'hostel_phone') {
    return {
      id: 'hostel_phone',
      lines: [{ speaker: 'player', expression: 'happy', text: 'Let me check my messages.' }],
      onComplete: { openPhone: true },
    };
  }

  return null;
}

// Coding Assignment Mini-Game Challenge
export const ASSIGNMENT_PUZZLES = [
  {
    id: 'p1',
    title: 'Fix the Attendance Checker',
    description:
      'Students with attendance BELOW 75% should be flagged. Pick the missing condition line:',
    codeBefore: `function checkAttendance(percent) {\n  if ( `,
    codeAfter: ` ) {\n    return "DETAINED ⚠️";\n  }\n  return "ELIGIBLE ✅";\n}`,
    options: [
      { id: 'a', label: 'percent < 75', correct: true },
      { id: 'b', label: 'percent > 75', correct: false },
      { id: 'c', label: 'percent == 100', correct: false },
    ],
    hint: 'Rohan whispers: "Strictly less than 75 triggers the warning!"',
  },
  {
    id: 'p2',
    title: 'Loop Through 4 Friends',
    description: 'Print every friend’s name in the array. Choose the correct loop header:',
    codeBefore: `const squad = ["Madhur", "Ashish", "Urooj", "Rohan"];\n`,
    codeAfter: ` {\n  console.log(squad[i]);\n}`,
    options: [
      { id: 'a', label: 'for (let i = 1; i <= squad.length; i++)', correct: false },
      { id: 'b', label: 'for (let i = 0; i < squad.length; i++)', correct: true },
      { id: 'c', label: 'while (squad.length < 0)', correct: false },
    ],
    hint: 'Madhur whispers: "Arrays start at index 0!"',
  },
  {
    id: 'p3',
    title: 'Return Average Marks',
    description: 'Complete the function that calculates the average of 3 internal scores:',
    codeBefore: `function getAverage(a, b, c) {\n  return `,
    codeAfter: `;\n}`,
    options: [
      { id: 'a', label: 'a + b + c / 3', correct: false },
      { id: 'b', label: '(a + b + c) / 3', correct: true },
      { id: 'c', label: '(a * b * c) / 3', correct: false },
    ],
    hint: 'Urooj whispers: "Parentheses! Operator precedence matters!"',
  },
];

// Timed Exam Preparation Questions
export const EXAM_QUESTIONS = [
  {
    question: 'Which data structure follows LIFO (Last In, First Out)?',
    options: ['Queue', 'Stack', 'Linked List', 'Graph'],
    answer: 1,
  },
  {
    question: 'What is the time complexity of Binary Search on a sorted array?',
    options: ['O(n)', 'O(n²)', 'O(log n)', 'O(1)'],
    answer: 2,
  },
  {
    question: 'In C programming, what ends every normal statement?',
    options: ['Colon (:)', 'Semicolon (;)', 'Period (.)', 'Hash (#)'],
    answer: 1,
  },
  {
    question: 'What is the minimum attendance required in Semester 1?',
    options: ['50%', '60%', '75%', '90%'],
    answer: 2,
  },
];
