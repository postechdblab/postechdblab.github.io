const papers = [
  {
    "id": "turbolynx",
    "year": 2026,
    "venue": "VLDB",
    "demo": false,
    "area": [
      "Systems"
    ],
    "name": "TurboLynx",
    "title": "TurboLynx: Schemaless Graph Engine Strikes Back for General-Purpose Analytics",
    "authors": "T. Lee, J. Ha, B. Tak, W. Han",
    "topic": "Graph databases",
    "question": [
      "친구 관계를 찾고 통계까지 한 번에 낼 수 있을까?",
      "Can one engine trace friendships and compute statistics?"
    ],
    "summary": [
      "TurboLynx는 속성이 비슷한 데이터를 묶고 항목별로 나눠 저장합니다. 같은 엔진에서 친구의 친구를 찾거나 수백만 명의 데이터를 집계할 수 있습니다.",
      "TurboLynx groups records with similar properties and stores each property in a column. The same engine can trace friends of friends and compute statistics across millions of people."
    ],
    "url": "https://www.vldb.org/pvldb/vol19/p1250-han.pdf",
    "code": "https://github.com/turbolynx-dslab/TurboLynx",
    "project": "https://turbolynx.io/"
  },
  {
    "id": "cup",
    "year": 2026,
    "venue": "ICML",
    "demo": false,
    "area": [
      "AI"
    ],
    "name": "Bring My Cup!",
    "title": "Bring My Cup! Personalizing Vision-Language-Action Models with Visual Attentive Prompting",
    "authors": "S. Lee, S. Mo, W. Han",
    "topic": "Robot manipulation",
    "question": [
      "로봇은 비슷한 컵 중에서 어떻게 내 컵을 알아볼까?",
      "How can a robot tell which cup is mine?"
    ],
    "summary": [
      "로봇은 사진 몇 장을 카메라 영상과 대조해 내 물건을 찾아 표시합니다. 덕분에 로봇의 행동을 결정하는 모델을 다시 학습시키지 않고도 처음 보는 물건을 다룰 수 있습니다.",
      "The robot matches a few reference photos to its camera view and highlights the right object. This lets it handle new personal belongings without retraining the model that controls its actions."
    ],
    "url": "https://proceedings.mlr.press/v306/lee26ax.html",
    "code": "https://github.com/Leesangoh/VAP",
    "project": "https://vap-project.github.io/"
  },
  {
    "id": "autosaddler",
    "year": 2026,
    "venue": "NeurIPS",
    "demo": false,
    "area": [
      "AI",
      "Systems"
    ],
    "name": "AutoSaddler",
    "title": "AutoSaddler: Automatic Harness Optimization with Durable Updates from Agent Execution Traces",
    "authors": "S. Park, W. Kim, R. Tan, J. Zhang, W. Han, P. Gao, C. Park, Y. Yao, R. Fu, E. Nallipogu, Q. Lin, S. Rajmohan, D. Zhang",
    "topic": "Harness engineering",
    "question": [
      "AI 에이전트가 같은 실수를 반복하지 않게 하려면?",
      "Can an AI agent avoid repeating a mistake?"
    ],
    "summary": [
      "AutoSaddler는 실패 기록을 분석해 에이전트의 지시문과 도구 사용 코드를 고치고 다른 과제에서 검증합니다. 터미널 작업을 평가하는 Terminal-Bench 2.0에서 기존 설정보다 성공률이 10%p 높아졌습니다.",
      "AutoSaddler studies failed runs, edits the instructions and code that govern tool use, and checks the changes on other tasks. On Terminal-Bench 2.0, success rose by 10 percentage points over the original setup."
    ],
    "url": "https://arxiv.org/abs/2608.23041",
    "code": "https://github.com/microsoft/AutoSaddler",
    "project": "https://autosaddler-projectpage.github.io/"
  },
  {
    "id": "hiq",
    "year": 2026,
    "venue": "NeurIPS",
    "demo": false,
    "area": [
      "AI",
      "Theory"
    ],
    "name": "Hi-Q",
    "title": "Hi-Q: Hierarchical Evidence-guided Query Refinement for Multi-Hop Question Answering",
    "authors": "J. Kim, S. Park, W. Han",
    "topic": "Multi-hop reasoning",
    "question": [
      "AI는 언제 검색을 멈추고 답해야 할까?",
      "When should AI stop searching and answer?"
    ],
    "summary": [
      "Hi-Q는 찾은 근거가 부족한 질문만 더 작은 질문으로 나눕니다. 너무 일찍 답할 때의 손실과 불필요한 검색 비용을 비교해 질문을 나눌 기준을 수식으로 도출했습니다.",
      "Hi-Q breaks a question into smaller ones only when the evidence falls short. We derived a decision rule that weighs the cost of stopping too soon against the cost of an unnecessary search."
    ],
    "url": "https://arxiv.org/abs/2608.30468",
    "code": "https://github.com/juevn/Hi-Q"
  },
  {
    "id": "fif",
    "year": 2026,
    "venue": "ICML",
    "demo": false,
    "area": [
      "AI"
    ],
    "name": "Failure is Feedback",
    "title": "Failure is Feedback: History-Aware Backtracking for Agentic Traversal in Multimodal Graphs",
    "authors": "J. Yun, D. Lee, W. Han",
    "topic": "AI agents",
    "question": [
      "첫 단서가 틀렸다면 AI는 어디로 돌아가야 할까?",
      "Where should an AI agent go when its first clue is wrong?"
    ],
    "summary": [
      "에이전트는 글과 표, 이미지를 오가며 어떤 단서가 도움이 됐는지 기록합니다. 막다른 길에 닿으면 앞서 찾은 유망한 단서로 돌아가 검색 질문을 바꿉니다.",
      "An agent records which clues helped as it searches text, tables and images. When it hits a dead end, it returns to a promising earlier clue and rewrites its search question."
    ],
    "url": "https://proceedings.mlr.press/v306/yun26a.html",
    "code": "https://github.com/joohyung00/failure_is_feedback",
    "project": "https://failureisfeedback.github.io/"
  },
  {
    "id": "sparta",
    "year": 2026,
    "venue": "ICLR",
    "demo": false,
    "area": [
      "AI",
      "Systems"
    ],
    "name": "SPARTA",
    "title": "SPARTA: Scalable and Principled Benchmark of Tree-Structured Multi-hop QA over Text and Tables",
    "authors": "S. Park, J. Kim, W. Han",
    "topic": "AI evaluation",
    "question": [
      "AI가 표와 본문을 함께 읽었는지 어떻게 시험할까?",
      "How can we test whether AI used both a table and its text?"
    ],
    "summary": [
      "SPARTA는 표와 본문에서 추출한 사실을 모아 데이터베이스를 만듭니다. 여러 조건을 만족하는 항목을 세거나 비교하는 쿼리를 실행해 시험 문제와 정답을 만듭니다.",
      "SPARTA puts facts from tables and passages into one database. It runs queries that count or compare items under several conditions to generate test questions with known answers."
    ],
    "url": "https://proceedings.iclr.cc/paper_files/paper/2026/hash/ed165f2ff227cf36c7e3ef88957dadd9-Abstract-Conference.html",
    "code": "https://github.com/pshlego/SPARTA"
  },
  {
    "id": "batcher",
    "year": 2026,
    "venue": "ICDE",
    "demo": false,
    "area": [
      "Systems",
      "AI"
    ],
    "name": "Batcher",
    "title": "Batcher: Learning to Construct Cost-Efficient Batches of Small Queries in Big Data Processing Platforms",
    "authors": "Y. Park, T. Lee, B. Tak, W. Han",
    "topic": "Query scheduling",
    "question": [
      "짧은 쿼리 수천 개 중 무엇을 함께 실행해야 할까?",
      "Which of thousands of small queries should run together?"
    ],
    "summary": [
      "작은 쿼리도 하나씩 실행하면 매번 준비 비용이 듭니다. Batcher는 여러 쿼리를 함께 실행할 때 드는 비용을 학습하고 묶음을 여러 차례 조정합니다.",
      "Even a small query incurs a startup cost each time it runs. Batcher learns to predict the cost of running queries together and refines the groups in stages."
    ],
    "url": "https://doi.org/10.1109/ICDE65706.2026.00158"
  },
  {
    "id": "trace",
    "year": 2026,
    "venue": "EMNLP",
    "demo": false,
    "area": [
      "AI",
      "Systems"
    ],
    "name": "TRACE",
    "title": "TRACE: Table–Text Relationalization and Completion of Evidence for Coverage-Sensitive QA",
    "authors": "S. Cha, S. Park, W. Han",
    "topic": "Table–text reasoning",
    "question": [
      "표에서 빠진 값이 본문에만 있다면 어떻게 셀까?",
      "How do we count entries when some facts appear only in text?"
    ],
    "summary": [
      "TRACE는 본문에 흩어진 사실을 원래 표와 연결할 수 있는 열과 행으로 바꿉니다. 질문에 필요한 빈칸을 채운 뒤 데이터베이스에서 조건에 맞는 행을 세거나 합계를 구합니다.",
      "TRACE turns facts buried in passages into rows and columns linked to the original table. It fills the gaps relevant to the question so the database can count or sum the matching rows."
    ],
    "url": "https://aclanthology.org/2026.emnlp-main.2594/"
  },
  {
    "id": "cadenza",
    "year": 2026,
    "venue": "VLDB",
    "demo": true,
    "area": [
      "Systems",
      "AI"
    ],
    "name": "CADENZA in Action",
    "title": "CADENZA in Action: Breaking the Monolith with Intent-Dependent Plan Spaces for Semantic Queries",
    "authors": "J. Ha, Y. Park, W. Han",
    "topic": "Semantic queries",
    "question": [
      "같은 질문도 시간과 예산에 따라 다르게 풀 수 있을까?",
      "Can a time limit or budget change how AI answers a question?"
    ],
    "summary": [
      "CADENZA는 일상 언어로 쓴 요청을 여러 단계로 나누고 각 단계에 맞는 모델을 고릅니다. 데모에서 정확도와 속도, 비용 중 무엇을 우선하느냐에 따라 실행 계획이 어떻게 달라지는지 볼 수 있습니다.",
      "CADENZA breaks a request in everyday language into steps and chooses a model for each step. In the demo, you can see the plan change as you adjust the balance between quality, speed and cost."
    ],
    "url": "https://arxiv.org/abs/2607.01468",
    "code": "https://github.com/postechdblab/CADENZA",
    "video": "https://www.youtube.com/watch?v=nGlYnVEuqNk"
  },
  {
    "id": "turbolynx-demo",
    "year": 2026,
    "venue": "VLDB",
    "demo": true,
    "area": [
      "Systems"
    ],
    "name": "TurboLynx in Action",
    "title": "TurboLynx in Action: A Schemaless Graph Engine for General-Purpose Analytics",
    "authors": "T. Lee, J. Ha, B. Tak, W. Han",
    "topic": "Graph analytics",
    "question": [
      "어떤 노드에만 있는 속성을 빠르게 찾으려면?",
      "How do we search for a property that only some nodes have?"
    ],
    "summary": [
      "그래프에서 사람과 회사는 서로 다른 정보를 가집니다. 데모에서는 필요한 속성이 없는 데이터 묶음을 건너뛰고 관계를 따라가며 통계를 내는 과정을 볼 수 있습니다.",
      "People and companies in a graph have different properties. The demo shows how TurboLynx skips groups that lack a requested property and computes statistics across connected records."
    ],
    "url": "https://doi.org/10.14778/3827998.3828133",
    "code": "https://github.com/postechdblab/TurboLynx-Demo",
    "project": "https://turbolynx.io/",
    "video": "https://www.youtube.com/watch?v=DwdaBWL3cWs"
  },
  {
    "id": "themis",
    "year": 2025,
    "venue": "VLDB",
    "demo": false,
    "area": [
      "Systems"
    ],
    "name": "Themis",
    "title": "Themis: A GPU-accelerated Relational Query Execution Engine",
    "authors": "K. Hong, K. Kim, Y. Lee, Y. Moon, S. Bhowmick, W. Han",
    "topic": "GPU databases",
    "question": [
      "GPU가 바쁜데도 놀고 있는 코어가 생기는 이유는?",
      "Why do some GPU cores sit idle during a busy query?"
    ],
    "summary": [
      "데이터를 똑같이 나눠도 표를 합치는 과정에서 일부 스레드에 일이 몰립니다. Themis는 한 그룹 안에서 작업을 재분배하고 여유가 있는 다른 그룹에도 일을 넘깁니다.",
      "Joining tables can overload some GPU threads even when they start with equal shares of data. Themis redistributes work within a group of threads and moves extra work to idle groups."
    ],
    "url": "https://www.vldb.org/pvldb/vol18/p426-han.pdf",
    "code": "https://github.com/postechdblab/themis"
  },
  {
    "id": "helios",
    "year": 2025,
    "venue": "ACL",
    "demo": false,
    "area": [
      "AI"
    ],
    "name": "HELIOS",
    "title": "HELIOS: Harmonizing Early Fusion, Late Fusion, and LLM Reasoning for Multi-Granular Table-Text Retrieval",
    "authors": "S. Park, J. Yun, J. Lee, W. Han",
    "topic": "Evidence retrieval",
    "question": [
      "표의 한 행을 설명하는 문단은 어떻게 찾을까?",
      "Which paragraph explains a particular row in a table?"
    ],
    "summary": [
      "HELIOS는 질문과 관련된 표의 일부와 문단을 쌍으로 찾습니다. 유망한 쌍에서 출발해 근거를 더 모은 뒤 언어 모델이 서로 연결된 내용을 함께 검토합니다.",
      "HELIOS finds pairs of table fragments and passages relevant to a question. It follows promising links to collect more evidence, then asks a language model to examine the connected facts together."
    ],
    "url": "https://aclanthology.org/2025.acl-long.1559/",
    "code": "https://github.com/pshlego/HELIOS"
  },
  {
    "id": "safe",
    "year": 2025,
    "venue": "EMNLP",
    "demo": false,
    "area": [
      "AI",
      "Systems"
    ],
    "name": "SAFE",
    "title": "SAFE: Schema-Driven Approximate Distance Join for Efficient Knowledge Graph Querying",
    "authors": "S. Lee, S. Park, W. Han",
    "topic": "Knowledge graphs",
    "question": [
      "AI가 관계 이름을 잘못 써도 답을 찾을 수 있을까?",
      "Can we find an answer if AI gets a relationship name wrong?"
    ],
    "summary": [
      "SAFE는 지식 그래프에 어떤 종류의 대상과 관계가 있는지 작은 지도로 요약합니다. 이 지도와 AI가 만든 질문의 구조를 대조해 실제 데이터에 맞는 검색 경로를 찾습니다.",
      "SAFE builds a compact map of the types of entities and relationships in a knowledge graph. It compares the query proposed by AI with that map to find a path that fits the actual data."
    ],
    "url": "https://aclanthology.org/2025.emnlp-main.883/",
    "code": "https://github.com/Leesangoh/SAGE"
  },
  {
    "id": "lilac",
    "year": 2025,
    "venue": "EMNLP",
    "demo": false,
    "area": [
      "AI"
    ],
    "name": "LILaC",
    "title": "LILaC: Late Interacting in Layered Component Graph for Open-domain Multimodal Multihop Retrieval",
    "authors": "J. Yun, D. Lee, W. Han",
    "topic": "Multimodal retrieval",
    "question": [
      "사진 한 장에서 출발해 다른 문서의 표까지 찾을 수 있을까?",
      "Can a photo lead us to a table in another document?"
    ],
    "summary": [
      "LILaC은 문단과 표, 이미지 사이의 연결을 큰 단위와 작은 단위로 나눠 기록합니다. 먼저 관련 있는 부분을 넓게 찾고 그 안에서 세부 단서를 비교합니다.",
      "LILaC connects paragraphs, tables and images at two levels of detail. It first finds promising sections, then compares fine details to trace clues across documents."
    ],
    "url": "https://aclanthology.org/2025.emnlp-main.1037/",
    "code": "https://github.com/joohyung00/lilac"
  },
  {
    "id": "trial",
    "year": 2025,
    "venue": "EMNLP",
    "demo": false,
    "area": [
      "AI"
    ],
    "name": "TRIAL",
    "title": "TRIAL: Token Relations and Importance Aware Late-interaction for Accurate Text Retrieval",
    "authors": "H. Kang, I. Kim, W. Han",
    "topic": "Text retrieval",
    "question": [
      "검색어의 모든 단어에 같은 점수를 줘도 될까?",
      "Should every word in a search count equally?"
    ],
    "summary": [
      "검색 모델은 단어나 구를 더 작은 조각으로 나눠 비교합니다. TRIAL은 각 조각의 중요도와 서로의 관계를 반영해 문서가 질문과 얼마나 관련 있는지 계산합니다.",
      "Search models often split words and phrases into smaller pieces. TRIAL scores a document by considering both the importance of each piece and its relationship to the others."
    ],
    "url": "https://aclanthology.org/2025.emnlp-main.854/",
    "code": "https://github.com/postechdblab/TRIAL"
  },
  {
    "id": "mad",
    "year": 2025,
    "venue": "BigData",
    "demo": false,
    "area": [
      "AI"
    ],
    "name": "MAD",
    "title": "MAD: Multimodal Framework for Adaptive Time-Series Anomaly Detection",
    "authors": "J. Seok, W. Han",
    "topic": "Anomaly detection",
    "question": [
      "AI가 센서 그래프를 보고 이상 탐지 방법을 고를 수 있을까?",
      "Can AI choose an anomaly detector by looking at a chart?"
    ],
    "summary": [
      "MAD는 여러 센서에서 수집한 신호를 추려 그래프로 그립니다. 이미지와 글을 함께 읽는 AI가 신호마다 어울리는 이상 탐지 방법을 고릅니다.",
      "MAD reduces a large set of signals to a smaller set and plots them. An AI model that reads images and text chooses a detection method for each signal."
    ],
    "url": "https://ieeexplore.ieee.org/document/11402523",
    "code": "https://github.com/seokjeongeum/MAD"
  },
  {
    "id": "fastest",
    "year": 2024,
    "venue": "VLDB",
    "demo": false,
    "area": [
      "Theory",
      "Systems"
    ],
    "name": "FaSTest",
    "title": "Cardinality Estimation of Subgraph Matching: A Filtering-Sampling Approach",
    "authors": "W. Shin, S. Song, K. Park, W. Han",
    "topic": "Randomized algorithms",
    "question": [
      "모두 세지 않고도 그래프 속 패턴의 개수를 알 수 있을까?",
      "Can we estimate how often a pattern occurs without counting every match?"
    ],
    "summary": [
      "FaSTest는 패턴과 맞지 않는 후보를 걸러낸 뒤 나머지에서 표본을 뽑습니다. 트리 구조의 표본을 뽑을 때는 추정값의 오차 범위를 계산해 언제 멈출지 정합니다.",
      "FaSTest rules out impossible matches and samples the remaining candidates. In its tree sampling step, a statistical confidence interval tells the algorithm when it has enough samples."
    ],
    "url": "https://www.vldb.org/pvldb/vol17/p1697-park.pdf",
    "code": "https://github.com/SNUCSE-CTA/FaSTest"
  },
  {
    "id": "time",
    "year": 2024,
    "venue": "ICDE",
    "demo": false,
    "area": [
      "Theory",
      "Systems"
    ],
    "name": "Temporal Matching",
    "title": "Time-Constrained Continuous Subgraph Matching Using Temporal Information for Filtering and Backtracking",
    "authors": "S. Min, J. Jang, K. Park, D. Giammarresi, G. Italiano, W. Han",
    "topic": "Temporal graphs",
    "question": [
      "메시지를 주고받은 순서까지 맞는 패턴을 찾으려면?",
      "Can we match a pattern when the order of events matters?"
    ],
    "summary": [
      "새 메시지가 들어올 때마다 정해진 순서로 연락이 오간 사람들을 찾는 문제를 생각해 보세요. 이 알고리즘은 시간 순서가 맞을 수 없는 연결을 미리 걸러내고 탐색 중에도 불필요한 경로를 건너뜁니다.",
      "Imagine checking each new message for a chain of contacts in a specific order. The algorithm uses timestamps to remove impossible links early and skip redundant paths as it searches."
    ],
    "url": "https://arxiv.org/abs/2312.10486"
  },
  {
    "id": "asm",
    "year": 2024,
    "venue": "SIGMOD",
    "demo": false,
    "area": [
      "Systems",
      "Theory",
      "AI"
    ],
    "name": "ASM",
    "title": "ASM: Harmonizing Autoregressive Model, Sampling, and Multi-dimensional Statistics Merging for Cardinality Estimation",
    "authors": "K. Kim, S. Lee, I. Kim, W. Han",
    "topic": "Cardinality estimation",
    "question": [
      "표 두 개를 합치기 전에 결과가 몇 줄일지 예측할 수 있을까?",
      "Can we predict how many rows a join will produce?"
    ],
    "summary": [
      "ASM은 각 표에서 값들이 함께 나타나는 규칙을 학습하고 표본을 뽑아 여러 표의 통계를 합칩니다. 표를 연결하는 여러 열 사이의 상관관계를 반영해 결과 크기를 추정합니다.",
      "ASM learns which values occur together in each table and uses samples to combine the statistics. Its estimates account for correlations between the columns that connect tables."
    ],
    "url": "https://doi.org/10.1145/3639300",
    "code": "https://github.com/postechdblab/ASM"
  },
  {
    "id": "delta",
    "year": 2024,
    "venue": "SIGMOD",
    "demo": false,
    "area": [
      "Systems"
    ],
    "name": "Delta Queries",
    "title": "In-depth Analysis of Continuous Subgraph Matching in a Common Delta Query Compilation Framework",
    "authors": "Y. Lee, K. Kim, W. Lee, W. Han",
    "topic": "Graph algorithms",
    "question": [
      "더 빠른 이유가 알고리즘일까, 구현 방식일까?",
      "Is the algorithm faster, or is the code better?"
    ],
    "summary": [
      "계속 변하는 그래프에서 새로 생긴 패턴을 찾는 여러 알고리즘을 비교했습니다. 같은 도구로 각 알고리즘의 코드를 생성해 어떤 설계 선택이 성능을 바꾸는지 분석했습니다.",
      "We compared algorithms that detect new patterns in a changing graph. Generating code for each one with the same tool helped isolate which design choices affected performance."
    ],
    "url": "https://doi.org/10.1145/3654950"
  },
  {
    "id": "doppelganger",
    "year": 2024,
    "venue": "SIGMOD",
    "demo": false,
    "area": [
      "Systems"
    ],
    "name": "DoppelGanger++",
    "title": "DoppelGanger++: Towards Fast Dependency Graph Generation for Database Replay",
    "authors": "W. Lee, J. Ha, W. Han, C. Park, M. Park, J. Han, J. Lee",
    "topic": "Database replay",
    "question": [
      "같은 결과를 내려면 어떤 요청의 순서를 지켜야 할까?",
      "Which requests must stay in order to reproduce a database run?"
    ],
    "summary": [
      "DoppelGanger++는 데이터베이스 요청 기록을 한 번 훑으며 순서를 지켜야 하는 요청들을 그래프로 연결합니다. 이 그래프를 이용하면 서로 영향을 주지 않는 요청은 동시에 다시 실행할 수 있습니다.",
      "DoppelGanger++ scans a database log once to build a graph of requests that must stay in order. The graph lets a test system replay independent requests in parallel."
    ],
    "url": "https://doi.org/10.1145/3639322"
  },
  {
    "id": "recg",
    "year": 2024,
    "venue": "VLDB",
    "demo": false,
    "area": [
      "Systems"
    ],
    "name": "ReCG",
    "title": "ReCG: Bottom-Up JSON Schema Discovery Using a Repetitive Cluster-and-Generalize Framework",
    "authors": "J. Yun, B. Tak, W. Han",
    "topic": "Data discovery",
    "question": [
      "형식이 제각각인 JSON 파일에서 공통 규칙을 찾으려면?",
      "Can we infer a shared structure from different JSON files?"
    ],
    "summary": [
      "ReCG는 JSON 문서의 가장 안쪽부터 비슷한 구조를 묶어 공통 규칙을 만듭니다. 바깥쪽으로 이동하며 규칙을 합쳐 문서 전체의 구조를 설명합니다.",
      "ReCG starts with the innermost parts of JSON documents and groups similar structures into common rules. It works outward, combining those rules into a description of the full documents."
    ],
    "url": "https://www.vldb.org/pvldb/vol17/p3538-han.pdf",
    "code": "https://github.com/postechdblab/VLDB2024_ReCG"
  },
  {
    "id": "asm-demo",
    "year": 2024,
    "venue": "SIGMOD",
    "demo": true,
    "area": [
      "Systems",
      "AI"
    ],
    "name": "ASM in Action",
    "title": "ASM in Action: Fast and Practical Learned Cardinality Estimation",
    "authors": "S. Lee, K. Kim, W. Han",
    "topic": "Query optimization",
    "question": [
      "데이터베이스가 계산한 예상 행 수는 얼마나 정확할까?",
      "How close is a database’s row estimate to the actual count?"
    ],
    "summary": [
      "데모에서는 ASM이 표마다 학습한 통계와 표본을 조합해 예상 행 수를 계산하는 과정을 보여 줍니다. 다른 방법과 비교해 추정에 걸리는 시간과 정확도를 살펴볼 수 있습니다.",
      "The demo shows how ASM combines learned statistics from each table with samples to predict a row count. You can compare the time and accuracy of its estimates with other methods."
    ],
    "url": "https://doi.org/10.1145/3626246.3654728"
  },
  {
    "id": "doppelganger-demo",
    "year": 2024,
    "venue": "VLDB",
    "demo": true,
    "area": [
      "Systems"
    ],
    "name": "DoppelGanger++ in Action",
    "title": "DoppelGanger++ in Action: A Database Replay System with Fast Dependency Graph Generation",
    "authors": "W. Lee, J. Ha, W. Han, C. Park, M. Park, J. Han",
    "topic": "Database testing",
    "question": [
      "실제 서비스의 요청을 테스트 환경에서 재현하려면?",
      "How can we replay real database traffic in a test environment?"
    ],
    "summary": [
      "SAP HANA에서 요청을 기록하고 테스트 환경에서 다시 실행하는 과정을 보여 줍니다. 요청 사이의 선후 관계를 나타내는 그래프가 어떻게 작아지는지 기존 방식과 비교할 수 있습니다.",
      "The demo follows a workload from capture in SAP HANA to replay on a test system. It shows how the graph of ordering constraints becomes more compact than with the previous method."
    ],
    "url": "https://www.vldb.org/pvldb/vol17/p4313-han.pdf"
  }
];

// Add confirmed, public acceptances with a stable ID, conference year and bilingual description.
const acceptedPapers = [
  {
    "id": "future0",
    "venue": "SIGMOD",
    "year": 2027,
    "title": "CADENZA: Compiling Natural-Language Intent into Task-Specific Operator DAGs for Semantic Query Processing",
    "url": "https://dl.acm.org/doi/10.1145/3837103",
    "areas": [
      "turbolynx",
      "cadenza"
    ],
    "description": [
      "자연어로 표현한 질의를 작업에 맞는 연산자 조합으로 바꾼다",
      "Natural language requests compile into task-specific query plans"
    ],
    "publicationId": "p96f3137ff",
    "authors": "Ha, J., Park, Y., and Han, W.",
    "demo": false,
    "urlKind": "paper"
  },
  {
    "id": "future1",
    "venue": "SIGMOD",
    "year": 2027,
    "title": "Cache Replacement in Direct-Access Cloud OLAP—An Experimental Comparison and Practical Guidance",
    "url": "https://dl.acm.org/doi/10.1145/3856320",
    "areas": [
      "turbolynx"
    ],
    "description": [
      "클라우드 분석에서 캐시 교체 정책에 따라 비용이 어떻게 달라지는지 비교한다",
      "Experiments compare cache replacement policies for cloud analytics"
    ],
    "publicationId": "pe106faee2",
    "authors": "Yoon, T., Lee, T., Lee, J., Kim, K., Tak, B., and Han, W.",
    "demo": false,
    "urlKind": "paper"
  },
  {
    "id": "future2",
    "venue": "VLDB",
    "name": "TPU Query Processing",
    "authors": "Ha, J., Chung, Y., Caminal, H., Kamath, A., Özcan, F., Krishnamurthy, A., and Levy, H.",
    "featured": true,
    "year": 2027,
    "title": "The Case for TPU-Accelerated Analytical Query Processing",
    "url": "https://dslab.postech.ac.kr/publications/#pb8b4ab419",
    "areas": [
      "turbolynx"
    ],
    "description": [
      "JAX/XLA로 관계형 연산을 구현해 TPC-H 분석 질의 전체를 TPU에서 실행합니다.",
      "The paper implements relational operators in JAX/XLA to run the full TPC-H analytical workload on TPUs."
    ],
    "publicationId": "pb8b4ab419",
    "demo": false,
    "urlKind": "publication-list"
  },
  {
    "id": "future3",
    "venue": "VLDB",
    "year": 2027,
    "title": "From Search Knobs to Workload Depth: Workload-Calibrated ANNS Evaluation for Cross-Modal Retrieval",
    "url": "https://dslab.postech.ac.kr/publications/#p233f426b3",
    "areas": [
      "fif",
      "cadenza"
    ],
    "description": [
      "실제 검색 깊이를 반영해 이미지와 텍스트 사이의 근사 최근접 탐색을 평가한다",
      "Cross-modal search benchmarks account for the depth real workloads require"
    ],
    "urlKind": "publication-list",
    "publicationId": "p233f426b3",
    "authors": "Yun, H., Kim, H., and Han, W.",
    "demo": false
  },
  {
    "id": "canopy",
    "venue": "ICLR",
    "year": 2027,
    "name": "CANOPY",
    "title": "CANOPY: Adaptive-Granularity Evidence Compression for Multimodal RAG",
    "authors": "Yun, H., Kim, J., and Han, W.",
    "url": "https://dslab.postech.ac.kr/publications/#pd9cd330d2",
    "urlKind": "publication-list",
    "areas": [
      "fif"
    ],
    "description": [
      "검색한 글·표·영상에서 질문에 필요한 근거를 찾고, 주변 맥락을 얼마나 남길지 부분마다 결정합니다. 근거가 부족하면 빠진 정보를 다시 검색합니다.",
      "After retrieving text, tables, or video, CANOPY decides how much surrounding context to retain for each relevant region. When the evidence is insufficient, it searches for the missing information."
    ],
    "publicationId": "pd9cd330d2",
    "demo": false
  },
  {
    "id": "act-with-intent",
    "venue": "ICLR",
    "year": 2027,
    "name": "Act with Intent",
    "title": "Act with Intent: Distilling Behavior Intent for Vision-Language-Action Models",
    "authors": "Lee, S., Mo, S., and Han, W.",
    "url": "https://dslab.postech.ac.kr/publications/#pd94ccde69",
    "urlKind": "publication-list",
    "areas": [
      "cup"
    ],
    "description": [
      "교사 모델이 시연 영상과 지시를 보고 각 동작 구간의 목적을 추론합니다. 로봇은 이 목적으로 학습하고, 실행할 때는 현재 관측과 지시로 목적을 추정해 다음 동작을 정합니다.",
      "A teacher model infers the purpose of each demonstrated action segment from the video and instruction. The robot learns from these targets and infers the current purpose from its own inputs when deciding how to act."
    ],
    "publicationId": "pd94ccde69",
    "demo": false
  },
  {
    "id": "activesaddler",
    "venue": "ICLR",
    "year": 2027,
    "name": "ActiveSaddler",
    "title": "ActiveSaddler: Automated Curriculum Learning for Agent Harness Optimization",
    "authors": "Park, S., Kim, W., Zhang, J., Han, W., Gao, P., Park, C., Yao, Y., Fu, R., Nallipogu, E., Lin, Q., and Rühle, V.",
    "url": "https://dslab.postech.ac.kr/publications/#pad94ed857",
    "urlKind": "publication-list",
    "areas": [
      "autosaddler"
    ],
    "description": [
      "에이전트의 반복 실패를 유형별로 묶고, 어디를 더 연습하면 성능이 나아질지 추정해 다음 과제를 고릅니다. 새로운 실패도 찾을 수 있도록 아직 시도하지 않은 과제를 함께 탐색합니다.",
      "ActiveSaddler groups recurring agent failures and picks new practice tasks according to where further improvement looks promising. It also tries unseen tasks to discover new failure patterns."
    ],
    "publicationId": "pad94ed857",
    "demo": false
  },
  {
    "id": "p82512040b",
    "publicationId": "p82512040b",
    "title": "RAISE: Loss-Aware, Direction-Free Retrieval over Hierarchical Documents",
    "authors": "Yun, J., Lee, D., Ren, M., and Han, W.",
    "venue": "ICLR",
    "year": 2027,
    "demo": false,
    "url": "https://dslab.postech.ac.kr/publications/#p82512040b",
    "urlKind": "publication-list",
    "areas": [
      "fif"
    ],
    "description": [
      "RAISE는 문서의 각 요약을 하위 내용과 비교해 빠진 세부 정보를 기록하고, 그 정보가 나온 곳을 연결합니다. 질문과 일치하는 단서가 있으면 해당 지점에서 탐색을 시작해 상위 절과 하위 자료를 오가며 근거를 찾습니다.",
      "RAISE compares each summary with the material it covers and records omitted details alongside links to their sources. A question can match one of these details directly, letting the search start there and move up or down the document hierarchy to find evidence."
    ],
    "name": "RAISE"
  }
];
