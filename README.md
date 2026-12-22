# Keep on Boardgaming 🎲 포털

**Keep on Boardgaming**은 보드게임 모임 참여자를 위한 전용 웹 포털입니다. 기존의 복잡했던 구조를 탈피하고, [Docusaurus](https://docusaurus.io/)의 강력한 **Docs as Code** 아키텍처를 도입하여 **오직 마크다운(Markdown) 작성만으로 전체 사이트가 렌더링**되도록 설계되었습니다.

## 🎯 주요 기능 및 특징

1. **순수 텍스트 기반 관리 (No Code Required)**
   - 자바스크립트나 리액트 지식이 없어도, 깃허브 웹사이트에서 `.md` 또는 `.yml` 파일만 작성하면 홈페이지, 사이드바, 가이드, 세션 기록이 모두 자동으로 생성 및 업데이트됩니다.
2. **허브 홈페이지 (Home)**
   - `Blood on the Clocktower`, `Avalon`, `One Night Ultimate Werewolf`, `Feed the Kraken`, `Dalmuti`, `Ready Set Bet`, `Tichu` 등 주요 게임들의 플레이 도우미 앱과 가이드/로그로 직행할 수 있는 반응형 대시보드를 제공합니다.
3. **가이드 및 규칙서 (Guides)**
   - 폴더에 파일을 넣고 `sidebar_position: 숫자`만 적으면 자동으로 좌측 목차(사이드바)가 생성되는 지식 창고입니다. 모바일 기기에서도 상단 GNB(메뉴 바)의 Dropdown을 통해 게임별 가이드를 손쉽게 오갈 수 있습니다.
4. **플레이 기록 (Logs)**
   - `BotC`, `Avalon`, `Diplomacy` 등 게임별로 완전히 독립된 블로그/기록(Log) 시스템을 갖추고 있어 턴별, 세션별 기록을 체계적으로 분류하고 확인할 수 있습니다.

---

## 📁 주요 디렉토리 및 수정 방법

이 레포지토리의 핵심 설정과 콘텐츠는 아래 파일/폴더에서 관리됩니다.

- 🏠 **`config/games.yml`**: 홈페이지 화면에 표시될 **게임 카드** 목록을 설정하는 파일입니다.
- 📑 **`config/navbar.yml`**: 포털 상단 헤더 메뉴 바를 설정하는 파일입니다.
- 📖 **`docs/`**: 가이드 및 규칙서 폴더입니다. `botc`, `avalon`, `tichu` 등 각 폴더 안에 `.md` 파일을 자유롭게 추가하면 됩니다.
- 📜 **`botc-logs/`, `avalon-logs/`, `diplomacy-logs/`**: 각 게임의 플레이 기록을 올리는 전용 폴더입니다.

---

## 📝 코드 스니펫 및 작성 가이드 (Code Snippets)

문서를 추가하거나 수정할 때, 아래의 양식을 복사해서 활용하세요!

### 1. 홈페이지에 게임 카드 추가하기 (`config/games.yml`)
홈 화면에 새로운 보드게임 카드를 띄우려면, 복잡한 HTML 없이 아래 양식을 `games.yml` 맨 아래에 추가하기만 하면 됩니다.
```yaml
- title: "새로운 보드게임"
  players: "3~5인"                       # 가용 인원 수 (옵션)
  aliases: ["한글명", "줄임말", "장르"]   # 첫 화면 검색용 유의어 목록 (옵션)
  url: "https://singwithgame.github.io/new_game"  # 도우미 앱 외부 링크 (옵션)
  guideUrl: "/docs/newgame/intro"               # 내부 가이드 링크 (옵션)
  practiceUrl: "https://..."                    # AI 연습 모드 링크 (옵션)
  companionAppUrl: "https://..."                # 공식 컴패니언 앱 링크 (옵션)
  logUrl: "/newgame-logs"                       # 세션 기록 링크 (옵션)
```

### 2. 가이드 문서 작성하기 (`docs/` 내부)
`docs/` 하위 폴더에 들어가는 마크다운 파일의 최상단에는 파일의 정보(Frontmatter)를 작성해야 합니다.
```markdown
---
sidebar_position: 1
title: 티츄 초보자 가이드
description: 처음 티츄를 접하는 분들을 위한 요약본입니다.
---

# 티츄 초보자 가이드

여기에 마크다운 문법으로 내용을 작성합니다.
```

### 3. 세션 기록(Log) 작성하기 (`botc-logs/`, `avalon-logs/`, `diplomacy-logs/` 내부)
로그 문서는 게임별 Docs 플러그인으로 관리됩니다. 날짜 폴더나 기수 폴더 안에 마크다운 파일을 추가하고 상단에 제목(Frontmatter)을 작성하면 사이드바에 자동 등록됩니다. (`botc-logs/`, `avalon-logs/`는 최신순으로 자동 정렬되며, `diplomacy-logs/`는 시간순으로 정렬됩니다.)
```markdown
---
title: 2026년 9월 시계탑 세션 기록
tags: [botc]
---

# 세션 요약

여기에 마크다운 문법으로 플레이 기록을 작성합니다.
```

### 4. 이미지 80% 크기 고정 및 줌(Zoom) 기능 활용
단순 마크다운 이미지 `![이미지 이름](./이미지경로.jpg)`를 써도 자동으로 줌 기능이 동작하지만, **크기를 80%로 조절하고 가운데 정렬**하고 싶다면 아래 코드를 사용하세요.
```jsx
<img 
  src={require("./이미지경로.jpg").default} 
  alt="이미지 설명" 
  style={{ width: "80%", margin: "0 auto 20px auto", display: "block", borderRadius: "8px" }} 
/>
```

---

## 🚀 배포 (Deploy)

복잡한 터미널 명령어는 필요 없습니다! 
웹사이트나 에디터 환경에서 **파일을 저장하고 `Commit & Push` 하는 즉시**, 뒷단에서 GitHub Actions가 사이트를 새로고침하여 약 1~2분 뒤 자동으로 인터넷에 배포합니다. 

## 🛠 로컬 개발 가이드 (선택 사항)

문서 작성이 아닌 전체적인 테마(CSS) 등을 수정하고 미리보기를 원한다면 아래 명령어로 로컬 서버를 띄울 수 있습니다.

```bash
# 의존성 패키지 설치
npm install

# 로컬 개발 서버 실행 (http://localhost:3000)
npm run start
```

---

## 🍴 나만의 보드게임 모임 포털 만들기 (How to Fork & Use)

이 레포지토리는 누구나 자신의 보드게임 모임을 위한 웹사이트로 쉽게 복사하여 활용할 수 있습니다! 코딩을 몰라도 마크다운만으로 훌륭한 기록 보관소를 만들 수 있습니다.

1. **Fork 하기:** 이 레포지토리 우측 상단의 `Fork` 버튼을 눌러 본인의 GitHub 계정으로 레포지토리를 복사합니다.
2. **기본 정보 수정:** `docusaurus.config.js` 파일에서 `title`, `url`, `organizationName` (본인 깃허브 ID), `projectName` (레포지토리 이름) 등을 본인의 모임 정보에 맞게 수정합니다.
3. **콘텐츠 교체:** 
   - `config/games.yml`과 `config/navbar.yml`을 열어 우리 모임에서 즐기는 게임들로 메뉴를 재구성합니다.
   - `docs/` 및 각종 `-logs/` 폴더 안의 기존 내용들을 지우고 새로운 마크다운 문서를 추가합니다.
4. **자동 배포 켜기:** 본인 레포지토리의 `Settings > Pages` 메뉴에 들어가서, **Source**를 `GitHub Actions`로 변경해 줍니다. 이후 파일을 수정하고 Push 할 때마다 웹사이트가 자동으로 발행됩니다!

---

## 📜 라이선스 (License)

이 레포지토리의 뼈대가 되는 **소스 코드 및 Docusaurus 템플릿 구조**는 **[MIT License](https://opensource.org/licenses/MIT)**를 따릅니다. 누구나 제한 없이 자유롭게 복제, 수정, 배포하여 본인만의 포털을 구축하는 데 활용할 수 있습니다.

단, `docs/` 및 각종 기록 폴더 내부에 저희 모임이 직접 작성하고 가공한 **캐릭터 가이드, 규칙 요약, 세션 플레이 기록 등 텍스트 창작물**은 **[CC BY-NC-SA 4.0 (저작자표시-비영리-동일조건변경허락)](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ko)** 라이선스를 따릅니다. 영리적 목적이 아니라면 출처를 밝히고 자유롭게 공유 및 변형하실 수 있습니다. (※ 연결된 외부 팬메이드 앱들의 라이선스와는 무관하며, 본 포털 내에서 자체 생산된 마크다운 문서에 한합니다.)
