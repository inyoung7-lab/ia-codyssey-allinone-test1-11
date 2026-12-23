# Step 14 보너스 항목 검증

| 항목 | 소스 | 검증 | 판정 |
|---|---|---|---|
| BONUS-01 API 데이터 언어 필터 | `js/projects.js:44-68, 128-143` | 실제 배포 API 응답에서 Python 3개를 포함한 카드 6개와 필터를 Step 13-C에서 확인. Step 14 격리 mock 2개에서 All 2 → Python 1로 바뀌었고 필터 클릭 후 API 재요청이 없었습니다. 카운트는 응답 배열에서 동적으로 계산합니다. | PASS |
| BONUS-02 Hero 타이핑 | `js/main.js:111-128` | 배포 페이지에서 시작 직후 빈 문자열, 400ms 시점 `Medi`로 부분 진행, 완료 후 `Medical IT & AI Enthusiast`. `prefers-reduced-motion: reduce` emulation에서는 전체 문자열을 즉시 표시했습니다. | PASS |
| BONUS-03 Formspree 실제 메일 | `index.html:177`, `js/contact.js:3, 71-100` | endpoint/action 일치와 POST/JSON 확인. Step 14-B에서 success mock의 성공 문구/필드 초기화 및 failure 503 mock의 값 보존을 확인했습니다. 실제 메일/Gmail 수신은 2026-12-17 사용자의 수동 기록입니다. 실제 요청 0회. | PASS (기존 실수신 + 배포본 mock) |
| BONUS-04 시스템 테마 감지 | `js/theme.js:4-47`, `css/style.css:1-30` | Chrome emulation의 시스템 dark 선택에서 dark 테마 적용을 확인하고, 저장값이 없는 상태에서 버튼으로 light를 선택한 뒤 시스템 dark보다 사용자 선택이 우선하는 것을 확인했습니다. OS 설정은 바꾸지 않았습니다. | PASS |

실제 Formspree 수신을 새로 입증할 필요가 있다면 사용자가 직접 사이트에서 1회 제출하고 본인 메일함에서 확인해야 합니다. Step 14 중에는 제출하지 않았습니다.

## Step 16-D 실제 Pages 재확인 (2026-12-23)

- BONUS-01 실제 API를 단 한 번 요청해 6개 저장소가 표시됐습니다. All/language 반복 필터와 무추가요청은 테스트용 route mock 1회 데이터로 검증했습니다. 앞서 기록된 실제 Python 3/6 결과는 기존 확인으로 유지하며 새 실 API 반복은 하지 않았습니다.
- BONUS-02 실제 배포 Hero typing 최종 문자열과 threshold 0.2를 확인했습니다.
- BONUS-03 deployed origin의 success/503은 mock, 실제 메일 요청은 0회입니다. 실제 Formspree/Gmail 수신은 2026-12-17 사용자 수동 확인입니다.
- BONUS-04 시스템 테마 emulation과 사용자 저장 우선순위를 실제 Pages origin에서 확인했습니다.
