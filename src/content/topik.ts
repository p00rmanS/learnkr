/** Original practice questions in the style of TOPIK I (vocabulary, grammar, reading). Not copied from real papers. */

export interface TopikQ {
  id: number;
  skill: 'vocabulary' | 'grammar' | 'reading';
  prompt: string;
  options: string[];
  answer: number; // index into options
  why: string;
}

export const TOPIK_QUIZ: TopikQ[] = [
  { id: 1, skill: 'vocabulary', prompt: '"가방" means:', options: ['bag', 'shoes', 'hat', 'glasses'], answer: 0, why: '가방 is a bag. 신발 is shoes, 모자 is a hat, and 안경 is glasses.' },
  { id: 2, skill: 'vocabulary', prompt: '"오른쪽" means:', options: ['left', 'right', 'up', 'down'], answer: 1, why: '오른쪽 is right. 왼쪽 is left.' },
  { id: 3, skill: 'vocabulary', prompt: '"비싸다" means:', options: ['cheap', 'expensive', 'far', 'near'], answer: 1, why: '비싸다 is expensive. 싸다 is cheap.' },
  { id: 4, skill: 'vocabulary', prompt: 'Where do you go when you are sick? "___"', options: ['학교', '병원', '은행', '공항'], answer: 1, why: '병원 is hospital. 학교 is school, 은행 is bank, and 공항 is airport.' },
  { id: 5, skill: 'vocabulary', prompt: '"좋아하다" means:', options: ['to like', 'to hate', 'to buy', 'to sell'], answer: 0, why: '좋아하다 is to like. 싫어하다 is to dislike.' },
  { id: 6, skill: 'grammar', prompt: '저는 학생____. (I am a student.)', options: ['이에요', '을', '에서', '가요'], answer: 0, why: '학생 ends with a consonant, so the copula is 이에요. 을 is an object marker and 에서 is where.' },
  { id: 7, skill: 'grammar', prompt: '어제 친구____ 만났어요. (I met my friend yesterday.)', options: ['을', '를', '에', '는'], answer: 1, why: '친구 ends with a vowel, so the object marker is 를.' },
  { id: 8, skill: 'grammar', prompt: '도서관____ 공부해요. (I study at the library.)', options: ['에', '에서', '을', '가'], answer: 1, why: 'Use 에서 for where an action happens: 공부하다 is an action.' },
  { id: 9, skill: 'grammar', prompt: '한국어를 할 수____. (I can speak Korean.)', options: ['있어요', '없어요', '싶어요', '해요'], answer: 0, why: '할 수 있어요 means "can". 없어요 means "cannot".' },
  { id: 10, skill: 'grammar', prompt: '어제 영화를____. (I watched a movie yesterday.)', options: ['봐요', '보고', '봤어요', '볼 거예요'], answer: 2, why: '어제 is yesterday, so use the past: 봤어요.' },
  { id: 11, skill: 'grammar', prompt: '내일 친구를 만날____. (I will meet my friend tomorrow.)', options: ['거예요', '고 싶어요', '에서요', '이에요'], answer: 0, why: '-(으)ㄹ 거예요 is the future: 만날 거예요.' },
  { id: 12, skill: 'grammar', prompt: '밥을 먹____ 커피를 마셔요. (I eat and then drink coffee.)', options: ['고', '지만', '는데', '아서'], answer: 0, why: '-고 links two actions in order: 먹고 ... 마셔요.' },
  { id: 13, skill: 'grammar', prompt: '날씨가 좋____ 산책해요. (The weather is nice, so I walk.)', options: ['아서', '지만', '으면', '고'], answer: 0, why: '좋다 + 아서 gives "because it is good" (좋아서).' },
  { id: 14, skill: 'grammar', prompt: '공부____ 잠들었어요. (I fell asleep while studying.)', options: ['하다가', '하고', '하면서', '하지만'], answer: 0, why: '-다가 means one action is interrupted by another: 공부하다가 잠들었어요.' },
  { id: 15, skill: 'reading', prompt: '저는 아침에 빵을 먹어요. 커피도 마셔요.\nWhat does the person drink?', options: ['커피', '주스', '우유', '물'], answer: 0, why: 'The text says 커피도 마셔요: "I also drink coffee".' },
  { id: 16, skill: 'reading', prompt: '오늘은 월요일이에요.\nWhat day is tomorrow?', options: ['화요일', '월요일', '일요일', '금요일'], answer: 0, why: 'Monday is followed by Tuesday: 화요일.' },
  { id: 17, skill: 'reading', prompt: '지금 세 시 십 분이에요.\nWhat time is it?', options: ['세 시', '세 시 십 분', '열 시', '두 시'], answer: 1, why: '세 시 십 분 is 3:10.' },
  { id: 18, skill: 'reading', prompt: '저는 학교에 가요. 친구도 가요.\nWho goes to school?', options: ['나만', '친구만', '나와 친구', '아무도'], answer: 2, why: '도 means "also", so both I and the friend go.' },
  { id: 19, skill: 'reading', prompt: '비가 와요. 우산이 없어요.\nWhat is a likely next step?', options: ['우산을 사요', '우산을 먹어요', '우산을 자요', '우산을 읽어요'], answer: 0, why: 'No umbrella in the rain: buy one. The other verbs (eat, sleep, read) do not make sense.' },
  { id: 20, skill: 'reading', prompt: '이 식당은 음식이 맛있어요. 하지만 조금 비싸요.\nWhat is the main idea?', options: ['The food is good but a little expensive.', 'The food is bad and cheap.', 'The restaurant is far.', 'The restaurant is closed.'], answer: 0, why: '하지만 means "but", so the second part is a contrast: good food, a bit expensive.' },
];
