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
    title: 'Create a New File in the Finder Right-Click Menu',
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
    title: 'New Markdown, Python, HTML, JSON Files in Finder',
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
        title: 'Edit immediately in your default app',
        body: 'Double-click your newly created .md, .py, .sh, .html, or .json file, or open the folder in Terminal directly from FinderX to run your script.',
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
    slug: 'open-terminal-from-finder',
    category: 'dev',
    badge: 'Developer • Free',
    shortTitle: 'Open in Terminal',
    title: 'Open a Finder Folder in Terminal with One Click',
    excerpt:
      'Jump straight from any Finder folder to macOS Terminal at the exact working directory — say goodbye to dragging folders or typing cd commands.',
    readTime: '3 min read',
    specPill: 'Terminal',
    specs: [
      { label: 'Apple Terminal', value: 'Free Forever' },
      { label: 'Working Directory', value: 'Current Finder folder' },
      { label: 'Path Handling', value: 'Spaces & Unicode safe' },
      { label: 'Architecture', value: 'Universal Binary' },
    ],
    steps: [
      {
        title: 'Right-click inside the folder you want to inspect',
        body: 'Open any folder in Finder and right-click on empty space or a subfolder.',
      },
      {
        title: 'Select Open in Terminal',
        body: 'FinderX launches macOS Terminal directly at that folder path so you can run git, build, or script commands immediately.',
      },
    ],
    checklist: [
      'Open in Terminal is free forever in FinderX.',
      'No manual cd commands or dragging folders into Terminal.',
      'Works even with folder names containing spaces or Unicode characters.',
    ],
    faqs: [
      {
        q: 'Is Open in Terminal free to use?',
        a: 'Yes. Open in Terminal is included in FinderX’s free essentials with no subscription or time limit.',
      },
    ],
  },
  {
    slug: 'custom-file-templates-finder-mac',
    category: 'files',
    badge: 'Templates • Custom',
    shortTitle: 'Custom File Templates',
    title: 'Custom File Templates for Finder Right-Click Menu',
    excerpt:
      'Go beyond built-in formats by adding your own custom file templates (Swift, config files, README headers, or starter scripts) to FinderX.',
    readTime: '3 min read',
    specPill: 'Custom Templates',
    specs: [
      { label: 'Built-in Formats', value: 'TXT, MD, Swift, RTF, HTML, JSON, PY, SH, .gitignore' },
      { label: 'Custom Templates', value: 'Supported in Settings' },
      { label: 'Sync', value: 'Instant via App Groups' },
      { label: 'macOS', value: '13.0 Ventura+' },
    ],
    steps: [
      {
        title: 'Open FinderX Settings → Custom Templates',
        body: 'Launch FinderX and add a new template with your preferred file extension and starter content.',
      },
      {
        title: 'Create from any Finder folder in one click',
        body: 'Right-click in Finder, open the New File menu, and select your custom template to generate a ready-to-use file.',
      },
    ],
    checklist: [
      'Great for recurring README headers, Swift files, or config templates.',
      'Changes appear immediately in the Finder right-click menu.',
    ],
    faqs: [
      {
        q: 'Can I create Swift or custom extension files?',
        a: 'Yes. You can use built-in templates or define custom templates with your own file extensions in FinderX Settings.',
      },
    ],
  },
  {
    slug: 'custom-shell-commands-finder-menu',
    category: 'dev',
    badge: 'Pro • Automation',
    shortTitle: 'Custom Shell Commands',
    title: 'Custom Shell Scripts in the Finder Context Menu',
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
    title: 'Move, Copy, and Alias Files to Favorite Folders',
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
    title: 'Copy File Paths: POSIX, URL, HFS, Escaped Formats',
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
    title: 'Share Files from Mac to iPhone via QR Code',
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
    title: 'Enable FinderX in macOS Settings, Fix Missing Menu',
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
    title: 'Customize, Reorder & Group Finder Menus',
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
    title: 'FinderX vs Context Menu & Menuist',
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
        body: 'In addition to New File, Cut & Move, Copy Path, Move/Copy/Alias, and Open in Terminal, FinderX includes a local Wi-Fi QR file server.',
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
  {
    slug: 'create-env-file-mac-finder',
    category: 'files',
    badge: 'Templates • Free',
    shortTitle: 'Create a .env File',
    title: 'Create a .env File in Mac Finder, No Terminal',
    excerpt:
      'Add a .env template once in FinderX, then right-click in any Finder folder to create the file where your project needs it — no Terminal needed.',
    readTime: '3 min read',
    specPill: '.env Template',
    specs: [
      { label: 'Feature', value: 'Custom Templates' },
      { label: 'File Type', value: '.env and any dotfile' },
      { label: 'Setup', value: 'One-time template' },
      { label: 'Tier', value: 'Free Forever' },
    ],
    steps: [
      {
        title: 'Add a .env template in FinderX Settings',
        body: 'Open FinderX Settings → Custom Templates and add a new template with the extension "env". Give it starter content such as placeholder lines like API_KEY= so every new file starts from a sane shape.',
      },
      {
        title: 'Right-click inside your project folder',
        body: 'In Finder, open the project folder where the .env file belongs and right-click on empty space. Open the New File submenu and pick your .env template.',
      },
      {
        title: 'Edit the values in your editor',
        body: 'Double-click the new .env file to open it in your default editor and fill in the real values. The file is created in place, so there is nothing to move or rename afterwards.',
      },
    ],
    checklist: [
      'FinderX must be enabled in System Settings → Privacy & Security → Extensions → Finder.',
      'macOS hides dotfiles by default — press Command + Shift + . in Finder to show your new .env file.',
      'Keep real secrets out of version control: a .env file belongs in your project folder, not in a shared screenshot or commit.',
    ],
    faqs: [
      {
        q: 'Why can’t I create a .env file in Finder directly?',
        a: 'Finder has no New File command, and macOS hides files that start with a dot. A FinderX custom template gives you a one-click .env entry in the right-click menu instead.',
      },
      {
        q: 'Can I create other dotfiles like .env.local or .editorconfig?',
        a: 'Yes. Custom templates accept any file extension, so .env.local, .editorconfig, and other dotfiles work the same way.',
      },
      {
        q: 'I created the .env file but I can’t see it in Finder. Where is it?',
        a: 'It is in your project folder — macOS just hides dotfiles. Press Command + Shift + . in Finder to reveal hidden files, or open the folder in your editor to see it.',
      },
    ],
  },
  {
    slug: 'transfer-files-mac-to-android',
    category: 'share',
    badge: 'Pro • Local Wi-Fi',
    shortTitle: 'Mac to Android Transfer',
    title: 'Transfer Files from Mac to Android Without a Cable',
    excerpt:
      'AirDrop only works between Apple devices, so sending a file from a Mac to an Android phone usually means emailing it to yourself. With FinderX, right-click the file, scan the QR code with your Android camera, and download it over your local Wi-Fi — no cable, no cloud upload, no app to install on the phone.',
    readTime: '3 min read',
    specPill: 'QR Code Download',
    specs: [
      { label: 'Tier', value: 'FinderX Pro (7-Day Trial)' },
      { label: 'Transport', value: 'Local Wi-Fi HTTP Server' },
      { label: 'Android App Needed', value: 'None — camera + browser' },
      { label: 'Cloud Upload', value: 'None (100% Local)' },
    ],
    steps: [
      {
        title: 'Put the Mac and the Android phone on the same Wi-Fi',
        body: 'Connect both devices to the same local Wi-Fi network. The file travels directly between them on that network, so they need to be able to reach each other.',
      },
      {
        title: 'Right-click the file and choose Share as QR Code',
        body: 'In Finder, right-click the file you want to send and select the FinderX QR share action. FinderX starts a local HTTP server and shows a QR code window.',
      },
      {
        title: 'Scan the QR code with your Android camera',
        body: 'Point the Android camera at the QR code and tap the link that appears. The download page opens in the phone browser — tap to download the file.',
      },
      {
        title: 'Close the QR window when the download finishes',
        body: 'Closing the QR window stops the local server immediately, so the file is no longer reachable on your network.',
      },
    ],
    checklist: [
      'No Android app, account, or pairing step is needed — just the camera and a browser.',
      'Nothing is uploaded to a cloud service; the transfer stays on your local Wi-Fi.',
      'If the download page does not load, double-check that both devices are on the same network — guest and office Wi-Fi sometimes keep devices from seeing each other.',
    ],
    faqs: [
      {
        q: 'Why can’t I just use AirDrop to send files to Android?',
        a: 'AirDrop only works between Apple devices. For a Mac-to-Android transfer you need another route, such as the FinderX QR code download over local Wi-Fi.',
      },
      {
        q: 'Do I need to install anything on the Android phone?',
        a: 'No. Any Android phone with a camera and a web browser can scan the QR code and download the file.',
      },
      {
        q: 'Is my file uploaded to the internet during the transfer?',
        a: 'No. FinderX serves the file from a local HTTP server on your own Wi-Fi network, and the server stops as soon as you close the QR window.',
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
        title: '创建后直接打开或运行',
        body: '生成文件后，双击即可用默认应用编辑，也可直接右键「在终端中打开」运行你的脚本。',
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
    slug: 'open-terminal-from-finder',
    category: 'dev',
    badge: '开发者 • 免费',
    shortTitle: '一键打开终端',
    title: '从 Mac 访达当前目录一键打开 Terminal 终端',
    excerpt:
      '告别手动拖目录或输入 cd 路径，在访达任意文件夹右键即可直接定位到 macOS Terminal 工作目录。',
    readTime: '3 分钟阅读',
    specPill: 'Terminal',
    specs: [
      { label: '系统终端 Terminal', value: '永久免费' },
      { label: '定位路径', value: '当前访达目录' },
      { label: '路径兼容', value: '支持空格与中文路径' },
      { label: '芯片支持', value: 'Apple Silicon & Intel' },
    ],
    steps: [
      {
        title: '在目标文件夹内右键点击',
        body: '在访达中打开你想进入的目录，在空白处或子文件夹上右键。',
      },
      {
        title: '点击「在终端中打开」',
        body: 'FinderX 会立即启动 macOS Terminal 并定位到当前文件夹路径，直接即可执行 git、编译或脚本命令。',
      },
    ],
    checklist: [
      '「在终端中打开」为永久免费功能。',
      '无需手动输入 cd 命令或拖拽文件夹。',
      '完美处理包含空格或中文的路径名称。',
    ],
    faqs: [
      {
        q: '在终端中打开功能收费吗？',
        a: '完全免费。「在终端中打开」与「新建文件」均为 FinderX 永久免费功能。',
      },
    ],
  },
  {
    slug: 'custom-file-templates-finder-mac',
    category: 'files',
    badge: '模板 • 自定义',
    shortTitle: '自定义文件模板',
    title: '在 Mac 访达右键菜单中添加自定义文件模板',
    excerpt:
      '除了内置格式外，还可在 FinderX 设置中添加 Swift、配置文件、README 模板或常用脚本模板，右键一键生成。',
    readTime: '3 分钟阅读',
    specPill: '自定义模板',
    specs: [
      { label: '内置格式', value: 'TXT、MD、Swift、RTF、HTML、JSON、PY、SH、.gitignore' },
      { label: '自定义模板', value: '支持在设置中添加' },
      { label: '同步方式', value: '通过 App Groups 即时同步' },
      { label: '系统要求', value: 'macOS 13.0+' },
    ],
    steps: [
      {
        title: '打开 FinderX 设置中的「自定义模板」',
        body: '在设置界面添加新模板，指定文件扩展名与默认初始内容。',
      },
      {
        title: '在访达任意目录右键一键创建',
        body: '打开右键菜单中的「新建文件」，即可看到并创建你的专属模板文件。',
      },
    ],
    checklist: [
      '非常适合高频使用的 README、Swift 文件或配置模板。',
      '添加后即刻在访达右键菜单中生效。',
    ],
    faqs: [
      {
        q: '支持新建 Swift 或其他自定义后缀的文件吗？',
        a: '支持，你可以在 FinderX 设置中自由添加任意后缀与模板内容。',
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
        body: '覆盖新建文件、剪切移动、路径复制、移动替身、一键打开 Terminal 终端，并自带关窗即停的局域网扫码传输。',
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
  {
    slug: 'create-env-file-mac-finder',
    category: 'files',
    badge: '模板 • 免费',
    shortTitle: '新建 .env 文件',
    title: '在 Mac 访达右键新建 .env 文件：不用打开终端',
    excerpt:
      '在 FinderX 设置里添加一次 .env 自定义模板，之后在任意访达文件夹右键即可生成 .env 文件，精确落在项目目录里——不用终端、不用 TextEdit 先存 .txt 再改名。',
    readTime: '3 分钟阅读',
    specPill: '.env 模板',
    specs: [
      { label: '功能', value: '自定义模板' },
      { label: '文件类型', value: '.env 及任意点号文件' },
      { label: '设置', value: '一次添加' },
      { label: '版本权益', value: '永久免费' },
    ],
    steps: [
      {
        title: '在 FinderX 设置中添加 .env 模板',
        body: '打开「FinderX 设置 → 自定义模板」，新增一个模板，扩展名填 env，并预置占位内容（如 API_KEY=），以后每次新建都有统一的初始内容。',
      },
      {
        title: '在项目文件夹中右键点击',
        body: '在访达中打开 .env 文件所属的项目文件夹，在空白处右键，打开「新建文件」子菜单，选择你的 .env 模板。',
      },
      {
        title: '用编辑器填写真实配置值',
        body: '双击新建的 .env 文件，用默认编辑器打开并填入真实值。文件直接生成在项目目录中，无需移动或改名。',
      },
    ],
    checklist: [
      '需先在「系统设置 → 隐私与安全性 → 扩展 → 访达」中启用 FinderX。',
      'macOS 默认隐藏点号文件——在访达中按 Command + Shift + . 即可显示新建的 .env 文件。',
      '真实密钥不要提交进版本控制：.env 文件只放在本地项目目录，不要放进截图或公开提交。',
    ],
    faqs: [
      {
        q: '为什么不能直接在访达里新建 .env 文件？',
        a: '访达本身没有「新建文件」命令，且 macOS 会隐藏以点号开头的文件。用 FinderX 自定义模板，右键菜单里就有了一键新建 .env 的入口。',
      },
      {
        q: '能新建 .env.local、.editorconfig 这类点号文件吗？',
        a: '可以。自定义模板支持任意扩展名，.env.local、.editorconfig 等点号文件用法相同。',
      },
      {
        q: '建好了 .env 文件，为什么在访达里看不到？',
        a: '文件就在项目文件夹里，只是 macOS 默认隐藏点号文件。在访达中按 Command + Shift + . 显示隐藏文件，或在编辑器里打开该目录即可看到。',
      },
    ],
  },
  {
    slug: 'transfer-files-mac-to-android',
    category: 'share',
    badge: 'Pro • 局域网 Wi-Fi',
    shortTitle: 'Mac 传文件到安卓',
    title: 'Mac 传文件到安卓手机：不用数据线，扫码下载',
    excerpt:
      '隔空投送只能在苹果设备之间用，Mac 给安卓手机传文件往往只能靠微信文件传输助手或发邮件。用 FinderX 在访达里右键文件，安卓手机扫一下二维码，就能通过局域网 Wi-Fi 直接下载——不用数据线、不上传云端、手机不用装任何 App。',
    readTime: '3 分钟阅读',
    specPill: '二维码下载',
    specs: [
      { label: '版本权益', value: 'FinderX Pro（7 天试用）' },
      { label: '传输方式', value: '局域网 HTTP 服务' },
      { label: '安卓端需装 App', value: '不需要——相机+浏览器' },
      { label: '云端上传', value: '无（全程本地）' },
    ],
    steps: [
      {
        title: 'Mac 和安卓手机连同一个 Wi-Fi',
        body: '让两台设备连到同一个局域网 Wi-Fi。文件是在这个网络里直传的，两台设备需要能互相访问。',
      },
      {
        title: '右键文件，选择二维码分享',
        body: '在访达中右键要发送的文件，选择 FinderX 的二维码分享。FinderX 会启动一个本地 HTTP 服务并弹出二维码窗口。',
      },
      {
        title: '用安卓手机相机扫码',
        body: '打开安卓手机相机对准二维码，点出现的链接，浏览器会打开下载页面，点击即可下载文件。',
      },
      {
        title: '下载完成后关闭二维码窗口',
        body: '关闭二维码窗口会立即停止本地服务，文件在局域网里就不再可访问。',
      },
    ],
    checklist: [
      '安卓端不用装 App、不用注册账号、不用配对——相机加浏览器就够了。',
      '文件不会上传到任何云服务，传输全程留在你的局域网里。',
      '如果下载页面打不开，先确认两台设备连的是同一个网络——访客 Wi-Fi 和公司网络有时会隔离设备、互相看不见。',
    ],
    faqs: [
      {
        q: '为什么不能用隔空投送给安卓手机传文件？',
        a: '隔空投送只能在苹果设备之间使用。Mac 传安卓需要别的办法，比如 FinderX 的局域网二维码下载。',
      },
      {
        q: '安卓手机上需要安装什么吗？',
        a: '不需要。任何带相机和浏览器的安卓手机都能扫码下载文件。',
      },
      {
        q: '传输过程中文件会上传到互联网吗？',
        a: '不会。FinderX 是在你自己的 Wi-Fi 网络里用本地 HTTP 服务提供文件，关闭二维码窗口后服务立即停止。',
      },
    ],
  },
];

const JA_GUIDES: GuideItem[] = [
  {
    slug: 'create-new-file-finder-mac',
    category: 'files',
    badge: '新規ファイル • 無料',
    shortTitle: 'Finderで新規ファイル作成',
    title: 'Finderの右クリックメニューで新規ファイルを作成',
    excerpt:
      'テキスト(.txt)、Markdown(.md)、RTF、HTML、JSON、Python、シェルスクリプト、.gitignoreを、macOSのFinderの右クリックメニューから直接作成できます。',
    readTime: '約3分',
    specPill: 'テンプレート8種以上',
    specs: [
      { label: '料金', value: 'ずっと無料' },
      { label: '対応形式', value: 'TXT、MD、RTF、HTML、JSON、PY、SH、.gitignore' },
      { label: 'カスタムテンプレート', value: '対応' },
      { label: '対応OS', value: 'macOS 13.0 Ventura以降' },
    ],
    steps: [
      {
        title: 'Finderのフォルダ内で右クリック',
        body: 'Finderで任意のフォルダ、デスクトップ、サイドバーの場所を開き、空白部分または既存の項目を右クリック（Controlキーを押しながらクリック）します。',
      },
      {
        title: 'FinderXメニューから「新規ファイル」を選択',
        body: '「新規ファイル」サブメニューにポインタを合わせ、テキストファイル(.txt)、Markdown(.md)、RTF書類(.rtf)、HTMLファイル(.html)、JSONファイル(.json)、Pythonスクリプト(.py)、シェルスクリプト(.sh)、Git Ignore(.gitignore)から選びます。',
      },
      {
        title: '独自のカスタムテンプレートも追加可能',
        body: 'FinderXの設定を開けば、プロジェクト専用のひな形など、独自のファイルテンプレートを登録して標準形式と並べて使えます。',
      },
    ],
    checklist: [
      'システム設定 → プライバシーとセキュリティ → 機能拡張 → Finderで、FinderXを有効にしてください。',
      'macOSのApp Sandboxの許可ダイアログが出たら、フォルダへのアクセスを許可してください。',
      'FinderXの設定で「新規ファイル」を右クリックメニューの最上位に固定できます。',
    ],
    faqs: [
      {
        q: 'FinderXで新規ファイルを作るのは無料ですか？',
        a: 'はい。「新規ファイル」は、標準のテキスト、Markdown、コード、設定ファイル用テンプレートを含め、サブスクリプション不要でずっと無料です。',
      },
      {
        q: 'デスクトップやiCloud Driveでも使えますか？',
        a: 'はい。FinderXの機能拡張を有効にすれば、ローカルフォルダ、デスクトップ、外付けドライブ、iCloud Driveのどこでも「新規ファイル」が使えます。',
      },
    ],
  },
  {
    slug: 'create-markdown-python-scripts-finder',
    category: 'files',
    badge: 'テンプレート • 無料',
    shortTitle: 'Markdown・コードテンプレート',
    title: 'FinderでMarkdownやPythonファイルを新規作成',
    excerpt:
      '空の.md、.py、.sh、.html、.jsonを作るためだけにエディタを開く必要はありません。今いるフォルダで、そのまま編集できるファイルを右クリックで生成できます。',
    readTime: '約3分',
    specPill: '開発者向けテンプレート',
    specs: [
      { label: 'コード形式', value: '.py、.sh、.html、.json、.gitignore' },
      { label: 'ドキュメント形式', value: '.md、.txt、.rtf' },
      { label: 'カスタムひな形', value: '対応' },
      { label: '料金', value: '無料' },
    ],
    steps: [
      {
        title: '対象のプロジェクトフォルダをFinderで開く',
        body: 'ターミナルに切り替えることなく、リポジトリやメモ用フォルダ、スクリプト置き場をFinderで開きます。',
      },
      {
        title: 'スクリプトやドキュメントの形式を選ぶ',
        body: '右クリックして、Markdown(.md)、Pythonスクリプト(.py)、シェルスクリプト(.sh)、HTMLファイル(.html)、JSONファイル(.json)、.gitignoreから選びます。',
      },
      {
        title: 'そのまま既定のアプリで編集開始',
        body: '作成した.md、.py、.sh、.html、.jsonファイルをダブルクリックして開くか、FinderXからフォルダをターミナルで開いてスクリプトを実行できます。',
      },
    ],
    checklist: [
      'よく使う形式はFinderXの設定で有効にしておきましょう。',
      '繰り返し使う設定ファイルやREADMEのヘッダーは、カスタムテンプレートに登録できます。',
      'AppleシリコンとIntel Macの両方にネイティブ対応しています。',
    ],
    faqs: [
      {
        q: '.gitignoreのようなドットファイルも作れますか？',
        a: 'はい。「新規ファイル」サブメニューにはGit Ignore(.gitignore)が標準テンプレートとして用意されています。',
      },
    ],
  },
  {
    slug: 'open-terminal-from-finder',
    category: 'dev',
    badge: '開発者向け • 無料',
    shortTitle: 'ターミナルで開く',
    title: 'Finderのフォルダをワンクリックでターミナルで開く',
    excerpt:
      'Finderのどのフォルダからでも、そのフォルダを作業ディレクトリにしてmacOSのターミナルを直接開けます。フォルダをドラッグしたりcdコマンドを打ったりする必要はありません。',
    readTime: '約3分',
    specPill: 'ターミナル',
    specs: [
      { label: 'ターミナル', value: 'ずっと無料' },
      { label: '作業ディレクトリ', value: '現在のFinderフォルダ' },
      { label: 'パスの扱い', value: 'スペースやUnicode文字でも安全' },
      { label: 'アーキテクチャ', value: 'ユニバーサルバイナリ' },
    ],
    steps: [
      {
        title: '開きたいフォルダの中で右クリック',
        body: 'Finderで任意のフォルダを開き、空白部分またはサブフォルダを右クリックします。',
      },
      {
        title: '「ターミナルで開く」を選択',
        body: 'FinderXがそのフォルダのパスでmacOSのターミナルを起動するので、gitやビルド、スクリプトのコマンドをすぐ実行できます。',
      },
    ],
    checklist: [
      '「ターミナルで開く」はFinderXの無料機能で、ずっと無料です。',
      'cdコマンドを打ったり、フォルダをターミナルへドラッグしたりする必要はありません。',
      'スペースや日本語を含むフォルダ名でも正しく動作します。',
    ],
    faqs: [
      {
        q: '「ターミナルで開く」は無料で使えますか？',
        a: 'はい。サブスクリプションや利用期限なしで、FinderXの無料の基本機能に含まれています。',
      },
    ],
  },
  {
    slug: 'custom-file-templates-finder-mac',
    category: 'files',
    badge: 'テンプレート • カスタム',
    shortTitle: 'カスタムファイルテンプレート',
    title: 'Finderの右クリックにカスタムテンプレートを追加',
    excerpt:
      '標準形式に加えて、Swiftファイル、設定ファイル、READMEのヘッダー、よく使うスクリプトなど、独自のファイルテンプレートをFinderXに追加できます。',
    readTime: '約3分',
    specPill: 'カスタムテンプレート',
    specs: [
      { label: '標準形式', value: 'TXT、MD、Swift、RTF、HTML、JSON、PY、SH、.gitignore' },
      { label: 'カスタムテンプレート', value: '設定から追加可能' },
      { label: '同期', value: 'Appグループ経由で即時反映' },
      { label: '対応OS', value: 'macOS 13.0 Ventura以降' },
    ],
    steps: [
      {
        title: 'FinderXの設定 → カスタムテンプレートを開く',
        body: 'FinderXを起動し、使いたいファイル拡張子と初期コンテンツで新しいテンプレートを追加します。',
      },
      {
        title: 'Finderのどのフォルダでもワンクリックで作成',
        body: 'Finderで右クリックして「新規ファイル」メニューを開き、カスタムテンプレートを選ぶと、すぐに使えるファイルが生成されます。',
      },
    ],
    checklist: [
      '繰り返し使うREADMEのヘッダーやSwiftファイル、設定テンプレートに最適です。',
      '変更はFinderの右クリックメニューに即座に反映されます。',
    ],
    faqs: [
      {
        q: 'Swiftや独自の拡張子のファイルも作れますか？',
        a: 'はい。標準テンプレートに加え、FinderXの設定で独自の拡張子を持つカスタムテンプレートを定義できます。',
      },
    ],
  },
  {
    slug: 'custom-shell-commands-finder-menu',
    category: 'dev',
    badge: 'Pro • 自動化',
    shortTitle: 'カスタムシェルコマンド',
    title: 'Finderの右クリックメニューでシェルスクリプトを実行',
    excerpt:
      'ターミナルで繰り返し打つコマンドを、FinderXのカスタムコマンドで右クリックメニューのワンクリック操作に変えられます。',
    readTime: '約4分',
    specPill: 'シェルスクリプト',
    specs: [
      { label: 'プラン', value: 'FinderX Pro（7日間無料トライアル）' },
      { label: '実行方法', value: 'Finderの右クリックから直接実行' },
      { label: '活用例', value: 'Gitステータス、圧縮、クリーンアップ、ビルドスクリプト' },
      { label: 'サンドボックス', value: 'macOS App Sandbox' },
    ],
    steps: [
      {
        title: 'FinderXの設定 → カスタムコマンドを開く',
        body: '新しいコマンドを作成し、分かりやすいメニュー名を付けてシェルスクリプトを入力します。',
      },
      {
        title: 'Finderのどのフォルダからでも実行',
        body: 'Finderで右クリックしてカスタムコマンドを選ぶと、選択中のファイルまたは現在のフォルダに対して実行されます。',
      },
    ],
    checklist: [
      'シェルコマンドは、まずターミナルで期待どおりに動くかテストしてください。',
      '7日間のPro無料トライアルと買い切りのLifetimeアクセスに含まれます。',
    ],
    faqs: [
      {
        q: 'カスタムコマンドにはサブスクリプションが必要ですか？',
        a: 'いいえ。FinderX Proは買い切り（Lifetime）で、7日間の無料トライアルでカスタムコマンドも試せます。',
      },
    ],
  },
  {
    slug: 'cut-and-paste-files-mac-finder',
    category: 'workflow',
    badge: 'Pro • ファイル操作',
    shortTitle: 'カット＆ペースト',
    title: 'MacのFinderでWindows風カット＆ペーストを使う',
    excerpt:
      'Option+Command+Vを覚えなくても、macOSのFinderの右クリックメニューでおなじみの「切り取り」と「貼り付け」が使えます。',
    readTime: '約3分',
    specPill: '切り取り＆貼り付け',
    specs: [
      { label: 'プラン', value: 'FinderX Pro（7日間無料トライアル）' },
      { label: '操作', value: '右クリックメニューで切り取り＆貼り付け' },
      { label: '対象', value: 'ファイルとフォルダ' },
      { label: '対応OS', value: 'macOS 13.0 Ventura以降' },
    ],
    steps: [
      {
        title: '移動したいファイルやフォルダを右クリック',
        body: 'コピーから始めるのではなく、FinderXのショートカットメニューから「切り取り」を選びます。',
      },
      {
        title: '移動先のフォルダへ移動して「貼り付け」',
        body: '移動先のフォルダ内で右クリックして「貼り付け」をクリックすると、項目がきれいに移動します。',
      },
    ],
    checklist: [
      '右クリックの切り取り＆貼り付けが恋しい、Windowsから乗り換えた方に最適です。',
      'ローカルフォルダ、デスクトップ、外付けドライブの間で使えます。',
    ],
    faqs: [
      {
        q: 'FinderXの切り取り＆貼り付けは、macOSのコピー＋移動と何が違いますか？',
        a: 'macOSのFinderでは「ここに項目を移動」はペースト時にOptionキーを押さないと出てきません。FinderXは「切り取り」と「貼り付け」を右クリックメニューに直接表示します。',
      },
    ],
  },
  {
    slug: 'move-copy-create-alias-icloud-finder',
    category: 'workflow',
    badge: 'Pro • クイックアクション',
    shortTitle: '移動・コピー・エイリアス',
    title: 'よく使うフォルダへ移動・コピー、エイリアス作成',
    excerpt:
      '複数のFinderウィンドウ間でドラッグしなくても、ファイルをよく使うフォルダやiCloud Driveへワンクリックで送ったり、エイリアスを作成したりできます。',
    readTime: '約3分',
    specPill: '移動 / コピー / エイリアス',
    specs: [
      { label: 'プラン', value: 'FinderX Pro（7日間無料トライアル）' },
      { label: '操作', value: '移動先…、コピー先…、エイリアスを作成…' },
      { label: 'iCloud Drive', value: '標準のクイック送信先として用意' },
      { label: 'お気に入り', value: '送信先フォルダをカスタム可能' },
    ],
    steps: [
      {
        title: '設定でお気に入りの送信先フォルダを登録',
        body: 'よく整理するフォルダ（ダウンロード、プロジェクト、アーカイブなど）を、iCloud Driveと並べて追加します。',
      },
      {
        title: 'ファイルを右クリックして移動・コピー・エイリアス作成を選択',
        body: 'サブメニューから送信先フォルダを選ぶと、FinderXがその場で処理します。',
      },
    ],
    checklist: [
      'ダウンロードフォルダやデスクトップの散らかり整理に最適です。',
      'サインインしていればiCloud Driveは自動で検出されます。',
    ],
    faqs: [
      {
        q: '「移動」や「コピー」の送信先フォルダは変更できますか？',
        a: 'はい。FinderXの設定で、お気に入りの送信先フォルダを管理できます。',
      },
    ],
  },
  {
    slug: 'copy-file-path-posix-url-mac',
    category: 'share',
    badge: 'Pro • パスツール',
    shortTitle: 'パスをコピー（POSIX / URL / HFS）',
    title: 'ファイルパスをPOSIX、URL、HFS、エスケープ形式でコピー',
    excerpt:
      'Unix/POSIXパス、ファイルURL、HFSパス、シェル用エスケープ形式、ファイル名のみを、Finderから正確にコピーできます。',
    readTime: '約3分',
    specPill: '複数形式のパス',
    specs: [
      { label: 'プラン', value: 'FinderX Pro（7日間無料トライアル）' },
      { label: '形式', value: 'POSIX/Unix、HFS、URL、エスケープ、ファイル名' },
      { label: '複数選択', value: '対応' },
      { label: 'クリップボード', value: '即時コピー＋HUDで通知' },
    ],
    steps: [
      {
        title: '1つ以上のファイルやフォルダを右クリック',
        body: 'ターミナル、スクリプト、メール、ドキュメントでパスが必要な項目を選択します。',
      },
      {
        title: '「パスをコピー」から形式を選択',
        body: '標準のPOSIXパス、シェル用エスケープ済みパス、file:// URL、HFSパス、ファイル名のみから選べます。',
      },
    ],
    checklist: [
      'スペースを含むパスをターミナルに貼るときはエスケープ形式が便利です。',
      'ドキュメントやブラウザでローカルファイルへリンクするときはファイルURLを使いましょう。',
    ],
    faqs: [
      {
        q: 'コピーしたときに確認は表示されますか？',
        a: 'はい。コピーしたパスを確認できる、すっきりしたHUD通知が表示されます。',
      },
    ],
  },
  {
    slug: 'share-files-mac-to-phone-qr-code',
    category: 'share',
    badge: 'Pro • ローカルWi-Fi',
    shortTitle: 'QRコードでスマホへ共有',
    title: 'QRコードでMacからiPhoneへファイルを共有',
    excerpt:
      'MacのWi-Fi上でローカルHTTPファイルサーバーを即座に起動し、スマホでQRコードを読み取るだけでダウンロード。クラウドへのアップロードは一切なく、閉じれば自動で停止します。',
    readTime: '約3分',
    specPill: 'ローカルWi-Fi QR',
    specs: [
      { label: 'プラン', value: 'FinderX Pro（7日間無料トライアル）' },
      { label: '転送方式', value: 'ローカルWi-Fi HTTPサーバー' },
      { label: 'クラウドアップロード', value: 'なし（100%ローカル）' },
      { label: 'セキュリティ', value: 'QRウィンドウを閉じると自動停止' },
    ],
    steps: [
      {
        title: 'Macとスマホを同じWi-Fiに接続',
        body: 'iPhone、iPad、Androidデバイスを、Macと同じローカルWi-Fiネットワークに接続します。',
      },
      {
        title: 'ファイルを右クリックして「QRコードで共有」を選択',
        body: 'FinderXがローカルHTTPサーバーを起動し、見やすいQRコードのウィンドウを開きます。',
      },
      {
        title: 'スマホのカメラで読み取り、終わったら閉じる',
        body: 'スマホでリンクをタップすればすぐにダウンロードできます。QRウィンドウを閉じるとサーバーが即座に停止し、ファイルが公開されたままになることはありません。',
      },
    ],
    checklist: [
      'AirDropやメッセージアプリは不要。Androidでも使えます。',
      'ダウンロードページはFinderXで選択した言語に追随します。',
      'ウィンドウを閉じた瞬間にサーバーは自動で停止します。',
    ],
    faqs: [
      {
        q: 'QR Web共有はAndroidスマホでも使えますか？',
        a: 'はい。同じWi-Fiに接続した、カメラとWebブラウザのあるスマホならどれでもQRコードを読み取ってファイルをダウンロードできます。',
      },
      {
        q: 'QRウィンドウを閉じた後もファイルにアクセスできますか？',
        a: 'いいえ。QRウィンドウを閉じると、FinderXはローカル共有サーバーを即座に停止します。',
      },
    ],
  },
  {
    slug: 'enable-finderx-extension-macos-settings',
    category: 'setup',
    badge: '設定 • macOS',
    shortTitle: 'Finder機能拡張を有効化',
    title: 'macOSの設定でFinderXを有効化、メニューが出ないときは',
    excerpt:
      'macOS Ventura、Sonoma、SequoiaでFinderXのFinder同期機能拡張を有効にする手順と、右クリックメニューが表示されないときにFinderを再度開く方法を解説します。',
    readTime: '約2分',
    specPill: 'macOS 13.0以降',
    specs: [
      { label: '設定の場所', value: 'システム設定 → プライバシーとセキュリティ → 機能拡張 → Finder' },
      { label: '互換性', value: 'macOS 13 Ventura 〜 macOS 15 Sequoia' },
      { label: '再起動のショートカット', value: 'Optionキーを押しながらFinderを右クリック → 再度開く' },
      { label: 'アーキテクチャ', value: 'AppleシリコンとIntel' },
    ],
    steps: [
      {
        title: 'インストール後にFinderXを一度起動',
        body: 'アプリケーションフォルダからFinderXを開くと、macOSにFinder同期機能拡張が登録されます。',
      },
      {
        title: 'システム設定でFinderXを有効にする',
        body: 'システム設定 → プライバシーとセキュリティ → 機能拡張 → Finderを開き、FinderXの横のチェックボックスをオンにします。',
      },
      {
        title: '必要に応じてFinderを再度開く',
        body: '右クリックメニューがすぐ表示されない場合は、Optionキーを押しながらDockのFinderアイコンを右クリックし、「再度開く」を選びます。',
      },
    ],
    checklist: [
      'FinderXが/Applicationsにインストールされていることを確認してください。',
      'Finder機能拡張の一覧でFinderXにチェックが入っているか確認してください。',
      'FinderXは1コピーだけにして、機能拡張の重複登録を避けてください。',
    ],
    faqs: [
      {
        q: 'なぜFinderXを手動で有効にする必要があるのですか？',
        a: 'セキュリティのため、macOSではFinder同期機能拡張をシステム設定でユーザーが明示的に承認する必要があります。',
      },
    ],
  },
  {
    slug: 'customize-finder-right-click-menu',
    category: 'setup',
    badge: '設定 • カスタマイズ',
    shortTitle: '右クリックメニューをカスタマイズ',
    title: 'Finderのメニューをカスタマイズ、並べ替え、グループ化',
    excerpt:
      'よく使う操作を最上位に置き、ツールをサブメニューにまとめ、使わない項目を隠して、Macの右クリックメニューを高速で散らからない状態に保てます。',
    readTime: '約3分',
    specPill: 'メニューレイアウト',
    specs: [
      { label: '最上位の項目', value: '順序をカスタマイズ可能' },
      { label: 'サブメニューのグループ化', value: 'FinderXサブメニュー内またはフラット表示' },
      { label: '項目を隠す', value: '操作ごとにオン/オフ' },
      { label: '言語', value: '31言語を内蔵' },
    ],
    steps: [
      {
        title: 'FinderXの設定 → メニューのカスタマイズを開く',
        body: 'アプリケーションまたはメニューバーからFinderXを起動し、メニューのカスタマイズ画面を開きます。',
      },
      {
        title: '操作を並べ替え、グループ化、非表示に',
        body: '毎日使う操作（新規ファイルやターミナルで開くなど）はルートレベルに置き、頻度の低い項目はサブメニューに入れるか隠します。',
      },
    ],
    checklist: [
      '変更はAppグループ経由でFinder同期機能拡張に即座に同期されます。',
      '希望すれば、アプリとメニューの言語をシステムの地域設定とは別に切り替えられます。',
    ],
    faqs: [
      {
        q: 'FinderXのメニュー言語は変更できますか？',
        a: 'はい。FinderXは31言語に対応し、設定で好みの言語を選べます。',
      },
    ],
  },
  {
    slug: 'finderx-vs-context-menu-menuist',
    category: 'setup',
    badge: '比較 • macOS',
    shortTitle: 'FinderXと代替ツールの比較',
    title: 'FinderXとContext Menu、Menuistを比較',
    excerpt:
      'FinderXと他のMac用Finder右クリックツールを比較。ネイティブSwiftのパフォーマンス、App Sandboxのセキュリティ、ローカルQR共有、買い切りのLifetime価格が特長です。',
    readTime: '約4分',
    specPill: '比較',
    specs: [
      { label: '技術スタック', value: '100%ネイティブSwift + Finder同期' },
      { label: 'セキュリティ', value: 'Apple App Sandbox有効' },
      { label: '独自機能', value: 'ローカルWi-Fi QR Web共有を内蔵' },
      { label: '価格', value: '無料の基本機能 + 7日間トライアル + 買い切りLifetime' },
    ],
    steps: [
      {
        title: '重いランタイムなしのネイティブSwift',
        body: 'FinderXはmacOS 13以降向けにSwiftでネイティブに書かれており、AppleシリコンとIntel Macの両方でFinderの応答性を保ちます。',
      },
      {
        title: '日常の操作すべて＋内蔵QR共有',
        body: '新規ファイル、切り取りと移動、パスのコピー、移動/コピー/エイリアス、ターミナルで開くに加え、ローカルWi-FiのQRファイルサーバーも備えています。',
      },
      {
        title: '継続的なサブスクリプションは不要',
        body: '新規ファイルとターミナルで開くはずっと無料。Proの7日間トライアルと、1回だけの買い切りLifetimeアンロックがあります。',
      },
    ],
    checklist: [
      'Apple App Sandbox対応のMac App Store配信。',
      '31言語を標準サポート。',
      '月額サブスクリプションのない買い切り価格。',
    ],
    faqs: [
      {
        q: '購入前にPro機能を試せますか？',
        a: 'はい。新規インストールには、FinderX Proの全機能が使える7日間の無料トライアルが含まれています。',
      },
    ],
  },
  {
    slug: 'create-env-file-mac-finder',
    category: 'files',
    badge: 'テンプレート • 無料',
    shortTitle: '.envファイルを作成',
    title: 'MacのFinderで.envファイルを作成：右クリックだけ、ターミナル不要',
    excerpt:
      'FinderXの設定で.envカスタムテンプレートを一度登録すれば、あとはFinderのどのフォルダでも右クリックで.envファイルを作成できます。ターミナルも、TextEditで.txtとして保存してからリネームする手間も不要です。',
    readTime: '約3分',
    specPill: '.envテンプレート',
    specs: [
      { label: '機能', value: 'カスタムテンプレート' },
      { label: 'ファイル種別', value: '.envや任意のドットファイル' },
      { label: '設定', value: '一度だけ登録' },
      { label: '料金', value: 'ずっと無料' },
    ],
    steps: [
      {
        title: 'FinderXの設定で.envテンプレートを追加',
        body: 'FinderXの設定 → カスタムテンプレートを開き、拡張子に「env」を指定したテンプレートを追加します。API_KEY=のようなプレースホルダーを初期コンテンツに入れておけば、毎回同じ形で作成できます。',
      },
      {
        title: 'プロジェクトフォルダで右クリック',
        body: 'Finderで.envファイルを置きたいプロジェクトフォルダを開き、空白部分を右クリックします。「新規ファイル」サブメニューから、登録した.envテンプレートを選びます。',
      },
      {
        title: 'エディタで実際の値を入力',
        body: '作成された.envファイルをダブルクリックして既定のエディタで開き、実際の値を入力します。ファイルはその場に作られるので、移動やリネームは不要です。',
      },
    ],
    checklist: [
      'システム設定 → プライバシーとセキュリティ → 機能拡張 → Finderで、FinderXを有効にしておく必要があります。',
      'macOSはドットファイルを既定で隠します。FinderでCommand + Shift + .を押すと、作成した.envファイルが表示されます。',
      '本物の秘密情報はバージョン管理に入れないこと。.envファイルはローカルのプロジェクトフォルダに置き、スクリーンショットや公開コミットには含めないでください。',
    ],
    faqs: [
      {
        q: 'Finderで直接.envファイルを作れないのはなぜですか？',
        a: 'Finderには「新規ファイル」コマンドがなく、macOSはドットで始まるファイルを隠します。FinderXのカスタムテンプレートを使えば、右クリックメニューに.env作成の入口ができます。',
      },
      {
        q: '.env.localや.editorconfigのようなドットファイルも作れますか？',
        a: 'はい。カスタムテンプレートは任意の拡張子に対応しているので、.env.localや.editorconfigも同じ方法で作成できます。',
      },
      {
        q: '.envファイルを作ったのにFinderに表示されません。どこにありますか？',
        a: 'プロジェクトフォルダの中にあります。macOSがドットファイルを隠しているだけです。FinderでCommand + Shift + .を押して隠しファイルを表示するか、エディタでフォルダを開いて確認してください。',
      },
    ],
  },
  {
    slug: 'transfer-files-mac-to-android',
    category: 'share',
    badge: 'Pro • ローカルWi-Fi',
    shortTitle: 'MacからAndroidへ転送',
    title: 'MacからAndroidへファイル転送：ケーブル不要、QRコードでダウンロード',
    excerpt:
      'AirDropはAppleデバイス同士でしか使えないため、MacからAndroidスマホへファイルを送るには自分宛てにメールするのが定番でした。FinderXなら、ファイルを右クリックしてAndroidのカメラでQRコードを読み取るだけ。ローカルWi-Fi経由でダウンロードでき、ケーブルもクラウドへのアップロードも、スマホへのアプリインストールも不要です。',
    readTime: '約3分',
    specPill: 'QRコードダウンロード',
    specs: [
      { label: '料金プラン', value: 'FinderX Pro（7日間トライアル）' },
      { label: '転送方式', value: 'ローカルWi-FiのHTTPサーバー' },
      { label: 'Android側のアプリ', value: '不要 — カメラとブラウザだけ' },
      { label: 'クラウドへのアップロード', value: 'なし（完全ローカル）' },
    ],
    steps: [
      {
        title: 'MacとAndroidスマホを同じWi-Fiにつなぐ',
        body: '両方のデバイスを同じローカルWi-Fiネットワークに接続します。ファイルはそのネットワーク内で直接転送されるため、互いに到達できる必要があります。',
      },
      {
        title: 'ファイルを右クリックしてQRコード共有を選ぶ',
        body: 'Finderで送りたいファイルを右クリックし、FinderXのQRコード共有を選びます。FinderXがローカルHTTPサーバーを起動し、QRコードのウィンドウを表示します。',
      },
      {
        title: 'AndroidのカメラでQRコードを読み取る',
        body: 'AndroidのカメラをQRコードに向けて、表示されたリンクをタップします。スマホのブラウザでダウンロードページが開くので、タップしてファイルをダウンロードします。',
      },
      {
        title: 'ダウンロードが終わったらQRウィンドウを閉じる',
        body: 'QRウィンドウを閉じるとローカルサーバーはすぐに停止し、ファイルはネットワークから到達できなくなります。',
      },
    ],
    checklist: [
      'Android側にアプリもアカウントもペアリングも不要です。カメラとブラウザだけで済みます。',
      'クラウドサービスへのアップロードは一切ありません。転送はローカルWi-Fiの中で完結します。',
      'ダウンロードページが開かない場合は、両方のデバイスが同じネットワークにつながっているか確認してください。ゲスト用やオフィスのWi-Fiではデバイス同士が見えないことがあります。',
    ],
    faqs: [
      {
        q: 'Androidへの送信にAirDropが使えないのはなぜですか？',
        a: 'AirDropはAppleデバイス同士専用です。MacからAndroidへ送るには、FinderXのローカルWi-Fi経由QRコードダウンロードのような別の方法が必要です。',
      },
      {
        q: 'Androidスマホに何かインストールする必要がありますか？',
        a: 'いいえ。カメラとWebブラウザがあるAndroidスマホなら、QRコードを読み取ってファイルをダウンロードできます。',
      },
      {
        q: '転送中にファイルがインターネットへアップロードされますか？',
        a: 'されません。FinderXは自宅のWi-Fiネットワーク内のローカルHTTPサーバーからファイルを提供し、QRウィンドウを閉じるとすぐにサーバーが停止します。',
      },
    ],
  },
];


const KO_GUIDES: GuideItem[] = [
  {
    slug: 'create-new-file-finder-mac',
    category: 'files',
    badge: '새 파일 • 무료',
    shortTitle: 'Finder에서 새 파일 만들기',
    title: 'Finder 우클릭 메뉴에서 바로 새 파일 만들기',
    excerpt:
      'macOS Finder의 우클릭 메뉴에서 텍스트(.txt), Markdown(.md), RTF, HTML, JSON, Python, 셸 스크립트, .gitignore 파일을 바로 만들 수 있습니다.',
    readTime: '약 3분',
    specPill: '템플릿 8종 이상',
    specs: [
      { label: '요금', value: '평생 무료' },
      { label: '기본 형식', value: 'TXT, MD, RTF, HTML, JSON, PY, SH, .gitignore' },
      { label: '사용자 템플릿', value: '지원' },
      { label: 'macOS 지원', value: 'macOS 13.0 Ventura 이상' },
    ],
    steps: [
      {
        title: 'Finder 폴더 안에서 우클릭하기',
        body: 'Finder에서 폴더, 데스크탑, 사이드바 위치를 열고 빈 공간이나 기존 항목을 마우스 오른쪽 버튼으로 클릭(또는 Control-클릭)하세요.',
      },
      {
        title: 'FinderX 메뉴에서 새 파일 선택하기',
        body: '새 파일 하위 메뉴에서 텍스트 파일(.txt), Markdown(.md), RTF 문서(.rtf), HTML 파일(.html), JSON 파일(.json), Python 스크립트(.py), 셸 스크립트(.sh), Git Ignore(.gitignore) 중 원하는 형식을 고르세요.',
      },
      {
        title: '나만의 사용자 템플릿 추가하기',
        body: 'FinderX 설정을 열면 프로젝트 전용 보일러플레이트 같은 사용자 파일 템플릿을 등록해 기본 형식과 함께 사용할 수 있습니다.',
      },
    ],
    checklist: [
      '시스템 설정 → 개인정보 보호 및 보안 → 확장 프로그램 → Finder에서 FinderX를 활성화하세요.',
      'macOS App Sandbox가 폴더 접근 권한을 요청하면 허용하세요.',
      'FinderX 설정에서 새 파일을 우클릭 메뉴 최상단에 고정할 수 있습니다.',
    ],
    faqs: [
      {
        q: 'FinderX에서 새 파일을 만드는 건 무료인가요?',
        a: '네. 새 파일 기능은 기본 텍스트, Markdown, 코드, 설정 템플릿을 포함해 구독 없이 평생 무료입니다.',
      },
      {
        q: '데스크탑과 iCloud Drive에서도 되나요?',
        a: '네. FinderX 확장 프로그램을 활성화하면 로컬 폴더, 데스크탑, 외장 드라이브, iCloud Drive 어디에서나 새 파일을 만들 수 있습니다.',
      },
    ],
  },
  {
    slug: 'create-markdown-python-scripts-finder',
    category: 'files',
    badge: '템플릿 • 무료',
    shortTitle: 'Markdown 및 코드 템플릿',
    title: 'Finder에서 Markdown, Python 파일 바로 만들기',
    excerpt:
      '빈 .md, .py, .sh, .html, .json 파일을 만들려고 편집기를 열 필요가 없습니다. 지금 보고 있는 폴더에서 바로 편집 가능한 파일을 생성하세요.',
    readTime: '약 3분',
    specPill: '개발용 템플릿',
    specs: [
      { label: '코드 형식', value: '.py, .sh, .html, .json, .gitignore' },
      { label: '문서 형식', value: '.md, .txt, .rtf' },
      { label: '사용자 보일러플레이트', value: '지원' },
      { label: '요금', value: '무료' },
    ],
    steps: [
      {
        title: 'Finder에서 대상 프로젝트 폴더 열기',
        body: '터미널로 전환하지 않고 저장소, 메모 폴더, 스크립트 디렉토리를 Finder에서 여세요.',
      },
      {
        title: '스크립트나 문서 형식 고르기',
        body: '우클릭 후 Markdown(.md), Python 스크립트(.py), 셸 스크립트(.sh), HTML 파일(.html), JSON 파일(.json) 또는 .gitignore를 선택하세요.',
      },
      {
        title: '기본 앱에서 바로 편집하기',
        body: '새로 만든 .md, .py, .sh, .html, .json 파일을 더블클릭해 편집하거나, FinderX에서 폴더를 터미널로 바로 열어 스크립트를 실행하세요.',
      },
    ],
    checklist: [
      '자주 쓰는 형식은 FinderX 설정에서 활성화해 두세요.',
      '반복 사용하는 설정 파일이나 README 머리글은 사용자 템플릿으로 추가하세요.',
      'Apple Silicon과 Intel Mac 모두 네이티브로 동작합니다.',
    ],
    faqs: [
      {
        q: '.gitignore 같은 숨김 파일도 만들 수 있나요?',
        a: '네. Git Ignore(.gitignore)가 새 파일 하위 메뉴에 기본 템플릿으로 포함되어 있습니다.',
      },
    ],
  },
  {
    slug: 'open-terminal-from-finder',
    category: 'dev',
    badge: '개발자 • 무료',
    shortTitle: '터미널에서 열기',
    title: 'Finder 폴더를 클릭 한 번으로 터미널에서 열기',
    excerpt:
      'Finder의 어떤 폴더에서든 해당 폴더를 작업 디렉토리로 macOS 터미널을 바로 열 수 있습니다. 폴더를 드래그하거나 cd 명령을 입력할 필요가 없습니다.',
    readTime: '약 3분',
    specPill: '터미널',
    specs: [
      { label: '터미널', value: '평생 무료' },
      { label: '작업 디렉토리', value: '현재 Finder 폴더' },
      { label: '경로 처리', value: '공백 및 유니코드 이름도 안전' },
      { label: '아키텍처', value: '유니버설 바이너리' },
    ],
    steps: [
      {
        title: '들어가고 싶은 폴더 안에서 우클릭하기',
        body: 'Finder에서 폴더를 열고 빈 공간이나 하위 폴더를 우클릭하세요.',
      },
      {
        title: '터미널에서 열기 선택하기',
        body: 'FinderX가 해당 폴더 경로로 macOS 터미널을 바로 실행하므로 git, 빌드, 스크립트 명령을 즉시 실행할 수 있습니다.',
      },
    ],
    checklist: [
      '터미널에서 열기는 FinderX에서 평생 무료입니다.',
      'cd 명령을 입력하거나 폴더를 터미널로 드래그할 필요가 없습니다.',
      '공백이나 유니코드 문자가 포함된 폴더 이름에서도 동작합니다.',
    ],
    faqs: [
      {
        q: '터미널에서 열기는 무료인가요?',
        a: '네. 구독이나 시간 제한 없이 FinderX 무료 기본 기능에 포함되어 있습니다.',
      },
    ],
  },
  {
    slug: 'custom-file-templates-finder-mac',
    category: 'files',
    badge: '템플릿 • 사용자 지정',
    shortTitle: '사용자 파일 템플릿',
    title: 'Finder 우클릭 메뉴에 사용자 템플릿 추가하기',
    excerpt:
      '기본 형식을 넘어 Swift 파일, 설정 파일, README 머리글, 시작 스크립트 같은 나만의 파일 템플릿을 FinderX에 추가할 수 있습니다.',
    readTime: '약 3분',
    specPill: '사용자 템플릿',
    specs: [
      { label: '기본 형식', value: 'TXT, MD, Swift, RTF, HTML, JSON, PY, SH, .gitignore' },
      { label: '사용자 템플릿', value: '설정에서 추가 지원' },
      { label: '동기화', value: 'App Groups로 즉시 반영' },
      { label: 'macOS', value: 'macOS 13.0 Ventura 이상' },
    ],
    steps: [
      {
        title: 'FinderX 설정 → 사용자 템플릿 열기',
        body: 'FinderX를 실행하고 원하는 파일 확장자와 시작 내용으로 새 템플릿을 추가하세요.',
      },
      {
        title: '어떤 Finder 폴더에서든 클릭 한 번으로 생성',
        body: 'Finder에서 우클릭해 새 파일 메뉴를 열고 사용자 템플릿을 선택하면 바로 사용할 수 있는 파일이 생성됩니다.',
      },
    ],
    checklist: [
      '반복되는 README 머리글, Swift 파일, 설정 템플릿에 안성맞춤입니다.',
      '변경 사항은 Finder 우클릭 메뉴에 즉시 반영됩니다.',
    ],
    faqs: [
      {
        q: 'Swift나 사용자 확장자 파일도 만들 수 있나요?',
        a: '네. 기본 템플릿을 사용하거나 FinderX 설정에서 직접 확장자를 지정한 사용자 템플릿을 만들 수 있습니다.',
      },
    ],
  },
  {
    slug: 'custom-shell-commands-finder-menu',
    category: 'dev',
    badge: 'Pro • 자동화',
    shortTitle: '사용자 셸 명령어',
    title: 'Finder 단축 메뉴에서 셸 스크립트 실행하기',
    excerpt:
      '반복되는 터미널 한 줄 명령을 FinderX 사용자 명령어로 만들어 Finder 단축 메뉴에서 클릭 한 번으로 실행하세요.',
    readTime: '약 4분',
    specPill: '셸 스크립트',
    specs: [
      { label: '요금제', value: 'FinderX Pro(7일 무료 체험)' },
      { label: '실행 방식', value: 'Finder 우클릭에서 바로 실행' },
      { label: '활용 사례', value: 'Git 상태 확인, 압축, 정리, 빌드 스크립트' },
      { label: '샌드박스', value: 'macOS App Sandbox' },
    ],
    steps: [
      {
        title: 'FinderX 설정 → 사용자 명령어 열기',
        body: '새 명령어 항목을 만들고 알기 쉬운 메뉴 이름을 정한 뒤 셸 스크립트를 입력하세요.',
      },
      {
        title: '어떤 Finder 폴더에서든 실행하기',
        body: 'Finder에서 우클릭하고 사용자 명령어를 선택하면 선택한 파일이나 현재 디렉토리에 대해 실행됩니다.',
      },
    ],
    checklist: [
      '셸 명령어는 먼저 터미널에서 예상대로 동작하는지 테스트하세요.',
      '7일 무료 Pro 체험과 평생 이용권에 포함됩니다.',
    ],
    faqs: [
      {
        q: '사용자 명령어를 쓰려면 구독이 필요한가요?',
        a: '아니요. FinderX Pro는 일회성 평생 구매이며, 7일 무료 체험 기간에도 사용자 명령어를 테스트할 수 있습니다.',
      },
    ],
  },
  {
    slug: 'cut-and-paste-files-mac-finder',
    category: 'workflow',
    badge: 'Pro • 파일 워크플로',
    shortTitle: 'Mac에서 오려두기와 붙여넣기',
    title: 'Mac Finder에서 Windows식 오려두기와 붙여넣기',
    excerpt:
      'Option+Command+V를 외우지 않아도 macOS Finder 우클릭 메뉴에서 익숙한 오려두기와 붙여넣기를 바로 사용할 수 있습니다.',
    readTime: '약 3분',
    specPill: '오려두기 및 붙여넣기',
    specs: [
      { label: '요금제', value: 'FinderX Pro(7일 무료 체험)' },
      { label: '동작', value: '우클릭 메뉴의 오려두기 및 붙여넣기' },
      { label: '적용 범위', value: '파일과 폴더' },
      { label: 'macOS', value: 'macOS 13.0 Ventura 이상' },
    ],
    steps: [
      {
        title: '이동할 파일이나 폴더를 우클릭하기',
        body: '먼저 복사하는 대신 FinderX 단축 메뉴에서 오려두기를 선택하세요.',
      },
      {
        title: '대상 폴더로 이동해 붙여넣기',
        body: '대상 폴더 안에서 우클릭하고 붙여넣기를 클릭하면 항목이 깔끔하게 이동합니다.',
      },
    ],
    checklist: [
      '우클릭 오려두기와 붙여넣기가 그리운 Windows 전환 사용자에게 좋습니다.',
      '로컬 폴더, 데스크탑, 외장 드라이브에서 모두 동작합니다.',
    ],
    faqs: [
      {
        q: 'FinderX의 오려두기/붙여넣기는 macOS의 복사+이동과 뭐가 다른가요?',
        a: 'macOS Finder는 붙여넣을 때 Option 키를 눌러야만 여기로 항목 이동이 나타납니다. FinderX는 오려두기와 붙여넣기 항목을 우클릭 메뉴에 직접 제공합니다.',
      },
    ],
  },
  {
    slug: 'move-copy-create-alias-icloud-finder',
    category: 'workflow',
    badge: 'Pro • 빠른 동작',
    shortTitle: '이동, 복사 및 가리개',
    title: '파일을 즐겨찾는 폴더로 이동, 복사, 가리개 만들기',
    excerpt:
      '여러 Finder 창 사이를 드래그하지 않고 파일을 즐겨찾는 폴더나 iCloud Drive로 한 번에 보내거나 가리개를 만들 수 있습니다.',
    readTime: '약 3분',
    specPill: '이동 / 복사 / 가리개',
    specs: [
      { label: '요금제', value: 'FinderX Pro(7일 무료 체험)' },
      { label: '동작', value: '다음으로 이동, 다음으로 복사, 가리개 만들기' },
      { label: 'iCloud Drive', value: '기본 빠른 대상 내장' },
      { label: '즐겨찾기', value: '사용자 대상 폴더 지정 가능' },
    ],
    steps: [
      {
        title: '설정에서 즐겨찾는 대상 폴더 구성하기',
        body: '자주 정리하는 폴더(다운로드, 프로젝트, 보관함)를 iCloud Drive와 함께 추가하세요.',
      },
      {
        title: '파일을 우클릭하고 이동, 복사, 가리개 만들기 선택하기',
        body: '하위 메뉴에서 대상 폴더를 고르면 FinderX가 즉시 전송을 처리합니다.',
      },
    ],
    checklist: [
      '다운로드와 데스크탑의 어수선함을 정리하는 데 이상적입니다.',
      '로그인되어 있으면 iCloud Drive가 자동으로 감지됩니다.',
    ],
    faqs: [
      {
        q: '이동과 복사에 표시되는 폴더를 바꿀 수 있나요?',
        a: '네. FinderX 설정에서 즐겨찾는 대상 폴더를 관리할 수 있습니다.',
      },
    ],
  },
  {
    slug: 'copy-file-path-posix-url-mac',
    category: 'share',
    badge: 'Pro • 경로 도구',
    shortTitle: '경로 복사(POSIX / URL / HFS)',
    title: '파일 경로를 POSIX, URL, HFS, 이스케이프 형식으로 복사',
    excerpt:
      'Finder에서 Unix/POSIX, 파일 URL, HFS, 셸 이스케이프 형식 또는 파일 이름만으로 정확한 파일과 폴더 경로를 복사하세요.',
    readTime: '약 3분',
    specPill: '다중 형식 경로',
    specs: [
      { label: '요금제', value: 'FinderX Pro(7일 무료 체험)' },
      { label: '형식', value: 'POSIX/Unix, HFS, URL, 이스케이프, 파일 이름' },
      { label: '다중 선택', value: '지원' },
      { label: '클립보드', value: '즉시 복사 + HUD 피드백' },
    ],
    steps: [
      {
        title: '파일이나 폴더를 하나 이상 우클릭하기',
        body: '터미널, 스크립트, 이메일, 문서에서 경로가 필요한 항목을 선택하세요.',
      },
      {
        title: '경로 복사 메뉴에서 형식 고르기',
        body: '표준 POSIX 경로, 셸 이스케이프 경로, file:// URL, HFS 경로, 파일 이름 중에서 선택하세요.',
      },
    ],
    checklist: [
      '공백이 있는 경로를 터미널 명령에 붙여넣을 때는 이스케이프 경로를 사용하세요.',
      '문서나 브라우저에서 로컬 파일을 연결할 때는 파일 URL을 사용하세요.',
    ],
    faqs: [
      {
        q: '경로가 복사되면 확인 표시가 뜨나요?',
        a: '네. 복사된 경로를 확인해 주는 깔끔한 HUD 알림이 표시됩니다.',
      },
    ],
  },
  {
    slug: 'share-files-mac-to-phone-qr-code',
    category: 'share',
    badge: 'Pro • 로컬 Wi-Fi',
    shortTitle: 'QR 코드로 휴대폰에 공유',
    title: 'QR 코드로 Mac 파일을 iPhone에 공유하기',
    excerpt:
      'Mac Wi-Fi에서 로컬 HTTP 파일 서버를 즉시 시작하고 휴대폰으로 QR 코드를 스캔해 다운로드하세요. 클라우드 업로드가 전혀 없고 창을 닫으면 자동으로 중지됩니다.',
    readTime: '약 3분',
    specPill: '로컬 Wi-Fi QR',
    specs: [
      { label: '요금제', value: 'FinderX Pro(7일 무료 체험)' },
      { label: '전송 방식', value: '로컬 Wi-Fi HTTP 서버' },
      { label: '클라우드 업로드', value: '없음(100% 로컬)' },
      { label: '보안', value: 'QR 창을 닫으면 자동 중지' },
    ],
    steps: [
      {
        title: 'Mac과 휴대폰이 같은 Wi-Fi에 있는지 확인하기',
        body: 'iPhone, iPad 또는 Android 기기를 Mac과 같은 로컬 Wi-Fi 네트워크에 연결하세요.',
      },
      {
        title: '파일을 우클릭하고 QR 코드로 공유 선택하기',
        body: 'FinderX가 로컬 HTTP 서버를 시작하고 깔끔한 QR 코드 창을 엽니다.',
      },
      {
        title: '휴대폰 카메라로 스캔하고 끝나면 닫기',
        body: '휴대폰에서 링크를 탭하면 바로 다운로드됩니다. QR 창을 닫으면 서버가 즉시 중지되어 파일이 노출된 채로 남지 않습니다.',
      },
    ],
    checklist: [
      'AirDrop이나 메신저 앱이 필요 없습니다. Android에서도 동작합니다.',
      '웹 안내 페이지는 선택한 FinderX 언어를 따릅니다.',
      '창을 닫는 순간 서버가 자동으로 종료됩니다.',
    ],
    faqs: [
      {
        q: 'QR 웹 공유가 Android 휴대폰에서도 되나요?',
        a: '네. 같은 Wi-Fi에 연결된 카메라와 웹 브라우저가 있는 휴대폰이라면 QR 코드를 스캔해 파일을 다운로드할 수 있습니다.',
      },
      {
        q: 'QR 창을 닫은 뒤에도 파일에 접근할 수 있나요?',
        a: '아니요. QR 창을 닫는 즉시 FinderX가 로컬 공유 서버를 중지합니다.',
      },
    ],
  },
  {
    slug: 'enable-finderx-extension-macos-settings',
    category: 'setup',
    badge: '설정 • macOS',
    shortTitle: 'Finder 확장 프로그램 활성화',
    title: 'macOS 설정에서 FinderX 활성화, 메뉴가 안 보일 때',
    excerpt:
      'macOS Ventura, Sonoma, Sequoia에서 FinderX Finder 동기화 확장 프로그램을 활성화하는 단계별 안내와, 우클릭 메뉴가 나타나지 않을 때 Finder를 재시작하는 방법입니다.',
    readTime: '약 2분',
    specPill: 'macOS 13.0 이상',
    specs: [
      { label: '설정 경로', value: '시스템 설정 → 개인정보 보호 및 보안 → 확장 프로그램 → Finder' },
      { label: '호환성', value: 'macOS 13 Ventura – macOS 15 Sequoia' },
      { label: '재시작 단축 방법', value: 'Option + Finder 우클릭 → 재실행' },
      { label: '아키텍처', value: 'Apple Silicon 및 Intel' },
    ],
    steps: [
      {
        title: '설치 후 FinderX를 한 번 실행하기',
        body: '응용 프로그램 폴더에서 FinderX를 열면 macOS에 Finder 동기화 확장 프로그램이 등록됩니다.',
      },
      {
        title: '시스템 설정에서 FinderX 활성화하기',
        body: '시스템 설정 → 개인정보 보호 및 보안 → 확장 프로그램 → Finder로 이동해 FinderX 옆의 체크상자를 선택하세요.',
      },
      {
        title: '필요하면 Finder 재실행하기',
        body: '우클릭 메뉴가 바로 나타나지 않으면 Option 키를 누른 채 Dock의 Finder 아이콘을 우클릭하고 재실행을 선택하세요.',
      },
    ],
    checklist: [
      'FinderX가 응용 프로그램 폴더에 설치되어 있는지 확인하세요.',
      'Finder 확장 프로그램 목록에서 FinderX가 체크되어 있는지 확인하세요.',
      '확장 프로그램이 중복 등록되지 않도록 FinderX는 한 개만 두세요.',
    ],
    faqs: [
      {
        q: 'FinderX를 왜 직접 활성화해야 하나요?',
        a: '보안상의 이유로 macOS는 Finder 동기화 확장 프로그램을 시스템 설정에서 사용자가 직접 승인하도록 요구합니다.',
      },
    ],
  },
  {
    slug: 'customize-finder-right-click-menu',
    category: 'setup',
    badge: '설정 • 사용자화',
    shortTitle: '단축 메뉴 사용자화',
    title: 'Finder 메뉴 순서 바꾸기, 그룹화, 사용자화하기',
    excerpt:
      '최상위 동작을 고르고 도구를 하위 메뉴로 묶고 쓰지 않는 항목은 숨겨서 Mac 우클릭 메뉴를 빠르고 깔끔하게 유지하세요.',
    readTime: '약 3분',
    specPill: '메뉴 레이아웃',
    specs: [
      { label: '최상위 항목', value: '순서 사용자 지정 가능' },
      { label: '하위 메뉴 그룹화', value: 'FinderX 하위 메뉴 또는 평면 배치' },
      { label: '항목 숨기기', value: '동작별 토글' },
      { label: '언어', value: '31개 언어 내장' },
    ],
    steps: [
      {
        title: 'FinderX 설정 → 메뉴 사용자화 열기',
        body: '응용 프로그램이나 메뉴 막대에서 FinderX를 실행하고 메뉴 사용자화 화면을 여세요.',
      },
      {
        title: '동작 순서 변경, 그룹화, 숨기기',
        body: '매일 쓰는 동작(새 파일, 터미널에서 열기 등)은 최상위에 두고, 덜 쓰는 항목은 하위 메뉴로 넣거나 숨기세요.',
      },
    ],
    checklist: [
      '변경 사항은 App Groups를 통해 Finder 동기화 확장 프로그램에 즉시 동기화됩니다.',
      '원하면 앱과 메뉴 언어를 시스템 로캘과 별개로 전환할 수 있습니다.',
    ],
    faqs: [
      {
        q: 'FinderX 메뉴 언어를 바꿀 수 있나요?',
        a: '네. FinderX는 31개 언어를 지원하며 설정에서 원하는 언어를 선택할 수 있습니다.',
      },
    ],
  },
  {
    slug: 'finderx-vs-context-menu-menuist',
    category: 'setup',
    badge: '비교 • macOS',
    shortTitle: 'FinderX와 대안 비교',
    title: 'FinderX와 Context Menu, Menuist 비교하기',
    excerpt:
      'FinderX를 다른 Mac Finder 우클릭 도구와 비교합니다. 네이티브 Swift 성능, App Sandbox 보안, 로컬 QR 공유, 일회성 평생 요금이 특징입니다.',
    readTime: '약 4분',
    specPill: '비교',
    specs: [
      { label: '기술 스택', value: '100% 네이티브 Swift + Finder 동기화' },
      { label: '보안', value: 'Apple App Sandbox 활성화' },
      { label: '고유 기능', value: '로컬 Wi-Fi QR 웹 공유 내장' },
      { label: '요금', value: '무료 기본 기능 + 7일 체험 + 일회성 평생 이용' },
    ],
    steps: [
      {
        title: '무거운 런타임 없는 네이티브 Swift',
        body: 'FinderX는 macOS 13 이상을 위해 Swift로 네이티브하게 작성되어 Apple Silicon과 Intel Mac 모두에서 Finder 반응 속도를 유지합니다.',
      },
      {
        title: '일상 동작 전부 + 내장 QR 공유',
        body: '새 파일, 오려두기와 이동, 경로 복사, 이동/복사/가리개, 터미널에서 열기에 더해 로컬 Wi-Fi QR 파일 서버까지 포함합니다.',
      },
      {
        title: '반복 구독료 없음',
        body: '새 파일과 터미널에서 열기는 평생 무료이고, Pro 7일 무료 체험과 일회성 평생 잠금 해제가 제공됩니다.',
      },
    ],
    checklist: [
      'Apple App Sandbox를 적용한 Mac App Store 배포.',
      '31개 언어를 기본 지원합니다.',
      '월 구독 없는 일회성 구매.',
    ],
    faqs: [
      {
        q: '구매 전에 Pro 기능을 써 볼 수 있나요?',
        a: '네. 모든 신규 설치에는 FinderX Pro 전체 기능을 쓸 수 있는 7일 무료 체험이 포함됩니다.',
      },
    ],
  },
  {
    slug: 'create-env-file-mac-finder',
    category: 'files',
    badge: '템플릿 • 무료',
    shortTitle: '.env 파일 만들기',
    title: 'Mac Finder에서 .env 파일 만들기: 오른쪽 클릭만으로, 터미널 없이',
    excerpt:
      'FinderX 설정에서 .env 사용자 지정 템플릿을 한 번만 등록하면, 이후에는 어떤 Finder 폴더에서든 오른쪽 클릭으로 프로젝트 폴더에 바로 .env 파일을 만들 수 있습니다. 터미널도, TextEdit에 .txt로 저장한 뒤 이름을 바꾸는 방법도 필요 없습니다.',
    readTime: '약 3분',
    specPill: '.env 템플릿',
    specs: [
      { label: '기능', value: '사용자 지정 템플릿' },
      { label: '파일 형식', value: '.env 및 모든 도트파일' },
      { label: '설정', value: '한 번만 등록' },
      { label: '요금', value: '무료' },
    ],
    steps: [
      {
        title: 'FinderX 설정에서 .env 템플릿 추가',
        body: 'FinderX 설정 → 사용자 지정 템플릿을 열고 확장자에 "env"를 지정한 템플릿을 추가합니다. API_KEY= 같은 자리 표시자를 초기 내용에 넣어 두면 매번 같은 형태로 만들 수 있습니다.',
      },
      {
        title: '프로젝트 폴더에서 오른쪽 클릭',
        body: 'Finder에서 .env 파일을 둘 프로젝트 폴더를 열고 빈 공간을 오른쪽 클릭합니다. "새 파일" 하위 메뉴에서 등록한 .env 템플릿을 선택합니다.',
      },
      {
        title: '편집기에서 실제 값 입력',
        body: '새로 만든 .env 파일을 더블 클릭해 기본 편집기로 열고 실제 값을 입력합니다. 파일이 그 자리에 바로 만들어지므로 이동하거나 이름을 바꿀 필요가 없습니다.',
      },
    ],
    checklist: [
      '시스템 설정 → 개인정보 보호 및 보안 → 확장 프로그램 → Finder에서 FinderX를 활성화해야 합니다.',
      'macOS는 도트파일을 기본적으로 숨깁니다. Finder에서 Command + Shift + .를 누르면 만든 .env 파일이 표시됩니다.',
      '진짜 비밀 값은 버전 관리에 넣지 마세요. .env 파일은 로컬 프로젝트 폴더에만 두고 스크린샷이나 공개 커밋에 포함하지 마세요.',
    ],
    faqs: [
      {
        q: 'Finder에서 바로 .env 파일을 만들 수 없는 이유는 무엇인가요?',
        a: 'Finder에는 "새 파일" 명령이 없고, macOS는 점으로 시작하는 파일을 숨깁니다. FinderX 사용자 지정 템플릿을 사용하면 오른쪽 클릭 메뉴에 .env 만들기 항목이 생깁니다.',
      },
      {
        q: '.env.local이나 .editorconfig 같은 도트파일도 만들 수 있나요?',
        a: '네. 사용자 지정 템플릿은 모든 확장자를 지원하므로 .env.local, .editorconfig도 같은 방법으로 만들 수 있습니다.',
      },
      {
        q: '.env 파일을 만들었는데 Finder에 보이지 않습니다. 어디에 있나요?',
        a: '프로젝트 폴더 안에 있습니다. macOS가 도트파일을 숨기고 있을 뿐입니다. Finder에서 Command + Shift + .를 눌러 숨긴 파일을 표시하거나 편집기에서 폴더를 열어 확인하세요.',
      },
    ],
  },
  {
    slug: 'transfer-files-mac-to-android',
    category: 'share',
    badge: 'Pro • 로컬 Wi-Fi',
    shortTitle: 'Mac에서 Android로 전송',
    title: 'Mac에서 Android로 파일 전송: 케이블 없이 QR 코드 다운로드',
    excerpt:
      'AirDrop은 Apple 기기끼리만 되기 때문에 Mac에서 Android 휴대폰으로 파일을 보내려면 보통 자기 자신에게 메일을 보내야 합니다. FinderX에서는 파일을 우클릭하고 Android 카메라로 QR 코드를 스캔하면 로컬 Wi-Fi로 바로 다운로드됩니다. 케이블도, 클라우드 업로드도, 휴대폰에 설치할 앱도 필요 없습니다.',
    readTime: '3분 읽기',
    specPill: 'QR 코드 다운로드',
    specs: [
      { label: '요금제', value: 'FinderX Pro (7일 체험)' },
      { label: '전송 방식', value: '로컬 Wi-Fi HTTP 서버' },
      { label: 'Android 앱 필요 여부', value: '불필요 — 카메라 + 브라우저' },
      { label: '클라우드 업로드', value: '없음 (100% 로컬)' },
    ],
    steps: [
      {
        title: 'Mac과 Android 휴대폰을 같은 Wi-Fi에 연결',
        body: '두 기기를 같은 로컬 Wi-Fi 네트워크에 연결하세요. 파일이 그 네트워크 안에서 직접 전송되므로 서로 접근할 수 있어야 합니다.',
      },
      {
        title: '파일을 우클릭하고 QR 코드 공유 선택',
        body: 'Finder에서 보낼 파일을 우클릭하고 FinderX QR 코드 공유를 선택하세요. FinderX가 로컬 HTTP 서버를 시작하고 QR 코드 창을 표시합니다.',
      },
      {
        title: 'Android 카메라로 QR 코드 스캔',
        body: 'Android 카메라를 QR 코드에 대고 나타나는 링크를 탭하세요. 휴대폰 브라우저에 다운로드 페이지가 열리면 탭해서 파일을 다운로드합니다.',
      },
      {
        title: '다운로드가 끝나면 QR 창 닫기',
        body: 'QR 창을 닫으면 로컬 서버가 즉시 중지되어 네트워크에서 파일에 더 이상 접근할 수 없습니다.',
      },
    ],
    checklist: [
      'Android 쪽에 앱, 계정, 페어링이 전혀 필요 없습니다. 카메라와 브라우저면 충분합니다.',
      '클라우드 서비스로 업로드되는 것은 없습니다. 전송은 로컬 Wi-Fi 안에서 끝납니다.',
      '다운로드 페이지가 열리지 않으면 두 기기가 같은 네트워크에 있는지 확인하세요. 게스트나 사무실 Wi-Fi는 기기끼리 서로 보이지 않게 막는 경우가 있습니다.',
    ],
    faqs: [
      {
        q: 'Android로 파일을 보낼 때 AirDrop을 쓸 수 없는 이유는 무엇인가요?',
        a: 'AirDrop은 Apple 기기끼리만 작동합니다. Mac에서 Android로 보내려면 FinderX의 로컬 Wi-Fi QR 코드 다운로드 같은 다른 방법이 필요합니다.',
      },
      {
        q: 'Android 휴대폰에 무언가를 설치해야 하나요?',
        a: '아니요. 카메라와 웹 브라우저가 있는 Android 휴대폰이면 QR 코드를 스캔해 파일을 다운로드할 수 있습니다.',
      },
      {
        q: '전송 중에 파일이 인터넷으로 업로드되나요?',
        a: '아니요. FinderX는 집 Wi-Fi 네트워크 안의 로컬 HTTP 서버로 파일을 제공하며, QR 창을 닫으면 서버가 즉시 중지됩니다.',
      },
    ],
  },
];


const ES_GUIDES: GuideItem[] = [
  {
    slug: 'create-new-file-finder-mac',
    category: 'files',
    badge: 'Archivo nuevo • Gratis',
    shortTitle: 'Crear archivos en Finder',
    title: 'Crear un archivo nuevo desde el menú contextual',
    excerpt:
      'Añade archivos de texto (.txt), Markdown (.md), RTF, HTML, JSON, Python, scripts de shell y .gitignore directamente al menú contextual de Finder en macOS.',
    readTime: '3 min de lectura',
    specPill: 'Más de 8 plantillas',
    specs: [
      { label: 'Precio', value: 'Gratis para siempre' },
      { label: 'Formatos incluidos', value: 'TXT, MD, RTF, HTML, JSON, PY, SH, .gitignore' },
      { label: 'Plantillas personalizadas', value: 'Compatibles' },
      { label: 'Compatibilidad', value: 'macOS 13.0 Ventura o posterior' },
    ],
    steps: [
      {
        title: 'Haz clic con el botón derecho en una carpeta de Finder',
        body: 'Ve a cualquier carpeta, al Escritorio o a una ubicación de la barra lateral en Finder y haz clic con el botón derecho (o con la tecla Control) en una zona vacía o en un ítem existente.',
      },
      {
        title: 'Elige Archivo nuevo en el menú de FinderX',
        body: 'Pasa el cursor sobre el submenú Archivo nuevo y elige Archivo de texto (.txt), Markdown (.md), Documento RTF (.rtf), Archivo HTML (.html), Archivo JSON (.json), Script de Python (.py), Script de shell (.sh) o Git Ignore (.gitignore).',
      },
      {
        title: 'Añade tus propias plantillas de archivo',
        body: 'Abre los ajustes de FinderX para registrar plantillas personalizadas y que tus textos base de proyecto aparezcan junto a los formatos incluidos.',
      },
    ],
    checklist: [
      'Activa FinderX en Ajustes del Sistema → Privacidad y seguridad → Extensiones → Finder.',
      'Concede acceso a la carpeta si el App Sandbox de macOS lo solicita.',
      'Usa los ajustes de FinderX para fijar Archivo nuevo en el primer nivel del menú contextual.',
    ],
    faqs: [
      {
        q: '¿Crear archivos nuevos con FinderX es gratis?',
        a: 'Sí. Archivo nuevo (incluidas las plantillas de texto, Markdown, código y configuración) es gratis para siempre y no requiere suscripción.',
      },
      {
        q: '¿Funciona en el Escritorio y en iCloud Drive?',
        a: 'Sí. Una vez activada la extensión de FinderX, Archivo nuevo funciona en carpetas locales, el Escritorio, discos externos e iCloud Drive.',
      },
    ],
  },
  {
    slug: 'create-markdown-python-scripts-finder',
    category: 'files',
    badge: 'Plantillas • Gratis',
    shortTitle: 'Plantillas Markdown y de código',
    title: 'Crea archivos Markdown y Python desde Finder',
    excerpt:
      'Olvídate de abrir un editor solo para crear un .md, .py, .sh, .html o .json en blanco: genera archivos listos para editar justo donde estás navegando.',
    readTime: '3 min de lectura',
    specPill: 'Plantillas de código',
    specs: [
      { label: 'Formatos de código', value: '.py, .sh, .html, .json, .gitignore' },
      { label: 'Formatos de documento', value: '.md, .txt, .rtf' },
      { label: 'Textos base personalizados', value: 'Compatibles' },
      { label: 'Precio', value: 'Gratis' },
    ],
    steps: [
      {
        title: 'Abre la carpeta del proyecto en Finder',
        body: 'Navega hasta tu repositorio, tu carpeta de notas o tu directorio de scripts en Finder, sin cambiar a Terminal.',
      },
      {
        title: 'Elige el formato de script o documento',
        body: 'Haz clic con el botón derecho y selecciona Markdown (.md), Script de Python (.py), Script de shell (.sh), Archivo HTML (.html), Archivo JSON (.json) o .gitignore.',
      },
      {
        title: 'Edítalo al instante en tu app por omisión',
        body: 'Haz doble clic en el archivo .md, .py, .sh, .html o .json recién creado, o abre la carpeta en Terminal desde FinderX para ejecutar tu script.',
      },
    ],
    checklist: [
      'Mantén activados tus formatos más usados en los ajustes de FinderX.',
      'Añade plantillas personalizadas para configuraciones o encabezados de README recurrentes.',
      'Funciona de forma nativa en Mac con Apple silicon y con Intel.',
    ],
    faqs: [
      {
        q: '¿Puedo crear archivos ocultos como .gitignore?',
        a: 'Sí. Git Ignore (.gitignore) está incluido como plantilla en el submenú Archivo nuevo.',
      },
    ],
  },
  {
    slug: 'open-terminal-from-finder',
    category: 'dev',
    badge: 'Desarrolladores • Gratis',
    shortTitle: 'Abrir en Terminal',
    title: 'Abre una carpeta de Finder en Terminal con un clic',
    excerpt:
      'Salta directamente desde cualquier carpeta de Finder a Terminal de macOS en ese directorio exacto: olvídate de arrastrar carpetas o escribir comandos cd.',
    readTime: '3 min de lectura',
    specPill: 'Terminal',
    specs: [
      { label: 'Terminal', value: 'Gratis para siempre' },
      { label: 'Directorio de trabajo', value: 'La carpeta actual de Finder' },
      { label: 'Rutas', value: 'Seguro con espacios y Unicode' },
      { label: 'Arquitectura', value: 'Binario universal' },
    ],
    steps: [
      {
        title: 'Haz clic con el botón derecho dentro de la carpeta',
        body: 'Abre cualquier carpeta en Finder y haz clic con el botón derecho en un espacio vacío o en una subcarpeta.',
      },
      {
        title: 'Selecciona Abrir en Terminal',
        body: 'FinderX abre Terminal de macOS directamente en la ruta de esa carpeta para que ejecutes comandos de git, compilación o scripts al momento.',
      },
    ],
    checklist: [
      'Abrir en Terminal es gratis para siempre en FinderX.',
      'Sin comandos cd manuales ni arrastrar carpetas a Terminal.',
      'Funciona incluso con nombres de carpeta con espacios o caracteres Unicode.',
    ],
    faqs: [
      {
        q: '¿Abrir en Terminal es gratis?',
        a: 'Sí. Abrir en Terminal forma parte de las funciones esenciales gratuitas de FinderX, sin suscripción ni límite de tiempo.',
      },
    ],
  },
  {
    slug: 'custom-file-templates-finder-mac',
    category: 'files',
    badge: 'Plantillas • Personalizadas',
    shortTitle: 'Plantillas de archivo personalizadas',
    title: 'Plantillas personalizadas para el menú de Finder',
    excerpt:
      'Ve más allá de los formatos incluidos añadiendo tus propias plantillas (Swift, archivos de configuración, encabezados de README o scripts iniciales) a FinderX.',
    readTime: '3 min de lectura',
    specPill: 'Plantillas personalizadas',
    specs: [
      { label: 'Formatos incluidos', value: 'TXT, MD, Swift, RTF, HTML, JSON, PY, SH, .gitignore' },
      { label: 'Plantillas personalizadas', value: 'Compatibles desde Ajustes' },
      { label: 'Sincronización', value: 'Instantánea mediante App Groups' },
      { label: 'macOS', value: '13.0 Ventura o posterior' },
    ],
    steps: [
      {
        title: 'Abre Ajustes de FinderX → Plantillas personalizadas',
        body: 'Inicia FinderX y añade una plantilla nueva con la extensión de archivo y el contenido inicial que prefieras.',
      },
      {
        title: 'Crea desde cualquier carpeta de Finder con un clic',
        body: 'Haz clic con el botón derecho en Finder, abre el menú Archivo nuevo y selecciona tu plantilla personalizada para generar un archivo listo para usar.',
      },
    ],
    checklist: [
      'Ideal para encabezados de README, archivos Swift o plantillas de configuración recurrentes.',
      'Los cambios aparecen al instante en el menú contextual de Finder.',
    ],
    faqs: [
      {
        q: '¿Puedo crear archivos Swift o con extensiones propias?',
        a: 'Sí. Puedes usar las plantillas incluidas o definir plantillas personalizadas con tus propias extensiones en los ajustes de FinderX.',
      },
    ],
  },
  {
    slug: 'custom-shell-commands-finder-menu',
    category: 'dev',
    badge: 'Pro • Automatización',
    shortTitle: 'Comandos de shell personalizados',
    title: 'Scripts de shell en el menú contextual de Finder',
    excerpt:
      'Convierte los comandos de terminal que más repites en acciones de un solo clic en el menú contextual de Finder con los comandos personalizados de FinderX.',
    readTime: '4 min de lectura',
    specPill: 'Scripts de shell',
    specs: [
      { label: 'Plan', value: 'FinderX Pro (prueba de 7 días)' },
      { label: 'Ejecución', value: 'Directa desde el menú contextual' },
      { label: 'Casos de uso', value: 'Git status, zip, limpieza, scripts de compilación' },
      { label: 'Sandbox', value: 'App Sandbox de macOS' },
    ],
    steps: [
      {
        title: 'Abre Ajustes de FinderX → Comandos personalizados',
        body: 'Crea una entrada de comando nueva, ponle un nombre claro para el menú y escribe tu script de shell.',
      },
      {
        title: 'Actívalo desde cualquier carpeta de Finder',
        body: 'Haz clic con el botón derecho en Finder y selecciona tu comando personalizado para ejecutarlo sobre el archivo seleccionado o el directorio actual.',
      },
    ],
    checklist: [
      'Prueba primero tu comando en Terminal para comprobar que hace lo esperado.',
      'Incluido en la prueba gratuita de Pro de 7 días y en el acceso Lifetime.',
    ],
    faqs: [
      {
        q: '¿Necesito una suscripción para los comandos personalizados?',
        a: 'No. FinderX Pro es una compra única Lifetime, y puedes probar los comandos personalizados gratis durante la prueba de 7 días.',
      },
    ],
  },
  {
    slug: 'cut-and-paste-files-mac-finder',
    category: 'workflow',
    badge: 'Pro • Flujo de archivos',
    shortTitle: 'Cortar y pegar archivos en Mac',
    title: 'Corta y pega archivos en Finder como en Windows',
    excerpt:
      'Por fin tienes las acciones Cortar y Pegar en el menú contextual de Finder en macOS, sin memorizar Opción+Comando+V.',
    readTime: '3 min de lectura',
    specPill: 'Cortar y pegar',
    specs: [
      { label: 'Plan', value: 'FinderX Pro (prueba de 7 días)' },
      { label: 'Acciones', value: 'Cortar y Pegar en el menú contextual' },
      { label: 'Alcance', value: 'Archivos y carpetas' },
      { label: 'macOS', value: '13.0 Ventura o posterior' },
    ],
    steps: [
      {
        title: 'Haz clic con el botón derecho en el archivo o carpeta',
        body: 'Elige Cortar en el menú contextual de FinderX en lugar de copiar primero.',
      },
      {
        title: 'Ve a la carpeta de destino y elige Pegar',
        body: 'Haz clic con el botón derecho dentro de la carpeta de destino y pulsa Pegar para mover los ítems sin complicaciones.',
      },
    ],
    checklist: [
      'Perfecto para quienes vienen de Windows y echan de menos Cortar y Pegar con clic derecho.',
      'Funciona en carpetas locales, el Escritorio y discos externos.',
    ],
    faqs: [
      {
        q: '¿En qué se diferencia de Copiar + Mover de macOS?',
        a: 'Finder en macOS esconde «Mover ítem aquí» tras mantener pulsada la tecla Opción al pegar. FinderX pone Cortar y Pegar directamente en el menú contextual.',
      },
    ],
  },
  {
    slug: 'move-copy-create-alias-icloud-finder',
    category: 'workflow',
    badge: 'Pro • Acciones rápidas',
    shortTitle: 'Mover, copiar y crear alias',
    title: 'Mueve, copia y crea alias a carpetas favoritas',
    excerpt:
      'Envía archivos a tus carpetas favoritas o a iCloud Drive con un clic, o crea alias sin arrastrar entre varias ventanas de Finder.',
    readTime: '3 min de lectura',
    specPill: 'Mover / Copiar / Alias',
    specs: [
      { label: 'Plan', value: 'FinderX Pro (prueba de 7 días)' },
      { label: 'Acciones', value: 'Mover a…, Copiar a…, Crear alias en…' },
      { label: 'iCloud Drive', value: 'Destino rápido integrado' },
      { label: 'Favoritos', value: 'Carpetas de destino personalizadas' },
    ],
    steps: [
      {
        title: 'Configura tus carpetas de destino favoritas en Ajustes',
        body: 'Añade las carpetas donde más organizas (Descargas, Proyectos, Archivo) junto a iCloud Drive.',
      },
      {
        title: 'Haz clic con el botón derecho y elige Mover a, Copiar a o Crear alias en',
        body: 'Elige la carpeta de destino en el submenú y FinderX se encarga de la transferencia al instante.',
      },
    ],
    checklist: [
      'Ideal para ordenar el desorden de Descargas y el Escritorio.',
      'iCloud Drive se detecta automáticamente si has iniciado sesión.',
    ],
    faqs: [
      {
        q: '¿Puedo personalizar las carpetas de Mover a y Copiar a?',
        a: 'Sí. Puedes gestionar tus carpetas de destino favoritas en los ajustes de FinderX.',
      },
    ],
  },
  {
    slug: 'copy-file-path-posix-url-mac',
    category: 'share',
    badge: 'Pro • Herramientas de rutas',
    shortTitle: 'Copiar ruta (POSIX / URL / HFS)',
    title: 'Copia rutas: POSIX, URL, HFS y con escape',
    excerpt:
      'Copia rutas exactas de archivos o carpetas en formato Unix/POSIX, URL de archivo, HFS, con escape para shell o solo el nombre, directamente desde Finder.',
    readTime: '3 min de lectura',
    specPill: 'Rutas en varios formatos',
    specs: [
      { label: 'Plan', value: 'FinderX Pro (prueba de 7 días)' },
      { label: 'Formatos', value: 'POSIX/Unix, HFS, URL, con escape, nombre' },
      { label: 'Selección múltiple', value: 'Compatible' },
      { label: 'Portapapeles', value: 'Copia instantánea + aviso HUD' },
    ],
    steps: [
      {
        title: 'Haz clic con el botón derecho en uno o varios archivos',
        body: 'Selecciona los ítems cuyas rutas necesitas en Terminal, scripts, correos o documentación.',
      },
      {
        title: 'Elige el formato en Copiar ruta',
        body: 'Escoge ruta POSIX estándar, ruta con escape para shell, URL file://, ruta HFS o solo el nombre de archivo.',
      },
    ],
    checklist: [
      'Usa la ruta con escape al pegar en comandos de Terminal con espacios.',
      'Usa la URL de archivo al enlazar archivos locales en documentos o navegadores.',
    ],
    faqs: [
      {
        q: '¿Copiar ruta muestra alguna confirmación?',
        a: 'Sí, FinderX muestra un aviso HUD limpio que confirma la ruta copiada.',
      },
    ],
  },
  {
    slug: 'share-files-mac-to-phone-qr-code',
    category: 'share',
    badge: 'Pro • Wi-Fi local',
    shortTitle: 'Compartir por QR al teléfono',
    title: 'Comparte archivos del Mac al iPhone con un QR',
    excerpt:
      'Inicia un servidor HTTP local en el Wi-Fi de tu Mac y escanea el código QR con el teléfono para descargar. Sin nube y se detiene al cerrar la ventana.',
    readTime: '3 min de lectura',
    specPill: 'QR por Wi-Fi local',
    specs: [
      { label: 'Plan', value: 'FinderX Pro (prueba de 7 días)' },
      { label: 'Transporte', value: 'Servidor HTTP por Wi-Fi local' },
      { label: 'Subida a la nube', value: 'Ninguna (100 % local)' },
      { label: 'Seguridad', value: 'Se detiene al cerrar la ventana QR' },
    ],
    steps: [
      {
        title: 'Comprueba que Mac y teléfono están en el mismo Wi-Fi',
        body: 'Conecta tu iPhone, iPad o dispositivo Android a la misma red Wi-Fi local que tu Mac.',
      },
      {
        title: 'Haz clic con el botón derecho y elige Compartir como código QR',
        body: 'FinderX inicia un servidor HTTP local y abre una ventana limpia con el código QR.',
      },
      {
        title: 'Escanea con la cámara del teléfono y cierra al terminar',
        body: 'Toca el enlace en tu teléfono para descargar al instante. Al cerrar la ventana QR, el servidor se detiene de inmediato para que el archivo no quede expuesto.',
      },
    ],
    checklist: [
      'No necesitas AirDrop ni apps de mensajería: también funciona con Android.',
      'La página de descarga sigue el idioma que hayas elegido en FinderX.',
      'El servidor se apaga automáticamente en cuanto cierras la ventana.',
    ],
    faqs: [
      {
        q: '¿Compartir por QR funciona con teléfonos Android?',
        a: 'Sí. Cualquier teléfono con cámara y navegador web en el mismo Wi-Fi puede escanear el código QR y descargar el archivo.',
      },
      {
        q: '¿El archivo sigue accesible tras cerrar la ventana QR?',
        a: 'No. FinderX detiene el servidor local de inmediato en cuanto se cierra la ventana QR.',
      },
    ],
  },
  {
    slug: 'enable-finderx-extension-macos-settings',
    category: 'setup',
    badge: 'Configuración • macOS',
    shortTitle: 'Activar la extensión de Finder',
    title: 'Activa FinderX en Ajustes y recupera el menú',
    excerpt:
      'Guía paso a paso para activar la extensión Finder Sync de FinderX en macOS Ventura, Sonoma y Sequoia, y reiniciar Finder si el menú no aparece.',
    readTime: '2 min de lectura',
    specPill: 'macOS 13.0 o posterior',
    specs: [
      { label: 'Ruta de ajuste', value: 'Ajustes del Sistema → Privacidad y seguridad → Extensiones → Finder' },
      { label: 'Compatibilidad', value: 'macOS 13 Ventura – macOS 15 Sequoia' },
      { label: 'Atajo de reinicio', value: 'Opción + clic derecho en Finder → Reiniciar' },
      { label: 'Arquitectura', value: 'Apple silicon e Intel' },
    ],
    steps: [
      {
        title: 'Abre FinderX una vez tras instalarlo',
        body: 'Abre FinderX desde tu carpeta Aplicaciones para que macOS registre la extensión Finder Sync.',
      },
      {
        title: 'Activa FinderX en Ajustes del Sistema',
        body: 'Ve a Ajustes del Sistema → Privacidad y seguridad → Extensiones → Finder y marca la casilla junto a FinderX.',
      },
      {
        title: 'Reinicia Finder si hace falta',
        body: 'Si el menú contextual no aparece enseguida, mantén pulsada la tecla Opción, haz clic con el botón derecho en el icono de Finder del Dock y elige Reiniciar.',
      },
    ],
    checklist: [
      'Asegúrate de que FinderX está instalado en /Aplicaciones.',
      'Comprueba que FinderX está marcado en Extensiones de Finder.',
      'Usa una sola copia de FinderX para evitar registros duplicados de la extensión.',
    ],
    faqs: [
      {
        q: '¿Por qué tengo que activar FinderX manualmente?',
        a: 'Por seguridad, macOS exige que apruebes expresamente las extensiones Finder Sync en Ajustes del Sistema.',
      },
    ],
  },
  {
    slug: 'customize-finder-right-click-menu',
    category: 'setup',
    badge: 'Configuración • Personalización',
    shortTitle: 'Personalizar el menú contextual',
    title: 'Personaliza, reordena y agrupa los menús de Finder',
    excerpt:
      'Mantén el menú contextual de tu Mac rápido y despejado eligiendo acciones de primer nivel, agrupando herramientas en submenús y ocultando lo que no usas.',
    readTime: '3 min de lectura',
    specPill: 'Diseño del menú',
    specs: [
      { label: 'Ítems de primer nivel', value: 'Orden personalizable' },
      { label: 'Agrupación en submenús', value: 'Submenú de FinderX o plano' },
      { label: 'Ocultar ítems', value: 'Interruptor por acción' },
      { label: 'Idiomas', value: '31 idiomas integrados' },
    ],
    steps: [
      {
        title: 'Abre Ajustes de FinderX → Personalización del menú',
        body: 'Inicia FinderX desde Aplicaciones o la barra de menús y abre la vista de personalización del menú.',
      },
      {
        title: 'Reordena, agrupa u oculta acciones',
        body: 'Coloca tus acciones diarias (como Archivo nuevo o Abrir en Terminal) en el nivel raíz y guarda las menos frecuentes en un submenú u ocúltalas.',
      },
    ],
    checklist: [
      'Los cambios se sincronizan al instante con la extensión Finder Sync mediante App Groups.',
      'Si quieres, cambia el idioma de la app y del menú independientemente del idioma del sistema.',
    ],
    faqs: [
      {
        q: '¿Puedo cambiar el idioma del menú de FinderX?',
        a: 'Sí. FinderX admite 31 idiomas y te permite elegir el que prefieras en Ajustes.',
      },
    ],
  },
  {
    slug: 'finderx-vs-context-menu-menuist',
    category: 'setup',
    badge: 'Comparativa • macOS',
    shortTitle: 'FinderX frente a alternativas',
    title: 'FinderX frente a Context Menu y Menuist',
    excerpt:
      'Compara FinderX con otras herramientas para el menú de Finder: Swift nativo, App Sandbox, compartir por QR en local y un único pago Lifetime.',
    readTime: '4 min de lectura',
    specPill: 'Comparativa',
    specs: [
      { label: 'Tecnología', value: '100 % Swift nativo + Finder Sync' },
      { label: 'Seguridad', value: 'App Sandbox de Apple activado' },
      { label: 'Función única', value: 'Compartir web por QR en Wi-Fi local' },
      { label: 'Precio', value: 'Esenciales gratis + prueba de 7 días + Lifetime único' },
    ],
    steps: [
      {
        title: 'Swift nativo, sin tiempos de ejecución pesados',
        body: 'FinderX está escrito de forma nativa en Swift para macOS 13 o posterior, y mantiene Finder ágil en Mac con Apple silicon e Intel.',
      },
      {
        title: 'Todas las acciones diarias + compartir por QR integrado',
        body: 'Además de Archivo nuevo, Cortar y Mover, Copiar ruta, Mover/Copiar/Alias y Abrir en Terminal, FinderX incluye un servidor de archivos local por QR en Wi-Fi.',
      },
      {
        title: 'Sin suscripción recurrente',
        body: 'Archivo nuevo y Abrir en Terminal son gratis para siempre, con una prueba de 7 días de Pro y un único desbloqueo Lifetime.',
      },
    ],
    checklist: [
      'Distribución en la Mac App Store con App Sandbox de Apple.',
      '31 idiomas compatibles desde el primer día.',
      'Compra única, sin suscripción mensual.',
    ],
    faqs: [
      {
        q: '¿Puedo probar las funciones Pro antes de comprar?',
        a: 'Sí, cada instalación nueva incluye una prueba gratuita completa de 7 días de todas las funciones Pro de FinderX.',
      },
    ],
  },
  {
    slug: 'create-env-file-mac-finder',
    category: 'files',
    badge: 'Plantillas • Gratis',
    shortTitle: 'Crear un archivo .env',
    title: 'Crea un archivo .env en Finder sin Terminal',
    excerpt:
      'Añade una plantilla .env en FinderX y crea el archivo con clic derecho en la carpeta de tu proyecto en Finder, sin Terminal ni trucos con TextEdit.',
    readTime: '3 min de lectura',
    specPill: 'Plantilla .env',
    specs: [
      { label: 'Función', value: 'Plantillas personalizadas' },
      { label: 'Tipo de archivo', value: '.env y cualquier archivo oculto' },
      { label: 'Configuración', value: 'Una sola vez' },
      { label: 'Plan', value: 'Gratis' },
    ],
    steps: [
      {
        title: 'Añade una plantilla .env en los ajustes de FinderX',
        body: 'Abre Ajustes de FinderX → Plantillas personalizadas y añade una plantilla con la extensión "env". Incluye líneas de ejemplo como API_KEY= en el contenido inicial para que cada archivo nuevo nazca con una forma sensata.',
      },
      {
        title: 'Haz clic derecho dentro de tu carpeta de proyecto',
        body: 'En el Finder, abre la carpeta del proyecto donde debe ir el archivo .env y haz clic derecho en un espacio vacío. Abre el submenú Nuevo archivo y elige tu plantilla .env.',
      },
      {
        title: 'Edita los valores en tu editor',
        body: 'Haz doble clic en el nuevo archivo .env para abrirlo en tu editor predeterminado y completa los valores reales. El archivo se crea en su sitio, así que no hay nada que mover ni renombrar.',
      },
    ],
    checklist: [
      'FinderX debe estar activado en Ajustes del Sistema → Privacidad y seguridad → Extensiones → Finder.',
      'macOS oculta los archivos que empiezan por punto: pulsa Comando + Mayús + . en el Finder para mostrar tu nuevo archivo .env.',
      'No subas secretos reales al control de versiones: el archivo .env pertenece a tu carpeta de proyecto local, no a una captura de pantalla ni a un commit público.',
    ],
    faqs: [
      {
        q: '¿Por qué no puedo crear un archivo .env directamente en el Finder?',
        a: 'El Finder no tiene ningún comando de Nuevo archivo y macOS oculta los archivos que empiezan por un punto. Una plantilla personalizada de FinderX añade la opción de crear .env al menú de clic derecho.',
      },
      {
        q: '¿Puedo crear otros archivos ocultos como .env.local o .editorconfig?',
        a: 'Sí. Las plantillas personalizadas aceptan cualquier extensión, así que .env.local, .editorconfig y otros archivos ocultos funcionan igual.',
      },
      {
        q: 'Creé el archivo .env pero no lo veo en el Finder. ¿Dónde está?',
        a: 'Está en tu carpeta de proyecto; macOS solo oculta los archivos que empiezan por punto. Pulsa Comando + Mayús + . en el Finder para mostrar los archivos ocultos, o abre la carpeta en tu editor.',
      },
    ],
  },
  {
    slug: 'transfer-files-mac-to-android',
    category: 'share',
    badge: 'Pro • Wi-Fi local',
    shortTitle: 'De Mac a Android',
    title: 'Pasar archivos de Mac a Android sin cable',
    excerpt:
      'AirDrop solo funciona entre dispositivos Apple, así que enviar un archivo de un Mac a un Android suele acabar en un correo a ti mismo. Con FinderX, haz clic derecho en el archivo, escanea el código QR con la cámara del Android y descárgalo por tu Wi-Fi local: sin cable, sin subir nada a la nube y sin instalar ninguna app en el teléfono.',
    readTime: '3 min de lectura',
    specPill: 'Descarga con QR',
    specs: [
      { label: 'Plan', value: 'FinderX Pro (prueba de 7 días)' },
      { label: 'Transporte', value: 'Servidor HTTP en Wi-Fi local' },
      { label: 'App en Android', value: 'Ninguna: cámara + navegador' },
      { label: 'Subida a la nube', value: 'Ninguna (100 % local)' },
    ],
    steps: [
      {
        title: 'Conecta el Mac y el Android a la misma Wi-Fi',
        body: 'Conecta ambos dispositivos a la misma red Wi-Fi local. El archivo viaja directamente entre ellos por esa red, así que deben poder verse.',
      },
      {
        title: 'Clic derecho en el archivo y elige compartir con QR',
        body: 'En Finder, haz clic derecho en el archivo que quieres enviar y elige la acción de compartir con código QR de FinderX. FinderX inicia un servidor HTTP local y muestra la ventana con el QR.',
      },
      {
        title: 'Escanea el código QR con la cámara del Android',
        body: 'Apunta la cámara del Android al código QR y toca el enlace que aparece. La página de descarga se abre en el navegador del teléfono; toca para descargar el archivo.',
      },
      {
        title: 'Cierra la ventana del QR al terminar la descarga',
        body: 'Al cerrar la ventana del QR, el servidor local se detiene al instante y el archivo deja de estar accesible en tu red.',
      },
    ],
    checklist: [
      'En Android no hace falta app, cuenta ni emparejamiento: solo la cámara y un navegador.',
      'No se sube nada a ningún servicio en la nube; la transferencia se queda en tu Wi-Fi local.',
      'Si la página de descarga no carga, comprueba que ambos dispositivos estén en la misma red: las Wi-Fi de invitados o de oficina a veces impiden que los dispositivos se vean entre sí.',
    ],
    faqs: [
      {
        q: '¿Por qué no puedo usar AirDrop para enviar archivos a Android?',
        a: 'AirDrop solo funciona entre dispositivos Apple. Para pasar archivos de Mac a Android necesitas otra vía, como la descarga con código QR por Wi-Fi local de FinderX.',
      },
      {
        q: '¿Tengo que instalar algo en el teléfono Android?',
        a: 'No. Cualquier Android con cámara y navegador web puede escanear el código QR y descargar el archivo.',
      },
      {
        q: '¿Mi archivo se sube a internet durante la transferencia?',
        a: 'No. FinderX sirve el archivo desde un servidor HTTP local en tu propia red Wi-Fi, y el servidor se detiene en cuanto cierras la ventana del QR.',
      },
    ],
  },
];


const DE_GUIDES: GuideItem[] = [
  {
    slug: 'create-new-file-finder-mac',
    category: 'files',
    badge: 'Neue Datei • Kostenlos',
    shortTitle: 'Neue Datei im Finder erstellen',
    title: 'Neue Datei per Rechtsklick im Finder erstellen',
    excerpt:
      'Textdatei (.txt), Markdown (.md), RTF, HTML, JSON, Python, Shell-Skript und .gitignore direkt ins Kontextmenü des macOS Finders einfügen.',
    readTime: '3 Min. Lesezeit',
    specPill: '8+ Vorlagen',
    specs: [
      { label: 'Preis', value: 'Für immer kostenlos' },
      { label: 'Enthaltene Formate', value: 'TXT, MD, RTF, HTML, JSON, PY, SH, .gitignore' },
      { label: 'Eigene Vorlagen', value: 'Unterstützt' },
      { label: 'macOS-Support', value: 'macOS 13.0 Ventura+' },
    ],
    steps: [
      {
        title: 'In einem Finder-Ordner rechtsklicken',
        body: 'Öffne einen beliebigen Ordner, den Schreibtisch oder einen Ort in der Seitenleiste im Finder und klicke mit der rechten Maustaste (oder mit gedrückter Ctrl-Taste) auf eine freie Fläche oder ein vorhandenes Objekt.',
      },
      {
        title: '„Neue Datei" im FinderX-Menü wählen',
        body: 'Fahre über das Untermenü „Neue Datei" und wähle Textdatei (.txt), Markdown (.md), RTF-Dokument (.rtf), HTML-Datei (.html), JSON-Datei (.json), Python-Skript (.py), Shell-Skript (.sh) oder Git Ignore (.gitignore).',
      },
      {
        title: 'Eigene Dateivorlagen hinzufügen',
        body: 'Öffne die FinderX-Einstellungen, um eigene Dateivorlagen zu hinterlegen, damit projektspezifische Boilerplates direkt neben den mitgelieferten Formaten erscheinen.',
      },
    ],
    checklist: [
      'Aktiviere FinderX in Systemeinstellungen → Datenschutz & Sicherheit → Erweiterungen → Finder.',
      'Erlaube den Ordnerzugriff, falls die macOS App Sandbox danach fragt.',
      'Pinne „Neue Datei" über die FinderX-Einstellungen auf die oberste Ebene deines Kontextmenüs.',
    ],
    faqs: [
      {
        q: 'Ist das Erstellen neuer Dateien mit FinderX kostenlos?',
        a: 'Ja. „Neue Datei" (inklusive der mitgelieferten Text-, Markdown-, Code- und Konfigurationsvorlagen) ist für immer kostenlos, ganz ohne Abo.',
      },
      {
        q: 'Geht das auch auf dem Schreibtisch und in iCloud Drive?',
        a: 'Ja. Sobald die FinderX-Erweiterung aktiviert ist, funktioniert „Neue Datei" in lokalen Ordnern, auf dem Schreibtisch, auf externen Laufwerken und in iCloud Drive.',
      },
    ],
  },
  {
    slug: 'create-markdown-python-scripts-finder',
    category: 'files',
    badge: 'Vorlagen • Kostenlos',
    shortTitle: 'Markdown- & Code-Vorlagen',
    title: 'Markdown- und Python-Dateien im Finder erstellen',
    excerpt:
      'Öffne keinen Editor, nur um eine leere .md, .py, .sh, .html oder .json anzulegen — erstelle sofort bearbeitbare Dateien genau dort, wo du gerade stöberst.',
    readTime: '3 Min. Lesezeit',
    specPill: 'Entwickler-Vorlagen',
    specs: [
      { label: 'Code-Formate', value: '.py, .sh, .html, .json, .gitignore' },
      { label: 'Dokument-Formate', value: '.md, .txt, .rtf' },
      { label: 'Eigene Boilerplates', value: 'Unterstützt' },
      { label: 'Preis', value: 'Kostenlos' },
    ],
    steps: [
      {
        title: 'Ziel-Projektordner im Finder öffnen',
        body: 'Navigiere im Finder zu deinem Repository, Notizordner oder Skriptverzeichnis, ohne ins Terminal zu wechseln.',
      },
      {
        title: 'Skript- oder Dokumentformat auswählen',
        body: 'Klicke mit der rechten Maustaste und wähle Markdown (.md), Python-Skript (.py), Shell-Skript (.sh), HTML-Datei (.html), JSON-Datei (.json) oder .gitignore.',
      },
      {
        title: 'Sofort in deiner Standard-App bearbeiten',
        body: 'Doppelklicke die neu erstellte .md-, .py-, .sh-, .html- oder .json-Datei, oder öffne den Ordner über FinderX direkt im Terminal, um dein Skript auszuführen.',
      },
    ],
    checklist: [
      'Lasse deine meistgenutzten Formate in den FinderX-Einstellungen aktiviert.',
      'Füge eigene Vorlagen für wiederkehrende Konfigurationen oder README-Kopfzeilen hinzu.',
      'Läuft nativ auf Apple-Silicon- und Intel-Macs.',
    ],
    faqs: [
      {
        q: 'Kann ich versteckte Dateien wie .gitignore erstellen?',
        a: 'Ja. Git Ignore (.gitignore) ist als mitgelieferte Vorlage im Untermenü „Neue Datei" enthalten.',
      },
    ],
  },
  {
    slug: 'open-terminal-from-finder',
    category: 'dev',
    badge: 'Entwickler • Kostenlos',
    shortTitle: 'Im Terminal öffnen',
    title: 'Finder-Ordner mit einem Klick im Terminal öffnen',
    excerpt:
      'Springe aus jedem Finder-Ordner direkt ins macOS Terminal mit exakt diesem Arbeitsverzeichnis — ganz ohne Ordner herumzuziehen oder cd-Befehle zu tippen.',
    readTime: '3 Min. Lesezeit',
    specPill: 'Terminal',
    specs: [
      { label: 'Terminal', value: 'Für immer kostenlos' },
      { label: 'Arbeitsverzeichnis', value: 'Aktueller Finder-Ordner' },
      { label: 'Pfadbehandlung', value: 'Sicher bei Leerzeichen & Unicode' },
      { label: 'Architektur', value: 'Universal Binary' },
    ],
    steps: [
      {
        title: 'Im gewünschten Ordner rechtsklicken',
        body: 'Öffne einen beliebigen Ordner im Finder und klicke mit der rechten Maustaste auf eine freie Fläche oder einen Unterordner.',
      },
      {
        title: '„Im Terminal öffnen" auswählen',
        body: 'FinderX startet das macOS Terminal direkt mit diesem Ordnerpfad, sodass du git-, Build- oder Skriptbefehle sofort ausführen kannst.',
      },
    ],
    checklist: [
      '„Im Terminal öffnen" ist in FinderX für immer kostenlos.',
      'Keine manuellen cd-Befehle und kein Ordner-ins-Terminal-Ziehen.',
      'Funktioniert auch bei Ordnernamen mit Leerzeichen oder Unicode-Zeichen.',
    ],
    faqs: [
      {
        q: 'Ist „Im Terminal öffnen" kostenlos?',
        a: 'Ja. Es gehört zu den kostenlosen Grundfunktionen von FinderX, ohne Abo und ohne Zeitlimit.',
      },
    ],
  },
  {
    slug: 'custom-file-templates-finder-mac',
    category: 'files',
    badge: 'Vorlagen • Eigene',
    shortTitle: 'Eigene Dateivorlagen',
    title: 'Eigene Vorlagen für das Finder-Kontextmenü',
    excerpt:
      'Mehr als die mitgelieferten Formate: Füge FinderX deine eigenen Dateivorlagen hinzu (Swift, Konfigurationsdateien, README-Kopfzeilen oder Startskripte).',
    readTime: '3 Min. Lesezeit',
    specPill: 'Eigene Vorlagen',
    specs: [
      { label: 'Mitgelieferte Formate', value: 'TXT, MD, Swift, RTF, HTML, JSON, PY, SH, .gitignore' },
      { label: 'Eigene Vorlagen', value: 'In den Einstellungen möglich' },
      { label: 'Sync', value: 'Sofort über App Groups' },
      { label: 'macOS', value: '13.0 Ventura+' },
    ],
    steps: [
      {
        title: 'FinderX-Einstellungen → Eigene Vorlagen öffnen',
        body: 'Starte FinderX und füge eine neue Vorlage mit deiner gewünschten Dateiendung und Startinhalt hinzu.',
      },
      {
        title: 'Aus jedem Finder-Ordner per Klick erstellen',
        body: 'Klicke im Finder mit der rechten Maustaste, öffne das Menü „Neue Datei" und wähle deine eigene Vorlage, um eine sofort nutzbare Datei zu erzeugen.',
      },
    ],
    checklist: [
      'Ideal für wiederkehrende README-Kopfzeilen, Swift-Dateien oder Konfigurationsvorlagen.',
      'Änderungen erscheinen sofort im Kontextmenü des Finders.',
    ],
    faqs: [
      {
        q: 'Kann ich Swift-Dateien oder eigene Endungen erstellen?',
        a: 'Ja. Du kannst die mitgelieferten Vorlagen nutzen oder in den FinderX-Einstellungen eigene Vorlagen mit deinen Dateiendungen definieren.',
      },
    ],
  },
  {
    slug: 'custom-shell-commands-finder-menu',
    category: 'dev',
    badge: 'Pro • Automatisierung',
    shortTitle: 'Eigene Shell-Befehle',
    title: 'Shell-Skripte im Finder-Kontextmenü ausführen',
    excerpt:
      'Verwandle ständige Terminal-Einzeiler in Aktionen per Mausklick im Finder-Kontextmenü — mit den eigenen Befehlen von FinderX.',
    readTime: '4 Min. Lesezeit',
    specPill: 'Shell-Skripte',
    specs: [
      { label: 'Tarif', value: 'FinderX Pro (7 Tage Testphase)' },
      { label: 'Ausführung', value: 'Direkt per Rechtsklick im Finder' },
      { label: 'Anwendungsfälle', value: 'Git-Status, Zip, Aufräumen, Build-Skripte' },
      { label: 'Sandbox', value: 'macOS App Sandbox' },
    ],
    steps: [
      {
        title: 'FinderX-Einstellungen → Eigene Befehle öffnen',
        body: 'Erstelle einen neuen Befehlseintrag, gib ihm einen klaren Menünamen und trage dein Shell-Skript ein.',
      },
      {
        title: 'Aus jedem Finder-Ordner auslösen',
        body: 'Klicke im Finder mit der rechten Maustaste und wähle deinen eigenen Befehl, um ihn auf die ausgewählte Datei oder das aktuelle Verzeichnis anzuwenden.',
      },
    ],
    checklist: [
      'Teste deinen Shell-Befehl zuerst im Terminal, um das erwartete Verhalten zu prüfen.',
      'In der 7-tägigen kostenlosen Pro-Testphase und im Lifetime-Zugang enthalten.',
    ],
    faqs: [
      {
        q: 'Brauche ich für eigene Befehle ein Abo?',
        a: 'Nein. FinderX Pro ist ein einmaliger Lifetime-Kauf, und in der 7-tägigen Testphase kannst du eigene Befehle kostenlos ausprobieren.',
      },
    ],
  },
  {
    slug: 'cut-and-paste-files-mac-finder',
    category: 'workflow',
    badge: 'Pro • Datei-Workflow',
    shortTitle: 'Ausschneiden & Einsetzen am Mac',
    title: 'Dateien im Finder ausschneiden und einsetzen',
    excerpt:
      'Endlich die vertrauten Aktionen Ausschneiden und Einsetzen im Kontextmenü des macOS Finders — ohne dir Wahl+Befehl+V merken zu müssen.',
    readTime: '3 Min. Lesezeit',
    specPill: 'Ausschneiden & Einsetzen',
    specs: [
      { label: 'Tarif', value: 'FinderX Pro (7 Tage Testphase)' },
      { label: 'Aktionen', value: 'Ausschneiden & Einsetzen im Kontextmenü' },
      { label: 'Umfang', value: 'Dateien und Ordner' },
      { label: 'macOS', value: '13.0 Ventura+' },
    ],
    steps: [
      {
        title: 'Die zu verschiebende Datei oder den Ordner rechtsklicken',
        body: 'Wähle im FinderX-Kontextmenü „Ausschneiden", statt zuerst zu kopieren.',
      },
      {
        title: 'Zum Zielordner navigieren und einsetzen',
        body: 'Klicke im Zielordner mit der rechten Maustaste und wähle „Einsetzen", um die Objekte sauber zu verschieben.',
      },
    ],
    checklist: [
      'Ideal für Windows-Umsteiger, die Ausschneiden & Einsetzen per Rechtsklick vermissen.',
      'Funktioniert in lokalen Ordnern, auf dem Schreibtisch und auf externen Laufwerken.',
    ],
    faqs: [
      {
        q: 'Worin unterscheidet sich FinderX von Kopieren + Bewegen in macOS?',
        a: 'Der macOS Finder versteckt „Objekt hierher bewegen" hinter der gedrückten Wahltaste beim Einsetzen. FinderX legt Ausschneiden und Einsetzen direkt ins Kontextmenü.',
      },
    ],
  },
  {
    slug: 'move-copy-create-alias-icloud-finder',
    category: 'workflow',
    badge: 'Pro • Schnellaktionen',
    shortTitle: 'Verschieben, Kopieren & Alias',
    title: 'Dateien in Lieblingsordner verschieben, kopieren',
    excerpt:
      'Sende Dateien mit einem Klick an deine Lieblingsordner oder in iCloud Drive, oder erstelle Aliase — ohne Objekte zwischen mehreren Finder-Fenstern zu ziehen.',
    readTime: '3 Min. Lesezeit',
    specPill: 'Verschieben / Kopieren / Alias',
    specs: [
      { label: 'Tarif', value: 'FinderX Pro (7 Tage Testphase)' },
      { label: 'Aktionen', value: 'Verschieben nach…, Kopieren nach…, Alias in… erstellen' },
      { label: 'iCloud Drive', value: 'Integriertes Schnellziel' },
      { label: 'Favoriten', value: 'Eigene Zielordner' },
    ],
    steps: [
      {
        title: 'Lieblings-Zielordner in den Einstellungen festlegen',
        body: 'Füge Ordner hinzu, in die du häufig sortierst (Downloads, Projekte, Archiv), zusätzlich zu iCloud Drive.',
      },
      {
        title: 'Datei rechtsklicken und Verschieben, Kopieren oder Alias wählen',
        body: 'Wähle deinen Zielordner im Untermenü, und FinderX erledigt die Übertragung sofort.',
      },
    ],
    checklist: [
      'Ideal zum Aufräumen von Downloads und Schreibtisch.',
      'iCloud Drive wird bei Anmeldung automatisch erkannt.',
    ],
    faqs: [
      {
        q: 'Kann ich die Ordner unter „Verschieben nach" und „Kopieren nach" anpassen?',
        a: 'Ja. Deine Lieblings-Zielordner verwaltest du in den FinderX-Einstellungen.',
      },
    ],
  },
  {
    slug: 'copy-file-path-posix-url-mac',
    category: 'share',
    badge: 'Pro • Pfad-Werkzeuge',
    shortTitle: 'Pfad kopieren (POSIX / URL / HFS)',
    title: 'Dateipfade kopieren: POSIX, URL, HFS, Escape',
    excerpt:
      'Kopiere exakte Datei- oder Ordnerpfade als Unix/POSIX, Datei-URL, HFS, im Shell-Escape-Format oder nur den Dateinamen — direkt aus dem Finder.',
    readTime: '3 Min. Lesezeit',
    specPill: 'Pfade in mehreren Formaten',
    specs: [
      { label: 'Tarif', value: 'FinderX Pro (7 Tage Testphase)' },
      { label: 'Formate', value: 'POSIX/Unix, HFS, URL, Escape, Dateiname' },
      { label: 'Mehrfachauswahl', value: 'Unterstützt' },
      { label: 'Zwischenablage', value: 'Sofort kopiert + HUD-Rückmeldung' },
    ],
    steps: [
      {
        title: 'Eine oder mehrere Dateien oder Ordner rechtsklicken',
        body: 'Wähle die Objekte aus, deren Pfade du in Terminal, Skripten, E-Mails oder Dokumentationen brauchst.',
      },
      {
        title: 'Pfadformat unter „Pfad kopieren" wählen',
        body: 'Wähle zwischen Standard-POSIX-Pfad, Shell-Escape-Pfad, file://-URL, HFS-Pfad oder nur dem Dateinamen.',
      },
    ],
    checklist: [
      'Nutze den Escape-Pfad beim Einfügen in Terminal-Befehle mit Leerzeichen.',
      'Nutze die Datei-URL, um lokale Dateien in Dokumenten oder Browsern zu verlinken.',
    ],
    faqs: [
      {
        q: 'Zeigt „Pfad kopieren" eine Bestätigung an?',
        a: 'Ja, FinderX zeigt eine dezente HUD-Benachrichtigung, die den kopierten Pfad bestätigt.',
      },
    ],
  },
  {
    slug: 'share-files-mac-to-phone-qr-code',
    category: 'share',
    badge: 'Pro • Lokales WLAN',
    shortTitle: 'Per QR-Code ans Handy teilen',
    title: 'Dateien per QR-Code vom Mac ans iPhone teilen',
    excerpt:
      'Starte einen lokalen HTTP-Dateiserver im WLAN deines Macs und scanne den QR-Code mit dem Handy zum Herunterladen. Kein Cloud-Upload, Stopp beim Schließen.',
    readTime: '3 Min. Lesezeit',
    specPill: 'QR im lokalen WLAN',
    specs: [
      { label: 'Tarif', value: 'FinderX Pro (7 Tage Testphase)' },
      { label: 'Übertragung', value: 'Lokaler WLAN-HTTP-Server' },
      { label: 'Cloud-Upload', value: 'Keiner (100 % lokal)' },
      { label: 'Sicherheit', value: 'Stoppt automatisch beim Schließen des QR-Fensters' },
    ],
    steps: [
      {
        title: 'Mac und Handy ins gleiche WLAN bringen',
        body: 'Verbinde dein iPhone, iPad oder Android-Gerät mit demselben lokalen WLAN wie deinen Mac.',
      },
      {
        title: 'Datei rechtsklicken und „Als QR-Code teilen" wählen',
        body: 'FinderX startet einen lokalen HTTP-Server und öffnet ein übersichtliches QR-Code-Fenster.',
      },
      {
        title: 'Mit der Handykamera scannen und danach schließen',
        body: 'Tippe auf dem Handy auf den Link, um sofort herunterzuladen. Beim Schließen des QR-Fensters stoppt der Server sofort, sodass die Datei nicht offengelegt bleibt.',
      },
    ],
    checklist: [
      'Kein AirDrop und keine Messenger-App nötig — funktioniert auch mit Android.',
      'Die Download-Webseite folgt der in FinderX gewählten Sprache.',
      'Der Server fährt automatisch herunter, sobald du das Fenster schließt.',
    ],
    faqs: [
      {
        q: 'Funktioniert QR Web Share auch mit Android-Handys?',
        a: 'Ja. Jedes Handy mit Kamera und Webbrowser im selben WLAN kann den QR-Code scannen und die Datei herunterladen.',
      },
      {
        q: 'Ist die Datei nach dem Schließen des QR-Fensters noch erreichbar?',
        a: 'Nein. FinderX stoppt den lokalen Sharing-Server sofort, sobald das QR-Fenster geschlossen wird.',
      },
    ],
  },
  {
    slug: 'enable-finderx-extension-macos-settings',
    category: 'setup',
    badge: 'Einrichtung • macOS',
    shortTitle: 'Finder-Erweiterung aktivieren',
    title: 'FinderX aktivieren, fehlendes Menü beheben',
    excerpt:
      'So aktivierst du die Finder-Sync-Erweiterung von FinderX unter macOS Ventura, Sonoma und Sequoia — und startest den Finder neu, falls das Menü fehlt.',
    readTime: '2 Min. Lesezeit',
    specPill: 'macOS 13.0+',
    specs: [
      { label: 'Einstellungspfad', value: 'Systemeinstellungen → Datenschutz & Sicherheit → Erweiterungen → Finder' },
      { label: 'Kompatibilität', value: 'macOS 13 Ventura – macOS 15 Sequoia' },
      { label: 'Neustart-Kürzel', value: 'Wahl + Rechtsklick auf Finder → Neu starten' },
      { label: 'Architektur', value: 'Apple Silicon & Intel' },
    ],
    steps: [
      {
        title: 'FinderX nach der Installation einmal starten',
        body: 'Öffne FinderX aus deinem Programme-Ordner, damit macOS die Finder-Sync-Erweiterung registriert.',
      },
      {
        title: 'FinderX in den Systemeinstellungen aktivieren',
        body: 'Gehe zu Systemeinstellungen → Datenschutz & Sicherheit → Erweiterungen → Finder und aktiviere das Kontrollkästchen neben FinderX.',
      },
      {
        title: 'Falls nötig, Finder neu starten',
        body: 'Erscheint das Kontextmenü nicht sofort, halte die Wahltaste gedrückt, klicke mit der rechten Maustaste auf das Finder-Symbol im Dock und wähle „Neu starten".',
      },
    ],
    checklist: [
      'Stelle sicher, dass FinderX in /Programme installiert ist.',
      'Prüfe, ob FinderX unter Finder-Erweiterungen aktiviert ist.',
      'Verwende nur eine Kopie von FinderX, um doppelte Erweiterungs-Registrierungen zu vermeiden.',
    ],
    faqs: [
      {
        q: 'Warum muss ich FinderX manuell aktivieren?',
        a: 'Aus Sicherheitsgründen verlangt macOS, dass Nutzer Finder-Sync-Erweiterungen in den Systemeinstellungen ausdrücklich genehmigen.',
      },
    ],
  },
  {
    slug: 'customize-finder-right-click-menu',
    category: 'setup',
    badge: 'Einrichtung • Anpassung',
    shortTitle: 'Kontextmenü anpassen',
    title: 'Finder-Menüs anpassen, sortieren und gruppieren',
    excerpt:
      'Halte dein Mac-Kontextmenü schnell und aufgeräumt: Wähle Aktionen für die oberste Ebene, gruppiere Werkzeuge in Untermenüs und blende Unbenutztes aus.',
    readTime: '3 Min. Lesezeit',
    specPill: 'Menü-Layout',
    specs: [
      { label: 'Einträge oben', value: 'Reihenfolge anpassbar' },
      { label: 'Untermenü-Gruppierung', value: 'FinderX-Untermenü oder flach' },
      { label: 'Einträge ausblenden', value: 'Schalter pro Aktion' },
      { label: 'Sprachen', value: '31 integrierte Sprachen' },
    ],
    steps: [
      {
        title: 'FinderX-Einstellungen → Menü-Anpassung öffnen',
        body: 'Starte FinderX aus Programme oder der Menüleiste und öffne die Ansicht zur Menü-Anpassung.',
      },
      {
        title: 'Aktionen neu ordnen, gruppieren oder ausblenden',
        body: 'Lege deine täglichen Aktionen (wie Neue Datei oder Im Terminal öffnen) auf die oberste Ebene und packe selten Genutztes in ein Untermenü oder blende es aus.',
      },
    ],
    checklist: [
      'Änderungen synchronisieren sich über App Groups sofort mit der Finder-Sync-Erweiterung.',
      'App- und Menüsprache lassen sich auf Wunsch unabhängig von der Systemsprache wechseln.',
    ],
    faqs: [
      {
        q: 'Kann ich die Menüsprache von FinderX ändern?',
        a: 'Ja. FinderX unterstützt 31 Sprachen, und du kannst deine bevorzugte Sprache in den Einstellungen wählen.',
      },
    ],
  },
  {
    slug: 'finderx-vs-context-menu-menuist',
    category: 'setup',
    badge: 'Vergleich • macOS',
    shortTitle: 'FinderX vs. Alternativen',
    title: 'FinderX vs. Context Menu und Menuist im Vergleich',
    excerpt:
      'FinderX im Vergleich mit anderen Finder-Werkzeugen: native Swift-Performance, App Sandbox, lokales QR-Teilen und einmaliger Lifetime-Preis.',
    readTime: '4 Min. Lesezeit',
    specPill: 'Vergleich',
    specs: [
      { label: 'Tech-Stack', value: '100 % natives Swift + Finder Sync' },
      { label: 'Sicherheit', value: 'Apple App Sandbox aktiviert' },
      { label: 'Alleinstellung', value: 'Integriertes QR-Web-Teilen im lokalen WLAN' },
      { label: 'Preis', value: 'Kostenlose Grundlagen + 7 Tage Test + einmalig Lifetime' },
    ],
    steps: [
      {
        title: 'Natives Swift ohne schwere Laufzeitumgebung',
        body: 'FinderX ist nativ in Swift für macOS 13+ geschrieben und hält den Finder auf Apple-Silicon- und Intel-Macs reaktionsschnell.',
      },
      {
        title: 'Alle Alltagsaktionen + integriertes QR-Teilen',
        body: 'Neben Neuer Datei, Ausschneiden & Bewegen, Pfad kopieren, Verschieben/Kopieren/Alias und Im Terminal öffnen bringt FinderX einen lokalen WLAN-QR-Dateiserver mit.',
      },
      {
        title: 'Kein wiederkehrendes Abo nötig',
        body: 'Neue Datei und Im Terminal öffnen sind für immer kostenlos, dazu gibt es 7 Tage Pro-Testphase und eine einmalige Lifetime-Freischaltung.',
      },
    ],
    checklist: [
      'Vertrieb über den Mac App Store mit Apple App Sandbox.',
      '31 Sprachen werden von Haus aus unterstützt.',
      'Einmalkauf ohne monatliches Abo.',
    ],
    faqs: [
      {
        q: 'Kann ich Pro-Funktionen vor dem Kauf testen?',
        a: 'Ja, jede neue Installation enthält eine vollständige, 7-tägige kostenlose Testphase aller FinderX-Pro-Funktionen.',
      },
    ],
  },
  {
    slug: 'create-env-file-mac-finder',
    category: 'files',
    badge: 'Vorlagen • Kostenlos',
    shortTitle: '.env-Datei erstellen',
    title: '.env-Datei im Mac Finder ohne Terminal erstellen',
    excerpt:
      'Lege einmal eine .env-Vorlage in FinderX an und erstelle die Datei dann per Rechtsklick im Finder-Ordner deines Projekts — ganz ohne Terminal.',
    readTime: '3 Min. Lesezeit',
    specPill: '.env-Vorlage',
    specs: [
      { label: 'Funktion', value: 'Benutzerdefinierte Vorlagen' },
      { label: 'Dateityp', value: '.env und jede Dotfile' },
      { label: 'Einrichtung', value: 'Einmalige Vorlage' },
      { label: 'Tarif', value: 'Kostenlos' },
    ],
    steps: [
      {
        title: '.env-Vorlage in den FinderX-Einstellungen anlegen',
        body: 'Öffne FinderX-Einstellungen → Benutzerdefinierte Vorlagen und lege eine neue Vorlage mit der Erweiterung „env“ an. Lege als Startinhalt Platzhalter wie API_KEY= an, damit jede neue Datei gleich sinnvoll vorbefüllt ist.',
      },
      {
        title: 'Rechtsklick im Projektordner',
        body: 'Öffne im Finder den Projektordner, in den die .env-Datei gehört, und klicke mit der rechten Maustaste auf eine leere Stelle. Öffne das Untermenü „Neue Datei“ und wähle deine .env-Vorlage.',
      },
      {
        title: 'Werte im Editor eintragen',
        body: 'Doppelklicke die neue .env-Datei, um sie im Standardeditor zu öffnen, und trage die echten Werte ein. Die Datei entsteht direkt am richtigen Ort — Verschieben oder Umbenennen ist nicht nötig.',
      },
    ],
    checklist: [
      'FinderX muss unter Systemeinstellungen → Datenschutz & Sicherheit → Erweiterungen → Finder aktiviert sein.',
      'macOS blendet Dotfiles standardmäßig aus — drücke Befehlstaste + Umschalt + . im Finder, um deine neue .env-Datei einzublenden.',
      'Echte Geheimnisse gehören nicht in die Versionsverwaltung: Die .env-Datei bleibt im lokalen Projektordner und gehört weder in Screenshots noch in öffentliche Commits.',
    ],
    faqs: [
      {
        q: 'Warum kann ich im Finder keine .env-Datei direkt erstellen?',
        a: 'Der Finder hat keinen Befehl „Neue Datei“, und macOS blendet Dateien aus, die mit einem Punkt beginnen. Eine benutzerdefinierte FinderX-Vorlage legt einen .env-Eintrag direkt ins Rechtsklickmenü.',
      },
      {
        q: 'Kann ich auch andere Dotfiles wie .env.local oder .editorconfig erstellen?',
        a: 'Ja. Benutzerdefinierte Vorlagen akzeptieren jede Dateiendung, also funktionieren auch .env.local, .editorconfig und andere Dotfiles auf dieselbe Weise.',
      },
      {
        q: 'Ich habe die .env-Datei erstellt, sehe sie aber nicht im Finder. Wo ist sie?',
        a: 'Sie liegt in deinem Projektordner — macOS blendet Dotfiles nur aus. Drücke Befehlstaste + Umschalt + . im Finder, um versteckte Dateien einzublenden, oder öffne den Ordner in deinem Editor.',
      },
    ],
  },
  {
    slug: 'transfer-files-mac-to-android',
    category: 'share',
    badge: 'Pro • Lokales WLAN',
    shortTitle: 'Mac zu Android',
    title: 'Dateien vom Mac aufs Android-Handy übertragen – ohne Kabel',
    excerpt:
      'AirDrop funktioniert nur zwischen Apple-Geräten, also landet eine Datei vom Mac aufs Android-Handy meist als E-Mail an sich selbst. Mit FinderX klicken Sie die Datei mit der rechten Maustaste an, scannen den QR-Code mit der Android-Kamera und laden sie über Ihr lokales WLAN herunter – ohne Kabel, ohne Cloud-Upload und ohne App auf dem Handy.',
    readTime: '3 Min. Lesezeit',
    specPill: 'QR-Code-Download',
    specs: [
      { label: 'Tarif', value: 'FinderX Pro (7 Tage Testphase)' },
      { label: 'Übertragung', value: 'Lokaler HTTP-Server im WLAN' },
      { label: 'App auf Android nötig', value: 'Nein – Kamera + Browser' },
      { label: 'Cloud-Upload', value: 'Keiner (100 % lokal)' },
    ],
    steps: [
      {
        title: 'Mac und Android-Handy ins selbe WLAN bringen',
        body: 'Verbinden Sie beide Geräte mit demselben lokalen WLAN. Die Datei wandert direkt zwischen ihnen durch dieses Netz, sie müssen sich also gegenseitig erreichen können.',
      },
      {
        title: 'Datei rechts anklicken und QR-Code-Teilen wählen',
        body: 'Klicken Sie im Finder mit der rechten Maustaste auf die Datei und wählen Sie die QR-Code-Freigabe von FinderX. FinderX startet einen lokalen HTTP-Server und zeigt das QR-Code-Fenster.',
      },
      {
        title: 'QR-Code mit der Android-Kamera scannen',
        body: 'Richten Sie die Android-Kamera auf den QR-Code und tippen Sie auf den erscheinenden Link. Die Download-Seite öffnet sich im Handy-Browser – antippen und die Datei wird heruntergeladen.',
      },
      {
        title: 'QR-Fenster nach dem Download schließen',
        body: 'Beim Schließen des QR-Fensters stoppt der lokale Server sofort, und die Datei ist in Ihrem Netz nicht mehr erreichbar.',
      },
    ],
    checklist: [
      'Auf dem Android-Handy sind weder App noch Konto noch Kopplung nötig – Kamera und Browser genügen.',
      'Es wird nichts in eine Cloud hochgeladen; die Übertragung bleibt in Ihrem lokalen WLAN.',
      'Lädt die Download-Seite nicht, prüfen Sie, ob beide Geräte im selben Netz sind – Gäste- und Büro-WLANs lassen Geräte einander oft nicht sehen.',
    ],
    faqs: [
      {
        q: 'Warum kann ich Dateien nicht per AirDrop ans Android-Handy schicken?',
        a: 'AirDrop funktioniert nur zwischen Apple-Geräten. Für den Weg vom Mac zu Android braucht es eine andere Lösung, etwa den QR-Code-Download von FinderX über das lokale WLAN.',
      },
      {
        q: 'Muss ich auf dem Android-Handy etwas installieren?',
        a: 'Nein. Jedes Android-Handy mit Kamera und Webbrowser kann den QR-Code scannen und die Datei herunterladen.',
      },
      {
        q: 'Wird meine Datei bei der Übertragung ins Internet hochgeladen?',
        a: 'Nein. FinderX stellt die Datei über einen lokalen HTTP-Server in Ihrem eigenen WLAN bereit, und der Server stoppt, sobald Sie das QR-Fenster schließen.',
      },
    ],
  },
];


const FR_GUIDES: GuideItem[] = [
  {
    slug: 'create-new-file-finder-mac',
    category: 'files',
    badge: 'Nouveau fichier • Gratuit',
    shortTitle: 'Créer des fichiers dans Finder',
    title: 'Créer un fichier d’un clic droit dans Finder',
    excerpt:
      'Ajoutez texte (.txt), Markdown (.md), RTF, HTML, JSON, Python, scripts shell et .gitignore directement au menu contextuel de Finder sur macOS.',
    readTime: '3 min de lecture',
    specPill: '8 modèles et plus',
    specs: [
      { label: 'Tarif', value: 'Gratuit pour toujours' },
      { label: 'Formats inclus', value: 'TXT, MD, RTF, HTML, JSON, PY, SH, .gitignore' },
      { label: 'Modèles personnalisés', value: 'Pris en charge' },
      { label: 'Compatibilité macOS', value: 'macOS 13.0 Ventura+' },
    ],
    steps: [
      {
        title: 'Faites un clic droit dans un dossier du Finder',
        body: 'Accédez à un dossier, au Bureau ou à un emplacement de la barre latérale dans le Finder, puis faites un clic droit (ou un Ctrl-clic) sur une zone vide ou un élément existant.',
      },
      {
        title: 'Choisissez Nouveau fichier dans le menu FinderX',
        body: 'Survolez le sous-menu Nouveau fichier et choisissez Fichier texte (.txt), Markdown (.md), Document RTF (.rtf), Fichier HTML (.html), Fichier JSON (.json), Script Python (.py), Script shell (.sh) ou Git Ignore (.gitignore).',
      },
      {
        title: 'Ajoutez vos propres modèles de fichiers',
        body: 'Ouvrez les réglages de FinderX pour enregistrer des modèles personnalisés, afin que vos gabarits de projet apparaissent aux côtés des formats inclus.',
      },
    ],
    checklist: [
      'Activez FinderX dans Réglages Système → Confidentialité et sécurité → Extensions → Finder.',
      'Accordez l’accès au dossier si le bac à sable (App Sandbox) de macOS le demande.',
      'Épinglez Nouveau fichier au premier niveau de votre menu contextuel depuis les réglages de FinderX.',
    ],
    faqs: [
      {
        q: 'Créer de nouveaux fichiers avec FinderX est-il gratuit ?',
        a: 'Oui. Nouveau fichier (y compris les modèles de texte, Markdown, code et configuration inclus) est gratuit pour toujours, sans abonnement.',
      },
      {
        q: 'Est-ce que cela fonctionne sur le Bureau et dans iCloud Drive ?',
        a: 'Oui. Une fois l’extension FinderX activée, Nouveau fichier fonctionne dans les dossiers locaux, sur le Bureau, sur les disques externes et dans iCloud Drive.',
      },
    ],
  },
  {
    slug: 'create-markdown-python-scripts-finder',
    category: 'files',
    badge: 'Modèles • Gratuit',
    shortTitle: 'Modèles Markdown et code',
    title: 'Créer des fichiers Markdown et Python dans Finder',
    excerpt:
      'Inutile d’ouvrir un éditeur juste pour créer un .md, .py, .sh, .html ou .json vierge : générez des fichiers prêts à modifier là où vous naviguez.',
    readTime: '3 min de lecture',
    specPill: 'Modèles de code',
    specs: [
      { label: 'Formats de code', value: '.py, .sh, .html, .json, .gitignore' },
      { label: 'Formats de document', value: '.md, .txt, .rtf' },
      { label: 'Gabarits personnalisés', value: 'Pris en charge' },
      { label: 'Tarif', value: 'Gratuit' },
    ],
    steps: [
      {
        title: 'Ouvrez le dossier du projet dans le Finder',
        body: 'Parcourez votre dépôt, votre dossier de notes ou votre répertoire de scripts dans le Finder, sans passer par Terminal.',
      },
      {
        title: 'Choisissez le format de script ou de document',
        body: 'Faites un clic droit et sélectionnez Markdown (.md), Script Python (.py), Script shell (.sh), Fichier HTML (.html), Fichier JSON (.json) ou .gitignore.',
      },
      {
        title: 'Modifiez-le aussitôt dans votre app par défaut',
        body: 'Double-cliquez sur le fichier .md, .py, .sh, .html ou .json nouvellement créé, ou ouvrez le dossier dans Terminal depuis FinderX pour exécuter votre script.',
      },
    ],
    checklist: [
      'Gardez vos formats les plus utilisés activés dans les réglages de FinderX.',
      'Ajoutez des modèles personnalisés pour vos configurations ou en-têtes de README récurrents.',
      'Fonctionne nativement sur les Mac Apple silicon et Intel.',
    ],
    faqs: [
      {
        q: 'Puis-je créer des fichiers masqués comme .gitignore ?',
        a: 'Oui. Git Ignore (.gitignore) est inclus comme modèle dans le sous-menu Nouveau fichier.',
      },
    ],
  },
  {
    slug: 'open-terminal-from-finder',
    category: 'dev',
    badge: 'Développeurs • Gratuit',
    shortTitle: 'Ouvrir dans Terminal',
    title: 'Ouvrir un dossier Finder dans Terminal en un clic',
    excerpt:
      'Passez directement de n’importe quel dossier du Finder à Terminal de macOS, dans le répertoire exact — sans glisser de dossiers ni taper de commandes cd.',
    readTime: '3 min de lecture',
    specPill: 'Terminal',
    specs: [
      { label: 'Terminal', value: 'Gratuit pour toujours' },
      { label: 'Répertoire de travail', value: 'Dossier actuel du Finder' },
      { label: 'Gestion des chemins', value: 'Sûr avec espaces et Unicode' },
      { label: 'Architecture', value: 'Binaire universel' },
    ],
    steps: [
      {
        title: 'Faites un clic droit dans le dossier visé',
        body: 'Ouvrez un dossier dans le Finder et faites un clic droit sur un espace vide ou un sous-dossier.',
      },
      {
        title: 'Sélectionnez Ouvrir dans Terminal',
        body: 'FinderX lance Terminal de macOS directement sur le chemin de ce dossier, pour exécuter aussitôt vos commandes git, de compilation ou de script.',
      },
    ],
    checklist: [
      'Ouvrir dans Terminal est gratuit pour toujours dans FinderX.',
      'Aucune commande cd manuelle, aucun dossier à glisser dans Terminal.',
      'Fonctionne même avec des noms de dossier contenant des espaces ou des caractères Unicode.',
    ],
    faqs: [
      {
        q: 'Ouvrir dans Terminal est-il gratuit ?',
        a: 'Oui. Ouvrir dans Terminal fait partie des fonctions essentielles gratuites de FinderX, sans abonnement ni limite de durée.',
      },
    ],
  },
  {
    slug: 'custom-file-templates-finder-mac',
    category: 'files',
    badge: 'Modèles • Personnalisés',
    shortTitle: 'Modèles de fichiers personnalisés',
    title: 'Des modèles personnalisés pour le menu du Finder',
    excerpt:
      'Allez plus loin que les formats inclus : ajoutez vos propres modèles (Swift, configuration, en-têtes de README, scripts de démarrage) à FinderX.',
    readTime: '3 min de lecture',
    specPill: 'Modèles personnalisés',
    specs: [
      { label: 'Formats inclus', value: 'TXT, MD, Swift, RTF, HTML, JSON, PY, SH, .gitignore' },
      { label: 'Modèles personnalisés', value: 'Pris en charge dans les Réglages' },
      { label: 'Synchronisation', value: 'Instantanée via App Groups' },
      { label: 'macOS', value: 'macOS 13.0 Ventura+' },
    ],
    steps: [
      {
        title: 'Ouvrez Réglages FinderX → Modèles personnalisés',
        body: 'Lancez FinderX et ajoutez un nouveau modèle avec l’extension de fichier et le contenu de départ de votre choix.',
      },
      {
        title: 'Créez depuis n’importe quel dossier du Finder en un clic',
        body: 'Faites un clic droit dans le Finder, ouvrez le menu Nouveau fichier et sélectionnez votre modèle personnalisé pour générer un fichier prêt à l’emploi.',
      },
    ],
    checklist: [
      'Parfait pour les en-têtes de README, les fichiers Swift ou les modèles de configuration récurrents.',
      'Les modifications apparaissent immédiatement dans le menu contextuel du Finder.',
    ],
    faqs: [
      {
        q: 'Puis-je créer des fichiers Swift ou à extension personnalisée ?',
        a: 'Oui. Vous pouvez utiliser les modèles inclus ou définir vos propres modèles avec vos extensions dans les réglages de FinderX.',
      },
    ],
  },
  {
    slug: 'custom-shell-commands-finder-menu',
    category: 'dev',
    badge: 'Pro • Automatisation',
    shortTitle: 'Commandes shell personnalisées',
    title: 'Scripts shell dans le menu contextuel du Finder',
    excerpt:
      'Transformez vos commandes de terminal répétitives en actions en un clic dans le menu contextuel du Finder grâce aux commandes personnalisées de FinderX.',
    readTime: '4 min de lecture',
    specPill: 'Scripts shell',
    specs: [
      { label: 'Offre', value: 'FinderX Pro (essai de 7 jours)' },
      { label: 'Exécution', value: 'Directement depuis le clic droit du Finder' },
      { label: 'Cas d’usage', value: 'Git status, zip, nettoyage, scripts de compilation' },
      { label: 'Bac à sable', value: 'App Sandbox de macOS' },
    ],
    steps: [
      {
        title: 'Ouvrez Réglages FinderX → Commandes personnalisées',
        body: 'Créez une nouvelle commande, donnez-lui un libellé de menu clair et saisissez votre script shell.',
      },
      {
        title: 'Déclenchez-la depuis n’importe quel dossier du Finder',
        body: 'Faites un clic droit dans le Finder et sélectionnez votre commande personnalisée pour l’exécuter sur le fichier sélectionné ou le répertoire actuel.',
      },
    ],
    checklist: [
      'Testez d’abord votre commande dans Terminal pour vérifier son comportement.',
      'Inclus dans l’essai gratuit Pro de 7 jours et dans l’accès Lifetime.',
    ],
    faqs: [
      {
        q: 'Faut-il un abonnement pour les commandes personnalisées ?',
        a: 'Non. FinderX Pro est un achat unique Lifetime, et vous pouvez tester les commandes personnalisées gratuitement pendant l’essai de 7 jours.',
      },
    ],
  },
  {
    slug: 'cut-and-paste-files-mac-finder',
    category: 'workflow',
    badge: 'Pro • Flux de fichiers',
    shortTitle: 'Couper-coller de fichiers sur Mac',
    title: 'Couper-coller dans Finder, comme sous Windows',
    excerpt:
      'Retrouvez enfin les actions Couper et Coller dans le menu contextuel du Finder sur macOS, sans mémoriser Option+Commande+V.',
    readTime: '3 min de lecture',
    specPill: 'Couper-coller',
    specs: [
      { label: 'Offre', value: 'FinderX Pro (essai de 7 jours)' },
      { label: 'Actions', value: 'Couper et Coller dans le menu contextuel' },
      { label: 'Portée', value: 'Fichiers et dossiers' },
      { label: 'macOS', value: 'macOS 13.0 Ventura+' },
    ],
    steps: [
      {
        title: 'Faites un clic droit sur le fichier ou dossier à déplacer',
        body: 'Choisissez Couper dans le menu contextuel de FinderX au lieu de copier d’abord.',
      },
      {
        title: 'Allez dans le dossier de destination et choisissez Coller',
        body: 'Faites un clic droit dans le dossier de destination et cliquez sur Coller pour déplacer les éléments proprement.',
      },
    ],
    checklist: [
      'Idéal pour les utilisateurs venant de Windows à qui le couper-coller au clic droit manque.',
      'Fonctionne dans les dossiers locaux, sur le Bureau et sur les disques externes.',
    ],
    faqs: [
      {
        q: 'En quoi le couper-coller de FinderX diffère-t-il du Copier + Déplacer de macOS ?',
        a: 'Le Finder de macOS masque « Déplacer l’élément ici » derrière la touche Option pendant le collage. FinderX place Couper et Coller directement dans votre menu contextuel.',
      },
    ],
  },
  {
    slug: 'move-copy-create-alias-icloud-finder',
    category: 'workflow',
    badge: 'Pro • Actions rapides',
    shortTitle: 'Déplacer, copier et alias',
    title: 'Déplacer, copier, alias vers vos dossiers favoris',
    excerpt:
      'Envoyez des fichiers vers vos dossiers favoris ou iCloud Drive en un clic, ou créez des alias sans glisser entre plusieurs fenêtres du Finder.',
    readTime: '3 min de lecture',
    specPill: 'Déplacer / Copier / Alias',
    specs: [
      { label: 'Offre', value: 'FinderX Pro (essai de 7 jours)' },
      { label: 'Actions', value: 'Déplacer vers…, Copier vers…, Créer un alias dans…' },
      { label: 'iCloud Drive', value: 'Destination rapide intégrée' },
      { label: 'Favoris', value: 'Dossiers de destination personnalisés' },
    ],
    steps: [
      {
        title: 'Configurez vos dossiers de destination favoris dans les Réglages',
        body: 'Ajoutez les dossiers où vous rangez le plus souvent (Téléchargements, Projets, Archives) aux côtés d’iCloud Drive.',
      },
      {
        title: 'Faites un clic droit et choisissez Déplacer, Copier ou Créer un alias',
        body: 'Choisissez le dossier cible dans le sous-menu et FinderX s’occupe du transfert immédiatement.',
      },
    ],
    checklist: [
      'Idéal pour ranger le fouillis de Téléchargements et du Bureau.',
      'iCloud Drive est détecté automatiquement si vous êtes connecté.',
    ],
    faqs: [
      {
        q: 'Puis-je personnaliser les dossiers de Déplacer vers et Copier vers ?',
        a: 'Oui. Vous gérez vos dossiers de destination favoris dans les réglages de FinderX.',
      },
    ],
  },
  {
    slug: 'copy-file-path-posix-url-mac',
    category: 'share',
    badge: 'Pro • Outils de chemin',
    shortTitle: 'Copier le chemin (POSIX / URL / HFS)',
    title: 'Copier les chemins : POSIX, URL, HFS, échappé',
    excerpt:
      'Copiez les chemins exacts de fichiers ou dossiers au format Unix/POSIX, URL de fichier, HFS, échappé pour le shell ou nom seul, directement depuis le Finder.',
    readTime: '3 min de lecture',
    specPill: 'Chemins multi-formats',
    specs: [
      { label: 'Offre', value: 'FinderX Pro (essai de 7 jours)' },
      { label: 'Formats', value: 'POSIX/Unix, HFS, URL, échappé, nom de fichier' },
      { label: 'Sélection multiple', value: 'Prise en charge' },
      { label: 'Presse-papiers', value: 'Copie instantanée + retour HUD' },
    ],
    steps: [
      {
        title: 'Faites un clic droit sur un ou plusieurs fichiers ou dossiers',
        body: 'Sélectionnez les éléments dont vous avez besoin du chemin dans Terminal, des scripts, des e-mails ou de la documentation.',
      },
      {
        title: 'Choisissez le format dans Copier le chemin',
        body: 'Choisissez entre chemin POSIX standard, chemin échappé pour le shell, URL file://, chemin HFS ou nom de fichier seul.',
      },
    ],
    checklist: [
      'Utilisez le chemin échappé pour coller dans des commandes Terminal contenant des espaces.',
      'Utilisez l’URL de fichier pour lier des fichiers locaux dans des documents ou des navigateurs.',
    ],
    faqs: [
      {
        q: 'Copier le chemin affiche-t-il une confirmation ?',
        a: 'Oui, FinderX affiche une notification HUD épurée confirmant le chemin copié.',
      },
    ],
  },
  {
    slug: 'share-files-mac-to-phone-qr-code',
    category: 'share',
    badge: 'Pro • Wi-Fi local',
    shortTitle: 'Partage par QR vers le téléphone',
    title: 'Partager des fichiers du Mac vers l’iPhone par QR',
    excerpt:
      'Un serveur HTTP sur le Wi-Fi de votre Mac, un QR code à scanner avec le téléphone, et le fichier se télécharge — sans cloud, arrêt automatique à la fermeture.',
    readTime: '3 min de lecture',
    specPill: 'QR en Wi-Fi local',
    specs: [
      { label: 'Offre', value: 'FinderX Pro (essai de 7 jours)' },
      { label: 'Transport', value: 'Serveur HTTP en Wi-Fi local' },
      { label: 'Envoi dans le cloud', value: 'Aucun (100 % local)' },
      { label: 'Sécurité', value: 'Arrêt automatique à la fermeture de la fenêtre QR' },
    ],
    steps: [
      {
        title: 'Vérifiez que le Mac et le téléphone sont sur le même Wi-Fi',
        body: 'Connectez votre iPhone, iPad ou appareil Android au même réseau Wi-Fi local que votre Mac.',
      },
      {
        title: 'Faites un clic droit sur le fichier et choisissez Partager par QR code',
        body: 'FinderX démarre un serveur HTTP local et ouvre une fenêtre QR code épurée.',
      },
      {
        title: 'Scannez avec l’appareil photo du téléphone, puis fermez',
        body: 'Touchez le lien sur votre téléphone pour télécharger immédiatement. Fermer la fenêtre QR arrête le serveur aussitôt, pour que le fichier ne reste jamais exposé.',
      },
    ],
    checklist: [
      'Pas besoin d’AirDrop ni d’app de messagerie — fonctionne aussi avec Android.',
      'La page de téléchargement suit la langue choisie dans FinderX.',
      'Le serveur s’arrête automatiquement dès que vous fermez la fenêtre.',
    ],
    faqs: [
      {
        q: 'Le partage web par QR fonctionne-t-il avec les téléphones Android ?',
        a: 'Oui. Tout téléphone doté d’un appareil photo et d’un navigateur web sur le même Wi-Fi peut scanner le QR code et télécharger le fichier.',
      },
      {
        q: 'Le fichier reste-t-il accessible après la fermeture de la fenêtre QR ?',
        a: 'Non. FinderX arrête immédiatement le serveur de partage local dès que la fenêtre QR est fermée.',
      },
    ],
  },
  {
    slug: 'enable-finderx-extension-macos-settings',
    category: 'setup',
    badge: 'Configuration • macOS',
    shortTitle: 'Activer l’extension Finder',
    title: 'Activer FinderX dans les Réglages, menu absent',
    excerpt:
      'Guide pas à pas pour activer l’extension Finder Sync de FinderX sous macOS Ventura, Sonoma et Sequoia, et relancer le Finder si le menu n’apparaît pas.',
    readTime: '2 min de lecture',
    specPill: 'macOS 13.0+',
    specs: [
      { label: 'Chemin de réglage', value: 'Réglages Système → Confidentialité et sécurité → Extensions → Finder' },
      { label: 'Compatibilité', value: 'macOS 13 Ventura – macOS 15 Sequoia' },
      { label: 'Raccourci de relance', value: 'Option + clic droit sur Finder → Relancer' },
      { label: 'Architecture', value: 'Apple silicon et Intel' },
    ],
    steps: [
      {
        title: 'Lancez FinderX une fois après l’installation',
        body: 'Ouvrez FinderX depuis votre dossier Applications pour que macOS enregistre l’extension Finder Sync.',
      },
      {
        title: 'Activez FinderX dans les Réglages Système',
        body: 'Allez dans Réglages Système → Confidentialité et sécurité → Extensions → Finder et cochez la case à côté de FinderX.',
      },
      {
        title: 'Relancez le Finder si nécessaire',
        body: 'Si le menu contextuel n’apparaît pas tout de suite, maintenez la touche Option, faites un clic droit sur l’icône du Finder dans le Dock et choisissez Relancer.',
      },
    ],
    checklist: [
      'Assurez-vous que FinderX est installé dans /Applications.',
      'Vérifiez que FinderX est coché sous Extensions du Finder.',
      'N’utilisez qu’une seule copie de FinderX pour éviter les enregistrements d’extension en double.',
    ],
    faqs: [
      {
        q: 'Pourquoi dois-je activer FinderX manuellement ?',
        a: 'Pour des raisons de sécurité, macOS exige que vous approuviez explicitement les extensions Finder Sync dans les Réglages Système.',
      },
    ],
  },
  {
    slug: 'customize-finder-right-click-menu',
    category: 'setup',
    badge: 'Configuration • Personnalisation',
    shortTitle: 'Personnaliser le menu contextuel',
    title: 'Personnaliser et réorganiser les menus du Finder',
    excerpt:
      'Gardez le menu contextuel de votre Mac rapide et épuré : choisissez les actions de premier niveau, regroupez les outils en sous-menus et masquez les inutiles.',
    readTime: '3 min de lecture',
    specPill: 'Disposition du menu',
    specs: [
      { label: 'Éléments de premier niveau', value: 'Ordre personnalisable' },
      { label: 'Regroupement en sous-menus', value: 'Sous-menu FinderX ou à plat' },
      { label: 'Masquer des éléments', value: 'Interrupteur par action' },
      { label: 'Langues', value: '31 langues intégrées' },
    ],
    steps: [
      {
        title: 'Ouvrez Réglages FinderX → Personnalisation du menu',
        body: 'Lancez FinderX depuis Applications ou la barre des menus et ouvrez la vue de personnalisation du menu.',
      },
      {
        title: 'Réorganisez, regroupez ou masquez les actions',
        body: 'Placez vos actions quotidiennes (comme Nouveau fichier ou Ouvrir dans Terminal) au niveau racine et rangez les moins fréquentes dans un sous-menu ou masquez-les.',
      },
    ],
    checklist: [
      'Les modifications se synchronisent instantanément avec l’extension Finder Sync via App Groups.',
      'Changez la langue de l’app et du menu indépendamment de la langue du système si vous le souhaitez.',
    ],
    faqs: [
      {
        q: 'Puis-je changer la langue du menu de FinderX ?',
        a: 'Oui. FinderX prend en charge 31 langues et vous laisse choisir celle que vous préférez dans les Réglages.',
      },
    ],
  },
  {
    slug: 'finderx-vs-context-menu-menuist',
    category: 'setup',
    badge: 'Comparatif • macOS',
    shortTitle: 'FinderX face aux alternatives',
    title: 'FinderX face à Context Menu et Menuist',
    excerpt:
      'Comparez FinderX aux autres outils de menu contextuel pour Mac : performances natives en Swift, sécurité App Sandbox, partage QR local et tarif Lifetime unique.',
    readTime: '4 min de lecture',
    specPill: 'Comparatif',
    specs: [
      { label: 'Technologie', value: '100 % Swift natif + Finder Sync' },
      { label: 'Sécurité', value: 'App Sandbox d’Apple activé' },
      { label: 'Fonction unique', value: 'Partage web par QR en Wi-Fi local intégré' },
      { label: 'Tarif', value: 'Essentiels gratuits + essai de 7 jours + Lifetime unique' },
    ],
    steps: [
      {
        title: 'Swift natif, sans moteur d’exécution lourd',
        body: 'FinderX est écrit nativement en Swift pour macOS 13 et versions ultérieures, et garde le Finder réactif sur les Mac Apple silicon et Intel.',
      },
      {
        title: 'Toutes les actions du quotidien + le partage QR intégré',
        body: 'En plus de Nouveau fichier, Couper et Déplacer, Copier le chemin, Déplacer/Copier/Alias et Ouvrir dans Terminal, FinderX inclut un serveur de fichiers local par QR en Wi-Fi.',
      },
      {
        title: 'Aucun abonnement récurrent requis',
        body: 'Nouveau fichier et Ouvrir dans Terminal sont gratuits pour toujours, avec un essai Pro de 7 jours et un déblocage Lifetime en un seul paiement.',
      },
    ],
    checklist: [
      'Distribution via le Mac App Store avec l’App Sandbox d’Apple.',
      '31 langues prises en charge dès le départ.',
      'Achat unique, sans abonnement mensuel.',
    ],
    faqs: [
      {
        q: 'Puis-je essayer les fonctions Pro avant d’acheter ?',
        a: 'Oui, chaque nouvelle installation inclut un essai gratuit complet de 7 jours de toutes les fonctions Pro de FinderX.',
      },
    ],
  },
  {
    slug: 'create-env-file-mac-finder',
    category: 'files',
    badge: 'Modèles • Gratuit',
    shortTitle: 'Créer un fichier .env',
    title: 'Créer un fichier .env dans Finder sans Terminal',
    excerpt:
      'Ajoutez un modèle .env dans FinderX, puis créez le fichier par clic droit dans le dossier de votre projet — sans Terminal ni astuce TextEdit.',
    readTime: '3 min de lecture',
    specPill: 'Modèle .env',
    specs: [
      { label: 'Fonction', value: 'Modèles personnalisés' },
      { label: 'Type de fichier', value: '.env et tout fichier caché' },
      { label: 'Configuration', value: 'Modèle unique' },
      { label: 'Formule', value: 'Gratuit' },
    ],
    steps: [
      {
        title: 'Ajouter un modèle .env dans les réglages de FinderX',
        body: 'Ouvrez Réglages de FinderX → Modèles personnalisés et ajoutez un modèle avec l’extension « env ». Mettez des lignes d’exemple comme API_KEY= dans le contenu initial pour que chaque nouveau fichier parte d’une base propre.',
      },
      {
        title: 'Clic droit dans votre dossier de projet',
        body: 'Dans le Finder, ouvrez le dossier du projet où le fichier .env doit aller et faites un clic droit sur un espace vide. Ouvrez le sous-menu Nouveau fichier et choisissez votre modèle .env.',
      },
      {
        title: 'Modifier les valeurs dans votre éditeur',
        body: 'Double-cliquez sur le nouveau fichier .env pour l’ouvrir dans votre éditeur par défaut et renseignez les vraies valeurs. Le fichier est créé sur place, rien à déplacer ni à renommer.',
      },
    ],
    checklist: [
      'FinderX doit être activé dans Réglages Système → Confidentialité et sécurité → Extensions → Finder.',
      'macOS masque par défaut les fichiers commençant par un point : appuyez sur Commande + Maj + . dans le Finder pour afficher votre nouveau fichier .env.',
      'Ne versez pas vos vrais secrets dans le contrôle de version : le fichier .env reste dans votre dossier de projet local, pas dans une capture d’écran ni dans un commit public.',
    ],
    faqs: [
      {
        q: 'Pourquoi ne puis-je pas créer un fichier .env directement dans le Finder ?',
        a: 'Le Finder n’a pas de commande Nouveau fichier et macOS masque les fichiers qui commencent par un point. Un modèle personnalisé FinderX ajoute une entrée .env directement dans le menu contextuel.',
      },
      {
        q: 'Puis-je créer d’autres fichiers cachés comme .env.local ou .editorconfig ?',
        a: 'Oui. Les modèles personnalisés acceptent n’importe quelle extension, donc .env.local, .editorconfig et autres fichiers cachés fonctionnent de la même façon.',
      },
      {
        q: 'J’ai créé le fichier .env mais je ne le vois pas dans le Finder. Où est-il ?',
        a: 'Il est dans votre dossier de projet — macOS masque simplement les fichiers cachés. Appuyez sur Commande + Maj + . dans le Finder pour afficher les fichiers masqués, ou ouvrez le dossier dans votre éditeur.',
      },
    ],
  },
  {
    slug: 'transfer-files-mac-to-android',
    category: 'share',
    badge: 'Pro • Wi-Fi local',
    shortTitle: 'Mac vers Android',
    title: 'Transférer des fichiers d’un Mac vers Android sans câble',
    excerpt:
      'AirDrop ne fonctionne qu’entre appareils Apple, donc envoyer un fichier d’un Mac vers un téléphone Android finit souvent en e-mail à soi-même. Avec FinderX, faites un clic droit sur le fichier, scannez le code QR avec l’appareil photo Android et téléchargez-le via votre Wi-Fi local : sans câble, sans envoi vers le cloud et sans application à installer sur le téléphone.',
    readTime: '3 min de lecture',
    specPill: 'Téléchargement par QR',
    specs: [
      { label: 'Formule', value: 'FinderX Pro (essai de 7 jours)' },
      { label: 'Transport', value: 'Serveur HTTP en Wi-Fi local' },
      { label: 'Application Android requise', value: 'Aucune : appareil photo + navigateur' },
      { label: 'Envoi vers le cloud', value: 'Aucun (100 % local)' },
    ],
    steps: [
      {
        title: 'Mettez le Mac et le téléphone Android sur le même Wi-Fi',
        body: 'Connectez les deux appareils au même réseau Wi-Fi local. Le fichier circule directement entre eux sur ce réseau, ils doivent donc pouvoir se joindre.',
      },
      {
        title: 'Clic droit sur le fichier, puis partage par code QR',
        body: 'Dans le Finder, faites un clic droit sur le fichier à envoyer et choisissez l’action de partage par code QR de FinderX. FinderX démarre un serveur HTTP local et affiche la fenêtre du code QR.',
      },
      {
        title: 'Scannez le code QR avec l’appareil photo Android',
        body: 'Pointez l’appareil photo Android vers le code QR et touchez le lien qui apparaît. La page de téléchargement s’ouvre dans le navigateur du téléphone : touchez pour télécharger le fichier.',
      },
      {
        title: 'Fermez la fenêtre du QR une fois le téléchargement terminé',
        body: 'Fermer la fenêtre du QR arrête immédiatement le serveur local : le fichier n’est plus accessible sur votre réseau.',
      },
    ],
    checklist: [
      'Côté Android, ni application, ni compte, ni appairage : l’appareil photo et un navigateur suffisent.',
      'Rien n’est envoyé vers un service cloud ; le transfert reste sur votre Wi-Fi local.',
      'Si la page de téléchargement ne se charge pas, vérifiez que les deux appareils sont sur le même réseau : les Wi-Fi invités ou de bureau empêchent parfois les appareils de se voir.',
    ],
    faqs: [
      {
        q: 'Pourquoi AirDrop ne peut-il pas envoyer de fichiers vers Android ?',
        a: 'AirDrop ne fonctionne qu’entre appareils Apple. Pour passer d’un Mac à Android, il faut une autre méthode, comme le téléchargement par code QR en Wi-Fi local de FinderX.',
      },
      {
        q: 'Faut-il installer quelque chose sur le téléphone Android ?',
        a: 'Non. Tout téléphone Android doté d’un appareil photo et d’un navigateur web peut scanner le code QR et télécharger le fichier.',
      },
      {
        q: 'Mon fichier est-il envoyé sur Internet pendant le transfert ?',
        a: 'Non. FinderX sert le fichier depuis un serveur HTTP local sur votre propre réseau Wi-Fi, et le serveur s’arrête dès que vous fermez la fenêtre du QR.',
      },
    ],
  },
];


const PT_BR_GUIDES: GuideItem[] = [
  {
    slug: 'create-new-file-finder-mac',
    category: 'files',
    badge: 'Arquivo novo • Grátis',
    shortTitle: 'Criar arquivos no Finder',
    title: 'Crie um arquivo novo com o botão direito no Finder',
    excerpt:
      'Adicione arquivos de texto (.txt), Markdown (.md), RTF, HTML, JSON, Python, scripts de shell e .gitignore direto ao menu contextual do Finder no macOS.',
    readTime: '3 min de leitura',
    specPill: 'Mais de 8 modelos',
    specs: [
      { label: 'Preço', value: 'Grátis para sempre' },
      { label: 'Formatos incluídos', value: 'TXT, MD, RTF, HTML, JSON, PY, SH, .gitignore' },
      { label: 'Modelos personalizados', value: 'Suportados' },
      { label: 'Suporte ao macOS', value: 'macOS 13.0 Ventura+' },
    ],
    steps: [
      {
        title: 'Clique com o botão direito em uma pasta do Finder',
        body: 'Vá até qualquer pasta, a Mesa ou um local da barra lateral no Finder e clique com o botão direito (ou Control-clique) em uma área vazia ou em um item existente.',
      },
      {
        title: 'Escolha Arquivo Novo no menu do FinderX',
        body: 'Passe o cursor sobre o submenu Arquivo Novo e escolha Arquivo de Texto (.txt), Markdown (.md), Documento RTF (.rtf), Arquivo HTML (.html), Arquivo JSON (.json), Script Python (.py), Script de Shell (.sh) ou Git Ignore (.gitignore).',
      },
      {
        title: 'Adicione seus próprios modelos de arquivo',
        body: 'Abra os ajustes do FinderX para registrar modelos personalizados, para que seus textos-base de projeto apareçam junto aos formatos incluídos.',
      },
    ],
    checklist: [
      'Ative o FinderX em Ajustes do Sistema → Privacidade e Segurança → Extensões → Finder.',
      'Conceda acesso à pasta se o App Sandbox do macOS solicitar.',
      'Use os ajustes do FinderX para fixar Arquivo Novo no primeiro nível do menu contextual.',
    ],
    faqs: [
      {
        q: 'Criar arquivos novos com o FinderX é grátis?',
        a: 'Sim. O Arquivo Novo (incluindo os modelos de texto, Markdown, código e configuração) é grátis para sempre, sem assinatura.',
      },
      {
        q: 'Funciona na Mesa e no iCloud Drive?',
        a: 'Sim. Com a extensão do FinderX ativada, o Arquivo Novo funciona em pastas locais, na Mesa, em discos externos e no iCloud Drive.',
      },
    ],
  },
  {
    slug: 'create-markdown-python-scripts-finder',
    category: 'files',
    badge: 'Modelos • Grátis',
    shortTitle: 'Modelos Markdown e de código',
    title: 'Crie arquivos Markdown e Python direto no Finder',
    excerpt:
      'Nada de abrir um editor só para criar um .md, .py, .sh, .html ou .json em branco — gere arquivos prontos para editar exatamente onde você está navegando.',
    readTime: '3 min de leitura',
    specPill: 'Modelos para devs',
    specs: [
      { label: 'Formatos de código', value: '.py, .sh, .html, .json, .gitignore' },
      { label: 'Formatos de documento', value: '.md, .txt, .rtf' },
      { label: 'Textos-base personalizados', value: 'Suportados' },
      { label: 'Preço', value: 'Grátis' },
    ],
    steps: [
      {
        title: 'Abra a pasta do projeto no Finder',
        body: 'Navegue até seu repositório, pasta de notas ou diretório de scripts no Finder, sem mudar para o Terminal.',
      },
      {
        title: 'Escolha o formato de script ou documento',
        body: 'Clique com o botão direito e selecione Markdown (.md), Script Python (.py), Script de Shell (.sh), Arquivo HTML (.html), Arquivo JSON (.json) ou .gitignore.',
      },
      {
        title: 'Edite na hora no seu app padrão',
        body: 'Dê um duplo clique no arquivo .md, .py, .sh, .html ou .json recém-criado, ou abra a pasta no Terminal a partir do FinderX para executar seu script.',
      },
    ],
    checklist: [
      'Mantenha seus formatos mais usados ativados nos ajustes do FinderX.',
      'Adicione modelos personalizados para configurações recorrentes ou cabeçalhos de README.',
      'Funciona nativamente em Macs com Apple silicon e Intel.',
    ],
    faqs: [
      {
        q: 'Posso criar arquivos ocultos como .gitignore?',
        a: 'Sim. O Git Ignore (.gitignore) está incluído como modelo no submenu Arquivo Novo.',
      },
    ],
  },
  {
    slug: 'open-terminal-from-finder',
    category: 'dev',
    badge: 'Desenvolvedores • Grátis',
    shortTitle: 'Abrir no Terminal',
    title: 'Abra uma pasta do Finder no Terminal com um clique',
    excerpt:
      'Vá direto de qualquer pasta do Finder para o Terminal do macOS, exatamente naquele diretório — sem arrastar pastas nem digitar comandos cd.',
    readTime: '3 min de leitura',
    specPill: 'Terminal',
    specs: [
      { label: 'Terminal', value: 'Grátis para sempre' },
      { label: 'Diretório de trabalho', value: 'Pasta atual do Finder' },
      { label: 'Tratamento de caminhos', value: 'Seguro com espaços e Unicode' },
      { label: 'Arquitetura', value: 'Binário universal' },
    ],
    steps: [
      {
        title: 'Clique com o botão direito dentro da pasta desejada',
        body: 'Abra qualquer pasta no Finder e clique com o botão direito em um espaço vazio ou em uma subpasta.',
      },
      {
        title: 'Selecione Abrir no Terminal',
        body: 'O FinderX abre o Terminal do macOS direto no caminho daquela pasta, para você executar comandos de git, build ou scripts imediatamente.',
      },
    ],
    checklist: [
      'Abrir no Terminal é grátis para sempre no FinderX.',
      'Sem comandos cd manuais nem arrastar pastas para o Terminal.',
      'Funciona até com nomes de pasta com espaços ou caracteres Unicode.',
    ],
    faqs: [
      {
        q: 'Abrir no Terminal é grátis?',
        a: 'Sim. Abrir no Terminal faz parte dos recursos essenciais gratuitos do FinderX, sem assinatura e sem limite de tempo.',
      },
    ],
  },
  {
    slug: 'custom-file-templates-finder-mac',
    category: 'files',
    badge: 'Modelos • Personalizados',
    shortTitle: 'Modelos de arquivo personalizados',
    title: 'Modelos personalizados para o menu do Finder',
    excerpt:
      'Vá além dos formatos incluídos: adicione seus próprios modelos (Swift, configuração, cabeçalhos de README, scripts iniciais) ao FinderX.',
    readTime: '3 min de leitura',
    specPill: 'Modelos personalizados',
    specs: [
      { label: 'Formatos incluídos', value: 'TXT, MD, Swift, RTF, HTML, JSON, PY, SH, .gitignore' },
      { label: 'Modelos personalizados', value: 'Suportados nos Ajustes' },
      { label: 'Sincronização', value: 'Instantânea via App Groups' },
      { label: 'macOS', value: 'macOS 13.0 Ventura+' },
    ],
    steps: [
      {
        title: 'Abra Ajustes do FinderX → Modelos personalizados',
        body: 'Inicie o FinderX e adicione um novo modelo com a extensão de arquivo e o conteúdo inicial que você preferir.',
      },
      {
        title: 'Crie de qualquer pasta do Finder com um clique',
        body: 'Clique com o botão direito no Finder, abra o menu Arquivo Novo e selecione seu modelo personalizado para gerar um arquivo pronto para uso.',
      },
    ],
    checklist: [
      'Ótimo para cabeçalhos de README, arquivos Swift ou modelos de configuração recorrentes.',
      'As alterações aparecem na hora no menu contextual do Finder.',
    ],
    faqs: [
      {
        q: 'Posso criar arquivos Swift ou com extensões próprias?',
        a: 'Sim. Você pode usar os modelos incluídos ou definir modelos personalizados com suas próprias extensões nos ajustes do FinderX.',
      },
    ],
  },
  {
    slug: 'custom-shell-commands-finder-menu',
    category: 'dev',
    badge: 'Pro • Automação',
    shortTitle: 'Comandos de shell personalizados',
    title: 'Scripts de shell no menu contextual do Finder',
    excerpt:
      'Transforme comandos de terminal repetitivos em ações de um clique no menu contextual do Finder com os comandos personalizados do FinderX.',
    readTime: '4 min de leitura',
    specPill: 'Scripts de shell',
    specs: [
      { label: 'Plano', value: 'FinderX Pro (teste de 7 dias)' },
      { label: 'Execução', value: 'Direto do clique com o botão direito no Finder' },
      { label: 'Casos de uso', value: 'Git status, zip, limpeza, scripts de build' },
      { label: 'Sandbox', value: 'App Sandbox do macOS' },
    ],
    steps: [
      {
        title: 'Abra Ajustes do FinderX → Comandos personalizados',
        body: 'Crie uma nova entrada de comando, dê um nome claro para o menu e insira seu script de shell.',
      },
      {
        title: 'Dispare de qualquer pasta do Finder',
        body: 'Clique com o botão direito no Finder e selecione seu comando personalizado para executá-lo no arquivo selecionado ou no diretório atual.',
      },
    ],
    checklist: [
      'Teste seu comando no Terminal primeiro para confirmar o comportamento esperado.',
      'Incluído no teste gratuito do Pro de 7 dias e no acesso Lifetime.',
    ],
    faqs: [
      {
        q: 'Preciso de assinatura para os comandos personalizados?',
        a: 'Não. O FinderX Pro é uma compra única Lifetime, e você pode testar os comandos personalizados de graça durante o teste de 7 dias.',
      },
    ],
  },
  {
    slug: 'cut-and-paste-files-mac-finder',
    category: 'workflow',
    badge: 'Pro • Fluxo de arquivos',
    shortTitle: 'Recortar e colar arquivos no Mac',
    title: 'Recorte e cole arquivos no Finder, como no Windows',
    excerpt:
      'Finalmente, as conhecidas ações Recortar e Colar no menu contextual do Finder no macOS, sem precisar memorizar Option+Command+V.',
    readTime: '3 min de leitura',
    specPill: 'Recortar e colar',
    specs: [
      { label: 'Plano', value: 'FinderX Pro (teste de 7 dias)' },
      { label: 'Ações', value: 'Recortar e Colar no menu contextual' },
      { label: 'Abrangência', value: 'Arquivos e pastas' },
      { label: 'macOS', value: 'macOS 13.0 Ventura+' },
    ],
    steps: [
      {
        title: 'Clique com o botão direito no arquivo ou pasta que quer mover',
        body: 'Escolha Recortar no menu contextual do FinderX, em vez de copiar primeiro.',
      },
      {
        title: 'Vá até a pasta de destino e escolha Colar',
        body: 'Clique com o botão direito dentro da pasta de destino e clique em Colar para mover os itens sem complicação.',
      },
    ],
    checklist: [
      'Ótimo para quem veio do Windows e sente falta de Recortar e Colar com o botão direito.',
      'Funciona em pastas locais, na Mesa e em discos externos.',
    ],
    faqs: [
      {
        q: 'Qual a diferença do Recortar e Colar do FinderX para o Copiar + Mover do macOS?',
        a: 'O Finder do macOS esconde o Mover Item Aqui atrás da tecla Option durante a colagem. O FinderX coloca Recortar e Colar direto no menu contextual.',
      },
    ],
  },
  {
    slug: 'move-copy-create-alias-icloud-finder',
    category: 'workflow',
    badge: 'Pro • Ações rápidas',
    shortTitle: 'Mover, copiar e criar alias',
    title: 'Mova, copie e crie alias para pastas favoritas',
    excerpt:
      'Envie arquivos para suas pastas favoritas ou para o iCloud Drive com um clique, ou crie alias sem arrastar entre várias janelas do Finder.',
    readTime: '3 min de leitura',
    specPill: 'Mover / Copiar / Alias',
    specs: [
      { label: 'Plano', value: 'FinderX Pro (teste de 7 dias)' },
      { label: 'Ações', value: 'Mover para…, Copiar para…, Criar alias em…' },
      { label: 'iCloud Drive', value: 'Destino rápido integrado' },
      { label: 'Favoritos', value: 'Pastas de destino personalizadas' },
    ],
    steps: [
      {
        title: 'Configure as pastas de destino favoritas nos Ajustes',
        body: 'Adicione as pastas onde você mais organiza (Downloads, Projetos, Arquivo) ao lado do iCloud Drive.',
      },
      {
        title: 'Clique com o botão direito e escolha Mover para, Copiar para ou Criar alias',
        body: 'Escolha a pasta de destino no submenu e o FinderX cuida da transferência na hora.',
      },
    ],
    checklist: [
      'Ideal para organizar a bagunça de Downloads e da Mesa.',
      'O iCloud Drive é detectado automaticamente quando você está com a sessão iniciada.',
    ],
    faqs: [
      {
        q: 'Posso personalizar as pastas de Mover para e Copiar para?',
        a: 'Sim. Você gerencia suas pastas de destino favoritas nos ajustes do FinderX.',
      },
    ],
  },
  {
    slug: 'copy-file-path-posix-url-mac',
    category: 'share',
    badge: 'Pro • Ferramentas de caminho',
    shortTitle: 'Copiar caminho (POSIX / URL / HFS)',
    title: 'Copie caminhos: POSIX, URL, HFS e com escape',
    excerpt:
      'Copie caminhos exatos de arquivos ou pastas em formato Unix/POSIX, URL de arquivo, HFS, com escape para shell ou só o nome, direto do Finder.',
    readTime: '3 min de leitura',
    specPill: 'Caminhos em vários formatos',
    specs: [
      { label: 'Plano', value: 'FinderX Pro (teste de 7 dias)' },
      { label: 'Formatos', value: 'POSIX/Unix, HFS, URL, com escape, nome do arquivo' },
      { label: 'Seleção múltipla', value: 'Suportada' },
      { label: 'Área de transferência', value: 'Cópia instantânea + retorno HUD' },
    ],
    steps: [
      {
        title: 'Clique com o botão direito em um ou mais arquivos ou pastas',
        body: 'Selecione os itens cujos caminhos você precisa no Terminal, em scripts, e-mails ou documentação.',
      },
      {
        title: 'Escolha o formato em Copiar caminho',
        body: 'Escolha entre caminho POSIX padrão, caminho com escape para shell, URL file://, caminho HFS ou só o nome do arquivo.',
      },
    ],
    checklist: [
      'Use o caminho com escape ao colar em comandos do Terminal com espaços.',
      'Use a URL de arquivo ao vincular arquivos locais em documentos ou navegadores.',
    ],
    faqs: [
      {
        q: 'Copiar caminho mostra alguma confirmação?',
        a: 'Sim, o FinderX exibe uma notificação HUD discreta confirmando o caminho copiado.',
      },
    ],
  },
  {
    slug: 'share-files-mac-to-phone-qr-code',
    category: 'share',
    badge: 'Pro • Wi-Fi local',
    shortTitle: 'Compartilhar por QR para o celular',
    title: 'Compartilhe arquivos do Mac para o iPhone via QR',
    excerpt:
      'Um servidor HTTP local no Wi-Fi do seu Mac, um QR code para escanear com o celular e o arquivo baixa na hora — sem nuvem, com parada automática ao fechar.',
    readTime: '3 min de leitura',
    specPill: 'QR via Wi-Fi local',
    specs: [
      { label: 'Plano', value: 'FinderX Pro (teste de 7 dias)' },
      { label: 'Transporte', value: 'Servidor HTTP via Wi-Fi local' },
      { label: 'Upload para a nuvem', value: 'Nenhum (100% local)' },
      { label: 'Segurança', value: 'Para automaticamente ao fechar a janela do QR' },
    ],
    steps: [
      {
        title: 'Verifique se Mac e celular estão no mesmo Wi-Fi',
        body: 'Conecte seu iPhone, iPad ou aparelho Android à mesma rede Wi-Fi local do seu Mac.',
      },
      {
        title: 'Clique com o botão direito no arquivo e escolha Compartilhar como QR code',
        body: 'O FinderX inicia um servidor HTTP local e abre uma janela de QR code limpa.',
      },
      {
        title: 'Escaneie com a câmera do celular e feche ao terminar',
        body: 'Toque no link no celular para baixar imediatamente. Fechar a janela do QR para o servidor na hora, para o arquivo nunca ficar exposto.',
      },
    ],
    checklist: [
      'Sem AirDrop nem apps de mensagem — funciona com Android também.',
      'A página de download segue o idioma selecionado no FinderX.',
      'O servidor desliga automaticamente assim que você fecha a janela.',
    ],
    faqs: [
      {
        q: 'O compartilhamento web por QR funciona com celulares Android?',
        a: 'Sim. Qualquer celular com câmera e navegador web no mesmo Wi-Fi pode escanear o QR code e baixar o arquivo.',
      },
      {
        q: 'O arquivo continua acessível depois que fecho a janela do QR?',
        a: 'Não. O FinderX para o servidor local de compartilhamento imediatamente quando a janela do QR é fechada.',
      },
    ],
  },
  {
    slug: 'enable-finderx-extension-macos-settings',
    category: 'setup',
    badge: 'Configuração • macOS',
    shortTitle: 'Ativar a extensão do Finder',
    title: 'Ative o FinderX nos Ajustes e recupere o menu',
    excerpt:
      'Guia passo a passo para ativar a extensão Finder Sync do FinderX no macOS Ventura, Sonoma e Sequoia, e reiniciar o Finder se o menu não aparecer.',
    readTime: '2 min de leitura',
    specPill: 'macOS 13.0+',
    specs: [
      { label: 'Caminho do ajuste', value: 'Ajustes do Sistema → Privacidade e Segurança → Extensões → Finder' },
      { label: 'Compatibilidade', value: 'macOS 13 Ventura – macOS 15 Sequoia' },
      { label: 'Atalho para reiniciar', value: 'Option + clique com o botão direito no Finder → Reiniciar' },
      { label: 'Arquitetura', value: 'Apple silicon e Intel' },
    ],
    steps: [
      {
        title: 'Abra o FinderX uma vez após instalar',
        body: 'Abra o FinderX da pasta Aplicativos para que o macOS registre a extensão Finder Sync.',
      },
      {
        title: 'Ative o FinderX nos Ajustes do Sistema',
        body: 'Vá em Ajustes do Sistema → Privacidade e Segurança → Extensões → Finder e marque a caixa ao lado do FinderX.',
      },
      {
        title: 'Reinicie o Finder se necessário',
        body: 'Se o menu contextual não aparecer de imediato, mantenha a tecla Option pressionada, clique com o botão direito no ícone do Finder no Dock e escolha Reiniciar.',
      },
    ],
    checklist: [
      'Confira se o FinderX está instalado em /Aplicativos.',
      'Verifique se o FinderX está marcado em Extensões do Finder.',
      'Use uma única cópia do FinderX para evitar registros duplicados da extensão.',
    ],
    faqs: [
      {
        q: 'Por que preciso ativar o FinderX manualmente?',
        a: 'Por segurança, o macOS exige que você aprove expressamente as extensões Finder Sync nos Ajustes do Sistema.',
      },
    ],
  },
  {
    slug: 'customize-finder-right-click-menu',
    category: 'setup',
    badge: 'Configuração • Personalização',
    shortTitle: 'Personalizar o menu contextual',
    title: 'Personalize, reordene e agrupe os menus do Finder',
    excerpt:
      'Mantenha o menu contextual do seu Mac rápido e organizado escolhendo ações de primeiro nível, agrupando ferramentas em submenus e ocultando itens sem uso.',
    readTime: '3 min de leitura',
    specPill: 'Layout do menu',
    specs: [
      { label: 'Itens de primeiro nível', value: 'Ordem personalizável' },
      { label: 'Agrupamento em submenus', value: 'Submenu do FinderX ou plano' },
      { label: 'Ocultar itens', value: 'Alternância por ação' },
      { label: 'Idiomas', value: '31 idiomas integrados' },
    ],
    steps: [
      {
        title: 'Abra Ajustes do FinderX → Personalização do menu',
        body: 'Inicie o FinderX de Aplicativos ou da barra de menus e abra a tela de personalização do menu.',
      },
      {
        title: 'Reordene, agrupe ou oculte ações',
        body: 'Coloque suas ações do dia a dia (como Arquivo Novo ou Abrir no Terminal) no nível raiz e guarde as menos frequentes em um submenu ou oculte-as.',
      },
    ],
    checklist: [
      'As alterações sincronizam instantaneamente com a extensão Finder Sync via App Groups.',
      'Se quiser, troque o idioma do app e do menu independentemente do idioma do sistema.',
    ],
    faqs: [
      {
        q: 'Posso mudar o idioma do menu do FinderX?',
        a: 'Sim. O FinderX suporta 31 idiomas e permite escolher o seu preferido nos Ajustes.',
      },
    ],
  },
  {
    slug: 'finderx-vs-context-menu-menuist',
    category: 'setup',
    badge: 'Comparativo • macOS',
    shortTitle: 'FinderX x alternativas',
    title: 'FinderX x Context Menu e Menuist: comparativo',
    excerpt:
      'Compare o FinderX com outras ferramentas para o Finder: Swift nativo, App Sandbox, compartilhamento local por QR e um único pagamento Lifetime.',
    readTime: '4 min de leitura',
    specPill: 'Comparativo',
    specs: [
      { label: 'Tecnologia', value: '100% Swift nativo + Finder Sync' },
      { label: 'Segurança', value: 'App Sandbox da Apple ativado' },
      { label: 'Recurso exclusivo', value: 'Compartilhamento web por QR via Wi-Fi local integrado' },
      { label: 'Preço', value: 'Essenciais grátis + teste de 7 dias + Lifetime único' },
    ],
    steps: [
      {
        title: 'Swift nativo, sem runtime pesado',
        body: 'O FinderX é escrito nativamente em Swift para macOS 13 ou posterior, mantendo o Finder ágil em Macs com Apple silicon e Intel.',
      },
      {
        title: 'Todas as ações do dia a dia + compartilhamento por QR integrado',
        body: 'Além de Arquivo Novo, Recortar e Mover, Copiar caminho, Mover/Copiar/Alias e Abrir no Terminal, o FinderX inclui um servidor de arquivos local por QR via Wi-Fi.',
      },
      {
        title: 'Sem assinatura recorrente',
        body: 'Arquivo Novo e Abrir no Terminal são grátis para sempre, com um teste de 7 dias do Pro e um desbloqueio Lifetime de pagamento único.',
      },
    ],
    checklist: [
      'Distribuição pela Mac App Store com App Sandbox da Apple.',
      '31 idiomas suportados de fábrica.',
      'Compra única, sem assinatura mensal.',
    ],
    faqs: [
      {
        q: 'Posso testar os recursos Pro antes de comprar?',
        a: 'Sim, toda instalação nova inclui um teste gratuito completo de 7 dias de todos os recursos Pro do FinderX.',
      },
    ],
  },
  {
    slug: 'create-env-file-mac-finder',
    category: 'files',
    badge: 'Modelos • Grátis',
    shortTitle: 'Criar um arquivo .env',
    title: 'Crie um arquivo .env no Finder sem Terminal',
    excerpt:
      'Adicione um modelo .env no FinderX e crie o arquivo com clique direito na pasta do seu projeto no Finder, sem Terminal nem truque com o TextEdit.',
    readTime: '3 min de leitura',
    specPill: 'Modelo .env',
    specs: [
      { label: 'Recurso', value: 'Modelos personalizados' },
      { label: 'Tipo de arquivo', value: '.env e qualquer dotfile' },
      { label: 'Configuração', value: 'Modelo único' },
      { label: 'Plano', value: 'Grátis' },
    ],
    steps: [
      {
        title: 'Adicione um modelo .env nos ajustes do FinderX',
        body: 'Abra Ajustes do FinderX → Modelos personalizados e adicione um modelo com a extensão "env". Inclua linhas de exemplo como API_KEY= no conteúdo inicial para que cada arquivo novo já nasça com uma forma sensata.',
      },
      {
        title: 'Clique com o botão direito dentro da pasta do projeto',
        body: 'No Finder, abra a pasta do projeto onde o arquivo .env deve ficar e clique com o botão direito em um espaço vazio. Abra o submenu Novo arquivo e escolha o seu modelo .env.',
      },
      {
        title: 'Edite os valores no seu editor',
        body: 'Clique duas vezes no novo arquivo .env para abri-lo no editor padrão e preencha os valores reais. O arquivo é criado no lugar certo, então não há nada para mover ou renomear.',
      },
    ],
    checklist: [
      'O FinderX precisa estar ativado em Ajustes do Sistema → Privacidade e Segurança → Extensões → Finder.',
      'O macOS oculta dotfiles por padrão — pressione Command + Shift + . no Finder para mostrar o seu novo arquivo .env.',
      'Não envie segredos reais para o controle de versão: o arquivo .env fica na pasta local do projeto, não em capturas de tela nem em commits públicos.',
    ],
    faqs: [
      {
        q: 'Por que não consigo criar um arquivo .env direto no Finder?',
        a: 'O Finder não tem um comando Novo arquivo, e o macOS oculta arquivos que começam com ponto. Um modelo personalizado do FinderX adiciona a opção de criar .env direto no menu de clique direito.',
      },
      {
        q: 'Posso criar outros dotfiles como .env.local ou .editorconfig?',
        a: 'Sim. Os modelos personalizados aceitam qualquer extensão, então .env.local, .editorconfig e outros dotfiles funcionam da mesma forma.',
      },
      {
        q: 'Criei o arquivo .env, mas não o vejo no Finder. Onde ele está?',
        a: 'Ele está na sua pasta de projeto — o macOS apenas oculta os dotfiles. Pressione Command + Shift + . no Finder para revelar os arquivos ocultos, ou abra a pasta no seu editor.',
      },
    ],
  },
  {
    slug: 'transfer-files-mac-to-android',
    category: 'share',
    badge: 'Pro • Wi-Fi local',
    shortTitle: 'Mac para Android',
    title: 'Transferir arquivos do Mac para o Android sem cabo',
    excerpt:
      'O AirDrop só funciona entre aparelhos Apple, então enviar um arquivo do Mac para um celular Android geralmente vira um e-mail para si mesmo. Com o FinderX, clique com o botão direito no arquivo, escaneie o código QR com a câmera do Android e baixe pelo seu Wi-Fi local: sem cabo, sem upload para a nuvem e sem instalar nenhum app no celular.',
    readTime: '3 min de leitura',
    specPill: 'Download por QR Code',
    specs: [
      { label: 'Plano', value: 'FinderX Pro (teste de 7 dias)' },
      { label: 'Transporte', value: 'Servidor HTTP em Wi-Fi local' },
      { label: 'App no Android', value: 'Nenhum: câmera + navegador' },
      { label: 'Upload para a nuvem', value: 'Nenhum (100% local)' },
    ],
    steps: [
      {
        title: 'Coloque o Mac e o Android no mesmo Wi-Fi',
        body: 'Conecte os dois aparelhos à mesma rede Wi-Fi local. O arquivo viaja diretamente entre eles nessa rede, então eles precisam conseguir se enxergar.',
      },
      {
        title: 'Clique com o botão direito no arquivo e escolha compartilhar por QR Code',
        body: 'No Finder, clique com o botão direito no arquivo que você quer enviar e escolha a ação de compartilhar por código QR do FinderX. O FinderX inicia um servidor HTTP local e mostra a janela com o QR Code.',
      },
      {
        title: 'Escaneie o código QR com a câmera do Android',
        body: 'Aponte a câmera do Android para o código QR e toque no link que aparece. A página de download abre no navegador do celular; toque para baixar o arquivo.',
      },
      {
        title: 'Feche a janela do QR quando o download terminar',
        body: 'Fechar a janela do QR para o servidor local na hora, e o arquivo deixa de ficar acessível na sua rede.',
      },
    ],
    checklist: [
      'No Android, nada de app, conta ou pareamento: só a câmera e um navegador.',
      'Nada é enviado para nenhum serviço de nuvem; a transferência fica no seu Wi-Fi local.',
      'Se a página de download não carregar, confira se os dois aparelhos estão na mesma rede: Wi-Fi de visitante ou de escritório às vezes impede que os aparelhos se vejam.',
    ],
    faqs: [
      {
        q: 'Por que não dá para usar o AirDrop para enviar arquivos ao Android?',
        a: 'O AirDrop só funciona entre aparelhos Apple. Para passar arquivos do Mac para o Android, é preciso outro caminho, como o download por código QR em Wi-Fi local do FinderX.',
      },
      {
        q: 'Preciso instalar alguma coisa no celular Android?',
        a: 'Não. Qualquer Android com câmera e navegador pode escanear o código QR e baixar o arquivo.',
      },
      {
        q: 'Meu arquivo é enviado para a internet durante a transferência?',
        a: 'Não. O FinderX serve o arquivo a partir de um servidor HTTP local na sua própria rede Wi-Fi, e o servidor para assim que você fecha a janela do QR.',
      },
    ],
  },
];


const ZH_TW_GUIDES: GuideItem[] = [
  {
    slug: 'create-new-file-finder-mac',
    category: 'files',
    badge: '新增檔案 • 免費',
    shortTitle: 'Finder 右鍵新增檔案',
    title: '在 Mac Finder 右鍵選單中一鍵新增檔案',
    excerpt:
      '直接在 macOS Finder 右鍵選單中新增 TXT、Markdown（.md）、RTF、HTML、JSON、Python、Shell 指令稿和 .gitignore 檔案。',
    readTime: '3 分鐘閱讀',
    specPill: '8+ 內建範本',
    specs: [
      { label: '方案', value: '永久免費' },
      { label: '內建格式', value: 'TXT、MD、RTF、HTML、JSON、PY、SH、.gitignore' },
      { label: '自訂範本', value: '支援' },
      { label: '系統需求', value: 'macOS 13.0 Ventura+' },
    ],
    steps: [
      {
        title: '在任何 Finder 檔案夾中按右鍵',
        body: '開啟任何本機檔案夾、桌面或側邊欄位置，在空白處或檔案上按右鍵（或 Control + 點按）。',
      },
      {
        title: '從 FinderX 選單選擇「新增檔案」',
        body: '選擇文字檔案（.txt）、Markdown（.md）、RTF、HTML、JSON、Python（.py）、Shell（.sh）或 .gitignore，即可在目前目錄產生檔案。',
      },
      {
        title: '加入專屬自訂範本',
        body: '在 FinderX 設定中加入自訂檔案範本，常用的設定檔或筆記開頭也能一鍵產生。',
      },
    ],
    checklist: [
      '在「系統設定 → 隱私權與安全性 → 擴充功能 → Finder」中勾選 FinderX。',
      '若跳出沙盒目錄授權提示，依提示授予檔案夾存取權限。',
      '可在設定中將「新增檔案」固定在右鍵選單的第一層。',
    ],
    faqs: [
      {
        q: '右鍵新增檔案功能要收費嗎？',
        a: '完全免費。「新增檔案」與「在終端機中開啟」都是 FinderX 的永久免費功能。',
      },
      {
        q: '可以在桌面和 iCloud 雲碟中使用嗎？',
        a: '可以。啟用擴充功能後，在桌面、本機檔案夾、外接磁碟和 iCloud Drive 中都能使用。',
      },
    ],
  },
  {
    slug: 'create-markdown-python-scripts-finder',
    category: 'files',
    badge: '範本 • 免費',
    shortTitle: 'Markdown 與程式碼範本',
    title: '在 Finder 中快速新增 Markdown、Python、HTML 與 JSON 檔案',
    excerpt:
      '不用先開編輯器再另存新檔，直接在 Finder 目前目錄一鍵產生 .md、.py、.sh、.html、.json 或 .gitignore 檔案。',
    readTime: '3 分鐘閱讀',
    specPill: '開發範本',
    specs: [
      { label: '程式碼格式', value: '.py、.sh、.html、.json、.gitignore' },
      { label: '文件格式', value: '.md、.txt、.rtf' },
      { label: '自訂範本', value: '支援' },
      { label: '價格', value: '免費' },
    ],
    steps: [
      {
        title: '在 Finder 中進入目標專案目錄',
        body: '不必切換到終端機執行 touch 指令，直接在目前瀏覽的目錄中操作。',
      },
      {
        title: '按右鍵選擇需要的檔案類型',
        body: '從「新增檔案」子選單點選 Markdown（.md）、Python（.py）、Shell（.sh）或 JSON（.json）。',
      },
      {
        title: '建立後直接開啟或執行',
        body: '產生檔案後，雙擊即可用預設 App 編輯，也能直接按右鍵「在終端機中開啟」執行你的指令稿。',
      },
    ],
    checklist: [
      '可在選單設定中隱藏不常用的格式，讓子選單保持精簡。',
      '原生支援 Apple Silicon（M 系列）與 Intel Mac。',
    ],
    faqs: [
      {
        q: '支援直接新增 .gitignore 這類隱藏檔嗎？',
        a: '支援，FinderX 內建 .gitignore 範本，可一鍵建立。',
      },
    ],
  },
  {
    slug: 'open-terminal-from-finder',
    category: 'dev',
    badge: '開發者 • 免費',
    shortTitle: '一鍵開啟終端機',
    title: '從 Mac Finder 目前目錄一鍵開啟終端機',
    excerpt:
      '告別手動拖曳目錄或輸入 cd 路徑，在 Finder 任何檔案夾按右鍵即可直接定位到 macOS 終端機的工作目錄。',
    readTime: '3 分鐘閱讀',
    specPill: '終端機',
    specs: [
      { label: '系統終端機', value: '永久免費' },
      { label: '定位路徑', value: '目前 Finder 目錄' },
      { label: '路徑相容', value: '支援空格與中文路徑' },
      { label: '晶片支援', value: 'Apple Silicon 與 Intel' },
    ],
    steps: [
      {
        title: '在目標檔案夾內按右鍵',
        body: '在 Finder 中開啟你想進入的目錄，在空白處或子檔案夾上按右鍵。',
      },
      {
        title: '點選「在終端機中開啟」',
        body: 'FinderX 會立即啟動 macOS 終端機並定位到目前檔案夾路徑，直接就能執行 git、編譯或指令稿命令。',
      },
    ],
    checklist: [
      '「在終端機中開啟」是永久免費功能。',
      '不必手動輸入 cd 指令或拖曳檔案夾。',
      '完美處理包含空格或中文的路徑名稱。',
    ],
    faqs: [
      {
        q: '在終端機中開啟功能要收費嗎？',
        a: '完全免費。「在終端機中開啟」與「新增檔案」都是 FinderX 的永久免費功能。',
      },
    ],
  },
  {
    slug: 'custom-file-templates-finder-mac',
    category: 'files',
    badge: '範本 • 自訂',
    shortTitle: '自訂檔案範本',
    title: '在 Mac Finder 右鍵選單中加入自訂檔案範本',
    excerpt:
      '除了內建格式外，還能在 FinderX 設定中加入 Swift、設定檔、README 範本或常用指令稿範本，按右鍵一鍵產生。',
    readTime: '3 分鐘閱讀',
    specPill: '自訂範本',
    specs: [
      { label: '內建格式', value: 'TXT、MD、Swift、RTF、HTML、JSON、PY、SH、.gitignore' },
      { label: '自訂範本', value: '支援在設定中加入' },
      { label: '同步方式', value: '透過 App Groups 即時同步' },
      { label: '系統需求', value: 'macOS 13.0+' },
    ],
    steps: [
      {
        title: '開啟 FinderX 設定中的「自訂範本」',
        body: '在設定介面加入新範本，指定檔案副檔名與預設初始內容。',
      },
      {
        title: '在 Finder 任何目錄按右鍵一鍵建立',
        body: '開啟右鍵選單中的「新增檔案」，就能看到並建立你的專屬範本檔案。',
      },
    ],
    checklist: [
      '非常適合高頻使用的 README、Swift 檔案或設定範本。',
      '加入後立刻在 Finder 右鍵選單中生效。',
    ],
    faqs: [
      {
        q: '支援新增 Swift 或其他自訂副檔名的檔案嗎？',
        a: '支援，你可以在 FinderX 設定中自由加入任意副檔名與範本內容。',
      },
    ],
  },
  {
    slug: 'custom-shell-commands-finder-menu',
    category: 'dev',
    badge: 'Pro • 自動化',
    shortTitle: '自訂 Shell 指令',
    title: '在 Finder 右鍵選單直接執行自訂 Shell 指令稿',
    excerpt:
      '把常用的 Git 檢查、打包、清理或建置指令稿設定為 FinderX 自訂指令，在 Finder 中按右鍵一鍵觸發。',
    readTime: '4 分鐘閱讀',
    specPill: 'Shell 指令稿',
    specs: [
      { label: '方案需求', value: 'FinderX Pro（含 7 天試用）' },
      { label: '觸發方式', value: 'Finder 右鍵選單直接執行' },
      { label: '常見情境', value: 'Git、壓縮打包、批次處理、指令稿自動化' },
      { label: '安全機制', value: 'macOS App Sandbox' },
    ],
    steps: [
      {
        title: '在 FinderX 設定中加入自訂指令',
        body: '填寫指令名稱與要執行的 Shell 指令稿內容。',
      },
      {
        title: '在 Finder 中按右鍵一鍵執行',
        body: '在任何目標檔案夾按右鍵點選你的自訂指令即可執行。',
      },
    ],
    checklist: [
      '建議先在終端機中測試指令稿，確認無誤。',
      '支援在 7 天免費 Pro 試用期內完整體驗。',
    ],
    faqs: [
      {
        q: '自訂指令需要每月訂閱嗎？',
        a: '不需要。FinderX Pro 採一次性買斷制，並提供 7 天免費試用。',
      },
    ],
  },
  {
    slug: 'cut-and-paste-files-mac-finder',
    category: 'workflow',
    badge: 'Pro • 檔案流轉',
    shortTitle: 'Windows 式剪下貼上',
    title: '在 Mac Finder 中實現像 Windows 一樣的剪下與貼上',
    excerpt:
      '不必記 Option+Command+V，在 FinderX 右鍵選單中直接使用直覺的「剪下」和「貼上」移動檔案與檔案夾。',
    readTime: '3 分鐘閱讀',
    specPill: '剪下與貼上',
    specs: [
      { label: '方案需求', value: 'FinderX Pro（含 7 天試用）' },
      { label: '支援操作', value: '右鍵「剪下」與「貼上」' },
      { label: '適用對象', value: '檔案與檔案夾' },
      { label: '系統需求', value: 'macOS 13.0+' },
    ],
    steps: [
      {
        title: '按右鍵需要移動的檔案或檔案夾',
        body: '在 FinderX 右鍵選單中點選「剪下」。',
      },
      {
        title: '進入目標目錄並點選「貼上」',
        body: '開啟目標檔案夾，按右鍵選擇「貼上」即可完成檔案移動。',
      },
    ],
    checklist: [
      '非常適合剛從 Windows 切換到 Mac 的使用者。',
      '支援本機目錄、桌面及外接硬碟。',
    ],
    faqs: [
      {
        q: '和 macOS 內建的移動方式有什麼不同？',
        a: 'macOS 原生需要先拷貝再按住 Option 移動，FinderX 直接在右鍵選單提供清楚的「剪下」與「貼上」項目。',
      },
    ],
  },
  {
    slug: 'move-copy-create-alias-icloud-finder',
    category: 'workflow',
    badge: 'Pro • 快速整理',
    shortTitle: '移動、拷貝與替身',
    title: '一鍵移動、拷貝到常用檔案夾或 iCloud Drive 並建立替身',
    excerpt:
      '不用在多個 Finder 視窗之間拖曳檔案，按右鍵就能把檔案快速移動、拷貝或建立替身到收藏目錄與 iCloud 雲碟。',
    readTime: '3 分鐘閱讀',
    specPill: '移動 / 拷貝 / 替身',
    specs: [
      { label: '方案需求', value: 'FinderX Pro（含 7 天試用）' },
      { label: '支援動作', value: '移動到…、拷貝到…、建立替身到…' },
      { label: 'iCloud 支援', value: '內建 iCloud Drive 快速入口' },
      { label: '常用目錄', value: '支援自訂收藏檔案夾' },
    ],
    steps: [
      {
        title: '在設定中加入常用目標檔案夾',
        body: '把下載歸檔、工作文件等高頻檔案夾加入收藏清單。',
      },
      {
        title: '按右鍵檔案選擇移動到、拷貝到或建立替身',
        body: '從子選單中選擇目標位置（含 iCloud Drive），檔案立刻完成處理。',
      },
    ],
    checklist: [
      '整理下載目錄與桌面檔案效率極高。',
      '登入 iCloud 後自動顯示 iCloud Drive 選項。',
    ],
    faqs: [
      {
        q: '可以自訂「移動到」裡的目標檔案夾嗎？',
        a: '可以，在 FinderX 設定中隨時增刪你的常用目錄。',
      },
    ],
  },
  {
    slug: 'copy-file-path-posix-url-mac',
    category: 'share',
    badge: 'Pro • 路徑工具',
    shortTitle: '多格式路徑拷貝',
    title: '在 Mac Finder 一鍵拷貝 POSIX、URL、HFS 與跳脫路徑',
    excerpt:
      '寫指令稿、發文件或設定專案時，按右鍵即可拷貝標準 POSIX 路徑、Shell 跳脫路徑、file:// URL、HFS 路徑或純檔名。',
    readTime: '3 分鐘閱讀',
    specPill: '多格式路徑',
    specs: [
      { label: '方案需求', value: 'FinderX Pro（含 7 天試用）' },
      { label: '支援格式', value: 'POSIX/Unix、HFS、URL、跳脫路徑、檔名' },
      { label: '批次選取', value: '支援多選' },
      { label: '提示回饋', value: 'HUD 彈窗即時確認' },
    ],
    steps: [
      {
        title: '按右鍵選取一個或多個檔案/檔案夾',
        body: '在 Finder 中選取目標項目並開啟右鍵選單。',
      },
      {
        title: '在「拷貝路徑」中選擇需要的格式',
        body: '依需求選擇標準路徑、跳脫路徑（適合終端機含空格路徑）、URL 或檔名。',
      },
    ],
    checklist: [
      '終端機貼上含空格路徑時，優先使用「跳脫路徑」。',
      '拷貝完成後會彈出簡潔的 HUD 提示。',
    ],
    faqs: [
      {
        q: '支援同時拷貝多個檔案的路徑嗎？',
        a: '支援，多選檔案後按右鍵拷貝即可。',
      },
    ],
  },
  {
    slug: 'share-files-mac-to-phone-qr-code',
    category: 'share',
    badge: 'Pro • 區網傳輸',
    shortTitle: 'QR Code 傳檔到手機',
    title: '透過區網 QR Code 將 Mac 檔案快速分享到 iPhone 或 Android',
    excerpt:
      '在本機 Wi-Fi 啟動臨時 HTTP 檔案伺服器並產生 QR Code，手機掃碼即可下載——零雲端上傳，關閉分享視窗立即自動停止服務。',
    readTime: '3 分鐘閱讀',
    specPill: '本機 Wi-Fi 掃碼',
    specs: [
      { label: '方案需求', value: 'FinderX Pro（含 7 天試用）' },
      { label: '傳輸方式', value: '本機區網 HTTP 服務' },
      { label: '雲端中轉', value: '無（100% 區網直傳）' },
      { label: '安全機制', value: '關閉視窗立即自動停止服務' },
    ],
    steps: [
      {
        title: '確保 Mac 與手機連接同一個 Wi-Fi',
        body: 'iPhone、iPad 或 Android 手機與 Mac 處於同一個區網即可。',
      },
      {
        title: '按右鍵檔案選擇「產生 QR Code 分享」',
        body: 'FinderX 會立即啟動本機檔案服務並彈出清爽的 QR Code 視窗。',
      },
      {
        title: '手機掃碼下載，用完關窗即停',
        body: '手機瀏覽器開啟即可下載檔案；關閉 QR Code 視窗後，區網伺服器會立即停止，避免檔案持續暴露。',
      },
    ],
    checklist: [
      '跨平台相容，Android 手機也能直接掃碼下載。',
      '掃碼網頁語言與 FinderX App 內所選語言保持一致。',
      '關閉分享視窗即自動銷毀臨時服務。',
    ],
    faqs: [
      {
        q: 'Android 手機可以掃碼下載嗎？',
        a: '可以，任何連接到同一個 Wi-Fi 的手機瀏覽器都能掃碼下載。',
      },
      {
        q: '關閉視窗後別人還能透過連結存取檔案嗎？',
        a: '不能。關閉分享視窗後，FinderX 會立即停止本機 HTTP 伺服器。',
      },
    ],
  },
  {
    slug: 'enable-finderx-extension-macos-settings',
    category: 'setup',
    badge: '設定 • 系統設定',
    shortTitle: '啟用 Finder 擴充功能教學',
    title: '如何在 macOS 系統設定中啟用 FinderX 並排查右鍵選單未顯示',
    excerpt:
      'macOS Ventura / Sonoma / Sequoia 啟用 FinderX Finder 擴充功能的完整步驟，以及右鍵選單未出現時的快速重新整理方法。',
    readTime: '2 分鐘閱讀',
    specPill: 'macOS 13.0+',
    specs: [
      { label: '設定路徑', value: '系統設定 → 隱私權與安全性 → 擴充功能 → Finder' },
      { label: '支援系統', value: 'macOS 13 Ventura – macOS 15 Sequoia' },
      { label: '重新啟動 Finder', value: 'Option + 右鍵 Finder 圖示 → 重新開啟' },
      { label: '架構支援', value: 'Apple Silicon 與 Intel' },
    ],
    steps: [
      {
        title: '安裝後先開啟一次 FinderX 主程式',
        body: '從「應用程式」開啟 FinderX，觸發系統註冊 Finder 擴充功能。',
      },
      {
        title: '前往系統設定勾選 FinderX 擴充功能',
        body: '開啟「系統設定 → 隱私權與安全性 → 擴充功能 → Finder」，勾選 FinderX。',
      },
      {
        title: '必要時重新啟動 Finder',
        body: '若選單未立即顯示，按住 Option 鍵以右鍵點按 Dock 中的 Finder 圖示，選擇「重新開啟」即可。',
      },
    ],
    checklist: [
      '確認 FinderX.app 位於 /Applications 應用程式目錄。',
      '確認擴充功能清單中已勾選 FinderX。',
    ],
    faqs: [
      {
        q: '為什麼安裝後需要手動去系統設定勾選？',
        a: '這是 macOS 的安全機制，所有 Finder Sync 擴充功能都需要使用者手動授權啟用。',
      },
    ],
  },
  {
    slug: 'customize-finder-right-click-menu',
    category: 'setup',
    badge: '設定 • 選單自訂',
    shortTitle: '自訂右鍵選單',
    title: '如何自訂、排序與摺疊 FinderX 右鍵選單項目',
    excerpt:
      '把高頻操作放在右鍵第一層選單，把低頻項目摺疊進子選單或隱藏，打造最順手的 Mac Finder 右鍵選單。',
    readTime: '3 分鐘閱讀',
    specPill: '自由排版',
    specs: [
      { label: '第一層選單', value: '自由排序與置頂' },
      { label: '子選單摺疊', value: '支援摺疊進 FinderX 子選單' },
      { label: '依需隱藏', value: '支援單項開關' },
      { label: '多語言', value: '內建 31 種語言' },
    ],
    steps: [
      {
        title: '開啟 FinderX 設定中的「選單自訂」',
        body: '從應用程式或選單列開啟 FinderX 設定介面。',
      },
      {
        title: '拖曳排序或隱藏不需要的項目',
        body: '將新增檔案、開啟終端機等常用項目留在頂層選單，其餘項目可摺疊或隱藏。',
      },
    ],
    checklist: [
      '修改會透過 App Groups 即時同步到 Finder 擴充功能。',
      '支援在設定中獨立切換 App 與選單語言。',
    ],
    faqs: [
      {
        q: '選單語言可以單獨切換嗎？',
        a: '可以，FinderX 內建 31 種語言，可在設定中自由切換。',
      },
    ],
  },
  {
    slug: 'finderx-vs-context-menu-menuist',
    category: 'setup',
    badge: '比較 • 選型',
    shortTitle: 'FinderX 與同類比較',
    title: 'FinderX vs Context Menu / Menuist：輕量原生的右鍵工具',
    excerpt:
      '比較 FinderX 與常見 Mac 右鍵增強工具：原生 Swift 開發、App Sandbox 沙盒保護、獨家區網掃碼傳檔與一次買斷制。',
    readTime: '4 分鐘閱讀',
    specPill: '產品比較',
    specs: [
      { label: '技術架構', value: '原生 Swift + Finder Sync 擴充功能' },
      { label: '安全規範', value: '開啟 Apple App Sandbox' },
      { label: '特色能力', value: '內建區網 QR Code 分享伺服器' },
      { label: '定價模式', value: '基礎免費 + 7 天試用 + 一次買斷' },
    ],
    steps: [
      {
        title: '原生 Swift 撰寫，輕量無臃腫相依性',
        body: '針對 macOS 13 及以上系統打造，Apple Silicon 與 Intel 均可流暢執行。',
      },
      {
        title: '日常右鍵增強 + 區網掃碼傳檔',
        body: '涵蓋新增檔案、剪下移動、路徑拷貝、移動替身、一鍵開啟終端機，並自帶關窗即停的區網掃碼傳輸。',
      },
      {
        title: '拒絕訂閱焦慮，一次買斷終身使用',
        body: '新增檔案與開啟終端機永久免費，新使用者可先享 7 天 Pro 完整試用，滿意再一次性買斷。',
      },
    ],
    checklist: [
      '上架 Mac App Store，通過 Apple 沙盒安全規範。',
      '支援 31 種語言本地化。',
      '一次性買斷，無持續訂閱費用。',
    ],
    faqs: [
      {
        q: '購買前可以先體驗 Pro 功能嗎？',
        a: '可以，下載後即可直接享有 7 天全功能 Pro 免費試用。',
      },
    ],
  },
  {
    slug: 'create-env-file-mac-finder',
    category: 'files',
    badge: '範本 • 免費',
    shortTitle: '新增 .env 檔案',
    title: '在 Mac Finder 右鍵新增 .env 檔案：不用開終端機',
    excerpt:
      '在 FinderX 設定裡加入一次 .env 自訂範本，之後在任何 Finder 資料夾按右鍵，就能在專案目錄裡直接產生 .env 檔案——不用終端機，也不用先用 TextEdit 存成 .txt 再改名。',
    readTime: '3 分鐘閱讀',
    specPill: '.env 範本',
    specs: [
      { label: '功能', value: '自訂範本' },
      { label: '檔案類型', value: '.env 及任意點號檔案' },
      { label: '設定', value: '一次加入' },
      { label: '版本權益', value: '免費' },
    ],
    steps: [
      {
        title: '在 FinderX 設定中加入 .env 範本',
        body: '開啟「FinderX 設定 → 自訂範本」，新增一個範本，副檔名填 env，並預先填入佔位內容（例如 API_KEY=），之後每次新增都有統一的初始內容。',
      },
      {
        title: '在專案資料夾中按右鍵',
        body: '在 Finder 中開啟 .env 檔案所屬的專案資料夾，在空白處按右鍵，開啟「新增檔案」子選單，選擇你的 .env 範本。',
      },
      {
        title: '用編輯器填寫真實設定值',
        body: '雙擊新增的 .env 檔案，用預設編輯器開啟並填入真實值。檔案直接產生在專案目錄中，不需要移動或改名。',
      },
    ],
    checklist: [
      '需先在「系統設定 → 隱私與安全性 → 擴充功能 → Finder」中啟用 FinderX。',
      'macOS 預設會隱藏點號檔案——在 Finder 中按 Command + Shift + . 即可顯示新增的 .env 檔案。',
      '真實金鑰不要提交進版本控制：.env 檔案只放在本機專案目錄，不要放進截圖或公開提交。',
    ],
    faqs: [
      {
        q: '為什麼不能直接在 Finder 裡新增 .env 檔案？',
        a: 'Finder 本身沒有「新增檔案」指令，且 macOS 會隱藏以點號開頭的檔案。用 FinderX 自訂範本，右鍵選單裡就有一鍵新增 .env 的入口。',
      },
      {
        q: '可以新增 .env.local、.editorconfig 這類點號檔案嗎？',
        a: '可以。自訂範本支援任意副檔名，.env.local、.editorconfig 等點號檔案用法相同。',
      },
      {
        q: '建好了 .env 檔案，為什麼在 Finder 裡看不到？',
        a: '檔案就在專案資料夾裡，只是 macOS 預設隱藏點號檔案。在 Finder 中按 Command + Shift + . 顯示隱藏檔案，或在編輯器裡開啟該目錄即可看到。',
      },
    ],
  },
  {
    slug: 'transfer-files-mac-to-android',
    category: 'share',
    badge: 'Pro • 區域網路 Wi-Fi',
    shortTitle: 'Mac 傳檔案到 Android',
    title: 'Mac 傳檔案到 Android 手機：不用傳輸線，掃碼下載',
    excerpt:
      'AirDrop 只能在 Apple 裝置之間使用，Mac 要傳檔案給 Android 手機，往往只能寄信給自己。用 FinderX 在 Finder 裡右鍵檔案，Android 手機掃一下 QR Code，就能透過區域網路 Wi-Fi 直接下載——不用傳輸線、不上傳雲端、手機不用安裝任何 App。',
    readTime: '3 分鐘閱讀',
    specPill: 'QR Code 下載',
    specs: [
      { label: '版本權益', value: 'FinderX Pro（7 天試用）' },
      { label: '傳輸方式', value: '區域網路 HTTP 服務' },
      { label: 'Android 端需裝 App', value: '不需要——相機＋瀏覽器' },
      { label: '雲端上傳', value: '無（全程本地）' },
    ],
    steps: [
      {
        title: 'Mac 和 Android 手機連同一個 Wi-Fi',
        body: '讓兩台裝置連到同一個區域網路 Wi-Fi。檔案是在這個網路裡直傳的，兩台裝置需要能互相存取。',
      },
      {
        title: '右鍵檔案，選擇 QR Code 分享',
        body: '在 Finder 中右鍵要傳送的檔案，選擇 FinderX 的 QR Code 分享。FinderX 會啟動本地 HTTP 服務並跳出 QR Code 視窗。',
      },
      {
        title: '用 Android 手機相機掃碼',
        body: '打開 Android 手機相機對準 QR Code，點出現的連結，瀏覽器會開啟下載頁面，點擊即可下載檔案。',
      },
      {
        title: '下載完成後關閉 QR Code 視窗',
        body: '關閉 QR Code 視窗會立即停止本地服務，檔案在區域網路裡就不再能被存取。',
      },
    ],
    checklist: [
      'Android 端不用裝 App、不用註冊帳號、不用配對——相機加瀏覽器就夠了。',
      '檔案不會上傳到任何雲端服務，傳輸全程留在你的區域網路裡。',
      '如果下載頁面打不開，先確認兩台裝置連的是同一個網路——訪客 Wi-Fi 和公司網路有時會隔離裝置、互相看不見。',
    ],
    faqs: [
      {
        q: '為什麼不能用 AirDrop 傳檔案給 Android 手機？',
        a: 'AirDrop 只能在 Apple 裝置之間使用。Mac 傳 Android 需要別的方法，例如 FinderX 的區域網路 QR Code 下載。',
      },
      {
        q: 'Android 手機上需要安裝什麼嗎？',
        a: '不需要。任何有相機和瀏覽器的 Android 手機都能掃碼下載檔案。',
      },
      {
        q: '傳輸過程中檔案會上傳到網路上嗎？',
        a: '不會。FinderX 是在你自己的 Wi-Fi 網路裡用本地 HTTP 服務提供檔案，關閉 QR Code 視窗後服務立即停止。',
      },
    ],
  },
];


export const GUIDE_SLUGS = EN_GUIDES.map((g) => g.slug);

const GUIDES_BY_LOCALE: Partial<Record<LocaleCode, GuideItem[]>> = {
  en: EN_GUIDES,
  'zh-cn': ZH_CN_GUIDES,
  'zh-tw': ZH_TW_GUIDES,
  'pt-br': PT_BR_GUIDES,
  'fr': FR_GUIDES,
  'de': DE_GUIDES,
  'es': ES_GUIDES,
  'ko': KO_GUIDES,
  'ja': JA_GUIDES,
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
