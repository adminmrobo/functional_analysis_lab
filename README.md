**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 무한 차원 교실 — 함수해석학과 연산자

수학을 전공하지 않은 분을 위한 함수해석학 연구실 해설 시리즈예요. 인포그래픽 20장 「The Blueprint of Infinite Dimensions: Applied Functional Analysis & Operator Theory」를 13장으로 나누고, 장마다 ahnboat.xyz 연구실에서 이미 다룬 내용(좌표, 거리, 내적, 커널 등)에서 출발해 한 단계씩 올라갑니다. 원자료 인포그래픽은 그림이 친절해서 장마다 크게 펴 두고 한국어로 읽는 순서를 붙였어요.

- 선생님: 박사 · 조교: 초파리 연구원, 주판봇 · 수강생: 인턴 시아, 인턴 모아, 조수 하루, 미공개 X1·X2·X3
- 1조 「바나흐조」 시아·하루·X1 / 2조 「힐베르트조」 모아·X2·X3

**바로 보기:** https://adminmrobo.github.io/functional_analysis_lab/ (GitHub Pages를 켜면 열려요)

## 언어

이 시리즈는 한국어 원본과 외국어판 6개로 볼 수 있다.

- 고르는 방법: 화면 최상단 메뉴의 🌐 언어 선택 상자나 오른쪽 아래 🌐 배너에서 고른다. 고른 언어는 브라우저에 기억된다.
- 자동 전환: 한국어 페이지에 처음 들어오면, 브라우저 언어가 지원 언어일 때 그 언어판으로 옮겨 간다. 번역판 주소로 들어오면 그대로 연다.
- 주소 끝에 `?lang=en`처럼 붙이면 그 언어로 바로 연다.
- 언어판 파일은 `이름.언어코드.html` 꼴이다.

<!-- i18n:langtable -->
| 언어 | 파일 이름 | 바로 보기 |
|---|---|---|
| 한국어 | `index.html` | [바로 보기](https://adminmrobo.github.io/functional_analysis_lab/index.html) |
| English | `index.en.html` | [바로 보기](https://adminmrobo.github.io/functional_analysis_lab/index.en.html) |
| 中文 | `index.zh.html` | [바로 보기](https://adminmrobo.github.io/functional_analysis_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [바로 보기](https://adminmrobo.github.io/functional_analysis_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [바로 보기](https://adminmrobo.github.io/functional_analysis_lab/index.uz.html) |
| Русский | `index.ru.html` | [바로 보기](https://adminmrobo.github.io/functional_analysis_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [바로 보기](https://adminmrobo.github.io/functional_analysis_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 목차

| 장 | 부 | 제목 | 수업 형식 | 핵심 질문 |
|---|---|---|---|---|
| 00 | — | [오리엔테이션](index.html) | 오리엔테이션 | 함수 하나를 「점 하나」로 보면, 무엇이 새로 보일까? |
| 01 | 공간 | [길이를 재는 여러 자 — 노름과 바나흐 공간](01_norm_banach.html) | 첫 강의 + 쪽지시험 | 함수처럼 끝없이 많은 숫자로 된 것의 「길이」는 어떻게 재고, 왜 「구멍 없는 공간」이 필요할까? |
| 02 | 공간 | [각도까지 재는 공간 — 내적과 힐베르트 공간](02_inner_hilbert.html) | 1:1 토론 | 함수와 함수 사이의 「각도」와 「그림자」는 무슨 뜻일까? |
| 03 | 공간 | [공간을 숫자 하나로 읽는 기계 — 범함수와 쌍대](03_functional_dual.html) | 조별 과제 | 공간의 원소를 받아 점수 하나를 내는 기계는 왜 모두 「어떤 벡터와의 내적」일까? |
| 04 | 연산자 | [공간을 옮기는 기계 — 유계 연산자](04_bounded_operator.html) | 계산배틀 | 함수를 받아 함수를 내는 기계가 「얼마나 늘리는지」는 어떻게 잴까? |
| 05 | 연산자 | [폭주하는 기계 — 비유계 연산자](05_unbounded_operator.html) | 찬반 토론 | 미분처럼 끝없이 늘릴 수 있는 기계는 어떻게 길들일까? |
| 06 | 연산자 | [네 기둥 — 함수해석학의 기본 정리](06_four_pillars.html) | 발표수업 | 무한 차원 공간을 받치는 네 정리는 각각 무엇을 보장해 줄까? |
| 07 | 연산자 | [흐릿하게 다가가기 — 약수렴과 반사성](07_weak_convergence.html) | 조별 토론 | 끝없이 흔들리는 함수는 「평균으로 보면」 어디로 다가갈까? |
| 08 | 연산자 | [무한을 유한처럼 — 컴팩트·적분 연산자](08_compact_operator.html) | 계산배틀 | 무한 차원의 기계 중에서 행렬처럼 얌전한 것은 어떤 것일까? |
| 09 | 연산자 | [무한 차원의 고유값 — 스펙트럼](09_spectrum.html) | 발표 + 질의응답 | 고유값이 「점」이 아니라 「구간」으로 번지면 무슨 일이 생길까? |
| 10 | 응용 | [미분 못 해도 괜찮아 — 소볼레프·약해·FEM](10_sobolev_fem.html) | 조별 과제 | 뾰족한 꼭짓점이 있는 함수도 「미분」하고, 컴퓨터로 방정식을 풀려면? |
| 11 | 응용 | [함수 위에서 최솟값 찾기 — 변분과 볼록 최적화](11_variational.html) | 계산배틀 | 숫자가 아니라 「함수」를 움직여 가장 작은 값을 찾으려면? |
| 12 | 응용 | [머신러닝 엔진 — RKHS와 신경 연산자](12_rkhs_operator.html) | 발표수업 | 커널 트릭과 신경 연산자는 왜 「무한 차원」을 유한한 계산으로 다룰 수 있을까? |
| 13 | 응용 | [우주의 문법 — 양자역학과 통합 지도](13_quantum_grand_map.html) | 쪽지시험 + 졸업 발표 | 양자역학의 「상태」와 「관측」은 왜 힐베르트 공간과 연산자로 쓰일까? |
| 마지막 장 | — | [실전 연습장 — 무한 차원 공방 시뮬레이터](practice/index.html) | 시뮬레이터 | 센서 공장·다리 설계실·추천 엔진·양자 실험실, 미션 12개 |

## 한 장의 흐름

1. 표지 → 핵심 질문 → 처음 오신 분께 3줄
2. **오늘의 인포그래픽** — 원자료 인포그래픽을 크게 펴고 「인포그래픽 읽는 순서」와 바로잡은 곳을 붙임
3. **이미 본 방 다시 보기** — ahnboat.xyz 연구실 콘텐츠를 하루가 3줄로 정리
4. 등장인물 · 오늘의 수업 · 왜 배우나 · 큰 그림
5. 단계 2~3개: 박사의 상황 질문 → 왜 이 방법 / 하루의 수식 질문 → 그림 실험 → 풀이 → 퀴즈
6. AI 판단 코너 · 조교 대결(계산으로 판정) · 정리 · 지식 색인 · 온톨로지·서지 꾸러미

## 구성

- `index.html`, `NN_*.html` — 페이지 (외부 라이브러리 없음, 글꼴만 외부 요청, 브라우저 저장소 사용 안 함)
- `assets/` — 공용 스타일(`lab.css`), 캐릭터·용어·퀴즈·대결(`lab.js`), 그림 실험(`widgets.js` ← `assets/src/w*.js`), 캐릭터 그림(`sprites.js`), 지식 색인·꾸러미(`js/kgx.js`)
- `content/` — 장별 내용 데이터(`chNN.py`), 시리즈 공용 데이터(`common.py`: 13장 계획, 이미 본 방, 출처)
- `tools/build.py` — 조립 스크립트: `python3 tools/build.py --sprites <캐릭터 팩 폴더>` (캐릭터 팩: adminmrobo/ahnboat_lab_explainer `packs/character/character_pack`)
- `img/source/` — 원자료 인포그래픽 20장(사용자 제공), `img/cover/` — 표지(받으면 대체 표지가 자동으로 바뀜)
- `docs/IMG_specs.md` — 표지 그림 지시문(고해상도 16비트 RPG 픽셀아트, 흰 배경), `docs/WORK_NOTES.md` — 장 배치·사실 카드·검산 기록
- `cover_manifest.json` — 표지·온톨로지 현황판 연결 파일

## 원자료와 다른 곳

원자료 인포그래픽에서 정의가 빠지거나 틀린 곳은 페이지의 「바꾼다」 상자로 표시하고 `docs/WORK_NOTES.md`의 사실 카드에 모았어요(20여 곳). 예: 02번 인포그래픽의 노름 성질 목록, 06번 인포그래픽의 sin(nx) 두 번 미분 계산, 08번 인포그래픽의 바나흐-알라오글루 정리 이름, 17번 인포그래픽의 「언제나 무한 차원」, 18번 인포그래픽의 KANO 설명(원 논문 arXiv:2509.16825와 대조).

---
글 · 안상선 (https://adminmrobo.github.io/who_am_i/who_am_i.html) · (주)M-Robo 대표
캐릭터 그림은 연구실 캐릭터 팩(adminmrobo/fruitfly-lab-expressions)을 쓰며 허락 없이 다시 쓸 수 없습니다.

---

<a id="en"></a>

# Infinite-dimensional classroom — Functional analysis and operators

This is a research-lab explainer series on functional analysis for readers without a mathematics background. It splits the 20-sheet infographic "The Blueprint of Infinite Dimensions: Applied Functional Analysis & Operator Theory" into 13 chapters, and in each one starts from what the ahnboat.xyz lab has already covered (coordinates, distance, inner products, kernels, and so on) and climbs one step at a time. The original infographics are visually clear, so each chapter opens one large with a reading order attached in Korean.

- Teacher: Doctor · Teaching assistants: Fruit Fly Researcher, AbaBot · Students: Intern Sia, Intern Moa, assistant Haru, Secret X1·X2·X3
- 1조 「바나흐조」 시아·하루·X1 / 2조 「힐베르트조」 모아·X2·X3

**View it now:** https://adminmrobo.github.io/functional_analysis_lab/index.en.html (opens once GitHub Pages is enabled)

## Language

This series is available in Korean (original) and six translations.

- How to choose: Pick from the 🌐 language selector in the top menu or the 🌐 banner in the bottom-right corner. Your choice is remembered by the browser.
- Auto switch: On your first visit to the Korean page, if your browser language is a supported one, you're moved to that language's version. If you arrive via a translated URL, it opens as-is.
- Add `?lang=en` (for example) to the end of the URL to open directly in that language.
- Translated files are named `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | View it now |
|---|---|---|
| 한국어 | `index.html` | [View it now](https://adminmrobo.github.io/functional_analysis_lab/index.html) |
| English | `index.en.html` | [View it now](https://adminmrobo.github.io/functional_analysis_lab/index.en.html) |
| 中文 | `index.zh.html` | [View it now](https://adminmrobo.github.io/functional_analysis_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View it now](https://adminmrobo.github.io/functional_analysis_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View it now](https://adminmrobo.github.io/functional_analysis_lab/index.uz.html) |
| Русский | `index.ru.html` | [View it now](https://adminmrobo.github.io/functional_analysis_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View it now](https://adminmrobo.github.io/functional_analysis_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Contents

| Chapter | Part | Title | Class format | Core question |
|---|---|---|---|---|
| 00 | — | [Orientation](index.en.html) | Orientation | If you view a function as a single point, what new things become visible? |
| 01 | Spaces | [Measuring length in several ways — norms and Banach spaces](01_norm_banach.en.html) | First lecture + quiz | How do we measure the "length" of something made of endlessly many numbers, like a function, and why do we need a "space with no holes"? |
| 02 | Spaces | [A space where you can measure angles too — inner products and Hilbert spaces](02_inner_hilbert.en.html) | 1:1 debate | What do the "angle" and "shadow" between two functions mean? |
| 03 | Spaces | [A machine that reads a space as a single number — functionals and duals](03_functional_dual.en.html) | Group project | Why are all machines that take an element of a space and output one score just "inner products with some vector"? |
| 04 | Operators | [A machine that moves a space — bounded operators](04_bounded_operator.en.html) | Calculation battle | How do we measure "how much" a machine that takes a function and returns a function stretches things? |
| 05 | Operators | [The runaway machine — unbounded operators](05_unbounded_operator.en.html) | Pro/con debate | How do you tame a machine that can stretch endlessly, like differentiation? |
| 06 | Operators | [The four pillars — the fundamental theorems of functional analysis](06_four_pillars.en.html) | Presentation class | What guarantee does each of the four theorems supporting infinite-dimensional spaces give? |
| 07 | Operators | [Approaching blurrily — weak convergence and reflexivity](07_weak_convergence.en.html) | Group discussion | Where do endlessly wobbling functions approach "when viewed on average"? |
| 08 | Operators | [Infinity treated like finite — compact and integral operators](08_compact_operator.en.html) | Calculation battle | Among infinite-dimensional machines, which ones behave gently like matrices? |
| 09 | Operators | [Eigenvalues in infinite dimensions — the spectrum](09_spectrum.en.html) | Presentation + Q&A | What happens when eigenvalues spread out into "intervals" instead of "points"? |
| 10 | Applications | [You can still go on without differentiating — Sobolev, weak forms, FEM](10_sobolev_fem.en.html) | Group project | How do we "differentiate" a function with a pointy vertex, and how do we solve the equation on a computer? |
| 11 | Applications | [Finding the minimum on a function's surface — variational methods and convex optimization](11_variational.en.html) | Calculation battle | How do we find the smallest value by moving functions rather than numbers? |
| 12 | Applications | [The machine learning engine — RKHS and neural operators](12_rkhs_operator.en.html) | Presentation class | Why can kernel tricks and neural operators handle "infinite dimensions" with finite computation? |
| 13 | Applications | [The grammar of the universe — quantum mechanics and the grand map](13_quantum_grand_map.en.html) | Quiz + graduation presentation | Why are the "state" and "measurement" of quantum mechanics written with Hilbert spaces and operators? |
| Final chapter | — | [Practice lab — infinite-dimensional workshop simulator](practice/index.en.html) | Simulator | Sensor factory · Bridge design studio · Recommendation engine · Quantum lab, 12 missions |

## The flow of one chapter

1. Cover → core question → three lines for first-time visitors
2. **Today's infographic** — open the original infographic large and attach the "how to read the infographic" guide and the places corrected
3. **Rewatch rooms you've seen** — Haru's three-line summary of content from the ahnboat.xyz lab
4. Characters · today's lesson · why we learn it · the big picture
5. 2–3 steps: the Doctor's situational question → why this method / Haru's formula question → picture experiment → worked solution → quiz
6. AI judgment corner · assistant showdown (decided by calculation) · summary · knowledge index · ontology & bibliography package

## Structure

- `index.html`, `NN_*.html` — pages (no external libraries; only fonts are requested externally; no browser storage used)
- `assets/` — shared styles (`lab.css`), characters/terms/quizzes/showdowns (`lab.js`), picture experiments (`widgets.js` ← `assets/src/w*.js`), character art (`sprites.js`), knowledge index and package (`js/kgx.js`)
- `content/` — per-chapter content data (`chNN.py`), series-wide data (`common.py`: 13-chapter plan, rooms you've seen, sources)
- `tools/build.py` — 조립 스크립트: `python3 tools/build.py --sprites <캐릭터 팩 폴더>` (캐릭터 팩: adminmrobo/ahnboat_lab_explainer `packs/character/character_pack`)
- `img/source/` — the 20 original infographic sheets (provided by the user), `img/cover/` — covers (the placeholder cover swaps automatically once a real one is provided)
- `docs/IMG_specs.md` — cover art brief (high-resolution 16-bit RPG pixel art, white background), `docs/WORK_NOTES.md` — chapter layout, fact cards, verification log
- `cover_manifest.json` — link file for the cover and ontology status dashboard

## Differences from the original infographic

In the source infographics, wherever a definition was missing or wrong, I marked it with a "Change this" box on the page and gathered the points in the fact cards in `docs/WORK_NOTES.md` (about 20 places). Examples: the list of norm properties in infographic 02, the double differentiation of sin(nx) in infographic 06, the name of the Banach-Alaoglu theorem in infographic 08, the "always infinite-dimensional" claim in infographic 17, and the KANO explanation in infographic 18 (checked against the original paper, arXiv:2509.16825).

---
Written by Ahn Sangsun (https://adminmrobo.github.io/who_am_i/who_am_i.html) · CEO, M-Robo Inc.
The character illustrations come from the lab's character pack (adminmrobo/fruitfly-lab-expressions) and may not be reused without permission.

---

<a id="zh"></a>

# 无限维教室 —— 泛函分析与算子

这是为没有数学专业背景的读者准备的泛函分析研究室讲解系列。将信息图20张《The Blueprint of Infinite Dimensions: Applied Functional Analysis & Operator Theory》分为13章，每章从ahnboat.xyz研究室已讲过的内容（坐标、距离、内积、核等）出发，逐步深入。原始信息图画面清晰，因此每章都放大展示，并附上用韩语阅读的顺序。

- 讲师：博士 · 助教：果蝇研究员、算盘宝 · 学员：实习生西娅、实习生茉雅、助手小Haru、未公开 X1·X2·X3
- 1조 「바나흐조」 시아·하루·X1 / 2조 「힐베르트조」 모아·X2·X3

**直接查看:** https://adminmrobo.github.io/functional_analysis_lab/index.zh.html （需开启 GitHub Pages）

## 语言

本系列提供韩语原版与6种外语版本。

- 选择方法：在页面最上方菜单的 🌐 语言选择框或右下角的 🌐 横幅中选择。所选语言会保存在浏览器中。
- 自动切换：首次访问韩语页面时，如果浏览器语言是支持的语言，会自动切换到对应语言版。若通过译文网址访问，则保持原样打开。
- 在网址末尾加上 `?lang=en` 这类参数，可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/functional_analysis_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/functional_analysis_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/functional_analysis_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/functional_analysis_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/functional_analysis_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/functional_analysis_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/functional_analysis_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 目录

| 章 | 部 | 标题 | 授课形式 | 核心问题 |
|---|---|---|---|---|
| 00 | — | [开场](index.zh.html) | 开场 | 如果把一个函数看作「一个点」，会看到什么新东西？ |
| 01 | 空间 | [用多把尺子量长度 — 范数与巴拿赫空间](01_norm_banach.zh.html) | 第一讲 + 小测验 | 像函数这样由无限多个数字构成的东西的「长度」该怎么量？为什么需要「没有洞的空间」？ |
| 02 | 空间 | [连角度都能测的空间 — 内积与希尔伯特空间](02_inner_hilbert.zh.html) | 1:1 辩论 | 函数与函数之间的「角度」和「影子」是什么意思？ |
| 03 | 空间 | [把空间读成一个数字的机器 — 泛函与对偶](03_functional_dual.zh.html) | 小组作业 | 接收空间元素并输出一个分数的机器，为什么都是“与某个向量的内积”？ |
| 04 | 算子 | [移动空间的机器 — 有界算子](04_bounded_operator.zh.html) | 计算对决 | 接收函数并输出函数的机器，如何衡量它“放大多少”？ |
| 05 | 算子 | [失控的机器 — 无界算子](05_unbounded_operator.zh.html) | 正反辩论 | 像微分一样可以无限放大的机器，如何驯服？ |
| 06 | 算子 | [四根支柱 — 泛函分析的基本定理](06_four_pillars.zh.html) | 发表课 | 支撑无限维空间的四个定理各自保证什么？ |
| 07 | 算子 | [模糊地靠近 — 弱收敛与自反性](07_weak_convergence.zh.html) | 小组讨论 | 一个不停摇晃的函数，「从平均来看」会靠近什么？ |
| 08 | 算子 | [把无限当作有限 — 紧算子与积分算子](08_compact_operator.zh.html) | 计算对决 | 在无限维的机器中，哪一种最像矩阵一样温和？ |
| 09 | 算子 | [无限维的特征值 — 谱](09_spectrum.zh.html) | 发表 + 问答 | 特征值不是「点」而是「区间」地扩散开来时，会发生什么？ |
| 10 | 应用 | [不能微分也没关系 — 索伯列夫·弱解·FEM](10_sobolev_fem.zh.html) | 小组作业 | 有尖锐顶点的函数也能「微分」，而用计算机求解方程又该怎么做？ |
| 11 | 应用 | [在函数上寻找最小值 — 变分与凸优化](11_variational.zh.html) | 计算对决 | 如果不是移动数字，而是移动「函数」来找最小值，该怎么做？ |
| 12 | 应用 | [机器学习引擎 — RKHS与神经算子](12_rkhs_operator.zh.html) | 发表课 | 核技巧与神经算子为什么能用有限的计算处理「无限维」？ |
| 13 | 应用 | [宇宙的语法 — 量子力学与统一地图](13_quantum_grand_map.zh.html) | 小测验 + 毕业发表 | 量子力学的「状态」与「观测」为什么要用希尔伯特空间和算子来书写？ |
| 最后一章 | — | [实战练习场 — 无限维工坊模拟器](practice/index.zh.html) | 模拟器 | 传感器工厂·桥梁设计室·推荐引擎·量子实验室，共12个任务 |

## 一章的流程

1. 封面 → 核心问题 → 给初次来访者的三行说明
2. **今日信息图** — 放大原始信息图，附上「信息图阅读顺序」与已修正之处
3. **重看已看过的房间** — 助手小Haru用三行总结ahnboat.xyz研究室的内容
4. 登场人物 · 今日授课 · 为什么要学 · 大局观
5. 2~3个步骤：博士的情境提问 → 为什么用这种方法 / 小Haru的公式提问 → 图形实验 → 推导 → 小测验
6. AI判断角 · 助教对决（用计算判定）· 总结 · 知识索引 · 本体·文献包

## 结构

- `index.html`、`NN_*.html` — 页面（无外部库，仅字体从外部加载，不使用浏览器存储）
- `assets/` — 通用样式（`lab.css`）、角色·术语·小测验·对决（`lab.js`）、图形实验（`widgets.js` ← `assets/src/w*.js`）、角色图（`sprites.js`）、知识索引·文献包（`js/kgx.js`）
- `content/` — 各章内容数据（`chNN.py`），系列通用数据（`common.py`：13章规划、已看过的房间、出处）
- `tools/build.py` — 조립 스크립트: `python3 tools/build.py --sprites <캐릭터 팩 폴더>` (캐릭터 팩: adminmrobo/ahnboat_lab_explainer `packs/character/character_pack`)
- `img/source/` — 原始信息图20张（用户提供），`img/cover/` — 封面（收到后替代封面会自动更换）
- `docs/IMG_specs.md` — 封面图指令（高分辨率16位RPG像素风，白色背景），`docs/WORK_NOTES.md` — 章节安排·事实卡·核验记录
- `cover_manifest.json` — 连接封面与本体现况面板的文件

## 与原始资料不同之处

在原始信息图中，若定义缺失或有误，已在页面上以「修改」框标出，并在 `docs/WORK_NOTES.md` 的事实卡中汇总（约 20 处）。例如：02 号信息图中的范数性质列表；06 号信息图中 sin(nx) 的二阶导数计算；08 号信息图中 Banach–Alaoglu 定理的名称；17 号信息图中的「始终为无穷维」；18 号信息图中 KANO 的说明（已与原论文 arXiv:2509.16825 核对）。

---
文：Ahn Sangsun（https://adminmrobo.github.io/who_am_i/who_am_i.html）· M-Robo 公司 CEO
角色插画使用实验室角色素材包（adminmrobo/fruitfly-lab-expressions），未经许可不得再次使用。

---

<a id="ja"></a>

# 無限次元教室 — 関数解析学と作用素

This is a research-lab explainer series on functional analysis for people without a mathematics background. The 20-sheet infographic 'The Blueprint of Infinite Dimensions: Applied Functional Analysis & Operator Theory' is divided into 13 chapters, and each chapter starts from what has already been covered in the ahnboat.xyz lab (coordinates, distance, inner products, kernels, and so on) and climbs one step at a time. The original infographics are visually friendly, so each chapter opens the original large and adds a reading order in Korean.

- Teachers: the Professor · TAs: the Fruit Fly Researcher, Abbot the Abacus Bot · Students: Intern Shia, Intern Moa, Assistant Haru, the undisclosed X1·X2·X3
- 1조 「바나흐조」 시아·하루·X1 / 2조 「힐베르트조」 모아·X2·X3

**View now:** https://adminmrobo.github.io/functional_analysis_lab/index.ja.html (opens once GitHub Pages is enabled)

## Language

This series can be viewed in the original Korean and six foreign-language editions.

- How to choose: pick from the 🌐 language selector at the top menu or the 🌐 banner at the bottom right. Your chosen language is remembered in the browser.
- Auto switch: on your first visit to a Korean page, if your browser language is supported, it moves you to that language edition. Opening a translated URL keeps you there.
- Add `?lang=en` (or similar) to the end of the URL to open directly in that language.
- Language edition files follow the pattern `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | View now |
|---|---|---|
| 한국어 | `index.html` | [View now](https://adminmrobo.github.io/functional_analysis_lab/index.html) |
| English | `index.en.html` | [View now](https://adminmrobo.github.io/functional_analysis_lab/index.en.html) |
| 中文 | `index.zh.html` | [View now](https://adminmrobo.github.io/functional_analysis_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View now](https://adminmrobo.github.io/functional_analysis_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View now](https://adminmrobo.github.io/functional_analysis_lab/index.uz.html) |
| Русский | `index.ru.html` | [View now](https://adminmrobo.github.io/functional_analysis_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View now](https://adminmrobo.github.io/functional_analysis_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 目次

| 章 | Part | Title | Class format | Key question |
|---|---|---|---|---|
| 00 | — | [Orientation](index.ja.html) | Orientation | If you see one function as a single point, what new things become visible? |
| 01 | Spaces | [Several Rulers for Length — Norms and Banach Spaces](01_norm_banach.ja.html) | First lecture + pop quiz | How do we measure the 'length' of something made of endlessly many numbers, like a function, and why do we need a 'space with no holes'? |
| 02 | Spaces | [A Space That Measures Angles Too — Inner Products and Hilbert Spaces](02_inner_hilbert.ja.html) | 1:1 debate | 関数と関数のあいだの「角度」と「影」は何を意味するのか？ |
| 03 | Spaces | [A Machine That Reads a Space as a Single Number — Functionals and Duals](03_functional_dual.ja.html) | Group project | 空間の要素を受け取って点数を一つ出す機械は、なぜすべて「あるベクトルとの内積」になるのか？ |
| 04 | Operators | [A Machine That Moves a Space — Bounded Operators](04_bounded_operator.ja.html) | Calculation battle | How do we measure "how much" a machine that takes functions and outputs functions stretches? |
| 05 | Operators | [The Runaway Machine — Unbounded Operators](05_unbounded_operator.ja.html) | Pro/con debate | How do we tame a machine that can stretch endlessly, like differentiation? |
| 06 | Operators | [The Four Pillars — Basic Theorems of Functional Analysis](06_four_pillars.ja.html) | Presentation class | What do the four theorems supporting infinite-dimensional spaces each guarantee? |
| 07 | Operators | [Approaching Blurrily — Weak Convergence and Reflexivity](07_weak_convergence.ja.html) | Group discussion | Where do endlessly oscillating functions approach when seen 'on average'? |
| 08 | Operators | [Treating Infinity Like Finite — Compact and Integral Operators](08_compact_operator.ja.html) | Calculation battle | 無限次元の機械のうち、行列のようにおとなしいものはどれでしょうか？ |
| 09 | Operators | [Eigenvalues in Infinite Dimensions — The Spectrum](09_spectrum.ja.html) | Presentation + Q&A | What happens when eigenvalues spread out into 'intervals' instead of staying as 'points'? |
| 10 | Applications | [You Can Still Be Fine Without Differentiating — Sobolev, Weak Solutions, and FEM](10_sobolev_fem.ja.html) | Group project | とがった頂点のある関数も「微分」し、コンピュータで方程式を解くには？ |
| 11 | Applications | [Finding the Minimum on a Function's Surface — Variational Methods and Convex Optimization](11_variational.ja.html) | Calculation battle | How do we find the smallest value by moving a "function" rather than a number? |
| 12 | Applications | [Machine Learning Engine — RKHS and Neural Operators](12_rkhs_operator.ja.html) | Presentation class | Why can kernel tricks and neural operators handle "infinite dimensions" with finite computation? |
| 13 | Applications | [The Grammar of the Universe — Quantum Mechanics and the Grand Map](13_quantum_grand_map.ja.html) | Pop quiz + graduation presentation | 量子力学の「状態」と「観測」は、なぜヒルベルト空間と作用素で書かれるのか？ |
| Final chapter | — | [Practice Room — Infinite-Dimensional Workshop Simulator](practice/index.ja.html) | Simulator | Sensor factory · Bridge design studio · Recommendation engine · Quantum lab, 12 missions |

## The flow of one chapter

1. Cover → key question → three lines for first-time visitors
2. **Today's infographic** — open the original infographic large and attach the 'how to read the infographic' order and the corrected points
3. **Revisit rooms you've already seen** — the Haru summary of ahnboat.xyz lab content in three lines
4. Characters · today's class · why we learn it · the big picture
5. 2–3 steps: the Professor's situation question → why this method / Haru's formula question → picture experiment → solution → quiz
6. AI judgment corner · TA showdown (judged by calculation) · summary · knowledge index · ontology·bibliographic package

## Structure

- `index.html`, `NN_*.html` — pages (no external libraries, only fonts are requested externally, no browser storage used)
- `assets/` — shared styles (`lab.css`), characters·glossary·quizzes·showdowns (`lab.js`), picture experiments (`widgets.js` ← `assets/src/w*.js`), character art (`sprites.js`), knowledge index·package (`js/kgx.js`)
- `content/` — per-chapter content data (`chNN.py`), shared series data (`common.py`: 13-chapter plan, rooms already seen, sources)
- `tools/build.py` — 조립 스크립트: `python3 tools/build.py --sprites <캐릭터 팩 폴더>` (캐릭터 팩: adminmrobo/ahnboat_lab_explainer `packs/character/character_pack`)
- `img/source/` — 20 original infographic sheets (provided by the user), `img/cover/` — covers (the placeholder cover switches automatically once one is supplied)
- `docs/IMG_specs.md` — cover art brief (high-resolution 16-bit RPG pixel art, white background), `docs/WORK_NOTES.md` — chapter layout·fact cards·verification notes
- `cover_manifest.json` — connecting file for the cover and ontology status dashboard

## Places that differ from the original

元の図解で定義が抜けていたり誤っていた箇所は、ページの「直す」ボックスで示し、`docs/WORK_NOTES.md` の事実カードにまとめました（20か所ほど）。例：02番の図解のノルムの性質リスト、06番の図解の sin(nx) の二階微分の計算、08番の図解のバナッハ＝アラオグル定理の名前、17番の図解の「常に無限次元」、18番の図解の KANO の説明（原論文 arXiv:2509.16825 と照合）。

---
文 · Ahn Sangsun (https://adminmrobo.github.io/who_am_i/who_am_i.html) · 株式会社M-Robo 代表
キャラクター画像は研究室のキャラクターパック（adminmrobo/fruitfly-lab-expressions）を使用しており、許可なく再利用することはできません。

---

<a id="uz"></a>

# Cheksiz oʻlchamli sinf — funksional tahlil va operatorlar

Matematikani asosiy kasb qilmagan kishilar uchun funksional tahlil boʻyicha tadqiqot xonasi sharhi. 20 varaqli infografika «The Blueprint of Infinite Dimensions: Applied Functional Analysis & Operator Theory» 13 bobga boʻlingan va har bob ahnboat.xyz tadqiqot xonasida allaqachon koʻrilgan mazmundan (koordinatalar, masofa, ichki koʻpaytma, yadro va h.k.) boshlanib bir pogʻonadan yuqoriga koʻtariladi. Asl infografika rasmlari qulay, shuning uchun har bob uchun kattalashtirilgan varaq va oʻzbekcha oʻqish tartibi qoʻshilgan.

- Oʻqituvchi: Doktor · Yordamchilar: Meva pashshasi tadqiqotchisi, AbaBot · Talabalar: stajyor Sia, stajyor Moa, yordamchi Haru, maxfiy X1·X2·X3
- 1조 「바나흐조」 시아·하루·X1 / 2조 「힐베르트조」 모아·X2·X3

**Bevosita ochish:** https://adminmrobo.github.io/functional_analysis_lab/index.uz.html (GitHub Pages yoqilganda ochiladi)

## Til

Bu seriya asl koreys tilida va 6 ta chet tilidagi nashrda mavjud.

- Tanlash usuli: sahifaning yuqori menyusidagi 🌐 til tanlash katakchasi yoki oʻng pastdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik oʻtish: koreys sahifasiga birinchi marta kirganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi nashrga oʻtiladi. Tarjima manzili orqali kirilsa, shu holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshilsa, oʻsha tilda darhol ochiladi.
- Tilli nashr fayllari `nom.til_kodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Bevosita ochish |
|---|---|---|
| 한국어 | `index.html` | [Bevosita ochish](https://adminmrobo.github.io/functional_analysis_lab/index.html) |
| English | `index.en.html` | [Bevosita ochish](https://adminmrobo.github.io/functional_analysis_lab/index.en.html) |
| 中文 | `index.zh.html` | [Bevosita ochish](https://adminmrobo.github.io/functional_analysis_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Bevosita ochish](https://adminmrobo.github.io/functional_analysis_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Bevosita ochish](https://adminmrobo.github.io/functional_analysis_lab/index.uz.html) |
| Русский | `index.ru.html` | [Bevosita ochish](https://adminmrobo.github.io/functional_analysis_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Bevosita ochish](https://adminmrobo.github.io/functional_analysis_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Mundarija

| Bob | Qism | Sarlavha | Dars shakli | Asosiy savol |
|---|---|---|---|---|
| 00 | — | [Kirish](index.uz.html) | Kirish | Bitta funksiyani «bitta nuqta» deb qarasak, nima yangi koʻrinadi? |
| 01 | Fazo | [Uzunlikni oʻlchaydigan turli oʻlchovlar — norma va Banax fazosi](01_norm_banach.uz.html) | Birinchi maʼruza + qisqa test | Funksiya kabi cheksiz koʻp sonlardan iborat narsaning «uzunligi»ni qanday oʻlchaymiz va nega «teshiksiz fazo» kerak? |
| 02 | Fazo | [Burchakni ham oʻlchaydigan fazo — ichki koʻpaytma va Gilbert fazosi](02_inner_hilbert.uz.html) | 1:1 munozara | Funksiyalar orasidagi «burchak» va «soya» nimani anglatadi? |
| 03 | Fazo | [Fazoni bitta songa aylantiradigan mashina — funksional va dual](03_functional_dual.uz.html) | Guruh loyihasi | Fazo elementini qabul qilib bitta ball beradigan mashinalar nega hammasi «biror vektor bilan ichki koʻpaytma» boʻladi? |
| 04 | Operator | [Fazoni koʻchiradigan mashina — chegaralangan operator](04_bounded_operator.uz.html) | Hisoblash bellashuvi | Funksiyani qabul qilib funksiya beradigan mashina «qancha choʻzishini» qanday oʻlchaymiz? |
| 05 | Operator | [Boshqarib boʻlmaydigan mashina — chegaralanmagan operator](05_unbounded_operator.uz.html) | Ijobiy-salbiy munozara | Hosila kabi cheksiz kattalashtira oladigan mashinani qanday jilovlaymiz? |
| 06 | Operator | [Toʻrt ustun — funksional tahlilning asosiy teoremalari](06_four_pillars.uz.html) | Taqdimot mashgʻuloti | Cheksiz o‘lchamli fazoni tutib turadigan to‘rt teorema har biri nimani kafolatlaydi? |
| 07 | Operator | [Xira yaqinlashish — kuchsiz yaqinlashish va refleksivlik](07_weak_convergence.uz.html) | Guruh munozarasi | Cheksiz tebranuvchi funksiya «oʻrtacha qarashda» qayerga intiladi? |
| 08 | Operator | [Cheksizni chekliydek — kompakt va integral operatorlar](08_compact_operator.uz.html) | Hisoblash bellashuvi | Cheksiz oʻlchamdagi mashinalar orasida matritsaga oʻxshab yumshoq boʻlganlari qaysilar? |
| 09 | Operator | [Cheksiz oʻlchamli xos qiymat — spektr](09_spectrum.uz.html) | Taqdimot + savol-javob | Xos qiymat «nuqta» emas, «oraliq»ga yoyilsa nima boʻladi? |
| 10 | Amaliy | [Hosilasiz ham boʻladi — Sobolev, kuchsiz yechim, FEM](10_sobolev_fem.uz.html) | Guruh loyihasi | Uchi o‘tkir funksiyani ham «differensiallash» va tenglamani kompyuterda yechish mumkinmi? |
| 11 | Amaliy | [Funksiya ustida eng kichik qiymatni topish — variatsiya va qavariq optimallashtirish](11_variational.uz.html) | Hisoblash bellashuvi | Son emas, «funksiya»ni siljitib eng kichik qiymatni qanday topamiz? |
| 12 | Amaliy | [Mashinaviy oʻqitish dvigateli — RKHS va neyron operatorlar](12_rkhs_operator.uz.html) | Taqdimot mashgʻuloti | Yadro hiylasi va neyron operatorlar «cheksiz o‘lcham»ni chekli hisoblash bilan qanday ishlaydi? |
| 13 | Amaliy | [Koinot grammatikasi — kvant mexanikasi va yaxlit xarita](13_quantum_grand_map.uz.html) | Qisqa test + bitiruv taqdimoti | Kvant mexanikasidagi «holat» va «kuzatuv» nega Hilbert fazosi va operatorlar bilan yoziladi? |
| Oxirgi bob | — | [Amaliyot mashgʻuloti — cheksiz oʻlchamli ustaxona simulyatori](practice/index.uz.html) | Simulyator | Sensor zavodi, koʻprik loyihalash xonasi, tavsiya dvigateli, kvant laboratoriyasi, 12 topshiriq |

## Bir bobning oqimi

1. Muqova → asosiy savol → yangi kelganlarga 3 qator
2. **Bugungi infografika** — asl infografikani katta qilib ochish, «infografikani oʻqish tartibi» va tuzatilgan joylar
3. **Oldin koʻrgan xonani qayta koʻrish** — ahnboat.xyz tadqiqot xonasi mazmuni Haru tomonidan 3 qatorda
4. Qahramonlar · bugungi dars · nega oʻrganamiz · katta rasm
5. 2–3 bosqich: Doktorning vaziyat savoli → nega shu usul / Haruning formula savoli → rasm tajribasi → yechim → test
6. AI hukm boʻlimi · yordamchilar bellashuvi (hisob bilan hal) · xulosa · bilimlar indeksi · ontologiya va bibliografiya toʻplami

## Tuzilma

- `index.html`, `NN_*.html` — sahifalar (tashqi kutubxona yoʻq, faqat shriftlar tashqaridan yuklanadi, brauzer saqlagichidan foydalanilmaydi)
- `assets/` — umumiy uslub (`lab.css`), qahramonlar·atamalar·test·bellashuv (`lab.js`), rasm tajribalari (`widgets.js` ← `assets/src/w*.js`), qahramon rasmlari (`sprites.js`), bilimlar indeksi·toʻplam (`js/kgx.js`)
- `content/` — boblar ma'lumoti (`chNN.py`), seriya umumiy ma'lumoti (`common.py`: 13 bob rejasi, oldin koʻrilgan xonalar, manbalar)
- `tools/build.py` — 조립 스크립트: `python3 tools/build.py --sprites <캐릭터 팩 폴더>` (캐릭터 팩: adminmrobo/ahnboat_lab_explainer `packs/character/character_pack`)
- `img/source/` — asl infografika 20 varaq (siz taqdim etgan), `img/cover/` — muqova (olinsa, zaxira muqova avtomatik almashadi)
- `docs/IMG_specs.md` — muqova rasmi koʻrsatmasi (yuqori aniqlikdagi 16-bit RPG piksel-art, oq fon), `docs/WORK_NOTES.md` — bob joylashuvi·faktlar kartasi·tekshiruv yozuvlari
- `cover_manifest.json` — muqova va ontologiya holati jadvali ulanishi

## Asl manbadan farqli joylar

Asl infografikalardagi ta'rif yetishmagan yoki noto'g'ri joylar sahifadagi «o'zgartiriladi» qutisi bilan belgilandi va `docs/WORK_NOTES.md` faktlar kartasiga yig'ildi (20 dan ortiq joy). Masalan: 02-infografikadagi norma xossalari ro'yxati, 06-infografikadagi sin(nx) ikki marta differensiallash hisobi, 08-infografikadagi Banach-Alaoglu teoremasi nomi, 17-infografikadagi «doim cheksiz o'lchamli», 18-infografikadagi KANO tavsifi (asl maqola arXiv:2509.16825 bilan solishtirildi).

---
Muallif — Ahn Sangsun (https://adminmrobo.github.io/who_am_i/who_am_i.html) · M-Robo kompaniyasi rahbari
Qahramon rasmlari laboratoriyaning qahramon to'plamidan (adminmrobo/fruitfly-lab-expressions) olingan bo'lib, ruxsatsiz qayta ishlatish mumkin emas.

---

<a id="ru"></a>

# Школа бесконечномерных пространств — функциональный анализ и операторы

Серия научных объяснений по функциональному анализу для тех, кто не учился на математика. 20 инфографик «The Blueprint of Infinite Dimensions: Applied Functional Analysis & Operator Theory» разделены на 13 глав, и в каждой мы начинаем с того, что уже разбирали в лаборатории ahnboat.xyz (координаты, расстояния, скалярное произведение, ядра и т. д.), и поднимаемся на шаг выше. Исходные инфографики наглядные, поэтому в каждой главе мы раскрываем их крупно и даём порядок чтения на русском.

- Преподаватель: доктор · Ассистенты: исследователь-дрозофила, АбаБот · Студенты: стажёрка Сия, стажёрка Моа, ассистентка Хару, секрет X1·X2·X3
- 1조 「바나흐조」 시아·하루·X1 / 2조 「힐베르트조」 모아·X2·X3

**Открыть сразу:** https://adminmrobo.github.io/functional_analysis_lab/index.ru.html (нужно включить GitHub Pages)

## Язык

Эту серию можно смотреть на корейском (оригинал) и на шести иностранных языках.

- Как выбрать: в верхнем меню выберите поле 🌐 Язык или нажмите баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, страница откроется в соответствующей языковой версии. Если вы зашли по адресу перевода, она откроется как есть.
- Добавьте к адресу `?lang=en` (например), чтобы сразу открыть нужный язык.
- Файлы языковых версий имеют вид `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/functional_analysis_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/functional_analysis_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/functional_analysis_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/functional_analysis_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/functional_analysis_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/functional_analysis_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/functional_analysis_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Оглавление

| Глава | Часть | Название | Формат занятия | Главный вопрос |
|---|---|---|---|---|
| 00 | — | [Вводная глава](index.ru.html) | Вводная глава | Что нового видно, если смотреть на функцию как на одну точку? |
| 01 | Пространство | [Несколько способов измерить длину — норма и банахово пространство](01_norm_banach.ru.html) | Первая лекция + короткий тест | Как измерить «длину» того, что состоит из бесконечно многих чисел, как функция, и зачем нужно «пространство без дыр»? |
| 02 | Пространство | [Пространство, где измеряются даже углы — скалярное произведение и гильбертово пространство](02_inner_hilbert.ru.html) | Дебаты 1:1 | Что такое «угол» и «тень» между функциями? |
| 03 | Пространство | [Машина, которая читает пространство как одно число — функционалы и двойственность](03_functional_dual.ru.html) | Групповой проект | Почему каждая машина, которая берёт элемент пространства и выдаёт одно число, есть «скалярное произведение с каким-то вектором»? |
| 04 | Операторы | [Машина, которая переносит пространство — ограниченные операторы](04_bounded_operator.ru.html) | Битва вычислений | Как измерить, во сколько раз машина, которая переводит функцию в функцию, растягивает? |
| 05 | Операторы | [Машина, которая вышла из-под контроля — неограниченные операторы](05_unbounded_operator.ru.html) | Дебаты «за и против» | Как укротить машину, которая может бесконечно растягиваться, как дифференцирование? |
| 06 | Операторы | [Четыре столпа — основные теоремы функционального анализа](06_four_pillars.ru.html) | Доклад | Какие гарантии дают четыре теоремы, на которых держатся бесконечномерные пространства? |
| 07 | Операторы | [Приближение размытым пятном — слабая сходимость и рефлексивность](07_weak_convergence.ru.html) | Групповая дискуссия | Как приближается функция, которая бесконечно колеблется, если смотреть «в среднем»? |
| 08 | Операторы | [Конечное в бесконечном — компактные и интегральные операторы](08_compact_operator.ru.html) | Битва вычислений | Среди машин бесконечной размерности какие ведут себя так послушно, как матрицы? |
| 09 | Операторы | [Собственные значения бесконечной размерности — спектр](09_spectrum.ru.html) | Доклад + вопросы | Что происходит, если собственные значения растекаются не в «точки», а в «отрезки»? |
| 10 | Приложения | [Даже без производной всё в порядке — Соболев, слабые решения, FEM](10_sobolev_fem.ru.html) | Групповой проект | Как «дифференцировать» функцию с острой вершиной и решать уравнение на компьютере? |
| 11 | Приложения | [Поиск минимума на поверхности функции — вариационное исчисление и выпуклая оптимизация](11_variational.ru.html) | Битва вычислений | Как найти минимум не чисел, а именно функций? |
| 12 | Приложения | [Движок машинного обучения — RKHS и нейронные операторы](12_rkhs_operator.ru.html) | Доклад | Почему трюк с ядром и нейронные операторы могут работать с «бесконечной размерностью» конечными вычислениями? |
| 13 | Приложения | [Грамматика вселенной — квантовая механика и общая карта](13_quantum_grand_map.ru.html) | Короткий тест + выпускной доклад | Почему «состояние» и «наблюдение» в квантовой механике записываются в гильбертовом пространстве и операторами? |
| Последняя глава | — | [Практикум — симулятор мастерских бесконечной размерности](practice/index.ru.html) | Симулятор | Фабрика датчиков · конструкторская мостов · рекомендательный движок · квантовая лаборатория, 12 миссий |

## Ход одной главы

1. Обложка → главный вопрос → три строки для тех, кто впервые здесь
2. **Сегодняшняя инфографика** — раскрытая исходная инфографика, «порядок чтения инфографики» и исправленные места
3. **Перечитать уже виденное** — сводка из лаборатории ahnboat.xyz в три строки от Хару
4. Персонажи · программа занятия · зачем это нужно · общая картина
5. 2–3 шага: вопрос доктора о ситуации → почему этот метод / вопрос Хару о формуле → опыт с рисунком → решение → тест
6. Раздел оценки ИИ · битва ассистентов (решает расчёт) · итоги · индекс знаний · пакет онтологии и библиографии

## Состав

- `index.html`, `NN_*.html` — страницы (без внешних библиотек, только шрифты загружаются извне, хранилище браузера не используется)
- `assets/` — общие стили (`lab.css`), персонажи, термины, викторины, битвы (`lab.js`), опыты с рисунками (`widgets.js` ← `assets/src/w*.js`), спрайты персонажей (`sprites.js`), индекс знаний и пакет (`js/kgx.js`)
- `content/` — данные по главам (`chNN.py`), общие данные серии (`common.py`: план 13 глав, уже виденное, источники)
- `tools/build.py` — 조립 스크립트: `python3 tools/build.py --sprites <캐릭터 팩 폴더>` (캐릭터 팩: adminmrobo/ahnboat_lab_explainer `packs/character/character_pack`)
- `img/source/` — 20 исходных инфографик (предоставлены пользователем), `img/cover/` — обложка (когда появится, заменит временную обложку автоматически)
- `docs/IMG_specs.md` — описание обложки (высококачественный пиксель-арт в стиле 16-бит RPG, белый фон), `docs/WORK_NOTES.md` — расположение глав, карточки фактов и журнал проверок
- `cover_manifest.json` — файл связи обложки и табло онтологии

## Места, отличающиеся от исходного материала

Там, где в исходной инфографике определение отсутствует или ошибочно, я отметил это на странице синим блоком «Меняем», а собрал на карточках фактов в `docs/WORK_NOTES.md` (около 20 мест). Например: список свойств норм в инфографике 02, двукратное дифференцирование sin(nx) в инфографике 06, название теоремы Банаха–Алаоглу в инфографике 08, «всегда бесконечномерное» в инфографике 17, описание KANO в инфографике 18 (сверено с оригинальной статьёй arXiv:2509.16825).

---
Текст — Ан Сансын (https://adminmrobo.github.io/who_am_i/who_am_i.html) · генеральный директор M-Robo
Изображения персонажей взяты из набора персонажей лаборатории (adminmrobo/fruitfly-lab-expressions) и не могут быть использованы повторно без разрешения.

---

<a id="vi"></a>

# Lớp học không gian vô hạn chiều — Giải tích hàm và toán tử

Loạt giải thích về giải tích hàm dành cho người không chuyên toán. Chúng tôi chia infographic 20 trang "The Blueprint of Infinite Dimensions: Applied Functional Analysis & Operator Theory" thành 13 chương, mỗi chương bắt đầu từ những nội dung đã được phòng thí nghiệm ahnboat.xyz xử lý (tọa độ, khoảng cách, tích trong, nhân…) rồi đi lên từng bước. Infographic gốc vẽ rất trực quan nên mỗi chương đều mở to và kèm thứ tự đọc bằng tiếng Việt.

- Giáo viên: Tiến sĩ · Trợ giảng: Nhà nghiên cứu Ruồi giấm, AbaBot · Học viên: Thực tập sinh Sia, Thực tập sinh Moa, trợ lý Haru, Bí mật X1·X2·X3
- 1조 「바나흐조」 시아·하루·X1 / 2조 「힐베르트조」 모아·X2·X3

**Xem ngay:** https://adminmrobo.github.io/functional_analysis_lab/index.vi.html (cần bật GitHub Pages để mở)

## Ngôn ngữ

Loạt bài này có bản tiếng Hàn gốc và 6 bản ngoại ngữ.

- Cách chọn: chọn trong hộp 🌐 Ngôn ngữ trên thanh menu cùng cuối trang, hoặc biểu ngữ 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự động chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt được hỗ trợ thì tự chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/functional_analysis_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/functional_analysis_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/functional_analysis_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/functional_analysis_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/functional_analysis_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/functional_analysis_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/functional_analysis_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Mục lục

| Chương | Phần | Tiêu đề | Hình thức học | Câu hỏi cốt lõi |
|---|---|---|---|---|
| 00 | — | [Định hướng](index.vi.html) | Định hướng | Nếu coi một hàm là "một điểm", điều gì mới hiện ra? |
| 01 | Không gian | [Nhiều thước đo độ dài — chuẩn và không gian Banach](01_norm_banach.vi.html) | Bài giảng mở đầu + kiểm tra ngắn | Làm sao đo "độ dài" của thứ gồm vô số con số như hàm số, và vì sao cần "không gian không có lỗ hổng"? |
| 02 | Không gian | [Không gian đo cả góc — tích trong và không gian Hilbert](02_inner_hilbert.vi.html) | Tranh luận 1:1 | 'Góc' và 'bóng' giữa các hàm có nghĩa là gì? |
| 03 | Không gian | [Cỗ máy đọc không gian thành một con số — phiếm hàm và đối ngẫu](03_functional_dual.vi.html) | Bài tập nhóm | Vì sao máy nhận một phần tử của không gian và cho ra một điểm số đều là "tích vô hướng với một vector nào đó"? |
| 04 | Toán tử | [Cỗ máy di chuyển không gian — toán tử bị chặn](04_bounded_operator.vi.html) | Đấu tính toán | Khi một máy nhận hàm và cho ra hàm, làm sao đo nó "giãn ra bao nhiêu"? |
| 05 | Toán tử | [Cỗ máy phát điên — toán tử không bị chặn](05_unbounded_operator.vi.html) | Tranh luận thuận–nghịch | Cỗ máy có thể kéo giãn vô hạn như đạo hàm thì làm sao thuần hóa? |
| 06 | Toán tử | [Bốn trụ cột — các định lý nền tảng của giải tích hàm](06_four_pillars.vi.html) | Thuyết trình | What do the four theorems that support infinite-dimensional spaces each guarantee? |
| 07 | Toán tử | [Tiến lại gần trong mờ — hội tụ yếu và tính phản xạ](07_weak_convergence.vi.html) | Tranh luận nhóm | Where do endlessly oscillating functions approach when viewed "on average"? |
| 08 | Toán tử | [Hữu hạn hóa vô hạn — toán tử compact và tích phân](08_compact_operator.vi.html) | Đấu tính toán | Trong số các cỗ máy vô hạn chiều, cái nào hiền lành như ma trận? |
| 09 | Toán tử | [Trị riêng trong không gian vô hạn chiều — phổ](09_spectrum.vi.html) | Thuyết trình + hỏi đáp | Nếu trị riêng lan ra thành "khoảng" thay vì "điểm" thì chuyện gì xảy ra? |
| 10 | Ứng dụng | [Không đạo hàm được cũng không sao — Sobolev, yếu và FEM](10_sobolev_fem.vi.html) | Bài tập nhóm | Làm sao lấy đạo hàm của hàm có góc nhọn, và giải phương trình bằng máy tính thế nào? |
| 11 | Ứng dụng | [Tìm giá trị nhỏ nhất trên mặt hàm số — biến phân và tối ưu lồi](11_variational.vi.html) | Đấu tính toán | Làm sao tìm giá trị nhỏ nhất khi ta phải di chuyển «hàm» thay vì «số»? |
| 12 | Ứng dụng | [Động cơ học máy — RKHS và toán tử thần kinh](12_rkhs_operator.vi.html) | Thuyết trình | Tại sao thủ thuật hạt nhân và toán tử nơ-ron có thể xử lý «vô hạn chiều» bằng phép tính hữu hạn? |
| 13 | Ứng dụng | [Ngữ pháp vũ trụ — cơ học lượng tử và bản đồ tổng hợp](13_quantum_grand_map.vi.html) | Kiểm tra ngắn + thuyết trình tốt nghiệp | Vì sao "trạng thái" và "quan sát" của cơ học lượng tử được viết bằng không gian Hilbert và toán tử? |
| Chương cuối | — | [Sân tập thực hành — Mô phỏng xưởng không gian vô hạn chiều](practice/index.vi.html) | Mô phỏng | Nhà máy cảm biến · Phòng thiết kế cầu · Động cơ gợi ý · Phòng thí nghiệm lượng tử, 12 nhiệm vụ |

## Mạch của một chương

1. Trang bìa → câu hỏi cốt lõi → 3 dòng cho người mới
2. **Infographic hôm nay** — mở lớn infographic gốc, kèm "thứ tự đọc infographic" và phần đã sửa
3. **Xem lại những phòng đã học** — tóm tắt nội dung đã có trên phòng thí nghiệm ahnboat.xyz trong 3 dòng của Haru
4. Nhân vật · Bài học hôm nay · Vì sao học · Bức tranh lớn
5. 2–3 bước: câu hỏi tình huống của tiến sĩ → vì sao phương pháp này / câu hỏi công thức của Haru → thí nghiệm hình → lời giải → câu đố
6. Góc phán đoán AI · Đấu trợ giảng (quyết bằng tính toán) · Tổng kết · Chỉ mục tri thức · Gói bản thể học·thư mục

## Cấu trúc

- `index.html`, `NN_*.html` — các trang (không có thư viện ngoài, chỉ tải phông chữ từ bên ngoài, không dùng bộ nhớ trình duyệt)
- `assets/` — kiểu dáng chung (`lab.css`), nhân vật·thuật ngữ·câu đố·đấu (`lab.js`), thí nghiệm hình (`widgets.js` ← `assets/src/w*.js`), hình nhân vật (`sprites.js`), chỉ mục tri thức·gói (`js/kgx.js`)
- `content/` — dữ liệu nội dung từng chương (`chNN.py`), dữ liệu chung cả loạt (`common.py`: kế hoạch 13 chương, các phòng đã xem, nguồn)
- `tools/build.py` — 조립 스크립트: `python3 tools/build.py --sprites <캐릭터 팩 폴더>` (캐릭터 팩: adminmrobo/ahnboat_lab_explainer `packs/character/character_pack`)
- `img/source/` — 20 infographic gốc (người dùng cung cấp), `img/cover/` — ảnh bìa (khi có ảnh thật, ảnh bìa tạm sẽ tự đổi)
- `docs/IMG_specs.md` — chỉ dẫn vẽ ảnh bìa (pixel art RPG 16-bit độ phân giải cao, nền trắng), `docs/WORK_NOTES.md` — sắp xếp chương·thẻ dữ kiện·ghi chép kiểm tra
- `cover_manifest.json` — tệp liên kết bảng trạng thái ảnh bìa·gói bản thể học

## Điểm khác với infographic gốc

Trong các infographic gốc, những chỗ thiếu hoặc sai định nghĩa được đánh dấu bằng hộp "Sửa" trên trang và tổng hợp trong các thẻ dữ kiện của `docs/WORK_NOTES.md` (khoảng 20 chỗ). Ví dụ: danh sách tính chất chuẩn trong infographic 02, phép tính đạo hàm bậc hai của sin(nx) trong infographic 06, tên định lý Banach-Alaoglu trong infographic 08, "luôn là vô hạn chiều" trong infographic 17, và phần giải thích KANO trong infographic 18 (đối chiếu với bài báo gốc arXiv:2509.16825).

---
Tác giả · Ahn Sangsun (https://adminmrobo.github.io/who_am_i/who_am_i.html) · Giám đốc điều hành M-Robo
Hình nhân vật dùng bộ nhân vật của phòng thí nghiệm (adminmrobo/fruitfly-lab-expressions) và không được phép tái sử dụng khi chưa có sự đồng ý.
