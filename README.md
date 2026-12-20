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

## Formspree 문의 전송

문의 폼은 `POST`로 `https://formspree.io/f/mzegvwjv`에 요청하며, 이름·이메일·메시지는 Formspree를 통해 처리됩니다. 필수값과 이메일 형식을 먼저 검사하고, 유효한 경우 `FormData`와 `Accept: application/json`으로 비동기 전송합니다. 성공하면 폼을 비우고 오류가 나면 입력값을 보존합니다. 사용자는 2026-12-17 실제 제출 성공과 Formspree/Gmail 수신을 확인했습니다. Step 12 자동화에서는 실제 메일을 보내지 않고 mock으로 회귀 검사합니다. 전송 방식은 [Formspree 공식 문서](https://help.formspree.io/articles/building-your-form/submit-forms-with-javascript-ajax/)를 참고할 수 있습니다.

## 문서

- [요구사항 체크리스트](docs/requirements-checklist.md)
- [UI 및 콘텐츠 설계](docs/ui-design.md)
- [개발 로그](docs/development-log.md)
- [테스트 리포트](docs/test-report.md)
- [평가 가이드](docs/evaluation-guide.md)
- [증빙 색인](docs/evidence-index.md)

## 배포 및 스크린샷

저장소: [ia-codyssey-allinone-test1-11](https://github.com/inyoung7-lab/ia-codyssey-allinone-test1-11)

예상 GitHub Pages URL: https://inyoung7-lab.github.io/ia-codyssey-allinone-test1-11/

배포 상태 및 URL 접속은 Step 13-C 진행 중이며, Pages 활성화와 실제 URL 확인이 끝나기 전에는 배포 완료로 표시하지 않습니다. 기존 브라우저 캡처는 출처를 재검증할 수 없어 공개 저장소에서 제외하고 로컬 `screenshots/`에 보존합니다. 실제 Formspree 수신 증빙은 사용자가 별도 관리합니다.

## 현재 확인 결과

- Live Server `http://127.0.0.1:5500/index.html`에서 설치된 Chrome 158.0.8127.108 headless를 Playwright로 실행했습니다.
- 실제 페이지 Console error/warning/page error/failed request는 0건입니다. HTML/CSS/4개 JavaScript/favicon.svg/profile-placeholder.svg는 모두 HTTP 200을 반환했습니다. 실제 GitHub 공개 저장소 5개를 로드하고 Python 3, JavaScript 1, HTML 1, All 5개의 결과 및 재요청 없는 필터 동작을 확인했습니다.
- Formspree는 이번 QA에서 mock만 수행해 실제 요청 0회입니다. 2026-12-17 사용자 실제 제출과 Gmail 수신은 이전 검증 PASS 기록입니다.
- Step 13-C 갱신: 체크리스트 96개 중 완료 89, 일부 0, 대기 7입니다. 대기 항목은 DEP-01/02, DOC-03/04/07/08/09이며 배포 및 검증된 새 캡처가 필요합니다.

검증된 배포 화면은 Step 13-C 완료 후 새로 캡처해 증빙 색인에 기록합니다. 기존 로컬 캡처는 출처를 공개 검증할 수 없어 제출 저장소에는 포함하지 않습니다.

## Step 12 콘텐츠 QA 판정

- 확인된 학업, 프로젝트, 과정, 발표 및 성과를 About에 반영했습니다. 2027년 1월 연구실 활동은 예정으로 표시했습니다. 기술은 학습 중이거나 프로젝트에 활용한 경험으로 구분했습니다.
- 기존 Hero 핵심 문구를 유지하고 title/meta description을 실제 내용에 맞췄습니다. Projects는 공개 GitHub API 응답만 표시하며 정적 프로젝트 카드를 추가하지 않았습니다.
- Chrome 158 + Playwright에서 375×812, 768×1024, 1024×768, 1280×720, 1440×900을 확인했습니다. 가로 overflow가 없고 핵심 메뉴·스크롤·테마·애니메이션·API 필터·문의 폼 mock 회귀가 통과했습니다. 실제 Formspree 요청은 0회였습니다.
- 프로필은 기존 `images/profile-placeholder.svg`를 유지했습니다. 실사진 교체 시 정사각형 800×800 이상의 JPEG/WebP를 권장하며 `index.html`의 프로필 이미지 경로를 바꾸면 됩니다.
- Step 12 로컬 QA 기록은 [테스트 리포트](docs/test-report.md)에 보존했습니다. Step 13-C에서 검증할 수 없는 기존 캡처를 공개 대상에서 제외했으며, 배포 및 새 캡처는 아직 대기 중입니다.

## Step 11-B 최종 판정

- 로컬 QA: PASS. Playwright 자동화, Chrome 158, 다섯 viewport, 메뉴·스크롤·테마·애니메이션·실 API 및 mock 회귀 검증을 완료했습니다.
- 시스템 테마는 Playwright의 `prefers-color-scheme` emulation으로 확인했으며 Windows 설정 화면은 바꾸지 않았습니다.
- 이전 사용자 화면의 Console 오류 7건은 메시지 원문이 없어 과거 원인을 개별 분류할 수 없습니다. 이번 확장 프로그램 없는 자동화 프로필에서는 프로젝트 오류가 0건이었습니다. Formspree HTTP 503은 의도적 mock 응답입니다.
- 당시 남은 항목은 DEP-01/02와 DOC-03이었습니다. Step 13-C의 최신 현황은 위 배포 섹션과 요구사항 체크리스트를 참조하세요.
