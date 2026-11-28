/* Interface text. English strings for text built in app.js.
   Static page text is read from index.html, so only Korean and Spanish
   versions of that text are listed in I18N below. */

const I18N_EN = {
  idleLines: "Ready to move? Press SPIN!|Time for a brain break!|Let's wake up those brains!|Stand up, stretch, and spin!|Who's ready to move?",
  spinLines: "Here we go!|Round and round...|Where will it land?|Get ready!",
  noMatch1: "No activities match.", noMatch2: "Try turning on more filters.",
  noMatchInfo: "No activities match your filters.",
  poolMix: "{n} activities match. With Mix-It-Up that is {c} possible missions.",
  pool: "{n} activities match your filters.",
  needFilters: "Turn on more filters to spin.",
  doIt: "Do it {x}.", doItBang: "Do it {x}!",
  leaderSay: "{n}, you are the leader!", leaderBanner: "Leader: {n}",
  seatedVersion: "Seated version", seatedOption: "Seated option", seated: "Seated",
  grades: "Grades", partner: "Partner", ideaFrom: "Idea from {n}", showsMove: "{n} showing a move",
  start: "Start", pause: "Pause", resume: "Resume", restart: "Restart", getReady: "Get ready...",
  go: "Go!", tenLeft: "Ten seconds left!", greatJob: "Great job! Break complete.",
  freeze: "Freeze!", playBeat: "Play beat", stopBeat: "Stop beat",
  newBadgeSay: "You earned a new badge: {b}!", newBadge: "New badge: {b}",
  cheers: "Great moving!|Brains recharged!|Awesome energy!|You did it!|Ready to learn!",
  minShort: "min",
  goalReached: "Goal reached today!", streakN: "{n}-day streak", streakKeep: "{n}-day goal streak. Keep it going!", spinToStart: "Spin to start today's minutes.",
  goalLine: "Goal {n}", dayNames: "Mon|Tue|Wed|Thu|Fri|Sat|Sun", boardN: "Board {b}: {f} of {p}",
  noLog: "No breaks yet.",
  classNamePrompt: "Class name", keepOneClass: "Keep at least one class.",
  confirmDeleteClass: "Delete {n} and all of its progress?", rosterSaved: "Saved {n} names.",
  confirmClear: "Clear all progress for {n}? This cannot be undone.",
  preset_wake: "Morning wake-up", preset_lunch: "After lunch boost", preset_learn: "Learning boost",
  preset_recess: "After recess calm", preset_test: "Before a test", preset_long: "5-minute break",
  presetSet: "{p} is set. Spinning!",
  keepOneCat: "Keep at least one category.",
  doItBtn: "Do it", delete: "Delete", all: "All", allCats: "All categories",
  libCount: "{n} built-in activities, {m} of yours. Showing {s}.",
  noFound: "No activities found.", noMine: "No custom activities yet. Add one with the form, or import a file.",
  deleted: "Activity deleted.", added: "\"{n}\" added to the wheel.", nothingExport: "Nothing to export yet.",
  imported: "Imported {n} activities.", badFile: "That file could not be read.",
  lvl1: "Calm", lvl2: "Moderate", lvl3: "High energy", noise1: "Quiet", noise2: "Some noise", noise3: "Loud",
  calTitle: "Brain Break Calendar", calNote: "Do the activity of the day at school or at home. Every activity needs no equipment and has a seated option.",
  formTitle: "Invent a Brain Break!", formSub: "Your idea could join our class wheel",
  formName: "Name", formDate: "Date", formAct: "Activity name",
  formCat: "Circle the type of break:", formDraw: "Draw your move:",
  formSteps: "How do we do it? (steps)", formSeat: "How can someone do it while seated?",
  formSafe: "Safety check:", formSafeItems: "No equipment|Fits beside a desk|No lying on the floor|Everyone can join",
  reportTitle: "Class Movement Report", stWeek: "minutes this week", stStreak: "day goal streak", breaksWeek: "breaks this week",
  dailyGoalMin: "daily goal (min)", thMin: "Min", thDate: "Date", goalMet: "Goal met", yes: "Yes",
  topActs: "Most popular activities", badgesTitle: "Badges", leadersWeek: "Breaks led by students",
  reportNote: "Classroom physical activity breaks add active minutes to the school day and support attention and on-task behavior.",
  teacherSign: "Teacher",
  badge_first: "First Break", badgeD_first: "Finish your first break",
  badge_ten: "10 Breaks", badgeD_ten: "Finish 10 breaks",
  badge_fifty: "50 Breaks", badgeD_fifty: "Finish 50 breaks",
  badge_hundred: "100 Minutes", badgeD_hundred: "Move for 100 minutes in total",
  badge_goalDay: "Goal Getter", badgeD_goalDay: "Reach the daily goal",
  badge_streak3: "3-Day Streak", badgeD_streak3: "Reach the goal 3 school days in a row",
  badge_streak5: "5-Day Streak", badgeD_streak5: "Reach the goal 5 school days in a row",
  badge_explorer: "Category Explorer", badgeD_explorer: "Try all 8 categories",
  badge_calm: "Calm Master", badgeD_calm: "Finish 10 Calm Down breaks",
  badge_mix: "Mix Master", badgeD_mix: "Finish 10 Mix-It-Up missions",
  badge_team: "Team Players", badgeD_team: "Finish 10 Partner Play breaks",
  badge_leaders: "Leaders Rise", badgeD_leaders: "10 breaks led by students"
};

// Korean and Spanish text is added in I18N.ko and I18N.es
const I18N = { ko: {}, es: {} };
const CAT_I18N = { ko: {}, es: {} };
const TWIST_I18N = { ko: {}, es: {} };
const ACT_I18N = { ko: {}, es: {} };
