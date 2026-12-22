// Chapter metadata & story progression milestones

export const CHAPTERS = [
  {
    id: 0,
    code: 'PROLOGUE',
    title: 'First Day',
    objective: 'Enter the college campus and head to the Classroom.',
    location: 'entrance',
  },
  {
    id: 1,
    code: 'CHAPTER 1',
    title: 'Strangers',
    objective: 'Attend the intro lecture and meet your squad at the Canteen.',
    location: 'classroom',
  },
  {
    id: 2,
    code: 'CHAPTER 2',
    title: 'The Good Old Days',
    objective: 'Survive your first C assignment in the Lab or Hostel.',
    location: 'canteen',
  },
  {
    id: 3,
    code: 'CHAPTER 3',
    title: 'Reality Check',
    objective: 'Internal exams are here. Prepare with your friends.',
    location: 'lab',
  },
  {
    id: 4,
    code: 'CHAPTER 4',
    title: 'The Breaking Point',
    objective: 'Someone is pulling away. Check on Madhur in the Hostel or Campus.',
    location: 'hostel',
  },
  {
    id: 5,
    code: 'CHAPTER 5',
    title: 'First Semester Finale',
    objective: 'Head to the College Entrance Notice Board for Sem 1 Results.',
    location: 'entrance',
  },
];

export const INITIAL_MESSAGES = [
  {
    id: 'msg_welcome',
    sender: 'Department Notice',
    senderId: 'professor',
    text: 'Welcome Batch 2026! Attendance below 75% will not be permitted for Semester 1 Finals. Orientation starts in Room 101.',
    time: '08:30 AM',
    unread: true,
    type: 'announcement',
  },
  {
    id: 'msg_mom',
    sender: 'Mom',
    senderId: 'narrator',
    text: 'Eat breakfast before going to college. Call me after class! Proud of you beta.',
    time: '08:42 AM',
    unread: true,
    type: 'personal',
  },
];

export const SIDE_QUESTS = [
  {
    id: 'canteenRush',
    title: 'Canteen Order Rush',
    location: 'Central Canteen',
    giver: 'Raju Uncle',
    desc: 'Serve the squad’s exact chai, samosa, and Maggi orders fast!',
    reward: 'All Friends +5 • Energy +10',
  },
  {
    id: 'firstOuting',
    title: 'The First Squad Outing',
    location: 'College Entrance',
    giver: 'Urooj',
    desc: 'Plan the group’s first trip outside campus & split the bill.',
    reward: 'All Friends +8 • Stress -12',
  },
  {
    id: 'midnightBirthday',
    title: 'Ashish’s Midnight Birthday',
    location: 'Hostel Room 204',
    giver: 'Birthday Cake Table',
    desc: 'Sneak the cake in quietly & blow out the candles before 12:01 AM!',
    reward: 'Ashish +14 • All Friends +6',
  },
  {
    id: 'rohanDemo',
    title: 'Rohan’s Secret Game Demo',
    location: 'CS Lab & Library',
    giver: 'Rohan',
    desc: 'Squash 5 rogue bugs in Rohan’s prototype before the bell rings.',
    reward: 'Rohan +12 • Academics +6',
  },
  {
    id: 'academicRescue',
    title: 'Late-Night Academic Rescue',
    location: 'Classroom / Hostel',
    giver: 'Madhur',
    desc: 'Team up with Madhur to tackle bonus viva & notes questions.',
    reward: 'Madhur +10 • Academics +8',
  },
  {
    id: 'coffeeDate',
    title: 'Sunset Coffee with Ananya',
    location: 'Central Canteen',
    giver: 'Ananya',
    desc: 'A quiet golden-hour coffee & shared playlist with your campus crush.',
    reward: 'Romance Spark • Stress -15',
  },
  {
    id: 'rivalryChoice',
    title: 'Vikram’s Hackathon Offer',
    location: 'CS Lab & Library',
    giver: 'Vikram',
    desc: 'Will you chase solo glory or stand with your squad?',
    reward: 'Two-Sided Friendship Impact',
  },
];

export const LOCATION_INFO = {
  entrance: {
    id: 'entrance',
    name: 'College Entrance',
    short: 'Campus Gate',
    subtitle: 'Stark Industries and Technology',
    timeHint: 'Morning Sunlight',
  },
  classroom: {
    id: 'classroom',
    name: 'Room 101 — Lecture Hall',
    short: 'Classroom',
    subtitle: 'BTech CSE • Section A',
    timeHint: 'Lecture Hours',
  },
  canteen: {
    id: 'canteen',
    name: 'Central Canteen',
    short: 'Canteen',
    subtitle: 'Chai, Samosa & Life Decisions',
    timeHint: 'Golden Afternoon',
  },
  lab: {
    id: 'lab',
    name: 'CS Lab & Library',
    short: 'Lab / Library',
    subtitle: 'Where Semicolons Are Lost',
    timeHint: 'Focus Mode',
  },
  hostel: {
    id: 'hostel',
    name: 'Hostel Room 204',
    short: 'Hostel',
    subtitle: 'B-Block • 2 AM Maggi Zone',
    timeHint: 'Sunset & Night',
  },
};
