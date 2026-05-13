/* =========================================
   CHARCOAL SOUL — Main JavaScript
   ========================================= */

// Menu Data
const MENU_DATA = {
  grill: [
    {
      name: '日本A5和牛臀肉',
      price: 'NT$680',
      desc: '精選熊本A5和牛，炭火直烤，油花均勻，入口即化。附岩鹽、芥末、蔥鹽三種佐料。',
      tag: '人氣'
    },
    {
      name: '日本A5和牛板腱',
      price: 'NT$880',
      desc: '稀少部位，肌肉纖維細緻，口感Q彈。建議三分熟，品嘗最純粹的肉味。',
      tag: '稀少部位'
    },
    {
      name: '美國PRIME牛小排',
      price: 'NT$520',
      desc: 'USDA Prime 等級，油花豐富。備長炭高溫炙燒，表面焦香，內裡軟嫩。',
      tag: ''
    },
    {
      name: '澳洲M9和牛舌',
      price: 'NT$380',
      desc: '厚切牛舌，炭火慢烤。口感爽脆，僅需簡單調味，品嘗牛舌原味。',
      tag: ''
    },
    {
      name: '伊比利豬五花',
      price: 'NT$420',
      desc: 'Bellota 等級伊比利豬，野放飼養。油脂清香，烤至微焦，入口不膩。',
      tag: ''
    },
    {
      name: '剝皮辣椒牛五花',
      price: 'NT$360',
      desc: '特製剝皮辣椒包裹牛五花，辣勁與肉汁同時綻放。創意與傳統的結合。',
      tag: '創意'
    },
  ],
  course: [
    {
      name: '炭魂匠心套餐',
      price: 'NT$2,680/人',
      desc: '七品料理：前菜、沙拉、A5和牛三部位、伊比利豬、炭烤野菜、湯品、甜點。完整體驗炭魂精神。',
      tag: '推薦'
    },
    {
      name: '職人精選套餐',
      price: 'NT$3,980/人',
      desc: '十品料理：含稀少部位、限定食材、職人桌邊服務。慶祝首選。',
      tag: '限定'
    },
    {
      name: '炭火雙人套餐',
      price: 'NT$4,200/2人',
      desc: '雙人專屬：C/P值最高。含六款肉品、兩杯精選清酒、炭烤野菜、飯後甜點。',
      tag: '雙人'
    },
  ],
  drinks: [
    {
      name: '九年飛雀純米大吟釀',
      price: 'NT$480/合',
      desc: '山形縣出羽鶴，九年長期低溫熟成。華麗果香，後韻悠長。最適配炭火燒肉。',
      tag: ''
    },
    {
      name: '余市蒸餾所單一麥芽',
      price: 'NT$380/30ml',
      desc: '北海道余市蒸餾所，泥煤風格強烈。啜飲後烤肉，油脂感瞬間平衡。',
      tag: ''
    },
    {
      name: '柚子Highball',
      price: 'NT$220',
      desc: '自家柚子醬搭配蘇打水，清爽解膩。燒肉的最佳伴侶。',
      tag: ''
    },
    {
      name: '職人特調燒酒Highball',
      price: 'NT$260',
      desc: '炭魂特調，芋燒酒為基底，加入獨家配方，清爽之餘帶有炭香尾韻。',
      tag: '限定'
    },
  ]
};

// DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMenuTabs();
  initReserveForm();
  initSmoothScroll();
  renderGalleryGradients();
  setMinDate();
});

// ─── Navbar scroll effect ───
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  const handleScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  };

  window.addEventListener('scroll', handleScroll, { passive: true });

  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const isOpen = links.classList.toggle('open');
      toggle.classList.toggle('active', isOpen);
    });
  }
}

// ─── Menu Tabs ───
function initMenuTabs() {
  const tabs = document.querySelectorAll('.menu-tab');
  const grid = document.getElementById('menu-grid');
  if (!tabs.length || !grid) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderMenuItems(tab.dataset.category);
    });
  });

  // Render initial
  renderMenuItems('grill');
}

function renderMenuItems(category) {
  const grid = document.getElementById('menu-grid');
  const items = MENU_DATA[category] || [];
  grid.innerHTML = items.map(item => `
    <div class="menu-item">
      <div class="item-info">
        <div class="item-header">
          <span class="item-name">${item.name}</span>
          <span class="item-price">${item.price}</span>
        </div>
        <p class="item-desc">${item.desc}</p>
        ${item.tag ? `<span class="item-tag">${item.tag}</span>` : ''}
      </div>
    </div>
  `).join('');
}

// ─── Reservation Form ───
function initReserveForm() {
  const form = document.getElementById('reserve-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    // Simple validation
    if (!data.name || !data.phone || !data.date || !data.guests) {
      alert('請填寫必填欄位');
      return;
    }

    // Simulate submission
    form.innerHTML = `
      <div class="form-success">
        <h3>✓ 訂位需求已送出</h3>
        <p>我們將在 24 小時內以電話確認您的訂位。</p>
        <p style="margin-top:16px; font-size:0.82rem; color: var(--text-muted);">
          姓名：${data.name}<br>
          日期：${data.date}<br>
          人數：${data.guests}
        </p>
      </div>
    `;
  });
}

// ─── Smooth Scroll ───
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Close mobile nav
        document.querySelector('.nav-links')?.classList.remove('open');
      }
    });
  });
}

// ─── Gallery Background Gradients ───
function renderGalleryGradients() {
  const items = document.querySelectorAll('.gallery-item');
  const gradients = [
    'linear-gradient(135deg, #2a1a0e 0%, #8B4513 40%, #e85a1b 100%)',
    'linear-gradient(135deg, #1a0f0a 0%, #3d1f0f 50%, #c44a12 100%)',
    'linear-gradient(135deg, #0f0a08 0%, #4a2512 50%, #d4a853 100%)',
    'linear-gradient(135deg, #0a0808 0%, #1a0f0a 50%, #2a1a0e 100%)',
  ];

  items.forEach((item, i) => {
    if (!item.classList.contains('gallery-main')) {
      item.style.background = gradients[i % gradients.length];
      item.style.backgroundSize = 'cover';
      item.style.backgroundPosition = 'center';
    } else {
      // Main item has more dramatic gradient
      item.style.background = 'linear-gradient(135deg, #1a0a05 0%, #8B4513 30%, #c44a12 60%, #e85a1b 100%)';
      item.style.backgroundSize = 'cover';
      item.style.backgroundPosition = 'center';
    }
  });
}

// ─── Set minimum date to today ───
function setMinDate() {
  const dateInput = document.querySelector('input[type="date"]');
  if (!dateInput) return;
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);
}

// ─── Intersection Observer for fade-in animations ───
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.concept-card, .menu-item, .gallery-item').forEach(el => {
  observer.observe(el);
});
