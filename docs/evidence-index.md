# 검증 증빙 색인

## 공개 저장소와 최신 배포

- GitHub 저장소: https://github.com/inyoung7-lab/ia-codyssey-allinone-test1-11
- GitHub Pages: https://inyoung7-lab.github.io/ia-codyssey-allinone-test1-11/
- `main` / root 배포. Step 14-B commit 이후 URL HTTP 200, About 내부 프로필 위치와 실제 공개 API를 확인했습니다. 전체 회귀 결과는 [테스트 리포트](test-report.md)에 있습니다.

## 최신 Step 14-B 배포 캡처

다음 9개는 수정된 공개 Pages 사이트에서 생성했습니다. 타이핑 완료를 기다리고, reveal 요소를 화면에 노출한 다음 최상단으로 돌아와 캡처했습니다. 이미지에는 개인 입력값이 없고 문의 폼은 비어 있습니다.

| 파일 | 화면/내용 | 검증 |
|---|---|---|
| `screenshots/step14b-desktop-1440-full.png` | 데스크톱 1440px 전체 페이지 | About 프로필과 자기소개 나란히, 공개 API 6개 |
| `screenshots/step14b-mobile-375-full.png` | 모바일 375px 전체 페이지 | About 이미지 위/소개 아래, 메뉴/전체 레이아웃 |
| `screenshots/step14b-dark-1440-full.png` | 다크 테마 1440px 전체 페이지 | 저장된 사용자 dark 설정, 전체 색상 |
| `screenshots/step14b-tablet-768-full.png` | 태블릿 768px | 반응형 레이아웃, 가로 넘침 없음 |
| `screenshots/step14b-desktop-1024-full.png` | 데스크톱 1024px | 반응형 레이아웃 |
| `screenshots/step14b-desktop-1280-full.png` | 데스크톱 1280px | 반응형 레이아웃 |
| `screenshots/step14b-mobile-menu-open.png` | 모바일 메뉴 열림 | 햄버거 메뉴 표시 |
| `screenshots/step14b-github-live.png` | GitHub API 실제 결과 | 실제 공개 저장소 6개 |
| `screenshots/step14b-github-python-live.png` | Python 필터 | 실제 Python 저장소 3개, API 추가 호출 없음 |

## 보존된 이전 자료

- 검증된 Step 13 배포 캡처 9개를 `screenshots/archive/step13/`로 이동해 보존했습니다. 이번 제출 대표 이미지로는 사용하지 않습니다.
- 기존 출처를 확인할 수 없는 로컬 캡처 29개는 `screenshots/`에 유지하며 추적/공개/제출에서 제외했습니다.
- 실제 Formspree 수신 증빙은 2026-12-17 사용자 확인 기록입니다. 실제 이메일이나 메시지 본문을 캡처하지 않았고 Step 14-B에서도 재전송하지 않았습니다.

## 연결 문서

- [원문 요구사항 추적표](original-requirements-traceability.md)
- [보너스 검증](bonus-verification.md)
- [최종 체크리스트](final-checklist.md)
- [평가 가이드](evaluation-guide.md)

## Step 16-C2 로컬 HTTP 증빙 (2026-12-23)

다음 이미지는 설치된 Chrome 158 + Playwright로 저장소 하위 경로를 흉내 낸 로컬 HTTP 서버에서 촬영했습니다. GitHub Pages의 실제 배포 캡처가 아니며 프로젝트 카드에는 API mock 데이터가 표시됩니다.

- `screenshots/step16c2-desktop-light-local.png` — 1440px 전체 페이지, 라이트 모드
- `screenshots/step16c2-mobile-local.png` — 375px 전체 페이지, 라이트 모드
- `screenshots/step16c2-desktop-dark-local.png` — 1440px 전체 페이지, 다크 모드

상세 결과는 [테스트 리포트](test-report.md)의 Step 16-C2 항목을 참조합니다.
## Step 16-D2 실제 GitHub Pages 증빙 (2026-12-23)

다음 이미지는 최신 GitHub Pages URL에서 Chrome 158 + Playwright로 생성하고 직접 열어 검토했습니다. 6개 공개 저장소는 한 번 받은 실제 API 응답을 캡처 context에서 재사용했으며 추가 실 API 요청은 없었습니다. 개인 이메일이나 폼 입력값은 캡처에 없습니다.

- `screenshots/step16d-desktop-1440-full.png` — 실제 배포 1440px 전체 페이지, 라이트
- `screenshots/step16d-mobile-375-full.png` — 실제 배포 375px 전체 페이지
- `screenshots/step16d-dark-1440-full.png` — 실제 배포 1440px 전체 페이지, 다크

배포 API 응답/필터 mock 구분과 Console/Network 결과는 [테스트 리포트](test-report.md)의 Step 16-D2를 참조합니다.