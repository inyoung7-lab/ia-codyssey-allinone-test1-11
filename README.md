# 최인영 포트폴리오

인제대학교 의료IT학과에 재학 중인 최인영(Choi In Young)의 학습과 프로젝트 경험을 소개하는 반응형 포트폴리오입니다. PoseFit 스쿼트 영상 분석과 AI Travel Planner 팀 프로젝트, 경남 코디세이 활동과 발표 경험을 담았습니다. 순수 HTML, CSS, JavaScript만 사용합니다.

## 사용 기술

- HTML5 시맨틱 구조와 접근성 속성
- CSS3 변수, Flexbox, Grid, 모바일 우선 레이아웃, 라이트/다크 테마
- Vanilla JavaScript: 모바일 메뉴, 스크롤 UI, 테마 저장/시스템 감지, Intersection Observer, 타이핑 효과, 폼 검증, GitHub API, 언어 필터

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

## 배포 및 스크린샷

저장소: [ia-codyssey-allinone-test1-11](https://github.com/inyoung7-lab/ia-codyssey-allinone-test1-11)

배포 URL: [https://inyoung7-lab.github.io/ia-codyssey-allinone-test1-11/](https://inyoung7-lab.github.io/ia-codyssey-allinone-test1-11/)

GitHub Pages는 `main` 브랜치의 `/ (root)`에서 제공합니다. Step 14-B 프로필 위치 변경 후 새 배포본을 검증하고 캡처했습니다. 이전 개발 캡처는 `screenshots/archive/step13/`에 보존하며 최신 배포 제출 화면과 구분합니다. 실제 Formspree 수신 증빙은 사용자가 별도 관리합니다.

## 현재 확인 결과

- 공개 GitHub Pages URL에서 설치된 Chrome 158.0.8127.108 headless를 Playwright로 실행했습니다.
- HTTP 200. Console error/warning/page error/failed request는 0건입니다. 실제 GitHub 공개 저장소 6개를 로드하고 CSS 1, Python 3, JavaScript 1, HTML 1, All 6의 결과 및 재요청 없는 필터 동작을 확인했습니다. 5개 viewport 모두 가로 overflow가 없습니다.
- Formspree는 이번 QA에서 mock만 수행해 실제 요청 0회입니다. 2026-12-17 사용자 실제 제출과 Gmail 수신은 이전 검증 PASS 기록입니다.
- Step 14-B에서 README 변경 후 최신 GitHub Pages 배포본을 Chrome 158 + Playwright로 확인했습니다. 수정된 About 이미지 위치, 5개 viewport, 인터랙션/API/form 회귀 결과는 [테스트 리포트](docs/test-report.md)에 기록했습니다.

## Step 14-B 최종 반영

- 원문 전체 요구사항과 별도 세부 기준은 [Step 14 추적표](docs/original-requirements-traceability.md), 4개 보너스 판정은 [보너스 검증](docs/bonus-verification.md)에 기록했습니다. 기존 96개 ID 집계는 별도로 유지했습니다.
- 기존 체크리스트 96개는 96 PASS입니다. 원문 추적표는 21 PASS, PARTIAL 0, FAIL 0이며 보너스 4개 모두 PASS입니다.
- GitHub 공개 API 비인증 요청은 요청 IP 기준 시간당 60회 제한이 적용될 수 있습니다. 제한 안내와 재시도 UI가 있습니다. [GitHub 공식 rate limit 안내](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api)
- 프로필 placeholder는 About 소개 옆에 배치하고 Hero의 인사말·타이핑·CTA는 유지했습니다. 실제 인물 사진은 사용하지 않았습니다.

### 배포된 데스크톱 — 1440×900

![GitHub Pages 배포 화면, 1440×900](screenshots/step14b-desktop-1440-full.png)

### 배포된 모바일 — 375×812

![GitHub Pages 배포 화면, 375×812](screenshots/step14b-mobile-375-full.png)

### 배포된 다크 테마 — 1440×900

![GitHub Pages 다크 테마, 1440×900](screenshots/step14b-dark-1440-full.png)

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
