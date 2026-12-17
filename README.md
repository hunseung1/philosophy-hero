# 철학 용사의 모험 일지

도트 JRPG 월드맵 형식의 철학 공부 기록 사이트입니다. [Astro](https://astro.build)로 만들었어요.

## 글 쓰는 법

### 가장 쉬운 방법: 블로그처럼 쓰기 (Pages CMS)

1. https://app.pagescms.org 에 들어가 GitHub로 로그인합니다.
2. `philosophy-hero` 저장소를 고릅니다.
3. 왼쪽에서 지역(형이상학, 나의 영지 …)을 고르고 **Add an entry**를 누릅니다.
4. 제목·날짜·본문을 쓰고 **Save**를 누르면, 몇 분 뒤 홈페이지에 올라갑니다.

### 직접 파일로 쓰기

글 하나 = 마크다운 파일 하나입니다. 지역 폴더에 넣으면 지도와 목록에 알아서 나타납니다.

| 폴더 | 지역 |
| --- | --- |
| `src/content/posts/metaphysics/` | 형이상학 · 존재의 첨탑 |
| `src/content/posts/epistemology/` | 인식론 · 그림자 동굴 |
| `src/content/posts/ethics/` | 윤리학 · 선의 마을 |
| `src/content/posts/logic/` | 논리학 · 수정 미궁 |
| `src/content/posts/aesthetics/` | 미학 · 아름다움의 호숫가 |
| `src/content/posts/domain/` | 나의 영지 · 창작의 성 (순수 창작) |

새 파일을 만들고, 맨 위에 아래 정보를 적은 뒤 그 아래에 본문을 붙여 넣으세요.

```markdown
---
title: 게티어 사례를 내 말로 다시 쓰기
date: 2026-12-09
summary: 멈춘 시계가 우연히 맞은 시간을 보고 안 것은 아는 것일까.
tags: [지식, 정당화]
---

여기부터 본문. AI가 쓴 마크다운을 그대로 붙여 넣어도 됩니다.
## 소제목, **굵게**, > 인용, - 목록 모두 됩니다.
```

- `title`, `date`는 꼭 적어야 합니다. `summary`, `tags`는 없어도 됩니다.
- 영지(창작) 글에는 `kind: 시`처럼 갈래를 적으면 이름표가 붙습니다.
- `draft: true`를 적으면 사이트에 보이지 않습니다(임시 저장).
- 파일 이름은 영어 소문자와 `-`로 지어 주세요. 그대로 글 주소가 됩니다. 예: `gettier-in-my-words.md` → `/posts/epistemology/gettier-in-my-words/`
- 엔터 한 번은 줄바꿈, 빈 줄은 문단 나눔입니다. 시를 그대로 붙여 넣어도 행이 유지돼요.

지금 들어 있는 글 14편은 모양을 보여 주기 위한 **예시**입니다. 내 글을 올리면서 지워 주세요.

### GitHub 웹사이트에서 바로 올리기 (터미널 없이)

1. 저장소에서 `src/content/posts/<지역>/` 폴더로 들어갑니다.
2. **Add file → Create new file**을 누르고 파일 이름을 `글-이름.md`로 적습니다.
3. 위 양식대로 붙여 넣고 **Commit changes**를 누릅니다.
4. 1~2분 뒤 사이트에 반영됩니다(Actions 탭에서 진행 상황을 볼 수 있어요).

## 꾸미기

- 지역 이름·장소·소개 문구·도착 대사: `src/data/regions.js`
- 자기소개: `src/pages/index.astro`의 "용사 정보" 부분
- 색과 글꼴: `src/styles/global.css`
- 지도 그림: `src/scripts/world.js`

## 처음 한 번: GitHub Pages에 올리기

1. GitHub에 새 저장소를 만들고 이 폴더를 올립니다.
   저장소 이름을 `<내 아이디>.github.io`로 하면 주소가 `https://<내 아이디>.github.io/`가 되고,
   다른 이름이면 `https://<내 아이디>.github.io/<저장소 이름>/`이 됩니다.
2. 저장소 **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 바꿉니다.
3. `main` 브랜치에 올릴 때마다 자동으로 배포됩니다.

## 내 컴퓨터에서 미리 보기

Node.js 24(또는 22.23 이상)가 필요합니다.

```bash
npm install
npm run dev
```

브라우저에서 http://localhost:4321 을 엽니다. 파일을 저장하면 바로 반영돼요.
