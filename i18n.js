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

/* ================= Korean ================= */
Object.assign(I18N.ko, {
  tagline: "돌리고, 움직이고, 더 잘 배워요.",
  tabSpin: "돌리기", tabLibrary: "활동 목록", tabMine: "내 활동", tabProgress: "기록", tabTeachers: "교사용", tabHelp: "사용법",
  setLang: "언어", setContrast: "고대비", setBigText: "큰 글씨", setMotion: "움직임 줄이기",
  quickLabel: "빠른 시작", spin: "돌리기", minToday: "분 (오늘)", dailyGoal: "하루 목표", minShort: "분",
  chooseBreak: "쉬는 시간 고르기", gradeBand: "학년", all: "전체", k2: "K~2학년", g35: "3~5학년",
  breakLength: "시간", min1: "1분", min2: "2분", min3: "3분", min5: "5분",
  energy: "에너지", any: "모두", wakeUp: "깨우기", getMoving: "움직이기", calmDown: "진정하기",
  voiceCoach: "음성 안내", studentLeader: "학생 리더", mixCombos: "믹스 미션", quietOnly: "조용한 활동만",
  stayInSeats: "자리에 앉아서", allowPartner: "짝 활동 포함", includeMine: "내 활동 포함",
  leaderHint: "리더 모드를 쓰려면 기록 탭에서 학생 이름을 넣어 주세요.", categories: "종류",
  libTitle: "활동 목록", search: "활동 검색...",
  addTitle: "활동 추가하기", addIntro: "우리 반이 좋아하는 활동이나 학생 아이디어를 넣어 보세요. 이 브라우저에 저장되고 돌림판에도 들어가요.",
  fName: "활동 이름", fSteps: "하는 방법", fSeated: "앉아서 하는 방법 (선택)", fCat: "종류",
  lvl1: "차분함", lvl2: "보통", lvl3: "활발함", fNoise: "소리", noise1: "조용함", noise2: "약간 소리", noise3: "시끄러움",
  fGrades: "학년", fSpace: "공간", spaceDesk: "책상 옆", spaceSeat: "자리에서", fBy: "아이디어 낸 사람", fPartner: "짝이 필요해요",
  addBtn: "내 활동에 추가", export: "내보내기", import: "불러오기",
  exportHint: "내보내기로 파일을 저장하면 동료와 나누거나 다른 컴퓨터로 옮길 수 있어요.",
  classLabel: "반", classAdd: "반 추가", classRename: "이름 바꾸기", classDelete: "삭제",
  stWeek: "이번 주 활동 시간(분)", stTotal: "전체 활동 시간(분)", stBreaks: "완료한 쉬는 시간", stStreak: "연속 목표 달성일",
  weekTitle: "이번 주", stickerTitle: "우리 반 스티커판", stickerHint: "쉬는 시간을 끝낼 때마다 별을 하나 받아요. 판을 다 채우면 축하해요!",
  badgesTitle: "배지", rosterTitle: "학생 리더", rosterHint: "한 줄에 한 명씩 이름을 써 주세요. 돌리기 화면에서 학생 리더를 켜면 돌림판이 매번 리더를 뽑아요.",
  rosterSave: "이름 저장", logTitle: "활동 기록", csv: "CSV 내보내기", clearLog: "지우기",
  thDate: "날짜", thActivity: "활동", thMin: "분", thLeader: "리더",
  printTitle: "인쇄 자료", printCardsT: "활동 카드", printCardsD: "모든 활동을 오려 쓰는 카드로, 한 장에 6개씩.",
  printBtn: "인쇄", printCalT: "월간 브레인 브레이크 달력", printCalD: "등교일마다 활동이 하나씩. 가정에도 보내기 좋아요.",
  printFormT: "학생 아이디어 양식", printFormD: "학생이 새로운 브레인 브레이크를 만들고 그려요.",
  printLogT: "학급 활동 보고서", printLogD: "교장 선생님이나 건강 위원회에 낼 이번 주 한 장 요약.",
  crewTitle: "무브 크루를 소개해요", crewText: "코치와 친구 열 명이 여러분을 응원해요. 몸은 저마다 다르게 움직이고, 모든 움직임이 소중해요.",
  showSeated: "앉아서 하는 방법 보기", start: "시작", playBeat: "비트 켜기", readAloud: "읽어 주기", weDidIt: "다 했어요!", spinAgain: "다시 돌리기",
  idleLines: "움직일 준비 됐나요? 돌리기를 눌러요!|브레인 브레이크 시간이에요!|뇌를 깨워 볼까요?|일어나서 쭉 펴고 돌려요!|누가 움직일 준비 됐나요?",
  spinLines: "출발!|빙글빙글...|어디에 멈출까요?|준비하세요!",
  noMatch1: "맞는 활동이 없어요.", noMatch2: "조건을 더 켜 보세요.", noMatchInfo: "조건에 맞는 활동이 없어요.",
  poolMix: "활동 {n}개가 맞아요. 믹스 미션까지 하면 {c}가지 미션이에요.", pool: "조건에 맞는 활동 {n}개.",
  needFilters: "돌리려면 조건을 더 켜 주세요.", doIt: "{x} 해 보세요.", doItBang: "{x} 해 보세요!",
  leaderSay: "{n}, 오늘의 리더예요!", leaderBanner: "리더: {n}",
  seatedVersion: "앉아서 하는 버전", seatedOption: "앉아서 하는 방법", seated: "앉아서",
  grades: "학년", partner: "짝 활동", ideaFrom: "{n}의 아이디어", showsMove: "동작을 보여 주는 {n}",
  pause: "잠깐 멈춤", resume: "계속", restart: "다시 시작", getReady: "준비...",
  go: "시작!", tenLeft: "10초 남았어요!", greatJob: "아주 잘했어요! 쉬는 시간 끝.",
  freeze: "얼음!", stopBeat: "비트 끄기",
  newBadgeSay: "새 배지를 받았어요: {b}!", newBadge: "새 배지: {b}",
  cheers: "정말 잘 움직였어요!|뇌가 충전됐어요!|에너지 최고!|해냈어요!|이제 공부할 준비 완료!",
  goalReached: "오늘 목표 달성!", streakN: "{n}일 연속", streakKeep: "{n}일 연속 목표 달성. 계속 가 봐요!", spinToStart: "돌려서 오늘의 활동을 시작해요.",
  goalLine: "목표 {n}", dayNames: "월|화|수|목|금|토|일", boardN: "{b}번째 판: {p}개 중 {f}개",
  noLog: "아직 기록이 없어요.", classNamePrompt: "반 이름", keepOneClass: "반은 최소 하나 있어야 해요.",
  confirmDeleteClass: "{n}과(와) 모든 기록을 지울까요?", rosterSaved: "이름 {n}개를 저장했어요.",
  confirmClear: "{n}의 모든 기록을 지울까요? 되돌릴 수 없어요.",
  preset_wake: "아침 깨우기", preset_lunch: "점심 후 힘내기", preset_learn: "공부하며 움직이기",
  preset_recess: "쉬는 시간 후 진정", preset_test: "시험 전", preset_long: "5분 브레이크",
  presetSet: "{p} 설정 완료. 돌려요!", keepOneCat: "종류는 최소 하나 있어야 해요.",
  doItBtn: "해 보기", delete: "삭제", allCats: "모든 종류",
  libCount: "기본 활동 {n}개, 내 활동 {m}개. {s}개를 보여 줘요.",
  noFound: "찾는 활동이 없어요.", noMine: "아직 내 활동이 없어요. 왼쪽 양식으로 추가하거나 파일을 불러오세요.",
  deleted: "활동을 지웠어요.", added: "\"{n}\"을(를) 돌림판에 넣었어요.", nothingExport: "아직 내보낼 활동이 없어요.",
  imported: "활동 {n}개를 불러왔어요.", badFile: "그 파일은 읽을 수 없어요.",
  calTitle: "브레인 브레이크 달력", calNote: "오늘의 활동을 학교나 집에서 해 보세요. 모든 활동은 도구가 필요 없고 앉아서 하는 방법도 있어요.",
  formTitle: "브레인 브레이크를 만들어요!", formSub: "내 아이디어가 우리 반 돌림판에 들어갈 수 있어요",
  formName: "이름", formDate: "날짜", formAct: "활동 이름", formCat: "어떤 종류인지 동그라미 하세요:", formDraw: "동작을 그려 보세요:",
  formSteps: "어떻게 하나요? (순서)", formSeat: "앉아서는 어떻게 할 수 있나요?",
  formSafe: "안전 확인:", formSafeItems: "도구 없음|책상 옆에서 가능|바닥에 눕지 않음|모두 함께 가능",
  reportTitle: "학급 신체활동 보고서", breaksWeek: "이번 주 쉬는 시간 수", dailyGoalMin: "하루 목표(분)",
  goalMet: "목표 달성", yes: "예", topActs: "인기 활동", leadersWeek: "학생이 이끈 쉬는 시간",
  reportNote: "교실 신체활동 시간은 하루 활동 시간을 늘려 주고 집중력과 수업 태도에 도움이 됩니다.", teacherSign: "담임 교사",
  badge_first: "첫 쉬는 시간", badgeD_first: "첫 쉬는 시간 끝내기", badge_ten: "10번 달성", badgeD_ten: "쉬는 시간 10번 끝내기",
  badge_fifty: "50번 달성", badgeD_fifty: "쉬는 시간 50번 끝내기", badge_hundred: "100분 달성", badgeD_hundred: "모두 합쳐 100분 움직이기",
  badge_goalDay: "목표 달성왕", badgeD_goalDay: "하루 목표 채우기", badge_streak3: "3일 연속", badgeD_streak3: "등교일 3일 연속 목표 달성",
  badge_streak5: "5일 연속", badgeD_streak5: "등교일 5일 연속 목표 달성", badge_explorer: "탐험가", badgeD_explorer: "8가지 종류 모두 해 보기",
  badge_calm: "차분함의 달인", badgeD_calm: "진정하기 10번 끝내기", badge_mix: "믹스의 달인", badgeD_mix: "믹스 미션 10번 끝내기",
  badge_team: "최고의 팀", badgeD_team: "짝 활동 10번 끝내기", badge_leaders: "리더 탄생", badgeD_leaders: "학생이 이끈 쉬는 시간 10번",
  teachBody: `<h2>왜 교실 움직임 쉬는 시간이 필요할까요?</h2>
<p>수업 중 짧게 몸을 움직이면 하루 권장 신체활동 60분에 가까워지고, 집중력과 수업 태도에도 도움이 될 수 있어요. 수업 시간을 크게 줄이지 않고 활동을 더할 수 있는 현실적인 방법입니다.</p>
<ul>
<li><strong>활동 시간.</strong> 미국 아동·청소년 중 하루 60분 이상 신체활동을 하는 비율은 3분의 1이 안 되며, 학교는 이 차이를 줄일 핵심 장소입니다 (CDC, 2018).</li>
<li><strong>집중과 태도.</strong> 교실 신체활동은 집중력과 과제 집중 행동을 높이고 꼼지락거림 같은 방해 행동을 줄일 수 있습니다 (CDC, Classroom Physical Activity).</li>
<li><strong>학습.</strong> 교실 활동 쉬는 시간을 포함한 신체활동은 더 나은 학업 성취와 관련이 있습니다 (CDC, Classroom Physical Activity).</li>
<li><strong>권장 전략.</strong> 미국 지역사회예방서비스 태스크포스는 초등학생의 신체활동을 늘리기 위해 교실 신체활동 쉬는 시간을 권장합니다. 검토된 연구에서는 연수를 받은 교사가 4~10분짜리 쉬는 시간을 하루 1~3번 이끌었습니다 (The Community Guide, 2021).</li>
</ul>
<h2>브레인 브레이크와 CSPAP</h2>
<p>종합 학교 신체활동 프로그램(CSPAP)은 체육 수업, 학교 일과 중 신체활동, 등교 전·방과후 신체활동, 교직원 참여, 가족·지역사회 참여의 다섯 부분으로 이루어집니다. Brain Break Roulette는 <strong>학교 일과 중 신체활동</strong>을 돕고, 학급 기록으로 학생들이 매일 몇 분 움직였는지 간단히 보여 줍니다.</p>
<p>브레인 브레이크로 CSPAP를 만드는 아이디어:</p>
<ul>
<li>교직원 회의에서 학급 기록을 나누고 학교 전체 하루 목표를 정해요.</li>
<li>체육 선생님께 매달 새로운 공부하며 움직이기 활동을 하나씩 가르쳐 달라고 부탁해요.</li>
<li>월간 달력을 인쇄해 가정으로 보내 가족이 함께 해 보게 해요.</li>
<li>학생 리더가 쉬는 시간을 이끌게 해서 주인 의식과 리더십을 길러요.</li>
</ul>
<h2>잘 운영하는 팁</h2>
<ul>
<li>하루 1~3번, 4~10분 정도의 쉬는 시간을 목표로 하세요. 5분 길이를 고르거나 두세 번 연달아 돌리면 됩니다.</li>
<li>첫 쉬는 시간 전에 멈추는 신호와 자리로 돌아가는 방법을 가르쳐 주세요.</li>
<li>선택권을 주세요. 어떤 학생이든 앉아서 하는 방법을 쓸 수 있어요.</li>
<li>집중해야 하는 수업이나 시험 전에는 진정하기 활동으로 마무리하세요.</li>
</ul>
<h3>참고 문헌</h3>
<ul class="refs">
<li>Centers for Disease Control and Prevention. (2018). <em>Strategies for classroom physical activity in schools</em>. U.S. Department of Health and Human Services.</li>
<li>Centers for Disease Control and Prevention. (n.d.). <em>Classroom physical activity</em>. https://www.cdc.gov/physical-activity-education/classroom-pa/</li>
<li>Community Preventive Services Task Force. (2021). <em>Physical activity: Classroom-based physical activity break interventions</em>. The Community Guide.</li>
<li>Centers for Disease Control and Prevention. (2013). <em>Comprehensive school physical activity programs: A guide for schools</em>. U.S. Department of Health and Human Services.</li>
</ul>`,
  helpBody: `<h2>Brain Break Roulette 사용법</h2>
<ol class="help-steps">
<li><strong>쉬는 시간 정하기.</strong> 빠른 시작 버튼을 누르거나 학년, 시간, 에너지를 직접 골라요.</li>
<li><strong>돌리기.</strong> 돌리기 버튼(또는 스페이스 바)을 누르면 조건에 맞는 활동이 뽑혀요.</li>
<li><strong>듣고 움직이기.</strong> 음성 안내가 미션을 읽고, 3, 2, 1을 세고, 끝나면 칭찬해 줘요. 카드 속 캐릭터도 함께 움직여요. 리듬 활동에는 비트가 나오고, 얼음 땡 댄스는 비트가 갑자기 멈춰요.</li>
<li><strong>기록 보기.</strong> 끝낸 쉬는 시간은 기록 탭의 우리 반에 저장돼요. 주간 그래프, 스티커판, 배지, 내보낼 수 있는 기록이 있어요.</li>
<li><strong>리더 나누기.</strong> 기록 탭에 학생 이름을 넣고 학생 리더를 켜면 돌림판이 매번 리더를 뽑아요.</li>
<li><strong>우리 반만의 활동.</strong> 내 활동에서 반이나 학생 아이디어를 추가하고, 교사용 탭에서 카드, 달력, 아이디어 양식을 인쇄해요.</li>
</ol>
<h3>믹스 미션</h3>
<p>믹스 미션을 켜면 "아주 느린 슬로모션으로", "달 위의 우주인처럼" 같은 변형이 붙어요. 변형은 안전한 종류에만 붙어요.</p>
<h3>모든 학생이 함께</h3>
<p>모든 활동에는 앉아서 하는 방법이 있어요. 미션 카드에서 앉아서 하는 방법 보기를 켜거나, 자리에 앉아서를 켜면 모든 미션이 앉아서 하는 버전으로 나와요. 설정에서 고대비, 큰 글씨, 움직임 줄이기, 언어(영어, 한국어, 스페인어)를 고를 수 있어요.</p>
<h3>안전</h3>
<ul>
<li>모든 활동은 도구 없이 책상 옆 공간에서 해요. 바닥에 눕지 않아요.</li>
<li>활발한 활동 전에는 의자를 넣고 통로의 가방을 치워요.</li>
<li>책상 팔굽혀펴기와 책상 플랭크는 넘어지거나 밀리지 않는 튼튼한 책상에서 해요.</li>
<li>학생은 언제든 앉아서 하는 방법이나 더 가벼운 방법을 고를 수 있어요.</li>
</ul>
<h3>오프라인 사용</h3>
<p>한 번 들어온 뒤에는 인터넷 없이도 열려요. 휴대폰이나 크롬북에서는 홈 화면에 앱처럼 추가할 수도 있어요.</p>
<h3>단축키</h3>
<p><kbd>Space</kbd> 돌리기 또는 시작/멈춤 &nbsp; <kbd>Esc</kbd> 미션 닫기 &nbsp; <kbd>F</kbd> 전체 화면</p>`
});
CAT_I18N.ko = { energy: "에너지 충전", strength: "튼튼한 몸", balance: "균형", stretch: "스트레칭과 요가", rhythm: "리듬과 춤", academic: "공부하며 움직이기", calm: "진정하기", team: "짝 활동" };
TWIST_I18N.ko = {
  slow: "아주 느린 슬로모션으로", fast: "안전하게 최대한 빠르게", giant: "아주 크게", tiny: "아주 작게", silent: "소리 하나 없이",
  back: "20부터 거꾸로 세면서", abc: "알파벳을 속삭이면서", eyes: "눈을 감고", smile: "가장 크게 웃으면서", arms: "팔을 높이 든 채로",
  robot: "로봇처럼", moon: "달 위의 우주인처럼", hero: "슈퍼히어로처럼", penguin: "펭귄처럼", frog: "개구리처럼", ninja: "살금살금 닌자처럼",
  dino: "공룡처럼", jelly: "둥둥 떠다니는 해파리처럼", rock: "록스타처럼", sloth: "졸린 나무늘보처럼", flake: "흩날리는 눈송이처럼", chef: "바쁜 요리사처럼"
};
ACT_I18N.ko = {
  en01: ["제자리 달리기", "책상 옆에서 제자리 달리기를 해요. 무릎을 들고 팔을 힘차게 흔들어요.", "똑바로 앉아서 팔을 빠르게 흔들며 발을 굴러요."],
  en02: ["팔벌려뛰기", "팔을 위로 올리며 다리를 벌려 뛰고, 다시 모아요.", "팔을 위아래로 흔들며 발을 벌렸다 모아요."],
  en03: ["스피드 스케이터", "한 발로 착지하며 옆으로 가볍게 뛰고, 스케이트 선수처럼 팔을 흔들어요.", "몸을 좌우로 기울이며 스케이트 선수처럼 팔을 흔들어요."],
  en04: ["크로스 크롤", "제자리 걸음을 하며 반대쪽 손이나 팔꿈치로 무릎을 터치해요.", "무릎을 하나씩 들고 반대쪽 손으로 터치해요."],
  en05: ["로켓 발사", "낮게 웅크리고 3부터 세다가 천장을 향해 뛰어올라요.", "작게 웅크렸다가 셋을 세고 두 팔을 하늘로 쭉 뻗어요."],
  en06: ["펀치 연타", "발끝으로 통통 뛰며 가슴 앞에서 작고 빠르게 펀치를 해요.", "가슴 앞에서 작고 빠르게 펀치를 해요."],
  en07: ["박수 점프", "팔벌려뛰기를 하되 머리 위가 아니라 앞에서 박수를 쳐요.", "팔을 넓게 벌렸다가 앞에서 박수 치기를 반복해요."],
  en08: ["스키 점프", "발을 모은 채 상상의 선을 넘어 좌우로 뛰어요.", "무릎을 붙이고 두 발을 좌우로 흔들어요."],
  en09: ["빠른 발 얼음", "제자리에서 아주 작고 빠르게 발을 굴러요. 리더가 얼음이라고 하면 동상처럼 멈춰요.", "발을 최대한 빠르게 구르다가 신호에 멈춰요."],
  en10: ["상상 줄넘기", "상상의 줄을 돌리며 줄이 발밑을 지날 때마다 작게 뛰어요.", "줄을 돌리듯 손목을 돌리며 발뒤꿈치를 통통 들어요."],
  st01: ["의자 스쿼트", "의자 앞에 서서 거의 닿을 만큼 앉았다가 다시 쭉 일어서요.", "의자 끝으로 나와 거의 일어설 만큼 밀어 올려요."],
  st02: ["책상 팔굽혀펴기", "튼튼한 책상 끝에 손을 짚고 발을 뒤로 뺀 뒤 팔을 굽혔다 펴요.", "손바닥을 힘껏 맞대고, 벽을 밀듯 앞으로 밀어요."],
  st03: ["까치발 들기", "발끝으로 올라가 잠깐 멈췄다가 천천히 발뒤꿈치를 내려요.", "발끝은 바닥에 두고 발뒤꿈치를 올렸다 내려요."],
  st04: ["팔 돌리기", "팔을 옆으로 쭉 펴고 작은 원을 그려요. 그다음 반대 방향으로 돌려요.", "자리에서 똑같이 해요."],
  st05: ["제자리 런지", "한 발을 뒤로 빼고 두 무릎을 굽혀요. 일어나서 다리를 바꿔요.", "한쪽 다리를 앞으로 쭉 펴서 3초 버티고 바꿔요."],
  st06: ["투명 의자", "투명 의자에 앉은 것처럼 무릎을 굽히고 10초 버텨요. 쉬었다가 다시 해요.", "두 발을 바닥에서 살짝 들고 5초 버텨요."],
  st07: ["슈퍼히어로 들기", "주먹을 어깨에 두고 자동차를 들어 올리듯 머리 위로 쭉 밀어요.", "자리에서 똑같이 해요."],
  st08: ["앉아서 다리 들기", "똑바로 앉아 한쪽 다리를 펴서 5초 들고 있어요. 다리를 바꿔요.", "자리에서 똑같이 해요."],
  st09: ["책상 플랭크", "튼튼한 책상 끝에 손을 짚고 몸이 판자처럼 곧아질 때까지 발을 뒤로 걸어가요. 버텨요.", "똑바로 앉아 배에 힘을 주고 10초 버텨요."],
  st10: ["스모 스쿼트", "발을 넓게 벌리고 발끝을 바깥으로 해요. 낮게 앉았다가 일어나요.", "무릎을 넓게 벌리고 손으로 누르며 허리를 펴요."],
  ba01: ["플라밍고 서기", "한 발로 서고 다른 발은 발목에 대요. 버틴 뒤 바꿔요.", "한 발을 바닥에서 들고 가만히 있다가 바꿔요."],
  ba02: ["비행기", "한 발로 서서 팔을 날개처럼 펴고, 뒷다리를 들며 앞으로 기울여요.", "팔을 날개처럼 펴고 천천히 좌우로 기울여요."],
  ba03: ["시계 터치", "한 발로 서서 다른 발로 상상의 시계 12시, 3시, 6시를 터치해요.", "앞쪽 바닥에 한 발로 12시, 3시, 6시를 터치해요."],
  ba04: ["외줄 타기", "책상 옆 상상의 선 위를 발뒤꿈치와 발끝을 붙여 앞으로 4걸음, 뒤로 4걸음 걸어요.", "앉은 채로 바닥에서 발뒤꿈치와 발끝을 붙여 걸어요."],
  ba05: ["황새 차기", "한 발로 균형을 잡고 다른 다리를 앞, 옆, 뒤로 천천히 차요.", "한쪽 다리를 앞과 옆으로 천천히 차고 바꿔요."],
  ba06: ["행진 얼음", "제자리 행진을 해요. 리더가 얼음이라고 하면 다음 행진까지 한 발로 서요.", "발로 행진하다가 얼음이면 한 발을 들고 있어요."],
  ba07: ["까치발 탑", "발끝으로 서서 팔을 높이 뻗고 탑처럼 10초 동안 가만히 있어요.", "팔을 높이 뻗고 발뒤꿈치를 든 채 가만히 있어요."],
  ba08: ["무릎 안고 균형", "한쪽 무릎을 가슴 쪽으로 당겨 안고 균형을 잡아요. 다리를 바꿔요.", "한쪽 무릎을 가슴 쪽으로 안고 허리를 펴요. 바꿔요."],
  ba09: ["별 균형", "한 발로 서서 팔과 다른 다리를 별처럼 넓게 펴요.", "팔을 넓게 펴고 한쪽 다리를 옆으로 들어요."],
  ba10: ["지구 돌리기", "한 발로 서서 상상의 공을 허리 둘레로 세 번 돌려요. 발을 바꿔요.", "한 발을 들고 상상의 공을 허리 둘레로 돌려요."],
  sy01: ["하늘 닿기", "두 팔을 높이 뻗고 과일을 따듯 한 손씩 더 높이 뻗어요.", "자리에서 똑같이 해요."],
  sy02: ["나무 자세", "한 발로 서고 다른 발을 발목이나 종아리에 대요. 손을 모으고 나뭇가지를 위로 키워요.", "손을 모으고 천천히 머리 위로 키워요."],
  sy03: ["무지개 스트레칭", "한 팔을 머리 위로 올리고 옆으로 기울여 무지개를 만들어요. 반대쪽도 해요.", "자리에서 똑같이 해요."],
  sy04: ["어깨 돌리기", "어깨를 위, 뒤, 아래로 천천히 돌려요. 그다음 앞으로 돌려요.", "자리에서 똑같이 해요."],
  sy05: ["부드러운 목 스트레칭", "천천히 한쪽 귀를 어깨 쪽으로 기울이고 버텨요. 들어 올리고 반대쪽도 해요.", "자리에서 똑같이 해요."],
  sy06: ["헝겊 인형", "무릎을 살짝 굽히고 앞으로 숙여 팔을 늘어뜨려요. 살살 흔들다가 천천히 올라와요.", "무릎 위로 숙여 팔을 늘어뜨려요."],
  sy07: ["전사 자세", "발을 넓게 벌리고 앞무릎을 굽혀 팔을 힘차게 뻗어요. 반대쪽도 해요.", "팔을 옆으로 힘차게 뻗고 한 손 끝을 바라봐요."],
  sy08: ["글씨 쓴 손 스트레칭", "손가락을 쫙 펴고, 주먹을 쥐고, 손가락을 꼼지락거려요. 손목을 살살 돌려요.", "자리에서 똑같이 해요."],
  sy09: ["앉아서 몸 비틀기", "똑바로 앉아 의자 등받이를 잡고 살살 몸을 돌려 뒤를 봐요. 반대쪽도 해요.", "자리에서 똑같이 해요."],
  sy10: ["서서 허벅지 스트레칭", "책상을 잡고 한쪽 무릎을 굽혀 발을 뒤에서 잡아요. 다리를 바꿔요.", "한 발을 의자 밑으로 밀어 넣고 늘어나는 느낌을 느껴요. 바꿔요."],
  rd01: ["따라 박수", "리더가 박수와 발 구르기로 짧은 리듬을 만들면 모두 따라 해요. 점점 어렵게 해요.", "박수와 무릎 치기로 따라 해요."],
  rd02: ["몸 비트", "무릎 두 번, 박수 두 번, 손가락 튕기기 두 번. 반복하며 빨라져요.", "자리에서 똑같이 해요."],
  rd03: ["얼음 땡 댄스", "비트가 나오는 동안 책상 옆에서 춤춰요. 멈추면 웃긴 자세로 얼음!", "팔과 머리로 춤추다가 비트가 멈추면 얼음!"],
  rd04: ["지휘자", "한 명이 지휘자가 되고 모두 지휘자의 팔 동작을 비트에 맞춰 따라 해요.", "자리에서 똑같이 해요."],
  rd05: ["비트에 맞춰 행진", "비트에 맞춰 제자리 행진을 해요. 빨라지면 빠르게, 느려지면 느리게.", "비트에 맞춰 발을 구르고 팔을 흔들어요."],
  rd06: ["로봇 댄스", "비트에 맞춰 딱딱한 로봇 동작으로만 움직여요. 팔, 머리, 다리 순서로.", "팔과 머리를 딱딱한 로봇처럼 움직여요."],
  rd07: ["디스코 포인트", "몸을 가로질러 위를 가리켰다가 엉덩이 아래로 내려요. 8박마다 손을 바꿔요.", "자리에서 똑같이 해요."],
  rd08: ["흔들기 카운트다운", "오른손 8번, 왼손, 오른발, 왼발 순서로 흔들어요. 4, 2, 1번으로 반복해요.", "다 같이 숫자를 세며 손발을 하나씩 흔들어요."],
  rd09: ["바다 물결", "비트에 맞춰 팔로 크고 부드러운 물결을 위아래로 만들어요.", "자리에서 똑같이 해요."],
  rd10: ["스텝 터치 박수", "오른쪽으로 한 걸음, 왼발을 모으고 박수. 왼쪽으로 한 걸음, 모으고 박수.", "한 발씩 밖으로 탭하며 박수 쳐요."],
  ml01: ["뛰어 세기", "2씩, 5씩, 10씩 다 같이 세면서 숫자마다 한 번씩 뛰어요.", "숫자마다 박수를 한 번씩 쳐요."],
  ml02: ["글자 모양 철자", "단어의 철자를 말해요. 키 큰 글자(b, d, h, l)는 손을 위로, 작은 글자는 허리에, 꼬리 글자(g, p, y)는 무릎을 터치해요.", "자리에서 똑같이 해요."],
  ml03: ["O X 동작", "리더가 사실을 말해요. 맞으면 점프, 틀리면 쪼그려 앉아요.", "맞으면 팔을 위로, 틀리면 팔로 X를 만들어요."],
  ml04: ["몸으로 도형", "몸으로 동그라미, 세모, 직선, 네모를 만들어요.", "팔과 손으로 도형을 만들어요."],
  ml05: ["배수 런지", "1부터 30까지 세요. 3의 배수에는 런지, 나머지 숫자에는 박수를 쳐요.", "다 같이 세며 3의 배수마다 팔을 높이 들어요."],
  ml06: ["낱말 몸짓 퀴즈", "온몸으로 낱말을 표현하면 친구들이 맞혀요.", "팔, 손, 표정으로 낱말을 표현해요."],
  ml07: ["수직선 점프", "작게 앞으로 뛰면 더하기, 뒤로 뛰면 빼기로 문제를 풀어요.", "발을 앞으로 탭하면 더하기, 뒤로 탭하면 빼기."],
  ml08: ["나침반 돌기", "리더가 동, 서, 남, 북을 외치면 그쪽으로 돌아 가리켜요. 사이 방향도 도전해요.", "외친 방향을 손으로 가리켜요."],
  ml09: ["음절 쿵쿵", "단어를 말하며 음절마다 발을 한 번씩 굴러요. 점점 긴 단어로 해요.", "음절마다 박수나 무릎 치기를 해요."],
  ml10: ["물의 순환 동작", "증발: 팔을 높이 들고 일어나요. 응결: 팔을 모아 안아요. 강수: 손가락을 꼼지락거리며 내려요. 모임: 팔로 낮게 쓸어요.", "자리에서 똑같이 해요."],
  cd01: ["풍선 호흡", "배에 손을 얹어요. 4를 세며 들이마셔 풍선을 채우고, 4를 세며 내쉬어 바람을 빼요.", "자리에서 똑같이 해요."],
  cd02: ["다섯 손가락 호흡", "들이마시며 손가락을 따라 올라가고, 내쉬며 내려와요.", "자리에서 똑같이 해요."],
  cd03: ["슬로모션 걷기", "아주 느린 슬로모션으로 제자리 걷기를 해요. 발을 최대한 천천히 들어요.", "발과 팔을 아주 천천히 들어요."],
  cd04: ["꽉 쥐었다 풀기", "주먹을 5초 동안 꽉 쥐었다가 풀어요. 그다음 어깨, 얼굴도 해요.", "자리에서 똑같이 해요."],
  cd05: ["불가사리와 씨앗", "들이마시며 불가사리처럼 넓게 펴고, 내쉬며 씨앗처럼 작게 웅크려요.", "들이마시며 팔을 넓게, 내쉬며 나를 꼭 안아요."],
  cd06: ["흔들고 멈추기", "10초 동안 몸을 살살 흔든 뒤 완전히 멈추고 심장 소리를 느껴요.", "손과 팔을 흔든 뒤 완전히 가만히 앉아요."],
  cd07: ["꽃과 촛불", "상상의 꽃을 들고 천천히 향기를 맡아요. 그다음 상상의 촛불을 천천히 불어요.", "자리에서 똑같이 해요."],
  cd08: ["손바닥 누르기", "손바닥을 5초 동안 최대한 세게 맞대었다가 힘을 빼요. 3번 해요.", "자리에서 똑같이 해요."],
  cd09: ["누운 8자", "엄지를 내밀고 공중에 크게 누운 8자를 천천히 그려요. 눈으로 따라가요.", "자리에서 똑같이 해요."],
  cd10: ["녹는 눈사람", "눈사람처럼 키 크게 섰다가 조금씩 천천히 녹아내려요. 천천히 다시 쌓아 올려요.", "똑바로 앉았다가 천천히 무너지고, 천천히 다시 앉아요."],
  pp01: ["거울아 거울아", "짝과 마주 봐요. 한 명이 천천히 움직이면 다른 한 명이 거울처럼 따라 해요. 역할을 바꿔요.", "팔과 얼굴로 거울 동작을 해요."],
  pp02: ["하이파이브 패턴", "짝과 위로, 아래로, 옆으로, 두 손으로 하이파이브해요. 나만의 패턴을 만들어요.", "자리에서 똑같이 해요."],
  pp03: ["몸으로 가위바위보", "온몸으로 해요. 바위: 낮게 웅크리기. 보: 넓게 별 모양. 가위: 팔을 엇갈리고 런지.", "바위: 주먹 모으기. 보: 팔 넓게. 가위: 팔 엇갈리기."],
  pp04: ["짝 박수 놀이", "짝과 마주 보고 박수, 엇갈려 박수, 두 손 박수를 반복해요. 점점 빠르게.", "자리에서 똑같이 해요."],
  pp05: ["대장 따라 하기", "모둠에서 대장이 제자리 동작을 하면 모두 따라 해요. 20초마다 대장을 바꿔요.", "팔과 상체 동작으로 이끌고 따라 해요."],
  pp06: ["짝 균형", "짝과 마주 보고 손바닥을 살짝 맞댄 채 둘 다 한 발을 들어요. 얼마나 버티는지 세요.", "짝과 손바닥을 맞대고 둘 다 한 발을 바닥에서 들어요."],
  pp07: ["줄 파도", "줄이나 모둠을 따라 경기장 파도타기를 해요. 내 차례에 일어나 팔을 들어요.", "파도가 오면 팔을 높이 들어요."],
  pp08: ["내 동상 따라 하기", "한 명이 동상 자세를 만들면 짝이 똑같이 따라 해요. 바꿔서 더 어렵게 해요.", "팔, 손, 표정으로 동상 자세를 만들어요."],
  pp09: ["20까지 세기 도전", "짝과 번갈아 20까지 세요. A는 홀수에 점프, B는 짝수에 쪼그려 앉기.", "A는 홀수에 박수, B는 짝수에 무릎 치기."],
  pp10: ["허공 그림 맞히기", "팔 전체로 허공에 큰 글자, 숫자, 도형을 그려요. 짝이 맞혀요.", "자리에서 똑같이 해요."]
};

/* ================= Spanish ================= */
Object.assign(I18N.es, {
  tagline: "Gira. Muévete. Aprende mejor.",
  tabSpin: "Girar", tabLibrary: "Actividades", tabMine: "Mis actividades", tabProgress: "Progreso", tabTeachers: "Para maestros", tabHelp: "Cómo usar",
  setLang: "Idioma", setContrast: "Alto contraste", setBigText: "Letra grande", setMotion: "Reducir movimiento",
  quickLabel: "Inicio rápido", spin: "GIRAR", minToday: "min hoy", dailyGoal: "Meta diaria", minShort: "min",
  chooseBreak: "Elige tu pausa", gradeBand: "Grados", all: "Todos", k2: "K a 2", g35: "3 a 5",
  breakLength: "Duración", min1: "1 min", min2: "2 min", min3: "3 min", min5: "5 min",
  energy: "Energía", any: "Todas", wakeUp: "Despertar", getMoving: "Moverse", calmDown: "Calmarse",
  voiceCoach: "Entrenador de voz", studentLeader: "Líder estudiantil", mixCombos: "Combos Mezcla", quietOnly: "Solo silenciosas",
  stayInSeats: "En los asientos", allowPartner: "Incluir juego en parejas", includeMine: "Incluir mis actividades",
  leaderHint: "Agrega nombres en la pestaña Progreso para usar el modo líder.", categories: "Categorías",
  libTitle: "Biblioteca de actividades", search: "Buscar actividades...",
  addTitle: "Agregar una actividad", addIntro: "Agrega las favoritas de tu clase o ideas de estudiantes. Se guardan en este navegador y se suman a la ruleta.",
  fName: "Nombre de la actividad", fSteps: "Qué hacer", fSeated: "Opción sentada (opcional)", fCat: "Categoría",
  lvl1: "Tranquila", lvl2: "Moderada", lvl3: "Mucha energía", fNoise: "Ruido", noise1: "Silenciosa", noise2: "Algo de ruido", noise3: "Ruidosa",
  fGrades: "Grados", fSpace: "Espacio", spaceDesk: "Junto al pupitre", spaceSeat: "En el asiento", fBy: "Idea de", fPartner: "Necesita pareja",
  addBtn: "Agregar a mis actividades", export: "Exportar", import: "Importar",
  exportHint: "Exporta un archivo para compartir con colegas o pasar a otra computadora.",
  classLabel: "Clase", classAdd: "Agregar clase", classRename: "Renombrar", classDelete: "Eliminar",
  stWeek: "minutos esta semana", stTotal: "minutos en total", stBreaks: "pausas hechas", stStreak: "días seguidos con meta",
  weekTitle: "Esta semana", stickerTitle: "Tablero de estrellas", stickerHint: "Cada pausa terminada gana una estrella. ¡Llenen el tablero para celebrar!",
  badgesTitle: "Insignias", rosterTitle: "Líderes estudiantiles", rosterHint: "Un nombre por línea. Activa Líder estudiantil en Girar y la ruleta elige quién dirige cada pausa.",
  rosterSave: "Guardar nombres", logTitle: "Registro de pausas", csv: "Exportar CSV", clearLog: "Borrar",
  thDate: "Fecha", thActivity: "Actividad", thMin: "Min", thLeader: "Líder",
  printTitle: "Para imprimir", printCardsT: "Tarjetas de actividades", printCardsD: "Todas las actividades en tarjetas para recortar, 6 por página.",
  printBtn: "Imprimir", printCalT: "Calendario mensual de pausas", printCalD: "Una actividad para cada día de clase. Ideal para las familias.",
  printFormT: "Hoja de ideas", printFormD: "Los estudiantes inventan y dibujan una pausa nueva.",
  printLogT: "Informe de movimiento", printLogD: "Resumen de una página de esta semana para la dirección o el equipo de bienestar.",
  crewTitle: "Conoce al Move Crew", crewText: "Diez entrenadores y compañeros animan a tu clase. Cada cuerpo se mueve a su manera, y cada manera cuenta.",
  showSeated: "Ver opción sentada", start: "Empezar", playBeat: "Poner ritmo", readAloud: "Leer en voz alta", weDidIt: "¡Lo logramos!", spinAgain: "Girar otra vez",
  idleLines: "¿Listos para moverse? ¡Presiona GIRAR!|¡Hora de una pausa activa!|¡A despertar el cerebro!|¡Levántate, estírate y gira!|¿Quién está listo para moverse?",
  spinLines: "¡Allá vamos!|Gira y gira...|¿Dónde parará?|¡Prepárense!",
  noMatch1: "Ninguna actividad coincide.", noMatch2: "Activa más filtros.", noMatchInfo: "Ninguna actividad coincide con tus filtros.",
  poolMix: "{n} actividades coinciden. Con Mezcla hay {c} misiones posibles.", pool: "{n} actividades coinciden con tus filtros.",
  needFilters: "Activa más filtros para girar.", doIt: "Hazlo {x}.", doItBang: "¡Hazlo {x}!",
  leaderSay: "¡{n}, eres el líder!", leaderBanner: "Líder: {n}",
  seatedVersion: "Versión sentada", seatedOption: "Opción sentada", seated: "Sentado",
  grades: "Grados", partner: "En pareja", ideaFrom: "Idea de {n}", showsMove: "{n} muestra un movimiento",
  pause: "Pausa", resume: "Seguir", restart: "Reiniciar", getReady: "Prepárate...",
  go: "¡Ya!", tenLeft: "¡Quedan diez segundos!", greatJob: "¡Muy bien! Pausa terminada.",
  freeze: "¡Congelados!", stopBeat: "Parar ritmo",
  newBadgeSay: "¡Ganaron una insignia nueva: {b}!", newBadge: "Insignia nueva: {b}",
  cheers: "¡Qué buen movimiento!|¡Cerebros recargados!|¡Energía increíble!|¡Lo lograron!|¡Listos para aprender!",
  goalReached: "¡Meta de hoy cumplida!", streakN: "racha de {n} días", streakKeep: "Racha de {n} días con meta. ¡Sigan así!", spinToStart: "Gira para empezar los minutos de hoy.",
  goalLine: "Meta {n}", dayNames: "Lun|Mar|Mié|Jue|Vie|Sáb|Dom", boardN: "Tablero {b}: {f} de {p}",
  noLog: "Todavía no hay pausas.", classNamePrompt: "Nombre de la clase", keepOneClass: "Debe quedar al menos una clase.",
  confirmDeleteClass: "¿Eliminar {n} y todo su progreso?", rosterSaved: "Se guardaron {n} nombres.",
  confirmClear: "¿Borrar todo el progreso de {n}? No se puede deshacer.",
  preset_wake: "Despertar matutino", preset_lunch: "Energía después del almuerzo", preset_learn: "Aprender moviéndose",
  preset_recess: "Calma después del recreo", preset_test: "Antes de un examen", preset_long: "Pausa de 5 minutos",
  presetSet: "{p} listo. ¡A girar!", keepOneCat: "Debe quedar al menos una categoría.",
  doItBtn: "Hacerla", delete: "Eliminar", allCats: "Todas las categorías",
  libCount: "{n} actividades incluidas, {m} tuyas. Se muestran {s}.",
  noFound: "No se encontraron actividades.", noMine: "Aún no hay actividades propias. Agrega una con el formulario o importa un archivo.",
  deleted: "Actividad eliminada.", added: "\"{n}\" se agregó a la ruleta.", nothingExport: "Todavía no hay nada para exportar.",
  imported: "Se importaron {n} actividades.", badFile: "No se pudo leer ese archivo.",
  calTitle: "Calendario de pausas activas", calNote: "Hagan la actividad del día en la escuela o en casa. Ninguna necesita materiales y todas tienen opción sentada.",
  formTitle: "¡Inventa una pausa activa!", formSub: "Tu idea puede entrar en la ruleta de la clase",
  formName: "Nombre", formDate: "Fecha", formAct: "Nombre de la actividad", formCat: "Encierra el tipo de pausa:", formDraw: "Dibuja tu movimiento:",
  formSteps: "¿Cómo se hace? (pasos)", formSeat: "¿Cómo se puede hacer sentado?",
  formSafe: "Revisión de seguridad:", formSafeItems: "Sin materiales|Cabe junto al pupitre|Nadie se acuesta en el piso|Todos pueden participar",
  reportTitle: "Informe de movimiento de la clase", breaksWeek: "pausas esta semana", dailyGoalMin: "meta diaria (min)",
  goalMet: "Meta cumplida", yes: "Sí", topActs: "Actividades más populares", leadersWeek: "Pausas dirigidas por estudiantes",
  reportNote: "Las pausas activas en el aula suman minutos de actividad al día escolar y apoyan la atención y la conducta en la tarea.", teacherSign: "Maestro/a",
  badge_first: "Primera pausa", badgeD_first: "Terminar la primera pausa", badge_ten: "10 pausas", badgeD_ten: "Terminar 10 pausas",
  badge_fifty: "50 pausas", badgeD_fifty: "Terminar 50 pausas", badge_hundred: "100 minutos", badgeD_hundred: "Moverse 100 minutos en total",
  badge_goalDay: "Meta lograda", badgeD_goalDay: "Cumplir la meta diaria", badge_streak3: "Racha de 3 días", badgeD_streak3: "Cumplir la meta 3 días de clase seguidos",
  badge_streak5: "Racha de 5 días", badgeD_streak5: "Cumplir la meta 5 días de clase seguidos", badge_explorer: "Exploradores", badgeD_explorer: "Probar las 8 categorías",
  badge_calm: "Maestros de la calma", badgeD_calm: "Terminar 10 pausas de Calma", badge_mix: "Maestros de la mezcla", badgeD_mix: "Terminar 10 misiones Mezcla",
  badge_team: "Gran equipo", badgeD_team: "Terminar 10 pausas en pareja", badge_leaders: "Nacen líderes", badgeD_leaders: "10 pausas dirigidas por estudiantes",
  teachBody: `<h2>¿Por qué hacer pausas activas en el aula?</h2>
<p>Los ratos cortos de movimiento durante el día escolar ayudan a que los niños se acerquen a los 60 minutos diarios de actividad física recomendados y pueden apoyar la atención y la conducta en la tarea. Son una forma práctica de sumar actividad sin quitar tiempo de enseñanza.</p>
<ul>
<li><strong>Tiempo de actividad.</strong> Menos de un tercio de los niños y adolescentes de EE. UU. hace 60 minutos o más de actividad física al día, y la escuela es un lugar clave para cerrar esa brecha (CDC, 2018).</li>
<li><strong>Atención y conducta.</strong> La actividad física en el aula puede mejorar la concentración y la conducta en la tarea y reducir conductas que interrumpen, como estar inquieto (CDC, Classroom Physical Activity).</li>
<li><strong>Aprendizaje.</strong> La actividad física, incluidas las pausas activas en el aula, se asocia con un mejor rendimiento académico (CDC, Classroom Physical Activity).</li>
<li><strong>Estrategia recomendada.</strong> El Community Preventive Services Task Force recomienda las pausas de actividad física en el aula para aumentar la actividad física de los estudiantes de primaria. En los estudios revisados, maestros capacitados dirigieron pausas de 4 a 10 minutos, de una a tres veces al día (The Community Guide, 2021).</li>
</ul>
<h2>Pausas activas y CSPAP</h2>
<p>Un Programa Integral de Actividad Física Escolar (CSPAP) tiene cinco partes: educación física, actividad física durante la jornada, actividad física antes y después de la escuela, participación del personal y participación de las familias y la comunidad. Brain Break Roulette apoya la <strong>actividad física durante la jornada</strong>, y el registro de la clase muestra cuántos minutos se movieron los estudiantes cada día.</p>
<p>Ideas para construir un CSPAP con pausas activas:</p>
<ul>
<li>Compartan el registro en las reuniones del personal y fijen una meta diaria para toda la escuela.</li>
<li>Inviten al maestro de educación física a enseñar una nueva actividad de Aprender moviéndose cada mes.</li>
<li>Impriman el calendario mensual y envíenlo a casa para que las familias prueben las pausas juntas.</li>
<li>Dejen que líderes estudiantiles dirijan las pausas para fomentar la responsabilidad y el liderazgo.</li>
</ul>
<h2>Consejos</h2>
<ul>
<li>Busquen de una a tres pausas al día de 4 a 10 minutos. Usen la duración de 5 minutos o giren dos o tres veces seguidas.</li>
<li>Enseñen la señal para congelarse y volver a los asientos antes de la primera pausa.</li>
<li>Den opciones: cualquier estudiante puede usar la opción sentada.</li>
<li>Terminen con una actividad tranquila antes de trabajo concentrado o un examen.</li>
</ul>
<h3>Referencias</h3>
<ul class="refs">
<li>Centers for Disease Control and Prevention. (2018). <em>Strategies for classroom physical activity in schools</em>. U.S. Department of Health and Human Services.</li>
<li>Centers for Disease Control and Prevention. (n.d.). <em>Classroom physical activity</em>. https://www.cdc.gov/physical-activity-education/classroom-pa/</li>
<li>Community Preventive Services Task Force. (2021). <em>Physical activity: Classroom-based physical activity break interventions</em>. The Community Guide.</li>
<li>Centers for Disease Control and Prevention. (2013). <em>Comprehensive school physical activity programs: A guide for schools</em>. U.S. Department of Health and Human Services.</li>
</ul>`,
  helpBody: `<h2>Cómo usar Brain Break Roulette</h2>
<ol class="help-steps">
<li><strong>Prepara la pausa.</strong> Toca un botón de Inicio rápido o elige tú mismo los grados, la duración y la energía.</li>
<li><strong>Gira.</strong> Presiona GIRAR (o la barra espaciadora). La ruleta elige una actividad de tu lista filtrada.</li>
<li><strong>Escucha y muévete.</strong> El entrenador de voz lee la misión, cuenta 3, 2, 1 y felicita al final. El personaje de la tarjeta se mueve contigo. Las actividades de ritmo traen música, y el Baile congelado la detiene de sorpresa.</li>
<li><strong>Sigue el progreso.</strong> Las pausas terminadas se guardan en tu clase en la pestaña Progreso: gráfica semanal, tablero de estrellas, insignias y un registro que puedes exportar.</li>
<li><strong>Comparte el liderazgo.</strong> Agrega nombres en Progreso y activa Líder estudiantil. La ruleta elige un líder para cada pausa.</li>
<li><strong>Hazla tuya.</strong> Agrega ideas en Mis actividades e imprime tarjetas, calendarios y hojas de ideas en Para maestros.</li>
</ol>
<h3>Combos Mezcla</h3>
<p>Con Mezcla activado, una misión puede traer un giro como "en súper cámara lenta" o "como un astronauta en la luna". Los giros solo se usan en categorías seguras.</p>
<h3>Todos participan</h3>
<p>Cada actividad tiene una opción sentada. Activa Ver opción sentada en la tarjeta, o activa En los asientos para que todas las misiones muestren su versión sentada. En Ajustes puedes elegir alto contraste, letra grande, reducir movimiento e idioma (inglés, coreano o español).</p>
<h3>Seguridad</h3>
<ul>
<li>Ninguna actividad usa materiales y todas caben junto al pupitre. Nadie se acuesta en el piso.</li>
<li>Metan las sillas y quiten las mochilas de los pasillos antes de las pausas con mucha energía.</li>
<li>Las lagartijas y planchas en el pupitre necesitan un pupitre firme que no se vuelque ni se deslice.</li>
<li>Los estudiantes siempre pueden elegir la opción sentada o una versión más suave.</li>
</ul>
<h3>Funciona sin internet</h3>
<p>Después de la primera visita, el sitio funciona sin conexión. En un teléfono o Chromebook también puedes agregarlo a la pantalla de inicio como una app.</p>
<h3>Atajos de teclado</h3>
<p><kbd>Espacio</kbd> girar o empezar/pausar &nbsp; <kbd>Esc</kbd> cerrar misión &nbsp; <kbd>F</kbd> pantalla completa</p>`
});
CAT_I18N.es = { energy: "Energía", strength: "Cuerpos fuertes", balance: "Equilibrio", stretch: "Estiramiento y yoga", rhythm: "Ritmo y baile", academic: "Aprender moviéndose", calm: "Calma", team: "En pareja" };
TWIST_I18N.es = {
  slow: "en súper cámara lenta", fast: "lo más rápido que puedas con cuidado", giant: "con movimientos gigantes", tiny: "con movimientos diminutos", silent: "sin hacer ni un ruido",
  back: "contando al revés desde 20", abc: "susurrando el abecedario", eyes: "con los ojos cerrados", smile: "con la sonrisa más grande", arms: "con los brazos arriba",
  robot: "como un robot", moon: "como un astronauta en la luna", hero: "como un superhéroe", penguin: "como un pingüino", frog: "como una rana", ninja: "como un ninja sigiloso",
  dino: "como un dinosaurio", jelly: "como una medusa flotando", rock: "como una estrella de rock", sloth: "como un perezoso con sueño", flake: "como un copo de nieve", chef: "como un chef ocupado"
};
ACT_I18N.es = {
  en01: ["Correr en el lugar", "Trota en el lugar junto a tu pupitre. Sube las rodillas y mueve los brazos.", "Siéntate derecho, mueve los brazos rápido y golpea el piso con los pies."],
  en02: ["Saltos de tijera", "Salta abriendo los pies mientras subes los brazos, y vuelve a cerrar.", "Sube y baja los brazos mientras abres y cierras los pies."],
  en03: ["Patinador veloz", "Salta suave de lado a lado, cae en un pie y mueve los brazos como patinador.", "Inclínate de lado a lado y mueve los brazos como patinador."],
  en04: ["Cruce de rodillas", "Marcha en el lugar y toca cada rodilla con la mano o el codo contrario.", "Sube una rodilla a la vez y tócala con la mano contraria."],
  en05: ["Lanzamiento de cohete", "Agáchate, cuenta desde 3 y salta hacia el techo.", "Hazte pequeño, cuenta y lanza los dos brazos hacia arriba."],
  en06: ["Golpes rápidos", "Rebota en las puntas y haz golpes pequeños y rápidos frente al pecho.", "Haz golpes pequeños y rápidos frente al pecho."],
  en07: ["Saltos con aplauso", "Haz saltos de tijera, pero aplaude al frente en vez de arriba.", "Abre los brazos y aplaude al frente, una y otra vez."],
  en08: ["Saltos de esquí", "Con los pies juntos, salta de lado a lado sobre una línea imaginaria.", "Con las rodillas juntas, mueve los dos pies de lado a lado."],
  en09: ["Pies rápidos y congelados", "Da pasitos súper rápidos en el lugar. Cuando el líder diga congelados, quédate como estatua.", "Golpea el piso con los pies lo más rápido posible y congélate con la señal."],
  en10: ["Cuerda imaginaria", "Gira una cuerda imaginaria y da saltitos cada vez que pasa bajo tus pies.", "Gira las muñecas como con una cuerda y rebota los talones."],
  st01: ["Sentadillas con silla", "Párate frente a tu silla. Siéntate hasta casi tocarla y vuelve a pararte.", "Muévete al borde del asiento y empuja hasta casi pararte."],
  st02: ["Lagartijas en el pupitre", "Pon las manos en el borde de un pupitre firme, da pasos hacia atrás y dobla y estira los brazos.", "Junta las palmas con fuerza y empújalas al frente como si empujaras una pared."],
  st03: ["Elevación de talones", "Sube en puntas, espera un momento y baja los talones despacio.", "Sube y baja los talones con las puntas en el piso."],
  st04: ["Círculos con los brazos", "Estira los brazos a los lados y haz círculos pequeños. Luego cambia de dirección.", "Lo mismo, sentado en tu asiento."],
  st05: ["Zancadas en el lugar", "Da un paso atrás y dobla las dos rodillas. Vuelve y cambia de pierna.", "Estira una pierna al frente, sostén 3 segundos y cambia."],
  st06: ["Silla invisible", "Dobla las rodillas como si te sentaras en una silla invisible y sostén 10 segundos. Descansa y repite.", "Levanta un poco los dos pies del piso y sostén 5 segundos."],
  st07: ["Fuerza de superhéroe", "Con los puños en los hombros, empuja hacia arriba como si levantaras un carro.", "Lo mismo, sentado en tu asiento."],
  st08: ["Piernas arriba sentado", "Siéntate derecho, estira una pierna y sostenla 5 segundos. Cambia de pierna.", "Lo mismo, sentado en tu asiento."],
  st09: ["Plancha en el pupitre", "Pon las manos en el borde de un pupitre firme y camina hacia atrás hasta quedar recto como una tabla. Sostén.", "Siéntate derecho, aprieta el abdomen y sostén 10 segundos."],
  st10: ["Sentadilla de sumo", "Abre bien los pies con las puntas hacia afuera. Baja y vuelve a subir.", "Abre las rodillas, apóyate en ellas y siéntate derecho."],
  ba01: ["Postura de flamenco", "Párate en un pie y apoya el otro en el tobillo. Sostén y cambia.", "Levanta un pie del piso, quédate quieto y cambia."],
  ba02: ["Avión", "Párate en un pie, abre los brazos como alas e inclínate mientras sube la pierna de atrás.", "Abre los brazos como alas e inclínate despacio de lado a lado."],
  ba03: ["Toques de reloj", "Párate en un pie. Toca con el otro las 12, las 3 y las 6 de un reloj imaginario.", "Toca con un pie las 12, las 3 y las 6 en el piso frente a ti."],
  ba04: ["Cuerda floja", "Camina talón con punta sobre una línea imaginaria junto al pupitre, 4 pasos adelante y 4 atrás.", "Sentado, camina talón con punta en el piso."],
  ba05: ["Patadas de cigüeña", "Equilíbrate en un pie y patea despacio con la otra pierna al frente, al lado y atrás.", "Patea despacio una pierna al frente y al lado, y cambia."],
  ba06: ["Marchar y congelarse", "Marcha en el lugar. Cuando el líder diga congelados, equilíbrate en un pie hasta la siguiente marcha.", "Marcha con los pies. Al congelarse, sostén un pie en el aire."],
  ba07: ["Torre de puntillas", "Sube en puntas, estira los brazos y quédate quieto como una torre 10 segundos.", "Estira los brazos y sube los talones mientras te quedas quieto."],
  ba08: ["Abrazo de rodilla", "Sube una rodilla al pecho, abrázala y equilíbrate. Cambia de pierna.", "Abraza una rodilla hacia el pecho y siéntate derecho. Cambia."],
  ba09: ["Estrella en equilibrio", "Párate en un pie y abre los brazos y la otra pierna como una estrella.", "Abre los brazos y levanta una pierna hacia el lado."],
  ba10: ["Pasa el planeta", "Párate en un pie y pasa una pelota imaginaria alrededor de tu cintura tres veces. Cambia de pie.", "Pasa una pelota imaginaria alrededor de la cintura mientras levantas un pie."],
  sy01: ["Alcanzar el cielo", "Sube los dos brazos y estira una mano más alto y luego la otra, como si recogieras fruta.", "Lo mismo, sentado en tu asiento."],
  sy02: ["Postura del árbol", "Párate en un pie, apoya el otro en el tobillo o la pantorrilla y junta las manos. Haz crecer tus ramas.", "Junta las manos y súbelas despacio sobre la cabeza."],
  sy03: ["Estiramiento arcoíris", "Sube un brazo sobre la cabeza e inclínate al lado para hacer un arcoíris. Cambia de lado.", "Lo mismo, sentado en tu asiento."],
  sy04: ["Giros de hombros", "Gira los hombros arriba, atrás y abajo despacio. Luego hacia adelante.", "Lo mismo, sentado en tu asiento."],
  sy05: ["Estiramiento suave del cuello", "Inclina despacio una oreja hacia el hombro y sostén. Sube y cambia de lado.", "Lo mismo, sentado en tu asiento."],
  sy06: ["Muñeca de trapo", "Dobla un poco las rodillas, inclínate al frente y deja colgar los brazos. Balancéate y sube despacio.", "Inclínate sobre las rodillas y deja colgar los brazos."],
  sy07: ["Postura del guerrero", "Abre bien los pies, dobla la rodilla de adelante y estira los brazos con fuerza. Cambia de lado.", "Estira los brazos con fuerza a los lados y mira una mano."],
  sy08: ["Estiramiento de manos", "Abre bien los dedos, cierra el puño y mueve los dedos. Gira suave las muñecas.", "Lo mismo, sentado en tu asiento."],
  sy09: ["Giro sentado", "Siéntate derecho, toma el respaldo y gira suave para mirar atrás. Cambia de lado.", "Lo mismo, sentado en tu asiento."],
  sy10: ["Estiramiento de muslo de pie", "Sostente del pupitre, dobla una rodilla y toma el pie por detrás. Cambia de pierna.", "Desliza un pie bajo la silla y siente el estiramiento. Cambia."],
  rd01: ["Eco de aplausos", "El líder hace un ritmo corto con aplausos y pisotones. Todos lo repiten. Cada vez más difícil.", "Repite el ritmo con aplausos y palmadas en las rodillas."],
  rd02: ["Ritmo del cuerpo", "Dos palmadas en las rodillas, dos aplausos, dos chasquidos. Repite y acelera.", "Lo mismo, sentado en tu asiento."],
  rd03: ["Baile congelado", "Baila junto al pupitre mientras suena el ritmo. Cuando pare, congélate en una pose chistosa.", "Baila con los brazos y la cabeza, y congélate cuando pare el ritmo."],
  rd04: ["Director de orquesta", "Un estudiante es el director. Todos copian sus movimientos de brazos al ritmo.", "Lo mismo, sentado en tu asiento."],
  rd05: ["Marcha al ritmo", "Marcha en el lugar al ritmo. Acelera cuando vaya más rápido y frena cuando vaya más lento.", "Marcha con los pies y mueve los brazos al ritmo."],
  rd06: ["Baile del robot", "Muévete solo con pasos rígidos de robot al ritmo. Brazos, cabeza y luego piernas.", "Mueve los brazos y la cabeza como un robot."],
  rd07: ["Señala disco", "Señala arriba cruzando el cuerpo y luego abajo a la cadera. Cambia de mano cada 8 tiempos.", "Lo mismo, sentado en tu asiento."],
  rd08: ["Cuenta regresiva sacudida", "Sacude la mano derecha 8 veces, luego la izquierda, el pie derecho y el izquierdo. Repite con 4, 2 y 1.", "Sacude cada mano y cada pie mientras cuentan juntos."],
  rd09: ["Olas del mar", "Haz olas grandes y suaves con los brazos al ritmo, arriba y abajo.", "Lo mismo, sentado en tu asiento."],
  rd10: ["Paso, toque y aplauso", "Paso a la derecha, junta el pie izquierdo y aplaude. Paso a la izquierda, junta y aplaude.", "Toca afuera con un pie y aplaude, luego con el otro."],
  ml01: ["Saltos contando", "Salta una vez por cada número mientras la clase cuenta de 2 en 2, de 5 en 5 o de 10 en 10.", "Aplaude una vez por cada número."],
  ml02: ["Deletreo con letras", "Deletrea una palabra. Brazos arriba para letras altas (b, d, h, l), manos en la cintura para letras cortas y toca las rodillas para letras con cola (g, p, y).", "Los mismos movimientos, sentado."],
  ml03: ["Verdadero o falso", "El líder dice un dato. Salta si es verdadero. Agáchate si es falso.", "Brazos arriba para verdadero, brazos cruzados para falso."],
  ml04: ["Figuras con el cuerpo", "Forma figuras con el cuerpo: un círculo, un triángulo, una línea recta y un cuadrado.", "Forma las figuras con los brazos y las manos."],
  ml05: ["Zancadas de múltiplos", "Cuenta del 1 al 30. Haz una zancada en cada múltiplo de 3 y aplaude en los demás.", "Cuenten juntos y suban los brazos en cada múltiplo de 3."],
  ml06: ["Mímica de vocabulario", "Actúa una palabra de vocabulario con todo el cuerpo. Los compañeros adivinan.", "Actúa la palabra con los brazos, las manos y la cara."],
  ml07: ["Saltos en la recta numérica", "Resuelve un problema saltando: saltitos adelante para sumar y atrás para restar.", "Toca adelante con los pies para sumar y atrás para restar."],
  ml08: ["Giros de brújula", "El líder dice norte, sur, este u oeste. Gira y señala hacia allá. Agrega direcciones intermedias como reto.", "Señala la dirección que se diga."],
  ml09: ["Pisotones de sílabas", "Di una palabra y pisa fuerte una vez por cada sílaba. Prueba palabras cada vez más largas.", "Aplaude o da palmadas en las rodillas por cada sílaba."],
  ml10: ["Movimientos del ciclo del agua", "Evaporación: sube con los brazos en alto. Condensación: abraza tus brazos. Precipitación: mueve los dedos hacia abajo. Acumulación: barre con los brazos abajo.", "Los mismos movimientos, sentado."],
  cd01: ["Respiración de globo", "Pon las manos en la barriga. Inhala contando 4 para llenar el globo y exhala contando 4 para soltarlo.", "Lo mismo, sentado en tu asiento."],
  cd02: ["Respiración de cinco dedos", "Recorre cada dedo hacia arriba al inhalar y hacia abajo al exhalar.", "Lo mismo, sentado en tu asiento."],
  cd03: ["Caminata en cámara lenta", "Camina en el lugar en súper cámara lenta, levantando cada pie lo más despacio posible.", "Levanta cada pie y cada brazo en súper cámara lenta."],
  cd04: ["Apretar y soltar", "Aprieta los puños fuerte 5 segundos y suelta. Luego los hombros y luego la cara.", "Lo mismo, sentado en tu asiento."],
  cd05: ["Estrella de mar y semilla", "Inhala y estírate como una estrella de mar. Exhala y hazte pequeño como una semilla.", "Abre los brazos al inhalar y abrázate al exhalar."],
  cd06: ["Sacudir y quedarse quieto", "Sacude el cuerpo suave 10 segundos y luego quédate completamente quieto sintiendo tu corazón.", "Sacude las manos y los brazos y luego quédate quieto."],
  cd07: ["Flor y vela", "Sostén una flor imaginaria y huélela despacio. Luego sopla despacio una vela imaginaria.", "Lo mismo, sentado en tu asiento."],
  cd08: ["Presión de palmas", "Junta las palmas lo más fuerte que puedas 5 segundos y relaja. Repite 3 veces.", "Lo mismo, sentado en tu asiento."],
  cd09: ["Ocho perezoso", "Saca el pulgar y dibuja despacio un 8 acostado y grande en el aire. Síguelo con los ojos.", "Lo mismo, sentado en tu asiento."],
  cd10: ["Muñeco de nieve que se derrite", "Párate alto como un muñeco de nieve y derrítete poco a poco. Luego vuelve a formarte despacio.", "Siéntate derecho, encórvate despacio y vuelve a sentarte derecho."],
  pp01: ["Espejito, espejito", "Ponte frente a tu pareja. Uno se mueve despacio y el otro copia como un espejo. Cambien de líder.", "Hagan el espejo con los brazos y la cara."],
  pp02: ["Choca esos cinco", "Con tu pareja, choquen arriba, abajo, al lado y con las dos manos. Inventen su propio patrón.", "Lo mismo, sentados."],
  pp03: ["Piedra, papel o tijera con el cuerpo", "Jueguen con todo el cuerpo. Piedra: agáchate. Papel: estrella abierta. Tijera: zancada con brazos cruzados.", "Piedra: puños juntos. Papel: brazos abiertos. Tijera: brazos cruzados."],
  pp04: ["Juego de palmas", "Frente a tu pareja, hagan un patrón: aplauso, palmada cruzada, dos manos, repite. Cada vez más rápido.", "Lo mismo, sentados."],
  pp05: ["Sigue al líder", "En grupos pequeños, un líder hace un movimiento en el lugar y todos lo siguen. Cambien de líder cada 20 segundos.", "Dirijan y sigan con movimientos de brazos y tronco."],
  pp06: ["Equilibrio en pareja", "Frente a tu pareja, junten las palmas suave y levanten un pie. Cuenten cuánto aguantan.", "Junten las palmas y levanten los dos un pie del piso."],
  pp07: ["Ola de la fila", "Hagan una ola de estadio por su fila o mesa. Párate y sube los brazos cuando te toque.", "Sube los brazos cuando llegue la ola."],
  pp08: ["Copia mi estatua", "Uno hace una pose de estatua. El otro la copia igualita. Cambien y háganla más difícil.", "Hagan poses de estatua con los brazos, las manos y la cara."],
  pp09: ["Reto de contar hasta 20", "Las parejas se turnan para contar hasta 20. A salta en los impares y B se agacha en los pares.", "A aplaude en los impares y B da palmadas en las rodillas en los pares."],
  pp10: ["Adivina el dibujo en el aire", "Dibuja una letra, número o figura grande en el aire con todo el brazo. Tu pareja adivina.", "Lo mismo, sentados."]
};
