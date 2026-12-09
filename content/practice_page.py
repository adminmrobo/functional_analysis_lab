"""마지막 장 · 실전 연습장 조립 — 무한 차원 공방 시뮬레이터"""
import os


def build(B, chs):
    B.USED.update({('doc', 'judge'), ('doc', 'think'), ('asst', 'report'), ('fly', 'magnify'), ('robo', 'calc'), ('doc', 'front'), ('moa', 'cheer')})
    o = [B.head('마지막 장 · 실전 연습장 — ' + B.SERIES, '센서 공장, 다리 설계실, 추천 엔진, 양자 실험실을 운영하며 함수해석학 개념을 써 보는 시뮬레이터.', depth=1, og='../img/og/og_practice.webp')]
    o.append('<nav class="top" aria-label="실전 연습장 목차"><a class="logo" href="../index.html">무한 차원 교실</a><a href="#sim">공방</a><a href="#wrap">마무리</a><a href="../13_quantum_grand_map.html">13장 졸업 발표</a></nav><div id="prog"></div>')
    o.append(B.cover_html('cover_practice', '무한 차원 공방 시뮬레이터', '마지막 장 · 실전 연습장', '센서 공장 · 다리 설계실 · 추천 엔진 · 양자 실험실', '실전 연습장 표지 — 네 공방 간판 앞의 박사와 수강생들', up='../'))
    o.append('<header class="hero"><div class="wrap"><div class="kicker">마지막 장 · 실전 연습장</div><h1>무한 차원 공방 시뮬레이터</h1>'
             '<p class="q">핵심 질문 — 배운 개념으로 가상 공방의 결정을 내리면, 숫자가 어떻게 달라질까?</p>'
             '<p>공방 네 곳을 탭으로 골라 운영해 보세요. 초록 상자는 환경(고객·시료처럼 내가 못 바꾸는 조건), 파란 상자는 내 결정이에요. 성적표·그래프·캐릭터 대사가 바로 바뀌고, 미션 3개는 조작한 뒤에 자동으로 판정돼요. 주소 끝에 #sensor, #bridge, #recommend, #quantum을 붙이면 그 공방이 바로 열려요.</p>'
             + B.says([('doc', 'front', '마지막 장은 실습입니다. 정답은 계산이 판정해요. 공방마다 미션 세 개, 모두 열두 개!'), ('moa', 'cheer', '네 공방 다 운영해 볼래요!')]) + '</div></header>')
    o.append('<section class="level" style="padding-top:24px"><div class="wrap" id="sim"></div></section>')
    o.append('''<section class="level" id="wrap"><div class="wrap"><h2>마무리 — 네 공방이 함께 묻는 질문</h2>
<p>네 공방은 모두 「무엇으로 재느냐(자)와 얼마나 잘게 보느냐(차원)가 결론을 바꾼다」는 같은 질문을 던져요. 센서 공장에서는 노름의 선택이 불량 판정을, 다리 설계실에서는 조각 수가 오차와 비용을, 추천 엔진에서는 커널 폭과 정규화가 과적합을, 양자 실험실에서는 측정 횟수가 추정 정확도를 바꿨어요. 숫자를 믿기 전에 그 숫자를 만든 자와 조건을 먼저 묻는 것 — 이것이 이 시리즈가 말하는 「AI와 계산 결과를 판단하는 힘」이에요.</p>
<div class="lim"><b>모형의 한계</b> — 공방의 숫자(오차 기준, 요소 단가, 데이터, 샷 비용)는 모두 교육용 예시값이에요. 실제 품질 관리·구조 설계·추천 시스템·양자 실험에는 훨씬 많은 조건이 붙어요. 이 페이지의 결과는 경영·투자·설계 권고가 아닙니다.</div>
</div></section>''')
    o.append(B.footer_html(('../13_quantum_grand_map.html', '13 우주의 문법 — 양자역학과 통합 지도'), ('../index.html', '오리엔테이션으로'), '').replace('href="13_', 'href="../13_'))
    o.append('<script src="../assets/sprites.js"></script><script src="../assets/widgets.js"></script><script src="../assets/lab.js"></script><script src="../assets/practice.js"></script></body></html>')
    os.makedirs(os.path.join(B.ROOT, 'practice'), exist_ok=True)
    open(os.path.join(B.ROOT, 'practice', 'index.html'), 'w', encoding='utf-8').write('\n'.join(o))
    print('built practice')
