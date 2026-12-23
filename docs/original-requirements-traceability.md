# Step 14 원문 요구사항 추적표

검증 대상은 사용자가 제공한 Step 14 원문과 공개 Pages 배포본입니다. 기존 [96개 체크리스트 ID](requirements-checklist.md)는 유지했습니다. 이 표는 그 96개 체크리스트에 항목별로 명시되지 않은 원문 기준도 별도 추적합니다. PASS는 기록된 검사 범위 내 결과이며 모든 외부 환경을 보증하지 않습니다.

| 원문 구간/요구 | 기존 ID 매핑 | 구현 위치와 확인 방법 | 결과 |
|---|---|---|---|
| A 프로젝트 기본: HTML/CSS/JS/이미지, 별도 파일, VS Code/Live Server | BAS-01–06 | `index.html:1-13`, `css/style.css`, `js/*.js`, `images/`; 저장소 구조와 기존 Live Server 실행 기록 확인 | PASS; 프로젝트 구성. IDE/확장 설정은 저장소에 고정 설정 파일이 없어 기존 실행 기록으로만 확인 |
| B 시맨틱 구조, Hero 인사/CTA, About 소개/프로필, Skills, API Projects, 연락 폼, Footer | HTML-01–15, CONTENT-* | `index.html:18-205`; About의 단일 프로필 이미지/자기소개 DOM 및 배포 화면 확인 | PASS; 프로필 placeholder는 About의 소개 옆, Hero는 인사/타이핑/CTA를 유지 |
| B 앵커, 이미지 대체 텍스트, label, 깨진 내부 링크·중복 ID 방지 | HTML-*, A11Y-* | `index.html:16-35, 42-199`; `img` alt, label-for, 모든 fragment 대상과 ID 대조 | PASS; 내부 앵커·ID 일치, ID 중복 없음, 폼 레이블 연결 |
| C CSS 변수/다크 테마, flex nav, auto-fit/minmax grid, mobile-first, 768/1024 breakpoint, hover/transition/shadow | CSS-* | `css/style.css`의 `:root`, `[data-theme="dark"]`, grid/flex 및 media query 규칙; 5 viewport 브라우저 검사 | PASS; 375, 768, 1024, 1280, 1440 폭 가로 넘침 없음 |
| D defer, const/let, inline onclick/style 금지, 이벤트 리스너, DOM API, preventDefault | JS-*, INT-*, QA-* | `index.html`의 `js/app.js` type=module/defer 진입점; `js/app.js`가 `main.js`, `theme.js`, `projects.js`, `contact.js`를 정적 import; 소스 검색, 로컬 HTTP 저장소 하위 경로와 5개 모듈/정적 리소스 응답은 Step 16-C2에서 확인 | PASS; 실제 GitHub Pages 재배포 검증은 이번 단계에서 수행하지 않음 |
| D 동적 외부 내용의 안전한 렌더링 및 dead code 점검 | SEC-*, API-* | `js/projects.js:22-42, 54-68, 70-98, 128-143`; XSS escaping 및 HTTPS GitHub URL allowlist 코드 검토 | PASS; 외부 텍스트 escape, URL 검증. 런타임 CSP/정적 분석 도구는 범위 밖 |
| E 메뉴 토글/Escape/링크 닫기, smooth scroll, header 60px, top 300px | INT-01–06 | `js/main.js:9-65, 67-82`; 실제 모바일 메뉴 및 Escape, 60/300px 임계값 실브라우저 검사 | PASS |
| E 테마 저장·복원, Observer threshold .2/reduced-motion/fallback | INT-05–08, STATE-* | `js/theme.js:4-47`, `js/main.js:84-109`; media emulation, localStorage override, 소스 fallback 검사 | PASS; OS 선호도는 browser emulation으로만 검증 |
| F 필수값/이메일 검사, 오류 갱신, preventDefault, 성공·실패 및 값 보존 | FORM-* | `js/contact.js:28-160`; 빈 값/잘못된 이메일/수정/503 mock 검사. 실제 Formspree 수신은 2026-12-17 사용자 기록 | PASS; 코드 경로 mock + 과거 실수신 기록. Step 14 실제 발송 0회 |
| G arrow functions/template literals/destructuring/map/filter/forEach | JS-* | `js/main.js`, `js/projects.js:22-143`, `js/contact.js`; 소스에서 구성 및 실제 필터 검사 | PASS |
| H GitHub API async/try-catch/loading/success/error/retry/empty, 200/403/429/500/network error 및 재시도 복구 | API-*, BONUS-01 | `js/projects.js:100-233`; 공개 API 성공, mock 상태별 UI 및 recovery 시나리오 | PASS; 200/403/429/500, empty, network abort 후 재시도 성공을 배포본에서 확인 |
| H API 미인증 제한 문서화(60회/시간) | DOC-* | README API 절과 GitHub 공식 REST API 문서 확인 | PASS; README에 추가. 제한은 IP 단위이며 변화할 수 있음 |
| I 4개 상태 흐름(폼/API/테마/메뉴) | STATE-*, INT-*, FORM-* | 관련 상태 변수, 핸들러 및 렌더 함수 소스 + 실브라우저 메뉴/테마/API/폼 오류 검사 | PASS; 폼 성공 응답은 실전송 대신 기존 수신 이력으로 뒷받침 |
| J Vanilla, 금지 기술 미사용, Playwright는 개발 검증 전용, Chrome 버전 기록 | BAS-*, QA-* | `index.html`, `js/`, 파일 목록과 Chrome 158.0.8127.108 검사 환경 기록 | PASS; 배포본은 순수 HTML/CSS/JS이며 Playwright 의존성을 포함하지 않음 |
| BONUS-01 API 응답 기반 언어 필터, 추가 API 호출 없음, 개수 하드코딩 금지 | BONUS-01 | `js/projects.js:44-68, 128-143`; 2개 mock 카드 중 Python 1개만 보임. 기존 실 API는 6개, Python 3개 | PASS |
| BONUS-02 타이핑 시간 변화, 최종 문자열, reduced-motion | BONUS-02 | `js/main.js:111-128`; 400ms에서 부분 문자열, 약 2.4초 후 전체 문구, reduced-motion 시 즉시 문구 | PASS |
| BONUS-03 Formspree endpoint/POST 및 오류 복구, 실제 이메일 중복 발송 금지 | BONUS-03 | `index.html:177`, `js/contact.js:3, 71-100`; 공개 배포본 POST success/failure mock과 기존 2026-12-17 실수신 기록 | PASS; Step 14-B 실제 요청 0회 |
| BONUS-04 시스템 light/dark 감지, 바뀜, 사용자 우선, localStorage | BONUS-04 | `js/theme.js:4-47`; color-scheme emulation 후 저장 사용자 선택이 시스템값보다 우선함 확인 | PASS |
| 배포 HTTPS, 자산/레이아웃/메뉴/테마/스크롤/애니메이션/API/필터/폼/console 검증 | DEP-01, DEP-02, QA-01 | 최신 공개 Pages URL HTTP 200; Chrome 158 + Playwright, 5 viewport, live API와 격리된 mock API/Formspree 전체 회귀 | PASS; 배포 후 실 API/콘솔과 mock 경로를 구분해 기록 |
| README URL/상대 이미지, 데스크톱·모바일·다크 증빙 및 thresholds/rate limit | DOC-03–09 | README 및 `screenshots/step14b-*`; `300px`, `60px`, `.2`, API 제한 문구 검사 | PASS; 최신 공개 URL에서 다시 촬영한 3개 대표 캡처 및 보조 증빙 연결 |

## Step 16-B 변경 추적

- `index.html`은 기능별 네 파일을 직접 중복 실행하지 않고 `js/app.js` 한 번을 모듈 진입점으로 불러옵니다. 네 파일은 app.js의 정적 import 대상으로 계속 유지됩니다. module script는 기본적으로 deferred이므로 DOM 파싱 뒤 실행되며, 명시적 `defer` 속성도 유지했습니다.
- `js/theme.js`의 `renderTheme()`가 `data-theme`과 `dark-mode` class를 같은 `isDark` 값으로 설정합니다. CSS의 dark variable/hero 규칙은 두 상태가 함께 있을 때 적용되어 class도 실제 스타일 조건으로 쓰입니다.
- 네이토 평가 문항 원문은 제공/발견되지 않아, 사용자가 전달한 FAIL 요약 외 #1–#15의 정확한 문구 및 번호별 PASS 매핑은 확인되지 않았습니다. 상세는 `neito-evaluation-response.md`에 불확실성으로 표시합니다.
| 보존/공개 제한: 민감정보, staged 상태, 미검증 스크린샷 제외 | QA-*, 제출 준비 | git status/staged 확인, 대표 캡처 검토, 추적 불가 캡처를 제출 목록에서 제외하고 원본 유지 | PASS; 최신 Step 14-B만 대표 제출, Step 13은 archive, 추적 불가 로컬 파일은 공개하지 않음 |

## Step 14 브라우저 재검증 기록

- 공개 URL 응답 200, 제목 정상, 실제 GitHub 저장소 카드 6개. 확인 세션 Console error/warning, page error, failed request는 0건.
- 375×812, 768×1024, 1024×768, 1280×720, 1440×900에서 About 이미지/소개 배치와 가로 넘침·겹침 없음. 모바일 메뉴 열기와 Escape 닫힘 통과.
- `scrollY=60`에서 header 상태 활성, `300`에서 Top 버튼 표시. 시스템 dark emulation 적용과 저장 사용자 설정의 우선권 확인.
- 타이핑은 시작 직후 빈 문자열, 400ms에서 부분 문자열, 완료 후 전체 문구. reduced-motion에서는 전체 문자열 즉시 표시.
- API 정상/언어 필터(추가 호출 없이 결과 2→1), 403/429 제한 안내, 500 오류, empty 상태, network abort 후 다시 시도해 복구를 확인. 폼 빈 값/성공·실패 POST mock/실패값 보존을 확인. 실제 Formspree 호출은 0회.

## Step 14-B 현재 판정

프로필 배치 PARTIAL은 Step 14-B에서 수정했고 공개 Pages 배포 후 재검증했습니다. 실계정의 Formspree 수신은 2026-12-17 사용자 확인 이력으로만 입증하며, Step 14-B에서는 실제 전송하지 않았습니다.

## Step 16-D 공개 배포 검증 (2026-12-23)

- 최신 배포 index.html은 js/app.js만 module/defer로 연결하고 네 기능 모듈을 정상 로드했습니다. HTTP 200, Console/pageerror/failed request 0건입니다. 실제 GitHub API는 1회 요청해 6개 공개 저장소를 받았고, 언어 필터 변경은 mock 테스트에서 재호출되지 않았습니다.
- 375×812, 768×1024, 1024×768, 1280×720, 1440×900과 breakpoint 경계를 확인했습니다. overflow 없음. 최신 Pages desktop/mobile/dark 스크린샷은 README에 연결했습니다.
