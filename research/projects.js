const projectIdeas = {
  "p82512040b": [["가상의 제품 설명서 10개를 만들고 각 절의 요약에서 규격 하나씩을 빼세요. 같은 질문과 검색 방식으로 요약만 검색할 때와 누락된 규격도 검색할 때를 비교하세요. 처음 찾은 세 절에 정답이 있는 비율을 측정하세요.","Create ten mock product manuals and omit one specification from each section summary. With the same questions and ranking method, search summaries alone and then include the omitted specifications. Measure how often the top three sections contain the answer."],["두 방식의 상위 3개 검색 결과 적중률과 정답을 놓친 질문 목록","A table of top-three hit rates and a list of questions each method missed"]],
  turbolynx: [
    ['속성이 제각각인 합성 그래프를 만들고 경로 탐색 뒤 집계를 수행하세요. 속성별로 데이터를 묶는 방식과 단일 저장 방식의 실행 시간을 비교해 보세요.',
     'Generate a graph with uneven node properties. Run traversal followed by aggregation and compare grouped storage with a single layout.'],
    ['데이터 생성 코드와 그래프 크기별 실행 시간 표', 'A data generator and a runtime table by graph size']
  ],
  cup: [
    ['비슷한 물체의 공개 사진이나 직접 찍은 사진으로 참조 사진 수와 조명을 바꿔 보세요. 같은 특징 추출기로 목표 물체 선택률을 측정하세요.',
     'Use public or self-taken photos of similar objects. Vary lighting and the number of reference photos, and measure target-selection accuracy with the same feature extractor.'],
    ['조건별 선택 정확도와 오인 사례', 'Selection accuracy by condition and examples of mix-ups']
  ],
  autosaddler: [
    ['로컬의 모의 도구를 쓰는 간단한 질의 에이전트에서 실패 로그를 모으세요. 도구 설명 한 곳을 수정한 다음 새 과제에서 성공률과 재시도 횟수를 비교하세요.',
     'Collect failures from a toy query agent using mocked local tools. Revise one tool description and compare success and retries on held-out tasks.'],
    ['실패 유형 목록과 수정 전후 결과표', 'A failure taxonomy and a before-and-after results table']
  ],
  hiq: [
    ['작은 다단계 질의 세트에서 항상 답하기, 항상 더 검색하기, 확신도에 따라 검색하기를 비교하세요. 정답률과 추가 검색 횟수를 함께 기록하세요.',
     'On a small multi-hop QA set, compare always answering, always searching again, and confidence-based search. Record both answer accuracy and extra searches.'],
    ['검색 기준에 따른 정확도·검색 횟수 그래프', 'An accuracy-versus-searches plot across thresholds']
  ],
  fif: [
    ['정답이 있는 작은 문서 그래프를 만들고 막힌 경로를 표시하세요. 실패 기록을 보관하는 탐색과 보관하지 않는 탐색이 같은 경로를 몇 번 다시 방문하는지 비교하세요.',
     'Build a small document graph with known answers and dead ends. Compare how often a search revisits the same paths with and without a record of failures.'],
    ['질의별 탐색 경로와 재방문 횟수', 'Search traces and revisit counts by question']
  ],
  sparta: [
    ['공개 표와 짧은 설명문을 연결해 개수·비교 질의를 만드세요. SQL로 정답을 구한 뒤 사람이 표본 문항을 읽고 문항과 정답의 일치 여부를 확인하세요.',
     'Link public tables with short text and create count and comparison questions. Produce gold answers with SQL, then manually check a sample of question–answer pairs.'],
    ['질의·정답 세트, SQL과 수작업 검증 기록', 'A question set with gold answers, SQL and manual checks']
  ],
  batcher: [
    ['같은 데이터 파일을 읽는 작은 SQL 질의를 모으세요. 개별 실행, 고정 크기 묶음, 공통 스캔 기반 묶음을 비교하고 전체 시간과 개별 응답 시간을 기록하세요.',
     'Collect small SQL queries that read the same files. Compare separate execution, fixed-size batches and grouping by common scans using total runtime and query latency.'],
    ['묶음 크기별 실행 시간과 응답 시간 표', 'Runtime and latency by batch size']
  ],
  trace: [
    ['공개 표에서 일부 값을 가리고 관련 문단으로 값을 복구하세요. 정확히 복구된 셀의 비율과 개수·합계 질의의 최종 오차를 함께 측정하세요.',
     'Mask cells in a public table and recover them from accompanying text. Measure correct cell recovery and the resulting error in count and sum queries.'],
    ['가린 셀 목록, 복구 결과, 질의 오차표', 'The masked cells, their recovered values and query errors']
  ],
  cadenza: [
    ['공개 상품 사진과 설명을 매칭하는 질의에서 사진 설명문 기반 방식과 로고 단서 기반 방식을 비교하세요. 같은 정답 세트에서 정확도와 처리 비용을 재세요.',
     'Match public product photos to descriptions using captions and logo cues. Compare accuracy and processing cost on the same labeled set.'],
    ['비용·정확도 표와 방법별 오류 예시', 'A cost–accuracy table and errors from each method']
  ],
  'turbolynx-demo': [
    ['속성 구성이 다른 소형 그래프를 만들어 같은 집계 질의를 실행하세요. 필요한 속성이 없는 묶음을 건너뛸 때 읽은 레코드 수가 어떻게 바뀌는지 확인하세요.',
     'Use a small graph with mixed property layouts. Run the same aggregation and count how many records you read when groups without the required property can be skipped.'],
    ['입력 데이터, 실행 계획과 읽은 레코드 수 비교', 'Input data, query plans and record counts']
  ],
  themis: [
    ['조인 키가 일부 값에 몰린 합성 데이터를 만들고 파티션별 작업량을 기록하세요. 정적 분할과 작업 재분배를 소형 시뮬레이터에서 비교하세요.',
     'Generate skewed join keys and log work per partition. Compare static assignment with work redistribution in a small simulator.'],
    ['파티션별 작업량 분포와 최대 처리 시간', 'Per-partition workload distributions and maximum completion time']
  ],
  helios: [
    ['표와 문단이 함께 필요한 질문을 구성하세요. 표 검색, 문단 검색, 두 근거를 연결한 검색에서 필요한 근거가 top-k에 들어오는지 비교하세요.',
     'Create questions that need both a table and a paragraph. Compare table-only, text-only and paired retrieval on whether the required evidence appears in the top k.'],
    ['근거 정답 목록과 top-k 검색 평가표', 'Evidence labels and a top-k retrieval comparison']
  ],
  safe: [
    ['작은 공개 지식 그래프와 질의 패턴을 준비하세요. 노드·관계 유형으로 후보를 줄이기 전후의 후보 수와 정답 누락을 비교하세요.',
     'Prepare a small public knowledge graph and query patterns. Filter candidates by node and relation type, then measure candidate counts and any missed matches.'],
    ['질의별 후보 수와 누락 사례', 'Candidate counts and missed matches by query']
  ],
  lilac: [
    ['텍스트와 표·이미지 캡션을 연결한 자료를 준비하세요. 문서 단위 검색 뒤 세부 자료를 다시 찾는 방식과 세부 자료를 한 번에 검색하는 방식을 비교하세요.',
     'Link text with tables and image captions. Compare retrieving documents before their components with retrieving all components in a single pass.'],
    ['질의별 근거 순위와 검색량 비교', 'Evidence ranks and search volume by question']
  ],
  trial: [
    ['짧은 텍스트 질의에서 각 토큰을 균등 반영한 순위와 희소한 토큰에 가중치를 준 순위를 비교하세요. 가중치에 따라 정답 문서 순위가 이동하는 사례를 분석하세요.',
     'Compare uniform token scoring with extra weight on rarer tokens for short text queries. Analyze how the rank of each relevant document changes.'],
    ['검색 순위 비교표와 순위 변동 사례', 'Retrieval rankings and cases with notable rank changes']
  ],
  mad: [
    ['공개 시계열에 급등과 완만한 변화를 합성해 넣으세요. 고정 임계값과 구간별 탐지 방법 선택을 비교해 탐지율과 오탐율을 기록하세요.',
     'Inject spikes and gradual changes into public time-series data. Compare a fixed threshold with choosing a detector per segment, and record detection and false-positive rates.'],
    ['이상 유형별 탐지 결과와 오탐 사례', 'Detection results by anomaly type and examples of false positives']
  ],
  fastest: [
    ['작은 그래프의 삼각형 수를 정확히 센 뒤 균일 표본과 층화 표본으로 추정하세요. 같은 표본 수에서 반복 실행의 평균과 오차 분포를 비교하세요.',
     'Count triangles exactly in small graphs, then estimate with uniform and stratified sampling. Compare the mean estimate and error spread at the same sample size.'],
    ['그래프 생성 코드와 표본 크기별 추정 오차 그래프', 'A graph generator and estimation-error curves by sample size']
  ],
  time: [
    ['시간표가 붙은 합성 그래프에서 정해진 순서의 패턴을 찾으세요. 시간 조건을 탐색 초반에 검사할 때와 마지막에 검사할 때 방문 후보 수를 비교하세요.',
     'Search a synthetic temporal graph for patterns with a required edge order. Compare candidate counts when time constraints are checked early and after matching.'],
    ['시간 조건별 정답과 방문 후보 수 비교', 'Matches and visited candidates under each time constraint']
  ],
  asm: [
    ['열 간 상관관계를 조절한 합성 테이블을 조인하세요. 독립 가정 추정과 표본 기반 추정의 결과를 실제 행 수와 비교해 Q-error를 보고하세요.',
     'Join synthetic tables with adjustable column correlation. Compare independence and sampling estimates with actual cardinalities and report Q-error.'],
    ['상관도·표본 수에 따른 추정 오차표', 'Estimation error by correlation and sample size']
  ],
  delta: [
    ['간선 삽입·삭제가 반복되는 그래프에서 매번 전체 패턴을 계산하는 방식과 영향을 받는 부분만 갱신하는 방식을 비교하세요.',
     'On a graph with repeated edge insertions and deletions, compare recomputing all matches with updating only the affected matches.'],
    ['갱신마다 정답이 일치하는지와 처리 시간 기록', 'Match agreement and per-update runtimes']
  ],
  doppelganger: [
    ['같은 키를 읽거나 쓰는 합성 요청 기록을 만드세요. 충돌하는 요청을 연결한 의존 그래프로 병렬 재실행하고 직렬 실행의 최종 상태와 대조하세요.',
     'Generate traces with reads and writes on shared keys. Replay using a dependency graph and compare the final state with serial execution.'],
    ['입력 로그, 의존 그래프와 상태 일치 검증', 'Input logs, a dependency graph and final-state checks']
  ],
  recg: [
    ['선택 필드와 배열 구조가 조금씩 다른 JSON을 만드세요. 구조가 비슷한 문서를 묶어 얻은 스키마와 전체 필드의 합집합을 사용하는 스키마를 새 문서로 비교하세요.',
     'Generate JSON documents with different optional fields and arrays. Compare clustered schemas and a single union schema on held-out documents.'],
    ['스키마별 검증 통과율과 과잉 허용 사례', 'Validation coverage and cases each schema admits too broadly']
  ],
  'asm-demo': [
    ['작은 테이블을 준비하고 조인 조건을 바꾸면서 실제 결과 행 수와 두 추정기의 결과를 함께 표시하는 실험 스크립트를 만드세요.',
     'Build a small script that varies join conditions and shows the true cardinality alongside estimates from two baselines.'],
    ['실행 가능한 예제와 추정 시간·오차 표', 'A runnable example and a latency–error table']
  ],
  'doppelganger-demo': [
    ['로컬 데이터베이스의 합성 요청 몇 개를 재실행하세요. 중복 의존 간선을 제거하기 전후에 순서 제약과 최종 상태가 유지되는지 확인하세요.',
     'Replay a small synthetic workload on a local database. Check that ordering constraints and the final state are preserved after removing redundant dependency edges.'],
    ['원본·축소 그래프와 재실행 결과', 'Original and reduced graphs with replay results']
  ],
  future0: [
    ['인공 멀티모달 자료에서 자연어 질의 하나를 필터·정렬·검증 단계로 나누세요. 단계별로 다른 방법을 쓰는 계획을 단일 방식과 비교하세요.',
     'Break one natural-language query over synthetic multimodal data into filter, sort and verification steps. Compare a mixed-method plan with a single approach.'],
    ['실행 계획 두 개와 품질·비용 비교표', 'Two query plans and a quality–cost comparison']
  ],
  future1: [
    ['작은 접근 로그를 만들어 두 캐시 교체 정책을 시뮬레이션하세요. 순차 접근과 반복 접근에서 적중률과 다시 읽은 바이트 수를 비교하세요.',
     'Simulate two cache eviction policies on small traces. Compare hit rate and bytes read again under sequential and repeated access.'],
    ['워크로드별 적중률과 재읽기 비용 그래프', 'Hit rate and reread cost by workload']
  ],
  future2: [
    ['합성 테이블에서 TPC-H Q1과 같은 그룹 집계를 NumPy와 JAX로 구현하세요. 결과가 같은지 확인하고 입력 크기별 실행 시간을 첫 컴파일 시간과 반복 실행 시간으로 나눠 측정하세요.',
     'Implement a TPC-H Q1 style grouped aggregation over synthetic tables in NumPy and JAX. Verify output agreement and measure first-run compilation and steady-state runtime separately.'],
    ['두 구현과 입력 크기별 컴파일·실행 시간 표', 'Both implementations and a timing table across input sizes']
  ],
  future3: [
    ['공개 이미지·텍스트 임베딩의 근사 검색에서 반환할 후보 수를 바꾸세요. 검색 깊이에 따른 정답 포함률과 응답 시간을 비교하세요.',
     'Vary the candidate depth for approximate search over public image and text embeddings. Compare recall and latency at different depths.'],
    ['검색 깊이별 recall과 지연 시간 그래프', 'Recall and latency curves by search depth']
  ],
  canopy: [
    ['공개 문서의 표와 설명문으로 질문 30개를 만들고 정답 근거를 표시하세요. 같은 검색 결과에서 근거 전체를 쓰는 방식, 고정 길이로 자르는 방식, 필요한 경우 표 제목이나 주변 문장을 남기는 방식을 비교하세요.',
     'Write 30 questions over tables and passages from public documents and label the supporting evidence. With the same retrieved items, compare full context, fixed-length excerpts, and excerpts that keep a table heading or neighboring sentence when needed.'],
    ['질문별 근거 보존율과 입력 토큰 수 비교표', 'A comparison of evidence retention and input token counts by question']
  ],
  'act-with-intent': [
    ['2D 격자에서 물체를 집어 목표 위치에 놓는 시연을 만드세요. 다음 행동만 학습한 작은 모델과 접근·운반·놓기 같은 중간 목표도 함께 학습한 모델을 처음 보는 물체 배치에서 비교하세요.',
     'Generate demonstrations of picking up and placing objects in a 2D grid. Compare a small model trained on the next action with one also trained on intermediate goals such as approach, carry, and place. Test both on unseen layouts.'],
    ['격자 시뮬레이터와 배치별 과제 성공률', 'A grid simulator and task success rates by layout']
  ],
  activesaddler: [
    ['합성 상품 목록을 조회하는 에이전트의 실패를 필터 누락, 단위 변환, 동명이품 혼동으로 나누세요. 같은 개선 횟수에서 연습 문제를 고정 순서로 푸는 방식과 최근 개선 여지가 큰 유형을 우선하는 방식을 새 질문으로 평가하세요.',
     'Group failures on a toy catalog QA agent into missed filters, unit errors, and name ambiguity. With the same number of revision rounds, compare a fixed practice order and one that prioritizes failure types with the most room for improvement. Evaluate on held-out questions.'],
    ['실패 유형별 선택 이력과 평가 질문 정답률 곡선', 'Practice selections by failure type and held-out accuracy curves']
  ]
};
