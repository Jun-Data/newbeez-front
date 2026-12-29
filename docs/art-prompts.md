# 그림 만들기 — 프롬프트 틀과 배운 것

> 이미지 생성 도구로 그림을 만들 때 **다시 쓰는 것만** 모았다 — 일하는 순서 · 생성 도구의 버릇 · 장면을 짜는 법 · 받은 그림을 판정하는 법 · 프롬프트 틀.
> - 그림이 지켜야 할 조건 · 넣는 법 · 9장의 실측 → [ARCHITECTURE.md](ARCHITECTURE.md) §8.3
> - 팀 그림(결과 화면 · 팀마다 한 장)의 프롬프트와 규칙 → [s8-design-notes.md](s8-design-notes.md) 12.4 — 노트를 지울 때(S8 이 끝날 때) 이 파일로 옮긴다
> - 판마다의 과정 · 실측 · 쓰지 않은 프롬프트 → `git show 5db862f:HANDOFF.md` 의 "진행 화면" 절(55~723행)
>
> 출처는 진행 화면의 장면 그림 9장을 만든 기록이다(2026-12-10 ~ 12-14 · PR #15 · #17). 2026-12-28 에 HANDOFF 를 줄이면서 이 파일로 옮겼고, 2026-12-29 에 원문과 한 줄씩 대조해 고쳤다(원문보다 세게 적은 것 넷 · 근거를 찾지 못한 것 둘 · 빠진 값 하나 — 영어 프롬프트 블록 셋은 원문과 글자까지 같다).

---

## 1. 일하는 순서와 역할

- **그림은 사용자가 생성 도구에서 만든다.** Claude 는 프롬프트를 쓰고, 받은 그림을 잰다.
- **한 장씩 한다**(2026-12-11 사용자: "프롬프트는 하나씩 하자") — 여러 장의 프롬프트를 한꺼번에 주지 않는다. 한 장을 받아 재고 확정한 뒤에 다음 장의 프롬프트를 쓴다.
- **그림의 내용(색 · 사물)은 Claude 가 코드로 고치지 않는다 — 생성 도구에 줄 고치기 프롬프트를 낸다**(2026-12-12 사용자: "너가 수정하지 말고 프롬프트를 줘").
  - 생성 도구가 같은 요청(사람 빼기 · 선 지우기 · 색 바꾸기)을 **두 번** 안 따르면 그때 사용자에게 고르게 한다 — 그대로 두기 / Claude 가 `sharp` 로 그 부분만 손본 판(받은 그대로와 나란히 보여 준다). Q3 은 받은 그대로이고, Q5 는 손본 판이 실려 있다(ARCHITECTURE §8.3).
  - 손볼 때: 평평한 색으로 덮으면 윤곽이 비치니 줄마다 양옆 색을 이어 채우고, 색은 색상 값만 돌린다. 색이 섞인 가장자리(흰 선 같은 것)는 코드로 옮기면 들쭉날쭉해진다(Q6 에서 실제로 그랬다).
  - 배경을 잘라내는 일(`scripts/team-art-cutout.mjs` · 2026-12-18 · 노트 12.4)은 이 규칙이 막는 일이 아니다 — 배경만 지우고 글자와 캐릭터의 픽셀은 고치지 않는다.
- **판정은 측정과 정해 둔 규칙으로 한다.** 받은 그림이 프롬프트와 다르면 생성 도구 탓으로 단정하기 전에 사용자가 바꿔 요청했는지부터 묻는다. Claude 가 앞 판에서 끌어낸 추론("사무실 = 축구 아님")을 규칙처럼 쓰지 않는다(2026-12-11 · Q7 에서 사용자가 바로잡음). 금지 목록도 같다 — 사용자 규칙과 선택지 아이콘만 넣고 Claude 의 추론으로 늘리지 않는다(Q9 에서 트로피를 금지 목록에 넣었던 것은 Claude 의 추론이었고 틀렸다 — 두 선택지 모두 우승 이야기다).
- **원본 PNG 는 `public/` 에 두지 않는다** — 배포에 실린다. 레포에는 줄인 파일만 둔다(ARCHITECTURE §8.3 "파일").

## 2. 생성 도구의 버릇

| 버릇 | 실제로 본 것 | 그래서 |
|---|---|---|
| 처음 그릴 때 높이를 요청의 약 1.5~1.6배로 그린다 | "12%" → 20% · "30%" → 47% · 윗변 "56%" 요청 → 38.7% | 원하는 값보다 낮게 적는다(33% 를 원하면 "22%") |
| 숫자를 정확히 따르지 않는다 | 폭 "8~92%" → 7.7~95% · 하늘 `#e4f6ff` → `#dcf4fe` | 받을 때마다 잰다. 하늘색은 목표(`#dbf3ff`)보다 밝게 적는다 |
| 고칠 때 "전체를 몇 배로"는 잘 지킨다 | "80% 로" → 346 → 278px · "1.4배로" → 278 → 370px | 크기는 배율로 요청한다 |
| 색 · 개수 · 빼기는 자주 안 지킨다 | 유니폼 색을 안 바꿨다(Q5) · 의자 둘을 달라고 했는데 셋이 왔다(Q2) · 흰 선을 두 번 안 지웠다(Q6). 일부만 줄이기는 들쭉날쭉했다 — "작전판 · 달력만 85%"는 548 → 535px 로 조금만 줄었고(Q7), Q3 의 계획판 · Q8 의 상자 · Q9 의 만년필은 요청대로 줄었다 | 한 번에 한 가지만 요청하고, 받은 뒤 재고 센다 |
| 한 가지만 고쳐 달라고 해도 다른 것이 함께 바뀐다 | 잔디만 요청했는데 사물이 작아졌다(Q7 · 2026-12-14) | 고친 그림도 화면 6종에서 다시 잰다 |
| "부드럽게" 같은 말은 색을 연하고 파랗게 만든다 | Q6 12판 | 부드러움은 둥근 모양으로 요청한다 |
| 글로만 색을 바꾸라고 하면 자주 무시한다 | Q6 의 좌석 색 · Q5 의 유니폼 색 | 새 대화에 기준 그림과 고칠 그림을 함께 붙인다(5.2 — Q8 · Q9 의 잔디는 이렇게 해서 한 번에 반영됐다) |
| 외곽선(화풍)이 어긋난다 | Q6 12판 | 코드로는 못 맞춘다. 새 대화에 기준 그림과 그 그림을 함께 붙여 다시 그리게 한다(5.3 — Q6 12 → 13판에서 통했다) |

## 3. 장면을 짜는 법 — 프롬프트를 쓰기 전에

**무엇을 그릴지**

- 문항의 낱말을 그대로 그리지 않고 **그 상황에서 하는 일**을 그린다(Q3: "예산" → 금고가 아니라 이적 계획을 세우는 자리 — 2026-12-11 사용자: "너무 금고랑 돈만 보여서 별로").
- 주제를 가장 뻔한 사물로 표시하지 않는다(사용자: "축구라고 축구공을 넣는 것은 너무 일차원적"). 다만 단서를 피하려고 빼기만 하면 주제가 사라지니, 중심 사물 자체를 주제의 모양으로 그린다(Q7: 잔디가 그려진 작전판).
- 모양만으로 무엇인지 알 수 없는 사물은 쓰지 않거나, 알아보게 하는 특징(줄무늬 · 술 · 걸쳐 놓기)을 적는다 — 개어 쌓은 수건은 베개로, 완장은 통으로 보였고, 줄무늬 수건을 의자에 걸쳐 놓자 수건으로 읽혔다(Q5). 같은 사물 여럿은 서로 다른 색 · 바탕과 다른 색으로 한다.
- 문항끼리 같은 사물 · 같은 짜임을 되풀이하지 않는다(ARCHITECTURE §8.3 "그림 규칙").

**어떻게 놓을지**

- 사물은 종류가 많아도 **세 무리까지**로 묶고, 무리 사이는 빈 풀밭으로 띄우며, 무리 안에서는 앞뒤로 겹친다(Q4 를 6판까지 고치며 정함 · 2026-12-11).
- 다만 정면 그림에서 **큰 사물 둘을 앞뒤로 겹쳐 두지 않는다** — 가로로 떼어 놓고, 앞뒤가 꼭 필요하면 "맨 앞 → 맨 뒤" 순서로 겹을 적는다(Q6 은 1~7판 내내 여기서 걸렸다).
- 큰 사물 하나에 여러 색을 섞지 않는다(한두 색) — 여러 색은 작은 사물에만 쓴다. 대칭은 사물 모양이 아니라 자리(왼쪽 · 오른쪽)로 피한다.
- 두 선택이 한 그림에 함께 나오면 양쪽을 같은 크기 · 같은 꾸밈으로 그린다(Q8 의 시소 — 수평은 무게만 맞출 뿐 매력은 못 맞춘다. 한쪽만 화려하면 그림이 그쪽 답으로 기운다).
- 풀밭에 눕혀 둔 작은 물건(호루라기 · 스톱워치 · 사다리)은 널부러져 보인다. 왼쪽을 채우려고 뜻 없는 소품을 넣지 않는다 — 그 장면에 원래 있는 낮은 것을 둔다(Q2 의 기자석 의자).

**프롬프트에 적을 말**

- "왼쪽부터 a, b, c"나 "평평한 잔디 위에"라고 적으면 한 줄로 늘어선 그림이 나온다. 첫 줄에 "이 그림에는 ○○ 세 가지만 있다"를 적고, 끝에 넣지 않을 것을 이름으로 적는다.
- "눈높이 정면 · 원근 없음 · 멀고 작은 것 없음"을 적는다 — 지평선 높이만 적으면 위에서 내려다본 그림이 나온다(Q6 · 2026-12-11).
- 잔디는 무늬 없이, 지평선 높이는 숫자로 적는다.

## 4. 받은 그림을 판정하는 법

- **화면에 얹어 잰다** — 화면 6종(390×664 · 360×660 · 375×548 · 390×750 · 430×739 · 1280×900)에서 카드↔사물 · 사물 높이 · `이전` 알약↔사물 · 윗변 이음매 · 스크롤 · 콘솔. 재는 항목과 9장의 값은 ARCHITECTURE §8.3. 재는 스크립트는 HANDOFF "개발 중 함정".
- **"크다"와 "높이 떠 있다"를 가른다** — 그림이 카드에 붙으면 원본 1536×1024 에서 큰 무리의 높이가 350~435px, 사물 바닥이 위에서 91~95% 인지 본다(2026-12-11 에 Q2 ~ Q5 를 잰 범위다 · 확정된 Q4 는 357px · 89% · 그 뒤 사용자가 더 큰 판을 골라 확정한 Q7 은 541px 로 이 범위를 넘는다). 윗변만 보면 떠 있는 그림을 큰 그림으로 잘못 읽는다 — Q4 3판에서 그렇게 줄이라고 해서 한 판을 버렸다.
- **수치가 통과해도 휴대폰 크기로 잘라 본다** — 사물 하나하나가 무엇으로 보이는지 확인한다(Q5 1판은 수치는 통과했는데 수건이 베개로 보였다).
- **톤을 재는 정의** — 그림 아래 60% 에서 하늘 · 잔디를 뺀 사물 픽셀로 잰다. 외곽선은 가장 어두운 5% 의 평균, 파랑은 색상 200~250° · 채도 0.35 이상인 픽셀의 비율(9장 실측 — Q8 을 뺀 여덟 장 0.0~1.2% · Q8 은 사용자가 고른 파란 전화기라 6.6%), 풀포기 색은 그림 아래 12% 에서 잰다. 견줄 범위는 ARCHITECTURE §8.3 "톤 범위". 잰 스크립트는 남아 있지 않다 — 같은 정의로 다시 짠다.
- **이음매 값이 평소(1~3)보다 크게 나오면**(실제로 본 값: Q9 7.6~8.6 · Q6 13~15 · 26~33) 하늘색보다 먼저 키 큰 사물이 재는 띠(그림 위 35%)에 들어왔는지 본다 — 사물 없는 열만 재면 정상이었다(Q9 의 만년필 · Q6 의 조명탑과 전광판).

## 5. 프롬프트 틀

쓰는 법: **한 장 = 아래 5.1 의 틀에서 `[SCENE]` 과 금지 목록을 그 장면에 맞게 새로 쓰고, `[CANVAS]` 의 빈 하늘 문장과 `no hands` 를 기본값으로 되돌린 것**(블록 아래 주석). 생성 도구의 새 대화에 기준 그림 `public/scenes/q1.webp` 를 붙이고 넣는다(화풍 · 하늘색 · 풀색의 기준 — 원본 PNG 는 레포에 없다).

### 5.1 장면 그림 한 장 — 전문

실제로 쓴 마지막 판이다(Q9 3판 · 2026-12-14 — 지금 Q9 그림의 바탕. 그 뒤 고치기와 잔디 맞추기를 거쳤다).

```
Use the attached image as the style reference: the same art style, outline thickness, flat sky color, lime-green grass with small grass tufts, and level of detail. Draw a new scene with different objects.

[STYLE]
Cute flat cartoon illustration in a kawaii sticker style. Thick, rounded dark-brown outlines, bright saturated flat colors, very simple soft shading, rounded chunky shapes. Simple objects with little fine detail, so it still reads clearly when shown small on a phone. Give the objects varied, cheerful colors. Blue and orange may appear only as small accents, never as the main color of a big object.

[CANVAS]
Wide landscape image, 3:2 aspect ratio. Sky: one flat light sky blue (#e4f6ff) with no gradient, no clouds, no sun and no texture. The top half of the image is completely empty sky; everything is drawn in the bottom half. Ground: bright lime-green grass (#c1ef56) along the whole bottom edge.

[SCENE — the football season has just ended: tomorrow's newspaper front page is ready, and a fountain pen is about to write its headline]
This is one place: the grass beside a football pitch, right after the last match of the season. Flat, front-on view at eye level with no deep perspective: nothing is far away and tiny, every object is close, big and chunky. The grass is plain lime green with small three-blade grass tufts, exactly like the reference image — no stripes, no patterns, and no white lines or pitch markings. The top edge of the grass is a gentle, softly rolling line at about 82% of the image height, like the reference. Each object casts a soft, slightly darker green shadow on the grass.
The star of the picture is one giant newspaper front page with a big, empty headline box. There are two groups with open grass between them.
1. Newspaper — the biggest group, right of center, from about 36% to 92% of the image width. From left to right:
- A round glass ink bottle with dark purple ink, standing on the grass at the foot of the newspaper. Its top is at about 80% of the image height.
- The giant newspaper front page, from about 44% to 82% of the image width, standing upright and facing us in a low wooden holder on the grass. The paper is cream-white. Its top edge is at about 58% of the image height, and the holder's feet are at about 92%. Across the very top of the page is a plain lavender bar (the name plate, with no letters). Right below it is the headline box, the most eye-catching thing in the picture: it is as wide as the page and takes up about a third of the page's height, bright white inside, with a thick dashed cherry-red outline, and completely empty, waiting for the headline. Below the headline box: one photo frame showing a tiny, simple top-view football pitch (a green rectangle with a white center line and center circle), and next to it a few rows of plain gray bars instead of text.
- A big fountain pen writing on the newspaper: a deep purple barrel, a gold clip and a shiny gold nib. Its nib touches the left end of the empty headline box, as if it is about to write the first letter, with one small dot of purple ink under the nib. The pen leans to the upper left, so it does not cover the headline box. It stands by itself: no hand. The top end of the pen is at about 52% of the image height, and nothing in the picture is higher than that. Draw the pen large and chunky, so it is easy to recognize.
- To the right of the newspaper, on the grass: a chunky stack of folded newspapers tied with red string, with a lavender-and-white striped supporter scarf draped over it. Plain stripes only. The top of the stack is at about 78% of the image height.
2. Left quarter — a small yellow party popper lying on the grass with a little pile of colorful confetti in front of it. Nothing there is higher than 86% of the image height.
A few more pieces of confetti (pink, yellow, lavender, red) lie flat on the grass here and there. No confetti in the air: the sky stays completely empty.
The picture grows from small and low on the left to big on the right. Do not make it symmetric: nothing mirrored around the center, and the biggest group is not in the center. Big objects use one or two calm colors. The whole scene spans from about 8% to 92% of the image width, and nothing is cut off by the image edges.
No other objects: no computers, laptops, screens, keyboards, typewriters, desks, tables, chairs, easels, mugs, calendars, boards, trash bins, telephones, cameras, microphones, trophies, cups, medals, crowns, thrones, podiums, stars, sparkles, storybooks, magic wands, castles, balloons, banners, flags, footballs, goals, benches, money or trees.

[DO NOT INCLUDE]
No people, no hands, no characters, no animals, no faces on objects. No text, letters, numbers or symbols anywhere: the newspapers show only the empty headline box, plain bars and the tiny pitch picture. No logos, crests, flags or badges. Nothing that resembles a real club or a real stadium.
```

- `[STYLE]` 은 그대로 쓴다.
- `[CANVAS]` 의 "The top half … the bottom half" 는 **Q9 만의 값이다.** Q2 ~ Q8 에 쓴 기본 문장은 `The top 60% of the image is completely empty sky; everything is drawn in the bottom 40%.` 이다 — "위 절반"을 그대로 베끼면 사물이 커져 카드에 닿는다(Q9 는 390×664 에서 카드와 13px).
- `[SCENE]` 은 장면마다 새로 쓴다. 이 글에 든 쓰는 법: 한 장소라고 먼저 말한다 · 무리마다 가로 자리와 높이를 % 로 적는다 · 왼쪽은 낮게 · 대칭 금지 · 넣지 않을 사물을 이름으로 적는다. 이 글의 `No other objects` 목록은 Q9 3판의 것이다 — 그 안의 `trophies` 는 틀린 추론이었고(1절), 그 뒤 고치기에서 신문 속 사진을 트로피로 바꾸고 목도리 · 폭죽을 빼고 마이크를 더했다. 목록을 본보기로 베끼지 않는다.
- `[DO NOT INCLUDE]` 의 둘째 문장(신문 이야기)과 첫 문장의 `no hands` 는 Q9 의 것이다(만년필이 손 없이 혼자 서 있는 그림이라). Q2 ~ Q8 에 쓴 기본 문장은 `No people, no characters, no animals, no faces on objects. No text, letters, numbers or symbols anywhere — boards, signs, papers and screens are blank.` 이고, 문항마다 `boards, signs, papers and screens are blank` 자리를 그 장면의 말로 바꿔 썼다(예: Q5 — `shirts have plain backs and the board shows only circles and arrows`).

### 5.2 고치기 — 바닥(잔디)만 기준 그림처럼

새 대화에 그림 둘을 붙인다: ① 기준 그림(`public/scenes/q1.webp`) ② 고칠 그림. 2026-12-14 에 Q8 · Q9 두 장에 한 번에 반영됐다(글로만 색을 바꾸라고 했을 때는 자주 무시됐다).

```
I attached two images. The first image is only a reference for the ground. Edit the second image.
Keep every object in the second image exactly the same: the same objects, positions, sizes, colors and style, including the small things lying on the grass. Change only the ground:
1. Grass color: the grass is now a little too pale and yellowish. Make it the same bright lime green as the grass in the first image (about #caec67).
2. Grass tufts: the small grass tufts are now olive green. Recolor them to the same fresh green as the tufts in the first image (about #3c8420).
3. Grass top edge: it is now almost flat. Redraw it as a gentle, softly rolling hill line like the ground in the first image: a little higher on one side and a little lower on the other. The grass still passes behind all the objects.
Do not add, remove or move anything else. Do not change the sky. No people, no text.
```

- 1 ~ 3번의 "지금 상태"(너무 옅고 누렇다 · 풀포기가 올리브색이다 · 윗선이 거의 평평하다)는 Q8 · Q9 의 것이다 — 고칠 그림에 맞게 바꿔 적는다.

### 5.3 고치기 — 화풍만 기준 그림처럼

새 대화에 그림 둘을 붙인다: ① 기준 그림(`public/scenes/q1.webp`) ② 화풍이 어긋난 그림. Q6 12 → 13판에서 통했다(배치 · 크기는 그대로이고 진한 갈색 외곽선이 돌아왔다 — 좌석 · 하늘 · 잔디의 색은 다 따르지 않았다).

```
Redraw the second image in exactly the same art style as the first image. Keep the second image's layout, objects, sizes and positions exactly as they are; change only the style and colors.
Style to copy from the first image: thick dark brown outlines around every object, warm and cheerful saturated colors, the same very pale sky blue, and the same bright lime-green grass with small grass tufts. Soft and cute comes from round shapes, not from pale colors.
Colors: the stand seats are one lavender purple color; the stand roof and the dugout frame are warm cream with brown outlines; the scoreboard has a purple frame and a dark gray screen; the cooler box is mint green; the bottle carrier is yellow. No navy and no dark blue anywhere, and no blue band under the stand.
Inside the dugout there are only the four red seats: remove the small screen. Keep "1 - 0" on the scoreboard. No people. The sky above stays completely empty.
```

- 셋째 줄(Colors)과 넷째 줄(벤치 안 화면 · "1 - 0")은 Q6 의 것이다 — 그 그림의 사물에 맞게 바꿔 적는다. 첫 두 줄이 틀이다.

### 5.4 팀 그림(결과 화면)

[s8-design-notes.md](s8-design-notes.md) 12.4 에 있다(프롬프트 · 규칙 표 · 첫 장 맨체스터 시티 실측 · 배경 잘라내기). 노트를 지울 때(S8 이 끝날 때 — 2026-12-29 에 "S8 첫 PR"에서 바꿨다) 이 절로 옮긴다.
