# 요구사항 체크리스트

상태 기준: `대기`는 아직 구현하지 않음, `진행 중`은 일부만 구현, `완료`는 구현 후 검증까지 마침.

| ID | 요구사항 | 구현 예정 파일 | 검증 방법 | 현재 상태 |
|---|---|---|---|---|
| BAS-01 | `index.html`, `css/`, `js/`, `images/` 기본 구성 | 프로젝트 루트, `css/`, `js/`, `images/` | 파일 트리 확인 | 완료 (Step 02~04 구현) |
| BAS-02 | 외부 CSS 파일 연결 | `index.html`, `css/style.css` | HTML 참조 및 로컬 HTTP 응답 확인 | 완료 (Step 02~04 구현) |
| BAS-03 | 외부 JavaScript 연결 | `index.html`, `js/app.js`, `js/*.js` | defer module 진입점과 네 기능 모듈 import/실행 경로 확인 | 완료 (Step 16-B; app.js가 네 기능 모듈을 import) |
| BAS-04 | JavaScript에 `defer` 적용 | `index.html` | module script의 기본 지연 실행과 명시적 defer 속성 존재 확인 | 완료 (Step 16-B; module은 기본 deferred이고 명시적 defer는 추가 효과 없음) |
| BAS-05 | VS Code 및 Live Server 개발 환경 | 개발 환경 | VS Code 확장 목록 및 Live Server 실행 확인 | 완료 (Step 02~04 구현) |
| HTML-01 | 시맨틱 `header` 사용 | `index.html` | DOM 요소 확인 | 완료 (Step 02~04 구현) |
| HTML-02 | 시맨틱 `nav` 사용 | `index.html` | DOM 요소 확인 | 완료 (Step 02~04 구현) |
| HTML-03 | 시맨틱 `main` 사용 | `index.html` | DOM 요소 확인 | 완료 (Step 02~04 구현) |
| HTML-04 | 시맨틱 `section` 사용 | `index.html` | DOM 요소 확인 | 완료 (Step 02~04 구현) |
| HTML-05 | 시맨틱 `article` 사용 | `index.html` | DOM 요소 확인 | 완료 (Step 02~04 구현) |
| HTML-06 | 시맨틱 `footer` 사용 | `index.html` | DOM 요소 확인 | 완료 (Step 02~04 구현) |
| HTML-07 | Hero 섹션 구현 | `index.html` | 브라우저에서 콘텐츠 확인 | 완료 (Step 02~04 구현) |
| HTML-08 | About 섹션에 자기소개와 프로필 placeholder 구현 | `index.html`, `css/style.css` | About DOM/이미지 로드·alt, 5 viewport 레이아웃 확인 | 완료 (Step 14-B 공개 배포본에서 이미지/소개 배치 및 반응형 확인) |
| HTML-09 | Skills 섹션 구현 | `index.html` | 브라우저에서 콘텐츠 확인 | 완료 (Step 02~04 구현) |
| HTML-10 | Projects 섹션 구현 | `index.html` | 브라우저에서 콘텐츠 확인 | 완료 (Step 02~04 구현) |
| HTML-11 | Contact 섹션 구현 | `index.html` | 브라우저에서 콘텐츠 확인 | 완료 (Step 02~04 구현) |
| HTML-12 | Footer 구현 | `index.html` | 브라우저에서 콘텐츠 확인 | 완료 (Step 02~04 구현) |
| HTML-13 | 각 섹션 앵커 링크 제공 | `index.html` | 링크 클릭 후 대상 이동 확인 | 완료 (Step 02~04 구현) |
| HTML-14 | 모든 이미지에 의미 있는 `alt` 제공 | `index.html` | 이미지 요소별 alt 점검 | 완료 (Step 02~04 구현) |
| HTML-15 | 폼 `label for`와 입력 `id` 연결 | `index.html` | label과 입력 요소 연결 확인 | 완료 (Step 02~04 구현) |
| CSS-01 | `css/style.css`에서 스타일 관리 | `css/style.css` | 연결 및 스타일 코드 확인 | 완료 (Step 02~04 구현) |
| CSS-02 | `:root`에 색상 변수 정의 | `css/style.css` | CSS 변수 확인 | 완료 (Step 02~04 구현) |
| CSS-03 | `:root`에 폰트 변수 정의 | `css/style.css` | CSS 변수 확인 | 완료 (Step 02~04 구현) |
| CSS-04 | `:root`에 간격 변수 정의 | `css/style.css` | CSS 변수 확인 | 완료 (Step 02~04 구현) |
| CSS-05 | `[data-theme="dark"]` 테마 변수 정의 | `css/style.css` | 선택자 및 변수 확인 | 완료 (Step 02~04 구현) |
| CSS-06 | 네비게이션에 Flexbox 사용 | `css/style.css` | 계산 스타일 확인 | 완료 (Step 02~04 구현) |
| CSS-07 | Projects에 Grid, `auto-fit`, `minmax()` 사용 | `css/style.css` | CSS 선언 확인 및 폭별 확인 | 완료 (Step 02~04 구현) |
| CSS-08 | 모바일 퍼스트 스타일 작성 | `css/style.css` | 기본 스타일과 미디어쿼리 순서 검토 | 완료 (Step 02~04 구현) |
| CSS-09 | 768px 브레이크포인트 적용 | `css/style.css` | 미디어쿼리 및 반응형 확인 | 완료 (Step 02~04 구현) |
| CSS-10 | 1024px 브레이크포인트 적용 | `css/style.css` | 미디어쿼리 및 반응형 확인 | 완료 (Step 02~04 구현) |
| CSS-11 | 모바일 햄버거 메뉴 스타일 | `css/style.css` | 모바일 뷰에서 표시 확인 | 완료 (Step 02~04 구현) |
| CSS-12 | hover 스타일 적용 | `css/style.css` | 포인터 상호작용 확인 | 완료 (Step 02~04 구현) |
| CSS-13 | transition 적용 | `css/style.css` | 전환 확인 | 완료 (Step 02~04 구현) |
| CSS-14 | box-shadow 적용 | `css/style.css` | 계산 스타일 확인 | 완료 (Step 02~04 구현) |
| JS-01 | `const`, `let` 사용 (`var` 금지) | `js/*.js` | 소스 검색 | 완료 (구현 및 정적 검사) |
| JS-02 | `addEventListener` 사용 | `js/*.js` | 소스 및 이벤트 동작 확인 | 완료 (구현 및 정적 검사) |
| JS-03 | `querySelector` 사용 | `js/*.js` | 소스 검색 | 완료 (구현 및 정적 검사) |
| JS-04 | `querySelectorAll` 사용 | `js/*.js` | 소스 검색 | 완료 (구현 및 정적 검사) |
| JS-05 | `textContent` 사용 | `js/*.js` | 소스 및 렌더링 확인 | 완료 (구현 및 정적 검사) |
| JS-06 | 안전한 렌더링을 고려한 `innerHTML` 사용 | `js/*.js` | 외부 데이터 처리 코드 검토 | 완료 (Step 08~10 구현 및 기록된 검증) |
| JS-07 | `classList.add` 사용 | `js/*.js` | 소스 검색 및 동작 확인 | 완료 (구현 및 정적 검사) |
| JS-08 | `classList.remove` 사용 | `js/*.js` | 소스 검색 및 동작 확인 | 완료 (구현 및 정적 검사) |
| JS-09 | `classList.toggle` 사용 | `js/*.js` | 소스 검색 및 동작 확인 | 완료 (구현 및 정적 검사) |
| JS-10 | click 이벤트 사용 | `js/*.js` | 관련 컨트롤 클릭 | 완료 (구현 및 정적 검사) |
| JS-11 | submit 이벤트 사용 | `js/*.js` | 폼 제출 시 동작 확인 | 완료 (Step 08~10 구현 및 기록된 검증) |
| JS-12 | scroll 이벤트 사용 | `js/*.js` | 스크롤 동작 확인 | 완료 (구현 및 정적 검사) |
| JS-13 | input 이벤트 사용 | `js/*.js` | 입력 중 동작 확인 | 완료 (Step 08~10 구현 및 기록된 검증) |
| JS-14 | `event.preventDefault()` 사용 | `js/*.js` | 소스 및 기본 동작 차단 확인 | 완료 (구현 및 정적 검사) |
| JS-15 | 화살표 함수 사용 | `js/*.js` | 소스 검색 | 완료 (구현 및 정적 검사) |
| JS-16 | 템플릿 리터럴 사용 | `js/*.js` | 소스 검색 | 완료 (Step 08~10 구현 및 기록된 검증) |
| JS-17 | 구조 분해 할당 사용 | `js/*.js` | 소스 검색 | 완료 (구현 및 정적 검사) |
| JS-18 | `map()` 사용 | `js/*.js` | 소스 검색 및 결과 확인 | 완료 (Step 08~10 구현 및 기록된 검증) |
| JS-19 | `filter()` 사용 | `js/*.js` | 소스 검색 및 결과 확인 | 완료 (Step 08~10 구현 및 기록된 검증) |
| JS-20 | `forEach()` 사용 | `js/*.js` | 소스 검색 및 결과 확인 | 완료 (구현 및 정적 검사) |
| INT-01 | 햄버거 메뉴에 `classList.toggle('active')` 적용 | `js/main.js`, `css/style.css` | 메뉴 열기/닫기 확인 | 완료 (Step 08~10 구현 및 기록된 검증) |
| INT-02 | 부드러운 앵커 스크롤 | `css/style.css` 또는 `js/main.js` | 앵커 이동 확인 | 완료 (Step 08~10 구현 및 기록된 검증) |
| INT-03 | 300px 이상 스크롤 시 Top 버튼 표시 | `js/main.js`, `css/style.css` | 300px 전후 상태 확인 | 완료 (Step 08~10 구현 및 기록된 검증) |
| INT-04 | 60px 이상 스크롤 시 네비게이션 배경 변경 | `js/main.js`, `css/style.css` | Chrome 158에서 scrollY 59/60 및 실제 화면 확인 | 완료 (Playwright 브라우저, 59px 미변경·60px 변경) |
| INT-05 | 다크 모드 토글 | `js/theme.js`, `css/style.css` | 토글 및 대비 확인 | 완료 (Step 08~10 구현 및 기록된 검증) |
| INT-06 | 테마를 localStorage에 저장 및 복원 | `js/theme.js` | 새로고침 후 선택 유지 확인 | 완료 (Step 08~10 구현 및 기록된 검증) |
| INT-07 | Intersection Observer 스크롤 애니메이션 | `js/main.js`, `css/style.css` | 화면 진입 시 애니메이션 확인 | 완료 (Step 08~10 구현 및 기록된 검증) |
| INT-08 | Intersection Observer `threshold: 0.2` 적용 | `js/main.js` | Chrome에서 관찰 진입 동작 및 소스 옵션 확인 | 완료 (Playwright 실브라우저 스크롤 등장 확인, 코드 threshold 0.2) |
| FORM-01 | 이름, 이메일, 메시지 필드 제공 | `index.html` | 폼 필드 확인 | 완료 (Step 02~04 구현) |
| FORM-02 | 필수값 검증 | `js/contact.js` | 빈 값 제출 확인 | 완료 (Step 08~10 구현 및 기록된 검증) |
| FORM-03 | 이메일 형식 검증 | `js/contact.js` | 올바르지 않은 이메일 제출 확인 | 완료 (Step 08~10 구현 및 기록된 검증) |
| FORM-04 | 각 입력 필드 근처 오류 메시지 | `index.html`, `js/contact.js` | 필드별 오류 표시 확인 | 완료 (Step 08~10 구현 및 기록된 검증) |
| FORM-05 | 제출 기본 동작 방지 | `js/contact.js` | submit 처리 확인 | 완료 (Step 08~10 구현 및 기록된 검증) |
| FORM-06 | 성공 메시지 표시 | `index.html`, `js/contact.js` | 유효 입력 제출 확인 | 완료 (실제 사용자 수동 검증, 2026-12-17) |
| API-01 | 본인 GitHub 저장소 목록 호출 | `js/projects.js` | 지정 계정 API 응답 확인 | 완료 (Step 08~10 구현 및 기록된 검증) |
| API-02 | `fetch`, async/await, try/catch 사용 | `js/projects.js` | 소스 및 네트워크 확인 | 완료 (Step 08~10 구현 및 기록된 검증) |
| API-03 | 로딩 상태 구현 | `js/projects.js`, `index.html` | 요청 중 UI 확인 | 완료 (Step 08~10 구현 및 기록된 검증) |
| API-04 | 성공 상태 구현 | `js/projects.js`, `index.html` | 저장소 목록 표시 확인 | 완료 (Step 08~10 구현 및 기록된 검증) |
| API-05 | 에러 상태 구현 | `js/projects.js`, `index.html` | 실패 상황 재현 | 완료 (Step 08~10 구현 및 기록된 검증) |
| API-06 | 빈 상태 구현 | `js/projects.js`, `index.html` | 빈 목록 UI 확인 | 완료 (Step 08~10 구현 및 기록된 검증) |
| API-07 | 에러 시 재시도 버튼 제공 | `js/projects.js`, `index.html` | 실패 후 재시도 확인 | 완료 (Step 08~10 구현 및 기록된 검증) |
| API-08 | GitHub 403 레이트 리밋 처리 | `js/projects.js` | 응답 코드별 안내 확인 | 완료 (Step 08~10 구현 및 기록된 검증) |
| API-09 | GitHub 데이터 안전한 HTML 렌더링 | `js/projects.js` | 특수문자 데이터 렌더링 점검 | 완료 (Step 08~10 구현 및 기록된 검증) |
| STATE-01 | 이벤트 → 상태 변경 → DOM 업데이트 흐름 | `js/*.js` | 상호작용 코드 검토 | 완료 (Step 08~10 구현 및 기록된 검증) |
| STATE-02 | 최소 3가지 상태 관리 사례 | `js/*.js` | 사례별 동작 확인 | 완료 (Step 08~10 구현 및 기록된 검증) |
| BONUS-01 | 언어별 프로젝트 필터링 | `js/projects.js`, `index.html` | 언어별 필터 결과 확인 | 완료 (Step 08~10 구현 및 기록된 검증) |
| BONUS-02 | Hero 타이핑 효과 | `js/main.js`, `index.html` | 타이핑과 완료 상태 확인 | 완료 (Step 08~10 구현 및 기록된 검증) |
| BONUS-03 | Formspree 실제 이메일 전송 | `js/contact.js`, `index.html` | Formspree 제출 기록과 실제 받은 편지함 확인 | 완료 (실제 사용자 수동 검증, 2026-12-17) |
| BONUS-04 | `prefers-color-scheme` 시스템 테마 감지 | `js/theme.js`, `css/style.css` | Chrome media emulation으로 시스템 선호도 변경 및 사용자 저장값 우선 확인 | 완료 (Playwright Chrome emulation 확인; 물리 OS 설정 변경은 미실행) |
| DEP-01 | GitHub Pages 배포 | GitHub 저장소 설정 | 공개 배포 URL 접속 | 완료 (main / root에서 제공, HTTPS 200 확인) |
| DEP-02 | 배포 URL에서 전체 기능 검증 | 배포 사이트 | 배포 환경 테스트 기록 | 완료 (Step 16-D 최신 Pages app.js 배포와 Chrome 회귀, 실 API 1회 및 폼 mock 확인) |
| DOC-01 | README 프로젝트 설명 작성 | `README.md` | 내용 검토 | 완료 (Step 02~04 구현) |
| DOC-02 | README 사용 기술 기재 | `README.md` | 내용 검토 | 완료 (Step 02~04 구현) |
| DOC-03 | README 배포 URL 기재 | `README.md` | URL 접속 확인 | 완료 (Step 16-D README의 최신 실제 Pages 캡처 링크 확인) |
| DOC-04 | README 스크린샷 포함 | `README.md`, `screenshots/` | 공개 캡처 출처/내용 검증 및 상대 경로 이미지 확인 | 완료 (Step 16-D Pages desktop/mobile/dark 캡처 링크 및 육안 검토) |
| DOC-05 | README에 스크롤 기준값 명시 | `README.md` | 300px/60px 기준 확인 | 완료 (구현 및 정적 검사) |
| DOC-06 | README에 Observer 임계값 명시 | `README.md` | threshold 0.2 기재 확인 | 완료 (구현 및 정적 검사) |
| DOC-07 | 데스크톱 스크린샷 확보 | `screenshots/` | 배포된 사이트의 검증된 Playwright Chrome 캡처 확인 | 완료 (Step 16-D 1440px 실제 Pages 캡처 및 5개 폭 회귀) |
| DOC-08 | 모바일 스크린샷 확보 | `screenshots/` | 배포된 사이트 375px 및 모바일 메뉴 캡처 확인 | 완료 (Step 16-D 375×812 실제 Pages 전체 캡처) |
| DOC-09 | 다크 모드 스크린샷 확보 | `screenshots/` | 배포된 사이트 다크 모드 캡처 및 검토 | 완료 (Step 16-D 1440px 실제 Pages 다크 캡처) |
| QA-01 | 최신 Chrome에서 정상 동작 확인 | 테스트 기록 | Chrome 버전, Console/Network, 뷰포트 및 기능 결과 기록 | 완료 (Chrome 158 Playwright 최신 Pages 모듈/기능 회귀) |

| BAS-06 | favicon 연결 및 SVG 아이콘 제공 | index.html, images/favicon.svg | favicon 요청 상태 및 브라우저 탭 표시 확인 | 완료 (Step 02~04 구현) |

## Step 12 콘텐츠 및 제출 완성도 확인 (2026-12-17)

- 기존 Hero 핵심 문구 보존, title/meta description 갱신, About에 확인된 학업·프로젝트·과정·발표·성과 반영. 학습 기술과 사용 경험을 구분했고 학부연구생 활동은 2027년 1월 예정으로 표현했습니다.
- 프로필은 기존 placeholder이며 실제 사진은 제공되지 않았습니다. Projects 카드는 GitHub API 응답만 사용합니다.
- Step 13-C 최종: ID 96개, 중복 0. 배포 URL, 전체 기능, README URL 및 새 검증 캡처를 확인해 완료 96, 일부 0, 대기 0입니다.
- 실제 브라우저, mock, 정적 및 HTTP 결과는 `test-report.md`의 Step 12 기록을 참조하세요.

## Step 14-B 원문 배치 및 공개 회귀 확인

- HTML-08/14: 단일 `images/profile-placeholder.svg`를 About 자기소개 옆으로 이동했습니다. alt를 유지했고 Hero에는 이미지 중복이 없습니다.
- 375×812, 768×1024, 1024×768, 1280×720, 1440×900에서 이미지 로드와 좌우/세로 배치, overflow/겹침을 검증했습니다.
- 공개 Pages 반영 후 상세 브라우저 결과는 `test-report.md`의 Step 14-B 기록에 기재합니다.
- 기존 체크리스트는 96개 고유 ID 그대로입니다. Step 13-C 완료 96/96을 유지하고 Step 14-B 변경과 직접 관련된 항목도 재검증했습니다.



## Step 01–11-B QA 상태 요약

완료는 구현 및 기록된 검증을 마친 항목, 대기는 배포와 배포 URL처럼 아직 수행하지 않은 항목입니다.
- 완료: 96
- 일부: 0
- 진행 중: 0
- 대기: 0
- 96개 ID가 모두 고유하며 중복은 없습니다.

## Step 11-B — Playwright Chrome 최종 QA (2026-12-17)

- 자동화: `%TEMP%`에 임시 설치한 Playwright와 이미 설치된 Chrome 158.0.8127.108 headless를 사용했습니다. 프로젝트 실행 의존성은 변경하지 않았습니다. 전용 Chromium 설치는 Windows 권한 오류로 실패했지만, 설치된 Chrome을 지정해 검증을 마쳤습니다.
- 뷰포트: 375×812, 768×1024, 1024×768, 1280×720, 1440×900에서 가로 overflow가 없었습니다. Hero 제목·소개·프로필, About/Skills/Projects/Contact, 프로젝트 카드, 문의 폼을 DOM 측정과 실제 Chrome 캡처로 확인했습니다. 768px에서 제목은 두 줄로 줄바꿈되나 겹침/잘림/overflow는 없습니다.
- 메뉴/키보드: 초기 닫힘, 열기, Escape 닫힘 및 버튼 포커스 복귀, 내부 앵커 이동 후 닫힘, 768px 전환 초기화를 확인했습니다.
- 스크롤/모션: 59/60px 헤더, 299/300px Top 버튼, 최상단 이동, Intersection Observer 등장, 타이핑 완료, reduced-motion 콘텐츠 표시를 확인했습니다.
- 테마: color-scheme emulation에서 시스템 선호도/변경 반영, localStorage 저장/복원, 저장된 사용자 설정 우선, storage 쓰기 실패 fallback을 확인했습니다. 물리 Windows 테마 설정은 변경하지 않았습니다.
- GitHub API: 실제 API 응답에서 공개 저장소 5개와 안전한 HTTPS GitHub 링크를 확인했습니다. Python 3/JavaScript 1/HTML 1/All 5, 필터 변경 자체는 재요청하지 않습니다. 403/재시도/빈 응답/XSS·위험 URL 차단은 mock으로 확인했습니다.
- 문의 폼: 필수값/이메일 오류 차단, sending/중복 제출 방지, mock 성공 시 초기화, mock HTTP 오류 시 입력 보존/재시도 가능을 확인했습니다. Formspree 실제 요청은 0회이며 2026-12-17 사용자 실전송 및 수신 PASS 기록은 유지합니다.
- Console/Network: 실제 페이지 로드에서 error/warning/page error/failed request 0건. HTML/CSS/4 JS/favicon.svg/profile SVG 및 GitHub API 성공 응답을 확인했습니다. 의도된 Formspree mock 503은 브라우저의 resource error 1건을 발생시켜 테스트 실패 응답으로 분류했습니다. 이전 사용자 화면 Console 오류 7건은 메시지 원문이 없어 개별 원인을 확정할 수 없습니다. 격리 headless 환경에는 확장 프로그램이 없습니다.
- 로컬 `debug.log`의 Chrome Crashpad CreateFile 권한 거부는 페이지 Console과 무관합니다. 기존 `.gitignore`의 `debug.log` 제외 규칙을 확인했습니다.
- 실제 Chrome screenshot을 생성·열어 검토했고 mock 화면에는 파일명/증빙 색인에 mock을 표시했습니다. DevTools 창 자체 캡처는 확보하지 않았습니다.
- Step 13-C 최종: Pages `main / (root)` 설정과 공개 HTTPS URL 200을 확인했습니다. Chrome Playwright에서 375×812, 768×1024, 1024×768, 1280×720, 1440×900과 기능 회귀 30/30 PASS. 새 스크린샷 9개를 확인해 README/증빙 색인에 추가했습니다. 96개 ID, 중복 0, 완료 96/일부 0/대기 0. 실제 Formspree 요청은 0회입니다.

## Step 16-B 사전평가 설명 보완 기록

- 기존 96개 ID는 추가/삭제하지 않았습니다. BAS-03/04의 검증 위치는 `js/app.js` 진입 모듈과 그 정적 import 그래프로 갱신했습니다.
- 테마는 `renderTheme()`에서 `data-theme`과 `dark-mode` class를 같은 값으로 갱신합니다. 네이토 재평가 전이므로 15/15 평가 통과로 처리하지 않습니다.
- 세부 평가 근거와 검증 범위는 [네이토 평가 응답 정리](neito-evaluation-response.md)를 참조합니다. 이 단계의 정적 검사는 Step 16-C 전체 브라우저 회귀를 대체하지 않습니다.
