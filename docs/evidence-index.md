# 증빙 자료 색인

## 공개 저장소 증빙

- GitHub 저장소: https://github.com/inyoung7-lab/ia-codyssey-allinone-test1-11
- 예상 Pages URL: https://inyoung7-lab.github.io/ia-codyssey-allinone-test1-11/
- 저장소는 Step 13-C 수행 중 빈 상태로 확인했습니다. Pages 활성화 및 공개 URL 검증이 끝나기 전 배포 완료로 간주하지 않습니다.

## 스크린샷 처리

기존 `screenshots/` 파일은 로컬에 보존하지만, 이번 공개 제출에서는 출처와 화면 내용을 재검증할 수 없어 모두 제외했습니다. 새로 캡처해 브라우저에서 확인한 파일만 이후 증빙에 추가합니다. 검증 전에는 스크린샷 기반 체크리스트를 PASS 처리하지 않습니다.

## Formspree

이전 사용자 보고에 따른 실제 제출/수신 검증 기록은 `evaluation-guide.md`와 `test-report.md`에 남아 있습니다. 개인 이메일, 문의 내용 및 수신 캡처는 공개 저장소에 포함하지 않습니다. Step 13-C에서는 실제 폼 전송을 하지 않습니다.

## Step 13-C 새 증빙

배포 URL `https://inyoung7-lab.github.io/ia-codyssey-allinone-test1-11/`에서 새로 캡처하고 직접 검토했습니다. 각 화면은 Playwright를 통해 공개 URL에서 실행됐고, 표시된 GitHub 프로젝트 데이터는 실제 공개 API 응답입니다. Contact 폼은 비어 있으며 실제 전송은 하지 않았습니다.

| 파일 | 화면 | 확인 |
|---|---|---|
| `screenshots/step13-mobile-375-full.png` | 375×812 모바일 전체 페이지 | 실제 API 데이터, overflow 없음 |
| `screenshots/step13-tablet-768-full.png` | 768×1024 태블릿 전체 페이지 | 실제 API 데이터, overflow 없음 |
| `screenshots/step13-desktop-1024-full.png` | 1024×768 데스크톱 전체 페이지 | 실제 API 데이터, overflow 없음 |
| `screenshots/step13-desktop-1280-full.png` | 1280×720 데스크톱 전체 페이지 | 실제 API 데이터, overflow 없음 |
| `screenshots/step13-desktop-1440-full.png` | 1440×900 데스크톱 전체 페이지 | 실제 API 데이터, overflow 없음 |
| `screenshots/step13-mobile-menu-open.png` | 모바일 메뉴 열림 | 배포 화면에서 메뉴 표시 확인 |
| `screenshots/step13-github-live.png` | 실제 GitHub 저장소 카드 화면 | 실제 API 응답, 전체 6개 저장소 |
| `screenshots/step13-github-python-live.png` | Python 언어 필터 | 실제 API 데이터, Python 3개, 추가 요청 없음 |
| `screenshots/step13-dark-1440-full.png` | 1440×900 다크 테마 | 배포 화면에서 색상/콘텐츠 확인 |

개인 정보, 폼 입력값 또는 synthetic Formspree 성공 화면은 캡처에 포함하지 않았습니다.
