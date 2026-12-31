# AGENTS.md

모바일 앱들의 랜딩·개인정보처리방침·이용약관·지원 페이지를 호스팅하는 GitHub Pages 사이트.
Astro v5 + Tailwind CSS v4(vite 플러그인), 정적 빌드, 한국어 기본 + `/en/` 영어.

## 핵심 규칙

- **배포 주소는 `https://smulsmul.com/`** (GitHub Pages 커스텀 도메인, base `/`). 저장소명은 `kaq6822/smulsmul`, 로컬 폴더명은 `smulsmul.github.io` — 혼동 주의.
- **내부 링크·에셋 경로에 base를 하드코딩하지 말 것.** 반드시 `src/lib/i18n.ts`의 `localizePath(path, lang)`(페이지 링크) / `withBase(path)`(에셋)를 사용. 콘텐츠 frontmatter에는 base 없이 `/images/...`로 작성.
- **`/apps/<slug>/privacy/` 등 법적 문서 URL은 스토어 심사에 제출된 영구 URL — 경로 변경 금지.** 방침 개정 시 본문과 frontmatter의 날짜만 갱신.
- 페이지는 ko/en 쌍으로 유지. UI 문자열은 `src/lib/i18n.ts`의 `ui`에 추가.
- 언어 자동 전환은 `BaseLayout.astro`의 인라인 스크립트가 처리(localStorage `smulsmul-lang` 선택 > 브라우저 언어, 비한국어 → `/en/`). 페이지를 ko/en 쌍으로 유지하지 않으면 리다이렉트가 404로 떨어짐.
- `main` push 시 GitHub Actions가 자동 배포함. push 전 `npm run build`로 검증.
- 커밋 메시지는 **Conventional Commits**(`feat:`, `fix:`, `docs:`, `chore:` 등)를 따르고, 성격이 다른 변경은 커밋을 분리.

## 구조

- `src/content/apps/<slug>/{ko,en}.md` — 앱 메타데이터(frontmatter) + 랜딩 본문. `status`는 필수. `coming-soon`은 홈 카드만, `preview`는 출시 준비 표시와 소개·정책·지원 페이지를 생성하고, `released`는 공개 스토어에서 받을 수 있는 앱에만 사용.
- `src/content/legal/<slug>/{privacy,terms,ai,billing,operations}.{ko,en}.md` — 법적 문서. ai·billing·operations는 선택 사항. `status: draft`는 미시행 초안 표시, `published`(기본값)는 시행일 필수. id에 점(`.`)을 유지하기 위해 `content.config.ts`의 glob 로더에 커스텀 `generateId`가 있음 — 제거 금지.
- `src/pages/` 라우트는 얇은 래퍼이고 실제 화면은 `src/layouts/`(AppLanding, LegalPage, SupportPage, HomePage), 경로 생성은 `src/lib/routes.ts`.
- 앱 이미지는 `public/images/<slug>/`, 소개 페이지용 앱 화면은 그 아래 `screens-ko/`, `screens-en/`.

## 앱 소개 페이지 디자인

모든 앱은 `src/layouts/AppLanding.astro` 하나를 함께 쓴다. 앱마다 다른 레이아웃이나 전용 CSS를 만들지 않고, 디자인을 바꿀 때는 공통 템플릿을 고쳐 모든 앱에 적용한다.

- **순서 고정:** 큰 문구·다운로드 → 소개 영상(없으면 앱 화면 3장) → 화면이 있는 주요 기능 3개 → 나머지 기능 → 본문(이용 흐름·이용 전 안내) → 다운로드 → 정책·지원 링크.
- **문구:** `headline`은 앱이 해 주는 일을 짧게 쓴다(없으면 `tagline` 사용). `lead`는 어떤 앱인지 알려 주는 한 문장. 기능 설명은 두 문장 이내.
- **이미지:** 문구나 배경을 합성한 스토어 이미지가 아니라 **앱 화면 원본**을 쓴다. 폭 720px WebP, 높이 1224px 이상(템플릿이 10:17로 자름). 둥근 모서리에 잘리는 Android 상태 표시줄은 잘라 낸다. 기기 테두리는 템플릿이 그린다. 그래픽 이미지(feature graphic)는 쓰지 않는다.
- **기능 화면:** `features` 중 정확히 3개에 `screen`을 넣는다. 화면이 아직 없는 `preview` 앱은 하나도 넣지 않으면 글만 있는 형태로 나온다.
- **첫 화면:** 영상이 있으면 `video`(YouTube ID, 표지 이미지, 길이)를 쓴다. 없으면 `heroScreens` 3장(왼쪽·가운데·오른쪽)을 쓰며, 기능 화면과 겹치지 않는 화면을 우선한다. 생략하면 기능 화면을 다시 쓴다.
- **색:** `themeColor`만 정하면 배경·글자·버튼 색은 `src/lib/color.ts`가 대비 4.5:1 이상으로 정한다. 글자색을 직접 지정하지 않는다. `panelColors`는 앱 브랜드 색이 따로 있을 때만 쓴다.
- **본문:** 이용 흐름과 이용 전 안내만 쓴다. 기능 설명을 되풀이하지 않는다. AI·결제·연령·개인정보 안내는 디자인을 이유로 줄이거나 빼지 않는다.
- **영어 페이지:** 영어 화면이 있으면 `screens-en/`을 쓴다. 한국어 화면을 쓰면 `alt`에 `(Korean)`을 붙이고 `availabilityNote`로 알린다.

`released` 앱에 스토어 링크나 기능 화면 3개가 없으면, `released`가 아닌 앱에 스토어 링크가 있으면, 또는 정의되지 않은 항목이 있으면 빌드가 실패한다(`src/content.config.ts`).

## 판매자 정보

상호·대표자·신고번호·주소·전화는 `src/lib/seller.ts` 한 곳에서만 고친다. 앱이 실행 중에 읽는 `https://smulsmul.com/seller.json`, 말꼬·페르소윗 지원 페이지, 푸터에 함께 반영된다. 지원 문서에는 값을 직접 쓰지 않고 `{{seller.phone}}`처럼 쓴다.

- `/seller.json`의 URL·항목 이름·`schemaVersion`은 배포된 앱이 의존하므로 바꾸지 않는다. 값은 모두 문자열이고, 빈 문자열이면 화면에서 그 줄을 숨긴다.
- **새 사업장 주소가 나오면:** ① `src/lib/seller.ts`의 `seller.address`와 `sellerEn.address`(영어 표기)를 함께 채운다. ② `src/content/support/persowith/{ko,en}.md`에 직접 적힌 주소를 `{{seller.address}}`로 바꾸고 frontmatter의 안내 주석을 지운다. 말꼬 지원 페이지는 ①만으로 주소가 표시된다. ③ Google Play·App Store의 판매자 정보는 스토어에서 따로 고친다.
- 법적 문서 본문과 앱별 `supportEmail`은 이 값을 쓰지 않는다. 상호·대표자·사업자등록번호·이메일이 바뀌면 따로 고친다.

## 새 앱 추가

apps ko/en md + legal 4개 md + 이미지 추가가 전부. 코드 수정 불필요. frontmatter는 영상이 있으면 `closetimo`, 없으면 `devlingo`를 참고.

## 검증

```bash
npm run build   # 빌드 실패·누락 라우트 확인 (앱·필수 문서 또는 선택 문서의 번역 누락 시 실패)
```

빌드 후 dist의 내부 링크와 에셋 경로가 도메인 루트 기준인지 확인.
