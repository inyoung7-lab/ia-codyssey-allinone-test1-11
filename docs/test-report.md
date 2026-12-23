# 테스트 리포트

## 테스트 기준

`PASS`는 해당 테스트에서 확인한 사실에만 적용합니다. 브라우저에서 직접 렌더링/상호작용을 보지 않은 항목은 정적 검사 또는 HTTP 확인으로 제한해 기록합니다.

## Step 02–04 검증 기록 (2026-12-17)

| 테스트 ID/범위 | 절차 | 기대 결과 | 실제 결과 | 판정 |
|---|---|---|---|---|
| HTML-01–HTML-15 | HTML 소스에서 시맨틱 요소, 섹션 ID, 앵커 대상, 이미지 alt, label/id 관계, 인라인 코드 검사 | 필수 요소 존재, ID/링크 매칭, 이미지 설명 및 label 연결, 인라인 코드 없음 | header/nav/main/section/article/footer 존재; 19개 ID 중복 0; 앵커 대상 누락 0; 이미지 1개 모두 alt 있음; label 3개 모두 id와 일치; 인라인 style/event 속성 없음 | PASS (정적 검사) |
| BAS-02–BAS-06 | script/style/favicon 참조 및 파일 존재 검사 | 연결 파일 존재, 스크립트 모두 defer | CSS 1개, JS 4개, favicon 및 프로필 자리표시자 파일이 존재; JS 4개 모두 defer | PASS (정적 검사) |
| CSS-01–CSS-14 | CSS 소스에서 변수, 테마, 레이아웃, 브레이크포인트, 상호작용 스타일 확인 | 지정한 스타일 규칙 존재 | `:root`, `[data-theme="dark"]`, Flexbox, Grid, auto-fit/minmax, 768px/1024px, hover, transition, box-shadow 확인 | PASS (정적 검사) |
| CSS-08, 반응형 | 브레이크포인트 코드 구성과 모바일 너비 규칙 검토 | 모바일 우선 구조와 중간/넓은 화면 대응 | 기본 모바일 스타일 뒤 600px, 768px, 1024px 미디어쿼리 확인; 브라우저 폭별 육안 측정은 수행하지 못함 | PARTIAL |
| BAS-02–BAS-06 | Live Server `127.0.0.1:5500`에 GET 요청 | 각 문서/자산 HTTP 200 | index.html, style.css, main.js, theme.js, projects.js, contact.js, favicon.svg, profile-placeholder.svg 모두 200 | PASS |
| HTML-07–HTML-12, CSS-01 | 사용자 브라우저 실행 여부 및 페이지 구성 확인 | 구현한 화면을 브라우저에서 확인 | 사용자는 Step 01에서 Chrome 접속을 확인했으나 이번 HTML/CSS 변경 후 시각 재검증은 하지 못함. 자동 UI는 Chrome 창 최소화 상태와 브라우저 호스트 접근 불가로 중단 | PARTIAL |
| FORM-01, FORM-04, FORM-05 | 폼 필드/메시지 영역 및 제출 설정 점검 | 필드는 존재하고 미구현 전송은 발생하지 않음 | 이름·이메일·메시지 및 label/error 영역 존재; 입력과 submit 비활성; Formspree 호출 없음 | PASS (정적 구조 및 비활성 설정) |
| API-01, BONUS-01 | 프로젝트 초기 안내 상태 점검 | API 미구현임을 명확히 안내 | 저장소 데이터 없음과 API 연동 예정 상태를 별도 안내; API 미호출, 필터 버튼 비활성 | PASS (범위/상태 안내) |
| DOC-01–DOC-02 | README 및 설계/평가 문서 확인 | 프로젝트 설명, 기술 및 설계 근거 기록 | README, ui-design, evaluation-guide, evidence-index 갱신 | PASS |
| DOC-07–DOC-09, QA-01 | 캡처 및 최신 Chrome 폭별 동작 확인 | 실제 화면 증빙 | 캡처는 별도 관리 예정으로 미제공; 브라우저 폭별 및 Console 점검은 미실행 | 미실행 |

## HTTP 상태 상세

| 경로 | 상태 | Content-Type |
|---|---:|---|
| `/index.html` | 200 | `text/html; charset=UTF-8` |
| `/css/style.css` | 200 | `text/css; charset=UTF-8` |
| `/js/main.js` | 200 | `application/javascript; charset=UTF-8` |
| `/js/theme.js` | 200 | `application/javascript; charset=UTF-8` |
| `/js/projects.js` | 200 | `application/javascript; charset=UTF-8` |
| `/js/contact.js` | 200 | `application/javascript; charset=UTF-8` |
| `/images/favicon.svg` | 200 | `image/svg+xml` |
| `/images/profile-placeholder.svg` | 200 | `image/svg+xml` |

## 요구사항 ID 점검

- 총 96개 ID, 고유 ID 96개, 중복 0개
- 이번 단계 구현 ID: BAS-01–BAS-06, HTML-01–HTML-15, CSS-01–CSS-14, INT-02, FORM-01, DOC-01–DOC-02
- FORM-04는 오류 메시지 표시 영역만 준비되어 부분 구현이며, JavaScript 검증은 후속 단계
- 기타 동작 요구사항과 배포/캡처 요구사항은 후속 단계 대기

## 남은 검증

- Chrome에서 새 HTML/CSS를 시각적으로 확인
- 375px, 768px, 1024px, 1440px 뷰포트에서 실제 가로 넘침 및 배치 확인
- 스크린샷 3종 확보 후 증빙 색인 갱신
- 기존 Console 오류 7개의 원인 분류는 Step 11로 이관되어 현재 미확인

## Step 05~07 구현 및 검증 (2026-12-17)

| 테스트 ID/범위 | 확인 방법 | 실제 결과 | 판정 |
|---|---|---|---|
| JS-01–JS-05, JS-07–JS-10, JS-12, JS-14–JS-15, JS-17, JS-20 | JavaScript 소스 검사 | `const/let`, addEventListener, querySelector/querySelectorAll, textContent, classList add/remove/toggle, click/scroll, preventDefault, 화살표 함수, 구조 분해, forEach 확인 | PASS (정적 검사) |
| INT-01, INT-03–INT-08, STATE-01–STATE-02, BONUS-02, BONUS-04 | 구현 코드/옵션 검사 | 메뉴/ARIA, scroll 임계값 60/300, Top 버튼, theme 저장 키와 시스템 감지, IntersectionObserver threshold 0.2, reduced-motion 분기, typing textContent/setTimeout 코드 존재 | PARTIAL (실제 상호작용 미검증) |
| JS-11, JS-13, JS-16, JS-18–JS-19 | 구현 범위 확인 | submit/input 처리, 템플릿 리터럴, map/filter는 이번 단계 범위가 아니어서 구현하지 않음 | 미실행/후속 단계 |
| JavaScript 문법 | `node --check js/main.js`, `node --check js/theme.js` (Node v24.14.1) | 두 명령 모두 진단 없이 종료 | PASS |
| BAS-02–BAS-03 | Live Server GET 요청 | index.html, CSS, 4개 JS, favicon, profile-placeholder.svg 각 200 | PASS |
| INT-01 | 모바일 메뉴 UI/키보드 수동 시나리오 | Chrome 창이 최소화 상태로 감지되어 자동 UI 입력을 진행하지 못함 | 미검증 |
| INT-02–INT-04 | 앵커와 59/60px, 299/300px 경계 상호작용 | 소스 기준/초기화 구현은 확인, 브라우저 scrollY 변화는 확인하지 못함 | 미검증 |
| INT-05–INT-06, BONUS-04 | light/dark 전환, localStorage, OS 테마 변경 | 분기 및 예외 처리를 정적으로 확인, 새로고침/시스템 변경은 실제 브라우저 미검증 | 미검증 |
| INT-07–INT-08, BONUS-02 | observer/typing 및 reduced-motion 동작 | 옵션과 fallback 코드 정적 확인; 화면 등장/타이핑 완주를 실제 확인하지 못함 | 미검증 |
| QA-01 | 375/768/1024/1280/1440 폭 및 Console 확인 | 사용자 제공 이전 확인: 1280×720 desktop, 768×1024 tablet, 375×812 mobile에서 주 레이아웃 정상 및 favicon 표시. 변경 후 폭별/overflow/Console 재확인은 미실행 | PARTIAL |

## 리소스 응답 상태

| 경로 | 응답 |
|---|---:|
| `/index.html` | 200 |
| `/css/style.css` | 200 |
| `/js/main.js` | 200 |
| `/js/theme.js` | 200 |
| `/js/projects.js` | 200 |
| `/js/contact.js` | 200 |
| `/images/favicon.svg` | 200 |
| `/images/profile-placeholder.svg` | 200 |

## 요구사항 상태

- 총 96개 ID, 중복 없음
- 현재 분포와 구현 ID는 `requirements-checklist.md`의 상태 요약 참조
- 브라우저에서 실제 확인하지 않은 기능은 PASS로 기록하지 않음

요구사항 체크리스트 상태 분포: 완료 54, 일부 13, 진행 중 0, 대기 29 (총 96개 ID).

## Step 08~10 구현/검증 — Step 10-B 구현 전 기록 (2026-12-17)

| 테스트 ID/범위 | 절차 | 실제 결과 | 판정 |
|---|---|---|---|
| FORM-02~FORM-05 | Chrome에서 빈 제출, 잘못된 이메일, 수정 후 입력 상태, 유효값 제출 수행 | 빈 항목 각각의 안내 및 첫 오류 포커스, 이메일 형식 안내, 수정 시 오류 제거, 유효값에서 검증 완료/미전송 안내 확인 | PASS (실제 브라우저) |
| FORM-06, BONUS-03 | 유효값 제출 후 외부 전송 여부 점검 | 엔드포인트가 빈 값이며 `fetch` 미호출. UI도 이메일 미전송을 명시함. 실제 수신 성공은 미검증 | PARTIAL (전송 엔드포인트 미설정) |
| API-01~API-04 | Chrome에서 실제 `inyoung7-lab` 저장소 응답 로드 확인 | 공개 저장소 5개가 실제 카드로 렌더링됨. PowerShell API 요청은 TLS 수신 오류였으나 실제 Chrome 요청은 성공 | PASS (실제 브라우저) |
| API-03, API-05~API-09 | 임시 mock 기반 테스트: loading, empty, 403/404/429, 잘못된 JSON/형식, 네트워크 오류, 재시도, 특수문자 및 위험 URL | 상태 문구와 재시도, 카드 데이터 이스케이프 및 잘못된 URL 링크 배제 동작 확인 | PASS (mock 테스트; 실제 서버 장애 응답 아님) |
| BONUS-01 | 실제 저장소 목록에서 Python 필터 선택 및 All 복원 확인 | Python 3개 카드 표시; All 복원 확인. mock에서 필터 변경 시 API 재호출이 없음을 검사 | PASS (실제 브라우저 및 mock) |
| JS-01~JS-20, 상태 흐름 | 네 JS 파일 `node --check` 및 소스/상태 mock 검사 | 문법 오류 없음; DOM 상태 변경과 상호작용 핸들러 확인 | PASS (정적/모의 검증) |
| BAS-02~BAS-06 | Live Server GET 요청 8개 | HTML, CSS, 4개 JS, favicon SVG, 프로필 SVG 모두 HTTP 200 | PASS |
| INT-01~INT-03, INT-05~INT-08, BONUS-02 | Step05~07의 사용자 직접 브라우저 확인 기록 및 코드 검토 | 사용자는 메뉴, 스크롤 Top, 테마 저장/복원, 타이핑, 등장 애니메이션을 확인했다고 보고함. 60px 경계, 시스템 테마 변경, reduced-motion, 경계값 테스트는 미확인 | PARTIAL (세부 기준별 제한) |
| QA-01, DOC-07~DOC-09 | Console, 화면 크기별 넘침 및 제출용 캡처 확인 | 프로젝트 재현 오류와 기존 Console 3건 원인 미분류. 스크린샷은 별도 관리 예정이며 로컬 파일 여부는 미확인 | 미실행/PARTIAL |

### Step 08~10 검증 범위 구분

- 실제 브라우저에서 확인: Chrome의 GitHub 실제 응답(5개), Python 필터 결과(3개), 문의 폼 오류/유효값 안내.
- 임시 mock으로 확인: GitHub 403/404/429, 네트워크/응답 오류, 빈 결과, 재시도, XSS/URL 방어, 필터 재호출 여부, endpoint 미설정 시 fetch 미호출.
- 로컬 HTTP: `127.0.0.1:5500`; `/index.html`, `/css/style.css`, `/js/main.js`, `/js/theme.js`, `/js/projects.js`, `/js/contact.js`, `/images/favicon.svg`, `/images/profile-placeholder.svg` 모두 200.
- JavaScript 구문: `node --check` 네 파일 모두 오류 없이 종료.
- Formspree endpoint는 비어 있어 실제 이메일은 전송하지 않았습니다. 성공 수신/실패 응답은 검증하지 않았습니다.
- 요구사항 ID는 96개이며 고유 ID와 중복 여부를 정적 검사로 다시 확인할 예정입니다.

## Step 08~10 구현 당시 집계 (Step 10-B 이전)

- ID 96개, 고유 ID 96개, 중복 0개.
- 완료 83, 일부 5, 진행 중 0, 대기 8.
- 이 집계는 당시 구현 범위의 기록입니다. 최신 QA 집계는 아래 Step 11 절을 참조합니다.


## Step 10-B Formspree 구현/모의 검증 — 사용자 실전송 전 (2026-12-17)

| 테스트 | 검증 절차 | 결과 | 판정 |
|---|---|---|---|
| 필수값/이메일 형식 | 빈 폼과 잘못된 이메일을 submit 이벤트로 제출 | field error/ARIA 상태가 갱신되고 fetch 호출 0회 | PASS (mock DOM) |
| 정상 POST 요청 | 유효 입력으로 요청 인자/폼 데이터 검사 | endpoint 일치, method POST, Accept JSON, FormData의 name/email/message 확인 | PASS (fetch mock, 실제 endpoint 미호출) |
| 전송 중/중복 제출 | 지연 fetch 상태에서 버튼과 submit을 재검사 | 버튼 disabled 및 “전송 중…” 표시, 두 번째 이벤트는 fetch 추가 호출 안 함 | PASS (fetch mock) |
| 성공 응답 | mock HTTP 성공 반환 | 성공 메시지 표시, 입력 reset, 버튼 활성/“문의 보내기” 복원 | PASS (fetch mock) |
| HTTP 오류/네트워크 오류 | mock HTTP 503 및 fetch reject 반환 | 오류 메시지, 기존 입력 보존, 버튼 복구; 다시 제출 시 성공 가능 | PASS (fetch mock) |
| 실제 수신 | 사용자 수동 테스트 대기 | 실제 endpoint를 호출하지 않았고 받은 편지함을 확인하지 않음 | 미실행 (PASS 처리 금지) |
| 구문/HTTP | 네 JavaScript 파일 `node --check`, Live Server GET | 전 파일 구문 검사 통과; HTML/CSS/4 JS/favicon/profile SVG 각 HTTP 200 | PASS |
| 회귀 범위 | 다른 JS/CSS/HTML 기능 변경 여부 확인 | 프로젝트 API/필터, 메뉴, 테마, 스크롤 코드는 변경하지 않음; 기존 실브라우저 검증 기록 유지 | PARTIAL (현재 전체 회귀 시나리오 재수행 안 함) |

이전 mock 테스트 당시 실제 발송/수신은 미검증이었으며, 후속 수동 검증 결과는 최신 기록에 별도로 적었습니다. 화면 성공 응답은 Formspree HTTP 응답 성공을 뜻하며 실제 메일함 수신과 별도로 취급합니다.


## Step 10-B 실제 사용자 수동 검증 (2026-12-17)

- 사용자가 웹사이트 문의 폼에서 1회 제출했고, 화면에 문의 전송 성공 메시지가 표시되는 것을 확인했습니다.
- Formspree Submissions에서 실제 제출 데이터 수신을 확인했습니다. 최초 Spam 분류 후 정상 Inbox 등록도 확인했습니다.
- Gmail에서 Formspree가 발송한 문의 이메일 수신을 확인했습니다.
- 이름, 이메일, 메시지 3개 항목이 모두 정상적으로 전달됐습니다. 공개 문서에는 이메일 주소와 제출 본문을 기록하지 않았습니다.
- 실제 수동 전송/수신 확인: PASS. 이전 mock 결과와 별개인 사용자 보고 검증이며, 이 작업 중 추가 전송은 하지 않았습니다.
- 첨부 증빙은 사용자가 별도 관리합니다. 로컬 스크린샷 파일의 존재를 확인하거나 가정하지 않았습니다.

## 최신 Step 10-B 판정 및 잔여 항목

- Step 10-B: PASS (실제 제출 기록과 Gmail 수신, 2026-12-17).
- 체크리스트 총 96개: 완료 85, 일부 3, 대기 8, 중복 ID 0.
- 일부: INT-04(60px 경계 동작), INT-08(0.2 임계값 런타임 동작), BONUS-04(시스템 테마 전환).
- 대기: DEP-01/02(배포 및 배포 검증), DOC-03/04/07/08/09(배포 URL과 제출 스크린샷), QA-01(최신 Chrome 전체 확인).
- Step 11 전 확인: 잔여 세 가지 인터랙션 검증 여부 결정, 배포 URL/스크린샷 자료 준비, 공개 README에서 개인정보가 마스킹됐는지 재검토. GitHub push와 Pages 배포는 승인 전 진행하지 않습니다.


## Step 11 전체 QA (2026-12-17)

| 범위 | 검증 및 결과 | 판정 |
|---|---|---|
| HTML 구조/참조 | Python 표준 HTML parser로 검사: 태그 스택 불일치 0, ID 26개/중복 0, 내부 anchor 누락 0, 이미지 alt 누락 0, label target 누락 0, aria-describedby 참조 누락 0. Projects 영역의 짝이 맞지 않던 닫는 `div` 1개를 제거하고 재검사 통과 | PASS (정적) |
| 접근성 소스 | form label/id, aria-invalid/aria-describedby, status live region, skip link, focus-visible 선택자, 이미지 alt 확인. 실제 키보드 화면 탐색은 브라우저 미검증 | PARTIAL |
| 색상 대비 | 토큰 조합 계산에서 밝은 secondary의 muted 배경 대비 4.95:1, 밝은 강조 텍스트의 accent 배경 대비 5.49:1, 다크 강조 텍스트의 dark accent 대비 7.40:1. 폼 테두리 대비 3.09:1(밝은 muted), 3.35:1(어두운 surface); focus 표시 6.70:1(밝음), 8.84:1(어두움). 전체 렌더된 화면의 시각 확인은 미완료 | PASS (선정한 토큰 조합 계산) / PARTIAL (실화면) |
| 색상 수정 | 기존 파란 텍스트는 밝은 accent 배경에서 4.24:1, 다크 accent에서 2.58:1이었습니다. 별도 테마별 강조 텍스트/hover/focus 변수와 입력 테두리 변수를 추가해 수정 | PASS (계산 재검증) |
| JavaScript 문법/금지 코드 | `node --check` 네 파일 통과; `var`, 인라인 이벤트/스타일, 외부 프레임워크 검색 결과 없음 | PASS (정적) |
| 메뉴/스크롤/테마/애니메이션 | mock에서 초기 메뉴, toggle, Escape 및 focus 복귀, 링크 이동과 닫힘, desktop breakpoint reset, 59/60px 및 299/300px 경계, top 이동, observer threshold 0.2와 unobserve, reduced-motion 및 Observer 미지원 fallback, 시스템 테마 변경/저장 우선권/storage 실패를 확인 | PASS (mock만; 실브라우저는 미확인) |
| GitHub API/필터 및 문의 폼 | 이전 Step 09/10-B mock 결과와 사용자의 실제 Formspree 단일 전송/수신 PASS 기록을 유지. Step 11에서는 API 오류 반복 요청이나 실제 문의 재전송을 하지 않음 | PASS (기존 증빙 범위) |
| HTTP/자산 | Live Server에서 HTML, CSS, 4 JS, favicon 및 프로필 SVG 8개 모두 200 | PASS |
| Chrome Console/화면 크기 | Windows Chrome 창 캡처가 실패해 Console 세부 내용, 확장 프로그램과 프로젝트 오류의 구분, 375×812/768×1024/1024×768/1440×900의 overflow·잘림·겹침을 확인하지 못함 | 미검증 |
| 기존 debug.log | Crashpad의 `CreateFile: 액세스가 거부되었습니다 (0x5)` 1건. DevTools Console 기록이 아니므로 기존 Console 문제와의 연관성은 확인할 수 없음 | 참고 기록만 |

### 브라우저 검증 접근 제한

Windows 컴퓨터 사용 도구에서 Chrome 대상 창이 최소화 상태로 표시됐고, 창 활성화 후에도 accessibility/screenshot 상태 캡처가 실패했습니다. 대체 도구로 반복 시도하지 않았으며 실제 화면 확인을 PASS 처리하지 않았습니다. Formspree 실제 전송도 재실행하지 않았습니다.

### 체크리스트 현황 및 남은 항목

- 96개 고유 ID, 중복 0개: 완료 85, 일부 3, 대기 8.
- 일부: INT-04(실제 59/60px 화면 경계), INT-08(실제 observer 관찰), BONUS-04(실제 OS 테마 변경 및 화면).
- 대기: DEP-01, DEP-02, DOC-03, DOC-04, DOC-07, DOC-08, DOC-09, QA-01.
- Step 11 판정: PARTIAL. 정적 검사와 mock 검증, 명확한 HTML/대비 오류 수정을 완료했지만 Chrome Console 및 요청한 네 viewport를 실제로 검증하지 못했습니다.
- Step 11 이후 사용자 확인: 로컬 Chrome에서 Console/Network, 네 viewport, dark/light 가독성, 키보드 menu/scroll/theme/reduced-motion을 확인하고 아래 증빙 색인의 파일을 별도 확보해야 합니다.
- push, Pages 배포, Step 12는 수행하지 않았습니다.




## Step 11-B — Playwright 기반 Chrome QA 최종 기록 (2026-12-17)

### 환경 및 실제 요청

- 브라우저: 설치된 Google Chrome 158.0.8127.108 headless와 `%TEMP%`의 Playwright. 프로젝트 의존성/실행 파일은 변경하지 않았습니다. Playwright 전용 Chromium 설치는 `%LOCALAPPDATA%\ms-playwright` 디렉터리 생성 권한(EPERM)으로 실패했지만 설치된 Chrome executable을 사용해 완료했습니다.
- 서버: `http://127.0.0.1:5500/index.html`; Live Server 주입 livereload 코드와 HTTP 200을 확인했습니다.
- 실제 GitHub API: 실제 API 응답으로 공개 저장소 5개와 HTTPS 저장소 링크를 확인했습니다. 테스트 페이지 reload에서 성공 요청이 반복됐으며, 필터 조작은 API 추가 요청을 만들지 않았습니다. Python 3/JavaScript 1/HTML 1/All 5 필터 결과.
- 실제 페이지 로드: Console error/warning, uncaught page error, failed request 각 0건. HTML, CSS, 4 JS, favicon.svg, profile-placeholder.svg는 각각 HTTP 200이었습니다.
- Formspree mock HTTP 503은 의도적으로 가로챈 실패 시나리오이며, 이때 발생한 resource Console error 및 HTTP 503은 프로젝트 정상 페이지 오류와 구분했습니다. 실제 Formspree 전송은 0회.
- 과거 사용자 화면 Console 7건은 원문 미제공으로 과거 개별 원인을 확정하지 못했습니다. 이번 격리 브라우저에는 확장 프로그램이 없어 확장 요청이 섞이지 않았습니다. `debug.log`의 Crashpad 액세스 거부는 DevTools Console 기록이 아닙니다.

### 브라우저 시나리오

| 범위 | 관찰 결과 | 판정 |
|---|---|---|
| viewport | 375×812, 768×1024, 1024×768, 1280×720, 1440×900; document/body width가 viewport와 일치하고 overflow 없음. 주요 섹션 및 폼/card 배치 측정, 전체 페이지 screenshot 확인 | PASS |
| 메뉴 및 키보드 | 초기 닫힘, 열림, Escape와 포커스 복귀, 메뉴 링크 이동 및 닫힘, 768px reset | PASS |
| scroll UI | 59/60px 헤더 전후 상태, 299/300px Top 버튼 전후 상태, Top 클릭 후 최상단 | PASS |
| 애니메이션 | Observer 표시, Hero 타이핑 완료, reduced-motion에서 콘텐츠 fallback | PASS |
| 테마 | dark/light, localStorage 저장/복원, color-scheme 변경 반영, 사용자 선택 우선, storage 쓰기 차단 fallback | PASS |
| fallback | JavaScript 비활성 및 IntersectionObserver 미지원에서도 주요 콘텐츠 표시 | PASS |
| GitHub API/필터 | 실제 API 5개, 언어별 3/1/1/All 5, 재요청 없음 | PASS |
| GitHub 실패 | mock 403/재시도/빈 상태/escaping/위험 링크 차단 | PASS (mock) |
| 문의 폼 | 필수값 및 이메일 검증, 버튼 잠금/중복 차단, 성공 mock 초기화, HTTP 실패 mock 입력 보존 및 재시도 | PASS (mock) |
| Console/Network/자산 | 실제 페이지 error/warning/pageerror/failed request 0, 정적 파일 8개 HTTP 200 | PASS |

첫 scroll 검사에서는 CSS smooth-scroll이 시험 위치를 애니메이션해 60/300 값을 읽기 전에 DOM 상태를 측정하는 경쟁이 있었습니다. reduced-motion/정확한 scroll 위치와 이벤트 처리를 적용해 네 경계값을 다시 확인했고 모두 통과했습니다. 제품 코드는 수정하지 않았습니다.

### 증빙 및 최종 상태

- `screenshots/step11b-01`~`16` 파일 중 전체 페이지, 메뉴, 실 API 및 Python 필터 화면은 브라우저 실캡처입니다. 라벨에 `mock`이 든 파일은 API/Formspree mock 상태의 화면이며 실제 서버 오류·전송 증빙이 아닙니다. DevTools GUI 자체 화면 캡처는 없습니다.
- 전체 체크리스트 96 ID: 완료 93, 일부 0, 대기 3, 중복 0. 대기는 DEP-01, DEP-02, DOC-03입니다.

## Step 12 — 콘텐츠 업데이트 및 Playwright 회귀 QA (2026-12-17)

### 환경과 결과

- Live Server: `http://127.0.0.1:5500/index.html`; 브라우저: 설치 Chrome 158.0.8127.108 + 프로젝트 외부 임시 Playwright. 테스트 도구는 사이트 의존성에 추가하지 않았습니다.
- 375×812, 768×1024, 1024×768, 1280×720, 1440×900에서 document/body 폭이 viewport와 일치했고 가로 overflow가 없었습니다. 주요 섹션과 프로필 alt를 확인했습니다.
- 실제 공개 GitHub API에서 저장소 5개가 표시됐습니다. 필터 결과 All 5, Python 3, JavaScript 1, HTML 1. 해당 테스트 페이지에서 필터 변경 전후 요청 수는 1→1이었습니다. fixture 캡처와 실 API 캡처는 증빙 색인에서 구분했습니다.
- 모바일 메뉴 초기 닫힘/열림, Escape 및 포커스 복귀, 앵커 클릭 닫힘, 768px breakpoint 초기화 PASS. 59/60px 헤더 및 299/300px Top 경계, 최상단 이동 targeted rerun PASS. 최초 결합 테스트의 위치 0 측정은 smooth-scroll 타이밍 경쟁이었고 위치를 명시한 재검사에서 통과했습니다.
- 테마 전환, localStorage 저장/복원, 시스템 color-scheme emulation, 사용자 설정 우선, 저장 실패 fallback PASS. Observer reveal, typing 완료, reduced-motion 및 미지원 fallback PASS.
- GitHub API 403/재시도/빈 상태/XSS/잘못된 URL 및 폼 필수값/이메일/중복 제출/성공·실패/입력 보존은 interception/mock으로 PASS. Formspree 실제 요청 0회. 실제 제출/수신은 2026-12-17 사용자 검증 기록을 유지합니다.
- 실브라우저 페이지 로드에서 Console error/warning/pageerror, failed request, HTTP error 0건. Live Server의 HTML, CSS, 4개 JS, favicon SVG, profile placeholder SVG는 HTTP 200. 네 JS 파일 `node --check` 통과.
- Windows OS 테마를 실제 바꾸거나 물리 키보드 접근성 검사를 수행하지 않았습니다. 시스템 테마는 Playwright media emulation으로 확인했습니다. GitHub Pages 배포 및 URL 검증은 미진행입니다.

### 증빙 출처와 상태

- `step12-01`~`05`: Chrome viewport 전체 페이지; 프로젝트 카드는 API fixture mock.
- `step12-06`~`07`: GitHub 공개 API 실제 응답과 실제 Python 필터.
- `step12-08`: 다크 테마, API fixture mock. `step12-09`: 모바일 메뉴 열림, API route mock.
- `step12-10`~`13`: Hero/About 콘텐츠 화면 캡처. About 캡처에는 프로젝트 카드 API 내용이 포함되지 않습니다.
- Formspree mock은 실제 이메일 전송 증빙이 아니며 Step 12 중 실제 전송은 0회입니다.

Step 12 회귀 판정: PASS. 체크리스트는 96개 고유 ID, 완료 93, 일부 0, 대기 3 (DEP-01, DEP-02, DOC-03)입니다.

## Step 13-C — 공개 GitHub Pages 배포 회귀 (2026-12-21)

### 배포

- 저장소: `https://github.com/inyoung7-lab/ia-codyssey-allinone-test1-11`; branch `main`; commit `08eadad` (`Prepare portfolio for GitHub Pages deployment`). 일반 push가 성공했고 force push는 사용하지 않았습니다.
- GitHub Pages 설정: Deploy from a branch → `main` / `(root)`. HTTPS가 기본 도메인에서 강제됩니다.
- 공개 주소 `https://inyoung7-lab.github.io/ia-codyssey-allinone-test1-11/`에서 HTTP 200 및 포트폴리오 title/H1을 확인했습니다. 공개 GitHub API의 6개 저장소 카드가 렌더됐고 모든 이미지가 로드됐습니다.
- 1차 요청은 Pages 게시가 완료되기 전 404였고, 이후 재확인에서 200이 반환됐습니다. 이 초기 404는 최종 실패가 아닙니다.

### Playwright 실브라우저 결과

- 환경: 설치된 Chrome과 `%TEMP%\my-portfolio-qa-playwright`의 임시 Playwright. 프로젝트 의존성을 추가하지 않았습니다.
- 전체 체크: 30/30 PASS. 최종 브라우저 세션에서 Console error 0, warning 0, page error 0, failed request 0, 예상하지 않은 4xx/5xx 0.
- 반응형: 375×812, 768×1024, 1024×768, 1280×720, 1440×900에서 Hero/주요 섹션/API 카드가 보이고 `document/body` 가로 overflow가 없습니다.
- 인터랙션: 모바일 메뉴 열기/닫기, Escape 포커스 복귀, 메뉴 앵커 이동, 헤더 59/60px 경계, Top 버튼 299/300px 경계, Top 이동, Intersection Observer reveal 확인.
- Projects: 실제 GitHub API 6개 카드, Python 필터 3개 결과, 언어 필터 조작에서 추가 API 요청 없음. 별도 mock 페이지에서 API 403 재시도/성공과 빈 응답 표시 확인.
- 테마/모션: 다크 테마 설정 및 저장 확인. `prefers-reduced-motion` 모드에서 콘텐츠가 표시됩니다.
- 문의 폼: 필수값/잘못된 이메일 차단, Formspree mock 성공 때 초기화, mock 503 때 입력 보존/재시도 가능 확인. 모든 Formspree 요청은 Playwright route로 차단된 mock이며 실제 서버로 전송한 요청은 0회.
- 59px 경계의 첫 관찰은 부드러운 스크롤 애니메이션이 진행 중일 때 측정돼 위치가 60px였습니다. 시험 페이지에서 스크롤 동작을 고정하고 다시 확인한 결과 59/60 및 299/300 경계가 모두 정확했습니다. 애플리케이션 소스는 변경하지 않았습니다.

### 공개 캡처 및 제출 상태

- 기존 출처 미검증 캡처 29개는 로컬 `screenshots/`에 보존했고 제출에서 제외했습니다.
- 배포 URL의 실제 화면을 다시 캡처해 9개 파일을 `screenshots/step13-*.png`로 생성, 열어 확인했습니다. 전체 viewport 캡처는 reveal 애니메이션 완료 후 생성했습니다. 공개 이미지에는 실제 이메일·폼 데이터가 없고 성공/오류 폼 화면은 mock 상태를 사용하지 않았습니다.
- README의 배포 URL과 데스크톱/모바일/다크 캡처 링크를 갱신하고 증빙 색인을 추가했습니다.
- 체크리스트: ID 96개, 고유 96, 중복 0, 완료 96, 일부 0, 대기 0. DEP-01, DEP-02, DOC-03을 포함한 최종 확인은 완료입니다.
- Step 11-B 판정: PASS (로컬 Live Server/설치 Chrome 158 기준). GitHub Pages/배포 URL 미검증은 본 QA 범위 밖입니다.

## Step 14 원문 요구사항 재검증 (2026-12-21)

- 대상: 공개 Pages `https://inyoung7-lab.github.io/ia-codyssey-allinone-test1-11/`, 설치 Chrome 158.0.8127.108, Playwright. HTTP 200, 실제 GitHub API 저장소 6개. Console error/warning, page error, failed request는 검사 세션에서 0건.
- viewport 375×812, 768×1024, 1024×768, 1280×720, 1440×900 모두 가로 overflow 없음. 모바일 메뉴와 Escape, `scrollY` 60/300의 UI 상태, system dark emulation 및 user override를 확인.
- 타이핑 텍스트의 부분 진행/완료 및 reduced-motion 완료 상태를 확인. API mock은 All 2 → Python 1 필터, 403/429 rate-limit, 500 오류, empty 응답, 네트워크 abort 및 Retry 후 성공 복구를 확인했습니다. Form mock은 필드 오류/수정, HTTP 503 실패 뒤 값 보존을 확인했습니다. 실제 Formspree 제출은 0회.
- 원문 요구사항 추적표에서 기존 96개 ID에 직접 해당하지 않는 세부 원문을 별도로 평가했습니다. About 내부 프로필 이미지 위치(현재 Hero에 배치)는 PARTIAL입니다.
- README에 GitHub 비인증 REST API 시간당 60회 제한 설명을 추가했습니다. GitHub 공식 문서: https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api
- 기존 96개 고유 ID/집계(96 완료, 0 일부, 0 대기)는 변경하지 않았습니다. 문서 변경은 로컬 작업 트리에만 있으며, Step 14 승인을 기다리는 동안 공개 commit/push를 수행하지 않았습니다.

## Step 14-B 배치 변경 및 최신 Pages 전체 회귀 (2026-12-21)

### 변경 전 상태 및 구현

- 수정 전 브랜치 `main`, HEAD `4109dd5`, staged 0개. 이미 있던 Step 14 문서 수정은 보존했습니다. Git 작성자 주소의 도메인은 `users.noreply.github.com`입니다.
- `index.html`: 유일한 `images/profile-placeholder.svg`와 alt를 `.about-intro`로 이동하고 소개 문단을 `.about-copy`로 묶었습니다. Hero에는 placeholder 중복이 없습니다. 기존 Hero의 인사말, typing, CTA와 CSS 장식은 유지했습니다.
- `css/style.css`: mobile-first로 375px에서는 이미지 후 텍스트, 768px 이상에서 이미지·텍스트 좌우 배치, 1024px 이상에서 요약 카드 영역까지 2열 배치를 적용했습니다. 이미지 크기 제한으로 중간 폭에서도 겹치지 않게 했습니다.

### 브라우저/배포 확인

- Pages `https://inyoung7-lab.github.io/ia-codyssey-allinone-test1-11/`: 최신 commit `b481e97` 코드 반영, HTTPS HTTP 200. DOM에서 About 이미지 1개, Hero 이미지 0개, 이미지 `naturalWidth=150`, alt `최인영 프로필 사진 자리표시자`를 확인했습니다.
- Chrome 158.0.8127.108 + Playwright에서 375×812, 768×1024, 1024×768, 1280×720, 1440×900 모두 document width가 viewport와 일치했습니다. image/text position은 모바일 세로, 태블릿/데스크톱 가로였고 겹침이 없었습니다.
- 최신 배포 실제 GitHub API 응답 HTTP 200, 카드 6개. Python 필터 3개, 언어 전환 추가 요청 없음. 캡처는 API All 6/Python 3를 시각 확인했습니다.
- 모바일 메뉴 열기/ Escape 닫힘, 부드러운 anchor 이동(Hero CTA 포함), header 60px, Top 300px와 클릭 후 최상단, Intersection Observer `threshold: 0.2`와 `is-visible` 상태를 확인했습니다.
- 시스템 `prefers-color-scheme` dark → light 변경과 저장값이 없을 때의 반영, 사용자 토글 뒤에는 시스템 변경보다 사용자 선택이 우선하는 동작을 확인했습니다. 저장 테마의 reload 지속, reduced-motion 타이핑 즉시 전체 문자열도 확인했습니다.
- typing은 일반 motion에서 완료 문자열 `Medical IT & AI Enthusiast`까지 표시됐습니다.
- GitHub API는 실제 성공 외에 route mock 403/429 rate-limit 문구, 500, 빈 배열, 네트워크 실패와 Retry 성공 복구를 확인했습니다. Formspree는 유효성 오류/첫 오류 포커스, `POST` 성공 mock의 성공 문구·필드 초기화, 503 실패 mock의 값 보존을 확인했습니다. 실제 Formspree 요청은 0회입니다.
- 공개 배포 브라우저 세션에서 Console error/warning, page error, failed request 및 HTTP 오류 0건. 설치된 Chrome/Playwright, CSS/HTML/JS 자산과 placeholder SVG가 정상 로드됐습니다.
- 정적 확인: 네 JavaScript 파일 `node --check` 통과, 기존 96개 ID가 고유하고 개수 유지, inline event/style·민감 토큰·로컬 절대 경로를 공개 대상 변경분에서 발견하지 않았습니다. `git diff --check` 통과.

### 최종 캡처 및 공개 상태

- 최신 수정 배포에서 Step 14-B PNG 9개를 생성했습니다. 타이핑 완료 및 모든 reveal 섹션을 노출한 뒤 최상단에서 촬영했습니다. 데스크톱/모바일/다크 대표 3개는 육안 검토를 완료했고 폼 데이터/개인 이메일은 비어 있습니다.
- 이전 Step 13 캡처는 `screenshots/archive/step13/`로 이동해 보존했고, 추적 불가한 로컬 29개도 유지했습니다. 최종 README/증빙 색인에는 새 파일을 연결했습니다.
- 소스 커밋 `b481e97`을 승인된 `main`에 push한 뒤 실제 배포된 DOM과 API를 검증했습니다. 이후 README/체크리스트/추적표/보너스/가이드/증빙과 최신 캡처를 최종 공개 commit으로 push하고 Pages README 이미지 링크 및 로컬/원격 commit을 재확인했습니다.
- 제출 폴더에는 공식 5개 제출 항목(저장소 URL, Pages URL, 데스크톱/모바일/다크 캡처)과 체크리스트/보너스/평가/원문 추적 문서를 준비했습니다. ZIP 항목 8개 모두 압축 스트림을 읽어 SHA-256을 원본 제출 폴더와 비교했고 일치했습니다.

## Step 16-B — 기본 정적 검증 (전체 브라우저 회귀는 Step 16-C)

### 변경 구조

- `index.html`에는 `js/app.js`를 가리키는 하나의 `type="module" defer` script가 있습니다. app.js 정적 import 4개 경로는 `main.js`, `theme.js`, `projects.js`, `contact.js`로 해석되며 각 파일이 유지됩니다. 기존 네 파일을 직접 부르는 중복 script는 없습니다.
- ES Module은 기본적으로 문서 파싱 뒤 지연 평가됩니다. HTML의 명시적 `defer` 속성은 남겼지만 module script에서 추가 효과는 없습니다. app.js 의존 모듈은 import 순으로 평가되고 각 파일은 IIFE 안에서 실행됩니다. 실제 브라우저 smoke에서 모듈 실행 오류는 없었고 소스에는 executable `this` 참조가 없습니다.
- 테마는 `renderTheme()`에서 같은 `isDark` 값으로 `documentElement.dataset.theme`과 `.dark-mode` class를 설정합니다. `[data-theme="dark"].dark-mode`는 CSS 변수와 hero 테마 조건으로 사용합니다.
- 내부 anchor는 document click 위임 한 곳에서 이동과 모바일 메뉴 닫기를 처리합니다. 메뉴 버튼에는 직접 click listener를 둡니다. 프로젝트 filter는 render 시 기존 버튼 DOM을 교체한 다음 새 버튼 노드에 listener를 연결합니다.

### Step 16-B 실제 결과

- Node.js v24.14.1에서 `node --check`를 `js/app.js`, `main.js`, `theme.js`, `projects.js`, `contact.js`에 실행했고 모두 오류 없이 종료했습니다.
- 정적 검사 결과: HTML script 1개, app.js 참조 1개, `type="module"` 1개, `defer` 있음, 기존 4개 feature script 직접 참조 0개. app.js의 정적 import 경로 4개 모두 존재합니다.
- 임시 Python 3 정적 서버와 설치 Chrome 158 + Playwright smoke check: app.js 및 네 기능 JS 각 1요청; 모든 관련 로컬 모듈이 로드됐고 Console error/pageerror 0건. GitHub API는 빈 배열 mock으로 처리했고 Formspree 요청은 없습니다.
- 테마 smoke: light 초기에서 `data-theme=light`/class 없음, 토글 후 `dark`/`.dark-mode`/localStorage 값 일치, reload 뒤 복원, 저장값 없는 emulated system dark에서 두 표시가 모두 dark. 메뉴도 열기 후 delegated About 링크를 클릭해 닫힘/ARIA/스크롤을 확인했습니다. 총 smoke 시나리오 8개 PASS.
- `git diff --check` 통과. 체크리스트 ID 96개 고유, 수 변경 없음. `js/projects.js` 및 `js/contact.js`는 HEAD와 변경 없음. 삭제된 파일 없음. 변경된 main.js에서는 nav 링크별 close listener만 제거하고 document click 위임이 해당 동작을 맡습니다.
- 전체 responsive/menu/scroll/API/form/reduced-motion/retry 회귀는 수행하지 않았습니다. 이 범위는 Step 16-C에 남아 있습니다. 네이토 재평가도 아직 없습니다.

## Step 16-C — Chrome 브라우저 회귀 확인 (2026-12-23)

### 자동화 환경과 결과 구분

- 설치된 Chrome 158.0.8127.108을 headless 모드로 실행하고 임시 위치의 Playwright를 사용했습니다. Playwright는 프로젝트 의존성에 추가하지 않았습니다. `file://`에서는 ES module의 origin 제한으로 app.js가 초기화되지 않으며, HTTP 서버에서는 모듈을 정상 로드했습니다. 테스트는 HTTP 기준으로 수행했습니다.
- 첫 자동화 harness 실행은 helper가 browser binding을 찾지 못해 10개 시나리오가 실제 동작에 진입하지 못했습니다. 이 10개는 제품 FAIL로 집계하지 않았습니다. harness를 교체해 모듈·레이아웃·테마·메뉴 검사를 다시 실행했습니다. 첫 임시 파일은 PowerShell 인코딩으로 손상됐으나 프로젝트 파일에는 영향이 없습니다.
- 정상 HTTP smoke에서 app.js 및 main/theme/projects/contact.js 각 한 번 로드, CSS 로드, Console error 0, pageerror 0, requestfailed 0을 확인했습니다. 로컬 5500 포트가 사용 중이 아니어서 테스트 프로세스 안에서 정적 HTTP 서버를 열었습니다.

### 레이아웃 및 인터랙션

- 375×812, 768×1024, 1024×768, 1280×720, 1440×900과 599/600, 767/768, 1023/1024px 경계에서 `documentElement.scrollWidth > innerWidth`가 모두 false였습니다. 375/599px에서는 모바일 nav가 숨겨지고 768px부터 표시됐습니다. 프로젝트 카드 Grid는 확인한 폭에서 1/2/3열로 측정됐습니다.
- Chrome 확인 중 theme 버튼 클릭 후 `data-theme=dark`, `.dark-mode` 존재가 일치했습니다. 모바일 메뉴를 열고 Escape 키를 입력한 뒤 `aria-expanded=false`였습니다. Step 16-B에서 확인한 reload 저장, 시스템 선호도 및 변경 반영, 사용자 설정 우선순위, 59/60·299/300px, observer/reduced-motion 동작은 이번 검증에서 전체 재실행하지 않았습니다.

### API 및 Contact 검증

- 실제 GitHub API는 이 검증에서 한 번 요청했고 HTTP 200, 저장소 6개, Python 3개를 확인했습니다. All/Python/다른 언어 필터와 HTTPS GitHub 링크를 확인했으며 필터 변경 중 추가 API 요청은 없었습니다.
- API의 success/empty/403/429/404/500, 잘못된 JSON/구조, 네트워크 오류, 재시도 성공 및 HTML처럼 보이는 저장소명 안전 렌더링은 Playwright route mock으로 확인했습니다. 이 오류 응답들은 의도된 mock이므로 정상 페이지 Console/Network 실패에 합산하지 않습니다.
- Contact 필수값, 공백, 이메일 형식·수정, POST/Accept, 전송 중 잠금/중복 차단, 성공 초기화, 503 실패 후 값 보존 및 재시도를 mock으로 확인했습니다. 실제 Formspree 요청은 0회입니다. 2026-12-17 사용자가 확인한 실제 제출/수신 기록은 별도 사용자 검증 근거로 유지합니다.

### 체크리스트·제약

- 체크리스트 ID는 96개이며 중복은 0개입니다. 문서상 기존 완료 93/일부 0/대기 3 상태를 유지했습니다. 원문 21개 및 bonus 4개 결과는 이전 단계 기록과 구현 근거를 대조했으며 네이토 재평가는 하지 않았습니다. 네이토 15/15 통과로 표기하지 않습니다.
- 이번 실행에서 새 스크린샷은 만들지 않았습니다. 기존 증빙은 보존합니다. 이 결과는 실제 API 응답 1회와 mock 결과, 로컬 HTTP Chrome 결과를 구분한 기록이며 배포 URL 검증을 대체하지 않습니다.
- 소스코드 변경, 실제 이메일 전송, commit/push/deploy는 없었습니다. JS 구문검사와 `git diff --check`는 통과했습니다.
- 하위 경로 prefix를 사용하는 HTTP 배포 경로 검증은 이번에 완료하지 못했습니다. root local HTTP 경로에서 상대 모듈 로딩은 통과했습니다. file:// 제한과 구분해 기록합니다.

## Step 16-C2 — 남은 회귀 항목 집중 검증 (2026-12-23)

### 하네스 수정과 집중 검증

- 새 Playwright 하네스는 각 시나리오가 자체 BrowserContext/Page를 만들고 `finally`에서 정리합니다. 첫 번째 단일 smoke부터 통과했습니다. 앞서 두 검사에서 발견한 실패는 하네스의 smooth scroll 측정 시점과 disabled submit 버튼을 Playwright 클릭으로 다시 누르려 한 동작이었습니다. 제품 변경 없이 즉시 스크롤 조건과 submit 이벤트 dispatch로 수정 후 재실행했습니다.
- 최종 집중 기능 검사 8개가 통과했습니다: 하위 경로 단일 smoke, 테마·CSS·storage/reload, 시스템 테마 변경 및 사용자 선택 우선, 메뉴/반복 토글/링크 닫힘/768px reset, 스크롤 경계/reduced-motion, Observer/typing/reduced fallback, Contact 경계/mock, 하위 경로 리소스·오류 검사.

### 미완료 동작 결과

- 테마 토글에서 `data-theme`, `.dark-mode`, localStorage가 일치했고 저장 후 reload도 dark를 복원했습니다. CSS background 변수는 light `#f8fafc`에서 dark `#0f172a`로 바뀌었고 Hero gradient도 테마에 따라 바뀌었습니다. 시스템 dark→light 변경 반영과 사용자 선택 이후 시스템 변경 무시를 확인했습니다.
- 햄버거 반복 토글 후 About 링크에서 닫혔고 768px 전환 시 닫힌 상태를 확인했습니다. 59px는 헤더 비활성, 60px는 활성, 299px는 Top 숨김, 300px는 표시였습니다. Top 클릭은 scrollY 0에 도달했습니다. reduced-motion에서 앵커 동작은 auto였습니다.
- 일반 motion에서 Hero가 `Medical IT & AI Enthusiast`까지 완성됐습니다. IntersectionObserver가 실제 생성됐고 threshold 0.2, reveal 대상 14개를 측정했습니다. reduced-motion reload에서는 전체 타이핑 문구가 즉시 표시됐고 reveal 숨김 상태가 비활성화됐습니다.
- Contact mock에서 공백 이름 및 잘못된 이메일이 차단됐고 올바른 이메일 입력 후 오류가 해제됐습니다. 지연 응답 중 버튼 disabled와 중복 submit 1회 차단, 503 실패 후 값 보존, 두 번째 mock 재시도를 확인했습니다. 실제 Formspree 요청은 0회입니다.

### 하위 경로와 시각 증빙

- 로컬 서버의 `/ia-codyssey-allinone-test1-11/` 경로에서 index, CSS, app.js 및 네 기능 모듈, favicon.svg, profile-placeholder.svg가 모두 로드됐습니다. API는 mock으로 격리했습니다. pageerror, console error, requestfailed, HTTP 4xx/5xx는 0건이며 실제 GitHub Pages 검증으로 해석하지 않습니다.
- 실제 브라우저에서 아래 3개 full-page 캡처를 생성하고 열어 확인했습니다. reveal 대상 0개가 숨겨진 상태였고 가로 overflow가 없었습니다. 프로젝트 카드는 mock 상태입니다. 데스크톱 라이트/다크는 1440px, 모바일은 375px입니다.
  - `screenshots/step16c2-desktop-light-local.png`
  - `screenshots/step16c2-mobile-local.png`
  - `screenshots/step16c2-desktop-dark-local.png`

### 요구사항 문서 대조

- 현재 `docs/requirements-checklist.md` 표를 직접 집계하면 96개 고유 ID 모두 `완료`, `진행 중` 0, `대기` 0입니다. 이전 대화에서 전달된 93/0/3과 현재 체크리스트 표가 일치하지 않습니다. 이번에는 기존 표를 그대로 두고 임의로 대기 ID를 만들어내지 않았습니다. 표의 대기 ID는 없으므로 별도 pending 사유도 없습니다.
- 체크리스트 ID와 기록된 원문 21개/보너스 4개 근거를 대조했습니다. Step 16-B FAIL 6개 대응은 평가 응답 문서의 근거를 유지합니다. 네이토 재평가는 수행하지 않았으므로 네이토 15/15 PASS를 의미하지 않습니다.
- 이번 브라우저 실행은 로컬 하위 경로이며 배포 사이트를 갱신하거나 검증하지 않았습니다. 실제 API를 다시 부르지 않았고 모든 프로젝트 캡처는 mock 상태입니다. 소스 파일은 변경하지 않았으며 commit/push/deploy와 실제 이메일 전송도 하지 않았습니다.
- 원문 추적 문서는 21개 ID 목록이 아니라 14개 범주 행으로 원문 기준을 묶고 있습니다. 21/21 PASS는 기존 사용자가 전달한 집계로 보존했으며, 이번에 21개의 개별 항목을 새로 재계산/재검증했다고 주장하지 않습니다. 네이토 원문 평가 문항도 확보되지 않아 임의 문항을 추가하지 않았습니다.

- API 호출 제한 관련 보충: 첫 캡처 자동화의 페이지 3회와 초기 다크 재촬영 1회에는 API route mock이 연결되지 않아 실제 GitHub API 요청이 시도됐을 수 있습니다. 첫 데스크톱 캡처에는 실제 저장소 6개가 나타나 최소 1회 실제 응답은 확인됐지만, 나머지 3회의 상태 로그는 저장하지 않았습니다. 해당 캡처는 모두 폐기/덮어쓰고 최종 3개 캡처는 mock route로 다시 생성했습니다. 이번 누락을 품질 기록에 남깁니다.

## Step 16-D 상태 — push/Pages 갱신 보류 (2026-12-23)

- 커밋 전 JS 5개 `node --check`, app.js import/HTML 연결, 개인정보·비밀키 패턴, 제외 대상 및 `git diff --check`를 확인했습니다. 공개에서 제외하던 기존 스크린샷 29개와 debug.log/임시 harness는 staged 목록에 없습니다. Formspree endpoint는 유지됩니다.
- 사용자 승인 변경은 `f5d17a3 fix: address Neito evaluation feedback and verify regressions`로 로컬 commit했습니다. 당시 로컬 HEAD는 `f5d17a3`; push는 실행되지 않았습니다. `gh auth status`가 등록 계정 token에 HTTP 401을 반환했고 `git fetch origin main`도 인증/TLS 및 FETCH_HEAD sandbox 쓰기 제한으로 완료되지 않았습니다. 따라서 원격 main 최신 HEAD/충돌 여부는 이번 세션에서 검증하지 못했습니다.
- 공개 Pages는 HTTP 200이었으나 구버전 HTML이 main/theme/projects/contact 네 파일을 각각 직접 로드하고 `js/app.js`는 없어 최신 commit이 배포되지 않은 상태였습니다. 배포 기능 검증, Step 16-D 배포 캡처 및 제출 패키지 갱신은 수행/완료로 처리하지 않습니다.
- API request minimization 보충: mock route가 누락된 최초 캡처 세션의 3개 페이지, 초기 다크 재촬영 1개 페이지, 공개 Pages 확인 1개 페이지가 GitHub API를 호출했을 수 있습니다(최대 5회 시도). 첫 데스크톱 화면에서만 저장소 6개 응답을 확인했고 나머지 status log는 보존되지 않았습니다. C2 최종 캡처 3개는 API mock으로 다시 만들었습니다. 실제 Formspree 요청은 없습니다.
- 기존 Desktop 제출 폴더와 ZIP은 이번에는 갱신하지 않았습니다. 배포되지 않은 로컬 mock 이미지를 공개 배포 증빙으로 넣지 않기 위해 보류했습니다. 원격 인증 후 push/Pages 갱신을 마친 다음 실제 Pages 캡처와 패키지를 갱신해야 합니다.
## Step 16-D2 — 실제 GitHub Pages 배포 QA (2026-12-23)

### Git/배포 확인

- `gh auth status`에서 `inyoung7-lab` active 및 필요한 scope를 확인하고 `gh auth setup-git`를 실행했습니다. fetch 직후 원격 main은 e9f7d65였고 로컬의 f5d17a3, 5227ec5 두 커밋만 앞서 있었습니다. 예상하지 않은 원격 변경이 없어 force 없이 push했습니다.
- push 완료: `e9f7d65..5227ec5 main -> main`. 이후 Pages HTML이 새 module 구조를 제공할 때까지 HTML GET만 반복했습니다. 최종 URL은 `https://inyoung7-lab.github.io/ia-codyssey-allinone-test1-11/`입니다.
- 공개 index 응답 HTTP 200. script는 `js/app.js` 한 개, `type=module`, `defer`이며 구버전 직접 로드 네 개는 없습니다. app.js와 main/theme/projects/contact 모듈, CSS, favicon.svg, profile-placeholder.svg가 로드됐습니다. `dark-mode` class/data-theme도 배포 브라우저에서 일치했습니다.

### Chrome 158 / Playwright 결과

- 배포 API 요청은 한 번만 실행했습니다. GitHub API HTTP 200, 저장소 6개, 실제 카드 6개. API status 외에 Console error/warning, pageerror, 실패 요청, HTTP 오류는 모두 0건입니다.
- 375×812, 768×1024, 1024×768, 1280×720, 1440×900에서 overflow가 없고 프로젝트 grid가 1/2/3열로 변경됩니다. 599/600, 767/768, 1023/1024 경계도 overflow 없이 모바일 nav/데스크톱 nav 전환을 확인했습니다.
- 모바일 메뉴 반복 토글, About 링크 이동 후 닫힘, Escape, 768px 메뉴 초기화를 확인했습니다. 헤더 59/60px와 Top 299/300px 경계가 일치합니다. Top smooth scroll은 완료 프레임까지 기다려 scrollY 1px에 도달했습니다. 앵커 behavior는 smooth입니다.
- 실제 응답 화면에서 Hero 타이핑 완료와 IntersectionObserver threshold 0.2를 확인했습니다. 별도 emulated deployment-origin context에서 시스템 dark 초기화/변경, 사용자 선택 우선, class/data-theme, localStorage 저장 및 reload 복원을 확인했습니다.
- Contact는 deployed origin에서 Formspree 응답 success/503을 mock했습니다. 두 요청 모두 mock이고 필드 초기화/실패 값 보존을 확인했습니다. 실제 Formspree 요청은 0회입니다.
- API 응답을 메모리에 보관해 필터 회귀 mock과 세 스크린샷에 재사용했습니다. 필터 mock은 All/Python/HTML/JavaScript 반복 변경에도 초기 API mock 1회만 요청했습니다. 실 API 재호출은 없었습니다. mock과 실 응답은 구분합니다.

### 실제 Pages 증빙

- `screenshots/step16d-desktop-1440-full.png`
- `screenshots/step16d-mobile-375-full.png`
- `screenshots/step16d-dark-1440-full.png`

세 PNG는 GitHub Pages URL에서 Chrome으로 촬영했고 직접 열어 확인했습니다. 6개 실제 API 프로젝트 응답 데이터는 첫 실응답을 저장해 추가 API 호출 없이 캡처 context에 재사용했습니다. 다크 모드에서도 모든 섹션과 카드가 표시되고 가로 넘침이 없으며 프로필은 기존 placeholder 이미지입니다.
- 처음에는 Top 버튼 결과를 smooth scroll 도중 읽는 harness 타이밍 문제로 한 assertion이 실패했습니다. 일반 motion에서는 완료까지 대기하고, reduced-motion context에서도 별도 확인해 동작을 재검증했습니다. 제품 코드 결함은 발견하지 않았습니다.
- 실제 Formspree, 네이토 재평가, Codyssey 제출은 하지 않았습니다. Step 16-C2 로컬 mock 캡처와 이 실제 Pages 캡처는 별개입니다.
- 상위 테스트 로그의 menu/scroll 묶음은 Top의 smooth animation 진행 중인 scrollY=116 프레임에서 읽혀 실패 판정이 났습니다. 같은 배포에서 reduced-motion context로 59/60·299/300과 Top=0을 다시 통과했고, 일반 motion에서는 smooth anchor 및 Top 이동 완료 후 scrollY=1을 확인했습니다. 최종 기능 결과는 PASS이며 해당 초기 assertion은 harness timing 한계입니다.

### 제출 패키지 및 최종 Git 상태

- 기존 구성 그대로 Desktop ia-codyssey-allinone-test1-11-submission 폴더와 같은 이름의 ZIP을 갱신했습니다. 8개 파일(3개 실제 배포 캡처, bonus, evaluation guide, final checklist, original traceability, submission links)을 포함합니다. 마지막 문서 commit SHA를 submission-links에 기재했습니다.
- 폴더 파일과 ZIP entry의 이름/개수를 대조했고 8개 전부 SHA256이 일치했습니다. 기존 29개 제외 캡처 및 debug.log는 제출 ZIP에 없습니다.
- 인증 없이 생성됐던 로컬 기록 두 commit은 remote main으로 push됐고, 마지막 증빙/문서 commit도 push했습니다. 최종 fetch에서 local HEAD와 origin/main이 일치하며 작업 트리는 clean입니다.
