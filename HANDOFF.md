# HANDOFF — 진행 상황 & 다음 할 일

> 세션 시작 시 이 파일을 먼저 읽고 이어서 작업.
>
> **이 파일은 "상태 · 다음 할 일 · 함정"만 담는다.** 확정된 설계와 그 근거는 아래로 미루고 여기에 중복하지 않는다.
> - 시스템 설계(라우팅·렌더링·스키마·API·UI 방침) → **[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)**
> - 제품 설계(15팀 좌표·9문항·매칭 알고리즘) → **`lib/`** — 구현이 곧 원본. 설계 문서를 따로 두지 않는다
> - MVP 이후 기능 → [docs/FUTURE.md](docs/FUTURE.md)
> - 작업 규칙(역할·커밋·브랜치) → [CLAUDE.md](CLAUDE.md)

**마지막 업데이트: 2026-12-11** — 🟡 **지금 하는 일: ① 진행 화면 배경을 B 맑은 하늘 `#b3e6ff → #e6f7ff` 로 ✅ 사용자 타이핑 · 실측 통과(6개 화면 · 카드 116~508 그대로 · 스크롤 0/0 · 콘솔 새 경고 없음) · 브랜치 `feat/quiz-bright-bg` 에 커밋(push·PR 은 새 Q1 그림과 함께 — 옛 Q1 그림은 새 배경에서 카드 아래가 보랏빛이었다) ② Q1·Q2 그림을 새 프롬프트로 다시 뽑기(하늘 `#dbf3ff` · 사물 색 다양하게 · 선택지 사물 없이 — 프롬프트는 아래 "생성 프롬프트" · Q1 은 나열판·좌우 대칭판 두 장을 채택하지 않았고, 3판(`reference/scenes/q1.png` · 좌우 대칭 없이 한 방향 흐름)을 **사용자가 확정 — `public/scenes/q1.webp` 교체 · 커밋(push 전)**. **다음 = 사용자가 `pnpm lint`·`pnpm build` → push → PR(배경 B + 새 Q1 그림 · PR #16 의 문서 커밋 둘을 포함)** · Q2 는 색을 바꿔 다시 뽑은 그림 대기)** → 그림이 오면 얹어 재고 → 문항별 그림 고르기 코드. 그 전까지: **Q1 장면 그림 한 장이 코드로 들어갔다**(사용자 타이핑 · 6개 화면 실측 통과 · `pnpm lint`·`pnpm build` 통과) **+ 공유 이미지·제목·설명 교체** → **PR #15 병합 · 배포 완료**(2026-12-10 · 배포본 실측: 390×664 · 360×660 · 375×548 에서 Q1 그림 자리가 localhost 와 같고 스크롤 0 · Q2 에는 그림 없음 · `og:title`·`og:description`·`og:image` 1200×630 새 값 · 콘솔 0). ⬜ **카카오 스크랩 캐시를 지워야** 카톡에 새 공유 이미지·제목이 보인다(사용자). **다음은 나머지 장면 그림 8장(Q2~Q9)** — **선택지 사물 없이 그 문항의 상황만 그린다**(2026-12-10 사용자 결정) · 장면안은 아래 "Q2~Q9 장면안"(사물 목록은 확인 전) → 그 뒤 **참여자 수 연동** → **S8(결과 화면)**
`main` = `a38cb91`(PR #15 · Q1 장면 그림 + 공유 미리보기). 작업 브랜치는 없다(이 문서 갱신은 `docs/scene-situation-only` → PR #16) — 병합된 `feat/quiz-scene`(2026-12-10 로컬·원격 삭제) · `feat/scale-pill-buttons` · `docs/handoff-after-pr13` 와 옛 36커밋 백업 `backup/scale-pill-buttons` 는 2026-12-10 삭제(백업의 끝 내용이 `main` 과 같음을 확인한 뒤). 같은 날 정리: `.playwright-mcp/` 시안·캡처 1,057개 삭제(실측 스크립트와 그래프 비교안만 남김) · `.next/` 캐시 삭제(`pnpm dev`·`pnpm build` 가 다시 만든다)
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
| **S7.6** | quiz-scene — 장면 그림 9장 (배경의 둘째 겹 · `feat/quiz-scene`) | 🟡 **Q1 한 장 ✅ PR #15 (2026-12-10 병합 · 배포)** — 배치(`main` 바닥 · 카드 뒤 · 장면 60% · 윗변 흐리게)는 §8.3 · **다음 = Q2~Q9 그림 8장** |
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
- 🟡 **장면 그림 9장 — Q1 한 장 완료(PR #15) · 다음은 Q2~Q9 8장** (배경의 둘째 겹 · 구현 사양은 §8.3 · 2026-12-10 사용자 결정: 9장)
  - ✅ **첫 Q1 그림 = `q1v3`** — 2026-12-11 새 그림(아래 "Q1 3판")으로 교체했고 원본은 지웠다. 아래는 그때의 기록 (2026-12-10 사용자 확정 · 네 번째로 뽑은 판 · 1536×1024 · 3:2 · 가운데에 갈림길 표지판 + 여행 가방 + 공 · 왼쪽 언덕에 파란 옛 구장(아치 창 · 조명탑 둘) · 오른쪽 언덕에 주황 돔 구장 · 사람·글자·로고 없음 · git 무시 폴더). **나머지 8장의 화풍·구도 기준은 이 파일이다.** 앞 판들은 지웠다(사물이 가로 19~81% 에 모인 판은 양옆이 비어 보였고, 2.6~97.4% 로 펼친 판은 너무 벌어졌다). Claude 가 1080×720 WebP 로 줄인다(`node_modules/.pnpm/sharp@0.34.5` · q80 으로 20.0KB)
    - **파일 실측** — 사물이 위에서 67.1% 부터 시작 → 사물 높이 = 폭의 21.9%(목표 24%) · 사물의 가로 범위 8.9~90.6%(목표 11~89%) · 좌우 끝 5% 는 하늘과 풀뿐 · 하늘은 단색 `#e6f0fd`(230.1 · 240.2 · 253.0) · 맨 아랫줄 `#c1ef56`. 변환할 때 줄여 맞출 필요 없다
    - ⚠️ 사용자가 새 그림을 `public/scenes/` 에 저장하곤 한다 — 원본 PNG(1.1MB)는 `reference/scenes/` 로 옮기고 `public/scenes/` 에는 WebP 만 둔다
    - **구도를 넓힌 이유** — 가운데로 모은 것은 프롬프트 탓이었다(줄여 맞출 여지 · `이전` 알약 밑 비우기 · 조용한 장면). 60% 크기에서는 셋 다 필요가 약해졌다 — 사물 높이만 지키면 옆으로 펼쳐도 카드와의 거리는 그대로다
  - **Q1 한 장으로 배치를 쟀고 배치를 정했다** (2026-12-10 · 앱 코드 변경 없음 · 배포본에 그림을 얹어 실측)
    - **배치 = 바닥에 붙이기** — 3:2 그림을 `main` 바닥에 가로 꽉 채워 붙이고 흰 카드가 그 위를 덮는다(카드 뒤). 남는 높이는 카드와 장면 사이 하늘로 둔다 · 스크롤 0
    - **장면 크기 = 60%** (사용자 선택) — 첫 그림은 사물 높이가 폭의 40%(위에서 39.5% 부터 시작)라 390×664 에서 카드에 닿았다(간격 −1px). 이유: 카드와 떨어져 있고 작아야 선택지를 누를 때 덜 피로하다. **실측**(`q1v3` · localhost · 카드↔사물 간격 · 사물 높이): 390×664 70 · 86 / 360×660 73 · 79 / 390×750 156 · 86 / 430×739 137 · 94 / 데스크톱 279 · 113px. `이전` 알약(Q2~)과 그 아래 왼쪽 경기장 조명탑은 390×664 에서 56px · 360×660 에서 58px 떨어진다 · 전 화면 스크롤 0 · 콘솔 오류 0
    - **윗변 이음매 — 그림 위 25% 를 투명하게 흐린다(✅ 코드에 들어감 · `mask-t-from-75%` · 사용자가 넣기로 함)** — 그대로 두면 윗변에서 색이 4.7~8.9단계 뛴다(위·아래 6줄 평균의 차 · 390×664 6.4 · 360×660 5.5 · SE 8.9 · 390×750 4.7 · 430×739 5.8 · 데스크톱 5.3). 폰에서는 윗변이 카드 뒤라 양옆 16px 띠에만 보이지만 데스크톱(1280×900)은 카드 아래 51px 에 가로 전체로 드러나고 1:1 캡처에서도 줄이 보인다. `mask-t-from-75%`(Tailwind 4.3 에 있음 확인 = `linear-gradient(to top, black 75%, transparent 100%)`) 한 줄이면 전 화면 1.0~1.5단계(페이지 그라데이션 자체의 한 단과 같은 크기 · 같은 값을 화면에 직접 걸어 잰 것). 하늘색을 맞춰 다시 뽑는 것으로는 못 없앤다 — 페이지 하늘이 그라데이션이라 윗변이 놓이는 높이마다 색이 다르고(R 220~226), 생성기가 내는 하늘색도 뽑을 때마다 다르다(네 번 뽑아 R 224 · 228.5 · 230.5 · 230.1). 사물은 67.1% 부터라 흐리는 구간(위 25%)에 걸리지 않는다
    - **해 보고 접은 것** — `이전` 아래 칸에 넣기(표지판이 잘린다) · 카드에 묶고 아래를 풀색으로 채우기 · 간격 상한 96px(둘 다 긴 화면에서 단색 풀밭이 길어져 어색하다 — 사용자 판단). **화면별 간격 차이는 받아들인다.** 참고로 푸망도 질문↔선택지 간격이 화면 높이에 따라 약 103 → 195px 로 변한다(같은 날 실측)
    - **SE(375×548)** 는 아래 40px 만 보인다 — 사물(높이 82px) 윗부분은 카드에 가리고 `이전` 알약이 왼쪽 경기장 위에 놓인다(알약 자리의 93.9% 가 사물). 카드 크기가 모든 폰에서 같아(116~508) 화면 높이 차이가 전부 카드 아래에서 빠지기 때문이다(664 → 156px · 548 → 40px). **반응형으로 고치지 않고 유지한다**(2026-12-10 사용자 결정 — 고치려면 카드 높이를 건드려야 하고 9문항 × 3종 재측정이 따른다). 9장이 들어간 뒤 실기기로 보고, 거슬리면 짧은 화면에서 장면만 숨긴다(클래스 하나)
  - ✅ **Q1 한 장이 코드로 들어갔다** (2026-12-10 · `app/football/quiz/play/QuizPlay.tsx` · **사용자가 직접 타이핑** · 구현 사양과 화면별 실측 표는 §8.3)
    - **들어간 것** — import 2줄(`Image` · `q1Scene from "@/public/scenes/q1.webp"`) · `main` 에 `relative isolate` · `main` 맨 끝에 `{index === 0 && (<Image src={q1Scene} alt="" unoptimized loading="eager" className="pointer-events-none absolute bottom-0 left-0 -z-10 h-auto w-full mask-t-from-75%" />)}`. 변수 이름이 `q1Scene` 인 것은 컴포넌트 안에 이미 `scene`(질문 첫 줄)이 있어서다
    - **검증** — `scene-live.run.js` 6개 화면: Q1 에만 그림 · Q2~Q9 없음 · `이전` 으로 Q1 에 돌아오면 다시 나옴 · 전 화면 스크롤 0 · 콘솔 경고·오류 0 · 실제 마우스 클릭이 카드 버튼에 닿음 · 윗변 이음매 1.0~1.5 · 그림 주소 `/_next/static/media/q1.….webp`(변환 없음) · `pnpm lint` 통과 · `pnpm build` 통과(사용자 실행 · 6개 경로 정적)
    - **Q2~Q9 는 지금 하늘만 보인다**(이 브랜치 전과 같다)
    - **타이핑을 안내하며 배운 것** — ① 이 파일에는 `<main>` 이 셋이다(임시 화면 둘 + 문항 화면). "맨 아래 `</main>`"이라고만 했더니 첫 `</main>` 위에 들어갔다 → **자리를 안내할 때는 줄 번호를 준다** ② 흐름 안에 그림만 띄운 중간 상태에서 스크롤이 생기자(390×664 84px) 사용자가 고장으로 읽고 그 줄을 주석 처리했다 → **중간 상태가 깨져 보이는 단계는 합친다**(바닥에 붙이기와 카드 뒤로 보내기를 한 번에 — 따로 하면 그림이 카드 아래쪽 104px 를 덮는다) ③ 저장하면 무엇이 보일지 미리 적고, 저장 뒤에는 Claude 가 재서 표로 돌려준다 ④ 앱 코드는 요청받은 것만 건드린다(임시 미리보기에 클래스를 더 붙이려던 것은 권한에서 막혔다)
    - **변환 스크립트는 아직 없다** — Q1 은 세션 임시 스크립트로 줄였다(1080×720 · WebP q80 · `node_modules/.pnpm/sharp@0.34.5`). **8장을 받을 때 `scripts/` 에 만든다**(`sharp` 를 devDependency 로 — `pnpm add -D sharp` 는 사용자)
    - 실측 스크립트(로컬 · `.playwright-mcp/` · git 무시): **`scene-live.run.js`**(코드로 들어간 그림을 localhost 에서 그대로 잰다 — 간격 · 알약 · 이음매 · 스크롤 · 콘솔 · 맨 위 `TRY_MASK` 는 흐리게를 코드에 넣기 전에 미리 잴 때만 쓴다) · `scene-final.run.js`(코드 없이 배포본에 얹어 잰다 — 2~9번 그림을 코드에 넣기 전에 확인할 때)
  - ⬜ **Q2~Q9 장면안 (2026-12-10 · 방향은 사용자 결정 · 사물 목록은 Claude 제안이고 확인 전)** — **선택지를 뜻하는 사물은 배경에 넣지 않는다. 그 문항의 상황에 맞는 사물만 그린다**(2026-12-10 사용자 결정 — 선택지는 이미 카드의 엠블럼과 카드 색으로 표현돼 있어 배경에도 있으면 중복이고 난잡하다). 처음 제안은 "왼쪽·오른쪽에 선택지 사물을 하나씩, 가운데에 장면 소품"이었고 기각됐다. 트로피·자물쇠처럼 **한쪽 답을 떠올리게 하는 사물도 피한다.** 나머지는 Q1 과 같다: 사물만(사람·글자·숫자·로고 ✗) · 풀밭 띠 위에 작게 · 위 60% 는 빈 하늘 · 가로 약 9~91% 에 고르게(선택지 사물이 빠지니 장면 소품을 양옆까지 펼친다 — 가운데로 모으면 양옆이 비어 보인다). Q1 그림(갈림길 표지판 · 두 경기장)은 "부임지를 고르는 상황" 그대로라 유지한다

    | 문항 | 상황 | 사물 (왼쪽 → 오른쪽) |
    |---|---|---|
    | Q2 | 취임 기자회견 | 삼각대 카메라 · 빈 배경판 앞 회견 탁자와 마이크 셋 · 접이식 의자 둘 · 조명 스탠드 |
    | Q3 | 이적 예산이 생겼다 | 동전 더미와 돈 자루 · 열린 금고 · 빈 계약서와 펜 · 서류 가방 |
    | Q4 | 훈련장 | 물병 바구니 · 줄지은 훈련 콘 · 미니 골대와 공 · 공 주머니 |
    | Q5 | 경기 직전 라커룸 | 축구화 한 켤레 · 사물함 줄 · 빈 유니폼이 걸린 벤치 · 빈 전술판 |
    | Q6 | 선제골 직후 | 벤치(더그아웃) · 그물에 공이 꽂힌 골대 · 바닥에 내려앉은 색종이 · 빈 전광판 |
    | Q7 | 선발 명단 짜기 | 빈 유니폼 걸이 · 책상 위 빈 칸 명단판과 연필 · 머그잔 · 자석 붙은 전술판 |
    | Q8 | 겨울 이적시장 | 눈 얹힌 표지판 · 목도리 두른 공 · 전화기와 빈 계약서 · 돈다발 든 서류 가방 · 작은 눈 더미 |
    | Q9 | 시즌 종료 · 신문 1면 | 삼각대 카메라 · 신문 가판대 · 빈 줄 신문 더미 · 마이크 · 바닥의 색종이 |

    - **한 장씩** 뽑아 `scene-final.run.js` 로 얹어 잰 뒤 다음 장으로 — 생성기는 폭·높이를 숫자대로 따르지 않는다. **Q2 부터는 `이전` 알약이 카드 왼쪽 아래에 온다** — 왼쪽 사물이 Q1 보다 높아지면 알약에 닿는다(Q1 그림 기준 390×664 에서 알약↔사물 56px)
    - ✅ **Q2 그림 받음 = `reference/scenes/q2.png`** (2026-12-10 · 1536×1024 · 왼쪽부터 삼각대 카메라 · 파란 배경판 앞 회견 탁자와 마이크 셋 · 접이식 의자 둘 · 조명 스탠드 · 사람·글자·로고 없음 · 선택지 사물 없음 · **코드에는 아직 없다** · 시험용 WebP 는 25.6KB)
      - **파일** — 사물이 위에서 62.7% 부터(사물 높이 = 폭의 24.9% · Q1 은 21.9%) · 가로 9.0~90.8%(Q1 8.9~90.6%) · 풀 띠 시작 91.2%(Q1 90.7% — 지평선 높이가 같다) · 좌우 끝 5% 는 비어 있다
      - **얹어 잰 값**(Q2 화면 · localhost · 카드↔사물 · 사물 높이 · 알약↔사물 · 이음매): 390×664 59 · 97 · 44 · 0.9 / 360×660 63 · 89 · 47 · 0.9 / 390×750 145 · 97 · 130 · 0.9 / 430×739 124 · 107 · 111 · 0.9 / 데스크톱 265 · 127 · 256 · 0.9 · 전 화면 스크롤 0 · 콘솔 오류 0. **375×548** 은 아래 40px 만 — 탁자보 아랫단과 의자·삼각대 다리만 보이고 알약 자리의 92.3% 가 사물 위(Q1 과 같은 한계 · 유지하기로 한 것)
      - **Q1 과 색이 조금 다르다** — 하늘 `#e4effc`(Q1 `#e6f0fd`) · 풀 `#bae860`(Q1 `#c1ef56` · 7~10단계). 하늘은 윗변을 흐려서 드러나지 않는다. 풀색은 문항이 넘어갈 때 달라 보일 수 있다 — 두 장이 코드에 들어간 뒤 전환을 보고, 거슬리면 변환할 때 맞춘다
      - **소품이 거의 다 파랑이다**(탁자보 · 배경판 테 · 마이크 둘 · 의자 — 왼쪽 카드와 같은 계열). Q3 부터 프롬프트에 "파랑·주황이 주색이 되지 않게"를 넣는다(Claude 제안)
    - **사물을 한 줄로 늘어놓지 않는다 — 한 장소로 읽히게 (2026-12-11 사용자 지적)** — 다시 뽑은 Q1 1판("비행기와 축구장이 있는 여행 풍경" · 비행기 · 가방 · 표지판 · 공 · 경기장 · 원본은 2026-12-11 삭제)이 "그냥 나열돼 있어 이상하다"는 평을 받았다. 원인은 Claude 의 프롬프트다: ① 다섯 사물이 같은 크기·같은 간격·같은 바닥선(비행기 = 가방 = 공 = 경기장) ② 겹침·앞뒤가 없다 ③ "언덕·길을 빼고 평평한 잔디 위에"·"왼쪽부터 a, b, c, d" 라고 적었다. `q1v3` 이 장면으로 읽힌 것은 가운데 소품 무리(크게 · 겹침) + 양옆 언덕 위 경기장(뒤 · 작게) + 길이 있어서였다. **규칙: 앞쪽에 주인공 한 무리(2~3개가 겹치고 가장 크다) + 뒤쪽에 받쳐 주는 것 1~2개(더 작게 · 언덕이나 주인공 뒤에 일부 가림) + 완만한 언덕**. 사물 수를 늘리는 것이 아니라 크기 차와 겹침을 준다. Q2(회견장)는 탁자가 주인공이고 나머지가 받치는 구성이라 그대로 둔다
      - 그 그림 실측: 하늘 `#d0eefd`(208 · 238 · 253 — `#dbf3ff` 를 달라고 했는데 R 이 11 낮게 나왔다. 앞서도 `#eaf3ff` → R 224~230.5 로 4~10 낮았다 → **프롬프트에는 목표보다 밝게 `#e4f6ff` 를 적는다**) · 사물 높이 = 폭의 25.1% · 가로 7.9~90.0% · 풀 띠가 85.4% 부터(Q1v3 은 90.7% — 평평한 풀밭이 더 두껍다)
    - ❌ **다시 뽑은 Q1 2판 = `reference/귀여운 축구 여행 안내판 풍경.png` — 채택 안 함 (2026-12-11 사용자: "좌우로 동일하게 언덕이 있고 왼쪽에 비행기 오른쪽에 경기장이 있어서 선택지 같아")** — 구성: 가운데 앞에 표지판 + 기대 세운 가방 + 공(크게 · 겹침) · 왼쪽 언덕에 작은 비행기 · 오른쪽 언덕에 작은 보라색 축구장과 길. 실측은 통과했지만(아래 두 줄) 가운데를 축으로 양쪽에 같은 언덕 + 사물 하나씩이라 "둘 중 하나 고르기"로 읽힌다 — 이 화면은 좌우 두 장 카드로 답을 고르는 화면이라, 좌우 대칭 그림은 선택지 그림처럼 보인다. **규칙 추가: 좌우 대칭 금지 — 가운데를 축으로 양쪽에 같은 것(언덕·사물)을 하나씩 두지 않는다. 한 방향으로 흐르게 한다(크고 가까운 쪽 → 작고 먼 쪽 · 언덕은 한쪽에 하나만)**. 이 그림은 화풍·사물·색의 기준으로 3판 프롬프트에 첨부해 썼고, **원본은 지웠다(2026-12-11 사용자: "사용하지 않는 원본들은 삭제해도 돼" — 나열판과 함께)**. 아래 두 줄의 실측은 기록으로 남긴다
      - **파일** — 하늘 `#dcf3fe`(220 · 243 · 254 — `#e4f6ff` 를 달라고 해서 목표 `#dbf3ff` 가 거의 그대로 나왔다) · 사물이 위에서 58.2% 부터(높이 = 폭의 27.9% · 표지판이 가장 높다 · q1v3 은 21.9%) · 언덕이 양끝까지 이어진다(2.8~96.5%)
      - **얹어 잰 값**(새 배경 B · Q1 화면 · 카드↔사물 · 사물 높이 · 이음매): 390×664 47 · 109 · 1.7 / 360×660 51 · 101 · 1.7 / 390×750 133 · 109 · 1.4 / 430×739 111 · 120 · 1.5 / 데스크톱 249 · 143 · 1.4 / SE 는 아래 40px(가방·공 아랫단과 잔디) · 이음매 2.2 · 전 화면 스크롤 0 · 콘솔 오류 0. 옛 그림(q1v3)은 새 배경에서 이음매 2.2~3.3 이었다. 카드와의 간격은 70 → 47px 로 줄었다(표지판 기둥 끝만 · 나머지는 더 낮다)
    - ✅ **다시 뽑은 Q1 3판 = `reference/scenes/q1.png` — 사용자 확정 (2026-12-11 · "검토하고 적용시켜줘" · 받을 때 이름은 "축구장으로 향하는 여행길" · `q1 (2).png`)** — 구성: 왼쪽 앞에 표지판 + 기대 세운 가방 + 공(크게 · 겹침), 그 바로 뒤에 작은 비행기(공에 일부 가림) → 크림색 길이 오른쪽으로 좁아지며 → 오른쪽 끝 낮은 언덕 위에 작은 보라색 축구장(조명탑 넷). 언덕은 오른쪽 하나뿐이고 가운데는 풀밭과 길만 — 좌우 대칭이 없다. `public/scenes/q1.webp` 를 이 그림(1080×720 · q80 · 20.4KB)으로 **바꿨다 — 커밋**(앱 코드 변경 없음 — 파일 이름과 크기가 같다). 원본은 `reference/scenes/q1.png` 로 옮겼고 `q1v3.png`(첫 Q1 그림의 원본)와 같은 그림의 사본은 지웠다. **Q3 부터는 이 그림을 첨부해 "같은 화풍으로"**
      - **파일** — 하늘 `#dcf4fe`(220 · 244 · 254 — 목표 `#dbf3ff` 와 거의 같다) · 사물이 위에서 52.1% 부터(높이 = 폭의 32.0% — 표지판이 요청한 "그림 높이의 30%" 보다 크게 나왔다 · 2판 27.9% · q1v3 21.9%) · 가로 7.7~94.9% · 풀 띠가 왼쪽 81.9% · 오른쪽 80.8% 부터 · 풀색 `#c4ed5a`
      - **화면 실측**(코드가 그린 그림 · 배경 B · 카드↔사물 · 사물 높이 · 이음매): 390×664 31 · 125 · 1.6 / 360×660 37 · 115 · 1.8 / 390×750 117 · 125 · 1.3 / 430×739 94 · 137 · 1.6 / 데스크톱 228 · 164 · 1.4 / SE 는 아래 40px(가방·공 아랫단 · 길 · 잔디) · 이음매 2.2 · 전 화면 스크롤 0/0 · 콘솔 오류 0. 카드와의 간격은 2판 47 → **31px**(390×664 · 표지판 기둥 끝) — 닿지는 않지만 지금까지 중 가장 좁다
      - **눈으로 볼 것(Claude 의견)** — ① 가방이 주황이다(오른쪽 카드 색 · "주황은 작은 포인트로만" 규칙에서 벗어남 · 2판도 같았다) ② 축구장이 390 폭에서 가로 약 49px(그림 폭의 12.5%)로 작다(조명탑·보라 테로 축구장인 것은 읽힌다) ③ 개발 서버에서는 왼쪽 아래 Next 표시(검은 동그라미 N)가 가방을 가린다 — 배포본에는 없다
    - **사물 색은 다양하게 (2026-12-10 사용자 결정)** — 파랑·주황(카드 색)이 주색이 되지 않게 한다. **Q2 는 색만 바꿔 다시 뽑는다**(`q2.png` 를 첨부하고 구도·사물은 그대로 · 탁자보 보라 · 배경판 테 회색 · 마이크 빨강·노랑·초록 · 의자 다홍 — Claude 제안 프롬프트를 채팅으로 줌). Q2 그림은 다시 뽑은 뒤 코드에 넣는다
    - 🟡 **진행 화면 배경을 더 밝은 톤으로 — B 맑은 하늘 `#b3e6ff → #e6f7ff` 로 결정 (2026-12-11 사용자 · 요청 이유: "지금은 칙칙하고 진지하다") · ✅ 코드 반영(2026-12-11 사용자 타이핑 — `QuizPlay.tsx` 의 `main` 에서 `from-[…] to-[…]` 두 값 · 커밋 `7aaa9cc` · 배포 전)** — 비교판 **`.playwright-mcp/bg-options.png`**(390×664 · 윗줄 Q1 · 아랫줄 Q2 · 스크립트 `bg-options.run.js` · 앱 코드 변경 없음): A 지금 `#cfe6ff → #eef6ff` · B 맑은 하늘 `#b3e6ff → #e6f7ff` · C 환한 하늘 `#dbf0ff → #f5fbff` · D 햇살 노랑 `#ffeeb3 → #fff9e6` · E 민트 `#c9f3e6 → #effcf7` · F 살구 `#ffdfd1 → #fff5ef`. **사용자 선택 = B**(Claude 추천 · 하늘+잔디 장면과 맞는다)
      - **그림의 하늘색은 그림 파일에 박혀 있다**(Q1 `#e6f0fd`) — 카드 아래는 페이지 배경이 아니라 그림의 하늘이 보인다. 지금 Q1 그림을 B 위에 놓고 재면 윗변 이음매가 1.0~1.5 → **2.2~3.3**(390×664 2.7 · 360×660 2.6 · SE 3.3 · 390×750 2.5 · 430×739 2.4 · 데스크톱 2.2)이고, 카드 아래가 페이지(청록 쪽)와 달리 보랏빛이 돈다. 앞서 "B 는 지금 그림 그대로도 된다"고 한 것은 맨 아래 색만 비교한 것이라 틀렸다
      - **새 그림은 하늘색을 B 에 맞춰 뽑는다 = `#dbf3ff`** — 그림의 하늘이 보이는 높이에서 페이지 색이 R 214~224 · G 242~245 · B 255(6개 화면 계산값)이고 그 가운데다. 생성기가 색을 그대로 내지는 않으니 받을 때마다 잰다
      - **하늘 투명 처리는 지금 쓰지 않는다**(더 단순한 쪽 먼저) — 뽑은 그림의 하늘색이 많이 어긋나면 그때 쓴다. C·D·E·F 로 갔다면 필요했다
      - **하늘 투명 처리는 시험해 봤고 된다** — 맨 윗줄에서 번져 가며 하늘색과 가까운 픽셀(차 < 16)을 투명하게 + 사물에 갇힌 조각(삼각대·의자 다리 사이 · 차 ≤ 13) + 경계 2px 은 가장 진한 이웃 색으로 바꾸고 알파를 색 차 비율로. 결과 1080×720 WebP: Q1 36.5KB · Q2 43.8KB(지금 20.0 · 25.6KB). 흰 배경판·흰 탁자보(하늘과 17~18단계 차)는 남는다. 진한 배경에 올리면 흰 면 가장자리에 점이 몇 개 보인다 — 실제 변환 스크립트에서는 작은 조각을 걸러야 한다. 투명하게 빼면 그림마다 하늘색이 다른 문제와 윗변 이음매가 함께 없어진다(`mask-t-from-75%` 는 남겨도 해가 없다). 시험 스크립트(`key.cjs`)는 세션 임시 폴더라 남지 않는다 — 채택하면 `scripts/` 의 변환 스크립트에 넣는다
      - ⚠️ playwright 로 얹을 때 **React 가 그린 노드를 지우면 안 된다** — Q1 의 `<img>` 나 `nextjs-portal` 을 `remove()` 하면 문항을 넘길 때 React 가 깨져 `main` 이 사라진다. `display:none` 으로 숨긴다
    - 실측 스크립트 `scene-final.run.js` 를 지금 구현과 같은 배치로 고쳤다(카드 뒤 · 윗변 흐리게 · 이음매 6줄 평균 · 맨 위 `FILE` · `QN` 만 바꿔 돌린다 · 시험용 WebP 는 세션 임시 폴더에 둔다)
    - 9장이 되면 코드는 `index === 0` 조건 대신 문항별 그림 고르기로 바뀐다(가장 단순한 안 = 그림 9개를 배열에 순서대로 적고 `index` 로 꺼내기). 변환 스크립트와 다음 문항 그림 미리 받기도 그때
  - ✅ **공유 미리보기 이미지를 인트로 그림에 맞춰 바꿨다 — 그림 · 제목 · 설명 (PR #15 에 함께)**(2026-12-10 사용자 · 인트로 그림 `public/intro.webp` 는 좋다 — 그대로 둔다). 지금 것은 `app/football/quiz/opengraph-image.jpg`(1200×634 · 옅은 수채화풍 사람 감독 · "해외축구 팀 성향 테스트 / 감독이 되어 찾는, 나와 닮은 팀")로, 인트로(곰 캐릭터 · 파란 경기장 · "해외축구 입문테스트 / 내 운명의 팀은 어디일까?")와 화풍도 글도 다르다
    - **새 그림을 받았다 = `reference/shareimg.png`**(1536×1024 · 3:2 · 왼쪽에 "해외축구" 알약 + "입문테스트" + "내 운명의 팀은 어디일까?" 띠, 오른쪽에 곰 캐릭터 · 글자 세 줄 모두 정확). 위에서 139px 부터 806px 을 잘라 1200×630 으로 줄이면 글·캐릭터가 다 들어가고, 가로 300px 로 줄여도 세 줄이 읽힌다(미리보기 `.playwright-mcp/share-preview-1200x630.png`). 인트로와 다른 점: 곰이 옆을 보고 입을 다물었고 몸 색이 더 갈색이다 · 외곽선이 굵은 진갈색(장면 그림 쪽 화풍). ✅ **교체했다(2026-12-10 사용자 요청 · 커밋 전)** — `app/football/quiz/opengraph-image.jpg` 를 1200×630 JPG(q86 · 106KB)로 덮어썼다(코드 변경 없음 · localhost 가 `og:image:width` 1200 · `height` 630 으로 내보냄 확인). 배포 뒤 카카오 스크랩 캐시를 지워야 카톡에 새 그림이 보인다(§8)
    - **다른 서비스 실측(2026-12-10 · 푸망 3개 · 방구석연구소 2개 · 16Personalities · 비교판 `.playwright-mcp/ref-share-cards.png`)** — ① 다섯 개 모두 **공유 이미지 = 인트로와 같은 디자인을 가로로 다시 짠 것**(같은 제목 글씨 · 같은 배경 · 같은 그림) — 인트로와 닮은 것이 표준이다 ② 이미지 속 글은 **제목(크게) + 한 줄 질문**뿐 — 로고·문항 수·버튼 그림 없음 ③ **이미지 속 제목 = `og:title`, 이미지 속 한 줄 = `og:description`** 으로 글이 같다(예: "나를 닮은 하늘 테스트" / "나를 닮은 하늘 색깔은?") ④ 설명은 20자 안쪽의 질문형 ⑤ 크기는 2:1(600×300 · 1200×600) 또는 1.9:1(1200×630 · 1000×526), 하나는 1:1 ⑥ 카카오 공유: 푸망 = `sendDefault` 피드(제목 · 설명 · 공유 이미지 · 버튼 "나도 해보기") · 방구석연구소 = `sendCustom`(자체 템플릿) — 우리 `sendScrap` 은 버튼 글을 못 정한다(S9 에서 다시 볼 것) ⑦ 16Personalities 는 유형 페이지마다 공유 이미지가 따로 있다(결과 공유 = 결과별 이미지 · 우리 S9·S10 계획과 같다)
    - ✅ **카드 제목·설명을 이미지 글에 맞췄다(2026-12-10 · 커밋 전)** — 사용자가 "기계적인 텍스트 교체"라며 Claude 에게 맡겼다. 옛 글 "해외축구 팀 성향 테스트 / 감독이 되어 찾는 나와 닮은 팀. 9문항 · 약 1분" → **제목 "해외축구 입문테스트" · 설명 "내 운명의 팀은 어디일까? 9문항 · 약 1분"**. 바꾼 곳 8군데: `app/football/quiz/page.tsx`(`title` · `description` · `openGraph` 둘 · 숨은 `h1`) · `opengraph-image.alt.txt` · `play/page.tsx`(`title`) · `components/ShareButtons.tsx`(X 공유 글 "해외축구 입문테스트 - 내 운명의 팀은 어디일까?"). localhost 가 내보내는 `title` · `og:title` · `og:description` · `og:image:alt` · `twitter:*` 확인
  - **생성 프롬프트 (2026-12-11 판 — 배경 B · 사물 색 다양하게 · 상황 사물만)**. 60% 크기 · 중간 폭 구도. 폭을 숫자로 적어도 생성기는 정확히 따르지 않는다 — "가운데로 모아"는 19~81%, "8~92%"는 2.6~97.4% 로 나왔다. 하늘색도 그대로 안 나온다(`#eaf3ff` 를 달라고 해서 R 224~230.5 가 나왔다). 받을 때마다 잰다. **Q1·Q2 는 다시 뽑는다**(사용자 2026-12-11: "Q1이나 Q2도 다시 뽑아도 돼") — 받은 그림을 첨부해 고치는 문장으로. Q3 부터는 `[STYLE]`·`[LAYOUT]`·`[DO NOT INCLUDE]` 에 `[SCENE]` 만 바꿔 넣고, 확정된 그림 한 장을 첨부해 "같은 화풍으로"

    ```
    [STYLE — same for all 9 images]
    Cute flat cartoon illustration in a kawaii sticker style. Thick, rounded dark-brown outlines, bright saturated flat colors, very simple soft shading, rounded chunky shapes. Only a few simple objects with little fine detail, so it still reads clearly when shown small on a phone. Give the objects varied, cheerful colors (red, yellow, green, purple, pink, brown, white, gray). Blue and orange may appear only as small accents, never as the main color.

    [LAYOUT — same for all 9 images]
    Wide landscape image, 3:2 aspect ratio. The background is one flat light sky blue (#e4f6ff) with no gradient, no clouds, no sun and no texture. The top 60% of the image is completely empty — only that flat background color. Everything is small and sits low on bright lime-green grass (#c1ef56) that runs along the whole bottom edge. The ground is not a perfectly flat strip: there is one low, gentle hill, on one side only. The picture must read as one small place, not as a row of separate icons: one main group in the foreground, placed off-center (two or three objects that overlap each other and are the biggest things in the picture), and one or two supporting things behind it, drawn clearly smaller and partly hidden behind the main group or the hill. Never line objects up at equal size and equal spacing. Never make the picture symmetric: no matching hills or matching objects on the left and right of the center — that would look like two options to choose between. The scene flows in one direction, from a big, close side to a small, far side. The whole scene spans about three quarters of the image width (from about 11% to 89%). The outer eighth of the image on the far left and on the far right shows only the plain sky and the flat grass strip. The tallest object is no taller than one third of the image height.

    [DO NOT INCLUDE]
    No people, no characters, no animals. No text, letters, numbers or symbols anywhere — any boards, signs or papers are blank. No logos, crests, flags or badges. Nothing that resembles a real club or a real stadium.
    ```

    ```
    [Q1 다시 뽑기 3판 — 2판 그림을 첨부해 썼다(화풍·사물·색의 기준으로만 · 그 원본은 삭제 — 또 뽑게 되면 3판 그림을 첨부) · 좌우 대칭을 없애고 "왼쪽에서 오른쪽으로 가는 길"로]
    Use the attached image only as the reference for art style, outline thickness, object designs and colors (signpost, suitcase, football, airplane, purple football stadium, grass tufts). Redraw the scene with a new composition.

    [CANVAS]
    Wide landscape image, 3:2 aspect ratio. Sky: one flat light sky blue (#e4f6ff) with no gradient, no clouds, no sun and no texture. The top 60% of the image is completely empty sky; everything is drawn in the bottom 40%. Ground: bright lime-green grass (#c1ef56) along the whole bottom edge.

    [COMPOSITION — one journey from left to right, NOT two sides facing each other]
    1. Main group — in the left third, in the foreground, the biggest things in the picture: the signpost with the suitcase leaning against its post and the football at its foot, overlapping each other. The signpost is the tallest thing in the picture and is no taller than 30% of the image height.
    2. Airplane — small, parked on the grass directly behind the main group and partly hidden by the suitcase, as if it has just landed. It belongs to the main group; it is not a separate item on its own hill.
    3. Path — one cream-colored path starts at the signpost and winds to the right, getting narrower as it goes.
    4. Stadium — in the right third, far away at the end of the path: the purple football stadium, drawn small (about one sixth of the image width) on one low, gentle hill. This is the only hill in the picture.
    5. The middle of the picture is open grass with only the path and a few grass tufts.
    The left side is big and close; the right side is small and far. Do not make the picture symmetric: no matching hills on the left and right, nothing mirrored around the center, and the signpost is not in the center. The whole scene spans from about 8% to 92% of the image width.

    [DO NOT INCLUDE]
    No people, no characters, no animals. No text, letters, numbers or symbols — the signboards are blank. No logos, crests, flags or badges. Nothing that resembles a real club or a real stadium.
    ```

    ```
    [Q2 다시 뽑기 — reference/scenes/q2.png 첨부 · 구도는 그대로, 하늘색과 사물 색만]
    Use the attached image as the base. Keep the composition, every object, their sizes and positions, the outline style and the grass strip exactly as they are. Make these changes:
    1. Sky — change the background to one flat light sky blue (#e4f6ff). No gradient, no clouds, no texture.
    2. Colors — give the objects varied colors instead of mostly blue:
       - tablecloth: soft purple, with the white runner kept white;
       - backdrop board: keep the white panel, change its frame to medium gray;
       - the three microphone heads: one red, one yellow, one green;
       - the two folding chairs: coral-red seats and backs, with the gray frames kept;
       - camera, tripods and studio light: keep as they are.
    No blue or orange as a main color. No people, no text, letters, numbers, symbols or logos.
    ```

  - 화풍 기준은 인트로 그림(굵은 진갈색 외곽선 · 납작한 밝은 색 · 둥근 스티커풍). 인트로의 곰 캐릭터는 넣지 않는다(§8.3 조건 — 사물만)
  - 넣는 방법은 **§8.3 에 구현대로 적었다**(2026-12-10 — 배치 · 흐리게 · 그림 조건 "위 60% 는 빈 하늘" · 넣는 법 · 화면별 실측 표 · SE 유지 결정 · 기각한 흐름 배치). Next 16 에서는 `priority` 가 `preload` 로 바뀌었고, 첫 화면 그림에는 `loading="eager"` 를 쓴다(문서 `node_modules/next/dist/docs/01-app/03-api-reference/02-components/image.md`). 앱 코드는 사용자가 타이핑한다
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
