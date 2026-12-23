# 네이토 사전평가 응답 및 보완 기록

## 평가 정보와 범위

- 최초 사전평가: 15개 중 9 PASS, 6 FAIL (#2, #6, #9, #13, #14, #15). 이후 3차 사전평가(2026-12-23 11:17:44) 결과는 **14/15 PASS (93%)**이며, 사용자가 이 결과를 최종 사전평가로 채택했습니다.
- 정확한 네이토 문항 원문은 확보하지 못했습니다. 사용자가 제공한 번호별 평가 요약을 주제로 연결하고, 원문 문장을 만들어내지 않습니다.
- 3차 평가에서 기존 FAIL 6개 중 5개가 해결됐고 기존 PASS 9개는 모두 유지됐습니다. 유일한 FAIL은 #6의 `css/style.css`와 평가 요약에 적힌 `styles.css` 간 파일명 차이입니다. 남은 4차 평가 기회는 사용하지 않았으며 **15/15 PASS가 아닙니다.** 별도 공식 미션 PDF 원문은 확보하지 못했습니다.

## #1–#15 평가 응답

| 번호 | 평가 항목 (확인 범위) | 기존 결과 | 실제 구현 근거 및 파일/함수 | 기술 선택 이유 및 보완 | 검증 방법 / 짧은 설명 |
|---|---|---|---|---|---|
| #1 | 반응형 웹 | PASS (사용자 제공 요약) | `css/style.css` mobile-first 규칙과 600/768/1024px media query | 좁은 화면 기본 레이아웃에서 넓은 화면용 열과 내비게이션을 확장 | Step 16-C2 Chrome에서 5개 폭 및 breakpoint 경계 확인. “기본 모바일 레이아웃을 넓은 화면에서 단계적으로 확장합니다.” |
| #2 | 다크 모드 class toggle | FAIL (사용자 요약) | `js/theme.js` `renderTheme()`; `css/style.css`의 dark 변수와 hero selector | `dark-mode` class를 `<html>`에 추가. 같은 `isDark` 값으로 `data-theme`과 class를 함께 설정하고 CSS selector도 두 상태를 함께 요구해 실제 스타일 조건으로 사용 | Step 16-C2와 실제 Pages Step 16-D에서 light/dark, localStorage, 시스템 테마 및 저장값 우선 확인. “한 렌더 함수가 두 표현을 함께 갱신해 테마 상태가 갈라지지 않습니다.” |
| #3 | 햄버거 메뉴, 부드러운 스크롤, Top 버튼 | PASS (사용자 제공 요약) | `js/main.js`: menu click/keydown, delegated anchor click, `updateScrollUI()` | 메뉴 상태와 ARIA를 함께 갱신하고 스크롤 임계값에 따라 header/Top 표시 | Step 16-C2에서 반복 토글, 링크 닫힘, 59/60px·299/300px 확인. “앵커 이벤트 위임으로 이동과 메뉴 닫기를 한 곳에서 처리합니다.” |
| #4 | GitHub API 상태 표시 | PASS (사용자 제공 요약) | `js/projects.js`: `projectsState`, `renderStatus()`, `loadProjects()` | loading/success/empty/error를 프로젝트 상태에 맞춰 화면에 표시 | Step 16-C 실제 API 및 mock 상태 테스트 기록을 참조. “요청 상태별 안내와 재시도 동작을 제공합니다.” |
| #5 | 문의 폼 유효성 검사 | PASS (사용자 제공 요약) | `js/contact.js`: `getFieldError()`, submit/input listeners | 필수값과 이메일 형식을 검사하고 오류를 입력 필드와 연결 | Step 16-C/C2 mock 기록 및 2026-12-17 실제 수신 사용자 기록을 분리. “유효성 오류는 전송 전에 차단하고 수정 즉시 갱신합니다.” |
| #6 | app.js 진입 파일이 없음 | FAIL (사용자 요약) | 새 `js/app.js` 정적 import: `main.js`, `theme.js`, `projects.js`, `contact.js`; `index.html`에서 app.js만 module script로 연결 | 기능별 파일은 유지하고 실제 진입 모듈을 추가해 파일명 요구에 대응. 네 파일의 직접 script 로드를 제거해 중복 실행을 방지. module은 문서 파싱 뒤 기본 지연 실행되며 명시적 `defer`도 남김 | 구문·상대 import 경로·스크립트 수를 정적으로 검사하고 Step 16-C2 로컬 및 Step 16-D 공개 Pages 경로에서 각 기능 초기화 확인. “app.js는 시작점이고 각 기능은 기존 파일에서 한 번만 실행됩니다.” |
| #7 | 시맨틱 태그 | PASS (사용자 제공 요약) | `index.html`: header/nav/main/section/article/footer | 문서 구조와 콘텐츠 역할을 HTML 요소로 드러냄 | DOM 및 요구사항 추적표 대조. “영역 역할에 맞는 시맨틱 요소를 사용했습니다.” |
| #8 | CSS 변수 | PASS (사용자 제공 요약) | `css/style.css`: `:root`, `[data-theme="dark"].dark-mode` | 공통 색상 값을 한곳에서 관리하고 테마별 변수로 교체 | Step 16-C2에서 실제 background와 Hero 스타일 변화 확인. “색상 토큰을 변수로 관리해 테마 적용을 일관되게 합니다.” |
| #9 | 이벤트 리스너 중복 방지와 유지보수 설명 | FAIL (사용자 요약) | `js/app.js` 모듈 진입; 각 IIFE 모듈; `js/main.js` document click 위임; `js/projects.js` `renderFilters()` | 기존 HTML을 한 번 연결하는 구조가 중복을 막는 이유와 위임/직접 연결의 용도를 README/평가 가이드에 설명. 메뉴 링크별 직접 close listener와 document delegated handler의 중복 close 동작은 제거해 document handler가 smooth scroll과 메뉴 닫기를 함께 처리. 필터는 기존 버튼 노드를 교체한 후 새 노드에 listener 연결 | 정적 listener 위치와 Step 16-C2/16-D의 메뉴·앵커 반복 조작, 필터 mock으로 검증. “고정 요소는 직접 연결하고, 내부 링크는 document 위임으로 처리합니다. 재렌더는 노드를 교체하므로 같은 버튼에 listener가 쌓이지 않습니다.” |
| #10 | 이벤트 → 상태 → UI 갱신 | PASS (사용자 제공 요약) | `js/projects.js`: filter event → `projectsState.selectedLanguage` → `renderProjects()` | 상태 객체 변경을 렌더 함수에 모아 필터 결과와 상태 안내를 일치시킴 | 코드 및 Step 16-C API/filter 결과 대조. “이벤트에서 상태를 바꾸고 render 함수가 화면을 다시 그립니다.” |
| #11 | async/await 및 오류 처리 | PASS (사용자 제공 요약) | `js/projects.js` `loadProjects()`; `js/contact.js` submit handler | 비동기 요청을 순서대로 읽고 try/catch/finally로 실패와 종료 상태를 처리 | API 오류 mock 및 Contact mock 검증 기록. “성공·HTTP 오류·네트워크 오류에 맞춰 상태를 갱신합니다.” |
| #12 | map/filter | PASS (사용자 제공 요약) | `js/projects.js`: 저장소 배열의 map/filter 및 언어 필터 | map은 카드 표현을 만들고 filter는 선택 언어에 맞는 저장소만 남김 | Step 16-C에서 All/Python/기타 필터와 추가 요청 없는 동작 확인. “받아 둔 배열을 브라우저에서 걸러 API 재호출을 피합니다.” |
| #13 | Flexbox와 Grid의 차이 및 선택 이유 | FAIL (사용자 요약) | `css/style.css` `.header-inner`, `.nav-list`, `.projects-grid`, `.skills-grid`; README, `docs/ui-design.md`, `docs/evaluation-guide.md` | Flexbox는 한 축 배치, Grid는 행·열 배치로 설명. header/nav와 카드 그리드의 실제 사용 위치를 기재 | 소스 선택자와 문서를 대조하고 Step 16-C2 및 실제 Pages Step 16-D에서 뷰포트 확인. “헤더는 한 줄 정렬이라 Flexbox, 카드 모음은 행과 열을 관리하므로 Grid를 씁니다.” |
| #14 | projectsState 중앙 관리의 이유와 화면 일관성 | FAIL (사용자 요약) | `js/projects.js` `projectsState`, `renderProjects()`, `renderFilters()`; 평가 가이드 | 프로젝트 모듈 내부 상태만 중앙 객체에서 관리한다고 범위를 명시. 이벤트→상태→renderProjects→DOM 흐름과 카드/상태/필터 동기화를 설명. 전체 앱 상태가 단일 객체라는 주장은 하지 않음 | 상태 속성/갱신 지점/DOM 출력 대조, Step 16-C API/filter 시나리오 검증. “프로젝트 상태를 한곳에 두고 렌더 함수가 그 값으로 UI를 다시 맞춥니다.” |
| #15 | 모바일 퍼스트의 적응성·사용성·성능 고려 | FAIL (사용자 요약) | `css/style.css` 기본 모바일 규칙과 600/768/1024px media query; README와 설계/평가 문서 | breakpoint에서 실제 바뀌는 콘텐츠 배치를 설명. CSS 기반 대응과 사용성·유지보수 장점을 설명하되 mobile-first 자체의 성능 향상은 보장하지 않는다고 명시 | 5개 기존 viewport 및 Step 16-C2 breakpoint 인접 폭 검사. “좁은 화면 기본 배치를 먼저 만들고 공간이 생길 때 열과 내비게이션을 확장합니다.” |

## 평가 요약과 정확한 문항 원문 구분

위 표의 PASS 항목 주제는 사용자가 제공한 요약에 따라 번호와 연결했습니다. 아래는 정확한 원문 문장으로 확인되지 않은 세부 설명입니다.

| 주제 | 현재 구현 근거 | 평가자에게 설명할 핵심 |
|---|---|---|
| 600/768/1024px breakpoint | `style.css:987-1134`; 600px 카드 2열/간격, 768px 가로 nav·넓은 Hero/Contact, 1024px About 좌우 및 Skills auto-fit | 값은 특정 기기명이 아니라 실제 콘텐츠 배치가 바뀌는 폭. 설계 당시 이유 메모는 없어 현재 CSS의 전환 근거로 설명 |
| 60px header / 300px Top | `main.js` `updateScrollUI()` | 60px부터 sticky header shadow, 300px부터 Top 표시 |
| API 상태와 오류 | `projects.js` `renderProjects()`, `getApiErrorMessage()`, `fetchRepositories()` | loading/success/error/empty 안내. 403/429 제한, 404 사용자 없음, 기타 HTTP 코드, 네트워크/형식 오류 분리 |
| Contact 피드백 | `contact.js` submit handler 및 `sendToFormspree()` | 전송 중 잠금; 성공 시 reset; 실패 시 입력 보존. 2026-12-17 실전송/수신은 사용자 확인, 자동화는 mock |
| 시맨틱 요소 | `index.html` header/nav/main/section/article/footer | 사이트 헤더·탐색·주 콘텐츠·주제 영역·독립 카드·하단 정보 구조화 |
| CSS 변수 | `style.css` `:root`, `[data-theme="dark"].dark-mode` | 의미 기반 색상, 간격, 글꼴 및 표면 토큰을 한곳에서 관리하고 테마에서 값 교체 |
| 이벤트→상태→렌더 | `projectsState` 및 `renderProjects()`; 폼/테마 모듈 상태 | 이벤트가 상태를 바꾸고 렌더 함수가 DOM을 동기화 |
| HTTP status 처리 | `projects.js` `response.ok` 확인 및 상태별 메시지 | HTTP 오류와 네트워크 오류를 구별하고 사용자에게 다음 행동을 안내 |
| map/filter | `projects.js` `getLanguages()`, `renderProjects()` | map은 카드 표현, filter는 받아 둔 배열에서 언어 선택; 필터 조작은 API 재요청 없음 |

## Step 16-B 변경/확인 결과

- 구현 변경: 테마 class/data-theme 동기화, app.js module entry, 내부 anchor 리스너 단일 위임, 설명 문서 보완.
- 기본 문법/import/HTML 연결/변경 범위 검사는 Step 16-B 최종 리포트와 함께 기록합니다. 전체 브라우저 회귀와 네이토 재평가는 아직 하지 않았습니다.
- 예상하지 못한 화면 오류가 발견되면 Step 16-C 진입 전 수정 여부를 별도로 판단합니다. 사용자가 승인하기 전에는 commit/push/deploy/실제 폼 제출을 하지 않습니다.

## 최종 사전평가 결정 — Step 16-F (2026-12-23)

- 네이토 3차 사전평가를 **14/15 PASS (93%)**로 채택합니다. 기존 FAIL 6개 중 5개 해결, 기존 PASS 9개 유지. 남은 FAIL은 #6 하나입니다.
- #6의 현재 피드백 요약은 HTML/CSS 진입 분리 자체는 인정하면서 `styles.css`라는 파일명이 아니라 `css/style.css`를 사용한 점을 지적합니다. 이 요약은 평가 문항의 정확한 원문이 아닙니다.
- 파일명은 공식 미션 지시의 `css/style.css 사용`과 기존 CSS-01(`css/style.css`에서 스타일 관리)을 따르기 위해 유지합니다. `styles.css` 복제본을 만들거나 링크를 바꾸지 않습니다. 공식 미션 요구와 네이토 피드백 요약 간 파일명 충돌을 의도적으로 남긴 결정입니다.
- 별도의 공식 PDF 원문은 확보하지 못했습니다. 기존 구현, 디자인, 96개 체크리스트 및 14개 PASS 결과는 유지합니다. 네이토 4차 평가와 Codyssey 제출은 수행하지 않습니다.