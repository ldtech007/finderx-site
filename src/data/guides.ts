import type { LocaleCode } from '../i18n/locales';

export type GuideCategory = 'files' | 'dev' | 'workflow' | 'share' | 'setup';

export interface GuideSpec {
  label: string;
  value: string;
}

export interface GuideStep {
  title: string;
  body: string;
}

export interface GuideFaq {
  q: string;
  a: string;
}

export interface GuideItem {
  slug: string;
  category: GuideCategory;
  badge: string;
  shortTitle: string;
  title: string;
  excerpt: string;
  readTime: string;
  specPill: string;
  specs: GuideSpec[];
  steps: GuideStep[];
  checklist: string[];
  faqs: GuideFaq[];
}

const EN_GUIDES: GuideItem[] = [
  {
    slug: 'create-new-file-finder-mac',
    category: 'files',
    badge: 'New File • Free',
    shortTitle: 'Create New File in Finder',
    title: 'How to Create a New File in Mac Finder Right-Click Menu',
    excerpt:
      'Add New Text File (.txt), Markdown (.md), RTF, HTML, JSON, Python, Shell Script, and .gitignore directly to your macOS Finder context menu.',
    readTime: '3 min read',
    specPill: '8+ Templates',
    specs: [
      { label: 'Tier', value: 'Free Forever' },
      { label: 'Built-in Formats', value: 'TXT, MD, RTF, HTML, JSON, PY, SH, .gitignore' },
      { label: 'Custom Templates', value: 'Supported' },
      { label: 'macOS Support', value: '13.0 Ventura+' },
    ],
    steps: [
      {
        title: 'Right-click inside any Finder folder',
        body: 'Navigate to any folder, Desktop, or sidebar location in Finder and right-click (or Control-click) on an empty area or existing item.',
      },
      {
        title: 'Choose New File from the FinderX menu',
        body: 'Hover over the New File submenu and pick Text File (.txt), Markdown (.md), RTF Document (.rtf), HTML File (.html), JSON File (.json), Python Script (.py), Shell Script (.sh), or Git Ignore (.gitignore).',
      },
      {
        title: 'Add your own custom file templates',
        body: 'Open FinderX Settings to register custom file templates so project-specific boilerplates appear right alongside built-in formats.',
      },
    ],
    checklist: [
      'Enable FinderX in System Settings → Privacy & Security → Extensions → Finder.',
      'Grant folder access if prompted by macOS App Sandbox.',
      'Use FinderX Settings to pin New File at the top level of your right-click menu.',
    ],
    faqs: [
      {
        q: 'Is creating new files in FinderX free?',
        a: 'Yes. New File (including built-in text, Markdown, code, and config templates) is free forever with no subscription required.',
      },
      {
        q: 'Does it work on the Desktop and in iCloud Drive?',
        a: 'Yes. Once the FinderX extension is enabled, New File works across local folders, Desktop, external drives, and iCloud Drive.',
      },
    ],
  },
  {
    slug: 'create-markdown-python-scripts-finder',
    category: 'files',
    badge: 'Templates • Free',
    shortTitle: 'Markdown & Code Templates',
    title: 'Create Markdown, Python, HTML & JSON Files Instantly in Finder',
    excerpt:
      'Skip opening an editor just to create a blank .md, .py, .sh, .html, or .json file — generate ready-to-edit files right where you are browsing.',
    readTime: '3 min read',
    specPill: 'Dev Templates',
    specs: [
      { label: 'Code Formats', value: '.py, .sh, .html, .json, .gitignore' },
      { label: 'Docs Formats', value: '.md, .txt, .rtf' },
      { label: 'Custom Boilerplate', value: 'Supported' },
      { label: 'Tier', value: 'Free' },
    ],
    steps: [
      {
        title: 'Open the target project folder in Finder',
        body: 'Browse to your repository, notes folder, or scripts directory in Finder without switching to Terminal.',
      },
      {
        title: 'Pick your script or document format',
        body: 'Right-click and select Markdown (.md), Python Script (.py), Shell Script (.sh), HTML File (.html), JSON File (.json), or .gitignore.',
      },
      {
        title: 'Open immediately in your editor',
        body: 'Combine New File with FinderX’s Open With menu to jump straight into VS Code, Typora, Sublime Text, or Xcode.',
      },
    ],
    checklist: [
      'Keep your most-used formats enabled in FinderX Settings.',
      'Add custom templates for recurring config or README headers.',
      'Works natively on both Apple Silicon and Intel Macs.',
    ],
    faqs: [
      {
        q: 'Can I create hidden dotfiles like .gitignore?',
        a: 'Yes. Git Ignore (.gitignore) is included as a built-in template in the New File submenu.',
      },
    ],
  },
  {
    slug: 'open-terminal-iterm-from-finder',
    category: 'dev',
    badge: 'Developer • Free / Pro',
    shortTitle: 'Open Terminal & iTerm',
    title: 'Open Current Finder Folder in Terminal or iTerm in One Click',
    excerpt:
      'Jump straight from any Finder folder to macOS Terminal or iTerm2 at the exact working directory — no dragging folders or typing cd commands.',
    readTime: '3 min read',
    specPill: 'Terminal & iTerm',
    specs: [
      { label: 'Apple Terminal', value: 'Free Forever' },
      { label: 'iTerm2', value: 'Auto-detected when installed' },
      { label: 'Working Directory', value: 'Current Finder folder' },
      { label: 'Architecture', value: 'Universal Binary' },
    ],
    steps: [
      {
        title: 'Right-click inside the folder you want to inspect',
        body: 'Open any folder in Finder and right-click on empty space or a subfolder.',
      },
      {
        title: 'Select Open in Terminal or iTerm',
        body: 'FinderX automatically detects installed terminals such as Apple Terminal and iTerm2 and opens a session rooted at that path.',
      },
    ],
    checklist: [
      'Open in Terminal is free forever in FinderX.',
      'iTerm appears automatically in Open With when iTerm2 is installed.',
      'Works even with folder names containing spaces or Unicode characters.',
    ],
    faqs: [
      {
        q: 'Why does iTerm not appear in my menu?',
        a: 'FinderX checks installed applications by bundle identifier (`com.googlecode.iterm2`). Make sure iTerm is installed in /Applications.',
      },
    ],
  },
  {
    slug: 'open-vscode-xcode-from-finder',
    category: 'dev',
    badge: 'Developer • Editors',
    shortTitle: 'Open in VS Code & Xcode',
    title: 'Open Finder Folders in VS Code, Xcode, Sublime Text & Typora',
    excerpt:
      'FinderX auto-detects installed developer and writing apps so you can launch any folder in VS Code, Xcode, Sublime Text, or Typora from the right-click menu.',
    readTime: '3 min read',
    specPill: '6 Dev Apps',
    specs: [
      { label: 'Supported Apps', value: 'Terminal, iTerm, VS Code, Sublime Text, Typora, Xcode' },
      { label: 'Detection', value: 'Automatic via bundle ID' },
      { label: 'Menu Placement', value: 'Root or Open With submenu' },
      { label: 'macOS', value: '13.0 Ventura+' },
    ],
    steps: [
      {
        title: 'Right-click a project or document folder',
        body: 'Select or right-click inside any folder containing source code, Markdown notes, or an Xcode project.',
      },
      {
        title: 'Choose your preferred editor from Open With',
        body: 'Click VS Code, Xcode, Sublime Text, or Typora to open the folder directly without launching the app first.',
      },
    ],
    checklist: [
      'Only installed apps are shown so your menu stays uncluttered.',
      'Use Menu Customization to promote Open With or keep it grouped.',
    ],
    faqs: [
      {
        q: 'Which editors are built into FinderX Open With?',
        a: 'FinderX supports Terminal, iTerm, VS Code, Sublime Text, Typora, and Xcode, showing whichever ones are installed on your Mac.',
      },
    ],
  },
  {
    slug: 'custom-shell-commands-finder-menu',
    category: 'dev',
    badge: 'Pro • Automation',
    shortTitle: 'Custom Shell Commands',
    title: 'Run Custom Shell Scripts Directly from Mac Finder Context Menu',
    excerpt:
      'Turn repetitive terminal one-liners into one-click Finder context menu actions using FinderX Custom Commands.',
    readTime: '4 min read',
    specPill: 'Shell Scripts',
    specs: [
      { label: 'Tier', value: 'FinderX Pro (7-Day Trial)' },
      { label: 'Execution', value: 'Direct from Finder right-click' },
      { label: 'Use Cases', value: 'Git status, zip, cleanup, build scripts' },
      { label: 'Sandbox', value: 'macOS App Sandbox' },
    ],
    steps: [
      {
        title: 'Open FinderX Settings → Custom Commands',
        body: 'Create a new command entry, give it a clear menu label, and enter your shell script.',
      },
      {
        title: 'Trigger it from any Finder folder',
        body: 'Right-click in Finder and select your custom command to run it against the selected file or current directory.',
      },
    ],
    checklist: [
      'Test your shell command in Terminal first to verify expected behavior.',
      'Included in the 7-day free Pro trial and Lifetime Access.',
    ],
    faqs: [
      {
        q: 'Do I need a subscription for Custom Commands?',
        a: 'No. FinderX Pro is a one-time Lifetime purchase, and you can test Custom Commands free during the 7-day trial.',
      },
    ],
  },
  {
    slug: 'cut-and-paste-files-mac-finder',
    category: 'workflow',
    badge: 'Pro • File Workflow',
    shortTitle: 'Cut & Paste Files on Mac',
    title: 'Windows-Style Cut & Paste Files in Mac Finder',
    excerpt:
      'Finally get familiar Cut and Paste right-click actions in macOS Finder without memorizing Option+Command+V.',
    readTime: '3 min read',
    specPill: 'Cut & Paste',
    specs: [
      { label: 'Tier', value: 'FinderX Pro (7-Day Trial)' },
      { label: 'Actions', value: 'Cut & Paste in right-click menu' },
      { label: 'Scope', value: 'Files and folders' },
      { label: 'macOS', value: '13.0 Ventura+' },
    ],
    steps: [
      {
        title: 'Right-click the file or folder you want to move',
        body: 'Select Cut from the FinderX context menu instead of copying first.',
      },
      {
        title: 'Navigate to the destination folder and Paste',
        body: 'Right-click inside the destination folder and click Paste to move the items cleanly.',
      },
    ],
    checklist: [
      'Great for Windows switchers who miss right-click Cut & Paste.',
      'Works across local folders, Desktop, and external drives.',
    ],
    faqs: [
      {
        q: 'How is FinderX Cut & Paste different from macOS Copy + Move?',
        a: 'macOS Finder hides "Move Item Here" behind holding Option during paste. FinderX puts explicit Cut and Paste items directly in your right-click menu.',
      },
    ],
  },
  {
    slug: 'move-copy-create-alias-icloud-finder',
    category: 'workflow',
    badge: 'Pro • Quick Actions',
    shortTitle: 'Move, Copy & iCloud Alias',
    title: 'One-Click Move to, Copy to, and Create Alias to Favorite Folders',
    excerpt:
      'Send files to your favorite folders or iCloud Drive in one click, or create aliases without dragging across multiple Finder windows.',
    readTime: '3 min read',
    specPill: 'Move / Copy / Alias',
    specs: [
      { label: 'Tier', value: 'FinderX Pro (7-Day Trial)' },
      { label: 'Actions', value: 'Move to…, Copy to…, Create Alias to…' },
      { label: 'iCloud Drive', value: 'Built-in quick target' },
      { label: 'Favorites', value: 'Custom destination folders' },
    ],
    steps: [
      {
        title: 'Configure favorite destination folders in Settings',
        body: 'Add folders you organize into frequently (Downloads, Projects, Archive) alongside iCloud Drive.',
      },
      {
        title: 'Right-click any file and choose Move to, Copy to, or Create Alias to',
        body: 'Pick your target folder from the submenu and FinderX handles the transfer immediately.',
      },
    ],
    checklist: [
      'Ideal for sorting Downloads and Desktop clutter.',
      'iCloud Drive is automatically detected when signed in.',
    ],
    faqs: [
      {
        q: 'Can I customize which folders appear under Move to and Copy to?',
        a: 'Yes. You can manage your favorite destination folders in FinderX Settings.',
      },
    ],
  },
  {
    slug: 'copy-file-path-posix-url-mac',
    category: 'share',
    badge: 'Pro • Path Tools',
    shortTitle: 'Copy Path (POSIX / URL / HFS)',
    title: 'Copy File Paths in POSIX, URL, HFS & Escaped Formats on Mac',
    excerpt:
      'Copy exact file or folder paths in Unix/POSIX, File URL, HFS, escaped shell format, or plain filename directly from Finder.',
    readTime: '3 min read',
    specPill: 'Multi-Format Path',
    specs: [
      { label: 'Tier', value: 'FinderX Pro (7-Day Trial)' },
      { label: 'Formats', value: 'POSIX/Unix, HFS, URL, Escaped, Filename' },
      { label: 'Multi-select', value: 'Supported' },
      { label: 'Clipboard', value: 'Instant copy + HUD feedback' },
    ],
    steps: [
      {
        title: 'Right-click one or more files or folders',
        body: 'Select the items whose paths you need in Terminal, scripts, emails, or documentation.',
      },
      {
        title: 'Choose your path format from Copy Path',
        body: 'Pick standard POSIX path, shell-escaped path, file:// URL, HFS path, or filename only.',
      },
    ],
    checklist: [
      'Use Escaped Path when pasting into Terminal commands with spaces.',
      'Use File URL when linking local files in docs or browsers.',
    ],
    faqs: [
      {
        q: 'Does Copy Path show confirmation when copied?',
        a: 'Yes, FinderX displays a clean HUD notification confirming the copied path.',
      },
    ],
  },
  {
    slug: 'share-files-mac-to-phone-qr-code',
    category: 'share',
    badge: 'Pro • Local Wi-Fi',
    shortTitle: 'QR Code Share to Phone',
    title: 'Share Files from Mac to iPhone or Android via Local Wi-Fi QR Code',
    excerpt:
      'Start an instant local HTTP file server on your Mac Wi-Fi and scan the QR code from any phone to download — zero cloud upload and auto-stops when closed.',
    readTime: '3 min read',
    specPill: 'Local Wi-Fi QR',
    specs: [
      { label: 'Tier', value: 'FinderX Pro (7-Day Trial)' },
      { label: 'Transport', value: 'Local Wi-Fi HTTP Server' },
      { label: 'Cloud Upload', value: 'None (100% Local)' },
      { label: 'Security', value: 'Auto-stops when QR window closes' },
    ],
    steps: [
      {
        title: 'Ensure Mac and phone are on the same Wi-Fi',
        body: 'Connect your iPhone, iPad, or Android device to the same local Wi-Fi network as your Mac.',
      },
      {
        title: 'Right-click the file and select Share as QR Code',
        body: 'FinderX starts a local HTTP server and opens a clean QR code window.',
      },
      {
        title: 'Scan with your phone camera and close when done',
        body: 'Tap the link on your phone to download immediately. Closing the QR window stops the server at once so the file is never left exposed.',
      },
    ],
    checklist: [
      'No AirDrop or messaging app needed — works with Android too.',
      'Web landing page follows your selected FinderX language.',
      'Server shuts down automatically the moment you close the window.',
    ],
    faqs: [
      {
        q: 'Does QR Web Share work with Android phones?',
        a: 'Yes. Any phone with a camera and web browser on the same Wi-Fi network can scan the QR code and download the file.',
      },
      {
        q: 'Is the file still accessible after I close the QR window?',
        a: 'No. FinderX immediately stops the local sharing server as soon as the QR window is closed.',
      },
    ],
  },
  {
    slug: 'enable-finderx-extension-macos-settings',
    category: 'setup',
    badge: 'Setup • macOS',
    shortTitle: 'Enable Finder Extension',
    title: 'How to Enable FinderX in macOS System Settings & Fix Missing Menu',
    excerpt:
      'Step-by-step guide to enabling the FinderX Finder Sync extension in macOS Ventura, Sonoma, and Sequoia and refreshing Finder if the menu does not show.',
    readTime: '2 min read',
    specPill: 'macOS 13.0+',
    specs: [
      { label: 'Setting Path', value: 'System Settings → Privacy & Security → Extensions → Finder' },
      { label: 'Compatibility', value: 'macOS 13 Ventura – macOS 15 Sequoia' },
      { label: 'Restart Shortcut', value: 'Option + Right-click Finder → Relaunch' },
      { label: 'Architecture', value: 'Apple Silicon & Intel' },
    ],
    steps: [
      {
        title: 'Launch FinderX once after installing',
        body: 'Open FinderX from your Applications folder so macOS registers the Finder Sync extension.',
      },
      {
        title: 'Enable FinderX in System Settings',
        body: 'Go to System Settings → Privacy & Security → Extensions → Finder and check the box next to FinderX.',
      },
      {
        title: 'Relaunch Finder if needed',
        body: 'If the right-click menu does not appear immediately, hold Option, right-click the Finder icon in the Dock, and choose Relaunch.',
      },
    ],
    checklist: [
      'Make sure FinderX is installed in /Applications.',
      'Verify FinderX is checked under Finder Extensions.',
      'Use a single copy of FinderX to avoid duplicate extension registrations.',
    ],
    faqs: [
      {
        q: 'Why do I need to enable FinderX manually?',
        a: 'For security, macOS requires users to explicitly approve Finder Sync extensions in System Settings.',
      },
    ],
  },
  {
    slug: 'customize-finder-right-click-menu',
    category: 'setup',
    badge: 'Setup • Customization',
    shortTitle: 'Customize Context Menu',
    title: 'How to Customize, Reorder & Group Your Finder Right-Click Menu',
    excerpt:
      'Keep your Mac right-click menu fast and uncluttered by choosing top-level actions, grouping tools into submenus, and hiding unused items.',
    readTime: '3 min read',
    specPill: 'Menu Layout',
    specs: [
      { label: 'Top-Level Items', value: 'Customizable order' },
      { label: 'Submenu Grouping', value: 'FinderX Submenu or flat' },
      { label: 'Hide Items', value: 'Per-action toggle' },
      { label: 'Languages', value: '31 built-in languages' },
    ],
    steps: [
      {
        title: 'Open FinderX Settings → Menu Customization',
        body: 'Launch FinderX from Applications or the menu bar and open the menu customization view.',
      },
      {
        title: 'Reorder, group, or hide actions',
        body: 'Place your daily actions (like New File or Open in Terminal) at the root level and tuck less frequent items into a submenu or hide them.',
      },
    ],
    checklist: [
      'Changes sync immediately to the Finder Sync extension via App Groups.',
      'Switch app and menu language independently from system locale if desired.',
    ],
    faqs: [
      {
        q: 'Can I change the FinderX menu language?',
        a: 'Yes. FinderX supports 31 languages and lets you choose your preferred language in Settings.',
      },
    ],
  },
  {
    slug: 'finderx-vs-context-menu-menuist',
    category: 'setup',
    badge: 'Compare • macOS',
    shortTitle: 'FinderX vs Alternatives',
    title: 'FinderX vs Context Menu & Menuist: Native, Lightweight Finder Enhancer',
    excerpt:
      'Compare FinderX with other Mac Finder right-click tools — native Swift performance, App Sandbox security, local QR sharing, and one-time Lifetime pricing.',
    readTime: '4 min read',
    specPill: 'Comparison',
    specs: [
      { label: 'Tech Stack', value: '100% Native Swift + Finder Sync' },
      { label: 'Security', value: 'Apple App Sandbox enabled' },
      { label: 'Unique Feature', value: 'Built-in Local Wi-Fi QR Web Share' },
      { label: 'Pricing', value: 'Free essentials + 7-day trial + One-time Lifetime' },
    ],
    steps: [
      {
        title: 'Native Swift without heavy runtime overhead',
        body: 'FinderX is written natively in Swift for macOS 13+, keeping Finder responsive across Apple Silicon and Intel Macs.',
      },
      {
        title: 'All everyday actions + built-in QR sharing',
        body: 'In addition to New File, Cut & Paste, Copy Path, Move/Copy/Alias, and Terminal/Editor launch, FinderX includes a local Wi-Fi QR file server.',
      },
      {
        title: 'No recurring subscription required',
        body: 'New File and Open in Terminal are free forever, with a 7-day trial of Pro and a single one-time Lifetime unlock.',
      },
    ],
    checklist: [
      'Mac App Store distribution with Apple App Sandbox.',
      '31 languages supported out of the box.',
      'One-time purchase with no monthly subscription.',
    ],
    faqs: [
      {
        q: 'Can I try Pro features before buying?',
        a: 'Yes, every new install includes a full 7-day free trial of all FinderX Pro features.',
      },
    ],
  },
];

const ZH_CN_GUIDES: GuideItem[] = [
  {
    slug: 'create-new-file-finder-mac',
    category: 'files',
    badge: '新建文件 • 免费',
    shortTitle: '访达右键新建文件',
    title: '如何在 Mac 访达（Finder）右键菜单中一键新建文件',
    excerpt:
      '直接在 macOS 访达右键菜单中添加新建 TXT、Markdown (.md)、RTF、HTML、JSON、Python、Shell 脚本和 .gitignore 文件。',
    readTime: '3 分钟阅读',
    specPill: '8+ 内置模板',
    specs: [
      { label: '版本权益', value: '永久免费' },
      { label: '内置格式', value: 'TXT、MD、RTF、HTML、JSON、PY、SH、.gitignore' },
      { label: '自定义模板', value: '支持' },
      { label: '系统要求', value: 'macOS 13.0 Ventura+' },
    ],
    steps: [
      {
        title: '在任意访达文件夹中右键点击',
        body: '打开任意本地文件夹、桌面或侧边栏目录，在空白处或文件上右键（或 Control + 点击）。',
      },
      {
        title: '从 FinderX 菜单选择「新建文件」',
        body: '选择文本文档 (.txt)、Markdown (.md)、RTF、HTML、JSON、Python (.py)、Shell (.sh) 或 .gitignore 即可在当前目录生成。',
      },
      {
        title: '添加专属自定义模板',
        body: '在 FinderX 设置中添加自定义文件模板，常用配置或笔记头信息也能一键生成。',
      },
    ],
    checklist: [
      '在「系统设置 → 隐私与安全性 → 扩展 → 访达」中勾选 FinderX。',
      '如遇沙盒目录授权提示，按提示授予文件夹访问权限。',
      '可在设置中将「新建文件」固定在右键一级菜单。',
    ],
    faqs: [
      {
        q: '右键新建文件功能收费吗？',
        a: '完全免费。「新建文件」与「在终端中打开」均为 FinderX 永久免费功能。',
      },
      {
        q: '支持在桌面和 iCloud 云盘中使用吗？',
        a: '支持。启用扩展后，在桌面、本地文件夹、外接磁盘和 iCloud Drive 中均可使用。',
      },
    ],
  },
  {
    slug: 'create-markdown-python-scripts-finder',
    category: 'files',
    badge: '模板 • 免费',
    shortTitle: 'Markdown 与代码模板',
    title: '在访达中快速新建 Markdown、Python、HTML 与 JSON 文件',
    excerpt:
      '不用先打开编辑器再另存为，直接在访达当前目录一键生成 .md、.py、.sh、.html、.json 或 .gitignore 文件。',
    readTime: '3 分钟阅读',
    specPill: '开发模板',
    specs: [
      { label: '代码格式', value: '.py、.sh、.html、.json、.gitignore' },
      { label: '文档格式', value: '.md、.txt、.rtf' },
      { label: '自定义模板', value: '支持' },
      { label: '价格', value: '免费' },
    ],
    steps: [
      {
        title: '在访达中进入目标项目目录',
        body: '无需切到终端执行 touch 命令，直接在当前浏览的目录中操作。',
      },
      {
        title: '右键选择所需文件类型',
        body: '从「新建文件」子菜单中点击 Markdown (.md)、Python (.py)、Shell (.sh) 或 JSON (.json)。',
      },
      {
        title: '配合「打开方式」立即编辑',
        body: '生成文件后，可直接通过 FinderX 的「打开方式」在 VS Code、Typora、Sublime Text 或 Xcode 中编辑。',
      },
    ],
    checklist: [
      '可在菜单设置中隐藏不常用的格式，保持子菜单精简。',
      '原生兼容 Apple Silicon (M 系列) 与 Intel Mac。',
    ],
    faqs: [
      {
        q: '支持直接新建 .gitignore 这类隐藏文件吗？',
        a: '支持，FinderX 内置了 .gitignore 模板，可一键创建。',
      },
    ],
  },
  {
    slug: 'open-terminal-iterm-from-finder',
    category: 'dev',
    badge: '开发者 • 终端',
    shortTitle: '一键打开终端 / iTerm',
    title: '从 Mac 访达当前目录一键打开 Terminal 或 iTerm2',
    excerpt:
      '告别手动拖目录或输入 cd 路径，在访达任意文件夹右键即可直接定位到终端或 iTerm2 工作目录。',
    readTime: '3 分钟阅读',
    specPill: 'Terminal & iTerm',
    specs: [
      { label: '系统终端 Terminal', value: '永久免费' },
      { label: 'iTerm2', value: '已安装时自动识别' },
      { label: '定位路径', value: '当前访达目录' },
      { label: '芯片支持', value: 'Apple Silicon & Intel' },
    ],
    steps: [
      {
        title: '在目标文件夹内右键点击',
        body: '在访达中打开你想进入的目录，在空白处或子文件夹上右键。',
      },
      {
        title: '点击「在终端中打开」或选择 iTerm',
        body: 'FinderX 会自动检测已安装的 Terminal 与 iTerm2，并直接在该目录打开终端窗口。',
      },
    ],
    checklist: [
      '系统 Terminal 打开功能永久免费。',
      '安装 iTerm2 后会自动出现在「打开方式」菜单中。',
      '完美处理包含空格或中文的路径名称。',
    ],
    faqs: [
      {
        q: '为什么菜单里没有看到 iTerm？',
        a: 'FinderX 通过应用 Bundle ID（com.googlecode.iterm2）自动检测是否已安装，请确认 iTerm 已放入「应用程序」文件夹。',
      },
    ],
  },
  {
    slug: 'open-vscode-xcode-from-finder',
    category: 'dev',
    badge: '开发者 • 编辑器',
    shortTitle: 'VS Code / Xcode 打开',
    title: '从访达右键在 VS Code、Xcode、Sublime Text 或 Typora 中打开目录',
    excerpt:
      'FinderX 自动识别电脑上已安装的常用开发与写作软件，右键即可将当前项目文件夹直接用 VS Code、Xcode、Sublime Text 或 Typora 打开。',
    readTime: '3 分钟阅读',
    specPill: '6 款开发工具',
    specs: [
      { label: '支持应用', value: 'Terminal、iTerm、VS Code、Sublime Text、Typora、Xcode' },
      { label: '检测方式', value: '自动识别已安装应用' },
      { label: '菜单位置', value: '支持一级菜单或折叠' },
      { label: '系统要求', value: 'macOS 13.0+' },
    ],
    steps: [
      {
        title: '右键点击代码仓库或文档目录',
        body: '在访达中选中目录或在目录内空白处右键。',
      },
      {
        title: '在「打开方式」中选择对应工具',
        body: '点击 VS Code、Xcode、Sublime Text 或 Typora，即可直接载入当前文件夹。',
      },
    ],
    checklist: [
      '仅显示你电脑上实际安装的应用，避免菜单冗余。',
      '可在菜单自定义界面调整显示位置。',
    ],
    faqs: [
      {
        q: '内置支持哪些编辑器和终端？',
        a: '内置支持 Terminal、iTerm、VS Code、Sublime Text、Typora 和 Xcode 共 6 款常用工具。',
      },
    ],
  },
  {
    slug: 'custom-shell-commands-finder-menu',
    category: 'dev',
    badge: 'Pro • 自动化',
    shortTitle: '自定义 Shell 命令',
    title: '在访达右键菜单直接运行自定义 Shell 脚本',
    excerpt:
      '把常用的 Git 检查、打包、清理或构建脚本配置为 FinderX 自定义命令，在访达中右键一键触发。',
    readTime: '4 分钟阅读',
    specPill: 'Shell 脚本',
    specs: [
      { label: '版本要求', value: 'FinderX Pro（含 7 天试用）' },
      { label: '触发方式', value: '访达右键菜单直接运行' },
      { label: '常见场景', value: 'Git、压缩打包、批量处理、脚本自动化' },
      { label: '安全机制', value: 'macOS App Sandbox' },
    ],
    steps: [
      {
        title: '在 FinderX 设置中添加自定义命令',
        body: '填写命令名称与要执行的 Shell 脚本内容。',
      },
      {
        title: '在访达中右键一键执行',
        body: '在任意目标文件夹右键点击你的自定义命令即可运行。',
      },
    ],
    checklist: [
      '建议先在终端中测试脚本确认无误。',
      '支持在 7 天免费 Pro 试用期内完整体验。',
    ],
    faqs: [
      {
        q: '自定义命令需要按月订阅吗？',
        a: '不需要。FinderX Pro 采用一次性买断制，且提供 7 天免费试用。',
      },
    ],
  },
  {
    slug: 'cut-and-paste-files-mac-finder',
    category: 'workflow',
    badge: 'Pro • 文件流转',
    shortTitle: 'Windows 式剪切粘贴',
    title: '在 Mac 访达中实现像 Windows 一样的文件剪切与粘贴',
    excerpt:
      '无需记忆 Option+Command+V，在 FinderX 右键菜单中直接使用直观的「剪切」和「粘贴」移动文件与文件夹。',
    readTime: '3 分钟阅读',
    specPill: '剪切与粘贴',
    specs: [
      { label: '版本要求', value: 'FinderX Pro（含 7 天试用）' },
      { label: '支持操作', value: '右键「剪切」与「粘贴」' },
      { label: '适用对象', value: '文件与文件夹' },
      { label: '系统要求', value: 'macOS 13.0+' },
    ],
    steps: [
      {
        title: '右键需要移动的文件或文件夹',
        body: '在 FinderX 右键菜单中点击「剪切」。',
      },
      {
        title: '进入目标目录并点击「粘贴」',
        body: '打开目标文件夹，右键选择「粘贴」即可完成文件移动。',
      },
    ],
    checklist: [
      '非常适合刚从 Windows 切换到 Mac 的用户。',
      '支持本地目录、桌面及外接硬盘。',
    ],
    faqs: [
      {
        q: '和 macOS 自带移动有什么区别？',
        a: 'macOS 原生需要先复制再按住 Option 移动，FinderX 直接在右键提供清晰的「剪切」与「粘贴」菜单项。',
      },
    ],
  },
  {
    slug: 'move-copy-create-alias-icloud-finder',
    category: 'workflow',
    badge: 'Pro • 快捷整理',
    shortTitle: '移动、复制与替身',
    title: '一键移动、复制到常用文件夹或 iCloud Drive，并快速创建替身',
    excerpt:
      '不用在多个访达窗口之间拖拽文件，右键即可将文件快速移动、复制或创建替身到收藏目录与 iCloud 云盘。',
    readTime: '3 分钟阅读',
    specPill: '移动 / 复制 / 替身',
    specs: [
      { label: '版本要求', value: 'FinderX Pro（含 7 天试用）' },
      { label: '支持动作', value: '移动到…、复制到…、创建替身到…' },
      { label: 'iCloud 支持', value: '内置 iCloud Drive 快捷入口' },
      { label: '常用目录', value: '支持自定义收藏文件夹' },
    ],
    steps: [
      {
        title: '在设置中添加常用目标文件夹',
        body: '把下载归档、工作文档等高频文件夹加入收藏列表。',
      },
      {
        title: '右键文件选择移动到、复制到或创建替身',
        body: '从子菜单中选择目标位置（含 iCloud Drive），文件即刻完成处理。',
      },
    ],
    checklist: [
      '整理下载目录与桌面文件效率极高。',
      '登录 iCloud 后自动显示 iCloud Drive 选项。',
    ],
    faqs: [
      {
        q: '可以自定义「移动到」里的目标文件夹吗？',
        a: '可以，在 FinderX 设置中随时增删你的常用目录。',
      },
    ],
  },
  {
    slug: 'copy-file-path-posix-url-mac',
    category: 'share',
    badge: 'Pro • 路径工具',
    shortTitle: '多格式路径拷贝',
    title: '在 Mac 访达一键复制 POSIX、URL、HFS 与转义文件路径',
    excerpt:
      '写脚本、发文档或配置项目时，右键即可复制标准 POSIX 路径、Shell 转义路径、file:// URL、HFS 路径或纯文件名。',
    readTime: '3 分钟阅读',
    specPill: '多格式路径',
    specs: [
      { label: '版本要求', value: 'FinderX Pro（含 7 天试用）' },
      { label: '支持格式', value: 'POSIX/Unix、HFS、URL、转义路径、文件名' },
      { label: '批量选择', value: '支持多选' },
      { label: '提示反馈', value: 'HUD 弹窗即时确认' },
    ],
    steps: [
      {
        title: '右键选中一个或多个文件/文件夹',
        body: '在访达中选中目标项目并打开右键菜单。',
      },
      {
        title: '在「拷贝路径」中选择所需格式',
        body: '按需选择标准路径、转义路径（适合终端含空格路径）、URL 或文件名。',
      },
    ],
    checklist: [
      '终端粘贴含空格路径时优先使用「转义路径」。',
      '复制完成后会弹出简洁的 HUD 提示。',
    ],
    faqs: [
      {
        q: '支持同时复制多个文件的路径吗？',
        a: '支持，多选文件后右键拷贝即可。',
      },
    ],
  },
  {
    slug: 'share-files-mac-to-phone-qr-code',
    category: 'share',
    badge: 'Pro • 局域网传输',
    shortTitle: '二维码传文件到手机',
    title: '通过局域网二维码将 Mac 文件快速分享到 iPhone 或 Android 手机',
    excerpt:
      '在本地 Wi-Fi 启动临时 HTTP 文件服务器并生成二维码，手机扫码即可下载——零云端上传，关闭分享窗口立即自动停止服务。',
    readTime: '3 分钟阅读',
    specPill: '本地 Wi-Fi 扫码',
    specs: [
      { label: '版本要求', value: 'FinderX Pro（含 7 天试用）' },
      { label: '传输方式', value: '本地局域网 HTTP 服务' },
      { label: '云端中转', value: '无（100% 局域网直传）' },
      { label: '安全机制', value: '关闭窗口立即自动停止服务' },
    ],
    steps: [
      {
        title: '确保 Mac 与手机连接同一 Wi-Fi',
        body: 'iPhone、iPad 或 Android 手机与 Mac 处于同一局域网即可。',
      },
      {
        title: '右键文件选择「生成二维码分享」',
        body: 'FinderX 会立即启动本地文件服务并弹出清爽的二维码窗口。',
      },
      {
        title: '手机扫码下载，用完关窗即停',
        body: '手机浏览器打开即可下载文件；关闭二维码窗口后，局域网服务器会立即停止，避免文件持续暴露。',
      },
    ],
    checklist: [
      '跨平台兼容，Android 手机也能直接扫码下载。',
      '扫码网页语言与 FinderX App 内所选语言保持一致。',
      '关闭分享窗口即自动销毁临时服务。',
    ],
    faqs: [
      {
        q: 'Android 手机可以扫码下载吗？',
        a: '可以，任何连接到同一 Wi-Fi 的手机浏览器都能扫码下载。',
      },
      {
        q: '关闭窗口后别人还能通过链接访问文件吗？',
        a: '不能。关闭分享窗口后，FinderX 会立即停止本地 HTTP 服务器。',
      },
    ],
  },
  {
    slug: 'enable-finderx-extension-macos-settings',
    category: 'setup',
    badge: '设置 • 系统配置',
    shortTitle: '启用访达扩展教程',
    title: '如何在 macOS 系统设置中启用 FinderX 并排查右键菜单不显示',
    excerpt:
      'macOS Ventura / Sonoma / Sequoia 启用 FinderX 访达扩展的完整步骤，以及右键菜单未出现时的快速刷新方法。',
    readTime: '2 分钟阅读',
    specPill: 'macOS 13.0+',
    specs: [
      { label: '设置路径', value: '系统设置 → 隐私与安全性 → 扩展 → 访达' },
      { label: '支持系统', value: 'macOS 13 Ventura – macOS 15 Sequoia' },
      { label: '重启访达', value: 'Option + 右键访达图标 → 重新开启' },
      { label: '架构支持', value: 'Apple Silicon & Intel' },
    ],
    steps: [
      {
        title: '安装后先打开一次 FinderX 主程序',
        body: '从「应用程序」打开 FinderX，触发系统注册访达扩展。',
      },
      {
        title: '前往系统设置勾选 FinderX 扩展',
        body: '打开「系统设置 → 隐私与安全性 → 扩展 → 访达」，勾选 FinderX。',
      },
      {
        title: '必要时重启访达',
        body: '若菜单未立即显示，按住 Option 键右键点击程序坞中的访达图标，选择「重新开启」即可。',
      },
    ],
    checklist: [
      '确认 FinderX.app 位于 /Applications 应用程序目录。',
      '确认扩展列表中已勾选 FinderX。',
    ],
    faqs: [
      {
        q: '为什么安装后需要手动去系统设置勾选？',
        a: '这是 macOS 的安全机制，所有 Finder Sync 扩展都需要用户手动授权启用。',
      },
    ],
  },
  {
    slug: 'customize-finder-right-click-menu',
    category: 'setup',
    badge: '设置 • 菜单定制',
    shortTitle: '自定义右键菜单',
    title: '如何自定义、排序与折叠 FinderX 右键菜单项',
    excerpt:
      '把高频操作放在右键一级菜单，把低频项折叠进子菜单或隐藏，打造最顺手的 Mac 访达右键菜单。',
    readTime: '3 分钟阅读',
    specPill: '自由排版',
    specs: [
      { label: '一级菜单', value: '自由排序与置顶' },
      { label: '子菜单折叠', value: '支持折叠进 FinderX 子菜单' },
      { label: '按需隐藏', value: '支持单项开关' },
      { label: '多语言', value: '内置 31 种语言' },
    ],
    steps: [
      {
        title: '打开 FinderX 设置中的「菜单自定义」',
        body: '从应用程序或菜单栏打开 FinderX 设置界面。',
      },
      {
        title: '拖拽排序或隐藏不需要的项目',
        body: '将新建文件、打开终端等常用项留在顶级菜单，其余项可折叠或隐藏。',
      },
    ],
    checklist: [
      '修改会通过 App Groups 实时同步到访达扩展。',
      '支持在设置中独立切换 App 与菜单语言。',
    ],
    faqs: [
      {
        q: '菜单语言可以单独切换吗？',
        a: '可以，FinderX 内置 31 种语言，可在设置中自由切换。',
      },
    ],
  },
  {
    slug: 'finderx-vs-context-menu-menuist',
    category: 'setup',
    badge: '对比 • 选型',
    shortTitle: 'FinderX 与同类对比',
    title: 'FinderX vs Context Menu / Menuist：更轻量原生的访达右键工具',
    excerpt:
      '对比 FinderX 与常见 Mac 右键增强工具：原生 Swift 开发、App Sandbox 沙盒保护、独家局域网扫码传文件与一次买断制。',
    readTime: '4 分钟阅读',
    specPill: '产品对比',
    specs: [
      { label: '技术架构', value: '原生 Swift + Finder Sync 扩展' },
      { label: '安全规范', value: '开启 Apple App Sandbox' },
      { label: '特色能力', value: '内置局域网二维码分享服务器' },
      { label: '定价模式', value: '基础免费 + 7 天试用 + 一次买断' },
    ],
    steps: [
      {
        title: '原生 Swift 编写，轻量无臃肿依赖',
        body: '针对 macOS 13 及以上系统打造，Apple Silicon 与 Intel 均可流畅运行。',
      },
      {
        title: '日常右键增强 + 局域网扫码传文件',
        body: '覆盖新建文件、剪切粘贴、路径复制、移动替身、终端/编辑器打开，并自带关窗即停的局域网扫码传输。',
      },
      {
        title: '拒绝订阅焦虑，一次买断终身使用',
        body: '新建文件与打开终端永久免费，新用户可先享 7 天 Pro 完整试用，满意再一次性买断。',
      },
    ],
    checklist: [
      '上架 Mac App Store，通过苹果沙盒安全规范。',
      '支持 31 种语言本地化。',
      '一次性买断，无持续订阅费用。',
    ],
    faqs: [
      {
        q: '购买前可以先体验 Pro 功能吗？',
        a: '可以，下载后即可直接享受 7 天全功能 Pro 免费试用。',
      },
    ],
  },
];

export const GUIDE_SLUGS = EN_GUIDES.map((g) => g.slug);

const GUIDES_BY_LOCALE: Partial<Record<LocaleCode, GuideItem[]>> = {
  en: EN_GUIDES,
  'zh-cn': ZH_CN_GUIDES,
};

export function getGuidesForLocale(locale: LocaleCode): GuideItem[] {
  return GUIDES_BY_LOCALE[locale] ?? EN_GUIDES;
}

export function getGuideBySlug(locale: LocaleCode, slug: string): GuideItem | undefined {
  return getGuidesForLocale(locale).find((g) => g.slug === slug);
}

export function getRelatedGuides(locale: LocaleCode, slug: string, count = 3): GuideItem[] {
  const all = getGuidesForLocale(locale);
  const current = all.find((g) => g.slug === slug);
  const sameCat = current
    ? all.filter((g) => g.slug !== slug && g.category === current.category)
    : [];
  const others = all.filter((g) => g.slug !== slug && (!current || g.category !== current.category));
  return [...sameCat, ...others].slice(0, count);
}
