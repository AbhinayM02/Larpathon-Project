// Deterministic endings calculated strictly from actual gameplay state

export const ENDINGS = {
  together: {
    id: 'together',
    badge: 'ENDING A',
    title: 'Stronger Together',
    subtitle: 'No one walks out of first semester alone.',
    color: '#34d399',
    gradient: 'from-emerald-500/25 via-teal-500/15 to-cyan-500/10',
    accentBorder: 'border-emerald-400/50',
    quote:
      '"Marks expire after the interview. People who sit beside you at 2 AM before a viva? Those stay."',
    epilogue: [
      'When the Semester 1 results finally pinned to the notice board, nobody stood alone in front of the glass.',
      'Madhur exhaled a breath he had been holding since high school. Even without Rank 1, his hands stopped shaking.',
      'Ashish barely crossed 75% attendance—thanks to a miracle and one very loud wake-up call—and quietly signed up for the campus design club.',
      'Urooj grinned with her internship shortlist while Rohan finally showed everyone the indie game prototype he had been building in secret.',
      'One backlog still lingered on the paper. Four years waited ahead. But for the first time, it didn’t feel scary.',
    ],
  },
  alone: {
    id: 'alone',
    badge: 'ENDING B',
    title: 'Everyone for Themselves',
    subtitle: 'The scoreboard went up. The silence grew louder.',
    color: '#fb7185',
    gradient: 'from-rose-500/25 via-red-500/15 to-slate-800/30',
    accentBorder: 'border-rose-400/50',
    quote:
      '"Engineering doesn’t break you with tough subjects. It breaks you when the corridor feels quiet."',
    epilogue: [
      'The first-semester PDF dropped at midnight. You scrolled straight to your own roll number, closed the tab, and stared at the ceiling fan.',
      'The group chat hadn’t moved in days. Madhur took a front bench alone. Ashish stopped waving from the canteen gate.',
      'Urooj buried herself in résumé templates, and Rohan stayed glued to his headphones in the last row of the lab.',
      'You survived the exams on paper—maybe even beat a few of them—but walking out of the gate felt colder than the morning you arrived.',
      'There are three more years left. Maybe next semester, you’ll ask how they’re doing before checking the marks.',
    ],
  },
  new_beginning: {
    id: 'new_beginning',
    badge: 'ENDING C',
    title: 'A New Beginning',
    subtitle: 'Setbacks hurt. Then they teach you where to look.',
    color: '#fbbf24',
    gradient: 'from-amber-500/25 via-orange-500/15 to-indigo-500/15',
    accentBorder: 'border-amber-400/50',
    quote:
      '"Not every engineering journey is about becoming the topper. Sometimes, it’s about finding your own lane."',
    epilogue: [
      'The notice board wasn’t spotless. A few red lines stared back—reminders of missed lectures, late nights, and wrong guesses.',
      'Nobody pretended it didn’t sting. Ashish laughed a little too fast, Madhur stayed quiet for ten minutes, and then Rohan pulled out a chai tray for everyone.',
      'Over hot cups in the courtyard, the conversation shifted from CGPA to what you actually wanted to build.',
      'You didn’t conquer Semester 1 cleanly. You stumbled, argued, figured out what mattered, and refused to quit.',
      'Four years, one backlog—and a completely new direction waiting on the other side.',
    ],
  },
};

export function computeEnding(state) {
  const { friendships, decisions, stats } = state;
  const avgFriend =
    (friendships.arjun + friendships.karthik + friendships.meera + friendships.rohan) / 4;
  const helpedFriend =
    decisions.breakingPoint === 'help_arjun' || decisions.breakingPoint === 'rally_group';
  const ignoredFriend =
    decisions.breakingPoint === 'ignore' || decisions.breakingPoint === 'focus_self';

  if (avgFriend >= 66 && helpedFriend) {
    return ENDINGS.together;
  }
  if (avgFriend < 50 || (ignoredFriend && avgFriend < 62)) {
    return ENDINGS.alone;
  }
  if (helpedFriend && stats.academics < 55) {
    return ENDINGS.new_beginning;
  }
  if (avgFriend >= 74) {
    return ENDINGS.together;
  }
  return ENDINGS.new_beginning;
}
