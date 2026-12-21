# 평가 대비 가이드

## 기능 설명

### 문의 폼 검증

- `input` 이벤트는 사용자가 필드 값을 바꿀 때마다 발생합니다. 제출 후 오류가 표시된 필드는 다시 입력하면 검증 결과를 갱신합니다.
- `submit` 이벤트는 폼 제출을 처리합니다. `event.preventDefault()`를 호출해 브라우저의 기본 페이지 전송/새로고침을 막고, 필드를 직접 검증합니다.
- `trim()`은 앞뒤 공백을 제거해 공백만 입력한 값을 빈 값으로 봅니다.
- 정규표현식은 이메일이 일반적인 `문자@문자.문자` 구조인지 확인합니다. 각 필드 오류는 인접한 텍스트에 표시하고 `aria-invalid`, `aria-describedby`로 보조 기술에 전달합니다.
- 첫 오류 필드로 포커스를 옮겨 어디를 고칠지 안내합니다.
- 폼의 `action`과 `formspreeEndpoint`는 `https://formspree.io/f/mzegvwjv`입니다. 필드 검증을 통과한 경우에만 `FormData`를 만들어 `POST`하고 `Accept: application/json` 헤더를 보냅니다. 제출 중 버튼을 비활성화해 중복 제출을 막습니다. `response.ok`인 경우에만 성공 메시지와 폼 초기화를 하고, HTTP 또는 네트워크 오류에서는 입력값을 보존해 재시도할 수 있게 합니다. 코드 경로는 mock 응답으로 검증했으며 실제 수신은 사용자가 1회 수동 테스트해야 합니다.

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

## 현재 검증 근거 및 제한

- 체크리스트와 결과: [requirements-checklist.md](requirements-checklist.md), [test-report.md](test-report.md)
- 코드: [contact.js](../js/contact.js), [projects.js](../js/projects.js), [main.js](../js/main.js), [theme.js](../js/theme.js)
- Formspree 엔드포인트는 `index.html`의 폼 `action`과 `js/contact.js`의 `formspreeEndpoint`에 설정했습니다. 두 값이 일치하는지 확인해야 합니다.
- 개발 셸에서 GitHub API 요청은 TLS 수신 오류가 발생했지만, 실제 Chrome 브라우저에서는 API 호출이 성공해 공개 저장소 5개가 카드로 표시되는 것을 확인했습니다. API 오류 코드와 빈 응답은 별도 mock 검증 결과로 구분합니다.
- 사용자가 Step 05~07 인터랙션 일부를 Chrome에서 직접 확인했다고 보고했습니다. 변경 후 재확인이 필요한 경계값/시스템 테마/reduced-motion/overflow는 별도로 남아 있습니다.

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
