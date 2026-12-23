# UI 및 콘텐츠 설계

## 목표와 방향

- 개인 포트폴리오를 방문한 사람이 전공, 관심 분야, 학습 상태, 프로젝트와 연락 상태를 파악하도록 구성합니다.
- Blue & White를 기본으로, 한국어 본문과 영어 섹션 제목을 사용합니다.
- 실제로 연결되지 않은 전송 기능은 사용자가 오인하지 않도록 현재 상태를 안내합니다.

## 공개 정보 범위

- 공개: 최인영(Choi In Young), 인제대학교 의료IT학과, 교육 활동/확인된 성과, 프로젝트, GitHub 공개 프로필
- 제외: 학점, 전화번호, 개인 이메일, 상세 주소, 확인되지 않은 소셜 링크
- 실제 사진이 제공되지 않아 `images/profile-placeholder.svg`를 사용합니다. 사진은 1:1 정사각형, 권장 800×800px, JPEG/WebP로 준비해 `index.html` 이미지 경로를 교체합니다.

## 화면 및 기능

- Header: CIY, 섹션 메뉴, 모바일 토글, 테마 토글
- Hero: “HELLO, I'M”, CHOI IN YOUNG, Medical IT & AI Enthusiast 타이핑, 한글 소개, Projects/Contact 링크. 인물 placeholder는 About으로 이동하고 Hero에는 원형 블루 장식만 남김
- About: 기존 자기소개와 placeholder 프로필 이미지를 나란히 배치하고, 모바일에서는 이미지 다음에 소개 텍스트를 쌓음. 학업, 과정 참여, 확인된 성과와 발표는 카드로 요약하며 PoseFit·AI Travel Planner 경험 및 예정된 연구실 활동을 본문에 표시
- Skills: Programming, Web Development, Development Tools, AI & Healthcare. 현재 학습 중인 기술과 프로젝트 사용 경험을 구분하고 숙련도 수치는 표시하지 않음
- Projects: GitHub 공개 저장소만 API 카드로 표시. 로딩/성공/오류/빈 상태, 재시도, All/언어 필터를 유지하며 별도 정적 프로젝트 카드는 만들지 않음
- Contact: 이름/이메일/메시지 입력 검증과 Formspree 전송 상태를 표시. 실제 수신은 2026-12-17 사용자 검증 완료
- Footer: 연도, 이름, GitHub 링크

## 시각 스타일 및 반응형

- Primary `#2563EB`, hover `#1D4ED8`, 배경 `#F8FAFC`, 표면 `#FFFFFF`, 본문 `#0F172A`, 보조 `#64748B`
- 색상/폰트/간격/모서리/그림자 CSS 변수를 `:root`와 `[data-theme="dark"].dark-mode`에 정의. `renderTheme()`가 dataset과 `dark-mode` class를 같은 값으로 전환해 한쪽만 바뀌는 상태를 막음
- 모바일 퍼스트, 600px·768px·1024px 미디어 쿼리
- Header와 내비게이션은 Flexbox, Projects와 Skills는 Grid `repeat(auto-fit, minmax(...))`
- About은 mobile-first 1열, 768px 이상에서 이미지와 소개를 좌우 배치, 1024px 이상에서 소개 영역과 요약 카드 영역을 나란히 배치
- 카드 설명과 이름은 임의의 긴 문자열도 줄바꿈되도록 `overflow-wrap` 적용
- 포커스 표시, skip link, `prefers-reduced-motion` 대응

### 레이아웃 선택 근거

- Flexbox는 한 축 중심 배치이므로 로고·메뉴·버튼을 줄에 놓고 간격을 조절하는 header/nav에 사용합니다 (`.header-inner`, `.nav-list`).
- Grid는 행과 열을 함께 다루므로 카드가 폭에 따라 여러 열을 이루는 Projects와 Skills에 사용합니다 (`.projects-grid`, `.skills-grid`).
- 기본 규칙은 좁은 모바일 폭에서 콘텐츠를 세로 흐름으로 보여 줍니다. 600px에서 About/Skills 카드를 2열로, 768px에서 메뉴와 Hero/Contact를 넓은 배치로, 1024px에서 About 소개/카드 영역을 좌우로 전환합니다. 이 값은 당시 별도 설계 메모가 남아 있지 않아 실제 레이아웃 전환에 근거한 설명입니다. 모바일 퍼스트가 자체로 성능 향상을 보장하지는 않습니다.

### 스크롤과 상태

- `scrollY >= 60`: sticky header에 스크롤 그림자 적용. `scrollY >= 300`: Top 버튼 표시.
- Projects의 `projectsState`는 프로젝트 기능 안에서 요청 상태, 저장소 목록, 언어 선택, 안내를 관리합니다. 이벤트가 상태를 갱신하고 `renderProjects()`가 UI를 동기화합니다. 앱 전체 상태를 단일 객체에 모은 것은 아닙니다.
- `map()`은 카드 표현을 만들고 `filter()`는 이미 받은 저장소 배열을 고릅니다. 언어 선택은 API를 다시 호출하지 않습니다.

## 상태와 안전성

- 모바일 링크는 JavaScript 메뉴 초기화 전까지 보이며, 초기화 후 닫힌 모바일 메뉴로 전환합니다.
- 다크 모드는 사용자 저장 설정, 시스템 테마, 기본 light 순서로 적용합니다.
- GitHub API 데이터는 외부 입력으로 취급하며 문자열 이스케이프, `https://github.com` URL 검증, `noopener noreferrer`를 적용합니다.
- 문의 폼은 Formspree endpoint로 POST 요청을 보내며 성공/실패 상태를 표시합니다. 테스트 자동화는 요청을 mock 처리하고 실제 이메일 전송을 수행하지 않습니다.
- 프로필은 `images/profile-placeholder.svg`만 사용하며 실제 인물 사진을 임의 생성하거나 외부에서 가져오지 않습니다. About의 `<img>`에 한국어 대체 텍스트를 제공합니다.
- GitHub API/폼 응답에 대한 시각 상태와 유효성 오류는 문구와 아이콘/테두리로 함께 표현하며 색상만으로 구분하지 않습니다.
