# 개발 로그

## Step 01 — 요구사항 분석, 환경 구축 및 최종 보완

- 날짜: 2026-12-17
- 결과: 기본 구조와 문서, favicon을 구성했습니다. Live Server에서 HTML/CSS/JavaScript/favicon 요청이 HTTP 200을 반환했습니다. Console의 7개 오류 원인과 브라우저 favicon 표시는 추후 확인이 필요합니다.

## Step 02 — 콘텐츠 및 UI 설계

- 날짜: 2026-12-17
- 확정 입력: 사용자가 제공한 이름/학교/과정/성과/GitHub 정보와 Blue & White 디자인, 한글 본문+영문 제목을 반영했습니다.
- 산출물: `docs/ui-design.md`에 페이지 구성, 공개 정보 범위, 시각 스타일, 레이아웃과 구현 범위를 기록했습니다.
- 개인정보 처리: 승인되지 않은 학점, 전화번호, 개인 이메일, 주소는 넣지 않았습니다. 실제 사진이 없어 임시 벡터 자리표시자를 만들고 이를 명시했습니다.
- 검증: 설계 문서와 HTML 콘텐츠를 대조했습니다.

## Step 03 — 시맨틱 HTML 구현

- 날짜: 2026-12-17
- 구현: Header/Nav/Main, Hero/About/Skills/Projects/Contact section, article 카드, Footer와 고유 ID를 구성했습니다. 앵커 링크, skip link, alt, label/id 연결을 포함했습니다.
- 미구현 표기: GitHub 프로젝트 연동 예정 상태는 API 오류/빈 결과로 오인되지 않도록 별도 안내했습니다. Formspree 전송 전이라 입력/제출 컨트롤은 비활성화하고 안내 문구를 표시했습니다.
- 범위 제한: 기존 CSS 및 4개 defer 스크립트 연결을 유지했으며 인라인 스타일과 인라인 이벤트는 사용하지 않았습니다.

## Step 04 — CSS 디자인 구현

- 날짜: 2026-12-17
- 구현: 색상/폰트/간격/모서리/그림자 변수, 다크 테마 변수, 모바일 퍼스트 스타일, Flexbox, Grid, hover/transition/box-shadow, 768px 및 1024px 브레이크포인트, reduced-motion 처리를 추가했습니다.
- 모바일 접근성 결정: 메뉴 동작 JavaScript가 아직 없으므로 작은 화면에서도 섹션 링크를 계속 표시합니다. 햄버거와 테마 버튼은 설명과 함께 비활성 표시했습니다.
- 검증: 코드 정적 점검 및 Live Server HTTP 상태를 테스트 리포트에 기록했습니다. 브라우저별 시각 및 실제 폭 확인은 가능 여부를 별도 기록합니다.

## 미완료 및 다음 단계

- JavaScript 인터랙션, GitHub API, 폼 검증 및 Formspree 전송은 구현하지 않았습니다.
- GitHub Pages 배포, push, 실제 사진 적용은 진행하지 않았습니다.
- 데스크톱/태블릿/모바일 스크린샷은 사용자 별도 캡처 자료로 관리하며 아직 확보되지 않았습니다.

## Step 05~07 — JavaScript 인터랙션, 테마 및 스크롤 효과

- 날짜: 2026-12-17
- Step 05: 모바일 메뉴 토글/ARIA 동기화, 메뉴 링크 및 Escape 닫기, 768px 화면 전환 초기화, 내부 앵커 스무스 스크롤, 60px 네비게이션 상태, 300px Top 버튼을 구현했습니다. 초기 스크롤 상태도 페이지 로드에서 계산합니다.
- Step 06: `portfolio-theme` 저장값을 검증해 복원하고, 저장값이 없을 때 시스템 테마를 적용합니다. 버튼은 현재 테마, 아이콘, ARIA 상태를 함께 갱신합니다. localStorage 오류는 잡아서 페이지 동작을 유지합니다.
- Step 07: threshold 0.2의 Intersection Observer로 등장 클래스를 적용하고 한 번 보인 항목은 관찰 해제합니다. API 미지원/오류/reduced-motion에서는 콘텐츠가 감춰지지 않습니다.
- 보너스: Hero 역할 문구를 `textContent`/`setTimeout`으로 한 번 타이핑하며 reduced-motion이면 전체 문구를 바로 보여줍니다. 시스템 다크 테마 감지도 적용했습니다.
- 모바일 회귀 보완: JS 메뉴 설정을 마치기 전에는 메뉴 링크가 계속 보이며, 기능이 준비된 뒤 모바일에서 닫힌 상태로 접힙니다. Hero eyebrow은 sticky 헤더가 문서 흐름을 차지하고 스크롤 여백도 있어 상단 제목에 적용되는 고정 오버레이가 없습니다.
- 검증: Node.js v24.14.1의 `node --check`가 main.js와 theme.js에서 오류 없이 끝남. Live Server GET 요청 8개가 모두 200. 정적 소스 검사 수행.
- 브라우저 제약: Chrome 창이 자동 제어 도구에서 최소화 상태로 보고되어 메뉴/키보드/임계값/테마 지속성/reduced-motion 실제 동작은 직접 확인하지 못했습니다. 따라서 상호작용 요구사항은 체크리스트에서 부분 구현으로 남겼습니다.
- 범위 제한: 문의 검증/Formspree, GitHub API/필터, 사진 교체, GitHub push 및 Pages 배포는 미실행.

## Step 08~10 — 문의 검증, GitHub API 및 언어 필터

- 날짜: 2026-12-17
- Step 08: 이름/이메일/메시지 필수값과 이메일 형식 검증, 필드별 오류 및 ARIA 상태, 첫 오류 필드 포커스, 입력 후 재검증을 구현했습니다. Formspree endpoint는 빈 문자열로 유지했습니다. 실제 브라우저에서 빈 제출, 잘못된 이메일, 수정 후 오류 제거, 유효값의 검증 완료 안내를 확인했습니다. 안내에 따라 이메일은 전송하지 않았습니다.
- Step 09: 공개 저장소 API 조회, 페이지 제한, 요청 취소/최신 응답 보호, loading/success/error/empty 상태, 재시도, 403/404/429, 네트워크/응답 오류 안내, 데이터 HTML 이스케이프 및 GitHub URL 검증을 구현했습니다. 실제 Chrome에서 계정 저장소 5개 응답을 확인했고, mock 테스트로 빈 응답/오류 코드/재시도/악성 문자열 렌더링을 검증했습니다.
- Step 10: API 결과에서 언어 필터를 만들고 All 복원, 빈 필터 결과, aria-pressed 동기화 및 재요청 없는 필터링을 구현했습니다. 브라우저에서 Python 선택 결과 3개를 확인했습니다. 코드 테스트에서 필터 변경 시 fetch를 다시 하지 않는 것도 확인했습니다.
- 이 단계에서는 Formspree endpoint가 비어 있어 실제 전송하지 않았습니다. 가상 테스트 값으로 입력 검증만 확인했으며, 실제 전송 및 수신 결과는 아래의 후속 수동 검증 항목에 기록했습니다.
- 검증: 네 JavaScript 파일 `node --check` 통과, Live Server 자산 8개 HTTP 200, mock 시나리오 통과. 실제 GitHub API는 Chrome에서 성공했으며 PowerShell HTTPS 요청은 TLS 오류로 실패하여 이를 별도 기록했습니다.
- 미완료: 실제 Formspree endpoint/전송, 시스템 테마 변경, 60px 경계값 브라우저 확인, 화면별 overflow, 기존 Chrome Console 오류 원인, 제출 스크린샷 자료.

## Step 10-B — Formspree 전송 연동과 mock 검증 (사용자 실전송 전 기록)

- 날짜: 2026-12-17
- 사용자가 제공한 Formspree endpoint를 폼 `action`과 `js/contact.js` 설정에 연결하고 `method="post"`를 명시했습니다. 이름/이메일/메시지의 `name` 속성은 기존 값을 유지했습니다.
- 필수값/이메일 검증 후에만 fetch POST, FormData, `Accept: application/json` 헤더로 보냅니다. 전송 중 중복 제출을 막고, HTTP 성공일 때만 폼을 초기화합니다. HTTP/네트워크 오류는 값을 보존하고 버튼을 복구해 재시도할 수 있습니다.
- 화면 안내를 Formspree 처리 안내로 변경하고 기본 버튼 문구를 “문의 보내기”로 맞췄습니다.
- mock 테스트에서 빈 필드/잘못된 이메일 차단, POST 설정 및 FormData 내용, 전송 중 상태, 중복 제출 차단, 성공 초기화, HTTP/네트워크 오류 값 보존, 실패 후 재시도를 확인했습니다. 실제 endpoint로 요청하지 않았습니다.
- 당시에는 실제 전송과 이메일 수신이 사용자 수동 테스트에 남아 있었습니다. 이후 결과는 아래 실제 수동 전송 기록에서 갱신했습니다.

## Step 10-B 실제 수동 전송 확인 — 2026-12-17

- 사용자가 한 차례 문의를 제출해 웹사이트 성공 메시지, Formspree Submissions의 수신 기록, Spam 분류 후 Inbox 등록, Gmail의 Formspree 문의 이메일 수신을 확인했습니다.
- 이름/이메일/메시지 세 필드 전달을 검증했습니다. 주소나 메시지의 사적인 내용은 이 공개 개발 로그에 저장하지 않았습니다.
- Step 10-B 최종 판정: PASS. 이 기록을 추가하면서 실제 전송은 재시도하지 않았습니다.
- 증빙 이미지와 제출 상세는 사용자 별도 관리 자료로 색인에 기재했습니다. 로컬 캡처 파일 여부는 추정하지 않았습니다.


## Step 11 — 정적 QA, mock 회귀 및 접근성 수정

- 날짜: 2026-12-17
- HTML 정적 검사에서 Projects 섹션의 과한 닫는 `div` 하나를 발견해 제거했습니다. 재검사에서 태그 스택/ID/내부 anchor/image alt/label/ARIA 참조 오류가 없었습니다.
- 대비 토큰 계산에서 라이트 muted 배경의 작은 secondary 문구와 양 테마의 강조 텍스트 조합이 부족한 것을 발견했습니다. 색인 변수, 폼 테두리, 키보드 포커스 인디케이터를 테마별로 보완했습니다. 대표 텍스트 쌍은 재계산 결과 4.95:1 이상이며 dark accent 강조 텍스트는 7.40:1입니다.
- menu/scroll/observer/theme mock 시나리오 통과, 네 JS 파일 문법 검사 통과, Live Server 자산 8개 HTTP 200. GitHub API와 문의 폼은 과거 mock 검증을 참조했고 외부 재요청/실제 문의 재전송은 하지 않았습니다.
- Windows Chrome 창 상태 캡처에 실패하여 DevTools Console과 4개 지정 viewport 실화면 검증은 수행하지 못했습니다. 관련 항목은 PASS 처리하지 않았습니다.
- 현재 판정 PARTIAL. Git/GitHub 초기화, push, Pages 배포 및 Step 12는 미실행.


## Step 11-B — Playwright Chrome QA 및 증빙 확보

- 날짜: 2026-12-17
- Playwright는 `%TEMP%` 임시 설치로 사용했고 Chrome 158.0.8127.108 headless를 실행했습니다. Chromium 설치 디렉터리 권한 오류가 있었지만 설치된 Chrome을 직접 지정해 검증했습니다. 프로젝트 의존성은 변경하지 않았습니다.
- `127.0.0.1:5500` Live Server에서 다섯 viewport를 측정하고 전체 페이지를 캡처했습니다. overflow는 없었고 메뉴/Escape/포커스/앵커/브레이크포인트, scroll 경계 59/60·299/300, Top 버튼, Observer, 타이핑, reduced-motion, 테마 및 저장소 오류 fallback을 확인했습니다.
- 브라우저에서 실제 GitHub API로 공개 저장소 5개를 확인했습니다. 기능 테스트 중 페이지 reload가 있어 성공 요청이 여러 번 발생했으며, 필터 변경 자체는 추가 요청을 만들지 않는 것을 별도로 확인했습니다. API 오류/빈/XSS 및 Formspree 성공·실패는 mock으로 검사했습니다. 실제 Formspree 요청은 0회입니다.
- 프로젝트 페이지 실로드에서 Console error/warning/pageerror/failed request 0건, HTML/CSS/4 JS/favicon/profile SVG HTTP 200. mock 503은 기대한 실패 결과입니다. Crashpad access denied가 debug.log에 있으나 브라우저 페이지 Console과 별개이며 `.gitignore`의 기존 로그 제외 규칙을 유지했습니다.
- Playwright 캡처 파일을 `screenshots/`에 저장하고 대표 데스크톱/태블릿/모바일/다크 화면을 열어 확인했습니다. README와 증빙 색인을 갱신했습니다. 공개 문서에는 이메일 주소를 넣지 않았습니다.
- 프로젝트 소스는 수정하지 않았습니다. 체크리스트 96개 ID를 보존, 중복 0개; 완료 93, 일부 0, 대기 3(DEP-01/02, DOC-03). Git 초기화/commit/push, Pages 배포, Step 12는 수행하지 않았습니다.

## Step 12 — 포트폴리오 콘텐츠 및 제출 완성도 (2026-12-17)

- Hero 핵심 문구는 유지하고 title/meta description을 갱신했습니다. About은 학업, 학습/활용 기술, PoseFit과 AI Travel Planner 개발 경험, 코디세이 과정, 우수교육생 선정 및 FitLog-AI MEET-UP 발표를 사실에 맞게 정리했습니다. 2027년 1월 학부연구생 활동은 예정으로 표시했습니다.
- Skills의 상태 문구를 학습 중/프로젝트 사용 경험으로 구분했습니다. 실사진이 제공되지 않아 기존 profile placeholder를 유지했습니다. 교체 시 정사각형 800×800 이상의 JPEG/WebP를 권장하며 `index.html`의 이미지 경로를 바꾸면 됩니다.
- GitHub API 기반 Projects, 언어 필터, 기존 레이아웃/색상/다크 모드는 유지했습니다. 저장소 설명 fallback 문구만 다듬었습니다. Formspree 실제 전송은 재실행하지 않았습니다.
- Chrome 158 + 임시 Playwright로 다섯 viewport와 핵심 회귀 시나리오를 확인하고 `screenshots/step12-01`~`13`을 생성했습니다. 상세 결과와 mock/live 구분은 `test-report.md`, `evidence-index.md`를 참조하세요.
- 최종 체크리스트 96개 ID, 중복 0, 완료 93/일부 0/대기 3. Step 12 로컬 판정 PASS. Git 초기화/commit/push 및 Pages 배포는 하지 않았습니다.
- 이전 사용자 화면의 Console 7건은 메시지 원문이 없어 항목별 원인을 확정할 수 없습니다. 이번 확장 프로그램 없는 격리 프로필에서는 프로젝트 오류가 없었습니다. DevTools GUI 캡처는 생성하지 않았습니다.

## Step 13-C — GitHub 웹 업로드 및 Pages 배포 준비

- 날짜: 2026-12-21
- 확정 저장소: `https://github.com/inyoung7-lab/ia-codyssey-allinone-test1-11.git`; 기본 브랜치 `main`; 예상 Pages URL `https://inyoung7-lab.github.io/ia-codyssey-allinone-test1-11/`.
- GitHub 웹에서 해당 저장소를 빈 저장소로 확인했습니다. Git 설정의 작성자는 `inyoung7-lab`, 이메일은 GitHub noreply 주소입니다. 기존 원격은 연결되어 있지 않았습니다.
- 기존 로컬 스크린샷은 출처와 화면 내용을 이번 제출에서 검증할 수 없어 공개 대상에서 제외합니다. 원본은 로컬 `screenshots/`에 보존합니다. 새로 배포 URL을 검증하고 캡처할 때까지 DOC-04/07/08/09는 대기입니다.
- GitHub TLS 연결은 기본 Schannel에서 실패했으나, 인증서 검증을 끄지 않고 OpenSSL 백엔드를 명령 단위로 지정한 읽기 전용 원격 조회가 성공해 빈 원격을 확인했습니다. 이 명령은 영구 Git 설정을 변경하지 않았습니다.
- 기존 프로젝트 소스와 Formspree/GitHub API 기능은 변경하지 않았습니다. 실제 Formspree 요청은 보내지 않았습니다.
- GitHub Pages를 `main / (root)`로 활성화했고 이후 URL에서 HTTP 200을 확인했습니다. Chrome/Playwright 배포 회귀 30/30 PASS, 5개 viewport overflow 없음, 실제 API 6개 저장소/필터와 Formspree mock 성공·실패를 확인했습니다. 실제 Formspree 요청은 0회입니다.
- 새로 검증한 배포 캡처 9개를 로컬 생성·육안 검토하고 README와 증빙 색인에 연결했습니다. 기존 출처 미검증 캡처는 로컬에 보존하고 공개 커밋에서 제외했습니다.
- 커밋 `08eadad`를 생성하고 확정 원격 `main`으로 push했습니다. 원격 주소 및 작성자 noreply 이메일을 확인했습니다. 최종 요구사항 96개: 완료 96, 일부 0, 대기 0, 중복 0.

## Step 14-B — About 프로필 이미지 배치 및 최종 공개 검증 (2026-12-21)

- 수정 전 상태를 확인했습니다: `main`, HEAD `4109dd5`, staged 파일 0개. Step 14에서 작성한 로컬 문서 변경은 덮어쓰지 않고 보존했습니다. commit 작성자는 GitHub `noreply` 주소를 사용합니다.
- 기존 `images/profile-placeholder.svg` 한 개를 Hero에서 About 소개의 왼쪽으로 이동하고 alt를 유지했습니다. Hero의 인사말/타이핑/CTA와 CSS 원형 장식은 남겼고 실제 인물 이미지는 만들거나 검색하지 않았습니다.
- CSS mobile-first 레이아웃을 조정했습니다. 375px에서는 이미지 다음 소개를 세로 배치하고, 768px 이상에서는 이미지/소개를 좌우로, 1024px 이상에서는 요약 카드도 옆에 둡니다.
- 로컬 Chrome 158 + Playwright 및 공개 Pages에서 375×812, 768×1024, 1024×768, 1280×720, 1440×900을 확인했습니다. 이미지 1개/로드/alt, overflow/겹침 없음, Hero/메뉴/스크롤/테마/API/Formspree mock 검증은 `test-report.md`에 기록했습니다.
- 커밋 `b481e97 fix: align profile placement with mission requirements`를 `main`에 push했고 최신 Pages의 변경된 DOM을 확인했습니다. 최종 문서와 최신 캡처도 별도 commit으로 같은 `main`에 push하고 원격/로컬 HEAD 및 Pages 링크를 확인했습니다.
- 변경 전 Step 13 캡처 9개를 `screenshots/archive/step13/`으로 옮겨 보존했습니다. 최신 배포에서 캡처 9개를 새로 생성하고 README 대표 3개를 교체했습니다. 기존 미검증 캡처 29개는 유지하고 공개하지 않았습니다.
- GitHub API를 포함한 브라우저 재검증에서는 error/warning/page error/failed request가 없었습니다. Formspree 실제 POST는 0회였습니다.
- 제출 폴더와 ZIP을 Step 14-B 최신 배포 캡처/문서로 갱신했습니다. ZIP 8개 파일을 읽고 SHA-256을 제출 폴더 원본과 대조해 모두 일치했습니다.

## Step 16-B — 네이토 사전평가 FAIL 보완

- 기준선: `main`, HEAD `e9f7d65cee317e38882003fa682e657d65cdc20d`, clean. 사용자가 전달한 기존 결과는 96/96 세부 항목, 21/21 원문, 4/4 bonus PASS이며 네이토는 9/15 PASS였습니다.
- `js/app.js`를 실제 ES Module 진입점으로 추가하고 기존 4개 기능 모듈을 정적 import합니다. `index.html`은 app.js만 `type="module"` 및 `defer`로 로드해 기존 직접 로드와 중복을 제거했습니다. 모듈 파일은 합치지 않았습니다.
- `js/theme.js` `renderTheme()`에서 같은 boolean을 사용해 `data-theme`과 `dark-mode` class를 갱신합니다. `style.css`는 두 값이 모두 dark일 때 관련 테마 변수를 적용합니다. class명은 원문을 확인할 수 없어 `dark-mode`를 선택했습니다.
- `js/main.js`는 document 수준 내부 anchor 이벤트 위임을 유지하고, 별도의 nav 링크 click 루프를 제거했습니다. delegated handler 한 곳에서 smooth scroll과 mobile nav close를 수행합니다. 필터 렌더링은 기존 노드 교체 후 새 버튼에 리스너를 연결하는 구조를 유지했습니다.
- README, `docs/ui-design.md`, `docs/evaluation-guide.md`, 원문 추적표에 layout, state, breakpoint, listener, 상태/HTTP 설명을 보완했습니다. `docs/neito-evaluation-response.md`는 #1–#15의 사용자 요약 결과와 문항 원문 미확인 상태를 분리해 기록했습니다.
- 기존 checklist 96개 ID는 추가/삭제하지 않았습니다. 네이토 재평가 전이므로 15/15 PASS로 기록하지 않습니다. 실제 Formspree 발송, commit, push, 배포는 하지 않았습니다.

## Step 16-C — 브라우저 회귀 테스트 보완 기록 (2026-12-23)

- Chrome 158 + 임시 Playwright를 사용했습니다. 설치 도구는 프로젝트 파일/실행 의존성에 추가하지 않았습니다. 먼저 harness helper의 browser scope 문제로 테스트가 실행되지 않은 것을 확인했고, 이후 독립 smoke harness로 HTTP 검사를 다시 실행했습니다. 해당 실패는 제품 실패가 아닙니다.
- app.js와 네 모듈 각 1회 로드, CSS 요청, 11개 target/boundary viewport의 overflow 없음, 768px nav breakpoint, dark-mode class/data-theme 일치, 모바일 Escape 닫힘을 확인했습니다. 정상 페이지 Console/pageerror/requestfailed는 각각 0입니다.
- API는 실제 요청 1회(HTTP 200, 저장소 6/Python 3)를 확인했습니다. API 오류·빈 상태·복구/XSS와 Formspree 폼 검증·중복 방지·성공/실패/재시도는 mock으로 확인했고 실 Formspree 요청은 0회입니다.
- 이번에는 스크린샷을 새로 만들지 않았습니다. 체크리스트 96개 ID는 고유하며 기록된 상태는 완료 93/일부 0/대기 3입니다. 전체 21개 원문 평가를 새 브라우저 세션에서 독립 재실행한 것으로 간주하지 않습니다.
- Step 16-C 판정: PARTIAL. 전체 테스트가 아닌 smoke/선택 회귀를 확인했습니다. 네이토 재평가, commit, push, 배포는 하지 않았습니다.
## Step 16-C2 — 미완료 회귀 항목 집중 검증 (2026-12-23)

- browser 변수 접근 오류가 없는 새 하네스를 만들고 단일 HTTP smoke부터 실행했습니다. 이후 독립 BrowserContext 기반 검사에서 테마/storage/system preference, 메뉴·breakpoint, scroll threshold, typing/IntersectionObserver/reduced-motion, Contact 경계, Pages 유사 하위 경로를 확인했습니다.
- 초기 두 harness assertion 문제를 제품 실패로 처리하지 않았습니다. CSS smooth scrolling으로 즉시 scroll position을 읽은 것과 disabled 버튼을 locator click한 것을 각각 바로 스크롤 설정 및 submit event dispatch로 고쳐 재검증했습니다. 두 동작 모두 통과했습니다.
- 하위 경로 모든 정적 리소스와 모듈 요청은 성공했고 console/page errors/request failures는 0이었습니다. 프로젝트 API는 mock, 실제 Formspree 요청은 0회입니다. 실제 Pages/API 확인 결과를 추가로 만들지 않았습니다.
- Chrome full-page local HTTP mock 캡처 3개를 만들고 열어 확인했습니다: desktop light, mobile, desktop dark. 문서와 evidence index에 해당 파일을 로컬 mock 증빙으로 구분해 기록했습니다.
- 체크리스트 표는 96 ID 모두 완료/진행 0/대기 0으로 집계됩니다. 이 상태는 앞서 전달된 93/0/3과 달라 대기 항목을 추정하거나 재작성하지 않았습니다. Step 16-C2는 PARTIAL에서 PASS로 갱신합니다. 네이토 재평가 및 Git 작업은 하지 않았습니다.
- 보충: 첫 시각 캡처 구동에서 API route mock 연결을 빠뜨려 최대 4회 페이지 요청 시도가 있었고, 첫 캡처에서만 실제 저장소 6개 응답이 화면에 나타났습니다. 응답별 로그는 없어 나머지는 미확인입니다. 최종 캡처는 모두 mock으로 덮어썼고 이 누락을 test-report에 기록했습니다.

## Step 16-D 진행 상태 — 인증 대기

- 사전검사 후 사용자 승인 메시지 `fix: address Neito evaluation feedback and verify regressions`로 `f5d17a3` 로컬 commit을 생성했습니다. 기존 제외 캡처 29개, debug.log, 임시 Playwright harness는 staged commit에 들어가지 않았습니다.
- GitHub 인증 확인은 `gh auth status` HTTP 401로 실패했습니다. `git fetch`도 `.git/FETCH_HEAD` 접근과 remote 인증 문제로 완료되지 않아 원격 main 비교와 push를 중단했습니다. 전역 Git 설정은 변경하지 않았습니다.
- 공개 Pages는 HTTP 200이지만 app.js가 없고 기능 JS 4개 직접 로드 상태였습니다. 따라서 새 모듈 구조가 배포됐다고 표시하지 않습니다. 실제 Step 16-D 캡처, 제출 폴더/ZIP 갱신도 배포 뒤로 보류했습니다.
- mock 누락 캡처 흐름의 API 시도 가능성은 test-report에 최대 5회로 기록했습니다. 최종 Step 16-C2 캡처는 mock으로 재생성됐고 실제 Formspree는 보내지 않았습니다.
## Step 16-D2 — GitHub 반영 및 Pages 배포 검증 (2026-12-23)

- gh auth status에서 inyoung7-lab active 확인, gh auth setup-git 실행. fetch 결과 원격 main은 push 전 e9f7d65로 로컬 HEAD보다 뒤처졌고 예상 밖 commit/분기는 없었습니다. 두 로컬 commit을 fast-forward push했습니다: f5d17a3 코드/기능 설명 및 C2 증빙, 5227ec5 인증 차단/제약 기록.
- Pages가 새 index.html을 제공할 때까지 HTML만 poll했습니다. 배포본에서 app.js type=module/defer, 네 기능 모듈, CSS/favicon/profile, dark-mode class를 확인했습니다.
- Chrome 158 + Playwright 실제 Pages: 실제 API 1회, HTTP 200/저장소 6개. 응답을 캡처에 재사용해 추가 API 요청을 피했습니다. 5개 주요 viewport+6 경계 폭 overflow 없음, theme/system/storage, menu/link/Escape, 59/60·299/300, Top 완료, typing/Observer, Formspree success/failure mock 통과. 실제 Formspree 0회.
- Pages 캡처 step16d-desktop-1440-full.png, step16d-mobile-375-full.png, step16d-dark-1440-full.png를 생성하고 열어 확인했습니다. profile placeholder가 로드되고 모든 reveal가 나타났으며 잘림/겹침이 보이지 않았습니다.
- 최초 스크롤 검증은 smooth 이동 도중 읽어 harness 판정이 실패했으나, reduced-motion 경계 검사와 smooth 완료를 기다리는 일반 motion 검증으로 정상 동작을 확인했습니다. 제품 결함은 아닙니다.
- README/검증문서/요구사항·증빙 색인을 최신 Pages 결과에 맞게 갱신했습니다. Desktop 제출 폴더와 ZIP 8개 구성을 최신 실제 Pages 캡처/문서로 교체하고 파일별 SHA256 일치를 확인했습니다. 실제 이메일/네이토/플랫폼 제출은 실행하지 않았습니다.

- 최종 문서 commit 이후 submission-links.txt의 main commit 표기도 마지막 SHA로 업데이트하고 ZIP을 다시 압축/해시 검증했습니다. 제출물은 Desktop 폴더 및 같은 이름의 ZIP에 8개 파일로 유지합니다.

## Step 16-F Final — 개발 종료 결정 (2026-12-23)

- 사용자가 제공한 네이토 3차 결과 **14/15 PASS (93%)**를 최종 사전평가로 채택했습니다. 기존 FAIL 6개 중 5개를 해결했고 기존 PASS 9개를 유지했으며 #6 하나가 남았습니다.
- 남은 #6 요약은 css/style.css 대신 styles.css라는 파일명을 요구하는 차이입니다. 공식 미션 지시와 CSS-01에 css/style.css가 명시되어 있어 기존 이름을 유지합니다. CSS 파일/링크 중복 생성 및 소스 코드 변경은 없습니다.
- 별도 공식 PDF 원문은 확보하지 못했습니다. 네이토 4차 기회와 Codyssey 제출을 실행하지 않습니다. 이번 변경은 평가 결과/결정 기록과 동료평가 설명만 다룹니다. 전체 브라우저 회귀는 반복하지 않았습니다.
- 이 기록을 포함한 문서만 commit/push하고 개발 작업을 종료합니다.
