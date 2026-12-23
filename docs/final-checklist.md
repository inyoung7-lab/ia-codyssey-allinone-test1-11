# Step 14-B 최종 제출 체크리스트

## 원문 및 기존 추적

- 기존 요구사항 ID: 96개, 고유 96개, 중복 0개. 기존 최종 상태 96 PASS를 유지했으며 HTML-08/14와 문서/배포 항목을 이번 변경본에서 재확인했습니다.
- 원문 추적표의 상태: PASS 21, PARTIAL 0, FAIL 0. 각 항목의 기존 검증 근거와 Step 14-B에서 다시 확인한 범위를 [원문 추적표](original-requirements-traceability.md)에 기록했습니다.
- 보너스 BONUS-01~04: 모두 PASS. Formspree 실제 수신 근거는 2026-12-17 사용자가 확인한 이력입니다. Step 14-B에서는 success/failure 모두 route mock을 사용했고 실제 메일 요청은 0회입니다.

## 프로필 변경과 배포 회귀

- [x] placeholder는 Hero에서 About 이미지/소개 쌍으로 한 번만 이동, 기존 SVG와 alt 유지
- [x] Hero 이름/타이핑/CTA, 블루 원형 장식과 기존 콘텐츠 보존
- [x] 375×812, 768×1024, 1024×768, 1280×720, 1440×900에서 About 이미지 로드·배치, 가로 overflow·겹침 없음
- [x] 메뉴 열기/Escape, 부드러운 앵커 스크롤, 60px header, 300px Top 버튼
- [x] Intersection Observer threshold 0.2와 등장 동작
- [x] 다크 모드/localStorage, 시스템 dark/light 변경 및 사용자 선택 우선
- [x] 타이핑 진행/완료, reduced-motion
- [x] 실제 공개 API 성공 6개, Python 필터 3개 및 재요청 없음; mock 403/429/500/empty/network/retry recovery
- [x] 문의 폼 필수값/이메일 검증, success/failure POST mock, 실패 시 입력 보존
- [x] Console error/warning, page error, failed request 0건, HTTP 오류 0건
- [x] 네 JavaScript 파일 `node --check`, `git diff --check`

## 공개 저장소/제출 자료

- 저장소: https://github.com/inyoung7-lab/ia-codyssey-allinone-test1-11
- Pages: https://inyoung7-lab.github.io/ia-codyssey-allinone-test1-11/
- 공식 제출 5개: 위 저장소 URL, Pages URL, 데스크톱/모바일/다크 스크린샷. PNG 세 개는 [screenshots](../screenshots/)와 제출 폴더에 준비했습니다.
- 최신 Step 14-B 캡처 9개는 새로 검증했고, 이전 Step 13 캡처 9개는 `screenshots/archive/step13/`로 옮겨 보존했습니다. 기존 29개 미검증 캡처는 삭제하지 않았고 제출 자료에서 제외했습니다.
- 제출 폴더: `Desktop/ia-codyssey-allinone-test1-11-submission`; ZIP에 8개 제출 파일이 있으며 각 항목의 SHA-256을 실제 폴더 파일과 대조해 일치 확인했습니다.
- GitHub Pages README 및 이미지 상대 링크를 공개 URL에서 확인했습니다. 공개 URL 최신 배포와 로컬/원격 commit 일치는 테스트 리포트에 기록합니다.
- Codyssey 플랫폼에는 제출하지 않았습니다. Step 15 승인 전 대기합니다.

## Step 16-D 실제 배포 최종 확인 (2026-12-23)

- [x] 최신 main 배포에서 app.js type=module/defer 및 네 모듈, CSS/favicon/profile 이미지 로드
- [x] Chrome 158, 5개 주요 폭 및 3개 breakpoint 경계 overflow 없음
- [x] 테마/system/localStorage, 메뉴/앵커/Escape, 스크롤 경계/Top, typing/observer
- [x] 실 GitHub API 1회 HTTP 200, 6 repo. 폼 및 language-filter regression은 mock
- [x] 실제 Pages desktop/mobile/dark full-page 캡처 3개를 생성하고 열어 검토
- [x] 실제 Formspree 0회, 네이토 평가 및 Codyssey 제출 미실행
- 실제 Pages 캡처: step16d-desktop-1440-full.png, step16d-mobile-375-full.png, step16d-dark-1440-full.png. 자세한 결과는 docs/test-report.md Step 16-D2에 기록했습니다.

- [x] Desktop 제출 폴더와 ZIP 각각 8개 파일, ZIP contents와 폴더 hashes 일치 확인

## Step 16-F 최종 사전평가 판정

- 네이토 3차 결과 14/15 PASS (93%)를 최종 사전평가로 채택. 기존 FAIL 6개 중 5개 해결, 기존 PASS 9개 유지, #6의 style.css/styles.css 파일명 차이만 남음.
- 공식 미션 지시와 CSS-01에 따라 css/style.css 유지. 별도 공식 PDF 원문 미확보를 기록하고 4차 평가 및 Codyssey 제출은 하지 않음.
