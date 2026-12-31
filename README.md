# [디자인 조합 보드](https://uiprodesign.vercel.app)

<p align="center">
  <img src="https://img.shields.io/badge/STYLES-88-800080?style=for-the-badge" alt="스타일 88종">
  <img src="https://img.shields.io/badge/COLORS-192-007ec6?style=for-the-badge" alt="컬러 192종">
  <img src="https://img.shields.io/badge/FONT_PAIRINGS-74-d4b106?style=for-the-badge" alt="글꼴 조합 74종">
  <img src="https://img.shields.io/badge/CHARTS-25-5fa80a?style=for-the-badge" alt="차트 25종">
  <img src="https://img.shields.io/badge/INDUSTRY_RULES-192-5fa80a?style=for-the-badge" alt="업종 규칙 192종">
</p>

<p align="center">
  <a href="https://uiprodesign.vercel.app"><img src="https://img.shields.io/badge/demo-uiprodesign.vercel.app-007ec6?logo=vercel" alt="사이트 열기"></a>
  <a href="https://github.com/nextlevelbuilder/ui-ux-pro-max-skill"><img src="https://img.shields.io/badge/data-UI_UX_Pro_Max_2.15.0-007ec6" alt="자료 UI UX Pro Max 2.15.0"></a>
  <a href="https://www.fusejs.io"><img src="https://img.shields.io/badge/search-Fuse.js_7.5.0-44cc11" alt="찾기 Fuse.js 7.5.0"></a>
  <a href="https://github.com/JungKHyun/uidesign/stargazers"><img src="https://img.shields.io/github/stars/JungKHyun/uidesign?style=flat&logo=github" alt="GitHub 별"></a>
  <a href="https://github.com/JungKHyun/uidesign/commits/main"><img src="https://img.shields.io/github/last-commit/JungKHyun/uidesign" alt="마지막 커밋"></a>
</p>

스타일 88종, 컬러 192종, 글꼴 조합 74종, 차트 25종, 업종 규칙 192종을 그림 견본으로 둘러보고, 고른 조합으로 AI에게 줄 디자인 프롬프트를 만드는 한국어 페이지입니다.

**바로 가기**: https://uiprodesign.vercel.app

<p align="center">
  <a href="https://uiprodesign.vercel.app"><img src="docs/screenshot.png" alt="디자인 조합 보드 화면. 왼쪽에 설명 입력칸과 스타일 견본 카드, 오른쪽에 고른 조합과 프롬프트가 보인다" width="100%"></a>
</p>

## 기능

- **직접 고르기**: 다섯 표에서 하나씩 고르면 미리보기, 명암 대비, 프롬프트가 바로 바뀝니다.
- **말로 추천받기**: "학회 바이오 발표를 코믹하게"처럼 설명하면 Claude가 어울리는 조합을 골라 줍니다. 본인의 Claude API 키가 필요합니다.
- **설치 방법**: uipro 스킬을 Claude Code 등에 설치하는 방법을 안내합니다.

## 내 컴퓨터에서 보기

자료 파일을 불러오므로 `index.html`을 더블클릭하면 열리지 않습니다. 이 폴더에서 아래 명령을 실행한 뒤 http://localhost:8000 을 엽니다.

```
python3 -m http.server 8000
```

더블클릭으로 여는 파일 하나가 필요하면 다음 명령으로 `design-board.html`을 만듭니다.

```
python3 tools/bundle.py
```

## API 키

- **키를 코드나 저장소에 넣지 마세요.** 공개 저장소에 올린 키는 누구나 볼 수 있습니다.
- 키는 사용자가 화면에 직접 넣고, 그 브라우저 탭에만 보관되며, 탭을 닫으면 지워집니다.
- 페이지는 자기 자신과 `api.anthropic.com`에만 데이터를 보내도록 제한되어 있습니다.
- 추천을 받을 때마다 입력한 키의 계정에 요금이 붙습니다.

## 파일

| 파일 | 내용 |
|---|---|
| `index.html` | 화면과 동작 |
| `looks.js` | 스타일 견본, 화면 스케치, 차트 그림 |
| `vendor/fuse.js` | 찾기 기능에 쓰는 Fuse.js 7.5.0 |
| `*.json` | 다섯 표의 자료. `raw`는 영문 원본, 나머지는 새로 쓴 한글 설명 |
| `docs/screenshot.png` | 이 문서에 넣은 화면 그림 |
| `tools/bundle.py` | 파일 하나로 묶는 도구 |

## 출처

영문 자료는 [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)(MIT), 아이콘은 [Lucide](https://lucide.dev)(ISC), 찾기 기능은 [Fuse.js](https://www.fusejs.io)(Apache 2.0)를 썼습니다. 자세한 내용은 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)에 있습니다. 한글 설명과 한글 글꼴 짝, 견본 그림은 이 프로젝트에서 새로 만들었습니다.
