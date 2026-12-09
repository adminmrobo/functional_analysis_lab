# 시리즈 공용 데이터 — 무한 차원 교실 (함수해석학과 연산자)
SERIES = '무한 차원 교실 — 함수해석학과 연산자'
SITE = 'https://adminmrobo.github.io/functional_analysis_lab/'
AUTHOR = {'name': '안상선', 'en': 'Ahn Sangsun', 'site': 'https://adminmrobo.github.io/who_am_i/who_am_i.html', 'org': '(주)M-Robo 대표'}

# who: (이름, 이 시리즈의 자리, 기본 표정, 한 줄 소개)
PEOPLE = {
    'doc': ('박사', '선생님', 'front', '목소리는 크지만 판단은 계산대로. 막히는 곳에서 꼭 멈춰 줍니다.'),
    'fly': ('초파리 연구원', '조교 (의심 담당)', 'magnify', '작지만 날카롭다. "정말 그래?" 하고 반례를 찾아옵니다.'),
    'robo': ('주판봇', '조교 (확신 담당)', 'calc', '큰 숫자와 빠른 계산을 좋아한다. 가끔 너무 빨리 확신합니다.'),
    'sia': ('인턴 시아', '수강생 · 1조', 'e13', '조용하고 꼼꼼한 정리 담당. 그림을 보면 먼저 줄을 긋는다.'),
    'moa': ('인턴 모아', '수강생 · 2조', 'e13', '상냥하고 잘 웃는다. 발표와 응원 목소리가 제일 크다.'),
    'asst': ('조수 하루', '수강생 · 1조', 'e13', '수식이 나오면 손을 번쩍 드는 질문 담당. 처음 오신 분의 눈높이.'),
    'x1': ('미공개 X1', '수강생 · 1조', 'e13', '정체는 비밀. 짧고 엉뚱한 질문을 던진다.'),
    'x2': ('미공개 X2', '수강생 · 2조', 'e13', '정체는 비밀. 조용히 그림을 그려 온다.'),
    'x3': ('미공개 X3', '수강생 · 2조', 'e13', '정체는 비밀. 숫자 세기를 좋아한다.'),
}

# 조 이름: 바나흐 공간(자만 있음) vs 힐베르트 공간(자와 각도기)
GROUPS = [
    ('1조 「바나흐조」', ['sia', 'asst', 'x1']),
    ('2조 「힐베르트조」', ['moa', 'x2', 'x3']),
]
GROUP_NOTE = '조 이름은 이 시리즈의 두 주인공 공간에서 왔어요. 바나흐 공간은 「길이를 재는 자」만 있는 공간, 힐베르트 공간은 자에 「각도기」까지 있는 공간입니다.'

# 13장 계획: (장, 슬러그, 제목, 핵심 질문, 수업 형식, 부, 원자료 장표 번호)
PLAN = [
    (1, '01_norm_banach', '길이를 재는 여러 자 — 노름과 바나흐 공간', '함수처럼 끝없이 많은 숫자로 된 것의 「길이」는 어떻게 재고, 왜 「구멍 없는 공간」이 필요할까?', '첫 강의 + 쪽지시험', 1, [2]),
    (2, '02_inner_hilbert', '각도까지 재는 공간 — 내적과 힐베르트 공간', '함수와 함수 사이의 「각도」와 「그림자」는 무슨 뜻일까?', '1:1 토론', 1, [3]),
    (3, '03_functional_dual', '공간을 숫자 하나로 읽는 기계 — 범함수와 쌍대', '공간의 원소를 받아 점수 하나를 내는 기계는 왜 모두 「어떤 벡터와의 내적」일까?', '조별 과제', 1, [4]),
    (4, '04_bounded_operator', '공간을 옮기는 기계 — 유계 연산자', '함수를 받아 함수를 내는 기계가 「얼마나 늘리는지」는 어떻게 잴까?', '계산배틀', 2, [5]),
    (5, '05_unbounded_operator', '폭주하는 기계 — 비유계 연산자', '미분처럼 끝없이 늘릴 수 있는 기계는 어떻게 길들일까?', '찬반 토론', 2, [6]),
    (6, '06_four_pillars', '네 기둥 — 함수해석학의 기본 정리', '무한 차원 공간을 받치는 네 정리는 각각 무엇을 보장해 줄까?', '발표수업', 2, [7]),
    (7, '07_weak_convergence', '흐릿하게 다가가기 — 약수렴과 반사성', '끝없이 흔들리는 함수는 「평균으로 보면」 어디로 다가갈까?', '조별 토론', 2, [8]),
    (8, '08_compact_operator', '무한을 유한처럼 — 컴팩트·적분 연산자', '무한 차원의 기계 중에서 행렬처럼 얌전한 것은 어떤 것일까?', '계산배틀', 2, [9]),
    (9, '09_spectrum', '무한 차원의 고유값 — 스펙트럼', '고유값이 「점」이 아니라 「구간」으로 번지면 무슨 일이 생길까?', '발표 + 질의응답', 2, [10, 11, 12]),
    (10, '10_sobolev_fem', '미분 못 해도 괜찮아 — 소볼레프·약해·FEM', '뾰족한 꼭짓점이 있는 함수도 「미분」하고, 컴퓨터로 방정식을 풀려면?', '조별 과제', 3, [13, 14, 15]),
    (11, '11_variational', '함수 위에서 최솟값 찾기 — 변분과 볼록 최적화', '숫자가 아니라 「함수」를 움직여 가장 작은 값을 찾으려면?', '계산배틀', 3, [16]),
    (12, '12_rkhs_operator', '머신러닝 엔진 — RKHS와 신경 연산자', '커널 트릭과 신경 연산자는 왜 「무한 차원」을 유한한 계산으로 다룰 수 있을까?', '발표수업', 3, [17, 18]),
    (13, '13_quantum_grand_map', '우주의 문법 — 양자역학과 통합 지도', '양자역학의 「상태」와 「관측」은 왜 힐베르트 공간과 연산자로 쓰일까?', '쪽지시험 + 졸업 발표', 3, [19, 20]),
]
PARTS = {1: '1부 · 공간', 2: '2부 · 연산자', 3: '3부 · 응용'}
PART_NOTE = {1: '길이(노름) → 각도(내적) → 점수 기계(범함수). 「함수를 점 하나로 보는 법」을 배워요.',
             2: '함수를 함수로 옮기는 기계(연산자)를 배워요. 늘리는 정도, 폭주, 네 기둥, 흐릿한 수렴, 고유값.',
             3: '배운 공간과 연산자로 방정식 풀기(FEM), 최적화, 머신러닝, 양자역학을 읽어요.'}

CHAPTERS = [('ch%02d' % p[0], p[1]) for p in PLAN]
LEVEL = {1: 1, 2: 1, 3: 2, 4: 1, 5: 2, 6: 3, 7: 2, 8: 3, 9: 3, 10: 2, 11: 2, 12: 2, 13: 2}
MINUTES = {1: 25, 2: 25, 3: 20, 4: 25, 5: 25, 6: 25, 7: 25, 8: 20, 9: 30, 10: 30, 11: 25, 12: 30, 13: 25}
STAR_TXT = {1: '입문 ●○○', 2: '보통 ●●○', 3: '도전 ●●●'}
DEEP = set()  # (장, 단계) — 접어 두는 심화 단계 (장을 쓰며 채움)
BASIC = [1, 2, 3, 4, 5, 7, 10, 11, 12, 13]

# 이미 본 방 (ahnboat.xyz에 먼저 올라간 연구실 콘텐츠). recap은 하루의 3줄 정리.
BRIDGE = {
    'hello_space': {'title': '나는 어디에 있는가? — 좌표계로 본 매핑', 'url': 'https://adminmrobo.github.io/hello_space_lab/',
                    'recap': ['수직선 위의 점은 숫자 하나, 평면의 점은 숫자 두 개, 공간의 점은 숫자 세 개로 자리를 말해요.',
                              '데이터 한 줄(키, 몸무게, 나이…)도 숫자 묶음이니 「데이터 공간」의 점 하나가 됩니다.',
                              '좌표는 「점 = 숫자 묶음」이라는 약속이에요. 이 시리즈는 이 약속을 끝없이 늘려 봅니다.']},
    'math_for_ai': {'title': '인공지능을 위한 수학 기초', 'url': 'https://adminmrobo.github.io/math_for_ai_lab/',
                    'recap': ['벡터는 숫자 묶음, 행렬은 벡터를 다른 벡터로 옮기는 표예요.',
                              '함수는 입력을 받아 출력을 내는 규칙이고, 미분은 그 규칙의 기울기예요.',
                              '이 시리즈에서는 「벡터 자리에 함수」, 「행렬 자리에 연산자」를 넣어 봅니다.']},
    'distance': {'title': '하루의 실험실 EP.04 — 시아와 모아는 얼마나 멀까', 'url': 'https://adminmrobo.github.io/Distance-metrics-tutorial/',
                 'recap': ['2층 좌표 방에서 시아는 (4, 0, 10), 모아는 (12, 5, 7)에 있었어요. 두 사람의 좌표 차이는 (8, 5, 3)입니다.',
                           '같은 두 사람인데 자에 따라 거리가 달랐어요: 유클리드(직선) 9.899, 맨해튼(블록 따라) 16, 체비쇼프(가장 큰 차이) 8.',
                           '민코프스키 거리는 숫자 p 하나로 이 자들을 한 가족으로 묶었어요. 오늘 이 가족이 「노름」이 됩니다.']},
    'polygon_series': {'title': '그릴 수 있는 등비급수 — 정다각형 속 나선의 넓이', 'url': 'https://adminmrobo.github.io/polygon_series_lab/',
                       'recap': ['같은 비율로 줄어드는 조각을 끝없이 더해도 합이 한 값으로 다가갈 수 있어요(등비급수).',
                                 '조각이 점점 작아져 「서로 가까워지는」 덧셈은 어딘가에 도착한다는 감각을 얻었어요.',
                                 '오늘은 「도착할 곳이 공간 안에 반드시 있는가?」를 묻습니다. 그것이 완비성이에요.']},
    'euclid_room': {'title': '자와 각도기의 방 — 시아·모아의 유클리드 공간', 'url': 'https://adminmrobo.github.io/euclidean_space_lab/',
                    'recap': ['유클리드 공간에는 길이를 재는 자와 각도를 재는 각도기가 함께 있어요.',
                              '두 화살표의 내적(곱해서 더하기)으로 각도를 계산하고, 내적이 0이면 직각이에요.',
                              '피타고라스 정리는 직각인 두 화살표의 길이 관계예요.']},
    'hilbert_room': {'title': '유클리드 공간 · 힐베르트 공간 — 연구실 복도의 방 탈출', 'url': 'https://adminmrobo.github.io/hilbert_space_lab/',
                     'recap': ['유클리드 공간의 자와 각도기를 끝없이 많은 좌표로 넓힌 방이 힐베르트 공간이었어요.',
                               '함수도 그 방의 점(화살표) 하나로 볼 수 있었어요.',
                               '이번 장은 그 방의 규칙(평행사변형 법칙, 직교 분해)을 더 자세히 봅니다.']},
    'vector_db': {'title': '벡터 DB 연구실 — 표에 담기지 않는 말을 저장하는 법', 'url': 'https://adminmrobo.github.io/vector_db_lab/',
                  'recap': ['문장·영화평을 숫자 묶음(임베딩 벡터)으로 바꿔 저장했어요.',
                            '질문 벡터와 문서 벡터의 내적(유사도 점수)이 크면 「비슷한 글」로 찾아 줬어요.',
                            '「벡터 하나와 내적해서 점수 내기」가 이번 장의 주인공입니다.']},
    'math_dict': {'title': '수리 도감 — 인공지능을 위한 수리적 기초', 'url': 'https://adminmrobo.github.io/math_basic_for_ai_dictionary/',
                  'recap': ['행렬은 벡터를 받아 벡터를 내는 기계였어요(늘리고, 돌리고, 줄이기).',
                            '고유벡터는 기계를 지나도 방향이 그대로인 화살표, 고유값은 늘어나는 배수였어요.',
                            '이번 장에서는 이 「기계」를 함수에 쓰는 연산자로 넓혀 봅니다.']},
    'nabla': {'title': '∇ 특별편 — 화살표 하나로 보는 미분·적분과 다섯 현장', 'url': 'https://adminmrobo.github.io/vector_calculus_lab/',
              'recap': ['미분 기호 ∇(나블라)는 함수를 받아 기울기 화살표를 내는 기계였어요.',
                        '기울기가 가파를수록 화살표가 길어졌어요.',
                        '이번 장은 「아주 가파르게 흔들리는 함수」를 미분하면 무슨 일이 생기는지 봅니다.']},
    'topology': {'title': '위상수학 교실 — 고무찰흙 세상의 수학', 'url': 'https://adminmrobo.github.io/topology_ai_lab/',
                 'recap': ['열린 집합으로 「가까움」을 정했고, 그것만으로 연결·콤팩트를 말했어요.',
                           '콤팩트는 「유한 개의 우산으로 다 덮이는」 공간이었어요.',
                           '이번 장은 무한 차원에서 콤팩트가 왜 귀해지는지 봅니다.']},
    'unsup': {'title': '하루의 실험실 EP.09 — 가격표가 사라진 하숙집 (비지도학습)', 'url': 'https://adminmrobo.github.io/haru_3d_unsupervised_learning_01_lab/',
              'recap': ['정답 없이 데이터의 모양만 보고 묶고 줄이는 방법을 배웠어요.',
                        'PCA(주성분 분석)는 데이터가 가장 많이 퍼진 방향(고유벡터)부터 찾았어요.',
                        '이번 장은 그 「고유값 목록」을 무한 차원으로 넓힌 스펙트럼을 봅니다.']},
    'opt3d': {'title': '좌표축 위의 그릇 · 3D 지도로 본 모델 최적화', 'url': 'https://adminmrobo.github.io/optimization_3d_map/',
              'recap': ['오차를 높이로 그리면 그릇 모양 지형이 되고, 바닥이 가장 좋은 답이었어요.',
                        '지형의 모든 격자점을 다 계산하지 않고, 기울기를 따라 내려갔어요.',
                        '이번 장은 지형을 삼각형 조각(메시)으로 나눠 방정식을 푸는 법을 봅니다.']},
    'opt_compass': {'title': '하루의 실험실 EP.08 1부 — 기울기 나침반 (최적화 연습)', 'url': 'https://adminmrobo.github.io/haru_3d_optimization_01/',
                    'recap': ['기울기(미분)가 가리키는 반대 방향으로 조금씩 내려가면 최솟값에 다가갔어요.',
                              '학습률이 너무 크면 튀고, 너무 작으면 느렸어요.',
                              '이번 장은 「숫자」가 아니라 「함수 전체」를 내려가는 최적화를 봅니다.']},
    'lagrange': {'title': '좌표로 본 라그랑주 승수 — 울타리 안의 최적점', 'url': 'https://adminmrobo.github.io/lagrange_multiplier_lab/',
                 'recap': ['조건(울타리)이 있을 때의 최적점은 기울기가 울타리와 나란해지는 곳이었어요.',
                           '라그랑주 승수는 「울타리를 조금 넓히면 값이 얼마나 좋아지나」의 가격이었어요.',
                           '이번 장의 쌍대 문제는 이 「가격」 쪽에서 문제를 다시 보는 방법이에요.']},
    'lag_ham': {'title': '두 장의 지도 — 라그랑지안 vs 해밀토니안', 'url': 'https://adminmrobo.github.io/lagrangian_hamiltonian_lab/',
                'recap': ['물체가 실제로 가는 길은 어떤 「길 전체의 점수」(작용)를 가장 작게 만드는 길이었어요.',
                          '길 하나는 함수 하나, 점수는 함수를 받아 숫자를 내는 범함수예요.',
                          '이번 장은 그런 범함수의 최솟값이 언제 존재하는지 봅니다.']},
    'kernel_svm': {'title': '거리로 가르는 분류 대회 — LDA·KNN·SVM·SVC·커널', 'url': 'https://adminmrobo.github.io/knn_svc_svm_lab/',
                   'recap': ['평면에서 직선으로 못 가르는 점들을 높은 차원으로 들어 올리면 평면 하나로 갈랐어요.',
                             '커널은 들어 올린 뒤의 내적을, 들어 올리지 않고 바로 계산하는 지름길이었어요.',
                             '이번 장은 그 지름길이 왜 성립하는지(RKHS)를 봅니다.']},
    'perceptron': {'title': '하루의 실험실 EP.11 — 틀리면서 배우는 주판봇 (퍼셉트론·비용·정규화)', 'url': 'https://adminmrobo.github.io/haru_3d_neural_net_learns_01_lab/',
                   'recap': ['신경망은 숫자 묶음을 받아 숫자 묶음을 내는 함수였어요.',
                             '틀린 만큼(비용) 가중치를 고치며 배웠어요.',
                             '신경 연산자는 숫자 묶음 대신 「함수 전체」를 받아 함수를 내도록 배웁니다.']},
    'minkowski': {'title': '시아·모아의 민코프스키 시공간', 'url': 'https://adminmrobo.github.io/minkowski_space_lab/',
                  'recap': ['시공간에서는 시간 쪽에 마이너스 부호가 붙은 특별한 「길이」를 썼어요.',
                            '자를 바꾸면 같은 사건도 다르게 보였어요.',
                            '양자역학은 또 다른 공간, 복소수 힐베르트 공간을 무대로 씁니다.']},
}

_V = {'title': True, 'author': True, 'year': True, 'doi': False, 'pages': False}
REFS = {
    'src_slides': {'type': 'graphic', 'title': 'The Blueprint of Infinite Dimensions: Applied Functional Analysis & Operator Theory (장표 20장)',
                   'author': [{'literal': '작성자 미상 (사용자 제공 자료)'}], 'year': 2026, 'role': 'primary',
                   'verified': {'title': True, 'author': False, 'year': False},
                   'short': '원자료 장표 20장 (사용자 제공, 출처 확인 필요)', 'use': '각 장의 개념 목록과 그림 구성의 출발점'},
    'kreyszig1978': {'type': 'book', 'title': 'Introductory Functional Analysis with Applications', 'author': [{'family': 'Kreyszig', 'given': 'Erwin'}],
                     'year': 1978, 'publisher': 'Wiley', 'role': 'background', 'verified': dict(_V),
                     'short': 'Kreyszig (1978) Introductory Functional Analysis with Applications', 'use': '노름·바나흐·힐베르트 공간, 범함수, 연산자의 표준 정의 확인'},
    'brezis2011': {'type': 'book', 'title': 'Functional Analysis, Sobolev Spaces and Partial Differential Equations', 'author': [{'family': 'Brezis', 'given': 'Haim'}],
                   'year': 2011, 'publisher': 'Springer', 'role': 'background', 'verified': dict(_V),
                   'short': 'Brezis (2011) Functional Analysis, Sobolev Spaces and PDE', 'use': 'Lᵖ 공간, 약수렴, 소볼레프 공간, 락스-밀그램'},
    'rudin1991': {'type': 'book', 'title': 'Functional Analysis (2nd ed.)', 'author': [{'family': 'Rudin', 'given': 'Walter'}],
                  'year': 1991, 'publisher': 'McGraw-Hill', 'role': 'background', 'verified': dict(_V),
                  'short': 'Rudin (1991) Functional Analysis', 'use': '기본 정리 네 개, 바나흐 대수, 스펙트럼'},
}
