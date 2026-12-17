// "SEP 지도" 페이지의 대륙 설정. 좌표는 메인 지도와 같은 자리를 씁니다.
import { R } from './regions.js';
import metaphysics from './sep/metaphysics.json';
import epistemology from './sep/epistemology.json';
import ethics from './sep/ethics.json';
import language from './sep/language.json';
import mind from './sep/mind.json';

const geo = (id) => { const { x, y, R: rad, lm, spot, lab, bio, bridge } = R[id]; return { x, y, R: rad, lm, spot, lab, bio, bridge }; };

export const SETS = { metaphysics, epistemology, ethics, language, mind };

export const ATLAS = [
  { ...geo('metaphysics'), id: 'metaphysics', mark: 'tower', color: '#a08cf0', name: '형이상학', place: '존재의 첨탑',
    desc: '존재·대상·속성·동일성·양상·인과·시간을 묻는 문서들이 층층이 쌓인 탑.',
    arrive: '존재의 첨탑 서고에 도착했다. 304권의 책이 "무엇이 있는가"를 묻고 있다.' },
  { ...geo('epistemology'), id: 'epistemology', mark: 'cave', color: '#4fbf7f', name: '인식론', place: '그림자 동굴',
    desc: '지식·정당화·증거·회의주의, 그리고 확률과 사회 속의 앎을 다루는 동굴 서고.',
    arrive: '그림자 동굴 서고. 불빛 아래 201권이 "어떻게 아는가"를 속삭인다.' },
  { ...geo('ethics'), id: 'ethics', mark: 'temple', color: '#ff9a52', name: '윤리학', place: '선의 마을',
    desc: '메타윤리부터 규범이론, 응용윤리와 정치철학의 접점까지 모인 마을의 공공 서고.',
    arrive: '선의 마을 서고. 364권이 "어떻게 살아야 하는가"를 두고 토론 중이다.' },
  { ...geo('logic'), id: 'language', mark: 'maze', color: '#4fd0ec', name: '언어철학', place: '말의 미궁',
    desc: '의미·지시·화용론·진리·역설. 낱말 하나에도 길을 잃을 수 있는 미궁.',
    arrive: '말의 미궁 입구. 207권의 문서가 "말은 어떻게 뜻을 갖는가"를 묻는다.' },
  { ...geo('aesthetics'), id: 'mind', mark: 'garden', color: '#ff8fc8', name: '심리철학', place: '마음의 호수',
    desc: '심신관계·의식·지향성·지각·인지를 비추는 호숫가 서고.',
    arrive: '마음의 호수에 도착했다. 250권이 물속을 들여다보듯 "마음이란 무엇인가"를 묻는다.' },
  { ...geo('domain'), id: 'library', mark: 'castle', color: '#ff6b8b', name: 'SEP 대도서관', place: '탐험 현황',
    desc: '스탠퍼드 철학 백과사전(SEP) 문서를 다섯 대륙으로 나눈 지도. 읽은 문서에 표시하면 탐험률이 올라간다.',
    arrive: 'SEP 대도서관. 다섯 대륙의 책 1,326권이 탐험을 기다리고 있다.' },
];
