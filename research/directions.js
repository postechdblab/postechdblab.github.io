const directions=[
 ['turbolynx','데이터 시스템과 그래프 엔진','Data Systems & Graph Engines','자율 최적화와 그래프 분석','Self-optimizing systems and graph analytics',
 ['그래프 구성','Load the graph','민의 친구들이 어느 도시에 사는지 집계합니다. 같은 그래프에 사람과 회사가 함께 있습니다.','Count Min’s friends by city. People and companies share the same graph.'],
 ['저장 구조','Organize properties','비슷한 속성을 가진 노드를 묶고 각 속성을 열 단위로 저장합니다.','Nodes with similar properties form graphlets. Each property is stored as a column.'],
 ['탐색 범위 축소','Prune and traverse','속성 이름 인덱스로 도시 정보가 없는 묶음을 건너뛰고 친구 관계를 따라갑니다.','A property-name index skips groups without a city column. The engine follows the friendship edges.'],
 ['결과 집계','Aggregate the rows','한 엔진에서 관계를 탐색하고 도시별로 집계합니다. 서울 두 명, 부산 한 명입니다.','One engine traverses the graph and groups the results by city. Two friends live in Seoul and one in Busan.']],
 ['llm','LLM 추론 및 서빙 최적화','LLM Inference & Reasoning','메모리 관리와 다단계 추론','Serving, caching and scheduling',
 ['연구 질문','Research question','여러 질문이 긴 보고서로 시작한다면 어떤 계산을 재사용할 수 있을까요?','When two questions begin with the same long report, which computations can a server reuse?'],
 ['공통 구간 저장','Cache the prefix','첫 요청을 처리하면서 공통 문서 토큰에 대한 키와 값(KV)을 저장합니다.','While processing the first request, the server caches attention keys and values for the document prefix.'],
 ['캐시 재사용','Reuse matching blocks','두 번째 요청의 앞부분이 정확히 일치하면 저장한 블록을 읽고 새 질문만 처리합니다.','The second request has an identical prefix. The server reuses matching KV blocks and computes the new suffix.'],
 ['응답 생성','Decode separately','답변 토큰은 각각 새로 생성합니다. 메모리가 한정될 때 어떤 블록을 남길지가 연구 과제입니다.','Each answer still requires decoding. Which blocks should the server keep when memory is limited?']],
 ['cup','체화 AI와 로봇 조작','Embodied AI & Robotics','개인 물건을 인식하는 로봇','Personalized robot manipulation',
 ['시각적 참조','Visual reference','로봇이 ‘내 컵을 가져와’라는 지시와 함께 사용자의 컵 사진을 받습니다.','The robot receives the request “Bring me my cup” and a few reference photos.'],
 ['대상 식별','Object matching','카메라에서 컵 세 개를 찾아 사진과 비교한 뒤 줄무늬 컵을 고릅니다.','A detector locates three mugs. Visual embeddings match the striped mug to the reference.'],
 ['시각 프롬프트','Visual prompting','카메라 영상에서만 컵을 붉게 표시하고 지시를 ‘빨간 컵을 가져와’로 바꿉니다.','A red tint marks the target in the camera feed. The instruction becomes “Bring me the red cup.”'],
 ['물체 조작','Grasp and lift','시각·언어·행동 모델이 추가 학습 없이 로봇 팔을 움직여 사용자의 컵을 들어 올립니다.','The vision-language-action model guides the gripper to lift the right mug without retraining.']],
 ['fif','기업용 에이전트와 멀티모달 RAG','Enterprise Agents & Multimodal RAG','문서·표·이미지에서 근거 찾기','Evidence across text, tables and images',
 ['질문 분해','Decompose the question','해멀린이 부통령일 때 재임한 대통령의 동상 뒤에는 몇 단어가 적혀 있을까요? 먼저 대통령을 찾습니다.','How many words are behind the statue of the president who served with Vice President Hamlin? First, identify the president.'],
 ['근거 확인','Test the evidence','링컨을 찾았지만 내각 명단에는 동상이나 비문에 대한 정보가 없습니다.','The first hop identifies Lincoln. The cabinet table says nothing about the statue.'],
 ['실패 이력 활용','Replan from the trace','실패한 경로를 기록한 뒤 해멀린으로 돌아가 이번에는 기념관을 찾습니다.','The agent records the dead end, returns to Hamlin and rewrites its search to find a memorial.'],
 ['교차 검증','Verify the answer','대통령 기록과 링컨 기념관 사진의 설명을 연결합니다. 동상 뒤 비문은 24단어입니다.','The agent combines the presidential record with the memorial image and its caption. The inscription has 24 words.']],
 ['autosaddler','에이전트 하네스 엔지니어링','Agent Harness Engineering','실행 기록을 통한 지시문과 도구 개선','Adapting tools and instructions from traces',
 ['실행 기록','Replay the failure','에이전트가 도표를 옮기려다 기존 폴더를 찾지 않고 최상위에 새 폴더를 만듭니다.','While moving a diagram, the agent creates a new folder instead of locating the existing one.'],
 ['원인 분석','Diagnose the cause','실행 기록에서 상위 폴더를 확인하는 단계가 빠져 있었습니다. 실제 위치는 Documents 아래입니다.','The trace reveals a missing parent-directory check. The existing folder lives under Documents.'],
 ['도구 수정','Revise the tool','폴더를 만들기 전에 기존 상위 경로를 검색하도록 도구의 동작을 수정합니다.','The proposed change makes the tool locate the parent directory before creating a subfolder.'],
 ['수정안 검증','Validate the change','수정 전후를 다른 과제에서도 비교해, 같은 실수를 줄이고 기존 동작을 유지하는 변경만 남깁니다.','The optimizer tests the change on other tasks and keeps it only when the validation results support it.']],
 ['cadenza','AI 데이터베이스와 의미 기반 질의','AI Databases & Semantic Queries','자연어 인터페이스와 질의 최적화','Natural language interfaces to data',
 ['자연어 요청','Interpret the request','‘같은 브랜드의 상품 설명과 사진을 연결해 줘.’ 설명에서 브랜드명을 추출합니다.','“Pair each description with a photo of the same brand.” The system extracts the brand name from text.'],
 ['계획 생성','Build candidate plans','사진을 설명문으로 바꾸거나, 글자를 읽거나, 로고를 검출하는 세 가지 실행 계획을 만듭니다.','The planner considers caption entailment, optical character recognition and logo detection.'],
 ['비용과 품질 비교','Evaluate alternatives','검증용 데이터로 품질·비용·지연 시간을 비교합니다. 균형을 중시한 예에서는 로고 검출을 선택합니다.','Validation data reveal the trade-offs in quality, cost and latency. The balanced plan selects logo detection.'],
 ['의미 기반 조인','Execute the join','글과 이미지의 특징을 비교해 같은 브랜드의 상품을 연결합니다. 예산을 우선하면 설명문 방식으로 바뀝니다.','The engine matches logos to brand names. A tighter budget would favor the caption-based plan in this example.']],
 ['fastest','그래프 알고리즘과 이론','Graph Algorithms & Theory','표본 추출과 이론적 성능 보장','Sampling and provable guarantees',
 ['패턴 지정','Define the pattern','서로 다른 레이블 A, B, C를 가진 노드가 만드는 삼각형의 수를 추정합니다.','Estimate the number of triangles whose vertices have distinct labels A, B and C.'],
 ['후보 선별','Filter candidates','필요한 레이블의 이웃이 없는 노드를 먼저 제거합니다. 남은 경로를 모두 검사할 필요는 없습니다.','Remove vertices that lack neighbors with the required labels. Sampling can avoid enumerating every path.'],
 ['표본 추출','Sample a path','A–B–C 경로를 뽑아 마지막 C와 첫 A가 연결됐는지 확인합니다. 이 표본은 삼각형입니다.','Sample an A–B–C path and test whether the C–A edge exists. This sample closes a triangle.'],
 ['추정과 보장','Estimate and bound','닫힌 경로가 드물면 층화 표본 추출을 사용합니다. 논문은 이 추정량의 불편성과 일치성을 증명합니다.','When matches are rare, the method switches to stratified sampling. The paper proves that estimator is unbiased and consistent.']]
].map(([id,ko,en,s1,s2,...steps])=>({id,title:[ko,en],topic:[s1,s2],steps:steps.map(([a,b,c,d])=>({name:[a,b],text:[c,d]}))}));
const icons=[
'<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M8 2v3m4-3v3m4-3v3M8 19v3m4-3v3m4-3v3M2 8h3m-3 4h3m-3 4h3m14-8h3m-3 4h3m-3 4h3"/><rect x="9" y="9" width="6" height="6" rx="1"/>',
'<path d="M2 12h3l3-8 4 16 4-12 2 4h4"/>',
'<path d="M3 21h9m-7 0 1-5h3l2 5M7 14l-2-8m5 8L8 7m1-3 8 3m-8 0 7 3m2 1v4m-3 3v-3h6v3"/><circle cx="6" cy="5" r="2.5"/><circle cx="18" cy="9" r="2.3"/><circle cx="8" cy="15" r="2"/>',
'<rect x="3" y="4" width="14" height="15" rx="2"/><path d="M6 8h8m-8 4h4m-4 3h2"/><circle cx="16" cy="15" r="4.4" fill="#fff"/><path d="m19.5 18.5 3 3"/>',
'<path d="m7 5-5 7 5 7m10-14 5 7-5 7M9 12h6m-3-3v6"/>',
'<ellipse cx="12" cy="5.7" rx="8.5" ry="3.4"/><path d="M3.5 6v12c0 4.8 17 4.8 17 0V6m-17 6c0 4.8 17 4.8 17 0"/>',
'<path d="m5 16 6-10m2 0 6 10M6 18h12M6 17l10-5"/><circle cx="12" cy="4.5" r="2.4"/><circle cx="4.5" cy="18.5" r="2.4"/><circle cx="19.5" cy="18.5" r="2.4"/>'
];

// Optional review links only. Keep the default order for all other visits.
function previewAreaOrder(order) {
 const sequence=order==='swap'?[5,1,2,3,4,0,6]:order==='ai-first'?[5,1,0,2,3,4,6]:null;
 if(!sequence)return;
 for(const entries of [directions,icons]){
  const ordered=sequence.map(i=>entries[i]);
  entries.splice(0,entries.length,...ordered);
 }
}
if(typeof location!=='undefined')previewAreaOrder(new URL(location.href).searchParams.get('order'));

const descriptions={
  "turbolynx": ["하나의 엔진에서 그래프 탐색과 집계를 함께 처리한다","One engine combines graph traversal and aggregation"],
  "cup": ["로봇이 재학습 없이 사진 몇 장으로 사용자의 물건을 구별한다","Reference photos help robots identify personal belongings without retraining"],
  "autosaddler": ["실행 기록을 분석해 에이전트의 지시문과 도구를 개선한다","Execution traces guide automatic revisions to agent instructions and tools"],
  "hiq": ["성급한 답변과 불필요한 검색의 비용을 따져 질문을 나눈다","A cost threshold determines when to split a question"],
  "fif": ["에이전트가 실패한 경로를 기억해 검색 방향을 바꾼다","Agents use failed search paths to guide backtracking"],
  "sparta": ["표와 글에서 추출한 사실로 평가용 질문과 정답을 생성한다","Database queries generate test questions and answers across tables and text"],
  "batcher": ["학습한 비용 모델로 함께 실행할 질의를 고른다","A learned cost model groups queries for joint execution"],
  "trace": ["본문의 근거로 표의 빈칸을 채워 집계에 반영한다","Evidence from text fills gaps in tables before aggregation"],
  "cadenza": ["정확도와 비용에 따라 자연어 질의의 실행 계획을 바꾼다","Accuracy and cost goals shape execution plans for natural-language queries"],
  "turbolynx-demo": ["그래프 탐색 중 필요한 속성이 없는 데이터 묶음을 건너뛴다","Graph queries skip data groups that lack required properties"],
  "themis": ["GPU의 유휴 스레드에 조인 작업을 나눠 준다","Idle GPU threads take on excess join work"],
  "helios": ["표의 일부와 관련 문단을 짝지어 답의 근거를 찾는다","Retrieval pairs table fragments with passages that support an answer"],
  "safe": ["지식 그래프의 스키마를 활용해 질의에 맞는 경로를 찾는다","Schema information guides path selection in knowledge graphs"],
  "lilac": ["계층형 그래프로 글과 표, 이미지에 흩어진 근거를 연결한다","A layered graph links evidence across text, tables and images"],
  "trial": ["토큰의 중요도와 상호 관계를 반영해 문서의 순위를 매긴다","Token importance and relationships shape document rankings"],
  "mad": ["시계열 그래프를 보고 신호별로 이상 탐지 방법을 고른다","A multimodal model selects anomaly detectors from time series plots"],
  "fastest": ["후보를 걸러낸 뒤 표본을 뽑아 그래프 패턴의 개수를 추정한다","Filtering and sampling estimate how often graph patterns occur"],
  "time": ["사건 순서를 이용해 그래프에서 불가능한 패턴을 걸러낸다","Event order rules out impossible matches in evolving graphs"],
  "asm": ["여러 열의 상관관계를 반영해 조인 결과의 크기를 추정한다","Join size estimates account for correlations across multiple columns"],
  "delta": ["같은 컴파일러로 동적 그래프의 패턴 탐색 알고리즘을 비교한다","A shared compiler helps compare algorithms for continuous graph matching"],
  "doppelganger": ["로그를 한 번 읽어 재실행에 필요한 의존 관계를 찾는다","One pass over database logs reveals dependencies for replay"],
  "recg": ["중첩된 구조를 안쪽부터 묶어 JSON 스키마를 추론한다","Bottom-up clustering of nested structures reveals JSON schemas"],
  "asm-demo": ["질의 결과의 크기를 얼마나 빠르고 정확하게 추정하는지 비교한다","The demo compares how quickly and accurately methods estimate result sizes"],
  "doppelganger-demo": ["간소화한 의존성 그래프로 SAP HANA의 작업을 재현한다","Compact dependency graphs support workload replay in SAP HANA"]
}
;
const topicKo={turbolynx:'그래프 데이터베이스',cup:'로봇 조작',autosaddler:'하네스 엔지니어링',hiq:'다단계 추론',fif:'AI 에이전트',sparta:'AI 평가',batcher:'질의 스케줄링',trace:'표와 글을 이용한 추론',cadenza:'의미 기반 질의','turbolynx-demo':'그래프 분석',themis:'GPU 데이터베이스',helios:'근거 검색',safe:'지식 그래프',lilac:'멀티모달 검색',trial:'문서 검색',mad:'이상 탐지',fastest:'확률 알고리즘',time:'시간 그래프',asm:'질의 결과 크기 추정',delta:'그래프 알고리즘',doppelganger:'데이터베이스 재실행',recg:'데이터 탐색','asm-demo':'질의 최적화','doppelganger-demo':'데이터베이스 테스트'};
const researchPrograms={
 "turbolynx": [
  [
   "저장 구조부터 실행 엔진까지 직접 설계합니다. 그래프 탐색과 관계형 분석을 통합하고, GPU에서 작업량을 분산하며, 대규모 질의를 묶어 실행하는 방법을 연구합니다. 실제 데이터베이스의 실행 기록을 재현해 최적화가 어떤 작업에서 효과적인지 검증합니다.",
   "We design storage layouts and execution engines for data-intensive workloads. Our work combines graph traversal with relational analytics, balances work on GPUs and schedules batches of queries. Replaying database logs lets us test which optimizations transfer to real workloads."
  ],
  [
   "turbolynx",
   "turbolynx-demo",
   "batcher",
   "themis",
   "fastest",
   "time",
   "asm",
   "asm-demo",
   "delta",
   "doppelganger",
   "doppelganger-demo",
   "recg"
  ]
 ],
 "llm": [
  [
   "같은 자료를 반복해서 읽는 에이전트에서 어떤 계산을 저장하고, 어떤 요청을 먼저 실행해야 할까요? 이를 여러 단계의 추론으로 확장해 답의 품질을 유지하면서 지연 시간과 비용을 줄이는 것이 목표입니다. 애니메이션은 출발점이 되는 공통 접두부 캐시를 설명합니다. 이어지는 연구 슬라이드에서는 에이전트가 언제 더 검색하고, 어떻게 여러 근거를 결합할지 다룹니다.",
   "When an agent repeatedly reads a document, which computations should it keep and which request should run next? We aim to reduce latency and cost across multiple reasoning steps while preserving answer quality. The animation illustrates prefix caching. The slides explore when agents should search again and how they combine evidence."
  ],
  [
   "hiq",
   "fif",
   "helios"
  ]
 ],
 "cup": [
  [
   "로봇이 사용자의 말을 듣고 정확히 어느 물건을 집어야 하는지 알아낼 수 있을까요? 사진 몇 장으로 시각·언어·행동 모델에 사용자의 선호를 전달하는 방법을 연구합니다. 더 긴 작업에서는 로봇이 물체와 접촉한 뒤 장면이 어떻게 바뀔지 예측하고, 실제 관찰에 맞춰 다음 행동을 수정하는 문제가 남습니다.",
   "How can a robot tell which object a person means? We study how a few photographs can convey personal preferences to a vision-language-action model. For longer tasks, we ask how a robot can anticipate what will change after contact and revise its next move as the scene unfolds."
  ],
  [
   "cup"
  ]
 ],
 "fif": [
  [
   "기업에서 한 질문에 답하려면 보고서 본문과 표, 사진, 지식 그래프를 함께 살펴야 합니다. 단서를 어떤 단위로 저장할지, 서로 다른 자료의 근거를 어떻게 연결할지, 검색에 실패했을 때 어디로 돌아갈지 연구합니다. 여러 단계의 근거가 모두 필요한 질문을 만들어 검색과 추론을 함께 평가합니다.",
   "An enterprise question can span a report, a spreadsheet, an image and a knowledge graph. We study which pieces to index, how to connect evidence across sources and when an agent should backtrack. We also construct questions that require several pieces of evidence to test retrieval and reasoning together."
  ],
  [
   "fif",
   "hiq",
   "trace",
   "sparta",
   "lilac",
   "helios",
   "trial",
   "safe"
  ]
 ],
 "autosaddler": [
  [
   "같은 언어 모델도 지시문과 도구, 실행 기록을 관리하는 방식에 따라 다른 행동을 합니다. 이 실행 환경을 하네스라고 합니다. 실패한 작업을 단계별로 추적해 원인을 찾고, 도구와 지시문을 수정한 뒤, 처음 보는 작업에서도 개선이 이어지는지 평가합니다.",
   "An agent’s harness controls its instructions, tools and execution history. We trace failures to decisions made along the way, revise the surrounding software and test whether the changes help on unseen tasks with the same underlying model."
  ],
  [
   "autosaddler",
   "fif",
   "hiq"
  ]
 ],
 "cadenza": [
  [
   "상품 설명과 사진이 같은 브랜드인지 판단하는 일도 데이터베이스 질의로 표현할 수 있습니다. 자연어로 표현한 조건을 검색·분류·조인 연산으로 나누고, 모델 호출 비용과 응답 시간, 결과 품질을 함께 고려해 실행 계획을 선택합니다. 벡터 검색과 지식 그래프를 활용하는 방법도 연구합니다.",
   "Can a database decide whether a product description and a photo show the same brand? We compile natural language conditions into retrieval, classification and join operators, then choose among plans based on model cost, latency and answer quality. We also study how to combine vector search with knowledge graphs."
  ],
  [
   "cadenza",
   "trace",
   "sparta",
   "safe",
   "mad",
   "recg"
  ]
 ],
 "fastest": [
  [
   "그래프에서 특정 패턴이 몇 번 나타나는지 추정하고 여러 표를 조인한 결과에서 표본을 뽑는 문제를 연구합니다. 표본 추출 방식에 따라 추정값이 어느 쪽으로 치우치는지, 표본이 많아질수록 실제 값에 수렴하는지, 가장 불리한 입력에서 얼마나 많은 연산이 필요한지 증명합니다.",
   "We study how to count patterns in graphs and draw samples from the results of database joins. For a given sampling algorithm, we ask whether its estimate is biased, whether it converges to the true count and how much work it can take on the most difficult inputs."
  ],
  [
   "fastest",
   "time",
   "delta",
   "asm",
   "hiq"
  ]
 ]
};
const slugs={"turbolynx": "data-systems", "llm": "llm-inference", "cup": "robotics", "fif": "enterprise-agents", "autosaddler": "harness", "cadenza": "ai-databases", "fastest": "theory"};
