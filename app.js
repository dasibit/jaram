{
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const ic = n => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
/* 언어: 보이는 말은 L(한국어, 영어)로 고른다. 부와 주제 이름은 한국어를 열쇠로 쓰고 T()로 보여 준다 */
let EN = false;
const L = (ko, en) => EN ? en : ko;
const TR = {
'채널 읽기': 'Reading the Channels', '마음': 'Mind', '행동': 'Action', '돈': 'Money', '사업': 'Business', 'AI 시대': 'The Age of AI', '사람과 삶': 'People and Life', '다시 일어서기': 'Getting Back Up', '배움과 돌봄': 'Learning and Care', '마무리': 'Closing',
'마음가짐': 'Mindset', '습관과 집중': 'Habits and focus', '사업 전략': 'Business strategy', '수익 사례': 'Income stories', 'AI 활용': 'Using AI', '미래 전망': 'Outlook', '관계와 설득': 'Relationships', '삶과 행복': 'Life and happiness', '버티기와 회복': 'Holding on', '공부와 독서': 'Study and reading', '건강과 몸': 'Health and body',
'근거 있음': 'Supported', '주의해서 볼 것': 'Handle with care', '확인 안 됨': 'Not confirmed', '의견': 'Opinion',
"'N가지'가 있는 제목": 'Titles with "N things"', "'가난'이 있는 제목": 'Titles with "poor"', "'월 얼마'가 있는 제목": 'Titles with "won a month"'
};
const T = s => EN ? TR[s] ?? s : s;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const manK = n => n >= 1e8 ? (n / 1e8).toFixed(1).replace('.0', '') + '억' : n >= 1e4 ? (n / 1e4 >= 100 ? Math.round(n / 1e4).toLocaleString() : (n / 1e4).toFixed(n < 1e5 ? 1 : 0)) + '만' : n.toLocaleString();
const man = n => !EN ? manK(n) : n >= 1e9 ? (n / 1e9).toFixed(1) + 'B' : n >= 1e6 ? (n >= 1e8 ? Math.round(n / 1e6) : (n / 1e6).toFixed(1).replace('.0', '')) + 'M' : n >= 1e3 ? (n >= 1e5 ? Math.round(n / 1e3) : (n / 1e3).toFixed(1).replace('.0', '')) + 'K' : String(n);
const vw = n => man(n) + L(' 회', ' views'), nv = n => n.toLocaleString() + L('편', n === 1 ? ' video' : ' videos');
const chn = n => L(n + '장', 'Ch. ' + n), cht = n => chn(n) + L(' ', ' · ') + C[n].t, mins = n => L(`약 ${n}분`, `${n} min`), memb = () => L('회원 전용', 'members only');
const hms = s => EN ? (s >= 3600 ? `${Math.floor(s / 3600)}h ${Math.floor(s % 3600 / 60)}m` : s >= 60 ? `${Math.floor(s / 60)}m ${s % 60 ? s % 60 + 's' : ''}`.trim() : s + 's') : s >= 3600 ? `${Math.floor(s / 3600)}시간 ${Math.floor(s % 3600 / 60)}분` : s >= 60 ? `${Math.floor(s / 60)}분 ${s % 60 ? s % 60 + '초' : ''}`.trim() : s + '초';
const sec = t => t.split(':').reduce((a, b) => a * 60 + +b, 0);
const day = d => EN ? `${MON[+d.slice(5, 7) - 1]} ${+d.slice(8)}, ${d.slice(0, 4)}` : d.replace(/-/g, '. ');

/* 부: 색은 어디서나 같은 뜻 */
const PARTS = [['채널 읽기', '1부', 'n', 'tg'], ['마음', '2부', 'g', 'tg'], ['행동', '3부', 'b', 'tb'], ['돈', '4부', 'o', 'to'], ['사업', '5부', 'p', 'tp'], ['AI 시대', '6부', 'a', 'ta'], ['사람과 삶', '7부', 'v', 'tv'], ['다시 일어서기', '8부', 'r', 'tr'], ['배움과 돌봄', '9부', 'k', 'tk'], ['마무리', '10부', 'n', 'tg']], TOP = PARTS.slice(1, 9);
const P = Object.fromEntries(PARTS.map(p => [p[0], { name: p[0], no: p[1], c: `var(--${p[2]})`, s: `var(--${p[2]}s)`, t: `var(--${p[3]})` }]));
const CAT = { M: ['마음가짐', '마음'], H: ['습관과 집중', '행동'], W: ['돈', '돈'], B: ['사업 전략', '사업'], C: ['수익 사례', '사업'], A: ['AI 활용', 'AI 시대'], F: ['미래 전망', 'AI 시대'], P: ['관계와 설득', '사람과 삶'], L: ['삶과 행복', '사람과 삶'], K: ['버티기와 회복', '다시 일어서기'], E: ['공부와 독서', '배움과 돌봄'], G: ['건강과 몸', '배움과 돌봄'] };
const VERD = { ok: ['근거 있음', 'ok'], mid: ['주의해서 볼 것', 'mid'], no: ['확인 안 됨', 'no2'], op: ['의견', 'op'] };
const ASK = { 2: '태도 마음가짐 긍정 불평 남탓 억울', 3: '이유 목적 정체성 꿈 의미 방향 뭔지 좋아하는', 4: '두려 두렵 무서 실패 불안 자신감 용기 걱정 비판 눈치 망설 시작', 5: '잠재의식 시각화 끌어당김 상상 명상', 6: '목표 계획 새해 다짐', 7: '집중 시간 바쁘 바쁨 산만 휴대폰 핸드폰 거절 타임박스', 8: '습관 미루 게으 아침 의지 중독 작심삼일 운동 정리 루틴', 9: '공부 배움 배우 연습 재능 독서 책 자격증 실력', 10: '돈 월급 부자 가난 저축 수입 절약', 11: '투자 빚 주식 대출 집 부동산 사기 비상금 코인', 12: '창업 사업 아이템 아이디어 부업 고객 퇴사', 13: '판매 영업 설득 협상 세일즈 팔', 14: '유튜브 콘텐츠 마케팅 브랜드 블로그 인스타 홍보 조회수', 15: '직원 위임 가격 자동화 시스템 혼자 사장', 16: '월천 수익인증 앱 성공담 강의 온라인', 17: 'ai 인공지능 챗gpt 클로드 프롬프트 보안 도구', 18: 'ai가 걱정 불안 미래 일자리 취업 실직 진로 직업 아이 자녀 위기 해고 ai', 19: '인간관계 관계 친구 상사 동료 대화 말 싸움 화 가스라이팅 거절 사람', 20: '행복 외로 쉼 쉬 의미 가족 허무', 21: '노력 재능 실력 제자리 성적 정체기 수험 시험', 22: '포기 버티 버텨 그만 그만두 끈기 퇴사 슬럼프 한계 계속', 23: '지쳤 지친 지쳐 힘들 힘든 번아웃 우울 무기력 위로 피곤 쉬고', 24: '비교 늦었 늦은 뒤처 자존감 부러 열등 남들 나이 속도', 25: '외로 혼자 응원 가족 친구 부모 믿어', 26: '책 독서 읽기 읽어 기록 필사 메모 요약', 27: '공부 시험 암기 외우 기억 영어 외국어 잊어 까먹 몰입', 28: '감정 화 분노 짜증 불안 우울 예민 스트레스 마음 상처 눈물', 29: '정리 청소 물건 버리 옷장 집 어수선 쌓여', 30: '건강 잠 수면 불면 운동 걷기 달리기 근육 식단 다이어트 살 몸 피곤', 31: '은퇴 노후 나이 중년 50대 60대 부모 자식 자녀 죽음 연금 빈둥지', 32: '실천 30일 계획 시작' };
const CHIPS = ['자꾸 미루게 돼요', '너무 지쳤어요', '돈이 안 모여요', '남과 비교하게 돼요', '시작이 두려워요', 'AI가 걱정돼요'];
/* 30일 계획: [할 일, 장, 한 줄 도움말] */
const WEEKS = ['첫째 주 · 하나를 고른다', '둘째 주 · 매일 작게 한다', '셋째 주 · 밖으로 내보낸다', '넷째 주 · 남길 것을 정한다'];
const PLAN = [
['가장 큰 고민 하나를 한 문장으로 적기', 1, '여러 개라면 지금 잠을 설치게 하는 것 하나만'], ["'나는 ___하는 사람이다' 채우기", 3, '결과가 아니라 매일 하는 일로'], ["목표를 '무엇을, 얼마나, 언제까지'로 고치기", 6, '숫자와 날짜가 없으면 다시'], ["'만약 ___하면, 바로 ___한다' 만들기", 6, '이미 매일 하는 일 뒤에 붙이기'], ['방해물 하나 치우고 도구 하나 올려 두기', 8, '의지보다 환경이 먼저'], ['하지 않을 일 세 가지 적기', 7, '좋은 일도 지금이 아니면 목록 밖으로'], ['한 주 돌아보고 너무 어려우면 반으로 줄이기', 8, '줄이는 것은 포기가 아닙니다'],
['정한 시간에 15분 하기', 8, '같은 시간, 같은 장소에서'], ['15분 하고, 했다고 표시하기', 6, '결과 말고 행동에 표시'], ['휴대폰을 다른 방에 두고 15분', 7, '알림을 끄는 것만으로도 좋습니다'], ['어제보다 하나만 다르게 해 보기', 9, '못하는 부분을 작게 잘라서'], ["'문제' 대신 '상황'이라고 말해 보기", 2, '말이 바뀌면 질문이 바뀝니다'], ['두려운 것을 적고 최악과 대비를 나란히 쓰기', 4, '적으면 작아집니다'], ['빠진 날이 있으면 오늘 바로 돌아오기', 8, '두 번 연달아 빠지지 않기'],
['엉망인 첫 버전 만들기', 4, '완성이 아니라 보여 줄 수 있는 것'], ['한 사람에게 보여 주기', 4, '해 본 적 있는 사람이면 더 좋습니다'], ['설명하기 전에 질문 세 개 하기', 13, '상대의 말을 다시 확인하기'], ['받은 의견 가운데 하나만 고르기', 9, '모두 고치려 하지 않기'], ['고른 하나를 고쳐서 다시 보여 주기', 9, '빨리 다시 내보내기'], ['배운 것 한 가지를 글로 남기기', 14, '자주 받는 질문 하나에 답하기'], ['한 주 돌아보기: 무엇이 예상과 달랐나', 4, '기대, 차이, 다음 세 줄로'],
['하루 동안 한 일을 15분 단위로 적기', 7, '판단하지 말고 적기만'], ['되풀이되는 일 하나를 AI에게 설명해 보기', 17, '맥락, 목적, 기준을 함께'], ['새는 돈 한 곳 막기', 10, '쓰지 않는 구독부터'], ['비상금이 몇 달 치인지 계산하기', 11, '생활비로 나눠 보기'], ['불안하게 한 예측에 다섯 질문 던지기', 18, '누가, 언제까지, 무엇을 근거로'], ['연락하고 싶은 사람에게 먼저 안부 보내기', 20, '짧아도 괜찮습니다'], ['도움 준 사람에게 고맙다고 말하기', 25, '무엇이 고마웠는지 구체적으로'], ['계속할 것, 줄일 것, 그만둘 것 하나씩 정하기', 7, '한 줄씩만'], ['다음 30일의 첫날 정하기', 32, '이번에 남긴 것 하나로 이어 가기']];

/* 영어판에서 쓰는 목록 */
const ASKE = { 2: 'attitude mindset positive complain blam unfair negativ', 3: 'purpose why reason identity dream meaning direction passion', 4: 'fear afraid scared scary fail anxi confidence courage critici judged hesitat start', 5: 'subconscious visuali manifest attraction imagin affirmation meditat', 6: 'goal plan resolution target', 7: 'focus time busy distract phone overwhelm concentrat', 8: 'habit procrastinat lazy morning willpower addict routine delay', 9: 'learn practic talent skill certificate improv', 10: 'money salary rich poor sav income broke spend wage', 11: 'invest debt stock loan property mortgage scam emergency crypto bitcoin', 12: 'business startup idea side customer quit', 13: 'sell sales persua negotiat', 14: 'youtube content market brand blog instagram promot view', 15: 'staff employee delegat pric automat system boss', 16: 'app income proof course online', 17: 'ai chatgpt claude prompt security tool', 18: 'ai future job career unemploy laid layoff replac kid crisis', 19: 'relationship friend boss coworker colleague talk argu fight gaslight people conversation', 20: 'happ lonel rest meaning family empt', 21: 'effort talent plateau stuck grade exam progress', 22: 'give giving quit persist grit slump limit continu', 23: 'tired exhaust burnout burned burnt depress hopeless comfort hard weary', 24: 'compar late behind self-esteem envy jealous inferior age others', 25: 'lonel alone support family friend parent believ', 26: 'book read note record journal summar', 27: 'study studying exam memor remember forget english language', 28: 'emotion anger angry irritat anxi depress sensitiv stress mind hurt cry temper', 29: 'tidy clean clutter mess thing throw wardrobe house home', 30: 'health sleep insomnia exercis walk run muscle diet weight body', 31: 'retire old age aging middle parent child death pension', 32: 'practice plan start' };
const CHIPSE = ['I keep putting things off', 'I am exhausted', 'I cannot save money', 'I compare myself with others', 'I am afraid to start', 'I worry about AI'];
const WEEKSE = ['Week 1 · Choose one thing', 'Week 2 · Do a little every day', 'Week 3 · Put it out there', 'Week 4 · Decide what to keep'];
const PLANE = [
['Write your biggest worry in one sentence', 'If there are several, only the one keeping you awake now'], ['Fill in "I am someone who ___"', 'Something you do daily, not a result'], ['Rewrite the goal as what, how much, by when', 'If it has no number and date, try again'], ['Make an "if ___, then I will ___" plan', 'Attach it to something you already do daily'], ['Remove one obstacle and set out one tool', 'Surroundings come before willpower'], ['Write three things you will not do', 'Even good things go off the list if not now'], ['Look back on the week; halve it if it is too hard', 'Making it smaller is not giving up'],
['Do 15 minutes at your set time', 'Same time, same place'], ['Do 15 minutes and mark that you did', 'Mark the action, not the result'], ['15 minutes with your phone in another room', 'Turning off alerts helps too'], ['Change just one thing from yesterday', 'Cut the hard part into a small piece'], ['Say "situation" instead of "problem"', 'Change the word and the question changes'], ['Write your fear, the worst case and how to prepare', 'Written down, it gets smaller'], ['If you missed a day, come back today', 'Do not miss twice in a row'],
['Make a messy first version', 'Not finished, just something you can show'], ['Show it to one person', 'Someone who has done it is even better'], ['Ask three questions before explaining', 'Repeat back what you heard'], ['Pick just one piece of feedback', 'Do not try to fix everything'], ['Fix that one thing and show it again', 'Send it out again quickly'], ['Write down one thing you learned', 'Answer a question you often get'], ['Look back on the week: what was unexpected?', 'Three lines: expectation, difference, next step'],
['Write what you did today in 15-minute blocks', 'Only write, do not judge'], ['Explain one repeated task to an AI', 'Give context, purpose and standards'], ['Stop one money leak', 'Start with a subscription you do not use'], ['Work out how many months your emergency fund covers', 'Divide it by living costs'], ['Put five questions to a prediction that worried you', 'Who says so, by when, on what basis'], ['Send a hello to someone you want to hear from', 'Short is fine'], ['Thank someone who helped you', 'Say exactly what you are thankful for'], ['Choose one thing to continue, one to cut and one to stop', 'One line each'], ['Set the first day of your next 30 days', 'Carry on with the one thing you kept']];
const CMPE = [
['Effort', 'Direction over hours. Start with work that has leverage', 'Put in the volume and go to the end. Effort is my responsibility', 'Steadiness comes from liking something', 'What was hard to memorize stays. Distrust easy study', 'Check amount and method together'],
['Failure', 'Fail fast and learn fast', 'Not trying is the failure. Failing is part of the process', 'The road to success is unpleasant by nature', 'Make room so that failing is all right', 'Try as much as you can afford to lose, and set a point to stop'],
['Habits', 'Change surroundings rather than rely on will', 'Keep small promises to yourself', 'Empty and tidy, and life follows', 'Decide what to do instead of what not to do', 'Change surroundings first and keep promises small'],
['Belief', 'Picture what you want and attach a plan', 'Resolve changes attitude', 'Believe earnestly and it becomes real', 'Live today as your future self', 'Imagination sets direction. After that it is planning'],
['Money', 'Assets, cash flow, the wealth triangle', 'Five abilities: earn, gather, spend, grow, protect', 'Money is credit. Hold long and do not spend on pride', 'Study and look long. Luck plays a large part in wealth', 'Make regular money first and build the strength to keep it'],
['Mind', 'Decide the action before the feeling', 'On weary days do only what you can', 'Build the strength to bear being alone', 'Notice, step back, move your body', 'Doubt the explanations, try the practices and choose'],
['People', 'Learn from people ahead of you', 'Remember who believed in you when it was hard', 'Cut down and choose again as you age', 'Lower the burden rather than strain to do well', 'The one you learn from and the one you lean on may differ'],
['Books', 'Draw principles from books by successful people', 'One sentence carries you through a day', 'Read the same book many times and copy it', 'It stays only if you write and say it', 'Take one thing from one book and use it'],
['AI', 'Use it as a tool and look for business', 'Ask what only people can do', 'Give role and context in detail', 'Warns of vanishing jobs and has AI review itself', 'Separate what to hand over from what not to']];

/* 이 브라우저에만 남기는 기록 */
const KEY = 'm883', mem = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })();
mem.read ??= {}; mem.todo ??= {}; mem.plan ??= {}; mem.size ??= 1; mem.seen ??= [];
if (!(mem.v >= 2)) { const m = mem.read; if (m[21] != null) { m[26] = m[21]; delete m[21]; } for (const k of Object.keys(mem.todo)) if (k.startsWith('21-')) { mem.todo['26' + k.slice(2)] = mem.todo[k]; delete mem.todo[k]; } mem.seen = mem.seen.map(n => n === 21 ? 26 : n); mem.v = 2; } /* 1판의 21장(30일 계획)은 26장이 되었다 */
if (mem.v < 3) { const m = mem.read; if (m[26] != null) { m[32] = m[26]; delete m[26]; } for (const k of Object.keys(mem.todo)) if (k.startsWith('26-')) { mem.todo['32' + k.slice(2)] = mem.todo[k]; delete mem.todo[k]; } mem.seen = mem.seen.map(n => n === 26 ? 32 : n); mem.v = 3; } /* 2판의 26장은 32장이 되었다 */
mem.ch ??= 'all';
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch {} };

let B, V, R, PP, SS, ST, CC, K = {}, C = {}, where = {}, notes = {}, refIn = {}, todos = [];
const main = $('#main'), view = $('#view'), home = $('#home');
const CK = { v: '1', s: '1', a: '2', h: '3', t: '4' }, cOf = k => CK[k[0]], num = k => +k.replace(/\D/g, ''), long = k => k[0] === 'v' || k[1] === 'w', pre = k => k.replace(/\d/g, '');
const CN = { 1: '학과', 2: 'AWAKE', 3: '하와이', 4: '스터디언' }, MK = { 1: '학', 2: 'A', 3: '하', 4: '스' }, bare = k => EN ? (long(k) ? 'video ' : 'Short ') + num(k) : num(k) + (long(k) ? '번 영상' : '번 쇼츠'), vname = k => (cOf(k) === '1' ? '' : CN[cOf(k)] + ' ') + bare(k), vfull = k => CN[cOf(k)] + ' ' + bare(k);
const cb = k => `<span class="cb c${cOf(k)}">${CN[cOf(k)]}</span>`;
const yt = (id, t) => `https://www.youtube.com/watch?v=${encodeURIComponent(id)}${t ? '&t=' + t + 's' : ''}`;
const pt = n => P[C[n].part];
const pc = n => Math.round(mem.read[n] || 0);
const pno = p => L(p.no, 'Part ' + parseInt(p.no)), tl = v => EN && v.kt ? `<small class="ko" lang="ko">${esc(v.kt)}</small>` : '';

const cap = s => s[0].toUpperCase() + s.slice(1);
/* 본문 기호를 화면으로 */
function md(s, ch) {
  return esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/\[\[(\d+)\|(.+?)\]\]/g, (_, n, t) => `<a class="x" href="#ch${n}" data-from>${t}</a>`)
    .replace(/\{((?:[vs]|[aht][ws])\d+)\}/g, (_, k, at, all) => `<a class="pill ${long(k) ? '' : 's'}" href="#${k}" data-k="${k}" aria-label="${vfull(k)}">${cOf(k) === '1' ? '' : `<i>${MK[cOf(k)]}</i>`}${EN && cOf(k) === '1' && /(^|[.!?:]["”]?)$/.test(all.slice(0, at).replace(/(<[^>]*>|\[\^[^\]]+\]|\s)+$/, '')) ? cap(bare(k)) : bare(k)}</a>`)
    .replace(/\[\^([^\]]+)\]/g, (_, r) => { const i = notes[ch].indexOf(r) + 1; return `<button class="fn" data-n="${r}" aria-label="${L('주석', 'Note')} ${i}">${i}</button>`; });
}
function noteHTML(r) {
  if (r.includes('@')) { const [k, t] = r.split('@'), v = K[k]; return `<a href="#${k}">${vfull(k)}</a> ${L('「', '“')}${esc(v.t)}${L('」', '”')} <a href="${yt(v.id, sec(t))}" target="_blank" rel="noopener">${L(t + ' 지점 보기', 'Watch from ' + t)}</a>`; }
  const x = R[r]; return `${esc(x.t)} <a href="${esc(x.u)}" target="_blank" rel="noopener">${L('원문', 'Source')}</a>${x.g === 'b' ? L(' (서지 정보만 확인)', ' (citation details only)') : ''}`;
}

/* 차트 */
const tip = $('#tip');
function showTip(e, h) { tip.innerHTML = h; tip.hidden = false; const w = tip.offsetWidth; tip.style.left = Math.max(8, Math.min(innerWidth - w - 8, e.clientX - w / 2)) + 'px'; tip.style.top = Math.max(8, e.clientY - tip.offsetHeight - 14) + 'px'; }
document.addEventListener('pointermove', e => { const t = e.target.closest?.('[data-tip]'); if (t) showTip(e, esc(t.dataset.tip)); else if (!e.target.closest?.('#area')) tip.hidden = true; });
const groups = (st = ST) => TOP.map(([n]) => { const cs = st.cats.filter(c => CAT[c[0]][1] === n); return { n, c: P[n].c, k: cs.map(c => c[0]), cnt: cs.reduce((a, c) => a + c[2], 0), v: cs.reduce((a, c) => a + c[3], 0) }; });
function hbar(label, val, max, txt, c, tp) { return `<span>${esc(label)}</span><div class="t" data-tip="${esc(tp || label + ' ' + txt)}"><i style="width:${val / max * 74}%;background:${c}"></i><em>${esc(txt)}</em></div>`; }
function mix(i) {
  const row = (l, st, f) => { const gs = groups(st), t = gs.reduce((a, g) => a + g[f], 0); return `<div class="hb"><span>${l}</span><div class="sg">${gs.map(g => g[f] ? `<i data-tip="${l} · ${T(g.n)} ${Math.round(g[f] / t * 100)}% (${f === 'v' ? vw(g.v) : nv(g.cnt)})" style="flex:${g[f]};background:${g.c}"></i>` : '').join('')}</div></div>`; };
  const gs = groups(SS.all), ids = ['1', '2', '3', '4'], tb = f => { const q = ids.map(c => { const a = groups(SS[c]), t = a.reduce((x, g) => x + g[f], 0); return a.map(g => Math.round(g[f] / t * 100) + '%'); }); return `<div class="tbl"><table><tr><th>${f === 'v' ? L('조회수', 'Views') : L('영상 수', 'Videos')}</th>${ids.map(c => `<th>${CN[c]}</th>`).join('')}</tr>${gs.map((g, i) => `<tr><td>${T(g.n)}</td>${q.map(x => `<td>${x[i]}</td>`).join('')}</tr>`).join('')}</table></div>`; };
  return `<figure class="fig"><figcaption>${L('네 채널은 무엇을 이야기하나', 'What the four channels talk about')}</figcaption><div class="key">${gs.map(g => `<span><i class="dot" style="background:${g.c}"></i>${T(g.n)}</span>`).join('')}</div><p class="sm">${L('영상 수', 'By number of videos')}</p>${ids.map(c => row(CN[c], SS[c], 'cnt')).join('')}<p class="sm">${L('조회수', 'By views')}</p>${ids.map(c => row(CN[c], SS[c], 'v')).join('')}<details class="toc"><summary>${L('숫자로 보기', 'Show numbers')}</summary>${tb('cnt')}${tb('v')}</details><p class="cap">${L('막대 하나가 그 채널의 100%입니다. 하와이 대저택과 스터디언은 인기순으로 고른 영상만 셌습니다.', "Each bar is 100% of that channel. For Hawaii's Palace and Studian only the most viewed videos chosen here are counted.")}</p></figure>`;
}
function chart(id) {
  if (id === 'two') return mix();
  if (id === 'cats') {
    const cs = [...SS.all.cats].sort((a, b) => b[3] - a[3]), mv = cs[0][3], mc = Math.max(...cs.map(c => c[2]));
    return `<figure class="fig"><figcaption>${L('주제별 조회수 비율과 영상 수', 'Share of views and number of videos by topic')}</figcaption>${cs.map(c => `<div class="hb"><span>${T(c[1])}</span><div class="t" data-tip="${T(c[1])}: ${L('조회수 ', '')}${vw(c[3])}"><i style="width:${c[3] / mv * 70}%;background:var(--g)"></i><em>${(c[3] / SS.all.total * 100).toFixed(1)}%</em></div><span></span><div class="t" data-tip="${T(c[1])}: ${L('영상 ', '')}${nv(c[2])}"><i style="width:${c[2] / mc * 70}%;height:8px;background:light-dark(#b5c9be,#4b665a)"></i><em style="color:var(--sub)">${nv(c[2])}</em></div></div>`).join('')}<p class="cap">${L('진한 막대는 조회수 비율, 옅은 막대는 편수입니다. 네 채널의 일반 영상과 쇼츠를 모두 합쳤습니다.', 'Dark bars show the share of views and light bars the number of videos, with long videos and Shorts of all four channels combined.')}</p></figure>`;
  }
  if (id === 'years') {
    const gs = groups(SS[1]);
    return `<figure class="fig"><figcaption>${L('학과는 해마다 어떤 주제를 올렸나 (일반 영상)', 'Topics Motivation Class posted each year (long videos)')}</figcaption><div class="key">${gs.map(g => `<span><i class="dot" style="background:${g.c}"></i>${T(g.n)}</span>`).join('')}</div>${SS[1].years.map(([y, , , c]) => { const q = gs.map(g => g.k.reduce((a, k) => a + (c[k] || 0), 0)), t = q.reduce((a, b) => a + b, 0); return `<div class="hb"><span>${L(y + '년', y)} <small style="color:var(--sub)">${nv(t)}</small></span><div class="sg">${q.map((n, i) => n ? `<i data-tip="${L(y + '년', y)} ${T(gs[i].n)} ${nv(n)} (${Math.round(n / t * 100)}%)" style="flex:${n};background:${gs[i].c}"></i>` : '').join('')}</div></div>`; }).join('')}<details class="toc"><summary>${L('숫자로 보기', 'Show numbers')}</summary><div class="tbl"><table><tr><th>${L('연도', 'Year')}</th>${gs.map(g => `<th>${T(g.n)}</th>`).join('')}</tr>${SS[1].years.map(([y, , , c]) => `<tr><td>${y}</td>${gs.map(g => `<td>${g.k.reduce((a, k) => a + (c[k] || 0), 0)}</td>`).join('')}</tr>`).join('')}</table></div></details></figure>`;
  }
  if (id === 'titles') {
    const m = Math.max(...SS.titles.flatMap(t => [t[1], t[2]]));
    return `<figure class="fig"><figcaption>${L('제목에 들어간 말과 조회수 중앙값 (학과)', 'Words in titles and median views (Motivation Class)')}</figcaption>${SS.titles.map(([t, a, b]) => `<div style="margin-bottom:14px"><p style="margin:0 0 5px;font-weight:600;font-size:14px">${esc(T(t))}</p><div class="hb" style="margin:0">${hbar(L('있을 때', 'With it'), a, m, vw(a), 'var(--g)')}${hbar(L('없을 때', 'Without'), b, m, vw(b), 'light-dark(#b5c9be,#4b665a)')}</div></div>`).join('')}<p class="cap">${L('조회수가 공개된 일반 영상 기준입니다. 올린 시기가 달라 제목의 효과라고 단정할 수 없습니다.', 'Long videos with public view counts. They were posted at different times, so this cannot be called an effect of the title.')}</p></figure>`;
  }
  return `<figure class="fig"><figcaption>${L('새 구독 앱 100개를 줄 세우면', 'If you lined up 100 new subscription apps')}</figcaption>${[[L('월 1천 달러를 넘긴 앱', 'Passed $1,000 a month'), 17], [L('월 1만 달러를 넘긴 앱', 'Passed $10,000 a month'), 4.6]].map(([l, n]) => `<div style="margin-bottom:14px"><p style="margin:0 0 6px;font-size:15px"><b>${l}</b> ${L('약', 'about')} ${n}%</p><div style="display:grid;grid-template-columns:repeat(25,minmax(0,1fr));gap:3px;max-width:400px" role="img" aria-label="${L(`100개 중 약 ${n}개`, `about ${n} of 100`)}">${Array.from({ length: 100 }, (_, i) => `<i style="aspect-ratio:1;border-radius:3px;background:${i < Math.floor(n) ? 'var(--p)' : i < n ? 'linear-gradient(90deg,var(--p) 60%,light-dark(#dfe8e3,#2a4035) 60%)' : 'light-dark(#dfe8e3,#2a4035)'}"></i>`).join('')}</div></div>`).join('')}<p class="cap">${L('RevenueCat, 2026년 보고서. 매출 기준이며 이익이 아닙니다.', 'RevenueCat, 2026 report. Revenue, not profit.')}</p></figure>`;
}

/* 홈 */
const big = (y, t) => { const v = V.find(v => v.d.startsWith(y) && (mem.ch === 'all' || cOf(v.k) === mem.ch)); return v && v.v / t >= .1 ? (a => `<p class="cap" style="margin:0">${L(`그해 조회수의 ${Math.round(v.v / t * 100)}%는 ${a} 한 편입니다.`, `${Math.round(v.v / t * 100)}% of that year's views come from ${a} alone.`)}</p>`)(`<a href="#${v.k}" style="text-decoration:underline">${esc(v.t.length > L(26, 44) ? v.t.slice(0, L(26, 44)) + '…' : v.t)}</a>`) : ''; };
function area() {
  const el = $('#area'), W = el.clientWidth, H = el.clientHeight; if (!W) return;
  const D = ST.years.filter(y => y[2] > ST.total * .001), top = Math.max(...D.map(d => d[2])), st = [2e6, 5e6, 1e7, 2e7, 5e7, 1e8].find(x => top / x <= 4.2) || 1e8, mx = Math.ceil(top / st) * st, tk = Array.from({ length: mx / st + 1 }, (_, i) => i * st), X0 = 50, Bm = 24, Tm = 10, x = i => X0 + 10 + i * (W - X0 - 24) / (D.length - 1), y = v => Tm + (H - Tm - Bm) * (1 - v / mx), pts = D.map((d, i) => [x(i), y(d[2])]);
  let p = `M${pts[0]}`; for (let i = 1; i < pts.length; i++) { const [a, b] = pts[i - 1], [c, d] = pts[i], m = (a + c) / 2; p += `C${m},${b} ${m},${d} ${c},${d}`; }
  el.innerHTML = `<svg role="img" aria-label="${L('올린 해별 조회수', 'Views by year posted')}. ${D.map(d => `${d[0]}${L('년', ':')} ${man(d[2])}`).join(', ')}"><defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--g)" stop-opacity=".32"/><stop offset="1" stop-color="var(--g)" stop-opacity=".02"/></linearGradient></defs>${tk.map(v => `<path d="M${X0} ${y(v)}H${W}" stroke="var(--line)"/><text x="${X0 - 8}" y="${y(v) + 4}" text-anchor="end">${v ? man(v) : 0}</text>`).join('')}<path d="${p}V${H - Bm}H${pts[0][0]}Z" fill="url(#ag)"/><path d="${p}" fill="none" stroke="var(--g)" stroke-width="2.4"/>${D.map((d, i) => `<text x="${x(i)}" y="${H - 5}" text-anchor="middle">${W < 330 ? "'" + d[0].slice(2) : d[0]}</text>`).join('')}<path id="cx" stroke="var(--g)" stroke-dasharray="3 3"/><circle id="cd" r="5.5" fill="var(--card)" stroke="var(--g)" stroke-width="2.6"/></svg>`;
  const set = i => { $('#cx').setAttribute('d', `M${pts[i][0]} ${pts[i][1]}V${H - Bm}`); $('#cd').setAttribute('cx', pts[i][0]); $('#cd').setAttribute('cy', pts[i][1]); $('#areaTop').innerHTML = `<div class="big"><b>${vw(D[i][2])}</b><span>${L(`${D[i][0]}년에 올린 ${D[i][1]}편 · 전체의 ${Math.round(D[i][2] / ST.total * 100)}%`, `${nv(D[i][1])} posted in ${D[i][0]} · ${Math.round(D[i][2] / ST.total * 100)}% of all`)}</span></div>${big(D[i][0], D[i][2])}`; };
  set(D.length - 1);
  el.onpointermove = e => { const r = el.getBoundingClientRect(); set(Math.max(0, Math.min(D.length - 1, Math.round((e.clientX - r.left - X0 - 10) / ((W - X0 - 24) / (D.length - 1)))))); };
  el.onpointerleave = () => set(D.length - 1);
}
function donut() {
  const gs = groups(), r = 52, c = 2 * Math.PI * r; let o = 0;
  const arcs = gs.map(g => { const f = g.v / ST.total, s = `<circle r="${r}" cx="66" cy="66" fill="none" stroke="${g.c}" stroke-width="17" stroke-dasharray="${f ? Math.max(.6, f * c - 2.5) : 0} ${c}" stroke-dashoffset="${-o * c}" transform="rotate(-90 66 66)" data-tip="${T(g.n)}: ${vw(g.v)}, ${L('영상 ', '')}${nv(g.cnt)}"/>`; o += f; return s; }).join('');
  const t = [...gs].sort((a, b) => b.v - a.v)[0], pct = v => Math.round(v / ST.total * 100);
  $('#donut').innerHTML = `<div class="dn"><svg viewBox="0 0 132 132" role="img" aria-label="${gs.map(g => T(g.n) + ' ' + pct(g.v) + '%').join(', ')}">${arcs}<text x="66" y="68" text-anchor="middle" font-size="25" font-weight="800">${pct(t.v)}%</text>${EN && T(t.n).length > 10 ? (([a, b]) => `<text x="66" y="83" text-anchor="middle" font-size="11">${a}</text><text x="66" y="95" text-anchor="middle" font-size="11">${b}</text>`)((s => { const i = s.lastIndexOf(' ', 13); return [s.slice(0, i), s.slice(i + 1)]; })(T(t.n))) : `<text x="66" y="85" text-anchor="middle" font-size="${t.n.length > 5 ? 11.5 : 13}">${T(t.n)}</text>`}</svg><div class="lg">${gs.filter(g => g.cnt).map(g => `<a href="#videos-${PARTS.find(p => p[0] === g.n)[2]}"><i style="background:${g.c}"></i><span>${T(g.n)}</span><b>${pct(g.v) ? pct(g.v) + '%' : L('1% 미만', '<1%').replace('<', '&lt;')}</b></a>`).join('')}</div></div>`;
}
const ini = n => n.replace(/ \(.*/, '').replace(/^(.).*\s(.).*$/, '$1$2').slice(0, 2), AV = ['g', 'b', 'o', 'p', 'a', 'v', 'r', 'k'];
const avc = i => `var(--${AV[i % 8]}s)`;
const isDone = t => mem.todo[t.id];
const tdRow = (id, on, label, sub, kind) => `<div class="td"><input type="checkbox" id="${id}" data-${kind} ${on ? 'checked' : ''}><div><label for="${id}">${esc(label)}</label>${sub}</div></div>`;
let today = null;
function progress() {
  const done = B.filter(c => pc(c.n) >= 95).length, avg = B.reduce((a, c) => a + pc(c.n), 0) / B.length;
  $('#me').innerHTML = `<svg viewBox="0 0 38 38" aria-hidden="true"><circle cx="19" cy="19" r="15.5" fill="none" stroke="var(--line)" stroke-width="4"/><circle cx="19" cy="19" r="15.5" fill="none" stroke="var(--g)" stroke-width="4" stroke-linecap="round" stroke-dasharray="${avg / 100 * 97.4} 98" transform="rotate(-90 19 19)" ${avg ? '' : 'opacity="0"'}/><text x="19" y="23.5" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">${done}</text></svg><span>${done} / ${B.length}${L('장', '')}</span>`; $('#me').setAttribute('aria-label', L(`읽은 장 ${done} / ${B.length}`, `Chapters read: ${done} of ${B.length}`));
  const last = mem.seen.find(n => pc(n) < 95), nx = last || B.find(c => pc(c.n) < 95)?.n || 1, st = mem.seen.length > 0;
  $('#ctaText').textContent = st ? L(`${nx}장 '${C[nx].t}' ${pc(nx) ? '이어서 읽어 볼까요?' : '차례예요.'}`, `${pc(nx) ? 'Carry on with' : 'Next up:'} chapter ${nx}, “${C[nx].t}”`) : L('첫 장부터 천천히 시작해 보세요.', 'Start slowly, from the first chapter.');
  $('#ctaBtn').href = $('#heroGo').href = '#ch' + nx; $('#ctaBtn').firstChild.textContent = st ? L('이어 읽기 ', 'Continue ') : L('읽기 시작 ', 'Start ');
  $('#heroGo').firstChild.textContent = st ? L(`${nx}장 이어 읽기 `, `Continue ch. ${nx} `) : L('1장부터 읽기 ', 'Read from ch. 1 ');
  return { done, avg, st };
}
function drawHome() {
  const { done, avg, st } = progress(), nN = new Set(Object.values(notes).flat()).size, nC = B.reduce((a, c) => a + c.checks.length, 0);
  const cv = V.filter(v => mem.ch === 'all' || cOf(v.k) === mem.ch);
  $('#chs').innerHTML = [['all', L('모든 채널', 'All channels'), SS.all, L('함께 보기', 'together')], ...CC.map(c => [String(c.n), c.n === 2 ? 'AWAKE' : c.name, SS[c.n], c.tag])].map(c => `<button type="button" data-ch="${c[0]}" aria-pressed="${mem.ch === c[0]}"><span class="ca c${c[0]}" aria-hidden="true">${c[0] === 'all' ? ic('list') : MK[c[0]]}</span><span><b>${esc(c[1])}</b><small>${nv(c[2].n)} · ${esc(c[3])}</small></span></button>`).join('') + `<a class="chm" href="#channels">${L('채널 비교', 'Compare channels')} ${ic('r')}</a>`;
  $('#stats').innerHTML = [['tg', 'g', 'play', L('정리한 영상', 'Videos'), ST.n.toLocaleString() + L('편', ''), L(`일반 ${ST.long.toLocaleString()} · 쇼츠 ${ST.short.toLocaleString()}`, `${ST.long.toLocaleString()} long · ${ST.short.toLocaleString()} Shorts`)], ['tv', 'v', 'eye', L('모은 조회수', 'Total views'), man(ST.total), L(`1위 ${man(cv[0].v)} 회`, `Top video ${man(cv[0].v)}`)], ['tp', 'p', 'check', L('사실 확인', 'Fact checks'), nC + L('건', ''), L('근거와 의견 구분', 'Evidence or opinion')], ['tg', 'g', 'note', L('주석', 'Notes'), nN + L('개', ''), L('누르면 출처로 이동', 'Tap to see sources')]].map(s => `<div class="stat" style="background:var(--${s[0]})"><i style="background:var(--${s[1]}s)">${ic(s[2])}</i><div><span>${s[3]}</span><b>${s[4]}</b><span>${s[5]}</span></div></div>`).join('');
  const pk = B[1 + Math.floor(Date.now() / 864e5) % (B.length - 2)];
  $('#pick').href = '#ch' + pk.n; $('#pick').innerHTML = `<small>${L('오늘 펼칠 장', "Today's chapter")}</small><b>${esc(pk.t)}</b><small>${chn(pk.n)} · ${mins(pk.min)}</small>`;
  donut();
  const hp = PP.map((p, i) => ({ p, i, k: p.k.filter(k => mem.ch === 'all' || cOf(k) === mem.ch) })).sort((a, b) => b.k.length - a.k.length).slice(0, 7);
  $('#hppl').innerHTML = hp.map(({ p, i, k }) => `<a class="pp" href="#person-${i + 1}"><span class="av" style="background:${avc(i)}">${esc(ini(p.n))}</span><span><b>${esc(p.n)}</b><small>${L('영상 ', '')}${nv(k.length)} · ${vw(k.reduce((a, x) => a + K[x].v, 0))}</small></span></a>`).join('');
  $('#projT').textContent = st ? L('이어 읽을 장', 'Read next') : L('먼저 읽을 장', 'Good places to start');
  const seen = mem.seen.filter(n => pc(n) < 95), rest = [23, 8, 28, 10, ...B.map(c => c.n)].filter(n => pc(n) < 95 && !seen.includes(n)), four = [...new Set([...seen, ...rest])].slice(0, 4);
  $('#proj').innerHTML = (four.length ? four : [1, 2, 3, 4]).map(n => `<a class="pj" href="#ch${n}"><span class="no" style="background:${pt(n).s}">${n}</span><b>${esc(C[n].t)}</b><small>${T(pt(n).name)} · ${mins(C[n].min)}</small><span class="bar"><i style="width:${pc(n)}%;background:${pt(n).c}"></i></span><small>${pc(n) ? pc(n) + L('% 읽음', '% read') : L('아직 안 읽음', 'Not read yet')}</small></a>`).join('');
  $('#quick').innerHTML = [['#ch1', 'list', L('처음부터', 'From the start'), 'g', 'tg'], ['#videos', 'search', L('영상 찾기', 'Find a video'), 'v', 'tv'], ['#checks', 'check', L('사실 확인', 'Fact checks'), 'b', 'tb'], ['#plan', 'plan', L('30일 계획', '30-day plan'), 'o', 'to'], ['#ch23', 'sprout2', L('지친 날에', 'Weary days'), 'r', 'tr'], ['', 'dice', L('아무 장이나', 'Any chapter'), 'a', 'ta']].map(q => `<${q[0] ? `a href="${q[0]}"` : 'button id="rnd"'} style="background:var(--${q[4]})"><i style="background:var(--${q[3]}s)">${ic(q[1])}</i>${q[2]}</${q[0] ? 'a' : 'button'}>`).join('');
  $('#rnd').onclick = () => { location.hash = 'ch' + (2 + Math.floor(Math.random() * (B.length - 2))); };
  today ??= todos.filter(t => !isDone(t)).slice(0, 4);
  $('#todo').innerHTML = today.length ? today.map(t => tdRow('h' + t.id, isDone(t), t.x, `<a class="tag" style="margin-top:5px;background:${pt(t.n).t}" href="#ch${t.n}">${chn(t.n)} ${T(pt(t.n).name)}</a>`, 'todo="' + t.id + '"')).join('') : `<p>${L('모든 실천 항목을 마쳤습니다. 30일 계획으로 이어 가 보세요.', 'You finished every practice item. Carry on with the 30-day plan.')}</p>`;
  const tot = B.reduce((a, c) => a + c.min, 0), rd = B.reduce((a, c) => a + c.min * pc(c.n) / 100, 0), pm = PARTS.map(p => [p[0], B.filter(c => c.part === p[0])]);
  $('#time').innerHTML = `<div class="tm"><div><b>${L(`${Math.floor(tot / 60)}시간 ${tot % 60}분`, `${Math.floor(tot / 60)}h ${tot % 60}m`)}</b><small>${L('1분에 500자 기준', 'at 220 words a minute')}</small><span class="bar"><i style="width:${rd / tot * 100}%"></i></span><small>${rd ? L(`약 ${Math.round(rd)}분 읽음`, `about ${Math.round(rd)} min read`) : L('아직 읽기 전', 'Not started')}</small></div><ul>${pm.slice(1, 9).map(([n, cs]) => `<li><a href="#ch${cs[0].n}"><i class="dot" style="background:${P[n].c}"></i><span>${T(n)}</span><small>${L(`${cs.length}장 · ${cs.reduce((a, c) => a + c.min, 0)}분`, `${cs.reduce((a, c) => a + c.min, 0)} min`)}</small></a></li>`).join('')}</ul></div>`;
  const g = (l, a, b, c, h) => `<a class="gl" href="${h}" style="display:block"><div>${l}<span>${a} / ${b}</span></div><span class="bar"><i style="width:${a / b * 100}%;background:${c}"></i></span></a>`;
  $('#goal').innerHTML = g(L(B.length + '장 읽기', `Read ${B.length} chapters`), done, B.length, 'var(--g)', '#contents') + g(L('실천 항목', 'Practice items'), todos.filter(isDone).length, todos.length, 'var(--b)', '#plan') + g(L('30일 계획', '30-day plan'), Object.values(mem.plan).filter(Boolean).length, 30, 'var(--o)', '#plan') + `<p class="cap">${L('기록은 이 브라우저에만 저장됩니다.', 'Your progress is saved only in this browser.')}</p>`;
  $('#docs').innerHTML = [['channels', 'chan', 'g', L('채널', 'Channels'), L('네 채널 비교와 소개', 'The four, side by side')], ['videos', 'play', 'v', L('영상 사전', 'Video index'), L(V.length.toLocaleString() + '편 요약과 관련 장', V.length.toLocaleString() + ' summaries')], ['checks', 'check', 'b', L('사실 확인', 'Fact checks'), L(`주장 ${nC}건의 근거`, `Evidence for ${nC} claims`)], ['people', 'people', 'p', L('인물', 'People'), L(`${PP.length}명(팀)이 나온 영상`, `Videos of ${PP.length} people`)], ['notes', 'note', 'o', L('주석과 출처', 'Notes and sources'), L(`연구 자료 ${Object.keys(R).length}건`, `${Object.keys(R).length} studies and data`)]].map(d => `<a class="dc" href="#${d[0]}"><i style="background:var(--${d[2]}s)">${ic(d[1])}</i><span><b>${d[3]}</b><small>${d[4]}</small></span></a>`).join('');
  area();
}
$('#chs').addEventListener('click', e => { const b = e.target.closest('[data-ch]'); if (!b) return; mem.ch = b.dataset.ch; ST = SS[mem.ch]; cd = null; save(); drawHome(); cal(); $(`#chs [data-ch="${mem.ch}"]`).focus({ preventScroll: true }); });
/* 달력 */
let cm = [2026, 11], cd = null; const byDay = {}, onDay = d => (byDay[d] || []).filter(v => mem.ch === 'all' || cOf(v.k) === mem.ch);
function cal() {
  const [y, m] = cm, f = new Date(y, m, 1).getDay(), n = new Date(y, m + 1, 0).getDate(), id = d => `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`, a = y * 12 + m;
  $('#cal').innerHTML = `<div class="cm"><button class="ic" data-m="-1" aria-label="${L('이전 달', 'Previous month')}" ${a <= +SS.all.first.slice(0, 4) * 12 + +SS.all.first.slice(5, 7) - 1 ? 'disabled' : ''}>${ic('l')}</button><span aria-live="polite">${L(`${y}년 ${m + 1}월`, `${MON[m]} ${y}`)}</span><button class="ic" data-m="1" aria-label="${L('다음 달', 'Next month')}" ${a >= 2026 * 12 + 11 ? 'disabled' : ''}>${ic('r')}</button></div><div class="cg">${[...L('일월화수목금토', 'SMTWTFS')].map(d => `<span>${d}</span>`).join('')}${'<em></em>'.repeat(f)}${Array.from({ length: n }, (_, i) => { const vs = onDay(id(i + 1)); return vs.length ? `<button data-d="${id(i + 1)}" aria-pressed="${cd === id(i + 1)}" aria-label="${L(`${m + 1}월 ${i + 1}일, 영상 ${vs.length}편`, `${MON[m]} ${i + 1}, ${nv(vs.length)}`)}">${i + 1}<u>${vs.slice(0, 4).map(v => `<i style="background:${P[CAT[v.c][1]].c}"></i>`).join('')}</u></button>` : `<em>${i + 1}</em>`; }).join('')}</div>${cd ? `<div class="day">${onDay(cd).map(v => `<a href="#${v.k}">${esc(v.t)}<br><small>${CN[cOf(v.k)]} · ${v.x === 'm' ? memb() : vw(v.v)} · ${T(CAT[v.c][0])}</small></a>`).join('')}</div>` : `<p class="cap">${L('점은 그날 올라온 영상, 색은 주제입니다. 날짜를 눌러 보세요.', 'Dots are videos posted that day and colors are topics. Tap a date.')}</p>`}`;
}
$('#cal').addEventListener('click', e => { const m = e.target.closest('[data-m]'), d = e.target.closest('[data-d]'); if (m) { const a = cm[0] * 12 + cm[1] + +m.dataset.m; cm = [Math.floor(a / 12), a % 12]; cd = null; cal(); $(`#cal [data-m="${m.dataset.m}"]`)?.focus(); } else if (d) { cd = cd === d.dataset.d ? null : d.dataset.d; cal(); $(`#cal [data-d="${d.dataset.d}"]`)?.focus(); } });

/* 찾기 */
const norm = s => s.toLowerCase().replace(/\s+/g, '');
const hi = (s, q) => { const i = s.toLowerCase().indexOf(q.toLowerCase()); return i < 0 || !q ? esc(s) : esc(s.slice(0, i)) + '<mark>' + esc(s.slice(i, i + q.length)) + '</mark>' + esc(s.slice(i + q.length)); };
const plain = s => s.replace(/\[\^[^\]]+\]/g, '').replace(/\{((?:[vs]|[aht][ws])\d+)\}/g, (_, k) => vname(k)).replace(/\[\[\d+\|(.+?)\]\]/g, '$1').replace(/\*\*/g, '');
let SX = [];
function find(q) {
  const n = norm(q), out = { ch: [], v: [], p: [], c: [] }; if (!n) return out;
  for (const c of B) if (norm(c.t + c.one).includes(n)) out.ch.push([`ch${c.n}`, cht(c.n), c.one, 2]);
  for (const s of SX) { const a = s.h && norm(s.h).includes(n), i = s.x.toLowerCase().indexOf(q.toLowerCase()); if (a || i >= 0) out.ch.push([s.id, `${chn(s.n)} · ${s.h || L('시작하며', 'Opening')}`, i >= 0 ? (i > 24 ? '…' : '') + s.x.slice(Math.max(0, i - 24), i + 50) + '…' : s.x.slice(0, 70) + '…', a ? 1 : 0]); }
  out.ch.sort((a, b) => b[3] - a[3]);
  out.v = V.filter(v => norm(v.t + (EN ? v.kt : '')).includes(n)); const s2 = V.filter(v => !out.v.includes(v) && norm(v.s).includes(n)); out.v.push(...s2);
  out.c = CC.filter(c => norm(c.name + c.alias).includes(n));
  out.p = PP.map((p, i) => [p, i]).filter(([p]) => norm(p.n).includes(n));
  return out;
}
const q = $('#q'), hits = $('#hits'); let hot = -1;
function drawHits() {
  const s = q.value.trim(); hot = -1; if (!s || !B) { hits.hidden = true; q.setAttribute('aria-expanded', false); return; }
  const f = find(s), sec1 = (t, a) => a.length ? `<h3>${t}</h3>${a.join('')}` : '';
  hits.innerHTML = (sec1(L('채널', 'Channels'), f.c.map(c => `<a href="#channels">${hi(c.name, s)}<small>${nv(SS[c.n].n)} · ${esc(c.tag)}</small></a>`)) + sec1(L('책 본문', 'In the book'), f.ch.slice(0, 5).map(c => `<a href="#${c[0]}">${hi(c[1], s)}<small>${hi(c[2], s)}</small></a>`)) + sec1(L('인물', 'People'), f.p.slice(0, 3).map(([p, i]) => `<a href="#person-${i + 1}">${hi(p.n, s)}<small>${esc(p.r)} · ${L('영상 ', '')}${nv(p.k.length)}</small></a>`)) + sec1(L('영상 ', '') + nv(f.v.length), f.v.slice(0, 6).map(v => `<a href="#${v.k}">${hi(v.t, s)}${tl(v)}<small>${vfull(v.k)} · ${v.x === 'm' ? memb() : vw(v.v)}</small></a>`)) + (f.v.length > 6 ? `<a href="#videos" data-all><b>${L('영상 사전에서 모두 보기', 'See all in the video index')}</b></a>` : '')) || `<h3 style="padding:14px 10px">${L(`'${esc(s)}'에 맞는 내용이 없습니다. 더 짧은 말로 찾아보세요.`, `Nothing matches “${esc(s)}”. Try a shorter word.`)}</h3>`;
  hits.hidden = false; q.setAttribute('aria-expanded', true);
}
q.addEventListener('input', drawHits); q.addEventListener('focus', drawHits);
q.addEventListener('keydown', e => { const a = $$('a', hits); if (e.key === 'Escape') { hits.hidden = true; q.setAttribute('aria-expanded', false); } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); hot = (hot + (e.key === 'ArrowDown' ? 1 : -1) + a.length) % a.length; a.forEach((x, i) => x.classList.toggle('on', i === hot)); a[hot]?.scrollIntoView({ block: 'nearest' }); } else if (e.key === 'Enter' && a.length) { e.preventDefault(); a[Math.max(0, hot)].click(); } });
hits.addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; if (a.hasAttribute('data-all')) { Object.assign(F, { q: q.value.trim(), n: '', c: '', t: '', h: '', s: 'v', p: 0 }); if (location.hash === '#videos') { e.preventDefault(); route(); } } hits.hidden = true; q.setAttribute('aria-expanded', false); q.blur(); });

/* 고민 찾기 */
function ask(s) {
  const t = s.trim(), o = $('#askOut'); if (!t) { o.innerHTML = ''; return; }
  if (/죽고\s*싶|자살|자해|살기\s*싫|사라지고\s*싶|끝내고\s*싶|suicid|kill(ing)? myself|end(ing)? (my life|it all)|want to die|wish i (was|were) dead|(don'?t|do not) want to (live|be alive)|hurt(ing)? myself|self.?harm|better off dead|no reason to live/i.test(t)) { o.innerHTML = L('<p>많이 힘드신 것 같아요. 이 책보다 사람의 도움이 먼저입니다. 자살예방 상담전화 <b>109</b>는 24시간 받습니다. 지금 위험하다면 119나 112에 바로 연락하세요. 믿을 만한 사람에게 지금 마음을 말해 주는 것도 좋습니다.</p>', '<p>It sounds as if you are going through something very hard. A person can help you more than this book can. In Korea, call <b>109</b> at any hour. In the US, call or text <b>988</b>. Elsewhere, findahelpline.com lists local lines. If you are in danger right now, call your local emergency number. Telling someone you trust how you feel is a good step too.</p>'); return; }
  const low = t.toLowerCase(), w = low.split(/\s+/).filter(x => x.length > L(1, 4)), sc = B.map(c => { let n = 0; if (EN) { for (const k of (ASKE[c.n] || '').split(' ')) if (k && new RegExp(`\\b${k}${k.length < 4 ? '\\b' : ''}`).test(low)) n += 5; for (const x of w) { const r = x.replace(/[^a-z-]/g, '').slice(0, 7); if (r.length < 5) continue; if (c.t.toLowerCase().includes(r)) n += 3; if (c.one.toLowerCase().includes(r)) n += 2; } return [n, c]; } for (const k of (ASK[c.n] || '').split(' ')) if (k.length > 1 ? low.includes(k) : new RegExp(`(^|\\s)${k}($|\\s|이|을|를|은|는|에|도)`).test(low)) n += 5; for (const x of w) { const r = x.length > 2 ? x.slice(0, -1) : x; if (c.t.includes(r)) n += 3; if (c.one.includes(r)) n += 2; n += Math.min(2, SX.filter(s => s.n === c.n && ((s.h || '') + s.x).includes(r)).length * .5); } return [n, c]; }).filter(x => x[0] >= 1).sort((a, b) => b[0] - a[0]).filter((x, i, l) => x[0] >= l[0][0] * .45).slice(0, 3);
  o.innerHTML = sc.length ? sc.map(([, c]) => `<a href="#ch${c.n}"><b>${esc(cht(c.n))}</b><small>${esc(c.one)}</small></a>`).join('') : `<p>${L('딱 맞는 장을 찾지 못했습니다. 돈, 습관, 관계, 불안처럼 짧은 말로 다시 적어 보세요.', 'No chapter fits exactly. Try a short word such as money, habits, relationships or anxiety.')}</p>`;
}
$('#askChips').onclick = e => { const b = e.target.closest('button'); if (b && B) { $('#askQ').value = b.textContent; ask(b.textContent); } };
$('#ask').onsubmit = e => { e.preventDefault(); if (B) ask($('#askQ').value); };

/* 화면들 */
const crumb = (h, p) => `<header><h1 tabindex="-1">${h}</h1>${p ? `<p>${p}</p>` : ''}</header>`;
function vContents() {
  return `<div class="pg">${crumb(L('목차', 'Contents'), L('열 부, 서른두 장입니다. 순서대로 읽어도 되고 필요한 곳부터 펼쳐도 됩니다. 장마다 관련된 장으로 가는 링크가 있습니다.', 'Ten parts, thirty-two chapters. Read in order or open wherever you need. Every chapter links to related ones.'))}${PARTS.map(([n]) => `<section class="part"><h2><i class="dot" style="background:${P[n].c}"></i>${pno(P[n])} ${T(n)}<small>${mins(B.filter(c => c.part === n).reduce((a, c) => a + c.min, 0))}</small></h2><div class="cts">${B.filter(c => c.part === n).map(c => `<article class="card ct"><a href="#ch${c.n}"><span class="no" style="background:${P[n].s};margin:0">${c.n}</span><span><b>${esc(c.t)}</b><small>${mins(c.min)}${pc(c.n) ? ` · ${pc(c.n)}${L('% 읽음', '% read')}` : ''}</small></span></a><p>${esc(c.one)}</p><ol>${c.sec.map((s, i) => `<li><a href="#ch${c.n}-${i + 1}">${esc(s)}</a></li>`).join('')}</ol></article>`).join('')}</div></section>`).join('')}</div>`;
}
const doneT = on => on ? L('다 읽었어요', 'Finished') : L('다 읽음으로 표시', 'Mark as finished');
function vChapter(n) {
  const c = C[n], p = pt(n); let si = 0;
  const body = c.b.map(([k, x]) => k === 'h' ? `<h2 id="s${++si}" tabindex="-1">${esc(x)}</h2>` : k === 'p' ? `<p>${md(x, n)}</p>` : k === 'u' ? `<ul class="li">${x.map(l => `<li>${md(l, n)}</li>`).join('')}</ul>` : k === 't' ? `<div class="tbl"><table><thead><tr>${x[0].map(h => `<th>${md(h, n)}</th>`).join('')}</tr></thead><tbody>${x.slice(1).map(r => `<tr>${r.map(d => `<td>${md(d, n)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : chart(x)).join('');
  const core = V.filter(v => (where[v.k] || []).some(w => w[0] === n)), rel = V.filter(v => v.h.includes(n)), pr = C[n - 1], nx = C[n + 1];
  const back = B.filter(b => b.n !== n && b.links.has(n) && !c.go.some(g => g[0] === b.n));
  const vl = a => `<ul class="vl">${a.map(v => `<li><a href="#${v.k}" data-from><b>${esc(v.t)}</b><small>${CN[cOf(v.k)]} · ${v.x === 'm' ? memb() : vw(v.v)}</small></a></li>`).join('')}</ul>`;
  return `<div class="ch" style="--c:${p.c};--t:${p.t}"><div><article class="sheet"><div class="chh"><div class="k"><span class="no" style="background:${p.s}">${n}</span>${pno(p)} ${T(p.name)}</div><h1 tabindex="-1">${esc(c.t)}</h1><p class="one">${md(c.one, n)}</p><div class="m"><span>${mins(c.min)}</span><span>${L(`본문에 나온 영상 ${core.length}편`, `${nv(core.length)} cited`)}</span><span>${L(`주석 ${notes[n].length}개`, `${notes[n].length} notes`)}</span></div></div>
  <div class="tx" id="tx">${body}${n === 32 ? '<p><a class="btn" href="#plan" style="color:#fff">' + L('30일 계획표에 표시하기', 'Mark your 30-day plan') + '</a></p>' : ''}</div>
  ${c.checks.length ? `<section class="sec" id="fact"><h2 tabindex="-1">${L('사실 확인', 'Fact check')}<small>${L('영상 속 주장을 따로 찾은 자료와 맞춰 봤습니다', 'Claims in the videos, checked against other sources')}</small></h2>${c.checks.map(k => `<div class="ck"><span class="tag ${VERD[k[0]][1]}">${T(VERD[k[0]][0])}</span><b>${md(k[1], n)}</b><p>${md(k[2], n)}</p></div>`).join('')}</section>` : ''}
  <section class="sec"><h2>${L('해 보기', 'Try it')}</h2>${c.todo.map((t, i) => tdRow(`t${n}-${i}`, mem.todo[`${n}-${i}`], plain(t), '', `todo="${n}-${i}"`)).join('')}</section>
  <section class="sec"><h2>${L('이어 읽기', 'Read on')}</h2><div class="gos">${c.go.map(([g, w]) => `<a href="#ch${g}" data-from><b>${esc(cht(g))}</b><small>${esc(w)}</small></a>`).join('')}</div>${back.length ? `<p style="margin-top:16px;font-size:15px">${L('이 장을 언급한 곳', 'Mentioned in')}: ${back.map(b => `<a class="tag" style="background:${pt(b.n).t}" href="#ch${b.n}" data-from>${esc(cht(b.n))}</a>`).join(' ')}</p>` : ''}</section>
  <section class="sec"><h2>${L('본문에서 다룬 영상', 'Videos in this chapter')}<small>${L('조회수 순', 'by views')}</small></h2>${vl(core.slice(0, 8))}${core.length > 8 ? `<details class="toc"><summary>${L(`나머지 ${core.length - 8}편 펼치기`, `Show ${core.length - 8} more`)}</summary>${vl(core.slice(8))}</details>` : ''}${rel.length ? `<p style="margin-top:12px"><a class="btn ghost" href="#videos-ch${n}">${L(`이 장과 관련된 영상 ${rel.length}편 모두 보기`, `See all ${rel.length} related videos`)}</a></p>` : ''}</section>
  <section class="sec" id="nts"><h2>${L('주석', 'Notes')}</h2><ol class="nt">${notes[n].map((r, i) => `<li data-r="${r}"><button data-up="${r}" aria-label="${L(`본문의 주석 ${i + 1} 자리로`, `Back to note ${i + 1} in the text`)}">${i + 1}</button><span>${noteHTML(r)}</span></li>`).join('')}</ol></section></article>
  <nav class="pn" aria-label="${L('앞뒤 장', 'Previous and next chapter')}">${pr ? `<a href="#ch${pr.n}"><small>${L('이전 장', 'Previous')}</small><b>${esc(pr.t)}</b></a>` : ''}${nx ? `<a href="#ch${nx.n}"><small>${L('다음 장', 'Next')}</small><b>${esc(nx.t)}</b></a>` : ''}</nav></div>
  <aside class="rl"><div class="card"><details class="toc" ${innerWidth > 1240 ? 'open' : ''}><summary>${L('이 장의 순서', 'In this chapter')}</summary>${c.sec.map((s, i) => `<a class="tl" href="#ch${n}-${i + 1}">${esc(s)}</a>`).join('')}<a class="tl" href="#fact" data-jump="fact">${L('사실 확인', 'Fact check')}</a><a class="tl" href="#nts" data-jump="nts">${L('주석', 'Notes')}</a></details><button class="done r2" id="doneBtn" style="margin-top:10px" aria-pressed="${pc(n) >= 95}">${doneT(pc(n) >= 95)}</button></div><div class="card r2"><h2>${L('연결된 장', 'Linked chapters')}</h2>${[...c.links].filter(x => x !== n).sort((a, b) => a - b).map(g => `<a class="tl" href="#ch${g}" data-from>${esc(cht(g))}</a>`).join('')}</div></aside></div>`;
}
/* 영상 사전 */
const F = { n: '', q: '', c: '', t: '', h: '', s: 'v', p: 0 }, PER = 30;
const chLinks = v => { const w = where[v.k]; if (w?.length) { const s = new Map(); w.forEach(([n, i]) => { if (!s.has(n)) s.set(n, i); }); return [...s].map(([n, i]) => `<a class="tag" style="background:${pt(n).t}" href="#ch${n}${i ? '-' + i : ''}">${esc(cht(n))}</a>`).join(''); } return v.h.map(n => `<a class="tag" style="background:${pt(n).t}" href="#ch${n}">${esc(cht(n))}</a>`).join(''); };
const flag = v => v.x === 'm' ? `<span class="tag mid">${L('회원 전용 · 제목과 설명 기준', 'Members only · from title and description')}</span>` : v.x === 'n' ? `<span class="tag op">${L('자막 없음 · 제목과 설명 기준', 'No captions · from title and description')}</span>` : '';
const views = v => v.x === 'm' ? L('조회수 비공개', 'views hidden') : vw(v.v);
function vVideos() {
  return `<div class="pg">${crumb(L('영상 사전', 'Video index'), L(`네 채널의 영상 ${V.length.toLocaleString()}편을 하나씩 요약했습니다. 번호는 각 채널의 일반 영상과 쇼츠 안에서의 조회수 순위이며, 본문에서 쓰는 번호와 같습니다.`, `One summary for each of ${V.length.toLocaleString()} videos. The number is the rank by views among that channel's long videos or Shorts, the same number the chapters use. Titles are my translations, with the Korean original below.`))}<div class="flt"><div class="chips" id="fn" role="group" aria-label="${L('채널', 'Channel')}">${[['', L('모든 채널', 'All channels'), SS.all.n], ...CC.map(c => [String(c.n), c.name, SS[c.n].n])].map(c => `<button data-n1="${c[0]}" aria-pressed="${F.n === c[0]}">${esc(c[1])} ${c[2].toLocaleString()}</button>`).join('')}</div><div class="r"><input id="fq" type="search" placeholder="${L('제목과 요약에서 찾기', 'Search titles and summaries')}" aria-label="${L('영상 찾기', 'Search videos')}" value="${esc(F.q)}"><select id="fs" aria-label="${L('순서', 'Order')}">${[['v', L('인기순', 'Most viewed')], ['n', L('최신순', 'Newest')], ['o', L('오래된 순', 'Oldest')], ['l', L('긴 영상순', 'Longest')]].map(o => `<option value="${o[0]}" ${F.s === o[0] ? 'selected' : ''}>${o[1]}</option>`).join('')}</select><select id="ft" aria-label="${L('종류', 'Type')}">${[['', L('일반과 쇼츠', 'Long and Shorts')], ['v', L('일반 영상만', 'Long videos')], ['s', L('쇼츠만', 'Shorts')], ['m', L('회원 전용만', 'Members only')]].map(o => `<option value="${o[0]}" ${F.t === o[0] ? 'selected' : ''}>${o[1]}</option>`).join('')}</select><select id="fh" aria-label="${L('관련된 장', 'Related chapter')}"><option value="">${L('모든 장', 'All chapters')}</option>${B.map(c => `<option value="${c.n}" ${+F.h === c.n ? 'selected' : ''}>${esc(cht(c.n))}</option>`).join('')}</select></div><div class="chips" id="fc"><button data-c="" aria-pressed="${!F.c}">${L('모든 주제', 'All topics')}</button>${SS.all.cats.map(c => `<button data-c="${c[0]}" aria-pressed="${F.c === c[0]}"><i class="dot" style="background:${P[CAT[c[0]][1]].c}"></i>${T(c[1])}</button>`).join('')}</div></div><div id="cat"></div></div>`;
}
function drawCat(top) {
  const n = norm(F.q), cs = F.c.length > 1 ? F.c.split('') : [F.c];
  const a = V.filter(v => (!F.c || cs.includes(v.c)) && (!F.n || cOf(v.k) === F.n) && (!F.t || (F.t === 'm' ? v.x === 'm' : long(v.k) === (F.t === 'v'))) && (!F.h || v.h.includes(+F.h)) && (!n || norm(v.t + v.s + (EN ? v.kt : '')).includes(n)));
  a.sort({ v: (a, b) => b.v - a.v, n: (a, b) => b.d < a.d ? -1 : 1, o: (a, b) => a.d < b.d ? -1 : 1, l: (a, b) => b.l - a.l }[F.s]);
  const pn = Math.ceil(a.length / PER); F.p = Math.min(F.p, Math.max(0, pn - 1)); const any = F.n || F.q || F.c || F.t || F.h;
  const pages = [...new Set([0, F.p - 1, F.p, F.p + 1, pn - 1])].filter(i => i >= 0 && i < pn);
  $('#cat').innerHTML = `<div class="cnt"><span aria-live="polite">${nv(a.length)}${pn > 1 ? L(` 가운데 ${F.p * PER + 1}~${Math.min(a.length, F.p * PER + PER)}번째`, ` · ${F.p * PER + 1} to ${Math.min(a.length, F.p * PER + PER)}`) : ''}</span>${any ? `<button id="fx">${L('조건 지우기', 'Clear filters')}</button>` : ''}</div><div class="cat">${a.slice(F.p * PER, F.p * PER + PER).map(v => `<article class="card vi"><div class="rk"><b>${num(v.k)}</b><small>${long(v.k) ? L('영상', 'video') : L('쇼츠', 'Short')}</small></div><div><h3><a href="#${v.k}" data-from>${hi(v.t, F.q)}</a></h3>${EN ? `<p class="ko" lang="ko">${hi(v.kt, F.q)}</p>` : ''}<div class="mt">${cb(v.k)}<span>${views(v)}</span><span>${day(v.d)}</span><span>${hms(v.l)}</span><span>${T(CAT[v.c][0])}</span></div><p>${hi(v.s, F.q)}</p><div class="ls">${flag(v)}${chLinks(v)}<a class="yt" href="${yt(v.id)}" target="_blank" rel="noopener">${L('유튜브', 'YouTube')} ${ic('out')}</a></div></div></article>`).join('') || `<p class="wait">${L('조건에 맞는 영상이 없습니다. 검색어를 줄이거나 조건을 지워 보세요.', 'No videos match. Shorten the search or clear the filters.')}</p>`}</div>${pn > 1 ? `<nav class="pgn" aria-label="${L('쪽 이동', 'Pages')}"><button data-p="${F.p - 1}" ${F.p ? '' : 'disabled'} aria-label="${L('이전 쪽', 'Previous page')}">${ic('l')}</button>${pages.map((i, j) => (j && i - pages[j - 1] > 1 ? '<span>…</span>' : '') + `<button data-p="${i}" ${i === F.p ? 'aria-current="page"' : ''}>${i + 1}</button>`).join('')}<button data-p="${F.p + 1}" ${F.p < pn - 1 ? '' : 'disabled'} aria-label="${L('다음 쪽', 'Next page')}">${ic('r')}</button></nav>` : ''}`;
  if (top) scrollTo(0, 0);
}
function vVideo(k) {
  const v = K[k], i = num(k), pv = K[pre(k) + (i - 1)], nx = K[pre(k) + (i + 1)], ps = PP.map((p, j) => [p, j]).filter(([p]) => p.k.includes(k));
  const sim = V.filter(x => x !== v && x.c === v.c).map(x => [(x.h.some(h => v.h.includes(h)) ? 2 : 0) + (ps.some(([p]) => p.k.includes(x.k)) ? 3 : 0) + (where[x.k] ? 1 : 0) + (cOf(x.k) === cOf(k) ? 0 : .5), x]).sort((a, b) => b[0] - a[0] || b[1].v - a[1].v).slice(0, 6).map(x => x[1]);
  const at = [...new Set(Object.values(notes).flat().filter(r => r.startsWith(k + '@')))].sort((a, b) => sec(a.split('@')[1]) - sec(b.split('@')[1]));
  const w = where[k] || [], ws = [...new Map(w.map(x => [x.join('-'), x])).values()];
  return `<div class="v1"><article class="sheet"><div class="ls" style="display:flex;gap:7px;flex-wrap:wrap"><span class="tag" style="background:${P[CAT[v.c][1]].t}">${cap(bare(k))}</span>${cb(k)}<span class="tag" style="background:var(--soft)">${T(CAT[v.c][0])}</span>${flag(v)}</div><h1 tabindex="-1">${esc(v.t)}</h1>${EN ? `<p class="ko" lang="ko">${esc(v.kt)}</p>` : ''}<p class="sum">${esc(v.s)}</p><div class="fx"><div><small>${L('조회수', 'Views')}</small><b>${EN && v.x !== 'm' ? man(v.v) : views(v)}</b></div><div><small>${L('올린 날', 'Posted')}</small><b>${day(v.d)}</b></div><div><small>${L('길이', 'Length')}</small><b>${hms(v.l)}</b></div><div><small>${L(`채널 안 ${long(k) ? '일반 영상' : '쇼츠'} 순위`, `Rank among its ${long(k) ? 'long videos' : 'Shorts'}`)}</small><b>${L(i + '위', '#' + i)}</b></div></div><p><a class="btn" href="${yt(v.id)}" target="_blank" rel="noopener">${L('유튜브에서 보기', 'Watch on YouTube')} ${ic('out')}</a></p>${at.length ? `<p style="margin-top:16px;font-size:15px">${L('책에서 근거로 쓴 지점', 'Moments cited in the book')}: ${at.map(r => { const t = r.split('@')[1]; return `<a class="yt" style="text-decoration:underline;margin-right:8px" href="${yt(v.id, sec(t))}" target="_blank" rel="noopener">${t}</a>`; }).join(' ')}</p>` : ''}</article>
  <section class="card nb"><h2>${ws.length ? L('이 영상을 다룬 곳', 'Where the book uses this video') : L('함께 읽을 장', 'Chapters to read with it')}</h2><div class="gos">${ws.length ? ws.map(([n, s]) => `<a href="#ch${n}${s ? '-' + s : ''}"><b>${s ? esc(C[n].sec[s - 1]) : s === 0 ? L('시작하는 글', 'Opening') : L('사실 확인', 'Fact check')}</b><small>${esc(cht(n))}</small></a>`).join('') : v.h.map(n => `<a href="#ch${n}"><b>${esc(cht(n))}</b><small>${esc(C[n].one)}</small></a>`).join('')}</div>${ps.length ? `<div class="chips" style="margin-top:14px">${ps.map(([p, j]) => `<a href="#person-${j + 1}">${ic('people')}${esc(p.n)}</a>`).join('')}</div>` : ''}</section>
  <section class="card nb"><h2>${L('비슷한 영상', 'Similar videos')}</h2><ul class="vl">${sim.map(x => `<li><a href="#${x.k}"><b>${esc(x.t)}</b><small>${CN[cOf(x.k)]} · ${views(x)}</small></a></li>`).join('')}</ul></section>
  <nav class="pn" aria-label="${L('앞뒤 영상', 'Previous and next video')}">${pv ? `<a href="#${pv.k}"><small>${L(`${i - 1}위`, `#${i - 1}`)}</small><b>${esc(pv.t)}</b></a>` : ''}${nx ? `<a href="#${nx.k}"><small>${L(`${i + 1}위`, `#${i + 1}`)}</small><b>${esc(nx.t)}</b></a>` : ''}</nav></div>`;
}
function vPeople() {
  return `<div class="pg">${crumb(L('인물', 'People'), L('두 편 이상에 나온 사람과 연구팀입니다. 제목과 요약에 이름이 있는 영상을 셌고, AWAKE는 설명란의 출연자 목록까지 보았습니다. 실제보다 적을 수 있습니다.', 'People and research teams who appear in two or more videos. I counted videos that name them in the title or summary and, for AWAKE, in the cast list of the description. The real number may be higher. Korean names are romanized and may differ from the spelling a person uses.'))}<div class="pg2">${PP.map((p, i) => `<article class="card pe" id="p${i + 1}" tabindex="-1"><div class="hd"><span class="av" style="background:${avc(i)}">${esc(ini(p.n))}</span><div><h2>${esc(p.n)}</h2><small>${esc(p.r)}</small></div></div><small>${L(`영상 ${p.k.length}편 · 조회수 ${man(p.v)} 회`, `${nv(p.k.length)} · ${vw(p.v)}`)}</small><div class="ls" style="display:flex;flex-wrap:wrap;gap:6px;margin:8px 0">${p.h.map(n => `<a class="tag" style="background:${pt(n).t}" href="#ch${n}" data-from>${esc(cht(n))}</a>`).join('')}</div><ul class="vl">${p.k.slice(0, 2).map(k => `<li><a href="#${k}" data-from><b>${esc(K[k].t)}</b><small>${CN[cOf(k)]} · ${views(K[k])}</small></a></li>`).join('')}</ul>${p.k.length > 2 ? `<details><summary>${L(`나머지 ${p.k.length - 2}편`, `${p.k.length - 2} more`)}</summary><ul class="vl">${p.k.slice(2).map(k => `<li><a href="#${k}" data-from><b>${esc(K[k].t)}</b><small>${CN[cOf(k)]} · ${views(K[k])}</small></a></li>`).join('')}</ul></details>` : ''}</article>`).join('')}</div></div>`;
}
let ckF = '';
function vChecks() {
  const all = B.flatMap(c => c.checks.map(k => [c, k]));
  return `<div class="pg">${crumb(L('사실 확인', 'Fact checks'), L('영상에 나온 말 가운데 따져 볼 만한 주장을 골라 자료와 맞춰 봤습니다. 의견으로 분류한 것은 맞고 틀림을 가릴 수 없는 조언입니다.', 'Claims from the videos that deserved a closer look, checked against other sources. Those marked as opinion are advice that cannot be called right or wrong.'))}<div class="chips" id="ckf" style="margin-bottom:14px"><button data-v="" aria-pressed="${!ckF}">${L('모두', 'All')} ${all.length}</button>${Object.entries(VERD).map(([k, v]) => `<button data-v="${k}" aria-pressed="${ckF === k}">${T(v[0])} ${all.filter(a => a[1][0] === k).length}</button>`).join('')}</div>${B.filter(c => c.checks.some(k => !ckF || k[0] === ckF)).map(c => `<section class="card nb"><h2><a href="#ch${c.n}" data-from>${esc(cht(c.n))}</a></h2>${c.checks.filter(k => !ckF || k[0] === ckF).map(k => `<div class="ck"><span class="tag ${VERD[k[0]][1]}">${T(VERD[k[0]][0])}</span><b>${md(k[1], c.n)}</b><p>${md(k[2], c.n)}</p></div>`).join('')}</section>`).join('')}</div>`;
}
function vPlan() {
  const cut = [7, 14, 21, 30]; let d = 0;
  return `<div class="pg">${crumb(L('30일 실천 계획', '30-day practice plan'), L('하나만 골라 30일 동안 해 보세요. 표시는 이 브라우저에만 저장됩니다. 계획을 세운 까닭은 32장에 있습니다.', 'Choose just one thing and try it for 30 days. Marks are saved only in this browser. Chapter 32 explains why the plan looks like this.'))}<div class="card" style="margin-bottom:14px"><div class="gl" style="padding:0"><div>${L('해낸 날', 'Days done')}<span id="plN"></span></div><span class="bar"><i id="plB"></i></span></div></div><div class="wks">${L(WEEKS, WEEKSE).map((w, i) => { const s = d; d = cut[i]; return `<section class="card wk"><h2>${w}</h2>${PLAN.slice(s, d).map((p, j) => tdRow('pl' + (s + j + 1), mem.plan[s + j + 1], L(`${s + j + 1}일 · ${p[0]}`, `Day ${s + j + 1} · ${PLANE[s + j][0]}`), `<small>${esc(L(p[2], PLANE[s + j][1]))} · <a href="#ch${p[1]}" data-from>${chn(p[1])}</a></small>`, `plan="${s + j + 1}"`)).join('')}</section>`; }).join('')}</div><section class="card nb" style="margin-top:14px"><h2>${L('장마다 나온 실천 항목', 'Practice items from each chapter')}</h2>${B.map(c => c.todo.map((t, i) => tdRow(`a${c.n}-${i}`, mem.todo[`${c.n}-${i}`], plain(t), `<a class="tag" style="background:${pt(c.n).t};margin-top:4px" href="#ch${c.n}" data-from>${chn(c.n)}</a>`, `todo="${c.n}-${i}"`)).join('')).join('')}</section></div>`;
}
const planBar = () => { const n = Object.values(mem.plan).filter(Boolean).length; if ($('#plN')) { $('#plN').textContent = `${n} / 30`; $('#plB').style.width = n / 30 * 100 + '%'; } };
function vNotes() {
  const rs = Object.values(R), li = r => `<div class="rf"><span class="tag ${r.g === 'c' ? 'ok' : 'op'}">${r.g === 'c' ? L('웹에서 확인', 'Checked online') : L('서지 정보만', 'Citation only')}</span> ${esc(r.t)} <a href="${esc(r.u)}" target="_blank" rel="noopener">${L('원문 보기', 'Open source')}</a> ${(refIn[r.k] || []).map(n => `<a class="tag" style="background:${pt(n).t};color:var(--ink);text-decoration:none" href="#ch${n}" data-from>${chn(n)}</a>`).join(' ')}</div>`;
  return `<div class="pg">${crumb(L('주석과 출처', 'Notes and sources'), L('무엇을 보고 썼는지, 무엇을 확인하지 못했는지 적었습니다.', 'What I worked from, and what I could not confirm.'))}<section class="card nb">${L(`<h2>이 책을 만든 방법</h2><p>2026년 12월 25일에 공개되어 있던 유튜브 채널 네 곳의 영상을 대상으로 했습니다. 두 곳은 전부, 두 곳은 인기순으로 골라 정리했습니다.</p><ul class="dl"><li><b>동기부여학과</b> 일반 영상 506편과 쇼츠 377편, 전부입니다. 채널에 표시된 편수는 895편이지만 목록에 나오는 영상은 883편입니다. 회원 전용 ${V.filter(v => v.x === 'm').length}편과 자막이 없거나 거의 없는 ${V.filter(v => v.x === 'n' && cOf(v.k) === '1').length}편은 제목과 설명만 보고 정리했습니다.</li><li><b>짧은명언:AWAKE</b> 일반 영상 119편과 쇼츠 21편, 전부입니다. 모두 자막이 있습니다. 10분이 넘는 11편 가운데 10편은 앞서 올린 장면을 다시 엮은 모음이라 요약도 겹칩니다.</li><li><b>하와이 대저택</b> 일반 영상 1,469편 가운데 인기순 300편, 쇼츠 1,106편 가운데 인기순 200편입니다. 라이브 9편은 뺐습니다.</li><li><b>스터디언</b> 일반 영상 5,637편 가운데 인기순 300편, 쇼츠 1,394편 가운데 인기순 200편입니다. 출판사 상상스퀘어가 운영하는 채널이라, 자사 책이나 상품을 알리는 영상은 요약에 그렇게 적었습니다.</li></ul><p>학과와 AWAKE는 자막 전체를 바탕으로 썼습니다. 하와이 대저택과 스터디언의 긴 영상은 자막의 처음과 가운데, 끝부분과 설명란을 읽고 요약했습니다. 한 시간이 넘는 강연에서는 빠진 내용이 있을 수 있습니다. 두 채널에서 자막이 없는 ${V.filter(v => v.x === 'n' && cOf(v.k) > '2').length}편은 제목과 설명만 보았습니다.</p><p>자막은 대부분 자동으로 만들어진 것이라 숫자나 이름이 틀렸을 수 있습니다. 여러 사람의 말을 이어 붙인 AWAKE 영상은 누가 한 말인지 자막에 나오지 않아, 설명란의 출연자 목록과 말의 내용으로 짐작한 곳이 있습니다. 확실하지 않으면 이름을 쓰지 않았습니다.</p><p>요약은 일부를 자막과 다시 대조해 고쳤지만 ${V.length.toLocaleString()}편 전부를 두 번 확인하지는 못했습니다. 중요한 내용은 영상에서 직접 확인하세요.</p><p>AI(클로드)가 정리하고 썼습니다. 주제 분류와 관련 장 연결은 글쓴 쪽의 판단입니다. 영상 속 수입, 매출, 효과는 말한 사람의 주장이며 따로 감사받은 숫자가 아닙니다. 투자, 건강, 법률 결정은 전문가와 상의하세요.</p>`, `<h2>How this book was made</h2><p>It covers four YouTube channels as they stood in public on December 25, 2026. Two are included in full, and for two I chose the most viewed videos.</p><ul class="dl"><li><b>Motivation Class (동기부여학과)</b> All 506 long videos and 377 Shorts. The channel shows a count of 895, but its lists contain 883. The ${V.filter(v => v.x === 'm').length} members-only videos and ${V.filter(v => v.x === 'n' && cOf(v.k) === '1').length} with few or no captions are summarized from title and description only.</li><li><b>AWAKE (짧은명언:AWAKE)</b> All 119 long videos and 21 Shorts, every one with captions. Ten of the eleven videos over ten minutes are compilations of earlier scenes, so their summaries overlap.</li><li><b>Hawaii's Palace (하와이 대저택)</b> The 300 most viewed of 1,469 long videos and the 200 most viewed of 1,106 Shorts. Nine live streams are left out.</li><li><b>Studian (스터디언)</b> The 300 most viewed of 5,637 long videos and the 200 most viewed of 1,394 Shorts. The publisher Sangsang Square runs the channel, so summaries say when a video promotes its own books or products.</li></ul><p>For Motivation Class and AWAKE I worked from the full captions. For long videos of Hawaii's Palace and Studian I read the beginning, middle and end of the captions and the description, so something may be missing from talks of more than an hour. The ${V.filter(v => v.x === 'n' && cOf(v.k) > '2').length} without captions on those two channels rest on title and description only.</p><p>Most captions are generated automatically, so numbers and names may be wrong. AWAKE joins many people's words without showing who is speaking, so in places I inferred the speaker from the cast list and the content. Where I was not sure, I left the name out.</p><p>I checked some summaries against the captions again and corrected them, but not all ${V.length.toLocaleString()} twice. For anything important, please check the video itself.</p><p>An AI (Claude) organized and wrote this. The English edition is a translation of the Korean one, including the video titles, and the videos themselves are mostly in Korean. Topics and links to chapters are the writer's judgment. Income, sales and effects in the videos are the speakers' claims, not audited figures. Talk to a professional before decisions about investing, health or law.</p>`)}</section><section class="card nb"><h2>${L(`연구와 통계 자료 ${rs.length}건`, `${rs.length} studies and statistics`)}</h2><p>${L("'웹에서 확인'은 해당 페이지의 초록이나 본문 일부를 확인한 자료이고, '서지 정보만'은 잘 알려진 논문이지만 이번에 원문을 다시 열어 보지 못한 자료입니다.", '“Checked online” means I read the abstract or part of the page. “Citation only” marks well-known papers whose text I did not reopen this time.')}</p>${rs.sort((a, b) => a.g < b.g ? 1 : -1).map(li).join('')}</section><section class="card nb"><h2>${L('장별 주석', 'Notes by chapter')}</h2>${B.filter(c => notes[c.n].length).map(c => `<details><summary>${esc(cht(c.n))} · ${notes[c.n].length}${L('개', '')}</summary><ol class="nt">${notes[c.n].map((r, i) => `<li><b>${i + 1}</b><span>${noteHTML(r)}</span></li>`).join('')}</ol></details>`).join('')}</section></div>`;
}

/* 채널 */
const CMP = [
['노력', '오래보다 방향. 큰 지렛대가 되는 일부터 고른다', '양을 채우고 끝까지 간다. 노력은 내 책임이다', '꾸준함은 좋아하는 마음에서 온다', '어렵게 외워야 남는다. 편한 공부를 의심한다', '양과 방법을 함께 점검한다', [21, 27]],
['실패', '빨리 실패하고 빨리 배운다', '해 보지 않은 것이 실패다. 실패도 과정이다', '성공하는 길은 원래 별로다', '실패해도 괜찮을 여유를 만든다', '잃어도 되는 만큼 시도하고, 그만둘 기준도 정한다', [4, 22]],
['습관', '의지보다 환경을 바꾼다', '나와 한 작은 약속을 지킨다', '비우고 정리하면 삶이 따라온다', '하지 말아야지 대신 할 일을 정한다', '환경을 먼저 바꾸고 약속은 작게 잡는다', [8, 29]],
['믿음', '원하는 모습을 그리고 계획을 붙인다', '각오가 태도를 바꾼다', '간절히 믿으면 현실이 된다', '되고 싶은 미래의 내가 되어 오늘을 산다', '상상은 방향을 잡는 데까지. 그다음은 계획이다', [5, 6]],
['돈', '자산, 현금흐름, 부의 삼각형', '벌고 모으고 쓰고 불리고 지키는 다섯 능력', '돈은 신용이다. 오래 들고 자존심에 쓰지 않는다', '공부하고 오래 본다. 부자는 운의 몫도 크다', '규칙적인 돈부터 만들고 지키는 힘을 기른다', [10, 11]],
['마음', '감정보다 행동을 먼저 정한다', '지친 날에는 할 수 있는 만큼만 한다', '혼자 있는 시간을 견디는 힘을 기른다', '알아차리고, 거리를 두고, 몸을 움직인다', '설명은 의심하고 연습은 해 보고 고른다', [28, 23]],
['사람', '앞선 사람에게 배운다', '힘들 때 믿어 준 사람을 기억한다', '나이 들수록 관계를 줄이고 다시 고른다', '잘하려 애쓰기보다 부담을 줄인다', '배울 사람과 기댈 사람은 다를 수 있다', [19, 25]],
['책', '성공한 사람의 책에서 원리를 뽑는다', '한 문장이 하루를 버티게 한다', '같은 책을 여러 번 읽고 따라 한다', '읽은 것을 쓰고 말해야 남는다', '한 권에서 하나를 꺼내 써 본다', [26, 9]],
['AI', '도구로 부리고 사업 기회를 찾는다', '사람만 할 수 있는 일이 무엇인지 묻는다', '역할과 맥락을 자세히 준다', '사라질 직업을 경고하고 검토하게 시킨다', '맡길 일과 맡기지 않을 일을 나눈다', [17, 18]]];
function vChannels() {
  return `<div class="pg">${crumb(L('채널', 'Channels'), L('이 서재에 담은 유튜브 채널입니다. 같은 주제를 어떻게 다르게 말하는지 나란히 놓았습니다.', 'The YouTube channels in this library, set side by side to show how differently they speak on the same topic.'))}<div class="chg">${CC.map(c => { const s = SS[c.n], t = V.filter(v => cOf(v.k) === String(c.n)).slice(0, 3); return `<section class="card cc"><div class="hd"><span class="ca c${c.n}" aria-hidden="true">${MK[c.n]}</span><div><h2>${esc(c.name)}</h2><small>${EN && c.kn !== c.name ? `<span lang="ko">${esc(c.kn)}</span> · ` : ''}<span lang="ko">${esc(c.handle)}</span></small></div></div><p>${esc(c.d)}</p><p class="sc"><b>${L('담은 범위', 'Included')}</b> ${esc(c.sc)}</p><div class="fx"><div><small>${L('정리한 영상', 'Videos')}</small><b>${s.n}${L('편', '')}</b></div><div><small>${L('담은 영상의 조회수', 'Their views')}</small><b>${man(s.total)}</b></div><div><small>${L('재생 시간', 'Running time')}</small><b>${L(`약 ${s.hours}시간`, `~${s.hours} h`)}</b></div></div><h3>${L('많이 본 영상', 'Most viewed')}</h3><ul class="vl">${t.map(v => `<li><a href="#${v.k}" data-from><b>${esc(v.t)}</b><small>${cap(bare(v.k))} · ${views(v)}</small></a></li>`).join('')}</ul><h3>${L('이 채널을 많이 다룬 장', 'Chapters that use it most')}</h3><div class="ls" style="display:flex;flex-wrap:wrap;gap:6px">${c.go.map(n => `<a class="tag" style="background:${pt(n).t}" href="#ch${n}" data-from>${esc(cht(n))}</a>`).join('')}</div><p class="ac"><a class="btn" href="#videos-c${c.n}">${L(`영상 ${s.n}편 보기`, `See ${s.n} videos`)}</a><a class="btn ghost" href="${esc(c.url)}" target="_blank" rel="noopener">${L('유튜브 채널', 'YouTube channel')} ${ic('out')}</a></p></section>`; }).join('')}</div>
  <section class="card nb">${mix()}</section>
  <section class="card nb"><h2>${L('같은 주제, 다른 말', 'Same topic, different words')}</h2><p>${L('네 채널에서 자주 나온 주장을 한 줄씩 줄이고 이 책의 정리를 붙였습니다. 자세한 근거는 각 장에 있습니다.', "Each channel's usual claim in one line, followed by this book's take. The chapters give the evidence.")}</p><div class="tbl cmp"><table><thead><tr><th>${L('주제', 'Topic')}</th>${CC.map(c => `<th>${esc(c.name)}</th>`).join('')}<th>${L('이 책의 정리', "This book's take")}</th></tr></thead><tbody>${CMP.map((x, i) => EN ? [...CMPE[i], x[6]] : x).map(r => `<tr><td><b>${r[0]}</b></td>${CC.map((c, i) => `<td data-l="${esc(c.name)}">${r[i + 1]}</td>`).join('')}<td data-l="${L('이 책의 정리', "This book's take")}">${r[5]} ${r[6].map(n => `<a class="tag" style="background:${pt(n).t}" href="#ch${n}" data-from>${chn(n)}</a>`).join(' ')}</td></tr>`).join('')}</tbody></table></div></section></div>`;
}

/* 길 찾기 */
const pos = {}; let cur = null, linked = false, ret = null, first = true;
const NAV = [['home', 'home', '홈', 'Home'], ['contents', 'list', '목차', 'Contents', 32], ['channels', 'chan', '채널', 'Channels', 4], ['videos', 'play', '영상 사전', 'Videos', '2,023'], ['people', 'people', '인물', 'People'], ['checks', 'check', '사실 확인', 'Fact checks'], ['plan', 'plan', '실천 계획', '30-day plan'], ['notes', 'note', '주석과 출처', 'Sources']];
function route() {
  const h = location.hash.slice(1) || 'home', m = h.match(/^ch(\d+)(?:-(\d+))?$/), link = linked; linked = false; closePop(); closeSide();
  let nav = h, html = null, after = null, jump = null;
  if (m && C[m[1]]) { const n = +m[1]; nav = 'contents'; jump = m[2] ? 's' + m[2] : null; if (cur?.n !== n) { html = vChapter(n); after = () => { mem.seen = [n, ...mem.seen.filter(x => x !== n)].slice(0, 8); save(); }; } cur = { n, h }; document.title = `${cht(n)} · ${L('자람 서재', 'Jaram Library')}`; }
  else {
    if (K[h]) { nav = 'videos'; html = vVideo(h); }
    else if (/^videos(-|$)/.test(h)) { nav = 'videos'; const x = h.slice(7); if (/^c[1-4]$/.test(x)) Object.assign(F, { n: x[1], q: '', c: '', t: '', h: '', s: 'v', p: 0 }); else if (/^ch\d+$/.test(x)) Object.assign(F, { n: '', q: '', c: '', t: '', h: x.slice(2), s: 'v', p: 0 }); else if (x) { const p = PARTS.find((p, i) => i && p[2] === x); if (p) Object.assign(F, { n: mem.ch === 'all' ? '' : mem.ch, q: '', t: '', h: '', p: 0, c: Object.keys(CAT).filter(k => CAT[k][1] === p[0]).join('') }); } html = vVideos(); after = () => drawCat(); }
    else if (/^people$|^person-\d+$/.test(h)) { nav = 'people'; html = vPeople(); if (h !== 'people') jump = 'p' + h.slice(7); }
    else if (h === 'contents') html = vContents(); else if (h === 'channels') html = vChannels(); else if (h === 'checks') html = vChecks(); else if (h === 'plan') { html = vPlan(); after = planBar; } else if (h === 'notes') html = vNotes(); else nav = 'home';
    cur = { h }; document.title = L('자람 서재', 'Jaram Library');
  }
  home.hidden = nav !== 'home'; view.hidden = nav === 'home';
  if (nav === 'home') { drawHome(); view.innerHTML = ''; } else if (html != null) { view.innerHTML = html; after?.(); }
  $$('#nav a').forEach(a => a.dataset.nav === nav ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  const bk = $('#back'); if (ret && ret.h !== h) { bk.hidden = false; bk.href = '#' + ret.h; bk.innerHTML = `${ic('l')}${esc(ret.l)}`; } else { bk.hidden = true; ret = null; }
  progress();
  const back = !link && pos[h] != null;
  if (back) scrollTo(0, pos[h]); else if (jump && $('#' + jump)) $('#' + jump).scrollIntoView(); else if (!first || html) scrollTo(0, 0);
  if (!first && link) (jump && $('#' + jump) || $('#view h1') || main).focus({ preventScroll: true });
  first = false; spy();
}
addEventListener('hashchange', route);
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (a && !e.defaultPrevented && B) {
    if (a.dataset.jump) { e.preventDefault(); $('#' + a.dataset.jump).scrollIntoView(); return; }
    if (a.dataset.k && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); popVideo(a); return; }
    const to = a.getAttribute('href').slice(1); if (cur) pos[cur.h] = scrollY;
    if (a.id === 'back') { ret = null; linked = false; } else { linked = true; const from = cur?.n; if ((a.hasAttribute('data-from') || a.closest('#pop')) && !(from && to.match(new RegExp(`^ch${from}(-|$)`)))) ret = { h: cur.h, l: from ? L(`${from}장 읽던 곳으로`, `Back to chapter ${from}`) : K[cur.h] ? L('보던 영상으로', 'Back to the video') : L('보던 목록으로', 'Back to the list') }; else if (!a.closest('.v1,.pn')) ret = null; }
    if ('#' + to === (location.hash || '#home')) { e.preventDefault(); route(); }
  }
});
/* 읽은 만큼 기록하고 현재 절 표시 */
let tick = 0;
function spy() {
  const tx = $('#tx'); if (!cur?.n || !tx) return;
  const r = tx.getBoundingClientRect(), f = Math.max(0, Math.min(100, (innerHeight - r.top) / r.height * 100)), n = cur.n;
  if (f > (mem.read[n] || 0) && scrollY > 40) { mem.read[n] = f > 97 ? 100 : f; save(); progress(); const b = $('#doneBtn'); if (b && pc(n) >= 95) { b.setAttribute('aria-pressed', true); b.textContent = doneT(true); } }
  let i = 0; $$('#tx h2').forEach((h, j) => { if (h.getBoundingClientRect().top < 150) i = j + 1; }); $$('.rl .tl[href^="#ch' + n + '-"]').forEach((a, j) => j + 1 === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
}
addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(() => { tick = 0; spy(); }); }, { passive: true });

/* 쪽지 창 */
const pop = $('#pop'); let opener = null;
function openPop(el, html) { opener?.classList.remove('on'); opener = el; el.classList.add('on'); pop.innerHTML = `<button class="ic cl" aria-label="${L('닫기', 'Close')}">${ic('x')}</button>` + html; pop.hidden = false; const r = el.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight; pop.style.left = Math.max(12, Math.min(innerWidth - w - 12, r.left - 30)) + 'px'; pop.style.top = (r.bottom + h + 14 < innerHeight ? r.bottom + 8 : Math.max(12, r.top - h - 8)) + 'px'; $('.cl', pop).onclick = () => { const o = opener; closePop(); o?.focus({ preventScroll: true }); }; }
function closePop() { pop.hidden = true; opener?.classList.remove('on'); opener = null; }
function popVideo(a) { const k = a.dataset.k, v = K[k]; openPop(a, `<b>${esc(v.t)}</b>${tl(v)}<small>${vfull(k)} · ${views(v)} · ${day(v.d)} · ${hms(v.l)}</small><p>${esc(v.s)}</p><div class="ac"><a class="btn" href="#${k}">${L('자세히', 'Details')}</a><a class="btn ghost" href="${yt(v.id)}" target="_blank" rel="noopener">${L('유튜브', 'YouTube')} ${ic('out')}</a></div>`); }
function popNote(b) { const r = b.dataset.n; if (r.includes('@')) { const [k, t] = r.split('@'), v = K[k]; openPop(b, `<b>${esc(v.t)}</b>${tl(v)}<small>${L(`주석 ${b.textContent} · ${vfull(k)}의 ${t} 지점`, `Note ${b.textContent} · ${vfull(k)} at ${t}`)}</small><p>${esc(v.s)}</p><div class="ac"><a class="btn" href="${yt(v.id, sec(t))}" target="_blank" rel="noopener">${L(t + '부터 보기', 'Watch from ' + t)} ${ic('out')}</a><a class="btn ghost" href="#${k}">${L('영상 정리', 'Summary')}</a></div>`); } else { const x = R[r]; openPop(b, `<b>${L('주석', 'Note')} ${b.textContent}</b><small>${x.g === 'c' ? L('웹에서 확인한 자료', 'Checked online') : L('서지 정보만 확인한 자료', 'Citation details only')}</small><p>${esc(x.t)}</p><div class="ac"><a class="btn" href="${esc(x.u)}" target="_blank" rel="noopener">${L('원문 보기', 'Open source')} ${ic('out')}</a><a class="btn ghost" href="#notes">${L('모든 출처', 'All sources')}</a></div>`); } }
document.addEventListener('click', e => {
  const f = e.target.closest('.fn'), up = e.target.closest('[data-up]');
  if (f) { opener === f ? closePop() : popNote(f); return; }
  if (up) { const t = $$('.fn', view).find(x => x.dataset.n === up.dataset.up); t?.scrollIntoView({ block: 'center' }); t?.focus({ preventScroll: true }); return; }
  if (!e.target.closest('#pop') && !e.target.closest('[data-k]')) closePop();
  if (!e.target.closest('.find')) { hits.hidden = true; q.setAttribute('aria-expanded', false); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (!pop.hidden) { const o = opener; closePop(); o?.focus({ preventScroll: true }); } closeSide(true); } });

/* 표시와 조건 */
document.addEventListener('change', e => {
  const t = e.target; if (t.dataset.todo) { const on = t.checked; on ? mem.todo[t.dataset.todo] = 1 : delete mem.todo[t.dataset.todo]; save(); $$(`[data-todo="${t.dataset.todo}"]`).forEach(x => x.checked = on); if (!home.hidden) { const id = t.id; drawHome(); $('#' + id)?.focus(); } }
  if (t.dataset.plan) { t.checked ? mem.plan[t.dataset.plan] = 1 : delete mem.plan[t.dataset.plan]; save(); planBar(); }
  const m = { fs: 's', ft: 't', fh: 'h' }[t.id]; if (m) { F[m] = t.value; F.p = 0; drawCat(); }
});
let wait; view.addEventListener('input', e => { if (e.target.id === 'fq') { clearTimeout(wait); wait = setTimeout(() => { F.q = e.target.value.trim(); F.p = 0; drawCat(); }, 160); } });
view.addEventListener('click', e => {
  const c = e.target.closest('#fc button'), p = e.target.closest('[data-p]'), v = e.target.closest('#ckf button');
  const fn = e.target.closest('#fn button'); if (fn) { F.n = fn.dataset.n1; F.p = 0; $$('#fn button').forEach(b => b.setAttribute('aria-pressed', b === fn)); drawCat(); }
  if (c) { F.c = c.dataset.c; F.p = 0; $$('#fc button').forEach(b => b.setAttribute('aria-pressed', b === c)); drawCat(); }
  if (p && !p.disabled) { F.p = +p.dataset.p; drawCat(true); }
  if (v) { ckF = v.dataset.v; view.innerHTML = vChecks(); $(`#ckf [data-v="${ckF}"]`).focus(); }
  if (e.target.closest('#fx')) { Object.assign(F, { n: '', q: '', c: '', t: '', h: '', p: 0 }); view.innerHTML = vVideos(); drawCat(); $('#fq').focus(); }
  const d = e.target.closest('#doneBtn'); if (d) { const on = pc(cur.n) < 95; mem.read[cur.n] = on ? 100 : 0; save(); d.setAttribute('aria-pressed', on); d.textContent = doneT(on); progress(); }
});

/* 메뉴, 글자, 밝기 */
const side = $('#side'), veil = $('#veil'), mb = $('#menuBtn');
function closeSide(f) { if (!side.classList.contains('open')) return; side.classList.remove('open'); veil.hidden = true; mb.setAttribute('aria-expanded', false); if (f === true) mb.focus(); }
mb.onclick = () => { side.classList.add('open'); veil.hidden = false; mb.setAttribute('aria-expanded', true); $('#nav a').focus(); }; veil.onclick = () => closeSide(true);
const SZ = [16, 17, 19, 21], size = () => document.documentElement.style.setProperty('--fs', SZ[mem.size] + 'px'); size();
$('#sizeBtn').onclick = e => { mem.size = (mem.size + 1) % 4; size(); save(); $('#sizeBtn').setAttribute('aria-label', L(`글자 크기 바꾸기, 지금 ${SZ[mem.size]}`, `Change text size, now ${SZ[mem.size]}`)); };
$('#themeBtn').onclick = () => { const r = document.documentElement, dk = r.dataset.theme ? r.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches; r.dataset.theme = dk ? 'light' : 'dark'; };

/* 그림 속 책등: 부로 가는 링크 */
const spines = () => $('#spines').innerHTML = [...TOP].reverse().map(([n], i) => { const w = [92, 88, 84, 98, 90, 106, 96, 112][i], x = 26 + (112 - w) / 2 + [2, -4, 4, -3, 5, -2, 3, 0][i], y = 94 + i * 14; return `<a href="#ch${{ 마음: 2, 행동: 6, 돈: 10, 사업: 12, 'AI 시대': 17, '사람과 삶': 19, '다시 일어서기': 21, '배움과 돌봄': 26 }[n]}" aria-label="${T(n)}"><rect x="${x}" y="${y}" width="${w}" height="13" rx="2.5" fill="${P[n].s}"/><path d="M${x + 7} ${y}v13M${x + w - 7} ${y}v13" stroke="#fff" stroke-opacity=".45" stroke-width="1.5"/><text x="${x + w / 2}" y="${y + 10.2}" text-anchor="middle">${EN ? { 마음: 'Mind', 행동: 'Action', 돈: 'Money', 사업: 'Business', 'AI 시대': 'AI', '사람과 삶': 'People', '다시 일어서기': 'Recovery', '배움과 돌봄': 'Learning' }[n] : n}</text></a>`; }).join('');

/* 자료 읽기 */
const get = f => fetch(f).then(r => { if (!r.ok) throw Error(f); return r.json(); }), RAW = {};
const load = l => RAW[l] ??= Promise.all((l === 'en' ? ['book.en.json', 'videos.en.json', 'refs.en.json', 'people.en.json', 'channels.en.json'] : ['book.json', 'videos.json', 'refs.json', 'people.json', 'stat.json', 'channels.json']).map(get)).catch(e => { delete RAW[l]; throw e; });
let base = null;
function setup([b, v, r, p, s, cc]) {
  base = { b, r, p, cc }; SS = s; if (!SS[mem.ch]) mem.ch = 'all'; ST = SS[mem.ch]; V = [...v].sort((a, b) => b.v - a.v);
  v.forEach(x => { x.kt = x.t; x.ks = x.s; K[x.k] = x; (byDay[x.d] ??= []).push(x); });
}
/* 고른 언어로 내용을 채우고 링크, 주석, 찾기 색인을 다시 만든다 */
function fill(e) {
  const by = a => new Map(a.map(x => [x[0], x])), ev = e && by(e[1]), er = e && by(e[2]), ep = e && by(e[3]), ec = e && by(e[4]);
  for (const x of V) { const y = ev?.get(x.k); x.t = y ? y[1] : x.kt; x.s = y ? y[2] : x.ks; }
  B = e ? e[0] : base.b;
  R = Object.fromEntries(base.r.map(x => [x.k, { ...x, t: er?.get(x.k)?.[1] ?? x.t }]));
  PP = base.p.map(x => { const y = ep?.get(x.n); return y ? { ...x, n: y[1], r: y[2] } : x; });
  CC = base.cc.map(c => { const y = ec?.get(c.n); return y ? { ...c, kn: c.name, alias: c.alias + ' ' + c.name, name: y[1], tag: y[2], d: y[3], sc: y[4] } : c; });
  Object.assign(CN, L({ 1: '학과', 3: '하와이', 4: '스터디언' }, { 1: 'Motivation Class', 3: "Hawaii's Palace", 4: 'Studian' })); Object.assign(MK, L({ 1: '학', 3: '하', 4: '스' }, { 1: 'M', 3: 'H', 4: 'S' }));
  C = {}; where = {}; notes = {}; refIn = {}; SX = []; const old = today; todos = [];
  for (const c of B) {
    C[c.n] = c; c.sec = []; c.links = new Set(c.go.map(g => g[0])); notes[c.n] = []; c.min = Math.max(1, Math.round(c.len / L(500, 220)));
    let si = 0, sx = { n: c.n, id: 'ch' + c.n, h: '', x: '' }; SX.push(sx);
    const scan = (t, w) => { for (const m of t.matchAll(/\{((?:[vs]|[aht][ws])\d+)\}|\[\^([^\]]+)\]|\[\[(\d+)\|/g)) { const k = m[1] || (m[2]?.includes('@') ? m[2].split('@')[0] : null); if (k) (where[k] ??= []).push([c.n, w]); if (m[2]) { if (!notes[c.n].includes(m[2])) notes[c.n].push(m[2]); if (!m[2].includes('@')) { const a = refIn[m[2]] ??= []; if (!a.includes(c.n)) a.push(c.n); } } if (m[3]) c.links.add(+m[3]); } };
    scan(c.one, 0);
    for (const [k, x] of c.b) { if (k === 'h') { c.sec.push(x); si++; sx = { n: c.n, id: `ch${c.n}-${si}`, h: x, x: '' }; SX.push(sx); } else if (k !== 'c') { const t = Array.isArray(x) ? x.flat().join(' ') : x; scan(t, si); sx.x += plain(t) + ' '; } }
    c.checks.forEach(k => scan(k[1] + k[2], null)); c.todo.forEach((t, i) => todos.push({ id: `${c.n}-${i}`, n: c.n, x: plain(t) }));
  }
  today = old && old.map(t => todos.find(x => x.id === t.id)).filter(Boolean);
}
/* 언어가 바뀌면 고정된 글도 바꾼다 */
const lb = $('#langBtn');
function words() {
  document.documentElement.lang = L('ko', 'en');
  for (const [a, f] of [['data-en', (e, s) => { e.textContent = s; }], ['data-en-ph', (e, s) => { e.placeholder = s; }], ['data-en-al', (e, s) => e.setAttribute('aria-label', s)]]) $$(`[${a}]`).forEach(e => { const k = '_' + a; e[k] ??= a === 'data-en' ? e.textContent : a === 'data-en-ph' ? e.placeholder : e.getAttribute('aria-label'); f(e, L(e[k], e.getAttribute(a))); });
  $('#nav').innerHTML = NAV.map(n => `<a href="#${n[0]}" data-nav="${n[0]}">${ic(n[1])}${L(n[2], n[3])}${n[4] ? `<span>${n[4]}</span>` : ''}</a>`).join('');
  $('#askChips').innerHTML = L(CHIPS, CHIPSE).map(c => `<button type="button">${c}</button>`).join(''); $('#askOut').innerHTML = ''; $('#askQ').value = '';
  lb.setAttribute('aria-label', L('Switch to English', '한국어로 바꾸기')); lb.lang = L('en', 'ko'); spines();
}
async function lang(en, start) {
  if (!start && en === EN) return; lb.setAttribute('aria-busy', true);
  try {
    const [ko, e] = await Promise.all([base || load('ko'), en ? load('en') : null]); if (!base) setup(ko);
    const sc = !start && cur?.n && $$('#tx h2').findLastIndex(h => h.getBoundingClientRect().top < 150), y = scrollY, tall = document.documentElement.scrollHeight;
    EN = en; mem.lang = L('ko', 'en'); fill(e); words();
    if (!start) { save(); try { const u = new URL(location.href); en ? u.searchParams.set('lang', 'en') : u.searchParams.delete('lang'); history.replaceState(null, '', u); } catch {} hits.hidden = true; q.value = ''; F.q = ''; ret = null; cur = null; for (const k in pos) delete pos[k]; }
    cal(); route();
    if (!start) { const t = sc >= 0 && sc !== false ? $$('#tx h2')[sc] : null; scrollTo(0, t ? t.getBoundingClientRect().top + scrollY - 90 : y * document.documentElement.scrollHeight / tall); spy(); }
  } catch (e) {
    console.error(e); if (start && en) return lang(false, true);
    if (start) $('#stats').innerHTML = '<p>책 내용을 불러오지 못했습니다. 새로 고침해 주세요.</p>';
    else { const b = lb.getBoundingClientRect(); showTip({ clientX: b.left + b.width / 2, clientY: b.bottom + 70 }, L('영어 내용을 불러오지 못했습니다. 다시 눌러 주세요.', 'Could not load Korean. Please try again.')); }
  } finally { lb.removeAttribute('aria-busy'); }
}
lb.onclick = () => lang(!EN);
const asked = new URLSearchParams(location.search).get('lang');
lang(asked ? asked.startsWith('en') : mem.lang === 'en', true).then(() => new ResizeObserver(() => { if (!home.hidden && ST) area(); }).observe($('#area')));
}
