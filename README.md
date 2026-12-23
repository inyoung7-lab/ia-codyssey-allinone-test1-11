# 최인영 포트폴리오

인제대학교 의료IT학과에 재학 중인 최인영(Choi In Young)의 학습과 프로젝트 경험을 소개하는 반응형 포트폴리오입니다. PoseFit 스쿼트 영상 분석과 AI Travel Planner 팀 프로젝트, 경남 코디세이 활동과 발표 경험을 담았습니다. 순수 HTML, CSS, JavaScript만 사용합니다.

## 사용 기술

- HTML5 시맨틱 구조와 접근성 속성
- CSS3 변수, Flexbox, Grid, 모바일 우선 레이아웃, 라이트/다크 테마
- Vanilla JavaScript ES Modules: `js/app.js` 진입점과 기능별 `main.js`, `theme.js`, `projects.js`, `contact.js`
- 모바일 메뉴, 스크롤 UI, 테마 저장/시스템 감지, Intersection Observer, 타이핑 효과, 폼 검증, GitHub API, 언어 필터

## JavaScript 구조와 이벤트 처리

`index.html`은 `js/app.js` 모듈을 한 번 불러오고, 이 진입점이 메뉴/스크롤, 테마, 프로젝트, 문의 폼 모듈을 import합니다. 모듈은 파일별 책임을 유지합니다. ES Module은 기본적으로 HTML 파싱 후 지연 실행됩니다. script에는 기존 요구사항과 실행 시점을 알아보기 쉽도록 `defer`도 남겼지만 module script에서는 추가 지연 효과가 없습니다. 각 기능은 IIFE 안에서 초기화하고 `window` 전역 이름을 만들지 않습니다.

HTML은 콘텐츠와 버튼·폼 구조를 제공하고 JavaScript는 `addEventListener`로 동작을 연결합니다. 이벤트 위임은 부모 요소에 한 리스너를 두고 이벤트 대상의 조상에서 처리를 찾는 방식입니다. 이 페이지에서는 내부 앵커 click 처리를 `document`에 위임합니다(`js/main.js`). 프로젝트 필터는 현재 `forEach()`로 각 버튼에 리스너를 연결합니다. 필터를 다시 그릴 때 `innerHTML`로 기존 버튼 노드를 교체한 다음 새 노드에 연결하므로 같은 노드에 리스너가 누적되지 않습니다. 모듈 진입점은 한 번만 로드되며, 기능별 초기화도 한 번 실행됩니다.

## 레이아웃과 반응형 설계

- Flexbox는 한 축을 중심으로 항목을 배치합니다. 헤더와 내비게이션은 로고·메뉴·버튼을 한 줄에서 정렬하고 간격을 조정하므로 `css/style.css`의 `.header-inner`, `.nav-list`에 사용합니다.
- Grid는 행과 열을 함께 배치합니다. Projects는 `repeat(auto-fit, minmax(...))`로 카드 열을 공간에 맞춰 만들고, Skills는 화면 폭에 따라 카드 열 수를 바꾸므로 `.projects-grid`, `.skills-grid`에 사용합니다.
- 기본 규칙은 좁은 모바일 화면에 맞춥니다. 600px부터 About/Skills 카드가 두 열이 되고, 768px부터 메뉴가 가로 내비게이션으로 바뀌며 Hero와 Contact도 넓은 배치를 사용합니다. 1024px부터 About 소개와 요약 카드가 좌우로 배치되고 Skills 열은 가능한 만큼 자동 맞춤됩니다.
- breakpoint는 특정 기기 이름이 아니라 이 콘텐츠가 겹치지 않고 읽히는 배치 전환 폭입니다. CSS 미디어쿼리로 대응하므로 화면 크기별 JavaScript 감지 코드는 필요하지 않습니다. 모바일 퍼스트 자체가 성능 향상을 보장하지는 않습니다.

## 상태와 API 피드백

`projectsState`는 프로젝트 모듈 안에서 `status`, `repositories`, `activeLanguage`, `message`를 함께 관리합니다. API 요청이나 필터 이벤트가 상태를 갱신하고 `renderProjects()`가 상태 문구, 카드, 필터 및 재시도 버튼을 함께 그려 데이터와 화면의 불일치를 줄입니다. 이는 React 등 상태 기반 UI가 사용하는 이벤트 → 상태 → 렌더링 흐름과 개념상 비슷하지만, 이 프로젝트는 프레임워크 없이 DOM을 직접 갱신합니다.

로딩·성공·오류·빈 결과는 서로 다른 안내로 표시합니다. HTTP 403/429는 요청 제한, 404는 사용자를 찾지 못한 경우, 그 밖의 HTTP 실패는 상태코드를 표시합니다. 네트워크 실패와 잘못된 응답은 별도 안내를 제공하고 오류 상태에서 재시도할 수 있습니다. `map()`은 저장소별 카드 출력을 만들고 `filter()`는 이미 받은 목록에서 언어별 결과를 고르므로 필터를 눌러도 API를 다시 호출하지 않습니다.

문의 폼은 필드 검증 뒤 전송 중 상태와 버튼 비활성화를 표시합니다. 성공 응답일 때만 폼을 초기화하고, HTTP/네트워크 실패에서는 값을 유지해 다시 제출할 수 있습니다. 실제 Formspree/Gmail 수신은 2026-12-17 사용자가 확인했으며, 자동화 회귀 검사는 mock 응답만 사용합니다.

## HTML과 CSS 선택

`header`는 사이트 상단, `nav`는 주요 이동 링크, `main`은 핵심 콘텐츠, `section`은 주제별 영역, `article`은 독립적으로 읽을 수 있는 카드, `footer`는 하단 정보를 표현합니다. `:root`의 색상·폰트·간격 변수와 `[data-theme="dark"].dark-mode` 재정의는 테마와 공통 스타일 값을 한곳에서 유지합니다. 다크 모드의 `data-theme`과 `dark-mode` class는 `renderTheme()`가 같은 상태에서 함께 갱신합니다.

## 로컬 실행

Visual Studio Code에서 프로젝트 폴더를 열고 Live Server 확장으로 `index.html`을 실행합니다. GitHub 저장소 조회는 페이지 진입 시 공개 GitHub API를 요청합니다. 브라우저와 네트워크가 API 연결을 허용하지 않으면 오류 안내와 재시도 버튼이 표시됩니다.

## 기능 기준

- Top 버튼 표시: `scrollY >= 300px`
- 네비게이션 스크롤 상태: `scrollY >= 60px`
- Intersection Observer: `threshold: 0.2`
- 테마 저장 키: `portfolio-theme` (`light` 또는 `dark`)
- 테마 우선순위: 유효한 사용자 저장값 → 시스템 `prefers-color-scheme` → 기본 light
- `prefers-reduced-motion` 설정에서는 부드러운 스크롤, 등장/타이핑 애니메이션을 생략합니다.
- GitHub API: `https://api.github.com/users/inyoung7-lab/repos`, `per_page=100`, 최대 10페이지(최대 1,000개)를 순차 조회합니다. 필터 변경은 재요청하지 않습니다.
- 인증하지 않은 GitHub REST API 호출은 IP 기준 시간당 60회 제한을 받습니다. 공개 저장소 조회가 제한되면 안내와 재시도 버튼을 표시합니다. 반복 재시도는 제한 창이 초기화된 뒤 이용해 주세요. [GitHub REST API rate limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api)

## Formspree 문의 전송

문의 폼은 `POST`로 `https://formspree.io/f/mzegvwjv`에 요청하며, 이름·이메일·메시지는 Formspree를 통해 처리됩니다. 필수값과 이메일 형식을 먼저 검사하고, 유효한 경우 `FormData`와 `Accept: application/json`으로 비동기 전송합니다. 성공하면 폼을 비우고 오류가 나면 입력값을 보존합니다. 사용자는 2026-12-17 실제 제출 성공과 Formspree/Gmail 수신을 확인했습니다. Step 12 자동화에서는 실제 메일을 보내지 않고 mock으로 회귀 검사합니다. 전송 방식은 [Formspree 공식 문서](https://help.formspree.io/articles/building-your-form/submit-forms-with-javascript-ajax/)를 참고할 수 있습니다.

## 문서

- [요구사항 체크리스트](docs/requirements-checklist.md)
- [UI 및 콘텐츠 설계](docs/ui-design.md)
- [개발 로그](docs/development-log.md)
- [테스트 리포트](docs/test-report.md)
- [평가 가이드](docs/evaluation-guide.md)
- [증빙 색인](docs/evidence-index.md)
- [Step 14 원문 요구사항 추적표](docs/original-requirements-traceability.md)
- [보너스 검증](docs/bonus-verification.md)
- [최종 체크리스트](docs/final-checklist.md)
- [네이토 사전평가 응답 정리](docs/neito-evaluation-response.md)

## 배포 및 스크린샷

저장소: [ia-codyssey-allinone-test1-11](https://github.com/inyoung7-lab/ia-codyssey-allinone-test1-11)

배포 URL: [https://inyoung7-lab.github.io/ia-codyssey-allinone-test1-11/](https://inyoung7-lab.github.io/ia-codyssey-allinone-test1-11/)

GitHub Pages는 `main` 브랜치의 `/ (root)`에서 제공합니다. Step 16-D의 app.js 모듈 진입점 및 테마 변경을 실제 GitHub Pages에서 검증하고 최신 캡처를 만들었습니다. 이전 개발 캡처는 `screenshots/archive/step13/`에 보존하며 최신 배포 제출 화면과 구분합니다. 실제 Formspree 수신 증빙은 사용자가 별도 관리합니다.

## 현재 확인 결과

- 공개 GitHub Pages URL에서 설치된 Chrome 158.0.8127.108 headless를 Playwright로 실행했습니다.
- HTTP 200. Console error/warning/page error/failed request는 0건입니다. 실제 GitHub 공개 저장소 6개를 로드하고 CSS 1, Python 3, JavaScript 1, HTML 1, All 6의 결과 및 재요청 없는 필터 동작을 확인했습니다. 5개 viewport 모두 가로 overflow가 없습니다.
- Formspree는 이번 QA에서 mock만 수행해 실제 요청 0회입니다. 2026-12-17 사용자 실제 제출과 Gmail 수신은 이전 검증 PASS 기록입니다.
- Step 16-D에서 최신 GitHub Pages 배포본을 Chrome 158 + Playwright로 확인했습니다. 수정된 About 이미지 위치, 5개 viewport, 인터랙션/API/form 회귀 결과는 [테스트 리포트](docs/test-report.md)에 기록했습니다.

## Step 16-D 실제 GitHub Pages 최종 검증

- 원문 전체 요구사항과 별도 세부 기준은 [Step 14 추적표](docs/original-requirements-traceability.md), 4개 보너스 판정은 [보너스 검증](docs/bonus-verification.md)에 기록했습니다. 기존 96개 ID 집계는 별도로 유지했습니다.
- 기존 체크리스트 96개는 96 PASS입니다. 원문 추적표는 21 PASS, PARTIAL 0, FAIL 0이며 보너스 4개 모두 PASS입니다.
- GitHub 공개 API 비인증 요청은 요청 IP 기준 시간당 60회 제한이 적용될 수 있습니다. 제한 안내와 재시도 UI가 있습니다. [GitHub 공식 rate limit 안내](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api)
- 프로필 placeholder는 About 소개 옆에 배치하고 Hero의 인사말·타이핑·CTA는 유지했습니다. 실제 인물 사진은 사용하지 않았습니다.

### 배포된 데스크톱 — 1440×900

![GitHub Pages 최신 배포 화면, 1440×900](screenshots/step16d-desktop-1440-full.png)

### 배포된 모바일 — 375×812

![GitHub Pages 최신 배포 화면, 375×812](screenshots/step16d-mobile-375-full.png)

### 배포된 다크 테마 — 1440×900

![GitHub Pages 최신 다크 테마, 1440×900](screenshots/step16d-dark-1440-full.png)

추가 viewport, 열린 모바일 메뉴 및 실제 GitHub API 필터 화면은 [증빙 색인](docs/evidence-index.md)에 있습니다.

## Step 12 콘텐츠 QA 판정

- 확인된 학업, 프로젝트, 과정, 발표 및 성과를 About에 반영했습니다. 2027년 1월 연구실 활동은 예정으로 표시했습니다. 기술은 학습 중이거나 프로젝트에 활용한 경험으로 구분했습니다.
- 기존 Hero 핵심 문구를 유지하고 title/meta description을 실제 내용에 맞췄습니다. Projects는 공개 GitHub API 응답만 표시하며 정적 프로젝트 카드를 추가하지 않았습니다.
- Chrome 158 + Playwright에서 375×812, 768×1024, 1024×768, 1280×720, 1440×900을 확인했습니다. 가로 overflow가 없고 핵심 메뉴·스크롤·테마·애니메이션·API 필터·문의 폼 mock 회귀가 통과했습니다. 실제 Formspree 요청은 0회였습니다.
- 프로필은 기존 `images/profile-placeholder.svg`를 유지했습니다. 실사진 교체 시 정사각형 800×800 이상의 JPEG/WebP를 권장하며 `index.html`의 프로필 이미지 경로를 바꾸면 됩니다.
- Step 12 로컬 QA 기록은 [테스트 리포트](docs/test-report.md)에 보존했습니다. Step 13-C 배포 URL 회귀 검증은 30/30 통과했고 실제 Formspree 전송은 0회입니다.

## Step 11-B 최종 판정

- 로컬 QA: PASS. Playwright 자동화, Chrome 158, 다섯 viewport, 메뉴·스크롤·테마·애니메이션·실 API 및 mock 회귀 검증을 완료했습니다.
- 시스템 테마는 Playwright의 `prefers-color-scheme` emulation으로 확인했으며 Windows 설정 화면은 바꾸지 않았습니다.
- 이전 사용자 화면의 Console 오류 7건은 메시지 원문이 없어 과거 원인을 개별 분류할 수 없습니다. 이번 확장 프로그램 없는 자동화 프로필에서는 프로젝트 오류가 0건이었습니다. Formspree HTTP 503은 의도적 mock 응답입니다.
- 당시 남은 항목은 DEP-01/02와 DOC-03이었습니다. Step 13-C의 최신 현황은 위 배포 섹션과 요구사항 체크리스트를 참조하세요.
