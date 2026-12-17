// "SEP 도서관" 페이지의 서가 설정
import metaphysics from './sep/metaphysics.json';
import epistemology from './sep/epistemology.json';
import ethics from './sep/ethics.json';
import language from './sep/language.json';
import mind from './sep/mind.json';

export const SETS = { metaphysics, epistemology, ethics, language, mind };

export const SHELVES = [
  { id: 'metaphysics', color: '#a08cf0', name: '형이상학', place: '존재의 서가',
    desc: '존재·대상·속성·동일성·양상·인과·시간을 묻는 책들이 꽂힌 서가.',
    arrive: '존재의 서가. 책등마다 "무엇이 있는가"라는 질문이 적혀 있다.' },
  { id: 'epistemology', color: '#4fbf7f', name: '인식론', place: '앎의 서가',
    desc: '지식·정당화·증거·회의주의, 그리고 확률과 사회 속의 앎을 다루는 서가.',
    arrive: '앎의 서가. 책들이 "어떻게 아는가"를 조용히 속삭인다.' },
  { id: 'ethics', color: '#ff9a52', name: '윤리학', place: '선의 서가',
    desc: '메타윤리부터 규범이론, 응용윤리와 정치철학의 접점까지 모인 서가.',
    arrive: '선의 서가. 가장 큰 책장에서 "어떻게 살아야 하는가"를 두고 토론이 한창이다.' },
  { id: 'language', color: '#4fd0ec', name: '언어철학', place: '말의 서가',
    desc: '의미·지시·화용론·진리·역설. 낱말 하나에도 길을 잃을 수 있는 서가.',
    arrive: '말의 서가. "말은 어떻게 뜻을 갖는가"를 묻는 책들이 빼곡하다.' },
  { id: 'mind', color: '#ff8fc8', name: '심리철학', place: '마음의 서가',
    desc: '심신관계·의식·지향성·지각·인지를 비추는 서가.',
    arrive: '마음의 서가. 책장 너머로 "마음이란 무엇인가"라는 질문이 비친다.' },
];
