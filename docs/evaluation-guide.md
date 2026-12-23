# 평가 대비 가이드

## 기능 설명

### 문의 폼 검증

- `input` 이벤트는 사용자가 필드 값을 바꿀 때마다 발생합니다. 제출 후 오류가 표시된 필드는 다시 입력하면 검증 결과를 갱신합니다.
- `submit` 이벤트는 폼 제출을 처리합니다. `event.preventDefault()`를 호출해 브라우저의 기본 페이지 전송/새로고침을 막고, 필드를 직접 검증합니다.
- `trim()`은 앞뒤 공백을 제거해 공백만 입력한 값을 빈 값으로 봅니다.
- 정규표현식은 이메일이 일반적인 `문자@문자.문자` 구조인지 확인합니다. 각 필드 오류는 인접한 텍스트에 표시하고 `aria-invalid`, `aria-describedby`로 보조 기술에 전달합니다.
- 첫 오류 필드로 포커스를 옮겨 어디를 고칠지 안내합니다.
- 폼의 `action`과 `formspreeEndpoint`는 `https://formspree.io/f/mzegvwjv`입니다. 필드 검증을 통과한 경우에만 `FormData`를 만들어 `POST`하고 `Accept: application/json` 헤더를 보냅니다. 제출 중 버튼을 비활성화해 중복 제출을 막습니다. `response.ok`인 경우에만 성공 메시지와 폼 초기화를 하고, HTTP 또는 네트워크 오류에서는 입력값을 보존해 재시도할 수 있게 합니다. 실제 제출 성공과 Formspree/Gmail 수신은 2026-12-17 사용자가 확인했습니다. 이후 자동화에서는 mock만 사용했으며 추가 메일은 보내지 않았습니다.

### GitHub 저장소 요청과 프로젝트 카드

- `fetch()`는 지정한 GitHub API 주소에 HTTP 요청을 보냅니다.
- `async` 함수 안에서 `await`를 사용해 응답을 받은 뒤 다음 처리를 합니다. `try/catch`는 네트워크 실패, JSON 파싱 실패, HTTP 오류를 구분해 UI 상태로 바꿉니다.
- `response.ok`는 HTTP 상태가 성공 범위(200–299)인지 확인합니다. 403/429는 요청 제한 안내, 404는 사용자 확인 안내를 표시합니다.
- 응답 본문이 배열인지 확인하고, `per_page=100` 페이지를 최대 10회까지만 요청해 무한 반복을 막습니다. 재시도는 버튼으로만 시작하고 언어 필터는 저장된 목록만 사용해 API를 다시 부르지 않습니다.
- `map()`은 저장소 배열을 카드 HTML 문자열 배열로 변환하고, `filter()`는 선택 언어 저장소만 골라냅니다. `forEach()`는 각 필터 버튼에 click 리스너를 붙입니다.
- 구조 분해 할당은 저장소 객체에서 이름/설명/언어/별 수/URL만 읽습니다. 템플릿 리터럴은 카드 마크업과 API URL 문자열을 여러 값으로 구성합니다.
- GitHub API 값은 외부 입력입니다. `innerHTML`에 넣기 전 텍스트/속성 문자열을 HTML 이스케이프하고, 링크는 HTTPS `github.com`의 저장소 경로만 허용합니다. 새 탭 링크에는 `rel="noopener noreferrer"`가 있습니다.

### `innerHTML`과 `textContent`

`textContent`는 문자열을 텍스트로 넣으므로 `<script>` 같은 문자열을 실행하지 않습니다. 사용자/외부 입력을 단순 메시지로 보여줄 때 우선 사용합니다. `innerHTML`은 문자열을 HTML로 해석해 DOM을 만들기 때문에 GitHub 카드 구성처럼 마크업이 필요한 경우에만 쓰고, 외부 문자열은 전부 이스케이프한 후 삽입합니다. API 오류와 폼 안내 문구는 `textContent`로 처리합니다.

### 원문 평가 목표별 안내

| 평가 목표 | 설명할 코드 위치 | 시연 순서 |
|---|---|---|
| 시맨틱 페이지/개인 소개 | `index.html:18-205`, `.about-layout` in `css/style.css` | Home → About → Skills → Projects → Contact로 이동하고 About의 프로필 placeholder와 자기소개를 함께 보여줍니다. |
| 반응형 디자인 | `css/style.css`의 기본 mobile 규칙과 600/768/1024px media query | 모바일 375px에서 메뉴 열기/Escape 닫기를 보이고 데스크톱 폭으로 바꿔 메뉴가 사라지는 것을 보여줍니다. |
| DOM 상호작용 | `js/main.js:9-109` | 메뉴, 내부 링크, 60px header, 300px top 버튼, reveal 동작을 시연합니다. |
| 폼 검증 및 상태 | `js/contact.js:28-160`, `index.html:168-185` | 빈 폼 제출, 오류가 있는 이메일 수정, 네트워크 실패 후 값 보존을 보여줍니다. 실제 전송을 시연할 때만 사용자가 직접 메일을 제출합니다. |
| API 통합 및 안전한 렌더링 | `js/projects.js:22-233` | 실제 저장소 카드와 언어 필터를 보여주고, 코드를 통해 escape/URL allowlist, loading/error/empty/retry 경로를 설명합니다. |
| 최신 JS/접근성/테마 | `js/theme.js:4-47`, `js/projects.js:44-143`, `index.html:16-36` | 시스템 테마 emulation과 사용자 선택 우선, ARIA 상태, map/filter/template literal/destructuring을 설명합니다. |

원문 기준과 기존 ID 간 상세 연결, 직접 재검증 여부는 [원문 요구사항 추적표](original-requirements-traceability.md) 및 [보너스 검증](bonus-verification.md)을 참조하세요.

### Step 14-B 프로필 배치 변경

- `index.html`의 한 개 `images/profile-placeholder.svg`를 About의 `.about-intro` 안으로 옮기고 의미 있는 alt를 유지했습니다. Hero에는 이미지를 중복 배치하지 않고 타이핑/CTA와 CSS 원형 장식을 남겼습니다.
- CSS mobile-first 규칙은 모바일에서 이미지 후 소개를 세로로 배치하고, 768px 이상에서 이미지와 소개를 좌우로, 1024px 이상에서 About 요약 카드와 함께 배치합니다.
- 최신 배포본에서 5개 화면 크기, 이미지 다운로드, overflow, 겹침, 테마 및 주요 동작을 재검증했습니다. 상세 기록은 `test-report.md` Step 14-B를 참조하세요.

### 이벤트 → 상태 변경 → 렌더링

- 폼: 입력/제출 이벤트 → 필드 검증 결과와 제출 상태 → 오류 메시지/ARIA/버튼/성공 또는 미전송 안내 갱신
- 프로젝트: 최초 요청/재시도 → `loading`, `success`, `error`, `empty` 상태 갱신 → `renderProjects()` → 상태 문구, 카드, 필터, 재시도 UI 렌더링
- 언어 버튼: click → `activeLanguage` 변경 → `renderProjects()` → 결과 카드와 `aria-pressed`를 갱신 (API 재호출 없음)

### 이벤트 리스너와 모듈 구성

- `index.html`은 `js/app.js` 모듈 진입점을 한 번 포함하고, app.js는 네 기능 모듈을 정적 import로 연결합니다. 브라우저는 한 페이지 안에서 같은 ES Module을 한 번 평가합니다. 네 모듈은 각자 IIFE 안에서 DOM 조회와 이벤트 연결을 수행하고 전역 변수에 의존하지 않습니다.
- HTML은 콘텐츠와 상호작용 요소의 의미/구조를 맡고 JavaScript는 `addEventListener`로 행동을 연결합니다. 인라인 핸들러와 마크업을 분리해 구조를 읽고 기능 파일을 따로 수정하기 쉽습니다.
- `js/main.js`는 문서 click 이벤트를 위임해 내부 anchor의 조상을 찾습니다. 한 부모 리스너가 그 아래에서 발생한 클릭을 처리하는 것이 이벤트 위임입니다. 메뉴 버튼 등 고정 요소에는 직접 리스너를 둡니다.
- `js/projects.js`의 필터는 새 버튼 노드를 만든 뒤 버튼마다 리스너를 붙입니다. 다음 렌더에서 `innerHTML`이 해당 노드를 대체하므로 이전 버튼 리스너가 현재 DOM에 남아 누적되지 않습니다. 최초 앱 모듈 로드도 한 번이어서 초기 리스너가 중복되지 않습니다.

### Flexbox와 Grid

- Flexbox는 한 축(주축)의 배치와 간격 조정에 적합합니다. `.header-inner`와 `.nav-list`는 로고·메뉴·제어를 한 줄 중심으로 정렬하므로 `display: flex`를 사용합니다 (`css/style.css:142-155`).
- Grid는 행과 열을 함께 관리하는 2차원 배치에 적합합니다. `.projects-grid`는 `auto-fit`과 `minmax()`로 카드 열을 공간에 맞추고, `.skills-grid`와 `.about-cards`는 breakpoint별 카드 열을 조정합니다 (`css/style.css:500-505, 587-590, 987-1000, 1125-1127`).
- Flexbox는 콘텐츠 길이에 따라 한 방향 흐름이 유연하고, Grid는 카드처럼 정렬된 행/열을 다루기 쉽습니다. 두 방식은 대체재가 아니라 배치 관계에 따라 선택합니다.

### `projectsState` 중앙 관리

`projectsState`는 전체 앱의 모든 상태가 아니라 프로젝트 모듈 상태를 한곳에 모은 객체입니다. `status`, `repositories`, `activeLanguage`, `message`를 요청/필터 이벤트가 갱신하고 `renderProjects()`가 그 값을 읽어 상태 문구, 필터, 프로젝트 카드 및 재시도 버튼을 일관되게 갱신합니다 (`js/projects.js:12-17, 100-143, 195-228`). 여러 변수와 화면 변경을 분산시키지 않아 로딩/오류/빈 결과와 카드가 서로 어긋날 가능성을 낮춥니다. React의 상태 기반 렌더링과 개념적으로 닮았지만, React를 사용하지 않고 직접 DOM을 렌더합니다.

### 모바일 퍼스트 및 breakpoint

- 좁은 화면에 필요한 콘텐츠와 조작을 기본 규칙으로 먼저 둡니다. 좁은 폭에서 1열 카드와 세로 흐름을 유지해 글자와 버튼을 읽고 누르기 쉽고, 공간이 늘 때만 열 수와 배치를 확장합니다.
- 600px부터 container/section 간격을 늘리고 About/Skills 카드를 2열로 둡니다 (`style.css:987-1004`). 768px부터 메뉴를 가로 내비게이션으로 전환하고, Hero와 Contact를 넓은 배치로 바꿉니다 (`1006-1097`). 1024px부터 About 소개와 요약 카드를 좌우로 놓고 Skills 열을 자동 맞춤합니다 (`1099-1134`).
- 이 숫자들의 당시 선택 근거를 기록한 별도 메모는 찾지 못했습니다. 현재 콘텐츠가 해당 폭에서 전환하도록 구현된 사실에 근거해 설명하며 특정 기기 분류라고 주장하지 않습니다. CSS media query만 사용해 장치 탐지 JavaScript를 추가하지 않습니다. 모바일 퍼스트 원칙만으로 성능 향상을 보장한다고 말하지 않습니다.

### 기준값과 API/폼 피드백 설명

- `js/main.js:67-75`: `scrollY >= 60`일 때 sticky header 그림자를 켜고, `scrollY >= 300`일 때 Top 버튼을 표시합니다. 각각 헤더가 스크롤 상태임을 알리고 작은 이동에서는 Top 버튼을 숨기는 기준입니다.
- `js/projects.js:100-150, 153-192`: `loading`, `success`, `error`, `empty`를 분리해 안내합니다. `response.ok`가 false면 HTTP 상태별 오류를 만들고, 403/429는 제한, 404는 사용자 없음, 그 외 코드는 일반 HTTP 실패로 처리합니다. 네트워크 실패와 잘못된 JSON/형식도 구분하며 오류 시 재시도를 제공합니다.
- `js/contact.js:110-157`: 빈 값/이메일 형식을 검사하고 필드 근처 오류를 표시합니다. 유효하면 전송 중 버튼을 막고 성공 응답만 폼을 비웁니다. 실패는 입력값을 보존합니다.
- `map()`은 저장소 항목을 카드 결과로 변환하고, `filter()`는 로드한 배열에서 언어별 일부를 선택합니다. API 결과를 다시 받지 않으므로 필터 입력에 네트워크 지연이 없고 불필요한 요청도 발생하지 않습니다.

### 네이토 사전평가 범위

사용자가 공유한 결과 요약상 15개 중 9 PASS, 6 FAIL입니다. 평가 문항 원문 파일은 현재 프로젝트에 없어 PASS 9개를 번호별로 임의 매핑하지 않았습니다. FAIL 설명과 코드 근거, 이번 보완 및 기본 검사 상태는 [네이토 평가 응답 정리](neito-evaluation-response.md)에 기록합니다. Step 16-B 뒤에도 네이토 재평가 전까지 15/15 PASS로 보고하지 않습니다.

## 현재 검증 근거 및 제한

- 체크리스트와 결과: [requirements-checklist.md](requirements-checklist.md), [test-report.md](test-report.md)
- 코드: [contact.js](../js/contact.js), [projects.js](../js/projects.js), [main.js](../js/main.js), [theme.js](../js/theme.js)
- Formspree endpoint는 index의 form action과 contact.js 설정에서 같은 주소를 사용합니다. 실제 전송 성공과 Formspree/Gmail 수신은 2026-12-17 사용자 확인 기록이며, Step 14 이후 자동화는 mock으로 수행해 실제 메일을 재전송하지 않았습니다.
- 실제 GitHub API 성공과 API 실패/빈 응답 mock은 구분해 기록합니다. 공개 API 저장소 개수는 계정 저장소 변화에 따라 달라질 수 있으므로 개수를 고정 성공 조건으로 설명하지 않습니다.
- Step 14-B 기록에서 배포본의 5개 viewport, 주요 인터랙션, 테마, 실제 API와 mock 상태를 확인했습니다. Step 16-C2에서 모듈 하위 경로, 테마/시스템 선호도, 메뉴/스크롤, observer/reduced-motion, Formspree mock, 로컬 시각 증빙을 검증했습니다. Step 16-D에서는 실제 Pages에 배포된 app.js와 모든 정적 리소스, 5개 viewport, 테마/메뉴/스크롤/observer/실 API 및 Formspree mock을 확인했습니다.

## 평가 질문

- 왜 폼에 `novalidate`를 사용하고, 첫 오류 필드에 포커스하는가?
- API HTTP 상태 코드와 네트워크 오류를 UI에서 어떻게 다르게 보이는가?
- 외부 API 문자열을 `innerHTML`에 넣기 전에 왜 escape 하는가?
- 언어 필터 변경 때 GitHub API를 다시 호출하지 않는 이유는 무엇인가?
- 실제 Formspree 전송 상태와 HTTP 성공 응답은 화면에서 어떻게 표시되는가?
- 새 요청이 이전 요청 결과를 덮지 않도록 어떤 보호를 사용하는가?

## Step 12 평가 대비: 콘텐츠와 검증 범위

- 자기소개는 인제대학교 의료IT학과 학업, PoseFit 및 AI Travel Planner 프로젝트 경험, 경남 코디세이 과정 참여, AI 네이티브 과정 우수교육생 선정, FitLog-AI MEET-UP 발표를 담습니다.
- 기술 숙련도를 수치로 과장하지 않고 학습 중이거나 수업/프로젝트에서 활용한 경험으로 설명합니다. 학부연구생 활동은 2027년 1월 예정이며 이미 시작한 경력으로 소개하지 않습니다.
- Projects는 공개 GitHub API 결과만 카드로 표시합니다. About에 언급한 프로젝트가 API 카드에 나타난다고 주장하지 않습니다.
- 프로필은 placeholder입니다. 실제 사진이 제공되면 정사각형 800×800 이상의 JPEG/WebP로 교체하고 `index.html`의 `.profile-image` 경로를 맞춥니다.
- Step 12는 Chrome 158 + Playwright 실브라우저(화면/인터랙션/실 GitHub API), API 및 Formspree mock, 정적 문법/HTTP 검사로 구분합니다. Formspree 실제 발송과 Gmail 수신은 2026-12-17 사용자 검증이며 Step 12에서 재전송하지 않았습니다.
- Step 13-C 최신 집계는 96개 중 완료 96, 일부 0, 대기 0입니다. 배포 URL, 페이지 기능, README 주소와 새 검증 캡처를 확인했습니다.



## Step 10-B 실제 전송 검증

2026-12-17 사용자 수동 1회 제출에서 사이트의 전송 성공 메시지, Formspree Submissions의 데이터 수신, 최초 Spam 분류 이후 Inbox 등록, Gmail의 Formspree 발신 문의 메일 수신을 확인했습니다. 이름/이메일/메시지 세 항목이 전달됐으며, 개인 이메일과 제출 본문은 공개 문서에 포함하지 않았습니다. 실제 전송은 PASS입니다. 추가 요청은 이 기록 작업 중 보내지 않았습니다.


## Step 11-B 브라우저 QA 결과

- 설치된 Chrome 158.0.8127.108 headless와 Playwright로 Live Server를 확인했습니다.
- 375×812, 768×1024, 1024×768, 1280×720, 1440×900에서 document width가 viewport를 넘지 않았습니다. 768px에서 이름이 두 줄로 보이지만 겹침/잘림은 없습니다.
- 59/60px 헤더 상태와 299/300px Top 버튼 상태를 확인했습니다. Observer 임계값 0.2는 소스 옵션과 실브라우저 등장 동작을 확인했습니다. reduced-motion과 JavaScript/Observer 미지원에서도 콘텐츠가 표시됩니다.
- 시스템 테마는 browser color-scheme emulation에서 테스트했습니다. localStorage 사용자 선택이 있으면 시스템값보다 우선하며, storage 쓰기가 차단돼도 현재 세션 테마 전환은 됩니다.
- GitHub API 실제 공개 저장소 5개를 1회 불러왔고, Python 3/JavaScript 1/HTML 1/All 5 및 추가 API 요청 없는 필터를 확인했습니다. 오류/빈/XSS와 Formspree success/503는 mock입니다. 실제 Formspree 수신은 Step 10-B 사용자 PASS 기록이며 이번에는 재전송하지 않았습니다.
- 실사이트 로드 Console error/warning/pageerror/failed request는 0건입니다. 의도된 Formspree mock 503은 별도입니다. 이전 화면의 Console 7건은 원문이 없어 개별 원인을 확정하지 못했습니다. DevTools GUI screenshot은 없고 로그 결과는 test-report.md에 있습니다.
- Step 13-C 체크리스트 최신 집계: 96개, 완료 96, 일부 0, 대기 0. 검증 결과와 새 증빙은 `test-report.md` 및 `evidence-index.md`를 참조하세요.

## CSS 파일명에 관한 동료평가 설명

공식 미션 지시와 프로젝트 CSS-01은 `css/style.css`를 사용하도록 명시합니다. 따라서 해당 경로를 유지합니다. 네이토 3차 평가 요약은 `styles.css`와의 파일명 차이를 #6의 유일한 FAIL로 제시했지만, 정확한 평가 문항 원문과 별도 공식 PDF는 확보하지 못했습니다. 두 기준이 충돌할 때는 미션의 지정 경로를 우선해 기존 CSS 파일과 연결을 그대로 유지했다고 설명하면 됩니다. 중복 CSS 파일은 만들지 않았습니다.

“원래 미션과 CSS-01에서 `css/style.css`를 지정해 이 경로를 유지했습니다. 네이토 3차 요약에는 `styles.css`가 언급됐지만, CSS 코드나 기능 문제가 아니라 파일명 기준 차이로 이해하고 있습니다.”

현재 네이토 최종 사전평가 채택 결과는 **14/15 PASS**입니다. 마지막 평가 기회는 아직 사용하지 않았습니다.