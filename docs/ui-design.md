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
- 색상/폰트/간격/모서리/그림자 CSS 변수를 `:root`와 `[data-theme="dark"]`에 정의
- 모바일 퍼스트, 600px·768px·1024px 미디어 쿼리
- Header와 내비게이션은 Flexbox, Projects와 Skills는 Grid `repeat(auto-fit, minmax(...))`
- About은 mobile-first 1열, 768px 이상에서 이미지와 소개를 좌우 배치, 1024px 이상에서 소개 영역과 요약 카드 영역을 나란히 배치
- 카드 설명과 이름은 임의의 긴 문자열도 줄바꿈되도록 `overflow-wrap` 적용
- 포커스 표시, skip link, `prefers-reduced-motion` 대응

## 상태와 안전성

- 모바일 링크는 JavaScript 메뉴 초기화 전까지 보이며, 초기화 후 닫힌 모바일 메뉴로 전환합니다.
- 다크 모드는 사용자 저장 설정, 시스템 테마, 기본 light 순서로 적용합니다.
- GitHub API 데이터는 외부 입력으로 취급하며 문자열 이스케이프, `https://github.com` URL 검증, `noopener noreferrer`를 적용합니다.
- 문의 폼은 Formspree endpoint로 POST 요청을 보내며 성공/실패 상태를 표시합니다. 테스트 자동화는 요청을 mock 처리하고 실제 이메일 전송을 수행하지 않습니다.
- 프로필은 `images/profile-placeholder.svg`만 사용하며 실제 인물 사진을 임의 생성하거나 외부에서 가져오지 않습니다. About의 `<img>`에 한국어 대체 텍스트를 제공합니다.
- GitHub API/폼 응답에 대한 시각 상태와 유효성 오류는 문구와 아이콘/테두리로 함께 표현하며 색상만으로 구분하지 않습니다.
