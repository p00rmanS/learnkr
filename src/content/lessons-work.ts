import type { Lesson, Step } from './lessons';
import { ch, tc } from './lessons-everyday';

const dtc = (...a: Parameters<typeof tc>) => tc(...a) as Extract<Step, { kind: 'teach' }>;
const v = (id: string, korean: string, english: string) => ({ id: `v18.${id}`, korean, english });

export const WORK: Lesson[] = [
  {
    id: '4.82',
    phase: 4,
    deep: true,
    title: 'Work: formal speech at the office',
    ko: '회사에서 쓰는 말',
    blurb: 'The formal ending you hear in every Korean office.',
    items: [
      v('저는학생입니다', '저는 필리핀에서 왔습니다.', 'I came from the Philippines.'),
      v('확인해보겠습니다', '확인해 보겠습니다.', 'I will check it.'),
      v('잘부탁', '잘 부탁드립니다.', 'Please take care of me.'),
    ],
    steps: [
      {
        ...dtc(
          'The formal ending: -ㅂ니다 / -습니다',
          [
            'At work, use the formal ending -ㅂ니다 (after a vowel) or -습니다 (after a consonant). 왔다 becomes 왔습니다 ("came"). 확인하다 becomes 확인합니다 ("check").',
            'Use it with customers, bosses, and anyone you have just met. You will hear it in every meeting and phone call.',
          ],
          'Sa trabaho, gamitin ang -ㅂ니다 o -습니다 (pormal). 왔습니다 = "Dumating ako." 확인합니다 = "Sinusuri ko."',
          'Your default at work is formal: 확인하겠습니다 ("I will check"), not 확인할게요.',
          'Work voice: -습니다. Home voice: -아요. Learn both, use the first at work.',
          [
            { ko: '저는 필리핀에서 왔습니다.', en: 'I came from the Philippines.' },
            { ko: '확인해 보겠습니다.', en: 'I will check it.' },
          ],
        ),
        tips: [
          'Pronounce -습니다 as "seum-ni-da". The ㅂ before ㄴ turns into ㅁ, so it sounds like "seum-ni-da".',
          'Formal endings are safest. You can never be too polite at a first job.',
          'Do not mix 요 and -습니다 in one sentence. Pick one register.',
        ],
        locals: [
          { ko: '알겠습니다.', en: 'Understood.', note: 'The most common reply to a manager at work. It is short and clear.' },
          { ko: '수고하셨습니다.', en: 'Thank you for your hard work.', note: 'Said when someone finishes a task or leaves the office. Very typical.' },
        ],
      },
      {
        ...dtc(
          'Humble verbs: 드리다 and 여쭤보다',
          [
            'When you do something for a person above you, use a humble verb. 드리다 (to give) is the humble form of 주다. 확인해 드리겠습니다 means "I will check it for you".',
            '여쭤보다 means to ask, humbly. Say 여쭤봐도 될까요? ("may I ask?") before a question.',
          ],
          'Gamitin ang mapagpakumbabang pandiwa kapag may ginagawa para sa nakatataas: 드리다 = "ibigay (po)." 여쭤봐도 될까요? = "Puwede po bang magtanong?"',
          'Before a question, say 여쭤봐도 될까요? and wait for a yes.',
          'Give humbly: 드리다. Ask humbly: 여쭤보다.',
          [
            { ko: '확인해 드리겠습니다.', en: 'I will check it for you.' },
            { ko: '여쭤봐도 될까요?', en: 'May I ask a question?' },
          ],
        ),
        tips: [
          'Use 드리다 for things you give or do for a boss or a guest, like 자료를 드리다 (give the document).',
          'Use 계시다 for a person being at a place: 과장님은 회의실에 계십니다 ("the manager is in the meeting room").',
        ],
        locals: [
          { ko: '잠시만 기다려 주세요.', en: 'Please wait a moment.', note: 'A standard line at reception, phone, or a counter.' },
        ],
      },
      ch('"I came from the Philippines." Which is the formal work form?', '저는 필리핀에서 왔습니다.', ['저는 필리핀에서 왔어요?', '저 필리핀 왔어.'], '-습니다 is the formal work ending. 왔어요 is polite but casual, and 왔어 is plain casual.', 'Pormal na anyo sa trabaho.'),
      ch('Which means "I will check it for you" in a humble way?', '확인해 드리겠습니다.', ['확인해 줄게요.', '확인해 주세요.'], '드리다 is humble. 줄게요 is casual and 주세요 is asking someone else.', 'Mapagpakumbabang anyo.'),
    ],
  },
  {
    id: '4.83',
    phase: 4,
    deep: true,
    title: 'Work: introducing yourself at a new job',
    ko: '자기소개',
    blurb: 'Say who you are, where you come from, and what you do.',
    items: [
      v('잘부탁드립니다', '잘 부탁드립니다.', 'Please take care of me.'),
      v('처음뵙겠습니다', '처음 뵙겠습니다.', 'Nice to meet you (formal).'),
      v('저는일하고', '저는 요리를 하고 있습니다.', 'I am working as a cook.'),
    ],
    steps: [
      {
        ...dtc(
          'Your first day introduction',
          [
            'Start with 처음 뵙겠습니다 ("nice to meet you, for the first time"). Then say your name, where you come from, and end with 잘 부탁드립니다 ("please take care of me").',
            'A short introduction is better than a long one. Three sentences are enough.',
          ],
          'Simulan sa 처음 뵙겠습니다 = "Ngayon lang po kita nakilala." Sabihin ang pangalan at taga-saan, at tapusin sa 잘 부탁드립니다 = "Maraming salamat po sa inyong tulong."',
          'Practise the three sentences until you can say them with a smile and no notes.',
          'First meeting: 뵙겠습니다. Last line: 잘 부탁드립니다.',
          [
            { ko: '처음 뵙겠습니다.', en: 'Nice to meet you (formal).' },
            { ko: '잘 부탁드립니다.', en: 'Please take care of me.' },
          ],
        ),
        tips: [
          'Bow a little while you say it. A slight nod matches the words.',
          'Your job title comes after your name: 김 과장입니다 ("I am Manager Kim").',
        ],
        locals: [
          { ko: '잘 부탁드립니다!', en: 'Please take care of me!', note: 'Said at almost every Korean job, team, or class intro.' },
        ],
      },
      {
        ...dtc(
          'Saying what you do',
          [
            'Say 저는 ... 일을 합니다 ("I do the job of ..."). 요리를 하고 있습니다 means "I am working as a cook".',
            'Use 담당 for your responsibility: 주방 담당입니다 ("I am in charge of the kitchen").',
          ],
          'Sabihin ang 저는 ... 일을 합니다 = "Gumagawa ako ng trabaho bilang ..." 담당입니다 = "Ako ang namamahala."',
          'Know your job name in Korean before the first day.',
          'Job: 일을 합니다. Responsibility: 담당입니다.',
          [
            { ko: '저는 요리를 하고 있습니다.', en: 'I am working as a cook.' },
            { ko: '주방 담당입니다.', en: 'I am in charge of the kitchen.' },
          ],
        ),
        tips: [
          'Use 경력 (experience) when asked: 경력은 2년입니다 ("two years of experience").',
        ],
        locals: [
          { ko: '처음이라 많이 부족합니다. 잘 가르쳐 주세요.', en: 'I am new, so I lack a lot. Please teach me well.', note: 'A humble and warm way to show you are ready to learn.' },
        ],
      },
      ch('Which is the standard first-day greeting?', '처음 뵙겠습니다.', ['처음 봐요.', '처음이야.'], '뵙겠습니다 is the humble, formal way to say nice to meet you. The others are casual.', 'Pormal na pagbati.'),
      ch('Which is the usual last line of a self-introduction?', '잘 부탁드립니다.', ['잘 가요.', '잘 먹었습니다.'], '잘 부탁드립니다 asks people to take care of you. 잘 가요 is goodbye and 잘 먹었습니다 is after a meal.', 'Pakisamahan po ako.'),
    ],
  },
  {
    id: '4.84',
    phase: 4,
    deep: true,
    title: 'Work: "I do not understand" and asking again',
    ko: '잘 모르겠습니다',
    blurb: 'Ask people to repeat, slow down, or explain, without losing face.',
    items: [
      v('다시말씀', '다시 한번 말씀해 주시겠어요?', 'Could you say that again, please?'),
      v('잘모르겠습니다', '잘 모르겠습니다.', 'I do not really understand.'),
      v('천천히', '천천히 말씀해 주세요.', 'Please speak more slowly.'),
    ],
    steps: [
      {
        ...dtc(
          'Asking again politely',
          [
            'Say 다시 한번 말씀해 주시겠어요? ("could you say it again, please?"). It is polite and clear.',
            'Say 잘 모르겠습니다 ("I do not really understand") instead of 몰라요 (I do not know). It is honest and humble.',
          ],
          'Itanong ulit nang magalang: 다시 한번 말씀해 주시겠어요? = "Puwede po bang ulitin?" Sabihin ang 잘 모르겠습니다 kapag hindi mo naintindihan.',
          'Ask 천천히 말씀해 주세요 when someone talks fast. It is a kind request.',
          'Repeat please: 다시 한번 말씀해 주세요. Slow please: 천천히.',
          [
            { ko: '다시 한번 말씀해 주시겠어요?', en: 'Could you say that again, please?' },
            { ko: '천천히 말씀해 주세요.', en: 'Please speak more slowly.' },
          ],
        ),
        tips: [
          'Write down the key word, then check: 이거 맞습니까? ("is this right?").',
          'Asking a question is normal at work. It is better than guessing wrong.',
        ],
        locals: [
          { ko: '죄송합니다, 제가 잘 못 들었습니다.', en: 'Sorry, I did not hear it well.', note: 'A polite way to ask again without blaming the speaker.' },
        ],
      },
      {
        ...dtc(
          'Checking the meaning',
          [
            'After you hear something, repeat it back: 그러니까 내일 오전까지 말이죠? ("so, by tomorrow morning, right?"). This confirms the task.',
            '이해했습니다 means "I understood". Use it when you are sure.',
          ],
          'Ulitin pabalik ang narinig: 그러니까 내일 오전까지 말이죠? = "Kaya po, bukas ng umaga, tama po?" 이해했습니다 = "Naintindihan ko po."',
          'Repeat the deadline back to your boss every time. It prevents mistakes.',
          'Repeat to confirm: 그러니까 ... 말이죠?',
          [
            { ko: '그러니까 내일 오전까지 말이죠?', en: 'So, by tomorrow morning, right?' },
            { ko: '이해했습니다.', en: 'I understood.' },
          ],
        ),
        tips: [
          'Keep a small notebook of work words. Check it when you hear a new term.',
        ],
        locals: [
          { ko: '네, 확인하겠습니다.', en: 'Yes, I will check.', note: 'Short confirmation a manager expects after an instruction.' },
        ],
      },
      ch('Which means "Could you say that again, please?"', '다시 한번 말씀해 주시겠어요?', ['다시 먹어요.', '다시 알아요?'], 'The polite form asks for a repeat. The others mean eat again or know again.', 'Pakiulit po.'),
      ch('A better way to say "I do not understand" at work?', '잘 모르겠습니다.', ['몰라요.', '모르겠다.'], '잘 모르겠습니다 is formal, humble, and honest. The others are too casual for work.', 'Mas magalang.'),
    ],
  },
  {
    id: '4.85',
    phase: 4,
    deep: true,
    title: 'Work: apologising and reporting',
    ko: '죄송합니다 · 확인해 보겠습니다',
    blurb: 'Say sorry and report back the way a Korean office expects.',
    items: [
      v('죄송합니다', '죄송합니다.', 'I am very sorry.'),
      v('바로처리', '바로 처리하겠습니다.', 'I will handle it right away.'),
      v('내일까지드림', '내일까지 드리겠습니다.', 'I will give it to you by tomorrow.'),
    ],
    steps: [
      {
        ...dtc(
          'A proper apology: 죄송합니다',
          [
            '죄송합니다 is a formal, serious sorry. Use it when you made a mistake at work. 미안합니다 is less formal.',
            'Follow it with a fix: 바로 처리하겠습니다 ("I will handle it right away"). Apology plus action is what bosses expect.',
          ],
          'Ang 죄송합니다 ay pormal at taos na paumanhin. Sundan ng pag-ayos: 바로 처리하겠습니다 = "Aayusin ko po agad."',
          'Say sorry once, clearly, then explain the fix. Do not over-apologise.',
          'Serious sorry: 죄송합니다. Then the fix: 처리하겠습니다.',
          [
            { ko: '죄송합니다.', en: 'I am very sorry.' },
            { ko: '바로 처리하겠습니다.', en: 'I will handle it right away.' },
          ],
        ),
        tips: [
          'Do not say 죄송합니다 for small things like a late bus. 괜찮습니까? or 감사합니다 may fit better.',
          'Add 다음부터 주의하겠습니다 ("I will be careful next time") to show you learned.',
        ],
        locals: [
          { ko: '늦어서 죄송합니다.', en: 'Sorry for being late.', note: 'Standard first line when arriving late to a meeting.' },
        ],
      },
      {
        ...dtc(
          'Reporting progress',
          [
            'Report with 진행 중입니다 ("in progress") or 완료했습니다 ("completed"). 확인해 보겠습니다 means "I will check and get back to you".',
            'Give a time: 내일까지 드리겠습니다 ("I will give it by tomorrow").',
          ],
          'Mag-ulat gamit ang 진행 중입니다 = "Ginagawa pa po." 완료했습니다 = "Tapos na po." 내일까지 드리겠습니다 = "Ibibigay ko po bukas."',
          'Always give a time with your answer, even if it is just 오늘 오후까지.',
          'In progress: 진행 중. Done: 완료. Deadline: ~까지 드리겠습니다.',
          [
            { ko: '진행 중입니다.', en: 'It is in progress.' },
            { ko: '완료했습니다.', en: 'It is done.' },
          ],
        ),
        tips: [
          'When you are not sure, say 확인해 보고 말씀드리겠습니다 ("I will check and tell you"). It is honest.',
        ],
        locals: [
          { ko: '네, 완료했습니다.', en: 'Yes, it is done.', note: 'Common quick update in Korean group chats at work.' },
        ],
      },
      ch('Which is the serious apology for a work mistake?', '죄송합니다.', ['괜찮아요.', '좋아요.'], '죄송합니다 is the formal sorry. 괜찮아요 means it is okay, and 좋아요 means good.', 'Pormal na paumanhin.'),
      ch('"I will give it to you by tomorrow." Which is right?', '내일까지 드리겠습니다.', ['내일 먹겠습니다.', '내일 가겠습니다.'], '드리겠습니다 is humble give with a deadline. 먹겠습니다 means will eat and 가겠습니다 means will go.', 'Ibibigay ko bukas.'),
    ],
  },
  {
    id: '4.86',
    phase: 4,
    deep: true,
    title: 'Work: a café or restaurant shift',
    ko: '가게에서 일하기',
    blurb: 'Greet, take an order, and close a sale in Korean.',
    items: [
      v('어서오세요', '어서 오세요!', 'Welcome!'),
      v('주문하시겠어요', '주문하시겠어요?', 'Would you like to order?'),
      v('포장해드릴까요', '포장해 드릴까요?', 'Shall I wrap it for you?'),
      v('드시고가세요', '드시고 가세요?', 'Will you eat here?'),
    ],
    steps: [
      {
        ...dtc(
          'Greeting and taking an order',
          [
            'Greet every customer with 어서 오세요 ("welcome"). Take the order with 주문하시겠어요? ("would you like to order?").',
            'Use the honorific -시- for customers: 드시겠어요? (would you like to eat?), 주문하시겠어요? (would you like to order?).',
          ],
          'Batiin ang customer ng 어서 오세요 = "Welcome po!" Kunin ang order gamit ang 주문하시겠어요? Gamitin ang -시- para sa customer.',
          'Smile and say 어서 오세요 the moment the door opens. It sets the whole tone.',
          'Welcome: 어서 오세요. Order: 주문하시겠어요? Honour the customer with -시-.',
          [
            { ko: '어서 오세요!', en: 'Welcome!' },
            { ko: '주문하시겠어요?', en: 'Would you like to order?' },
          ],
        ),
        tips: [
          'Repeat the order back: 아메리카노 한 잔이요 ("one Americano").',
          'Count with 잔 for cups and 개 for pieces: 빵 두 개.',
        ],
        locals: [
          { ko: '여기서 드시고 가세요?', en: 'Will you eat here?', note: 'The standard question in Korean cafes. Answer 네 or 포장이요 (to go).' },
          { ko: '포장이요.', en: 'To go, please.', note: 'Short and clear, used all the time.' },
        ],
      },
      {
        ...dtc(
          'Payment and closing',
          [
            'Ask 결제는 어떻게 하시겠어요? ("how would you like to pay?"). Cards are common: 카드로 하시겠어요?',
            'Say 영수증 드릴까요? ("shall I give you a receipt?") and thank the customer: 감사합니다, 안녕히 가세요.',
          ],
          'Itanong ang bayad: 결제는 어떻게 하시겠어요? Pasalamatan at paalamanan: 감사합니다, 안녕히 가세요.',
          'End every sale with 감사합니다, 안녕히 가세요 (thank you, goodbye).',
          'Pay: 결제. Receipt: 영수증. Goodbye: 안녕히 가세요.',
          [
            { ko: '카드로 하시겠어요?', en: 'Will you pay by card?' },
            { ko: '감사합니다, 안녕히 가세요.', en: 'Thank you, goodbye.' },
          ],
        ),
        tips: [
          'Learn the numbers for prices, because they come up at every sale: 삼천오백 원 (3,500 won).',
        ],
        locals: [
          { ko: '빨대 필요하세요?', en: 'Do you need a straw?', note: 'A common friendly question in busy cafes.' },
        ],
      },
      ch('A customer walks in. What do you say first?', '어서 오세요!', ['감사합니다.', '안녕히 가세요.'], '어서 오세요 is the welcome. 감사합니다 is thank you and 안녕히 가세요 is goodbye.', 'Maligayang pagdating.'),
      ch('Which question asks if the customer eats in or takes out?', '드시고 가세요?', ['결제하세요?', '영수증 주세요.'], '드시고 가세요 asks if they will eat here. 결제 is pay and 영수증 is receipt.', 'Dito ba kakain?'),
    ],
  },
  {
    id: '4.87',
    phase: 4,
    deep: true,
    title: 'Work: safety signs and warnings',
    ko: '안전 표지판',
    blurb: 'Read the signs you will see on every job site and building.',
    items: [
      v('출입금지', '출입 금지', 'No entry.'),
      v('주의', '주의', 'Caution.'),
      v('위험', '위험', 'Danger.'),
      v('비상구', '비상구', 'Emergency exit.'),
    ],
    steps: [
      {
        ...dtc(
          'The signs you must know',
          [
            '출입 금지 means "no entry". 주의 means "caution". 위험 means "danger". 비상구 is the emergency exit.',
            'These signs are on every workplace. Learn them first, before the words for tools.',
          ],
          'Ang 출입 금지 = "Bawal pumasok." Ang 주의 = "Mag-ingat." Ang 위험 = "Delikado." Ang 비상구 = "Emergency exit."',
          'Walk through a building and read every sign out loud.',
          '주의 is "joo-ui": caution, watch out. 위험 is "wi-heom": danger, stop.',
          [
            { ko: '출입 금지', en: 'No entry.' },
            { ko: '비상구', en: 'Emergency exit.' },
          ],
        ),
        tips: [
          'Signs at a construction site often say 안전모 착용 (wear a helmet).',
          'Ask 어디가 비상구예요? ("where is the emergency exit?") on your first day.',
        ],
        locals: [
          { ko: '안전모 쓰세요.', en: 'Please wear your helmet.', note: 'A rule on every job site. Follow it without question.' },
        ],
      },
      {
        ...dtc(
          'Reporting danger',
          [
            'Say 위험해요! ("it is dangerous!") to warn someone. Then tell a supervisor: 기계가 고장 났습니다 ("the machine broke").',
            'Stop the work first, then report. Safety comes before the task.',
          ],
          'Sabihin ang 위험해요! para magbabala. Tapos iulat: 기계가 고장 났습니다 = "Sira ang makina po."',
          'If something feels unsafe, stop and report it. You will never be blamed for that.',
          'Danger: 위험해요. Report: 고장 났습니다.',
          [
            { ko: '위험해요!', en: 'It is dangerous!' },
            { ko: '기계가 고장 났습니다.', en: 'The machine broke.' },
          ],
        ),
        tips: [
          'Use 조심하세요! ("be careful!") to warn a coworker quickly.',
        ],
        locals: [
          { ko: '잠깐 멈춰 주세요!', en: 'Stop for a moment, please!', note: 'Used on a site when a person is in the way of a machine.' },
        ],
      },
      ch('Which sign means "No entry"?', '출입 금지', ['비상구', '주의'], '출입 금지 is no entry. 비상구 is emergency exit and 주의 is caution.', 'Bawal pumasok.'),
      ch('You see a dangerous machine. What do you shout?', '위험해요!', ['감사합니다!', '어서 오세요!'], '위험해요 means it is dangerous. The others are thanks and welcome.', 'Delikado!'),
    ],
  },
  {
    id: '4.88',
    phase: 4,
    deep: true,
    title: 'Work: job interview basics',
    ko: '면접',
    blurb: 'Answer the common questions in clear, polite Korean.',
    items: [
      v('지원동기', '지원 동기는 무엇입니까?', 'What is your reason for applying?'),
      v('경력', '경력은 얼마나 됩니까?', 'How much experience do you have?'),
      v('장점', '장점이 무엇입니까?', 'What are your strengths?'),
    ],
    steps: [
      {
        ...dtc(
          'Common interview questions',
          [
            '지원 동기는 무엇입니까? asks why you applied. 경력은 얼마나 됩니까? asks about experience. 장점이 무엇입니까? asks your strengths.',
            'Answer with a short, clear sentence. Two or three sentences are enough.',
          ],
          'Ang 지원 동기 ay dahilan ng pag-apply. Ang 경력 ay karanasan. Ang 장점 ay lakas mo. Sumagot nang maikli at malinaw.',
          'Prepare three answers in Korean before the interview: your motivation, your experience, and your strength.',
          'Motivation, experience, strength: 지원 동기, 경력, 장점.',
          [
            { ko: '지원 동기는 무엇입니까?', en: 'What is your reason for applying?' },
            { ko: '장점이 무엇입니까?', en: 'What are your strengths?' },
          ],
        ),
        tips: [
          'Answer with a number when you can: 경력은 2년입니다.',
          'If you do not know a word, say 죄송합니다, 다시 한번 말씀해 주시겠어요?',
        ],
        locals: [
          { ko: '열심히 하겠습니다.', en: 'I will work hard.', note: 'The classic closing line in Korean interviews. Say it with sincerity.' },
        ],
      },
      {
        ...dtc(
          'Answering with humility and confidence',
          [
            'Say 열심히 하겠습니다 ("I will work hard") and 빨리 배우겠습니다 ("I will learn quickly"). Both show the attitude employers want.',
            'Use 저는 ... 할 수 있습니다 ("I can do ...") to state a skill: 저는 요리를 할 수 있습니다.',
          ],
          'Sabihin ang 열심히 하겠습니다 = "Magsisikap po ako." At 저는 ... 할 수 있습니다 para sa kakayahan.',
          'Practise three versions of 열심히 하겠습니다, each with a different reason.',
          'Attitude: 열심히 하겠습니다. Skill: 할 수 있습니다.',
          [
            { ko: '열심히 하겠습니다.', en: 'I will work hard.' },
            { ko: '저는 요리를 할 수 있습니다.', en: 'I can cook.' },
          ],
        ),
        tips: [
          'Do not bring up a salary first. Wait until the employer asks.',
        ],
        locals: [
          { ko: '언제부터 출근할 수 있습니까?', en: 'From when can you start work?', note: 'A common final question. Answer with a date.' },
        ],
      },
      ch('"What are your strengths?" Which is correct?', '장점이 무엇입니까?', ['장점이 좋아요?', '장점이 어디예요?'], '장점이 무엇입니까 is the formal question. 좋아요 is casual and 어디예요 means where.', 'Ano ang lakas mo?'),
      ch('A good closing line in an interview?', '열심히 하겠습니다.', ['잘 가요.', '배고파요.'], '열심히 하겠습니다 shows commitment. 잘 가요 is goodbye and 배고파요 means hungry.', 'Magsisikap ako.'),
    ],
  },
  {
    id: '4.89',
    phase: 4,
    deep: true,
    title: 'Work: time, schedules and shift words',
    ko: '근무 시간',
    blurb: 'Clock-in, shifts, days off, and asking for time off.',
    items: [
      v('출근', '출근합니다.', 'I am clocking in.'),
      v('퇴근', '퇴근합니다.', 'I am leaving work.'),
      v('휴가', '휴가를 내고 싶습니다.', 'I would like to take time off.'),
    ],
    steps: [
      {
        ...dtc(
          'Clocking in and out',
          [
            '출근합니다 means "I am clocking in" or "I am arriving at work". 퇴근합니다 means "I am leaving work".',
            'Say them when you arrive or leave. Koreans say these two phrases every day.',
          ],
          'Sabihin ang 출근합니다 pagdating sa trabaho, at 퇴근합니다 pag-alis. Araw-araw itong sinasabi ng mga Koreano.',
          'Say 출근합니다 with a bow when you walk in, and 수고하셨습니다 to colleagues when you leave.',
          'Arrive: 출근. Leave: 퇴근. Both are said out loud.',
          [
            { ko: '출근합니다.', en: 'I am clocking in.' },
            { ko: '퇴근합니다.', en: 'I am leaving work.' },
          ],
        ),
        tips: [
          'Korean offices often say 수고하셨습니다 at the end of the day to everyone.',
        ],
        locals: [
          { ko: '먼저 퇴근하겠습니다.', en: 'I will leave work first.', note: 'Polite way to leave before colleagues who are still working.' },
        ],
      },
      {
        ...dtc(
          'Asking for time off',
          [
            'Say 휴가를 내고 싶습니다 ("I would like to take time off"). Give the date: 다음 주 금요일에 휴가를 내고 싶습니다.',
            'Ask for permission with 허락해 주시겠습니까? ("would you allow me?"), a formal request.',
          ],
          'Sabihin ang 휴가를 내고 싶습니다 = "Gusto ko po sanang mag-leave." Magtanong gamit ang 허락해 주시겠습니까?',
          'Ask for leave early, with the date and a reason you can give.',
          'Leave: 휴가. Ask: 허락해 주시겠습니까?',
          [
            { ko: '휴가를 내고 싶습니다.', en: 'I would like to take time off.' },
            { ko: '허락해 주시겠습니까?', en: 'Would you allow me?' },
          ],
        ),
        tips: [
          'Give your work plan before the leave: 제가 없는 동안 ... 하겠습니다 ("while I am away, I will ...").',
        ],
        locals: [
          { ko: '오늘 조금 일찍 퇴근해도 될까요?', en: 'May I leave a little early today?', note: 'Ask your manager politely, never just leave.' },
        ],
      },
      ch('Which phrase is said when you arrive at work?', '출근합니다.', ['퇴근합니다.', '휴가를 냅니다.'], '출근 is arriving at work. 퇴근 is leaving and 휴가 is time off.', 'Dumating sa trabaho.'),
      ch('Which is the formal way to ask for time off?', '휴가를 내고 싶습니다.', ['휴가 먹어요.', '휴가 가고 싶어요?'], 'The formal form states the wish to take leave. The others are not natural.', 'Mag-leave po sana.'),
    ],
  },
];
