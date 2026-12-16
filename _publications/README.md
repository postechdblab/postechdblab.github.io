# POSTECH Data Systems Lab · Publications

연구실의 [공개 논문 목록](https://dslab.postech.ac.kr/publications/)을 2026년 12월 16일에 확인한 정적 페이지입니다. 게시 연도는 연구실 목록의 행사 연도를 따릅니다. 2027년 채택 논문을 포함합니다. 별도 서버 프로그램이나 외부 CDN을 사용하지 않습니다.

## 서버에 적용하기

**현재 상태(2026-12-16): 숨김 페이지.** `publications-new/`가 배포 폴더(원본 압축파일의 `dist/`)이고 https://dslab.postech.ac.kr/publications-new/ 로만 열립니다. 메뉴에 링크가 없고 검색엔진 제외(noindex)가 들어 있습니다. 공개 중인 논문 페이지는 여전히 `_pages/publications.md`와 `_data/publications/*.yml`입니다. 정식 교체 때는 `src/page.html`의 robots meta를 지우고, `publications-new/`를 `publications/`로 바꾸고(`build.mjs`의 경로 포함), `_pages/publications.md`를 제거합니다. `_publications/`는 밑줄로 시작하므로 Jekyll이 공개하지 않습니다.

원래 연구실 메뉴와 연락처는 그대로 연결됩니다. 검색과 저장은 현재 브라우저에서 작동합니다. 다른 기기에 동기화되지 않습니다. 특정 논문의 링크를 전달하려면 웹에 올라간 페이지에서 제목을 누른 뒤 Copy link를 사용하세요.

## 갱신하기

1. `src/records.json`에서 논문을 수정하거나 새 항목을 추가합니다. 기존 논문의 id를 유지해야 저장 목록과 공유 주소가 유지됩니다. 새 항목은 p로 시작하는 고유한 영문·숫자 ID, 연도, 월(알 수 없으면 0), 원본 분류, 제목, 저자, 약칭, 서지 정보, 자료 링크가 필요합니다.
2. 사사 과제는 `src/funding.json`의 projects에 등록하고 papers에서 논문 id에 연결합니다. share는 0~100의 숫자로 입력합니다. 명시된 비율이 없으면 null로 둡니다. printed는 해당 논문에 적힌 이전 과제 번호입니다. source는 공개 원문 또는 서지 정보 URL입니다. 공개된 출처가 없으면 null로 둡니다(예: AutoSaddler는 공개 arXiv판에 과제 사사가 없어 null).
3. 검증한 교신저자 이름과 추가 원문 링크는 `src/credits.json`에 기록합니다. 원본에 표시된 역할만 있는 경우에는 개인 이름을 추정하지 않습니다.
4. Node.js 18 이상에서 이 폴더를 기준으로 `node build.mjs`를 실행해 publications-new/index.html을 갱신합니다. `node build.mjs publications.html`은 독립형 HTML도 생성합니다. 생성한 index.html은 빌드 시 다시 작성됩니다.
5. `python3 -m http.server 8080 --directory ../publications-new --bind 127.0.0.1`로 로컬에서 확인할 수 있습니다.

`src/extract.py`는 개편 전 페이지의 HTML 파일을 읽는 가져오기 도구입니다. 기존 형식으로 저장한 자료를 `python3 src/extract.py old.html imported.json`으로 변환한 뒤 기존 records.json과 비교해 병합하세요. 현재 페이지나 파일을 자동으로 덮어쓰지 않습니다.

## 분류와 데이터 기준

- 302건 중 해외 논문 131편, 국내 논문 85편, 특허 및 출원 49건, 강연 37건입니다. 기본 목록은 해외 논문입니다.
- 같은 해에는 SIGMOD, VLDB, ICDE, PODS, NeurIPS, ICML, ICLR, CVPR, ACL, EMNLP, 기타 게재처 순입니다. 유형 집계는 연구실의 분류를 따라 PVLDB를 저널에 포함합니다. Others의 World Wide Web Journal 특집호 1건도 저널로 집계하며 원래 분류로 필터링할 수 있습니다.
- 122편에 사사 과제가 있고(188건), 그중 24편에 비율이 있습니다. 2026-12-16부터 한욱신 교수 연구실이 수행·참여한 과제만 표시하고 공동연구자의 과제는 뺍니다. 과제 소속은 연구과제 목록, 연구실의 과제별 사사 문서, NTIS 연구책임자로 확인했습니다. 비율은 논문에 명시된 수치만 쓰며, 공동연구자 과제를 뺀 논문은 합계가 100%가 아닐 수 있습니다.
- 특허는 49건 중 44건에 과제가 있고(57건), 그중 6건에 비율이 있습니다. 근거는 출원서·등록공보의 국가연구개발사업 표기와 교내 특허관리시스템(POPS)의 연구과제 항목입니다(2026-12-16 조회). 둘이 다르면 출원서를 따릅니다. 공개 주소가 없어 source는 null입니다. 과제가 하나면 비율을 적지 않습니다. 과제가 없는 5건은 2010년 이전에 출원된 특허로, 자료에 표기가 없습니다.
- 구 과제번호 2018-0-01398과 RS-2018-II181398, 2021-0-00859와 RS-2021-II210859는 각각 같은 과제명으로 연결했습니다. 구 번호도 검색되며 상세 화면에는 원문의 번호가 표시됩니다. 본문 사사, Crossref 기탁 자료, OpenAlex의 지원 정보는 논문별 링크로 확인할 수 있습니다.
- 공식 연구실 목록에 교신저자 55건, 공동교신저자 8건이 표시돼 있었습니다. [Cache Replacement](https://arxiv.org/pdf/2611.33977#page=1)와 [Batcher](https://bigdata.kangwon.ac.kr/publications/)를 공동교신으로 변경하고 [TPU 논문](https://arxiv.org/pdf/2610.22673#page=1)에 명시된 교신저자를 추가했습니다. 현재 교신 54편, 공동교신 10편입니다. [AutoSaddler](https://arxiv.org/pdf/2608.23041)의 저자 목록에는 원문에서 확인한 Yao, Fu, Nallipogu를 추가했습니다. 연구실 표기 외에 개별 이름을 확인한 경우에만 이름을 굵게 표시합니다. 2026-12-16에 공동교신 8편의 이름을 논문 원문으로 확인해 추가했습니다(ReCG, QaaD는 교신→공동교신). 연구실 목록에 단독 교신으로 표시된 논문은 Han, W.를 굵게 표시합니다.
- 인용문은 저장된 서지 정보에서 자동 생성됩니다. 최종 제출 시 출판사 정보 대조를 권장합니다. 일부 옛 링크는 접근 제한 또는 구독이 있을 수 있습니다. 기존 자료 URL 176개를 보존하고 7개 링크를 추가했습니다.
- 검색, 탭, 필터, 테마, 북마크, 공유 링크와 BibTeX 내보내기를 Chrome에서 점검했습니다. 자료 링크 전체의 외부 접속 여부와 기관별 구독 권한은 확인하지 않았습니다.

## 사용한 리소스

[POSTECH 대학 워드마크](https://commons.wikimedia.org/wiki/File:Postech_Logotype.svg)는 [학교의 공식 색상](https://www.postech.ac.kr/eng/about/logo.do)을 따릅니다. Inter 및 Source Serif 4 폰트의 라이선스는 publications-new/FONTS.txt에 있습니다. 상단 그래픽은 publications-new/wave.js에서 그립니다.

학회 로고는 각 게재처를 식별하기 위한 자료입니다. PODS는 2023년 SIGMOD/PODS 공동 행사의 표식을 사용합니다. 행사별 이미지가 없는 이전 ICDE 논문은 연도 없는 ICDE 워드마크를 사용합니다. 나머지 미확인 게재처는 약칭으로 표시합니다.

- [aaai.png](https://aaai.org/wp-content/uploads/2025/12/AAAI-Conference.png)
- [acl.png](https://2025.aclweb.org/assets/images/logos/acl-logo.png)
- [bigdata25.png](https://bigdataieee.org/BigData2025/images/IEEEBigData2025logo.jpg)
- [cvpr2022.png](https://openaccess.thecvf.com/img/cvpr2022.png)
- [cvpr2023.svg](https://openaccess.thecvf.com/img/cvpr2023_logo.svg)
- [emnlp.png](https://2025.emnlp.org/assets/images/logos/emnlp_2025_logo_v1.png)
- [emnlp26.png](https://2026.emnlp.org/assets/images/logos/emnlp_2026_logo_v1.png)
- [icde.png](https://icde2026.github.io/img/icde2026_logo_simple.png)
- [icde21.jpg](https://www.tuc.gr/fileadmin/users_data/all_tuc_site/_uploads/ICDE_2021.jpg)
- [icde22sq.png](https://icde2022.ieeecomputer.my/wp-content/uploads/2021/05/cropped-logo-ICDE2022-COLOR-2-1-1-270x270.png)
- [icde24.png](https://icde2024.github.io/images/utrecht_header.png)
- [iclr.svg](https://iclr.cc/static/core/img/ICLR-logo.svg)
- [icml.svg](https://icml.cc/static/core/img/ICML-logo.svg)
- [kdd2.png](https://www.sigmod.org/assets/partners/kdd.png)
- [middleware21.png](https://middleware-conf.github.io/2021/img/middleware-logo.png)
- [neuripsn.svg](https://neurips.cc/static/core/img/neurips-navbar-logo.svg)
- [pods23.jpg](https://2023.sigmod.org/images/SEA-SIGMOD-PODS-2023.jpg)
- [sigmod.png](https://www.sigmod.org/assets/logo/sigmod-current.png)
- [v24.png](https://www.vldb.org/2024/img/logo-2024.png)
- [v26.webp](https://vldb.org/2026/assets/img/logo_simple.webp)
- [v27.webp](https://www.vldb.org/2027/assets/img/vldb2027-logo.webp)
- [vldb.gif](https://www.vldb.org/images/logo.gif)
- 왼쪽 로고: 학회 자체 로고가 없으면 `build.mjs`의 `hosts`에서 주관 학회나 출판사 로고를 정하고, 로고 밑에 약칭을 표시합니다. 그림은 `publications-new/marks/`에 있습니다.
