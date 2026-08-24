(() => {
  const DISCORD_URL = 'https://discord.gg/YNeQTXhASV';
  const TH_PREFIX = '/th';

  const isThai = () => {
    const p = window.location.pathname.replace(/\/+$/, '') || '/';
    return p === TH_PREFIX || p.startsWith(TH_PREFIX + '/');
  };

  const exactThai = new Map([
    ['Copy page', 'คัดลอกหน้า'],
    ['Copy page as Markdown for LLMs', 'คัดลอกหน้าเป็น Markdown สำหรับ LLM'],
    ['View as Markdown', 'ดูเป็น Markdown'],
    ['View this page as plain text', 'ดูหน้านี้เป็นข้อความธรรมดา'],
    ['Open in ChatGPT', 'เปิดใน ChatGPT'],
    ['Ask questions about this page', 'ถามคำถามเกี่ยวกับหน้านี้'],
    ['Open in Claude', 'เปิดใน Claude'],
    ['Open in Perplexity', 'เปิดใน Perplexity'],
    ['Connect to Cursor', 'เชื่อมต่อกับ Cursor'],
    ['Install MCP Server on Cursor', 'ติดตั้งเซิร์ฟเวอร์ MCP บน Cursor'],
    ['Connect to VS Code', 'เชื่อมต่อกับ VS Code'],
    ['Install MCP Server on VS Code', 'ติดตั้งเซิร์ฟเวอร์ MCP บน VS Code'],
    ['On this page', 'ในหน้านี้'],
    ['Ask Assistant', 'ถามผู้ช่วย'],
    ['Issues', 'ปัญหา'],
    ['Properties', 'คุณสมบัติ'],
    ['Methods', 'เมธอด'],
    ['Contributing', 'การมีส่วนร่วม'],
    ['Notifications', 'การแจ้งเตือน'],
    ['Toasts', 'ข้อความแบบ Toast'],
    ['Overview', 'ภาพรวม'],
    ['Examples', 'ตัวอย่าง'],
    ['Installation', 'การติดตั้ง'],
    ['Configuration', 'การตั้งค่า'],
    ['Requirements', 'ข้อกำหนด'],
    ['Quick Start', 'เริ่มต้นอย่างรวดเร็ว'],
    ['About', 'เกี่ยวกับ'],
    ['Download', 'ดาวน์โหลด'],
    ['Contact', 'ติดต่อ'],
    ['Projects', 'โปรเจกต์'],
    ['Previous', 'ก่อนหน้า'],
    ['Next', 'ถัดไป'],
    ['Powered by mintlify', 'ขับเคลื่อนโดย Mintlify'],
    ['Edit this page', 'แก้ไขหน้านี้'],
    ['Page Not Found', 'ไม่พบหน้า'],
    ["We couldn't find the page you're looking for.", 'ไม่พบหน้าที่คุณกำลังค้นหา'],
    ['Go Home', 'กลับหน้าหลัก'],
    ['Browse Docs', 'ดูเอกสาร'],
  ]);

  const exactEnglish = new Map(Array.from(exactThai, ([en, th]) => [th, en]));

  function normalizeLogo() {
    document.querySelectorAll('nav-logo img, #navbar img[src*="kidz-nav-icon"], #navbar img[src*="kidz-icon"]').forEach((img) => {
      img.style.objectFit = 'contain';
      img.style.objectPosition = 'center';
      img.style.margin = '0';
      img.style.padding = '0';
    });
  }

  function moveNativeLanguageSelector() {
    const right = document.querySelector('topbar-right-container');
    if (!right) return;
    const triggers = Array.from(document.querySelectorAll('nav-dropdown-products-selector-trigger'));
    const desktopTrigger = triggers.find((el) => !el.closest('#mobile-nav'));
    if (!desktopTrigger) return;
    if (desktopTrigger.parentElement !== right) {
      right.prepend(desktopTrigger);
    }
    desktopTrigger.setAttribute('aria-label', isThai() ? 'เปลี่ยนภาษา' : 'Change language');
  }

  function setDiscordLinks() {
    const topCta = document.querySelector('#topbar-cta-button');
    if (topCta && topCta.tagName === 'A') topCta.href = DISCORD_URL;
    document.querySelectorAll('a').forEach((a) => {
      const text = (a.textContent || '').trim();
      if (text === 'Discord' && (a.closest('#navbar') || a.closest('#footer'))) {
        a.href = DISCORD_URL;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
    });
  }

  function localizeExactText(root, map) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (parent.closest('code, pre, code-block, .kidz-home-hero, [data-no-auto-translate]')) return NodeFilter.FILTER_REJECT;
        const value = node.nodeValue.trim();
        return map.has(value) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    const nodes=[];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      const before=node.nodeValue;
      const trimmed=before.trim();
      node.nodeValue=before.replace(trimmed,map.get(trimmed));
    }
  }

  function localizeThaiUI() {
    const thai = isThai();
    document.documentElement.lang = thai ? 'th' : 'en';
    const map = thai ? exactThai : exactEnglish;

    // Translate Mintlify chrome wherever it is mounted. Exact-match only, so code/API identifiers stay untouched.
    localizeExactText(document.body, map);

    const search = document.querySelector('#navbar input[type="search"], #navbar input[placeholder], input[type="search"]');
    if (search) {
      search.placeholder = thai ? 'ค้นหาใน KIDz Docs, KIDzUI, API และตัวอย่าง…' : 'Search KIDz Docs, KIDzUI, APIs, examples, and Thai translations';
      search.setAttribute('aria-label', thai ? 'ค้นหาเอกสาร' : 'Search documentation');
    }

    // Thai footer keeps the same global schema but routes to Thai counterparts.
    const footer = document.querySelector('#footer');
    if (footer) {
      const routePairs = {
        '/about':'/th/about', '/download':'/th/download', '/contact':'/th/contact',
        '/kidzui-gen2':'/th/kidzui-gen2', '/kidzui-legacy':'/th/kidzui-legacy', '/kidz-scripts-api':'/th/kidz-scripts-api'
      };
      footer.querySelectorAll('a[href]').forEach((a) => {
        const h=a.getAttribute('href');
        if (thai && routePairs[h]) a.setAttribute('href',routePairs[h]);
        if (!thai) {
          for (const [en,th] of Object.entries(routePairs)) if (h===th) a.setAttribute('href',en);
        }
      });
    }
  }

  function sync() {
    moveNativeLanguageSelector();
    normalizeLogo();
    setDiscordLinks();
    localizeThaiUI();
  }

  let queued=false;
  function schedule() {
    if (queued) return;
    queued=true;
    requestAnimationFrame(() => { queued=false; sync(); });
  }

  document.addEventListener('DOMContentLoaded', schedule);
  window.addEventListener('popstate', schedule);
  const observer = new MutationObserver(schedule);
  observer.observe(document.documentElement, { childList:true, subtree:true });
  schedule();
})();
