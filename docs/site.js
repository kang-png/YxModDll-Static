'use strict';
(() => {
  const translations = {
    skip: ["Skip to downloads","다운로드로 건너뛰기"],
    navigation: ["Main navigation","주 탐색"],
    language: ["Language","언어"],
    navPlay: ["Play","플레이"],
    navDownload: ["Download","다운로드"],
    navInstall: ["Install","설치 안내"],
    navHistory: ["Versions","이전 버전"],
    navCommunity: ["Community","커뮤니티"],
    eyebrow: ["Human: Fall Flat · Free co-op mod","휴먼 폴 플랫 · 무료 멀티플레이 모드"],
    heroDescription: ["Save a spot, fly or blink across a gap.","위치를 저장하고, 날거나 순간이동하세요."],
    heroRide: ["You can even hitch a ride on a friend.","친구에게 매달려 함께 맵을 돌아볼 수도 있어요."],
    heroDownload: ["Download x64 installer","x64 설치 프로그램 받기"],
    heroOther: ["ZIP and other versions","ZIP 및 다른 버전"],
    motion: ["Parallax","시차 효과"],
    fieldTabs: ["Gameplay images","게임 화면"],
    coopShot: ["Co-op screenshot","멀티플레이 화면"],
    mapShot: ["F10 waypoints","F10 경유지"],
    coopAlt: ["Two players hanging from a stone pillar in Human: Fall Flat","휴먼 폴 플랫에서 돌기둥에 매달린 두 플레이어"],
    mapAlt: ["The current room’s shared points in the F10 map sidebar","F10 지도 오른쪽에 표시된 현재 방의 공유 지점"],
    coopZoom: ["Enlarge the co-op screenshot","멀티플레이 화면 확대"],
    mapZoom: ["Enlarge the F10 map screenshot","F10 지도 화면 확대"],
    fieldTitle: ["Save a spot by the bridge","다리 앞에 지점 남기기"],
    fieldIntro: ["Have the host stand by the bridge and name a shared waypoint in chat. Anyone with teleport permission can return to it after a fall.","방장이 다리 앞에 서서 채팅으로 공유 지점을 남겨 두면, 떨어진 팀원도 순간이동 권한이 있을 때 바로 돌아올 수 있어요."],
    hostPoint: ["Host saves","방장이 저장"],
    returnPoint: ["Player returns","팀원이 복귀"],
    mapTip: ["Open the map and select Waypoints to see the spots saved in this session.","지도를 열고 ‘경유지’를 누르면 이번 방에서 저장한 위치를 확인할 수 있어요."],
    downloadTitle: ["Download YxMod","YxMod 다운로드"],
    downloadIntro: ["Both packages contain the Windows x64 edition. Pick one.","둘 다 Windows x64 버전이에요. 하나만 받으세요."],
    recommended: ["Recommended","추천"],
    exeTitle: ["Guided installer","설치 프로그램"],
    exeDescription: ["Close the game, run the installer and select your game folder.","게임을 종료하고 설치 프로그램을 실행한 뒤 게임 폴더를 선택하세요."],
    exeDownload: ["Download EXE","EXE 다운로드"],
    zipTitle: ["Complete ZIP package","전체 ZIP 패키지"],
    zipDescription: ["Extract every file into the game folder. Replace existing files when prompted.","압축 파일의 모든 내용을 게임 폴더에 풀고, 같은 이름의 파일은 덮어쓰세요."],
    zipDownload: ["Download ZIP","ZIP 다운로드"],
    guideSteps: ["Installation steps","설치 순서"],
    mirrorTitle: ["Alternate download links","다른 다운로드 경로"],
    dogeMirror: ["DogeCloud","DogeCloud"],
    qiniuMirror: ["Qiniu (HTTP)","Qiniu (HTTP)"],
    ossMirror: ["Alibaba Cloud OSS","Alibaba Cloud OSS"],
    compatibility: ["The x64 package targets game build v109749307 (Unity 2017.4.13f1). The installer checks your game version before replacing files.","현재 x64 버전은 게임 빌드 v109749307(Unity 2017.4.13f1)을 지원합니다. 설치 프로그램은 파일을 교체하기 전에 게임 버전을 확인해요."],
    historyTitle: ["Version history","이전 버전"],
    historyIntro: ["Find an older Mod DLL by date.","배포 날짜로 이전 모드 DLL을 찾으세요."],
    historyBrowse: ["Browse versions","버전 목록 보기"],
    legacyTitle: ["Classic 32-bit edition","클래식 32비트 버전"],
    legacyMirror: ["GitHub mirror","GitHub 미러"],
    legacyGuide: ["Install image","설치 예시"],
    legacyDownload: ["Get the 32-bit ZIP","32비트 ZIP 받기"],
    installTitle: ["Installation guide","설치 안내"],
    installTabs: ["Installation method","설치 방법"],
    exeTab: ["EXE installer","EXE 설치"],
    zipTab: ["ZIP package","ZIP 압축 해제"],
    exeStep1: ["Run the installer","설치 프로그램 실행"],
    exeStep1Text: ["Close the game, then run YxMod-x64-Setup.exe.","게임을 종료하고 YxMod-x64-Setup.exe를 실행하세요."],
    exeStep2: ["Find the game folder","게임 폴더 찾기"],
    exeStep2Text: ["Select the folder containing Human.exe. To find it in Steam, right-click the game in your Library, then choose Manage and Browse local files.","Human.exe가 들어 있는 폴더를 선택하세요. 위치를 모르면 Steam 라이브러리에서 게임을 우클릭하고 ‘관리’, ‘로컬 파일 탐색’을 차례로 누르세요."],
    exeStep3: ["Launch from Steam","Steam에서 게임 시작"],
    exeStep3Text: ["Once the installer finishes, start the game from your Library as usual.","설치가 끝나면 평소처럼 라이브러리에서 게임을 시작하세요."],
    zipStep1: ["Open the local files","로컬 파일 열기"],
    zipStep1Text: ["Right-click Human: Fall Flat in your Steam Library, then choose Manage and Browse local files.","Steam 라이브러리에서 휴먼 폴 플랫을 우클릭하고 ‘관리’, ‘로컬 파일 탐색’을 차례로 누르세요."],
    zipStep2: ["Extract everything","전부 압축 해제"],
    zipStep2Text: ["Close the game. Extract all files and folders from the ZIP beside Human.exe. Replace files with the same name.","게임을 종료하세요. ZIP 안의 파일과 폴더를 모두 Human.exe 옆에 풀고 같은 이름의 파일은 덮어쓰세요."],
    zipStep3: ["Start the game in Steam","Steam에서 실행"],
    zipStep3Text: ["Check that the extracted files are next to Human.exe, then launch the game from your Library.","압축을 푼 파일이 Human.exe 옆에 있는지 확인하고 라이브러리에서 게임을 시작하세요."],
    exeGuideAlt: ["Browse local files in the Steam Library menu","Steam 라이브러리의 ‘로컬 파일 탐색’ 메뉴"],
    zipGuideAlt: ["Extracting the complete ZIP into the folder containing Human.exe","Human.exe가 있는 게임 폴더에 ZIP 전체를 푸는 예시"],
    exeFigure: ["Where to find the game folder in Steam","Steam에서 게임 폴더를 여는 위치"],
    zipFigure: ["Extract the full package into the game folder","게임 폴더에 ZIP 전체를 압축 해제"],
    zoomGuide: ["View the full installation image","전체 설치 이미지 보기"],
    faqTitle: ["Installation and updates","설치와 업데이트"],
    updateQ: ["How do updates work?","설치 후에는 어떻게 업데이트하나요?"],
    updateA: ["The x64 edition checks at startup. A mod-only update downloads the DLL. If companion files have changed, it downloads and verifies a new installer. Follow its prompt to restart the game.","x64 버전은 게임 시작 시 업데이트를 확인합니다. 모드만 바뀌면 DLL만 받습니다. 구성 파일도 바뀌면 새 설치 프로그램을 내려받고 검증합니다. 안내에 따라 게임을 다시 시작하세요."],
    pauseQ: ["How do I stay on my current version?","현재 버전을 계속 쓰려면?"],
    pauseA: ["Create an empty file named skip_update.flag beside Human.exe. Delete the flag to resume online checks. Offline restoration of a missing mod and runtime repair still work.","Human.exe 옆에 skip_update.flag라는 빈 파일을 만드세요. 삭제하면 온라인 업데이트 확인이 재개됩니다. 누락된 모드의 오프라인 복원과 실행 환경 복구는 계속 작동해요."],
    moveQ: ["How do I move from an older installation to x64?","이전 버전에서 x64로 바꾸려면?"],
    moveA: ["Close the game. Run the x64 installer from this page once, or extract the entire new ZIP into the game folder. This upgrade needs the companion files as well as the Mod DLL.","게임을 종료하고 이 페이지의 x64 설치 프로그램을 한 번 실행하거나 새 ZIP 전체를 게임 폴더에 푸세요. 이번 전환에는 모드 DLL과 구성 파일이 모두 필요합니다."],
    repairQ: ["What happens after Steam verifies or reinstalls the game?","Steam 파일 검사나 재설치 뒤에는 어떻게 복구하나요?"],
    repairA: ["Startup restores the x64 runtime if its recovery entry is still present. If the entire game folder was removed, install YxMod again.","복구용 파일이 남아 있다면 다음 실행 때 x64 환경을 복구합니다. 게임 폴더 전체를 삭제했다면 YxMod를 다시 설치하세요."],
    communityTitle: ["Player community","플레이어 커뮤니티"],
    communityIntro: ["Find someone to play with, share a screenshot, or ask for help getting set up.","함께할 친구를 찾거나 스크린샷을 나누고, 설치가 막히면 물어보세요."],
    qqLabel: ["QQ group","QQ 그룹"],
    discordLabel: ["Join the server","서버 참여"],
    panorama: ["Panorama viewer","파노라마 뷰어"],
    feedback: ["Report an issue","문제 제보"],
    support: ["Support the project","자율 후원"],
    footerNote: ["A player-made mod by 一心 and 飞鱼鱼. Unaffiliated with the game’s developers.","一心과 飞鱼鱼가 만든 플레이어 모드로, 게임 공식 제품과는 별개입니다."],
    backTop: ["Back to top","맨 위로"],
    viewImage: ["View original image","원본 이미지 보기"],
    close: ["Close","닫기"],
    supportTitle: ["Support YxMod","YxMod 후원"],
    supportText: ["YxMod is free. If you’d like to help with its upkeep, choose an option below.","YxMod는 무료예요. 유지보수를 후원하고 싶다면 아래에서 편한 방법을 고르세요."],
    afdian: ["Afdian","Afdian"],
    qrAlt: ["Support QR code","후원 QR 코드"]
  };
  const bindings = [];
  for (const [attribute, property] of [['data-i18n', 'textContent'], ['data-i18n-aria', 'ariaLabel'], ['data-i18n-alt', 'alt']]) {
    document.querySelectorAll('[' + attribute + ']').forEach(node => {
      const original = property === 'ariaLabel' ? node.getAttribute('aria-label') : node[property];
      bindings.push({node, property, key: node.getAttribute(attribute), original});
    });
  }
  const languages = ['zh', 'en', 'ko'];
  const picker = document.getElementById('language');
  function applyLanguage(lang) {
    const index = languages.indexOf(lang) - 1;
    for (const {node, property, key, original} of bindings) {
      const value = index < 0 ? original : translations[key][index];
      if (property === 'ariaLabel') node.setAttribute('aria-label', value);
      else node[property] = value;
    }
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
    document.title = {zh:'YxMod · 人类一败涂地联机娱乐模组', en:'YxMod · Human: Fall Flat co-op mod', ko:'YxMod · 휴먼 폴 플랫 멀티플레이 모드'}[lang];
    picker.value = lang;
    document.querySelectorAll('[data-preserve-language]').forEach(link => {
      const url = new URL(link.href);
      url.searchParams.set('lang', lang);
      link.href = url.href;
    });
  }
  let stored;
  try { stored = localStorage.getItem('yxmod-language'); } catch (_) { /* Storage is optional. */ }
  const requested = new URLSearchParams(location.search).get('lang');
  const preferred = [requested, stored, (navigator.language || 'zh').slice(0, 2)].find(lang => languages.includes(lang));
  applyLanguage(preferred || 'en');
  picker.addEventListener('change', () => {
    applyLanguage(picker.value);
    try { localStorage.setItem('yxmod-language', picker.value); } catch (_) { /* Storage is optional. */ }
    if (location.protocol !== 'file:') {
      const url = new URL(location.href);
      url.searchParams.set('lang', picker.value);
      history.replaceState(null, '', url);
    }
  });

  function setTab(tabs, selected) {
    for (const tab of tabs) {
      const active = tab === selected;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
    }
  }
  for (const list of document.querySelectorAll('[role="tablist"]')) {
    const tabs = [...list.querySelectorAll('[role="tab"]')];
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => setTab(tabs, tab));
      tab.addEventListener('keydown', event => {
        const keys = {Home: 0, End: tabs.length - 1, ArrowLeft: (index + tabs.length - 1) % tabs.length, ArrowRight: (index + 1) % tabs.length};
        if (!Object.hasOwn(keys, event.key)) return;
        event.preventDefault();
        const selected = tabs[keys[event.key]];
        setTab(tabs, selected);
        selected.focus();
      });
    });
  }
  document.querySelectorAll('[data-guide]').forEach(link => link.addEventListener('click', () => {
    document.getElementById('tab-' + link.dataset.guide).click();
  }));

  const photo = document.getElementById('photo-dialog');
  const full = document.getElementById('photo-full');
  document.querySelectorAll('[data-lightbox]').forEach(link => link.addEventListener('click', event => {
    if (!photo.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    full.src = link.href;
    full.alt = link.getAttribute('aria-label') || link.querySelector('img').alt;
    document.getElementById('photo-original').href = link.href;
    photo.showModal();
  }));
  document.getElementById('open-support').addEventListener('click', () => document.getElementById('support-dialog').showModal());
  document.querySelectorAll('dialog').forEach(dialog => {
    dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      const box = dialog.getBoundingClientRect();
      if (event.target === dialog && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)) dialog.close();
    });
  });
})();
