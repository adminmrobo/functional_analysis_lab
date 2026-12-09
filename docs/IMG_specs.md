# 무한 차원 교실 — 이미지 제작 명세서 (표지 14장 + 실전 연습장)

> 상태 (2026-12-10): **표지 0장 반영** — 그림이 없는 동안 페이지는 「대체 표지」(픽셀 점 격자 + 파동 모티프 + 캐릭터 팩 얼굴)로 자동 표시돼요. `img/cover/cover_NN.webp`를 넣고 `python3 tools/build.py --sprites <캐릭터 팩>`을 다시 돌리면 그림으로 바뀝니다.

> 그림체: **고해상도 16비트 RPG 픽셀아트**(가로 1600 이상에서 직접 그린, 픽셀이 작고 촘촘한 그림), **흰 배경(#ffffff) 위 낮의 연구실**. 그림 안에 글자·숫자·수식·기호를 넣지 않는다(글자는 HTML로). 캐릭터 외형은 캐릭터 팩 `CHAR_lab4` 설정샷을 따른다. 키 비율: 박사 1.00 · 조수 하루 0.90 · 시아 0.88 · 미공개 X1 0.85 · 모아 0.84 · 주판봇 0.72 · X3 0.60 · X2 0.95 · 초파리 0.41.

## 1. 공용 규칙

- 판 L(글 표지): 16:9, 1920×1080로 받아 `LANCZOS` 1600×900 WebP(220 KB 이하)로 넣는다. 오른쪽 46%는 제목이 올라갈 빈 여백.
- 작은 격자로 그린 뒤 크게 키우는 방식, 「clearly visible square pixels」 같은 표현은 쓰지 않는다(큰 네모 블록 그림이 되어 흐려 보임).
- 미공개 X1~X3은 정체를 밝히지 않는 검은 실루엣(눈만 보임).
- 금지: 무기·담배·술·피, 실존 인물·기업 로고, 저작권 캐릭터, 결과 전 승패를 암시하는 표정.
- 생성 순서: ① cover_00을 먼저 받아 그림체 확인 → ② 이것을 참고 그림으로 함께 올려 cover_01~13 생성.
- 반영: `img/cover/cover_NN.webp` → 빌드하면 대체 표지가 그림으로 바뀜. 공유 미리보기는 같은 그림을 1200×630으로 잘라 `img/og/og_NN.webp`.

## 2. 필요한 그림 전체

| 키 | 페이지 | 상태 | 등장 |
|---|---|---|---|
| cover_00 | index.html | 대기 | 박사, 초파리, 주판봇, 수강생 여섯 |
| cover_01 | 01_norm_banach.html | 대기 (장 완성) | 박사, 초파리, 주판봇, 조수 하루 |
| cover_02 | 02_inner_hilbert.html | 대기 (장 완성) | 박사, 초파리, 주판봇, 인턴 시아 |
| cover_03 | 03_functional_dual.html | 대기 (장 완성) | 박사, 초파리, 주판봇, 인턴 모아 |
| cover_04 | 04_bounded_operator.html | 대기 (장 완성) | 박사, 초파리, 주판봇, 주판봇 |
| cover_05 | 05_unbounded_operator.html | 대기 (장 완성) | 박사, 초파리, 주판봇, 미공개 X1 |
| cover_06 | 06_four_pillars.html | 대기 (장 완성) | 박사, 초파리, 주판봇, 인턴 모아 |
| cover_07 | 07_weak_convergence.html | 대기 (장 완성) | 박사, 초파리, 주판봇, 미공개 X2 |
| cover_08 | 08_compact_operator.html | 대기 (장 완성) | 박사, 초파리, 주판봇, 미공개 X3 |
| cover_09 | 09_spectrum.html | 대기 (장 완성) | 박사, 초파리, 주판봇, 인턴 시아 |
| cover_10 | 10_sobolev_fem.html | 대기 (장 완성) | 박사, 초파리, 주판봇, 미공개 X1 |
| cover_11 | 11_variational.html | 대기 (장 완성) | 박사, 초파리, 주판봇, 조수 하루 |
| cover_12 | 12_rkhs_operator.html | 대기 (장 완성) | 박사, 초파리, 주판봇, 인턴 모아 |
| cover_13 | 13_quantum_grand_map.html | 대기 (장 완성) | 박사, 초파리, 주판봇, 인턴 시아 |
| cover_practice | practice/index.html | 대기 (장 완성) | 네 공방 간판 앞의 박사와 수강생 6명 |
| 캐릭터 얼굴 | 모든 페이지 | 캐릭터 팩 재사용 (`assets/sprites.js`, 96px) | — |

## 3. 표지 지시문 (Genspark 등 이미지 생성 도구용)

### cover_00 — 오리엔테이션 — 무한 차원 교실
```
16-bit SNES-era RPG pixel art drawn natively at 1920x1080 (at least 1600 px wide), small dense pixels with fine detail on faces, hands and props (reference: the ai_text_read_ability cover), bright white daytime lab classroom (#ffffff walls), soft pastel blueprint accents (navy, teal, amber), no text, no letters, no numbers, no formulas, no logos.
Scene: 커다란 흰 설계도 보드 위에서, 왼쪽의 작은 3차원 화살표가 오른쪽으로 갈수록 출렁이는 곡선 다발로 바뀌어 가는 그림(글자 없음). 수강생 여섯이 보드 앞에 모여 있다.
Characters (keep fixed designs from reference sheets): Professor (teal square glasses, short ponytail with white streak, white lab coat), fruit-fly researcher (small, red compound eyes, white coat over black vest, black gloves), Jupanbot (abacus robot, v2 design), intern Sia (side-swept bangs, calm), intern Moa (white ribbon and check ribbon above ears, cheerful), assistant Haru (long pink hair in two buns with navy streak, jeans), secret student X1 (black silhouette, only eyes visible), secret student X2 (black silhouette, only eyes visible), secret student X3 (small black silhouette, only eyes visible).
Composition: characters and props on the LEFT 54% of the frame; keep the RIGHT 46% as calm empty white space for an HTML title overlay.
Height ratio: professor 1.00, assistant Haru 0.90, Sia 0.88, Moa 0.84, Jupanbot 0.72, fruit-fly researcher 0.41. Secret students X1-X3 are black silhouettes with only eyes visible.
Mood: friendly study session, no winner/loser expressions.
```

### cover_01 — 길이를 재는 여러 자 — 노름과 바나흐 공간
```
16-bit SNES-era RPG pixel art drawn natively at 1920x1080 (at least 1600 px wide), small dense pixels with fine detail on faces, hands and props (reference: the ai_text_read_ability cover), bright white daytime lab classroom (#ffffff walls), soft pastel blueprint accents (navy, teal, amber), no text, no letters, no numbers, no formulas, no logos.
Scene: 세 가지 자(곧은 자, 바둑판 모양 자, 줄자)가 놓인 책상. 하루가 흰 보드의 마름모·원·네모 세 도형을 가리키고, 바닥에는 징검다리 돌이 이어지다 마지막 돌 자리만 빈 장면.
Characters (keep fixed designs from reference sheets): Professor (teal square glasses, short ponytail with white streak, white lab coat), fruit-fly researcher (small, red compound eyes, white coat over black vest, black gloves), Jupanbot (abacus robot, v2 design), assistant Haru (long pink hair in two buns with navy streak, jeans).
Composition: characters and props on the LEFT 54% of the frame; keep the RIGHT 46% as calm empty white space for an HTML title overlay.
Height ratio: professor 1.00, assistant Haru 0.90, Sia 0.88, Moa 0.84, Jupanbot 0.72, fruit-fly researcher 0.41. Secret students X1-X3 are black silhouettes with only eyes visible.
Mood: friendly study session, no winner/loser expressions.
```

### cover_02 — 각도까지 재는 공간 — 내적과 힐베르트 공간
```
16-bit SNES-era RPG pixel art drawn natively at 1920x1080 (at least 1600 px wide), small dense pixels with fine detail on faces, hands and props (reference: the ai_text_read_ability cover), bright white daytime lab classroom (#ffffff walls), soft pastel blueprint accents (navy, teal, amber), no text, no letters, no numbers, no formulas, no logos.
Scene: 자와 각도기가 함께 놓인 책상, 보드에는 평행사변형과 바닥에 드리운 화살표의 그림자. 시아와 모아가 1:1 토론 자세로 마주 섬.
Characters (keep fixed designs from reference sheets): Professor (teal square glasses, short ponytail with white streak, white lab coat), fruit-fly researcher (small, red compound eyes, white coat over black vest, black gloves), Jupanbot (abacus robot, v2 design), intern Sia (side-swept bangs, calm).
Composition: characters and props on the LEFT 54% of the frame; keep the RIGHT 46% as calm empty white space for an HTML title overlay.
Height ratio: professor 1.00, assistant Haru 0.90, Sia 0.88, Moa 0.84, Jupanbot 0.72, fruit-fly researcher 0.41. Secret students X1-X3 are black silhouettes with only eyes visible.
Mood: friendly study session, no winner/loser expressions.
```

### cover_03 — 공간을 숫자 하나로 읽는 기계 — 범함수와 쌍대
```
16-bit SNES-era RPG pixel art drawn natively at 1920x1080 (at least 1600 px wide), small dense pixels with fine detail on faces, hands and props (reference: the ai_text_read_ability cover), bright white daytime lab classroom (#ffffff walls), soft pastel blueprint accents (navy, teal, amber), no text, no letters, no numbers, no formulas, no logos.
Scene: 여러 화살표가 꽂힌 판 위로 점수 기계(눈금 하나짜리 계기판)가 하나 서 있는 장면. 모아가 화살표 하나를 기계에 넣고 있다.
Characters (keep fixed designs from reference sheets): Professor (teal square glasses, short ponytail with white streak, white lab coat), fruit-fly researcher (small, red compound eyes, white coat over black vest, black gloves), Jupanbot (abacus robot, v2 design), intern Moa (white ribbon and check ribbon above ears, cheerful).
Composition: characters and props on the LEFT 54% of the frame; keep the RIGHT 46% as calm empty white space for an HTML title overlay.
Height ratio: professor 1.00, assistant Haru 0.90, Sia 0.88, Moa 0.84, Jupanbot 0.72, fruit-fly researcher 0.41. Secret students X1-X3 are black silhouettes with only eyes visible.
Mood: friendly study session, no winner/loser expressions.
```

### cover_04 — 공간을 옮기는 기계 — 유계 연산자
```
16-bit SNES-era RPG pixel art drawn natively at 1920x1080 (at least 1600 px wide), small dense pixels with fine detail on faces, hands and props (reference: the ai_text_read_ability cover), bright white daytime lab classroom (#ffffff walls), soft pastel blueprint accents (navy, teal, amber), no text, no letters, no numbers, no formulas, no logos.
Scene: 위층 판의 둥근 공이 기둥 사이를 지나 아래층 판에서 길쭉한 럭비공 모양으로 바뀌는 장치. 주판봇이 늘어난 길이를 재려 한다.
Characters (keep fixed designs from reference sheets): Professor (teal square glasses, short ponytail with white streak, white lab coat), fruit-fly researcher (small, red compound eyes, white coat over black vest, black gloves), Jupanbot (abacus robot, v2 design).
Composition: characters and props on the LEFT 54% of the frame; keep the RIGHT 46% as calm empty white space for an HTML title overlay.
Height ratio: professor 1.00, assistant Haru 0.90, Sia 0.88, Moa 0.84, Jupanbot 0.72, fruit-fly researcher 0.41. Secret students X1-X3 are black silhouettes with only eyes visible.
Mood: friendly study session, no winner/loser expressions.
```

### cover_05 — 폭주하는 기계 — 비유계 연산자
```
16-bit SNES-era RPG pixel art drawn natively at 1920x1080 (at least 1600 px wide), small dense pixels with fine detail on faces, hands and props (reference: the ai_text_read_ability cover), bright white daytime lab classroom (#ffffff walls), soft pastel blueprint accents (navy, teal, amber), no text, no letters, no numbers, no formulas, no logos.
Scene: 빠르게 출렁이는 줄넘기 줄을 미분 기계에 넣자 파도가 천장까지 치솟는 장면. X1이 놀라서 뒤로 물러섬.
Characters (keep fixed designs from reference sheets): Professor (teal square glasses, short ponytail with white streak, white lab coat), fruit-fly researcher (small, red compound eyes, white coat over black vest, black gloves), Jupanbot (abacus robot, v2 design), secret student X1 (black silhouette, only eyes visible).
Composition: characters and props on the LEFT 54% of the frame; keep the RIGHT 46% as calm empty white space for an HTML title overlay.
Height ratio: professor 1.00, assistant Haru 0.90, Sia 0.88, Moa 0.84, Jupanbot 0.72, fruit-fly researcher 0.41. Secret students X1-X3 are black silhouettes with only eyes visible.
Mood: friendly study session, no winner/loser expressions.
```

### cover_06 — 네 기둥 — 함수해석학의 기본 정리
```
16-bit SNES-era RPG pixel art drawn natively at 1920x1080 (at least 1600 px wide), small dense pixels with fine detail on faces, hands and props (reference: the ai_text_read_ability cover), bright white daytime lab classroom (#ffffff walls), soft pastel blueprint accents (navy, teal, amber), no text, no letters, no numbers, no formulas, no logos.
Scene: 설계도 남색의 큰 다리를 네 개의 기둥이 받치고 있고, 모아가 발표대에서 기둥을 하나씩 가리킴.
Characters (keep fixed designs from reference sheets): Professor (teal square glasses, short ponytail with white streak, white lab coat), fruit-fly researcher (small, red compound eyes, white coat over black vest, black gloves), Jupanbot (abacus robot, v2 design), intern Moa (white ribbon and check ribbon above ears, cheerful).
Composition: characters and props on the LEFT 54% of the frame; keep the RIGHT 46% as calm empty white space for an HTML title overlay.
Height ratio: professor 1.00, assistant Haru 0.90, Sia 0.88, Moa 0.84, Jupanbot 0.72, fruit-fly researcher 0.41. Secret students X1-X3 are black silhouettes with only eyes visible.
Mood: friendly study session, no winner/loser expressions.
```

### cover_07 — 흐릿하게 다가가기 — 약수렴과 반사성
```
16-bit SNES-era RPG pixel art drawn natively at 1920x1080 (at least 1600 px wide), small dense pixels with fine detail on faces, hands and props (reference: the ai_text_read_ability cover), bright white daytime lab classroom (#ffffff walls), soft pastel blueprint accents (navy, teal, amber), no text, no letters, no numbers, no formulas, no logos.
Scene: 점점 빨라지는 파동이 흐릿한 회색 띠로 평균이 되어 가는 커다란 화면. X2가 스케치북에 그 띠를 그림.
Characters (keep fixed designs from reference sheets): Professor (teal square glasses, short ponytail with white streak, white lab coat), fruit-fly researcher (small, red compound eyes, white coat over black vest, black gloves), Jupanbot (abacus robot, v2 design), secret student X2 (black silhouette, only eyes visible).
Composition: characters and props on the LEFT 54% of the frame; keep the RIGHT 46% as calm empty white space for an HTML title overlay.
Height ratio: professor 1.00, assistant Haru 0.90, Sia 0.88, Moa 0.84, Jupanbot 0.72, fruit-fly researcher 0.41. Secret students X1-X3 are black silhouettes with only eyes visible.
Mood: friendly study session, no winner/loser expressions.
```

### cover_08 — 무한을 유한처럼 — 컴팩트·적분 연산자
```
16-bit SNES-era RPG pixel art drawn natively at 1920x1080 (at least 1600 px wide), small dense pixels with fine detail on faces, hands and props (reference: the ai_text_read_ability cover), bright white daytime lab classroom (#ffffff walls), soft pastel blueprint accents (navy, teal, amber), no text, no letters, no numbers, no formulas, no logos.
Scene: 넓게 흩어진 점 구름이 깔때기를 지나 작은 한 점으로 모이는 장치. X3가 모인 점을 세고 있다.
Characters (keep fixed designs from reference sheets): Professor (teal square glasses, short ponytail with white streak, white lab coat), fruit-fly researcher (small, red compound eyes, white coat over black vest, black gloves), Jupanbot (abacus robot, v2 design), secret student X3 (small black silhouette, only eyes visible).
Composition: characters and props on the LEFT 54% of the frame; keep the RIGHT 46% as calm empty white space for an HTML title overlay.
Height ratio: professor 1.00, assistant Haru 0.90, Sia 0.88, Moa 0.84, Jupanbot 0.72, fruit-fly researcher 0.41. Secret students X1-X3 are black silhouettes with only eyes visible.
Mood: friendly study session, no winner/loser expressions.
```

### cover_09 — 무한 차원의 고유값 — 스펙트럼
```
16-bit SNES-era RPG pixel art drawn natively at 1920x1080 (at least 1600 px wide), small dense pixels with fine detail on faces, hands and props (reference: the ai_text_read_ability cover), bright white daytime lab classroom (#ffffff walls), soft pastel blueprint accents (navy, teal, amber), no text, no letters, no numbers, no formulas, no logos.
Scene: 복소평면을 닮은 둥근 판에 점들과 칠해진 띠가 있는 큰 지도. 시아가 지도 위에서 띠를 가리킴.
Characters (keep fixed designs from reference sheets): Professor (teal square glasses, short ponytail with white streak, white lab coat), fruit-fly researcher (small, red compound eyes, white coat over black vest, black gloves), Jupanbot (abacus robot, v2 design), intern Sia (side-swept bangs, calm).
Composition: characters and props on the LEFT 54% of the frame; keep the RIGHT 46% as calm empty white space for an HTML title overlay.
Height ratio: professor 1.00, assistant Haru 0.90, Sia 0.88, Moa 0.84, Jupanbot 0.72, fruit-fly researcher 0.41. Secret students X1-X3 are black silhouettes with only eyes visible.
Mood: friendly study session, no winner/loser expressions.
```

### cover_10 — 미분 못 해도 괜찮아 — 소볼레프·약해·FEM
```
16-bit SNES-era RPG pixel art drawn natively at 1920x1080 (at least 1600 px wide), small dense pixels with fine detail on faces, hands and props (reference: the ai_text_read_ability cover), bright white daytime lab classroom (#ffffff walls), soft pastel blueprint accents (navy, teal, amber), no text, no letters, no numbers, no formulas, no logos.
Scene: 삼각형 조각으로 덮인 출렁이는 곡면 모형을 조별로 조립하는 장면. X1이 뾰족한 꼭짓점 부분을 들고 있다.
Characters (keep fixed designs from reference sheets): Professor (teal square glasses, short ponytail with white streak, white lab coat), fruit-fly researcher (small, red compound eyes, white coat over black vest, black gloves), Jupanbot (abacus robot, v2 design), secret student X1 (black silhouette, only eyes visible).
Composition: characters and props on the LEFT 54% of the frame; keep the RIGHT 46% as calm empty white space for an HTML title overlay.
Height ratio: professor 1.00, assistant Haru 0.90, Sia 0.88, Moa 0.84, Jupanbot 0.72, fruit-fly researcher 0.41. Secret students X1-X3 are black silhouettes with only eyes visible.
Mood: friendly study session, no winner/loser expressions.
```

### cover_11 — 함수 위에서 최솟값 찾기 — 변분과 볼록 최적화
```
16-bit SNES-era RPG pixel art drawn natively at 1920x1080 (at least 1600 px wide), small dense pixels with fine detail on faces, hands and props (reference: the ai_text_read_ability cover), bright white daytime lab classroom (#ffffff walls), soft pastel blueprint accents (navy, teal, amber), no text, no letters, no numbers, no formulas, no logos.
Scene: 그물 모양 그릇의 바닥에 기울기 0인 평평한 판이 닿아 있고, 하루가 그릇 바닥으로 공을 굴려 보냄.
Characters (keep fixed designs from reference sheets): Professor (teal square glasses, short ponytail with white streak, white lab coat), fruit-fly researcher (small, red compound eyes, white coat over black vest, black gloves), Jupanbot (abacus robot, v2 design), assistant Haru (long pink hair in two buns with navy streak, jeans).
Composition: characters and props on the LEFT 54% of the frame; keep the RIGHT 46% as calm empty white space for an HTML title overlay.
Height ratio: professor 1.00, assistant Haru 0.90, Sia 0.88, Moa 0.84, Jupanbot 0.72, fruit-fly researcher 0.41. Secret students X1-X3 are black silhouettes with only eyes visible.
Mood: friendly study session, no winner/loser expressions.
```

### cover_12 — 머신러닝 엔진 — RKHS와 신경 연산자
```
16-bit SNES-era RPG pixel art drawn natively at 1920x1080 (at least 1600 px wide), small dense pixels with fine detail on faces, hands and props (reference: the ai_text_read_ability cover), bright white daytime lab classroom (#ffffff walls), soft pastel blueprint accents (navy, teal, amber), no text, no letters, no numbers, no formulas, no logos.
Scene: 바닥 판의 빨강·파랑 점들이 화살표를 따라 위로 들어 올려져 휘어진 막 위에서 판 하나로 나뉘는 장면. 모아가 발표 중.
Characters (keep fixed designs from reference sheets): Professor (teal square glasses, short ponytail with white streak, white lab coat), fruit-fly researcher (small, red compound eyes, white coat over black vest, black gloves), Jupanbot (abacus robot, v2 design), intern Moa (white ribbon and check ribbon above ears, cheerful).
Composition: characters and props on the LEFT 54% of the frame; keep the RIGHT 46% as calm empty white space for an HTML title overlay.
Height ratio: professor 1.00, assistant Haru 0.90, Sia 0.88, Moa 0.84, Jupanbot 0.72, fruit-fly researcher 0.41. Secret students X1-X3 are black silhouettes with only eyes visible.
Mood: friendly study session, no winner/loser expressions.
```

### cover_13 — 우주의 문법 — 양자역학과 통합 지도
```
16-bit SNES-era RPG pixel art drawn natively at 1920x1080 (at least 1600 px wide), small dense pixels with fine detail on faces, hands and props (reference: the ai_text_read_ability cover), bright white daytime lab classroom (#ffffff walls), soft pastel blueprint accents (navy, teal, amber), no text, no letters, no numbers, no formulas, no logos.
Scene: 가운데에 빛나는 브라 켓 모양 장치(기호 없이 금빛 틀만)와 동심원 파동. 시아가 졸업 발표를 하고 수강생 모두 박수.
Characters (keep fixed designs from reference sheets): Professor (teal square glasses, short ponytail with white streak, white lab coat), fruit-fly researcher (small, red compound eyes, white coat over black vest, black gloves), Jupanbot (abacus robot, v2 design), intern Sia (side-swept bangs, calm).
Composition: characters and props on the LEFT 54% of the frame; keep the RIGHT 46% as calm empty white space for an HTML title overlay.
Height ratio: professor 1.00, assistant Haru 0.90, Sia 0.88, Moa 0.84, Jupanbot 0.72, fruit-fly researcher 0.41. Secret students X1-X3 are black silhouettes with only eyes visible.
Mood: friendly study session, no winner/loser expressions.
```

### cover_practice — 실전 연습장: 무한 차원 공방 시뮬레이터
```
16-bit SNES-era RPG pixel art drawn natively at 1920x1080 (at least 1600 px wide), small dense pixels with fine detail on faces, hands and props (reference: the ai_text_read_ability cover), bright white daytime lab classroom (#ffffff walls), soft pastel blueprint accents (navy, teal, amber), no text, no letters, no numbers, no formulas, no logos.
Scene: 흰 벽 공방 거리에 간판(글자 없이 그림만) 네 개 — 온도계 그림(센서 공장), 다리 그림(다리 설계실), 하트와 별점 그림(추천 엔진), 빛나는 작은 구슬 그림(양자 실험실). 박사가 앞에서 안내하고 수강생 여섯이 각 공방 문 앞에 선 장면.
Characters (keep fixed designs from reference sheets): Professor (teal square glasses, short ponytail with white streak, white lab coat), fruit-fly researcher (small, red compound eyes, white coat over black vest, black gloves), Jupanbot (abacus robot, v2 design), intern Sia (side-swept bangs, calm), intern Moa (white ribbon and check ribbon above ears, cheerful), assistant Haru (long pink hair in two buns with navy streak, jeans), secret student X1 (black silhouette, only eyes visible), secret student X2 (black silhouette, only eyes visible), secret student X3 (small black silhouette, only eyes visible).
Composition: characters and props on the LEFT 54% of the frame; keep the RIGHT 46% as calm empty white space for an HTML title overlay.
Height ratio: professor 1.00, assistant Haru 0.90, Sia 0.88, Moa 0.84, Jupanbot 0.72, fruit-fly researcher 0.41. Secret students X1-X3 are black silhouettes with only eyes visible.
Mood: friendly study session, no winner/loser expressions.
```
