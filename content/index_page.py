"""오리엔테이션(00장 · 목차) 페이지 조립"""
import os, json

FORMAT_NOTE = {
    '첫 강의': '박사의 짧은 강의 뒤 퀴즈로 점검',
    '1:1 토론': '두 수강생이 찬반을 맡아 맞붙고, 조교가 근거를 점검',
    '조별 과제': '바나흐조·힐베르트조가 같은 과제를 다른 방법으로 풀어 비교',
    '계산배틀': '조교 둘이 숫자로 승부, 수강생은 손계산으로 검산',
    '찬반 토론': '한 주장을 두고 두 조가 찬성·반대를 맡아 토론',
    '발표': '한 조가 발표하고 다른 조가 질문',
    '조별 토론': '조마다 한 가지 주장을 맡아 토론 후 결론 정리',
    '쪽지시험': '마지막 장에서 전체를 묻는 쪽지시험과 졸업 발표',
}


def build(B, chs):
    esc, img, says, rich = B.esc, B.img, B.says, B.rich
    from common import PLAN, PARTS, PART_NOTE, BRIDGE, GROUP_NOTE
    built = {c['no']: c for c in chs}
    B.GLOSS = {'함수해석학': '함수를 「점 하나」로 보고, 함수들이 모인 공간의 길이·각도·수렴과 그 위의 기계(연산자)를 연구하는 수학.',
               '연산자': '함수(또는 벡터)를 받아 다른 함수(벡터)를 내는 기계. 행렬을 무한 차원으로 넓힌 것.',
               '무한 차원': '좌표가 끝없이 많은 공간. 함수 하나는 「모든 x에서의 값」이라는 끝없이 많은 좌표를 가진다.'}
    o = [B.head(B.SERIES + ' · 오리엔테이션', '함수 하나를 점 하나로 보는 수학, 함수해석학을 13장으로. 박사 선생님과 두 조교, 수강생 6명이 함께하는 연구실 해설 시리즈.')]
    o.append('<nav class="top" aria-label="목차"><a class="logo" href="index.html">무한 차원 교실</a><a href="#three">3줄 요약</a><a href="#idea">핵심 생각</a><a href="#cast">등장인물</a><a href="#parts">세 부</a><a href="#rooms">이미 본 방</a><a href="#toc">목차</a><a href="#how">수업 방식</a></nav><div id="prog"></div>')
    o.append(B.cover_html('cover_00', '무한 차원 교실', '오리엔테이션 · 00', '함수해석학과 연산자 — 13장 + 실전 연습장', '무한 차원 교실 표지 — 박사, 조교 둘, 수강생 여섯이 파동 그림이 펼쳐진 설계도 앞에 모인 강의실'))
    o.append('''<header class="hero"><div class="wrap"><div class="kicker">연구실 해설 시리즈 · 함수해석학 입문 · 수학을 전공하지 않은 분을 위한 수업</div><h1>무한 차원 교실 — 함수해석학과 연산자</h1>
<p class="q">핵심 질문 — 함수 하나를 「점 하나」로 보면, 무엇이 새로 보일까?</p>
<p>좌표 첫걸음에서 「점 = 숫자 묶음」이라는 약속을 배웠어요. 숫자를 3개, 100개, 그리고 끝없이 많이 묶으면 그 묶음은 곡선, 곧 함수가 됩니다. [[함수해석학]]은 그렇게 함수를 점 하나로 놓고, 길이·각도·가까워짐을 재고, 함수를 함수로 옮기는 기계([[연산자]])를 다루는 수학이에요. 이 시리즈는 인포그래픽 20장에 담긴 내용을 13장으로 나눠, 연구실에서 이미 다룬 쉬운 내용부터 한 단계씩 올라갑니다.</p>
<div class="kpis"><div class="kpi g"><b>13장</b><span>장마다 개념 2~3단계</span></div><div class="kpi m"><b>3부</b><span>공간 · 연산자 · 응용</span></div><div class="kpi a"><b>20장</b><span>원자료 인포그래픽을 크게 펴 놓고 읽기</span></div><div class="kpi r"><b>장마다</b><span>「이미 본 방」에서 출발</span></div></div>''' + says([
        ('doc', 'front', '안녕하세요, 이 교실의 선생님 박사입니다. 수학을 전공하지 않았어도 괜찮아요. 우리가 쓰는 도구는 「자」, 「각도기」, 「기계」 세 가지뿐이에요.'),
        ('moa', 'cheer', '저희 수강생 6명이 먼저 헤매 볼게요. 같이 가요!')]) + '</div></header>')
    o.append('''<div class="wrap"><div class="three" id="three"><h2>처음 오신 분께 — 이 시리즈를 3줄로</h2><ol>
<li><b>무엇을:</b> 함수를 점 하나로 보는 공간(바나흐·힐베르트·소볼레프)과, 그 공간 위의 기계(연산자)를 그림과 실험으로 배웁니다.</li>
<li><b>왜 중요한가:</b> 머신러닝의 커널과 신경 연산자, 공학의 유한요소법(FEM), 양자역학이 모두 이 언어로 쓰여 있어요. 원자료 마지막 인포그래픽의 말대로 「현대 수학·계산·물리의 문법」입니다.</li>
<li><b>생활·현장에서는:</b> 「오차가 작다」를 어떤 자로 쟀는지, 반복 계산이 정말 어딘가에 도착하는지, AI가 낸 답의 전제가 맞는지 판단하는 힘이 됩니다.</li></ol>
<p class="note">장마다 25분 안팎이에요. 인포그래픽 그림은 크게 펴 두었으니 영어를 다 읽지 않아도 됩니다. 밑줄 친 말을 누르면 뜻이 나와요.</p></div></div>''')
    # 핵심 생각 — 인포그래픽 01 + 숫자 묶음 실험
    o.append('''<section class="level" id="idea"><div class="wrap"><h2>핵심 생각 하나 — 함수 하나 = 점 하나</h2>
<p>원자료 첫 인포그래픽의 왼쪽에는 익숙한 3차원 화살표가, 오른쪽에는 출렁이는 곡선 다발이 있어요. 가운데 화살표는 「유한한 벡터에서 함수의 공간으로 넘어간다」는 뜻이에요. 아래 실험에서 함수 값을 몇 개 뽑아 숫자 묶음으로 적어 보세요.</p>
<figure class="slidefig" id="slide01"><div class="ihead"><span>오늘의 인포그래픽 · 원자료 01번 (영어)</span><b>무한 차원의 설계도 — 응용 함수해석학과 연산자 이론</b></div>
<a href="img/source/src01.webp" target="_blank" rel="noopener"><img loading="lazy" src="img/source/src01.webp" width="1440" height="803" alt="왼쪽 3차원 좌표의 화살표에서 오른쪽 함수 곡선 다발로 넘어가는 그림과 세 상자(전환, 핵심 틀, 응용)"></a>
<figcaption><b>인포그래픽 읽는 순서</b><ol><li><b>① 왼쪽 그림</b> — x, y, z 축 위의 화살표 OP. 숫자 세 개로 된 점(벡터)이에요. 좌표 첫걸음에서 본 세계.</li>
<li><b>② 가운데 화살표</b> — 「유한한 좌표」에서 「끝없이 많은 좌표」로 넘어간다는 표시.</li>
<li><b>③ 오른쪽 그림</b> — 곡선 하나하나가 함수 공간의 점이에요. f ∈ L²[a, b]는 「f는 L² 공간의 원소」라는 뜻(01~02장).</li>
<li><b>④ 아래 세 상자</b> — 전환(함수 하나를 계산하던 데서 함수들의 공간을 분석하는 데로), 핵심 틀(대수 + 위상), 응용(물리·편미분방정식·머신러닝). 이 시리즈의 1부·2부·3부와 같아요.</li></ol>
<p class="note">원자료 오른쪽 그림의 몇몇 글자(적분 기호 아래 식 등)는 그림 생성 과정에서 흐트러진 장식이에요. 뜻을 읽지 않아도 됩니다.</p></figcaption></figure>
<div class="panel"><div class="ptitle">숫자 묶음 실험 — 함수 값을 n개 뽑으면 n차원 공간의 점</div><div data-w="sample" data-o="{&quot;n&quot;: 3}"></div></div>
''' + says([('robo', 'calc', '숫자 3개면 3차원, 160개면 160차원! 그럼 함수는 몇 차원이에요?'), ('fly', 'magnify', '값을 뽑을 x가 끝이 없으니까, 끝없는 차원. 그래서 이름이 「무한 차원 교실」이야.'),
              ('doc', 'board', '맞아요. 앞으로 「함수 공간의 점」이라는 말이 나오면 이 막대 묶음을 떠올리세요.')]) + '</div></section>')
    castl = ''.join('<div>%s<div><span class="role">%s</span><b>%s</b><span>%s</span></div></div>' % (img(w, B.PEOPLE[w][2], cls=''), esc(B.PEOPLE[w][1]), esc(B.PEOPLE[w][0]), esc(B.PEOPLE[w][3]))
                    for w in ['doc', 'fly', 'robo', 'sia', 'moa', 'asst', 'x1', 'x2', 'x3'])
    o.append(f'''<section class="level" id="cast"><div class="wrap"><h2>등장인물 — 선생님 1명, 조교 2명, 수강생 6명</h2><div class="cast">{castl}</div>
{B.groups_html()}<p class="note">{esc(GROUP_NOTE)}</p></div></section>''')
    # 세 부
    parts = []
    for p in (1, 2, 3):
        items = ''.join('<li>%s</li>' % (('<a href="%s.html">%02d %s</a>' % (r[1], r[0], esc(r[2]))) if r[0] in built else '%02d %s <span class="note">(준비 중)</span>' % (r[0], esc(r[2]))) for r in PLAN if r[5] == p)
        parts.append('<div><b>%s</b><p>%s</p><ul>%s</ul></div>' % (esc(PARTS[p]), esc(PART_NOTE[p]), items))
    o.append('''<section class="level" id="parts"><div class="wrap"><h2>세 부 — 이 시리즈의 큰 그림</h2>
<p>원자료 마지막 인포그래픽은 전체를 한 장의 흐름도로 정리했어요. 숫자 묶음(ℝⁿ)에서 바나흐 공간, 힐베르트 공간으로 내려오고, 그 위의 연산자를 거쳐 세 현장(편미분방정식·머신러닝·양자물리)으로 갈라집니다. 이 시리즈의 세 부가 그 흐름을 그대로 따라가요.</p>
<div class="steps">''' + ''.join(parts) + '''</div>
<figure class="slidefig" id="slide20"><div class="ihead"><span>미리 보는 인포그래픽 · 원자료 20번 (영어)</span><b>결론 — 하나로 잇는 틀</b></div>
<a href="img/source/src20.webp" target="_blank" rel="noopener"><img loading="lazy" src="img/source/src20.webp" width="1440" height="803" alt="ℝⁿ에서 바나흐 공간, 힐베르트 공간, 유계·스펙트럼 연산자를 거쳐 PDE(FEM), 머신러닝(RKHS), 양자물리로 갈라지는 흐름도"></a>
<figcaption><b>인포그래픽 읽는 순서</b><ol><li><b>① 맨 위 문장</b> — 함수해석학은 추상적인 일반화가 아니라 현대 수학·계산·물리의 바탕 문법이라는 주장.</li>
<li><b>② 가운데 흐름</b> — ℝⁿ → 바나흐 공간 → 힐베르트 공간 → 유계·스펙트럼 연산자. 1부와 2부의 길이에요.</li>
<li><b>③ 아래 세 갈래</b> — PDE(FEM, 10장), 머신러닝(RKHS, 12장), 양자물리(13장). 3부의 길이에요.</li>
<li><b>④ 맨 아래 세 상자</b> — 공간(완비성 보장), 연산자(무한 차원 대상이 움직이는 규칙), 현실(계산 가능한 알고리즘으로 옮기기).</li></ol>
<p class="note">13장에서 이 그림을 다시 펴고, 배운 것으로 빈 곳을 채우는 졸업 발표를 해요.</p></figcaption></figure>
</div></section>''')
    # 이미 본 방 지도
    seen = []
    for r in PLAN:
        c = built.get(r[0])
        keys = (c.get('bridge') if c else None) or PLANNED_BRIDGE.get(r[0], [])
        links = ' · '.join('<a href="%s" target="_blank" rel="noopener">%s</a>' % (esc(BRIDGE[k]['url']), esc(BRIDGE[k]['title'].split(' — ')[0])) for k in keys)
        seen.append('<tr><td>%02d</td><td>%s</td><td>%s</td></tr>' % (r[0], esc(r[2].split(' — ')[0]), links))
    o.append('''<section class="level" id="rooms"><div class="wrap"><h2>이미 본 방 — 장마다 아는 데서 출발해요</h2>
<p>각 장은 ahnboat.xyz 연구실에 먼저 올라간 콘텐츠를 「이미 본 방」으로 정하고, 하루가 세 줄로 다시 정리한 뒤 새 개념으로 올라가요. 그 방을 아직 안 봤어도 세 줄 정리만으로 충분합니다.</p>
<div class="tw"><table class="tb"><thead><tr><th>장</th><th>이번 장</th><th>먼저 다시 보는 방</th></tr></thead><tbody>''' + ''.join(seen) + '''</tbody></table></div>
''' + says([('asst', 'report', '저는 장마다 맨 앞에서 「이미 본 방」 세 줄 정리를 맡아요. 어려우면 그 방으로 돌아가도 돼요!')]) + '</div></section>')
    cards = []
    for r in PLAN:
        c = built.get(r[0])
        lvl = B.STARS[B.LEVEL[r[0]]].split(' ')[0]
        track = ' <span class="track basic">기본</span>' if r[0] in B.BASIC else ' <span class="track adv">심화</span>'
        if c:
            cards.append('<a href="%s.html"><span class="n">%02d · %s · %s · 약 %d분%s</span><b>%s</b><span>%s</span><span class="fmt">%s</span></a>' % (
                r[1], r[0], esc(PARTS[r[5]]), lvl, B.MINUTES[r[0]], track, esc(r[2]), esc(r[3]), esc(r[4])))
        else:
            cards.append('<a class="soon" aria-disabled="true"><span class="n">%02d · %s · 준비 중</span><b>%s</b><span>%s</span><span class="fmt">%s</span></a>' % (
                r[0], esc(PARTS[r[5]]), esc(r[2]), esc(r[3]), esc(r[4])))
    pr = os.path.exists(os.path.join(B.ROOT, 'content', 'practice_page.py'))
    cards.append('<a %s><span class="n">마지막 장 · %s</span><b>실전 연습장 — 무한 차원 공방 시뮬레이터</b><span>센서 공장, 다리 설계실, 추천 엔진, 양자 실험실을 운영해 보며 배운 것을 써 봐요.</span><span class="fmt">시뮬레이터</span></a>' % (('href="practice/index.html"', '네 공방 · 미션 12개') if pr else ('class="soon" aria-disabled="true"', '준비 중')))
    o.append('<section class="level" id="toc"><div class="wrap"><h2>목차 — 13장 + 실전 연습장</h2><div class="toc">%s</div></div></section>' % ''.join(cards))
    rows = ''.join('<tr><td>%s</td><td>%s</td><td>%s</td></tr>' % (esc(k), esc(v), ', '.join('%02d' % r[0] for r in PLAN if k in r[4])) for k, v in FORMAT_NOTE.items())
    o.append(f'''<section class="level" id="how"><div class="wrap"><h2>수업 방식 — 장마다 다른 수업</h2>
<div class="tw"><table class="tb"><thead><tr><th>형식</th><th>어떻게 하나</th><th>나오는 장</th></tr></thead><tbody>{rows}</tbody></table></div>
<h3>한 장의 흐름</h3><div class="steps"><div><b class="n">1</b><b>3줄 요약 · 오늘의 인포그래픽 · 이미 본 방</b><p>무엇을·왜·어디에 쓰는지 보고, 원자료 인포그래픽을 크게 펴서 읽는 순서를 잡은 뒤, 아는 데서 출발해요.</p></div>
<div><b class="n">2</b><b>단계 2~3개</b><p>박사의 상황 질문 → 왜 이 방법 / 하루의 수식 질문 → 그림 실험 → 풀이 → 퀴즈.</p></div>
<div><b class="n">3</b><b>AI 판단 · 조교 대결 · 정리</b><p>AI 답의 오류 찾기, 계산으로 가리는 조교 대결, 한눈에 보는 정리표.</p></div></div>
{says([('fly', 'magnify', '원자료 인포그래픽에서 틀린 곳을 찾으면 「바꾼다」 상자로 표시해 뒀어. 원자료도 의심하면서 읽자고.'), ('robo', 'coin', '계산은 저한테 맡기세요! …물론 조교 대결에서 가끔 틀리지만요.')])}</div></section>''')
    first = (chs[0]['slug'] + '.html', '%02d %s' % (chs[0]['no'], chs[0]['title'])) if chs else None
    o.append(B.footer_html(None, first, '<p class="note">원자료: 사용자가 제공한 함수해석학 인포그래픽 20장 「The Blueprint of Infinite Dimensions」(작성자 확인 필요). 이 시리즈의 숫자 예시는 모두 설명용 예시값입니다.</p>'))
    o.append(B.foot_scripts(kg=False))
    open(os.path.join(B.ROOT, 'index.html'), 'w', encoding='utf-8').write('\n'.join(o))
    print('built index')


# 아직 쓰지 않은 장의 「이미 본 방」 계획 (장을 쓰면 장 파일의 bridge가 우선)
PLANNED_BRIDGE = {1: ['distance', 'polygon_series'], 2: ['euclid_room', 'hilbert_room'], 3: ['vector_db'], 4: ['hello_space', 'math_dict'],
                  5: ['nabla'], 6: ['topology'], 7: ['topology'], 8: ['math_dict'], 9: ['unsup', 'math_dict'], 10: ['opt3d'],
                  11: ['opt_compass', 'lagrange', 'lag_ham'], 12: ['kernel_svm', 'perceptron'], 13: ['minkowski', 'hilbert_room']}
