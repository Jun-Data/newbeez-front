---
description: 로드맵 다음 슬라이스를 브랜치에서 계획→빌드→검증→커밋→PR
argument-hint: [작업 설명 (생략 시 HANDOFF의 다음 슬라이스)]
---
작업 대상: $ARGUMENTS
(비어 있으면 HANDOFF.md "슬라이스 로드맵"의 **다음 미완 슬라이스**를 선택)

## 루프
1. **계획(explain-first)** — 슬라이스 + 제안 브랜치명(`feat/<slug>`, Claude가 자동 생성) + 파일별 무엇을·왜 → 코드 전 **사용자 승인 대기**
2. **브랜치 & 빌드** — 승인 후 브랜치 생성 (Next 관련이면 `node_modules/next/dist/docs/` 먼저)
   - 🚫 **앱 코드는 Claude가 쓰지 않는다.** 슬라이스를 **작은 단계로 쪼개** `코드 덩어리 제시 → 한 줄씩 개념·문법 설명 → 사용자가 타이핑 → 확인` 을 반복
   - Claude가 직접 수정해도 되는 것: `scripts/`·설정·문서뿐
3. **검증** — 콘솔 / `pnpm build`·`pnpm lint` 를 **Claude 가 실행**하고 결과 공유 (2026-12-11 사용자 지정)
4. **커밋** — CLAUDE.md 커밋 컨벤션 (Claude가 실행, 사용자는 리뷰)
5. **PR** — 검증 통과 시 작업 브랜치를 push 하고 PR 제목·본문을 준비한다. **`main` 에 직접 병합·push 하지 않는다** — 머지는 사용자가 GitHub 에서 확인한 뒤. 머지되면 로컬 `main` 을 pull 하고 브랜치를 지운다
6. **마무리** — `/handoff`로 HANDOFF 갱신

- **브랜치명은 사용자에게 묻지 않고** 작업 내용에서 Claude가 짓는다.
- git 과 검증용 `pnpm lint`·`pnpm build` 는 Claude가 실행. 그 밖의 `pnpm`(개발 서버 · 패키지 설치)은 사용자가 직접 실행하도록 안내.
- **앱 코드 타이핑도 사용자 몫** (CLAUDE.md §역할). 이걸 어기면 슬라이스의 목적인 학습이 사라진다.
