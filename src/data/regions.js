// 지역 설정. 이름·장소·소개 문구는 마음대로 바꿔도 됩니다.
// id는 src/content/posts 아래 폴더 이름과 같아야 합니다.
// x, y, lm, spot, lab 등은 지도 위 좌표(320×180 픽셀)라 바꾸지 않는 것이 좋아요.
export const REGIONS = [
  { id: 'metaphysics', mark: 'tower', name: '형이상학', place: '존재의 첨탑', color: '#a08cf0', bio: 'peak',
    x: 72, y: 58, R: 48, lm: [72, 64], spot: [92, 72], lab: 19,
    desc: '구름 위에 떠 있는 탑. 무엇이 있는가, 있다는 것은 무엇인가를 묻는 기록이 쌓이는 곳.',
    arrive: '존재의 첨탑에 도착했다. 바람이 묻는다. "무엇이 있는가?"' },
  { id: 'epistemology', mark: 'cave', name: '인식론', place: '그림자 동굴', color: '#4fbf7f', bio: 'forest',
    x: 62, y: 132, R: 46, lm: [64, 140], spot: [88, 146], lab: 122,
    desc: '모닥불이 벽에 그림자를 드리우는 숲속 동굴. 안다는 것, 믿는다는 것, 의심한다는 것에 대한 기록.',
    arrive: '그림자 동굴 앞이다. 불빛 너머로 그림자가 일렁인다. 저것을 안다고 말할 수 있을까?' },
  { id: 'ethics', mark: 'temple', name: '윤리학', place: '선의 마을', color: '#ff9a52', bio: 'plain',
    x: 160, y: 88, R: 48, lm: [160, 90], spot: [160, 103], lab: 64,
    desc: '신전과 광장이 있는 평원의 마을. 어떻게 살아야 하는가를 두고 오늘도 사람들이 다툰다.',
    arrive: '선의 마을 광장. 사람들이 오늘도 "어떻게 살아야 하는가"를 두고 논쟁 중이다.' },
  { id: 'logic', mark: 'maze', name: '논리학', place: '수정 미궁', color: '#4fd0ec', bio: 'sand',
    x: 254, y: 58, R: 46, lm: [254, 60], spot: [234, 70], lab: 30,
    desc: '사막 한가운데 수정이 솟은 미궁. 한 걸음마다 전제와 결론이 맞물린다.',
    arrive: '수정 미궁 입구. 전제를 잘못 밟으면 길을 잃는다.' },
  { id: 'aesthetics', mark: 'garden', name: '미학', place: '아름다움의 호숫가', color: '#ff8fc8', bio: 'bloom',
    x: 258, y: 134, R: 44, lm: [242, 138], spot: [228, 148], lab: 116,
    desc: '꽃이 흐드러진 호숫가의 정자. 아름답다는 느낌과 예술에 대한 기록.',
    arrive: '아름다움의 호숫가. 물결이 그림처럼 멈춰 있다. 아름답다고 느끼는 것은 누구인가?' },
  { id: 'domain', mark: 'castle', name: '나의 영지', place: '창작의 성', color: '#ff6b8b', bio: 'home',
    x: 176, y: 158, R: 36, bridge: true, lm: [182, 164], spot: [158, 170], lab: 122,
    desc: '용사가 직접 다스리는 땅. 공부가 아닌 순수 창작, 시와 소설과 대화편이 이곳에 쌓인다.',
    arrive: '나의 영지, 창작의 성으로 돌아왔다. 여기서는 내가 규칙을 만든다.' },
];

export const R = Object.fromEntries(REGIONS.map((r) => [r.id, r]));
