# HANDOFF — 진행 상황 & 다음 할 일

> 세션 시작 시 이 파일을 먼저 읽고 이어서 작업.
>
> **이 파일은 "상태 · 다음 할 일 · 함정"만 담는다.** 확정된 설계와 그 근거는 아래로 미루고 여기에 중복하지 않는다.
> - 시스템 설계(라우팅·렌더링·스키마·API·UI 방침) → **[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)**
> - 제품 설계(15팀 좌표·9문항·매칭 알고리즘) → **`lib/`** — 구현이 곧 원본. 설계 문서를 따로 두지 않는다
> - MVP 이후 기능 → [docs/FUTURE.md](docs/FUTURE.md)
> - 작업 규칙(역할·커밋·브랜치) → [CLAUDE.md](CLAUDE.md)

**마지막 업데이트: 2026-12-10** — **진행 화면 카드형 개편 완료 · 배포**(PR #13 · 사양은 ARCHITECTURE §8.1~8.3) · 배포본 9문항 흐름·콘솔 오류 0(playwright) · ✅ 폰 확인(사용자). **다음은 장면 그림 9장**(S7.6 · 배경의 둘째 겹 — 2026-12-10 사용자 결정: 9장으로 간다) → 그 뒤 **참여자 수 연동** → **S8(결과 화면)**
`main` = `b4df982`(PR #14 · 문서). 작업 브랜치 **`feat/quiz-scene`**(장면 그림 · 2026-12-10 생성 · 아직 문서 커밋뿐). 다른 브랜치는 없다 — 병합된 `feat/scale-pill-buttons` · `docs/handoff-after-pr13` 와 옛 36커밋 백업 `backup/scale-pill-buttons` 는 2026-12-10 삭제(백업의 끝 내용이 `main` 과 같음을 확인한 뒤). 같은 날 정리: `.playwright-mcp/` 시안·캡처 1,057개 삭제(실측 스크립트와 그래프 비교안만 남김) · `.next/` 캐시 삭제(`pnpm dev`·`pnpm build` 가 다시 만든다)
**🌐 배포: https://www.newbeez.kr** (Vercel · `main` 푸시 → 자동 배포) — Vercel 프로젝트는 **`newbeez-front` 하나**. 같은 레포를 보던 옛 프로젝트 `newbeez`(`newbeez.vercel.app`)는 2026-12-10 삭제 — 그 전까지 push 마다 배포가 두 번 돌았다. 환경 변수(`NEXT_PUBLIC_KAKAO_JS_KEY` · 연동 때 넣을 백엔드 주소)는 `newbeez-front` 에 넣는다

---

## 🗺️ 슬라이스 로드맵

1 슬라이스 = 1 브랜치, `/work` 로 진행. **MVP 경계는 ARCHITECTURE §9.**

| | 슬라이스 | 상태 |
|---|---|---|
| **S1** | quiz-core — `lib/` 6파일 + 전수 감사 | ✅ `4e9f3ec` |
| S1.5 | coord-spread — 좌표 분산으로 ALL 4.4배 → ~2.25배 | ⬜ 선택 |
| **S2** | quiz-intro — `/football/quiz` | ✅ `47952a6` |
| **S2.5** | answer-code — 9자리 답코드 + 감사 | ✅ `587b4d2` |
| **S2.7** | intro-og — OG 이미지·헤더·CTA | ✅ `bafe409` |
| **S2.8** | intro-social — 공유 3버튼 + 참여자 수 자리 | ✅ `7b51002` |
| ~~S3~~ | ~~clubs-data — TheSportsDB 프리페치 + 배지 15장~~ **폐기 (2026-10-20)** — 팀 데이터는 백엔드 F7 의 Flyway 시드, 컬러는 `lib/team-display.ts`(S8 에서) | — |
| **S4** | landing — 카테고리 `/football` + 배포 | 🟡 **배포만 완료** |
| **S5** | quiz-store — 스토어 + `/play` + 완료 패널 (스토어는 2026-12-07 `useState` 로 교체 · Zustand 제거) | ✅ `6c7888e` |
| **S6** | quiz-scale — 퀴즈 화면 디자인 (세로축) | ✅ a·b — 화면은 2026-12 카드형 개편으로 대체 |
| **S7** | quiz-flow — 화면 정리 + 문항 문구 | ✅ PR #9 · #11 (2026-11-22) |
| **S7.5** | quiz-cards — **진행 화면 카드형 개편** (`feat/scale-pill-buttons`) | ✅ PR #13 (2026-12-10) |
| **S7.6** | quiz-scene — 장면 그림 9장 (배경의 둘째 겹 · `feat/quiz-scene`) | 🟡 **다음** — Q1 그림 1장 생성됨 · 넣어서 재는 것부터 |
| S8 | result — 결과 화면 + 4축 다이아몬드 | ⬜ 장면 그림 · 참여자 수 연동 다음 |
| S9·S10 | share — 카카오 SDK · 동적 OG 이미지 | ⬜ |
| F6 | 백엔드 — 참여 기록·참여자 수 API ✅ · **D1 첫 배포 진행 중** · F7(`team_results`) ⬜ | 🟡 상세는 백엔드 `HANDOFF.md` |

이후: 익명 댓글 → `/football` 허브 오픈 → 카카오 로그인 + UGC

### 🟡 S4 landing — 배포는 됐고 랜딩 화면이 없다

- ✅ Vercel + `www.newbeez.kr` (호스팅케이알 구매 · apex → www 308)
- ✅ `/` · `/football` → `/football/quiz` **리다이렉트** (`next.config.ts`)
  - **`/football` 줄은 카테고리 랜딩이 생기면 삭제**
  - **`/` 줄은 남긴다** — 홈이 MVP 밖이라(아래) 지우면 404 가 된다
- ✅ `noindex` 는 **넣지 않기로** — 리다이렉트 덕에 미완성 페이지가 렌더링되지 않고, 색인 대상으로 남는 인트로는 완성된 페이지다. 넣으면 **나중에 빼는 걸 잊을 위험**이 더 크다
- ⬜ 남은 것: **`/football` 카테고리 랜딩** — 히어로 + 퀴즈 버튼 + 출처 푸터. ~~15팀 그리드~~ 제외
  - 지금 `app/football/page.tsx` 는 **"준비 중" 한 줄짜리 껍데기**이고 리다이렉트에 가려 아무도 못 본다
- 🚫 **`/` 홈은 MVP 범위 밖** (2026-09-06 확정) — 카테고리가 축구 하나뿐이라 홈은 **클릭만 하나 늘린다.** `app/page.tsx` 껍데기는 그대로 두고 리다이렉트로 가려둔다. 만드는 시점은 **두 번째 카테고리가 생길 때** → [FUTURE §5](docs/FUTURE.md)
- ⬜ **`app/robots.ts` · `app/sitemap.ts` 가 없다** — Next 가 파일 규약으로 지원한다. 인트로가 검색 유입의 착지점인데 색인 안내가 전혀 없는 상태. 이미 배포돼 있으니 지금 넣어도 됨
- ⬜ **`[scrollbar-gutter:stable]`** — 데스크톱에서 페이지를 오갈 때 로고가 7px 흔들린다(스크롤바 유무로 가용 폭이 바뀜). `app/layout.tsx` 의 `<html>` 에 한 줄

### ✅ 진행 화면 — 카드형 개편 (PR #13 · 2026-12-10 배포)

**사양은 ARCHITECTURE §8.1(화면) · §8.2(측정 기준) · §8.3(배경) · §4.5(상태·잠금).** S6(세로축)·S7(화면 정리)의 화면은 이 개편으로 대체됐다 — 옛 사양은 git 기록에 있다.

- ✅ **한 것** — 9문항 공통 틀(흰 카드 · 질문 칸 108 고정) · Q2~Q9 좌우 카드 + 원 버튼 4개 · Q1 도 같은 모습 · 엠블럼(`Emblem.tsx`) · 고를 때 효과(튐 · 0.2초 잠금 · 진행 바의 공과 골대 · 떠오름) · 장면 글 형광펜 · `이전` 알약 · Zustand → `useState` · `short:` 제거
- ✅ **실측 (2026-12-10)** — 390×664 · 360×660 · 375×548 모두 흰 카드 116~508 · 스크롤 0 · `tsc`·`eslint` 통과 · 감사 2종 통과(왕복 196,608건)
- ✅ **폰 확인** (2026-12-10 · 사용자 · `www.newbeez.kr`)
- ⬜ **검토에서 나온 것** (2026-12-10 · 배포본 실측 · 출시를 막는 것은 없다)
  - **키보드** — 원 버튼에 포커스를 둔 채 Enter 를 누르고 있으면 같은 자리 답으로 끝까지 넘어간다(0.2초 잠금은 `pointer-events` 라 키보드를 못 막고, `ScaleButtons` 가 문항이 바뀌어도 그대로라 포커스가 남는다). 터치는 해당 없다. `<ScaleButtons key={question.id} …>` 한 줄이면 문항마다 새로 만들어져 포커스가 풀린다 — **S8 첫 조각에서 `QuizPlay` 를 고칠 때 함께**
  - **360 미만 폭** — 344: 5문항에서 선택지 설명이 3줄(셋째 줄이 카드 아랫변에 닿음) · 320: Q8 질문이 3줄이라 질문 칸을 16.5px 넘쳐 엠블럼에 닿는다. 360 이상은 9문항 모두 정상. 기준 3종 밖이라 급하지 않다 — 고친다면 **문구 줄이기부터**(ARCHITECTURE §8.2)
  - **임시 완료 화면** — 주소 표기가 `?a=` 다(규격은 `#a=` · §3.1). 같은 조건의 죽은 코드도 남아 있다. 둘 다 S8 에서 화면째 지운다
- 🟡 **장면 그림 9장 — 다음 작업** (배경의 둘째 겹 · §8.3 · 2026-12-10 사용자 결정: 9장)
  - **Q1 그림이 나왔다**(1536×1024 · 갈림길 표지판 + 여행 가방 + 공 + 멀리 경기장 둘 · 조건 통과: 3:2 · 위 1/3 비어 있음 · 사람·글자·로고 없음). 원본은 **`reference/scenes/q1.png`** 에 둔다(git 무시 폴더 — 사용자가 저장). Claude 가 1080×720 WebP 로 줄인다(`node_modules/.pnpm/sharp@0.34.5`)
  - **첫 단계 = Q1 한 장만 넣어서 잰다. 그 결과가 나오기 전에는 나머지 8장을 만들지 않는다** — 배치 조건이 바뀔 수 있다
    - ① **윗변 이음매** — 그림 바탕색이 페이지 색보다 조금 짙어 보인다(눈대중 · 파일로 재야 한다). 페이지 색은 세로 그라데이션이라 그림 윗변이 놓이는 높이마다 다르다 → 색을 맞추는 안과 윗변을 서서히 투명하게 하는 안을 실측으로 비교
    - ② **폰마다 보이는 높이** — 계산(실측 전): `이전` 아래 빈 자리가 390×664 에서 128px 인데 가로를 꽉 채운 3:2 그림은 260px → 아래 절반쯤만 보인다. 375×548 에서는 12px. 이 그림은 사물이 위에서 40% 지점부터 시작해 **표지판 맨 위 판이 잘릴 수 있다** → 잘리면 2번부터 프롬프트의 "lower half" 를 더 아래로 고친다
    - ③ `이전` 알약과 겹치는지 · 좌우 카드 색(왼쪽 연파랑이 묻히는지)
  - **생성 프롬프트**(Q1 에 쓴 것 · 2번부터는 `[SCENE]` 만 바꾸고 Q1 그림을 첨부해 "같은 화풍으로")

    ```
    [STYLE — same for all 9 images]
    Cute flat cartoon illustration in a kawaii sticker style. Thick, rounded dark-brown outlines, bright saturated flat colors, very simple soft shading, rounded chunky shapes. Only a few large, simple objects with little fine detail, so it still reads clearly when shown small on a phone.

    [LAYOUT — same for all 9 images]
    Wide landscape image, 3:2 aspect ratio. The background is one flat, very light sky blue (#eaf3ff) with no gradient, no clouds, no sun and no texture. The top third of the image is completely empty — only that flat background color. All objects sit in the lower half, standing on a low strip of bright green grass that runs along the whole bottom edge.

    [SCENE — Q1: choosing your first club]
    In the foreground on the grass: a wooden signpost with three blank arrow boards pointing in different directions, a small brown travel suitcase, and a classic black-and-white football resting beside it. In the distance, two small cute football stadiums with floodlights sit on low green hills, each reached by a winding path.

    [DO NOT INCLUDE]
    No people, no characters, no animals. No text, letters, numbers or symbols anywhere — the signboards are blank. No logos, crests, flags or badges. Nothing that resembles a real club or a real stadium.
    ```

  - 화풍 기준은 인트로 그림(굵은 진갈색 외곽선 · 납작한 밝은 색 · 둥근 스티커풍). 인트로의 곰 캐릭터는 넣지 않는다(§8.3 조건 — 사물만)
  - 넣는 방법은 §8.3 "넣을 때의 계획"(정적 import · `unoptimized` · 흐름 배치 · `alt=""`) — **코드 전에 Next 16 문서 재확인**. 앱 코드는 사용자가 타이핑한다
- ⚠️ **Q1 선택지 순서 = 답코드 첫 자리**(0=ETC · 1=EPL · 2=ALL · §3.1). 결과 화면(S8)이 나간 뒤에는 못 바꾼다 — 바꾸면 `scripts/audit-answer-code.ts` 의 기대값도 함께
- ⚠️ **문구·간격·글 크기를 바꾸면 9문항 × 3종 재측정** — 질문은 최대 2줄(3줄이면 질문 칸을 넘친다) · 선택지 설명은 `\n` 으로 2줄
- **실기기 뷰포트 3종**: **390×664**(iPhone Safari 가시 영역) · **360×660**(Android) · **375×548**(SE). 844·932 같은 전체 높이로 재면 틀린다 — 브라우저 UI 를 뺀 값이 아니다

### ⬜ S9·S10 share — 동적 OG 이미지

- ⚠️ **`ImageResponse`(`next/og`)는 한글 폰트를 직접 실어야 한다.** 기본 폰트에 한글이 없어 그냥 쓰면 **두부(□)** 가 나온다. Pretendard 서브셋을 `fetch` 해 `fonts` 옵션에 넘길 것
- `@vercel/og` 는 옛 패키지명. 지금은 **`next/og` 내장**
- 카카오 **커스텀 템플릿**(버튼 이름 지정)은 전환율을 올릴 수 있지만, 지금의 `sendScrap`(OG 한 곳만 관리)과 상충한다. S9 에서 판단
- 답코드가 해시(`#a=`)로 바뀌었다 — `requestUrl` 과 받은 쪽 카톡 링크에서 **해시가 유지되는지 실기기 확인**. OG 이미지 구성(이름 + 컬러 + `newbeez.kr` 크게 · 엠블럼 ✗)은 ARCHITECTURE §8

### ⬜ S8 result

⚠️ **파싱 검증 필수** — `decodeAnswerCode` 가 `null` 이면 `matchTeam` 을 아예 부르지 않는다. 안 막으면 조작 URL 로 페이지가 죽는다 (ARCHITECTURE §3.2).

**추천 순서 (2026-12-10)** — 백엔드 F7 이 아직 없으니 **1단계는 프론트 데이터만으로**: ① `QuizPlay` 정리(임시 완료 화면 → 결과로 이동 · `ScaleButtons` 에 `key`) → ② `/football/result/[slug]` 정적 셸 15장 + 팀 이름·팀 컬러 → ③ `#a=` 읽기·검증 + 4축 다이아몬드 → ④ 공유 · 나도 해보기 · 다시하기. **2단계(F7 뒤)**: DB 내용(소개·인물·라이벌) · `KitEmbed` · `/privacy`. 범위는 `/work` 의 계획 단계에서 확정한다(독립 서비스 고지를 1단계에 넣을지 포함 · §7.6)

2026-10-20 설계 확정 — 코드 전에 읽을 것:
- **진행 화면 쪽 정리가 먼저다** — `QuizPlay.tsx` 의 **임시 완료 화면**("테스트 완료" · 답코드 표시)을 통째로 지우고 `router.replace("/football/result/[slug]#a=…")` 로 바꾼다. 그 아래 같은 조건의 죽은 코드(`return <p>완료</p>`)도 함께 지운다. 넘어가기 전 "찾는 중" 박자(약 1.5초)를 둘지는 그때 정한다
- 답코드는 클라이언트 컴포넌트에서 `window.location.hash` 로 읽는다(`useSearchParams` ✗) — §3.1·§4.2
- 히어로 = 팀 이름 + 팀 컬러(`lib/team-display.ts` 새 파일, 15개 색상값). 배지 없음. 라이벌도 텍스트만 — §4.2·§7.4
- 맨 아래 `KitEmbed` 컴포넌트 — 구조·규칙·폭/높이/CSP 주의는 **§4.7 그대로**. 대체 링크는 blockquote 밖에 항상 렌더
- 독립 서비스 고지 공통 컴포넌트(푸터·임베드 아래·결과 카드) + `/privacy` — §7.6
- `GET /results` 실패는 던진다 → **백엔드 F7 + 공개 호스팅이 S8 배포의 선행 조건** — §6. 백엔드 없이 먼저 만들려면 S8 을 "프론트 데이터만 → DB 섹션" 두 단계로 쪼갠다
- 출시 전 실기기 매트릭스(iOS Safari 일반/개인정보 보호 · 카톡 인앱 iOS/Android · Instagram 인앱 · Firefox 엄격 · Chrome Android) — §4.7·§9 #6

### ⬜ F6 연동 — 프론트가 할 일 (백엔드 준비 후)

> 2026-10-06 백엔드 세션에서 남김. 백엔드 진행 상황은 `newbeez-back` 의 `HANDOFF.md`.
> **2026-12-07 백엔드 확인** — 운영 주소에서 CORS 까지 통과한다(운영 출처 GET 200 · POST 사전 요청 200). **남은 것은 프론트의 호출 코드뿐**이고 S8 때 함께 만든다.

- **참여 기록 전송** — 퀴즈 완료 시 1회 `POST /participants` (ARCHITECTURE §4.4). **답코드도 함께 보낸다** — 2026-10-06 결정, 이유는 §5.2. 완료 시점에 `encodeAnswerCode` 결과가 이미 있으므로 실어 보내기만 하면 된다
- **참여자 수 표시** — `_components/ParticipantCount.tsx` 채우기 (§4.3)
- ✅ `POST /participants` 요청·응답 형태 **확정 (2026-10-27)** → ARCHITECTURE §6. 호출부는 **백엔드 F6-3 이 끝나고 F6-5(CORS)까지 된 뒤** 만든다 — 그 전엔 브라우저에서 부를 수 없다
  - 본문 `{ categorySlug: "football", resultSlug, answerCode }` · 응답 201 본문 없음(읽지 않음)
  - ✅ 참여자 수 `GET /participants/count?categorySlug=football` → `{ count }` **확정 (2026-10-29)** → ARCHITECTURE §6. **임계값 없음** — 숫자를 그대로 보여 준다(2026-10-27 "서버가 숨긴다"를 뒤집음 · §4.3) → `ParticipantCount.tsx` 는 조회에 실패했을 때만 그리지 않는다. 파일 안 주석("임계값 미만이면 숨김" · 주소 `/api/v1/participants/count`)은 연동 때 이 방침과 새 주소로 고친다. `count` 가 0 일 때의 문구는 연동 때 정한다
  - ❓ S7 의 `router.replace` 는 페이지를 새로 불러오지 않는 클라이언트 이동이라 진행 중인 `fetch` 가 끊기지 않을 것으로 본다(미확인) — **연동 때 Network 탭으로 확인**. 끊기면 `fetch(…, { keepalive: true })`

---

## 🔴 지금 열려 있는 위험

| | 무엇 | 어떻게 판정 |
|---|---|---|
| **좌우 두 색의 쏠림** | 척도 양 끝의 색이 다르면 응답이 한쪽으로 움직일 수 있다 — 알고 고른 것(ARCHITECTURE §8.1) | 출시 뒤 `answer_code` 로 문항별 좌우 비율을 센다 |
| **카드 아래 빈 하늘** | `이전` 아래가 390×664 에서 128px · 430×739 에서 203px 비어 있다(장면 그림 자리) | 기능 문제는 아니다. 실기기로 보고, 그림이 오면 해소 |
| **360 미만 폭** | 344 에서 선택지 설명 3줄 · 320 에서 Q8 질문 3줄(엠블럼에 닿음) — 위 "검토에서 나온 것" | 접는 폰 바깥 화면·"화면 크게" 설정 사용자가 해당. 실사용 비율을 본 뒤 문구부터 손본다 |
| **SE 여유 12px** | 375×548 에서 `이전` 아랫변이 536 — 흰 카드가 12px 만 커져도 넘친다 | 높이를 건드리면 3종 재측정(§8.2) |

> ✅ **클립보드는 2026-09-01 실기기 확인 완료** — 카톡 인앱에서도 링크 복사 정상. `document.execCommand("copy")` 폴백은 **넣지 않는다**(검증된 환경에서 필요 없음).

---

## 📌 함정 모음 (경험으로 알게 된 것)

### ✅ 카카오 공유 — 2026-09-01 실기기 검증 완료

**S2.8 부터 미뤄온 항목이 닫혔다.** 폰에서 공유 → 카드 정상.

밖에서 확인한 것(playwright): SDK `2.8.2` 로드 · **SRI 통과**(버전과 `integrity` 짝이 맞음) · `isInitialized() === true` · `Share.sendScrap` 존재 · 버튼 3개 렌더.

⚠️ **`NEXT_PUBLIC_KAKAO_JS_KEY` 는 Vercel 환경변수에 따로 넣어야 한다.** `.env.local` 은 배포에 안 올라간다. 안 넣으면 **버튼이 아예 안 그려진다**(설계상 의도) — 이번에 한 번 걸렸다. 넣은 뒤 **Redeploy 필수**: `NEXT_PUBLIC_*` 은 빌드 시점에 코드로 인라인되므로 변수만 추가하면 반영되지 않는다.

> 아래는 다시 건드릴 때를 위한 기록. **재조사가 비싸므로 지우지 말 것** (2026-08-21 조사)

- 🚨 **기본 도메인이 `localhost` 면 공유된 카톡 링크가 `http://localhost/` 로 나가서 아무도 못 연다.** 실측: PC 카톡 `http://localhost:3000/`, 모바일 `http://localhost/`. `localhost` 는 목록에서 지우지 말되 **기본으로 두지 말 것**
  - 카카오 공식 FAQ 에 *기본 도메인*의 정의는 문서화돼 있지 않다 — 위 실측이 유일한 근거
- **콘솔이 2025-12-03에 개편됨.** 검색에 나오는 한국어 튜토리얼은 **전부 그 이전 글**이라 없어진 메뉴를 안내한다. **공식 문서와 2026년 데브톡만 신뢰할 것**
- **도메인은 두 곳**에 각각 등록하며 개편으로 위치가 갈렸다. 카카오 FAQ 가 "자주하는 실수 ★★★★★"로 지목

  | 어디에 | 무엇을 막나 | 실패 코드 |
  |---|---|---|
  | `[앱] > [플랫폼 키] > [JavaScript 키] > [JavaScript SDK 도메인]` | 앱 키 도용 | **4019** |
  | `[앱] > [제품 링크 관리] > [웹 도메인]` | 링크 위·변조(피싱) | **4002** |

- **증상별 원인**

  | 증상 | 원인 |
  |---|---|
  | 공유창이 안 뜸 | JavaScript SDK 도메인 미등록 (4019) |
  | 공유창은 뜨는데 전송 실패 | 웹 도메인 미등록 (4002) |
  | 카드는 뜨는데 내용이 낡음 | **스크랩 캐시** — 카카오가 예전 OG 를 들고 있음 |
  | 링크가 `localhost` 로 감 | **기본 도메인이 아직 localhost** |
  | **노란 버튼 자체가 없음** | `NEXT_PUBLIC_KAKAO_JS_KEY` 가 Vercel 환경변수에 없음(설계상 키 없으면 렌더 안 함) |

- URL 에 `:443` 을 **쓰지 말 것** — 등록 시 정규화로 사라져 오히려 매칭 실패
- 등록은 **즉시 반영되지 않음** — 잠시 후 재시도
- OG 태그는 `curl` 로 확인 (개발자도구는 응답과 다를 수 있음)
  `curl -s https://www.newbeez.kr/football/quiz | grep -o 'og:[^>]*'`
- **SDK 버전은 찍어보지 말고** [공식 다운로드 페이지](https://developers.kakao.com/docs/ko/javascript/download)에서 확인. 버전과 `integrity` 는 **반드시 짝**(하나만 바꾸면 스크립트가 조용히 차단됨)
- 웹훅은 안 씀 — 서버 + `serverCallbackArgs` 가 있어야 발동. F6 이후 선택
- 문서: [공유 FAQ](https://developers.kakao.com/docs/ko/kakaotalk-share/faq) · [JS 가이드](https://developers.kakao.com/docs/ko/kakaotalk-share/js-link) · [데브톡](https://devtalk.kakao.com/t/topic/149604)

### 🚀 배포 (Vercel)

- ⚠️ **해시 붙은 배포 URL**(`...-bwkc6citg-...vercel.app`)은 **Vercel 로그인을 요구**한다. 폰 테스트는 반드시 `www.newbeez.kr` 로
- 리다이렉트 `source: "/football"` 은 **정확 매칭** — 하위까지 잡으면 퀴즈가 자기 자신으로 무한 리다이렉트한다
- 리다이렉트는 **307**(`permanent: false`). 308 은 브라우저가 영구 캐시해서 나중에 홈을 만들어도 계속 튕겨 보낸다
- `next.config.ts` 변경은 **개발 서버 재시작 전까지 반영 안 됨**

### 🔧 개발 중 함정

- ⚠️ **Tailwind 캐시** — 새 폴더/파일을 여러 개 만든 뒤 **새 클래스만 스타일이 안 먹는** 일이 있었다. 의존이 `import` 그래프 밖(파일 감시)이라 놓칠 수 있음. **`rm -rf .next && pnpm dev`**. 서버만 재시작하면 안 고쳐진다
  - 진단 순서: DevTools 로 ① 클래스가 붙었나 → ② Styles 에 그 CSS 규칙이 있나 → ③ 캐시 삭제
- ⚠️ **`pnpm lint` 는 프로젝트 전체를 본다** — ESLint 는 `.gitignore` 를 읽지 않는다. 폴더를 지정해 돌린 린트(`eslint app lib`)가 통과해도 전체는 실패할 수 있다(2026-12-10 `.playwright-mcp/` 의 스크립트 38개 때문에 실패 → `eslint.config.mjs` 무시 목록에 추가)
- ⚠️ **Tailwind 오타는 조용히 무시된다** (`border-gray-300s`). 스타일이 안 먹으면 **오타부터** 의심
- ⚠️ **Tailwind 임의 값 클래스는 띄어쓰기 없이 한 덩어리로** — `bg-[linear-gradient(a_54%,b_54%)]` 에서 쉼표 뒤에 공백을 넣으면 `className` 이 여러 조각으로 쪼개져 **전부 조용히 무시된다**(2026-12-10 형광펜 띠가 안 보였던 원인). 공백이 필요한 자리는 `_`
- 🔧 **playwright 로 잴 때 애니메이션을 끝내고 잰다** — 브라우저 창이 다른 창에 가려지면 프레임이 1초에 한 번만 나와 `animate-rise` 가 시작도 못 한 채(6px 아래 · 투명) 재진다. 화면 전환 뒤 `await page.waitForTimeout(350)` → `document.getAnimations().forEach((a) => a.finish())`. 앱 문제가 아니다. 다시 쓸 수 있는 실측 스크립트(로컬에만 있다 — git 이 무시하는 폴더): `.playwright-mcp/q1-final-real.run.js`(9문항 흐름 · 3종) · `scene-real.run.js`(질문 칸) · `emblem-snap.run.js`(엠블럼)
- 🔧 **playwright MCP 로 실측할 것 — 눈으로만 보지 말 것.** `getBoundingClientRect()` 로 간격을, `scrollHeight > innerHeight` 로 넘침을 재고, **라이브 DOM 에 스타일을 주입해 코드 수정 전에 비교**한다
  - 이 방식이 두 번 설계를 바꿨다(옛 세로축 화면): 시안의 "간격 8px" 오독, `justify-center` 가 실기기에서 166px 을 벌리던 문제
  - ⚠️ Next 개발 오버레이(`<nextjs-portal>`)가 클릭을 가로챈다 → `browser_evaluate` 로 `el.click()` 직접 호출
  - ⚠️ 스크린샷 기본 경로가 **프로젝트 루트**다. 끝나면 지울 것
- 🔌 **세션이 끊기면 대화가 사라지지 않는다** — `~/.claude/projects/c--Users-----Desktop-newbeez/<세션>.jsonl` 에 전부 남는다. 2026-11-17 단절 때 여기서 계획·유실 문구를 복구했다. 26일짜리 세션은 요청이 무거워 끊기기 쉬우니 **슬라이스마다 새 세션**
- 🚨 **데스크톱 브라우저만 보고 판단하지 말 것.** 375×667 DevTools 는 통과했지만 실기기 390×844 에서 레이아웃이 무너져 있었다. 원인은 화면이 **더 클 때** 남는 공간이 어디로 가느냐였다

### 📁 레퍼런스 폴더 (`바탕화면/레퍼런스/`) — git 에 없음

> **2026-12 카드형 개편으로 진행 화면은 아래 시안(1a·1b)과 달라졌다** — 지금 사양은 ARCHITECTURE §8.1. 아래 표는 인트로·옛 화면을 되짚을 때만 쓴다.

| 파일 | 내용 |
|---|---|
| **`Quiz screen design for soccer personality test.pdf`** | 이 프로젝트 전용 퀴즈 화면 시안 10개. **X24 가 채택안(1a·1b) 4폰 시트** |
| `방구석연구소.html` · `푸망레퍼런스.html` | 저장본. **둘 다 퀴즈 진행 화면 마크업은 없다**(클라이언트 렌더) |
| `배경후보/` | 일러스트 4종 PNG — 쓰지 않는다(ARCHITECTURE §8.3 폐기 기록) |

- PDF 는 1페이지라 텍스트만 추출된다 → **`pypdf` 로 XObject 를 꺼내 PNG 변환**(PIL 없이 zlib+struct 로 가능)
- 🔑 **시트 ↔ 시안 매핑** (한 시트 = 한 시안 × 4폰: Q1 선택전·후 / Q6 선택전·후)

  | XObject | 시안 | Q1 모양 |
  |---|---|---|
  | X24 | **1a 미니멀 축** | 구분선 리스트 |
  | **X26** | **1b 카드 중심** ← **Q1 채택안** | 흰 카드 3장 + 원 번호 뱃지 |
  | X28 | 1c 게임 UI | MATCH DAY 헤더 + 카드 |
  | X30 | 1d 타이포 강조 | 큰 글씨 + 번호만 |

  ⚠️ **X24 의 Q1 을 보고 "카드가 아니라 구분선 리스트"라고 오판한 적이 있다.** X24 는 1a 시트라 Q1 도 1a 스타일이다. **Q1 을 볼 때는 X26 을 열 것.**
  `PdfReader(...).pages[0].extract_text()` 를 돌리면 **시안별 설명(1a~1d·2a~2c·3a~3c)** 이 그대로 나온다 — 어느 시트가 뭔지 헷갈리면 이걸 먼저 보면 된다
- 레퍼런스 세부가 필요하면 **폰으로 직접 실측**하는 게 빠르다 — 이 방식이 여러 번 설계를 바꿨다(CTA 368×72 · 공유 버튼 순서 · 앞뒤 이동 없음 · 새로고침→인트로)

---

## 그 외

- **매칭 = 코사인(방향)** · 근소동점 밴드(`COS_BAND`)는 유클리드 거리로 가름
- **데이터 3층**: `lib/clubs.ts`(좌표·**표시명 원본**) + `lib/team-display.ts`(팀 컬러 · S8 에서 생성) + `team_results` DB(소개·인물·카피·유니폼 게시물 주소 — 백엔드 Flyway 시드가 원본). **이미지 파일은 어디에도 없다** (ARCHITECTURE §4.7·§7.3)
- **실행**: `pnpm dev`(:3000) · `pnpm quiz:audit` · 백엔드 `./gradlew bootRun`(:8080)
- ⚠️ **Next 16** — 코드 전 `node_modules/next/dist/docs/` 읽기 ([AGENTS.md](AGENTS.md))
- ⚠️ **`lib/questions.ts`·`lib/scoring.ts` 는 재작성 금지.** 손댔으면 **`pnpm quiz:audit` 로 기준선 대조**
  기준선: EPL 2.38 · ETC 2.58 · ALL 3.68 · 굶는 팀 0 · 왕복 196,608건 (2026-10-26 바이에른 조직 −3→−4 반영)
- **호스팅(백엔드)**: **D1 = AWS 무료 플랜**(2026-11-14 활성화 · 만료 2027-05-14 또는 크레딧 소진) → 2027-04 중순까지 유료로 계속 / 축소 / Oracle 이전 결정. 프론트에는 처음부터 `https://api.newbeez.kr` 을 넣는다(이전 = DNS 변경뿐). 상세·함정은 [FUTURE §4](docs/FUTURE.md)

---
*`/handoff` (또는 "핸드오프")로 이 파일을 갱신.*
