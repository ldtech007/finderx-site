import type { LocaleCode } from './locales';

export interface DemoStepCopy {
  badge: string;
  title: string;
  desc: string;
  checks: string[];
}

export interface UiCopy {
  seoTitle: string;
  seoDescription: string;
  navGuides: string;
  navHow: string;
  navPricing: string;
  navGetApp: string;
  heroPill: string;
  heroTitle: string;
  heroLead: string;
  ctaAppStoreSmall: string;
  ctaExploreGuides: string;
  ctaDownloadNow: string;
  heroChips: string[];
  demoAriaLabel: string;
  demoPause: string;
  demoPlay: string;
  demoSteps: DemoStepCopy[];
  howEyebrow: string;
  howTitle: string;
  howSub: string;
  howSteps: { title: string; desc: string }[];
  mode1Tag: string;
  mode1Title: string;
  mode1Desc: string;
  mode2Tag: string;
  mode2Title: string;
  mode2Desc: string;
  honestyTitle: string;
  honestyItems: string[];
  guidesEyebrow: string;
  guidesTitle: string;
  guidesSub: string;
  catAll: string;
  catFiles: string;
  catDev: string;
  catWorkflow: string;
  catShare: string;
  catSetup: string;
  guideCountTemplate: string;
  guideChecklistTitle: string;
  keepReading: string;
  calloutTitle: string;
  calloutDesc: string;
  pricingEyebrow: string;
  pricingTitle: string;
  numbersTitle: string;
  numbersDesc: string;
  numbersItems: { value: string; label: string }[];
  proTitle: string;
  proDesc: string;
  planLifetimeName: string;
  planLifetimeSub: string;
  planLifetimeTag: string;
  planFreeName: string;
  planFreeSub: string;
  planFreeTag: string;
  faqTitle: string;
  faqs: { q: string; a: string }[];
  footerTagline: string;
  footerSupport: string;
  footerPrivacy: string;
  footerTerms: string;
  footerDownload: string;
}

const EN: UiCopy = {
  seoTitle: 'FinderX — Supercharge Your Mac Finder Right-Click Menu',
  seoDescription:
    'Native macOS Finder right-click enhancer: create new files (TXT, Markdown, HTML, JSON, Python, Shell), cut & paste, copy paths, open in Terminal or VS Code, and share files via local Wi-Fi QR code.',
  navGuides: 'Guides',
  navHow: 'How it works',
  navPricing: 'Pricing',
  navGetApp: 'Get the app',
  heroPill: 'Native macOS • Universal (Apple Silicon & Intel)',
  heroTitle: 'FinderX — right-click productivity for Mac Finder',
  heroLead:
    'Create new files in one click, cut & paste like Windows, copy paths in any format, open folders in Terminal or VS Code, and share files to your phone via local Wi-Fi QR code — built natively in Swift with App Sandbox.',
  ctaAppStoreSmall: 'Download on the',
  ctaExploreGuides: 'Browse 12 guides',
  ctaDownloadNow: 'Get FinderX on Mac App Store',
  heroChips: ['macOS 13.0+', '31 Languages', 'App Sandbox', '7-Day Free Trial'],
  demoAriaLabel: 'FinderX 4-step workflow preview',
  demoPause: '❚❚ Pause demo',
  demoPlay: '▶ Play demo',
  demoSteps: [
    {
      badge: 'Step 1 • New File',
      title: 'Create Any File in One Click',
      desc: 'Right-click inside any Finder folder to create Text (.txt), Markdown (.md), RTF, HTML, JSON, Python (.py), Shell (.sh), .gitignore, or your own custom templates.',
      checks: ['TXT & Markdown', 'Python, HTML & JSON', 'Custom Templates'],
    },
    {
      badge: 'Step 2 • Developer Tools',
      title: 'Open in Terminal or Editor',
      desc: 'Launch the current Finder directory directly in Terminal, iTerm, VS Code, Sublime Text, Typora, or Xcode, or run custom shell commands from the context menu.',
      checks: ['Terminal & iTerm', 'VS Code & Xcode', 'Custom Shell Scripts'],
    },
    {
      badge: 'Step 3 • File Workflow',
      title: 'Cut, Move, Copy & Copy Path',
      desc: 'Use Windows-style Cut & Paste, move or copy items to favorite folders or iCloud Drive, create aliases, and copy POSIX, HFS, URL, or escaped paths.',
      checks: ['Cut & Paste', 'Move / Copy / Alias', 'Multi-Format Path'],
    },
    {
      badge: 'Step 4 • QR Web Share',
      title: 'Share to Phone via Local Wi-Fi',
      desc: 'Generate a QR code for any file using an instant local HTTP server on your Wi-Fi. Scan from your phone to download — the server stops automatically when closed.',
      checks: ['Local Wi-Fi Only', 'No Cloud Upload', 'Auto-Stop Server'],
    },
  ],
  howEyebrow: 'How it works',
  howTitle: 'Right-click anywhere in Finder. Get more done.',
  howSub: 'FinderX runs as a lightweight native Finder Sync extension with zero background bloat.',
  howSteps: [
    {
      title: 'Install & Enable Extension',
      desc: 'Download FinderX from the Mac App Store, open it once, and enable FinderX in System Settings → Privacy & Security → Extensions → Finder.',
    },
    {
      title: 'Right-Click in Any Folder',
      desc: 'Right-click in any Finder window, Desktop, or sidebar folder to create files, open terminals/editors, cut & paste, copy paths, or share via QR code.',
    },
    {
      title: 'Customize Your Menu',
      desc: 'Choose which actions appear at the top level, group items into submenus, hide what you do not need, and add custom file templates or shell commands.',
    },
  ],
  mode1Tag: 'Free Essentials',
  mode1Title: 'New File & Open in Terminal — Free Forever',
  mode1Desc:
    'Create new text and code files right in Finder and open folders in Terminal at zero cost, plus enjoy a full 7-day free trial of every Pro feature.',
  mode2Tag: 'FinderX Pro (One-Time)',
  mode2Title: 'Full Right-Click Power, Lifetime Unlock',
  mode2Desc:
    'Unlock Cut & Paste, Quick Move/Copy/Alias, Advanced Path Copy, QR Web Share, and Custom Shell Commands permanently with a single one-time purchase.',
  honestyTitle: 'Built native, sandboxed, and transparent',
  honestyItems: [
    'Runs inside Apple App Sandbox with zero third-party analytics or cloud file uploads.',
    'QR Web Share runs a local Wi-Fi HTTP server only while the QR window is open and stops immediately when closed.',
    'Supports macOS 13.0 Ventura through macOS 15 Sequoia on both Apple Silicon (M1–M4) and Intel Macs.',
    'Available in 31 languages with menu customization so your right-click menu stays clean.',
  ],
  guidesEyebrow: 'Mac Finder Guides',
  guidesTitle: 'Master every FinderX workflow',
  guidesSub: 'Step-by-step guides for file creation, developer shortcuts, file moving, QR sharing, and macOS setup.',
  catAll: 'All guides',
  catFiles: 'New File & Templates',
  catDev: 'Terminal & Dev',
  catWorkflow: 'Cut, Move & Alias',
  catShare: 'QR Share & Paths',
  catSetup: 'Setup & Compare',
  guideCountTemplate: 'Showing {shown} of {total} guides',
  guideChecklistTitle: 'Quick checklist',
  keepReading: 'Keep reading',
  calloutTitle: 'Upgrade your Mac right-click menu today',
  calloutDesc: 'Free on the Mac App Store with a 7-day Pro trial and a single one-time Lifetime unlock.',
  pricingEyebrow: 'At a glance & Pricing',
  pricingTitle: 'Simple, one-time pricing — no subscriptions',
  numbersTitle: 'What is inside FinderX',
  numbersDesc: 'Native Swift + Finder Sync extension built for speed, reliability, and everyday Mac workflows.',
  numbersItems: [
    { value: '8+', label: 'Built-in file templates (TXT, MD, RTF, HTML, JSON, PY, SH, .gitignore)' },
    { value: '6', label: 'Developer apps supported (Terminal, iTerm, VS Code, Sublime, Typora, Xcode)' },
    { value: '31', label: 'Languages supported natively across the app and Finder menu' },
    { value: '7-Day', label: 'Full-featured Pro free trial before deciding on Lifetime unlock' },
  ],
  proTitle: 'Free vs FinderX Pro',
  proDesc: 'Start free with New File and Open in Terminal, or unlock everything permanently with one purchase.',
  planLifetimeName: 'FinderX Pro (Lifetime Access)',
  planLifetimeSub: 'One-time purchase • Cut & Paste, Move/Copy/Alias, Path Copy, QR Share & Custom Commands',
  planLifetimeTag: 'One-Time',
  planFreeName: 'Free Essentials + 7-Day Pro Trial',
  planFreeSub: 'Create New File & Open in Terminal free forever • Full Pro trial for 7 days',
  planFreeTag: 'Free',
  faqTitle: 'Frequently asked questions',
  faqs: [
    {
      q: 'Why does the FinderX right-click menu not appear right after installation?',
      a: 'macOS requires you to enable Finder extensions manually. Open FinderX once, then go to System Settings → Privacy & Security → Extensions → Finder and check FinderX. If needed, relaunch Finder (Option + Right-click Finder in the Dock → Relaunch).',
    },
    {
      q: 'What is included for free vs FinderX Pro?',
      a: 'Create New File and Open in Terminal are free forever, and every new user gets a 7-day free trial of all Pro features. FinderX Pro is a one-time Lifetime purchase that permanently unlocks Cut & Paste, Quick Move/Copy/Alias, Advanced Path Copy, QR Web Share, and Custom Shell Commands.',
    },
    {
      q: 'Which file types and developer apps are supported?',
      a: 'Built-in templates include Text (.txt), Markdown (.md), RTF (.rtf), HTML (.html), JSON (.json), Python (.py), Shell Script (.sh), and .gitignore, plus custom templates. Supported apps include Terminal, iTerm, VS Code, Sublime Text, Typora, and Xcode.',
    },
    {
      q: 'Is QR Code file sharing private and secure?',
      a: 'Yes. QR Web Share creates a local HTTP server on your own Wi-Fi network without uploading anything to the cloud. As soon as you close the QR sharing window, the local server stops immediately.',
    },
    {
      q: 'Does FinderX work on Apple Silicon and macOS Sequoia?',
      a: 'Yes. FinderX is a Universal Binary running natively on both Apple Silicon (M1/M2/M3/M4) and Intel Macs, supporting macOS 13.0 Ventura and newer.',
    },
  ],
  footerTagline: 'Native macOS Finder Right-Click Enhancer',
  footerSupport: 'Support',
  footerPrivacy: 'Privacy Policy',
  footerTerms: 'Terms of Use',
  footerDownload: 'Mac App Store',
};

const ZH_CN: UiCopy = {
  seoTitle: 'FinderX — Mac 访达右键菜单增强工具',
  seoDescription:
    '原生 macOS Finder 右键菜单增强工具：一键新建文件（TXT、Markdown、HTML、JSON、Python、Shell）、Windows 式剪切粘贴、多格式路径复制、终端/VS Code 打开及局域网二维码分享。',
  navGuides: '使用指南',
  navHow: '工作原理',
  navPricing: '价格说明',
  navGetApp: '获取应用',
  heroPill: '原生 macOS • 通用架构 (Apple Silicon & Intel)',
  heroTitle: 'FinderX — 让 Mac 访达右键更好用',
  heroLead:
    '右键一键新建多种文件、像 Windows 一样剪切粘贴、多格式拷贝路径、在终端或 VS Code 中打开当前目录，并支持局域网扫码传文件到手机——原生 Swift 开发，开启 App Sandbox 沙盒保护。',
  ctaAppStoreSmall: '前往下载',
  ctaExploreGuides: '浏览 12 篇指南',
  ctaDownloadNow: '在 Mac App Store 获取 FinderX',
  heroChips: ['macOS 13.0+', '31 种语言', 'App Sandbox 沙盒', '7 天免费试用'],
  demoAriaLabel: 'FinderX 四步功能预览',
  demoPause: '❚❚ 暂停演示',
  demoPlay: '▶ 播放演示',
  demoSteps: [
    {
      badge: '第 1 步 • 新建文件',
      title: '右键一键新建各类文件',
      desc: '在访达任意目录右键即可新建文本 (.txt)、Markdown (.md)、RTF、HTML、JSON、Python (.py)、Shell (.sh)、.gitignore 或自定义模板。',
      checks: ['TXT 与 Markdown', 'Python / HTML / JSON', '支持自定义模板'],
    },
    {
      badge: '第 2 步 • 开发者工具',
      title: '一键在终端或编辑器中打开',
      desc: '直接在 Terminal、iTerm、VS Code、Sublime Text、Typora 或 Xcode 中打开当前目录，也可直接在右键菜单运行自定义 Shell 脚本。',
      checks: ['Terminal & iTerm', 'VS Code & Xcode', '自定义 Shell 命令'],
    },
    {
      badge: '第 3 步 • 文件流转',
      title: '剪切粘贴、移动、替身与路径拷贝',
      desc: '支持 Windows 式文件剪切粘贴，一键移动/复制到常用目录或 iCloud Drive、创建替身，以及复制 POSIX、HFS、URL 或转义路径。',
      checks: ['文件剪切粘贴', '移动 / 复制 / 替身', '多格式路径拷贝'],
    },
    {
      badge: '第 4 步 • 扫码分享',
      title: '局域网生成二维码传文件到手机',
      desc: '在本地 Wi-Fi 启动临时 HTTP 文件服务器并生成二维码，手机扫码即下；关闭分享窗口后服务器立即自动停止，安全不留存。',
      checks: ['仅限本地 Wi-Fi', '无需云端上传', '关窗自动停止服务'],
    },
  ],
  howEyebrow: '工作原理',
  howTitle: '在访达任意位置右键，效率翻倍',
  howSub: 'FinderX 采用轻量级原生 Finder Sync 扩展实现，响应迅速、无后台冗余负担。',
  howSteps: [
    {
      title: '安装并启用访达扩展',
      desc: '从 Mac App Store 下载 FinderX 后运行一次，在「系统设置 → 隐私与安全性 → 扩展 → 访达」中勾选 FinderX。',
    },
    {
      title: '在任意文件夹右键点击',
      desc: '在访达窗口、桌面或侧边栏目录空白处或文件上右键，即可使用新建文件、打开终端、剪切粘贴、拷贝路径和扫码分享。',
    },
    {
      title: '按需自定义右键菜单',
      desc: '可在设置中自由调整菜单顺序、折叠为子菜单或隐藏不需要的项目，并添加专属文件模板与自定义命令。',
    },
  ],
  mode1Tag: '基础功能永久免费',
  mode1Title: '新建文件与打开终端免费使用',
  mode1Desc:
    '右键新建文件与在终端中打开当前目录永久免费开放，同时每位新用户均可享 7 天全功能 Pro 免费试用。',
  mode2Tag: 'FinderX Pro（一次买断）',
  mode2Title: '终身解锁全部右键生产力',
  mode2Desc:
    '一次内购永久解锁文件剪切粘贴、快速移动/复制/创建替身、高级路径复制、局域网扫码分享与自定义 Shell 命令，无订阅费用。',
  honestyTitle: '原生开发、沙盒保护、透明可靠',
  honestyItems: [
    '主程序与扩展均开启 Apple App Sandbox 沙盒保护，不收集、不上传任何本地文件到云端。',
    '二维码分享仅在分享窗口打开期间运行局域网 HTTP 服务，关闭窗口立即自动停止。',
    '原生通用架构，全面支持 Apple Silicon (M1–M4) 与 Intel Mac，兼容 macOS 13.0 Ventura 及以上系统。',
    '内置 31 种语言本地化，支持高度自定义右键菜单，保持界面清爽。',
  ],
  guidesEyebrow: '访达效率指南',
  guidesTitle: '掌握 FinderX 的每一项核心用法',
  guidesSub: '涵盖右键新建文件、开发者终端快捷打开、剪切移动、二维码传输与系统设置排查。',
  catAll: '全部指南',
  catFiles: '新建文件与模板',
  catDev: '终端与开发工具',
  catWorkflow: '剪切、移动与替身',
  catShare: '扫码分享与路径',
  catSetup: '设置与对比',
  guideCountTemplate: '当前显示 {shown} / 共 {total} 篇指南',
  guideChecklistTitle: '快速检查清单',
  keepReading: '继续阅读',
  calloutTitle: '立即升级你的 Mac 访达右键菜单',
  calloutDesc: 'Mac App Store 免费下载，含 7 天 Pro 完整试用，支持一次性买断终身解锁。',
  pricingEyebrow: '核心规格与价格',
  pricingTitle: '简单透明，一次买断无订阅',
  numbersTitle: 'FinderX 核心能力一览',
  numbersDesc: '基于原生 Swift 与 Finder Sync 扩展打造，兼顾速度、稳定性与 macOS 原生体验。',
  numbersItems: [
    { value: '8+', label: '内置文件模板（TXT、MD、RTF、HTML、JSON、PY、SH、.gitignore）' },
    { value: '6 款', label: '支持一键打开的开发工具（Terminal、iTerm、VS Code、Sublime、Typora、Xcode）' },
    { value: '31 种', label: '内置界面与右键菜单多语言支持' },
    { value: '7 天', label: '完整 Pro 功能免费试用，满意后再一次性终身买断' },
  ],
  proTitle: '免费版 vs FinderX Pro',
  proDesc: '基础新建文件与打开终端永久免费；需要完整右键工具箱可一次性买断终身版。',
  planLifetimeName: 'FinderX Pro（终身买断）',
  planLifetimeSub: '一次购买永久有效 • 解锁剪切粘贴、快速移动/复制/替身、高级路径复制、扫码分享与自定义命令',
  planLifetimeTag: '一次买断',
  planFreeName: '免费基础版 + 7 天 Pro 试用',
  planFreeSub: '新建文件与打开终端永久免费 • 新用户享 7 天全部 Pro 功能试用',
  planFreeTag: '免费',
  faqTitle: '常见问题',
  faqs: [
    {
      q: '安装后右键菜单没有显示 FinderX 怎么办？',
      a: 'macOS 需要手动开启访达扩展。请先打开一次 FinderX 主程序，然后前往「系统设置 → 隐私与安全性 → 扩展 → 访达」勾选 FinderX。如仍未出现，可按住 Option 右键点击程序坞中的访达图标选择「重新开启」。',
    },
    {
      q: '免费版和 FinderX Pro 有什么区别？',
      a: '「新建文件」和「在终端中打开」永久免费，新用户还享 7 天 Pro 全功能试用。FinderX Pro 为一次性买断制，解锁 Windows 式剪切粘贴、快速移动/复制/替身、多格式路径复制、局域网扫码分享及自定义 Shell 命令。',
    },
    {
      q: '支持哪些新建文件格式和开发工具？',
      a: '内置支持文本 (.txt)、Markdown (.md)、RTF (.rtf)、HTML (.html)、JSON (.json)、Python (.py)、Shell (.sh) 和 .gitignore，并支持自定义模板；支持一键在 Terminal、iTerm、VS Code、Sublime Text、Typora 和 Xcode 中打开目录。',
    },
    {
      q: '二维码分享文件安全吗？会上传到云端吗？',
      a: '完全不会上传到云端。扫码分享仅在你的本地局域网 Wi-Fi 内启动临时 HTTP 服务，关闭分享窗口后服务会立即自动停止。',
    },
    {
      q: '支持 Apple Silicon (M 系列芯片) 和最新 macOS 吗？',
      a: '支持。FinderX 为通用二进制应用，原生运行于 Apple Silicon 和 Intel Mac，支持 macOS 13.0 Ventura 及以上版本。',
    },
  ],
  footerTagline: '原生 macOS 访达右键菜单增强工具',
  footerSupport: '技术支持',
  footerPrivacy: '隐私政策',
  footerTerms: '使用条款',
  footerDownload: 'Mac App Store',
};

const ZH_TW: UiCopy = {
  ...ZH_CN,
  seoTitle: 'FinderX — Mac Finder 右鍵選單增強工具',
  seoDescription:
    '原生 macOS Finder 右鍵選單增強工具：一鍵新增檔案（TXT、Markdown、HTML、JSON、Python、Shell）、Windows 式剪下貼上、多格式路徑複製、終端機/VS Code 開啟及區域網路 QR 碼分享。',
  navGuides: '使用指南',
  navHow: '運作方式',
  navPricing: '價格方案',
  navGetApp: '取得 App',
  heroPill: '原生 macOS • 通用架構 (Apple Silicon & Intel)',
  heroTitle: 'FinderX — 讓 Mac Finder 右鍵更強大',
  heroLead:
    '右鍵一鍵新增多種檔案、像 Windows 一樣剪下貼上、多格式複製路徑、在終端機或 VS Code 中開啟目前資料夾，並支援區域網路掃碼傳檔到手機——原生 Swift 開發，開啟 App Sandbox 沙盒保護。',
  ctaAppStoreSmall: '前往下載',
  ctaExploreGuides: '瀏覽 12 篇指南',
  ctaDownloadNow: '在 Mac App Store 取得 FinderX',
  heroChips: ['macOS 13.0+', '31 種語言', 'App Sandbox 沙盒', '7 天免費試用'],
  demoPause: '❚❚ 暫停示範',
  demoPlay: '▶ 播放示範',
  catAll: '全部指南',
  catFiles: '新增檔案與範本',
  catDev: '終端機與開發工具',
  catWorkflow: '剪下、移動與替身',
  catShare: '掃碼分享與路徑',
  catSetup: '設定與比較',
  guideCountTemplate: '目前顯示 {shown} / 共 {total} 篇指南',
  guideChecklistTitle: '快速檢查清單',
  keepReading: '繼續閱讀',
  calloutTitle: '立即升級你的 Mac Finder 右鍵選單',
  calloutDesc: 'Mac App Store 免費下載，含 7 天 Pro 完整試用，支援一次性買斷終身解鎖。',
  pricingEyebrow: '核心規格與價格',
  pricingTitle: '簡單透明，一次買斷無訂閱',
  planLifetimeName: 'FinderX Pro（終身買斷）',
  planLifetimeSub: '一次購買永久有效 • 解鎖剪下貼上、快速移動/複製/替身、進階路徑複製、掃碼分享與自訂指令',
  planLifetimeTag: '一次買斷',
  planFreeName: '免費基礎版 + 7 天 Pro 試用',
  planFreeSub: '新增檔案與開啟終端機永久免費 • 新用戶享 7 天全部 Pro 功能試用',
  planFreeTag: '免費',
  faqTitle: '常見問題',
  footerTagline: '原生 macOS Finder 右鍵選單增強工具',
  footerSupport: '技術支援',
  footerPrivacy: '隱私權政策',
  footerTerms: '使用條款',
};

const JA: UiCopy = {
  ...EN,
  seoTitle: 'FinderX — Mac Finder の右クリックメニューを強化',
  seoDescription:
    'macOS ネイティブの Finder 右クリック拡張ツール。新規ファイル作成、切り取り＆貼り付け、パスコピー、Terminal / VS Code で開く、ローカル Wi-Fi QR コード共有に対応。',
  navGuides: 'ガイド',
  navHow: '使い方',
  navPricing: '料金',
  navGetApp: 'アプリを入手',
  heroPill: 'ネイティブ macOS • Apple Silicon & Intel 対応',
  heroTitle: 'FinderX — Mac Finder の右クリックを高速化',
  heroLead:
    'Finder の右クリックから新規ファイル作成、Windows 風の切り取り＆貼り付け、複数形式のパスコピー、Terminal / VS Code 起動、ローカル Wi-Fi 経由の QR コード共有を 1 クリックで実行。',
  ctaAppStoreSmall: 'Mac App Store で',
  ctaExploreGuides: '12 のガイドを見る',
  ctaDownloadNow: 'Mac App Store で入手',
  heroChips: ['macOS 13.0+', '31 言語対応', 'App Sandbox', '7 日間無料トライアル'],
  demoPause: '❚❚ 一時停止',
  demoPlay: '▶ 再生',
  howEyebrow: '使い方',
  howTitle: 'Finder のどこでも右クリックで効率化',
  howSub: '軽量なネイティブ Finder Sync 拡張機能として動作し、バックグラウンド負荷を抑えます。',
  guidesEyebrow: 'Mac Finder ガイド',
  guidesTitle: 'FinderX の全ワークフローをマスター',
  catAll: 'すべて',
  catFiles: '新規ファイル',
  catDev: 'ターミナル・開発',
  catWorkflow: '切り取り・移動',
  catShare: 'QR 共有・パス',
  catSetup: '設定・比較',
  guideCountTemplate: '{total} 件中 {shown} 件を表示',
  guideChecklistTitle: 'チェックリスト',
  keepReading: '関連記事',
  calloutTitle: 'Mac の右クリックメニューを今すぐ強化',
  calloutDesc: 'Mac App Store で無料ダウンロード。7 日間の Pro トライアルと買い切りライフタイム版に対応。',
  pricingEyebrow: '概要と料金',
  pricingTitle: 'シンプルな買い切り価格（サブスクなし）',
  planLifetimeName: 'FinderX Pro（買い切り）',
  planLifetimeSub: '1 回の購入で永久利用 • 切り取り＆貼り付け、移動/コピー/エイリアス、パスコピー、QR 共有、カスタムコマンド',
  planLifetimeTag: '買い切り',
  planFreeName: '無料プラン + 7 日間 Pro トライアル',
  planFreeSub: '新規ファイル作成と Terminal で開くは永久無料 • 7 日間の全機能トライアル付き',
  planFreeTag: '無料',
  faqTitle: 'よくある質問',
  footerTagline: 'ネイティブ macOS Finder 右クリック拡張',
  footerSupport: 'サポート',
  footerPrivacy: 'プライバシーポリシー',
  footerTerms: '利用規約',
};

const KO: UiCopy = {
  ...EN,
  seoTitle: 'FinderX — Mac Finder 우클릭 메뉴 강화 도구',
  seoDescription:
    '네이티브 macOS Finder 우클릭 확장 도구: 새 파일 만들기, 잘라내기 및 붙여넣기, 경로 복사, Terminal / VS Code 열기, 로컬 Wi-Fi QR 코드 공유 지원.',
  navGuides: '가이드',
  navHow: '작동 방식',
  navPricing: '가격',
  navGetApp: '앱 받기',
  heroPill: '네이티브 macOS • Apple Silicon & Intel 지원',
  heroTitle: 'FinderX — Mac Finder 우클릭 생산성 도구',
  heroLead:
    'Finder 우클릭 한 번으로 새 파일 생성, Windows 방식 잘라내기/붙여넣기, 다양한 형식의 경로 복사, Terminal / VS Code 실행, 로컬 Wi-Fi QR 코드 파일 공유까지 모두 해결하세요.',
  ctaAppStoreSmall: '다운로드',
  ctaExploreGuides: '12개 가이드 보기',
  ctaDownloadNow: 'Mac App Store에서 받기',
  heroChips: ['macOS 13.0+', '31개 언어', 'App Sandbox', '7일 무료 체험'],
  demoPause: '❚❚ 일시정지',
  demoPlay: '▶ 재생',
  howEyebrow: '작동 방식',
  howTitle: 'Finder 어디서나 우클릭으로 더 빠르게',
  guidesEyebrow: 'Mac Finder 가이드',
  guidesTitle: 'FinderX 핵심 기능 마스터하기',
  catAll: '전체',
  catFiles: '새 파일',
  catDev: '터미널 & 개발',
  catWorkflow: '잘라내기 & 이동',
  catShare: 'QR 공유 & 경로',
  catSetup: '설정 & 비교',
  guideCountTemplate: '총 {total}개 중 {shown}개 표시',
  guideChecklistTitle: '체크리스트',
  keepReading: '더 읽어보기',
  calloutTitle: '오늘 Mac 우클릭 메뉴를 업그레이드하세요',
  calloutDesc: 'Mac App Store 무료 다운로드 · 7일 Pro 무료 체험 및 일회성 평생 잠금 해제 지원.',
  pricingEyebrow: '요약 및 가격',
  pricingTitle: '구독 없는 깔끔한 일회성 결제',
  planLifetimeName: 'FinderX Pro (평생 이용권)',
  planLifetimeSub: '일회성 결제 • 잘라내기/붙여넣기, 이동/복사/가상본, 경로 복사, QR 공유 및 사용자 정의 명령',
  planLifetimeTag: '일회성',
  planFreeName: '무료 기본 기능 + 7일 Pro 체험',
  planFreeSub: '새 파일 생성 및 Terminal 열기 평생 무료 • 7일 전체 Pro 기능 체험',
  planFreeTag: '무료',
  faqTitle: '자주 묻는 질문',
  footerTagline: '네이티브 macOS Finder 우클릭 확장 도구',
  footerSupport: '지원',
  footerPrivacy: '개인정보 처리방침',
  footerTerms: '이용약관',
};

const ES: UiCopy = {
  ...EN,
  seoTitle: 'FinderX — Potencia el menú contextual de Finder en Mac',
  seoDescription:
    'Extensión nativa para el clic derecho de Finder en macOS: crea archivos nuevos, corta y pega, copia rutas, abre Terminal o VS Code y comparte archivos por código QR en Wi-Fi local.',
  navGuides: 'Guías',
  navHow: 'Cómo funciona',
  navPricing: 'Precios',
  navGetApp: 'Descargar',
  heroTitle: 'FinderX — productividad en el clic derecho de Mac Finder',
  ctaExploreGuides: 'Ver 12 guías',
  ctaDownloadNow: 'Obtener FinderX en Mac App Store',
  catAll: 'Todas',
  catFiles: 'Nuevo archivo',
  catDev: 'Terminal y dev',
  catWorkflow: 'Cortar y mover',
  catShare: 'QR y rutas',
  catSetup: 'Ajustes',
  guideCountTemplate: 'Mostrando {shown} de {total} guías',
  guideChecklistTitle: 'Lista rápida',
  keepReading: 'Seguir leyendo',
  faqTitle: 'Preguntas frecuentes',
  footerSupport: 'Soporte',
  footerPrivacy: 'Privacidad',
  footerTerms: 'Términos',
};

const DE: UiCopy = {
  ...EN,
  seoTitle: 'FinderX — Rechtsklick-Erweiterung für Mac Finder',
  seoDescription:
    'Native macOS Finder-Erweiterung: Neue Dateien erstellen, Ausschneiden & Einfügen, Pfade kopieren, Terminal oder VS Code öffnen und Dateien per lokalem WLAN-QR-Code teilen.',
  navGuides: 'Anleitungen',
  navHow: 'So funktioniert’s',
  navPricing: 'Preise',
  navGetApp: 'App laden',
  heroTitle: 'FinderX — mehr Produktivität im Mac-Finder-Kontextmenü',
  ctaExploreGuides: '12 Anleitungen ansehen',
  ctaDownloadNow: 'FinderX im Mac App Store laden',
  catAll: 'Alle',
  catFiles: 'Neue Datei',
  catDev: 'Terminal & Dev',
  catWorkflow: 'Ausschneiden & Verschieben',
  catShare: 'QR & Pfade',
  catSetup: 'Einrichtung',
  guideCountTemplate: '{shown} von {total} Anleitungen',
  guideChecklistTitle: 'Checkliste',
  keepReading: 'Weiterlesen',
  faqTitle: 'Häufige Fragen',
  footerSupport: 'Support',
  footerPrivacy: 'Datenschutz',
  footerTerms: 'Nutzungsbedingungen',
};

const FR: UiCopy = {
  ...EN,
  seoTitle: 'FinderX — Boostez le menu clic droit du Finder sur Mac',
  seoDescription:
    'Extension native pour le Finder macOS : créez de nouveaux fichiers, coupez/collez, copiez les chemins, ouvrez Terminal ou VS Code et partagez vos fichiers par QR code en Wi-Fi local.',
  navGuides: 'Guides',
  navHow: 'Fonctionnement',
  navPricing: 'Tarifs',
  navGetApp: 'Télécharger',
  heroTitle: 'FinderX — le menu clic droit surpuissant pour Mac Finder',
  ctaExploreGuides: 'Voir les 12 guides',
  ctaDownloadNow: 'Télécharger sur le Mac App Store',
  catAll: 'Tous',
  catFiles: 'Nouveau fichier',
  catDev: 'Terminal & dev',
  catWorkflow: 'Couper & déplacer',
  catShare: 'QR & chemins',
  catSetup: 'Configuration',
  guideCountTemplate: '{shown} sur {total} guides',
  guideChecklistTitle: 'Liste rapide',
  keepReading: 'Continuer la lecture',
  faqTitle: 'Questions fréquentes',
  footerSupport: 'Assistance',
  footerPrivacy: 'Confidentialité',
  footerTerms: 'Conditions',
};

const PT_BR: UiCopy = {
  ...EN,
  seoTitle: 'FinderX — Turbine o menu de clique direito do Finder no Mac',
  seoDescription:
    'Extensão nativa para o Finder no macOS: crie novos arquivos, recorte e cole, copie caminhos, abra no Terminal ou VS Code e compartilhe arquivos via QR Code no Wi-Fi local.',
  navGuides: 'Guias',
  navHow: 'Como funciona',
  navPricing: 'Preços',
  navGetApp: 'Baixar app',
  heroTitle: 'FinderX — produtividade no clique direito do Mac Finder',
  ctaExploreGuides: 'Ver 12 guias',
  ctaDownloadNow: 'Baixar FinderX na Mac App Store',
  catAll: 'Todos',
  catFiles: 'Novo arquivo',
  catDev: 'Terminal e dev',
  catWorkflow: 'Recortar e mover',
  catShare: 'QR e caminhos',
  catSetup: 'Configuração',
  guideCountTemplate: 'Mostrando {shown} de {total} guias',
  guideChecklistTitle: 'Checklist rápido',
  keepReading: 'Continue lendo',
  faqTitle: 'Perguntas frequentes',
  footerSupport: 'Suporte',
  footerPrivacy: 'Privacidade',
  footerTerms: 'Termos de uso',
};

const UI_MAP: Record<LocaleCode, UiCopy> = {
  en: EN,
  ja: JA,
  ko: KO,
  es: ES,
  de: DE,
  fr: FR,
  'pt-br': PT_BR,
  'zh-tw': ZH_TW,
  'zh-cn': ZH_CN,
};

export function getUiCopy(locale: LocaleCode): UiCopy {
  return UI_MAP[locale] ?? EN;
}
