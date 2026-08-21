/* ================================================
   TRANSLATIONS
   ================================================ */
const translations = {
  tr: {
    /* Sections */
    'section.school':   'Okulum',
    'section.personal': 'Kişisel Bilgiler',
    'section.social':   'Sosyal Medya',

    /* School */
    'school.name': 'Urfa Mesleki ve Teknik Anadolu Lisesi',
    'school.dept': 'Endüstriyel Otomasyon Teknolojileri',

    /* Info labels */
    'label.phone': 'Telefon',
    'label.email': 'E-posta',

    /* Footer */
    'footer.rights': '© 2026 Tüm Hakları Saklıdır',
    'footer.kvkk':   'KVKK Aydınlatma Metni',

    /* Modal */
    'modal.title': 'KVKK Aydınlatma Metni',
    'modal.date':  'Son Güncelleme: Ağustos 2026',
    'modal.h1': '1. Veri Sorumlusu',
    'modal.p1': 'Bu kişisel web sitesinin sahibi ve veri sorumlusu <strong>Enes Baran DOĞAN</strong>\'dır. 6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") uyarınca kişisel verileriniz aşağıda açıklanan kapsamda işlenmektedir.',
    'modal.h2': '2. İşlenen Kişisel Veriler',
    'modal.p2': 'Bu web sitesi; ziyaretçi tarafından iletişim formları veya bağlantılar aracılığıyla paylaşılan ad-soyad, e-posta adresi ve telefon numarası gibi kişisel verileri işleyebilir.',
    'modal.h3': '3. Kişisel Verilerin İşlenme Amacı',
    'modal.p3': 'Toplanan kişisel veriler yalnızca iletişim taleplerine yanıt vermek ve mesleki iş birliği süreçlerini yürütmek amacıyla kullanılmaktadır.',
    'modal.h4': '4. Kişisel Verilerin Aktarımı',
    'modal.p4': 'Kişisel verileriniz, açık rızanız olmaksızın üçüncü taraflarla paylaşılmamaktadır.',
    'modal.h5': '5. Haklarınız',
    'modal.p5': 'KVKK\'nın 11. maddesi kapsamında; kişisel verilerinize erişim, düzeltme, silme, işlemenin kısıtlanması ve itiraz etme haklarına sahipsiniz. Talepleriniz için <strong>enesdgn063@gmail.com</strong> adresine e-posta gönderebilirsiniz.',
    'modal.h6': '6. İletişim',
    'modal.p6': 'Veri koruma haklarınızı kullanmak veya bu metin hakkında soru sormak için:',
    'modal.p7': '<strong>E-posta:</strong> enesdgn063@gmail.com<br/><strong>Telefon:</strong> +90 (507) 077 06 63',
  },

  en: {
    /* Sections */
    'section.school':   'My School',
    'section.personal': 'Personal Info',
    'section.social':   'Social Media',

    /* School */
    'school.name': 'Urfa Vocational and Technical Anatolian High School',
    'school.dept': 'Industrial Automation Technologies',

    /* Info labels */
    'label.phone': 'Phone',
    'label.email': 'Email',

    /* Footer */
    'footer.rights': '© 2026 All Rights Reserved',
    'footer.kvkk':   'Privacy Policy (KVKK)',

    /* Modal */
    'modal.title': 'Privacy Policy (KVKK)',
    'modal.date':  'Last Updated: August 2026',
    'modal.h1': '1. Data Controller',
    'modal.p1': 'The owner and data controller of this personal website is <strong>Enes Baran DOĞAN</strong>. Your personal data is processed within the scope described below in accordance with the Law on Protection of Personal Data No. 6698 ("KVKK").',
    'modal.h2': '2. Personal Data Processed',
    'modal.p2': 'This website may process personal data such as name, email address and phone number shared by visitors through contact forms or links.',
    'modal.h3': '3. Purpose of Processing',
    'modal.p3': 'The collected personal data is used only to respond to contact requests and to manage professional collaboration processes.',
    'modal.h4': '4. Transfer of Personal Data',
    'modal.p4': 'Your personal data is not shared with third parties without your explicit consent.',
    'modal.h5': '5. Your Rights',
    'modal.p5': 'Under Article 11 of KVKK, you have the rights to access, correct, delete, restrict processing and object to your personal data. You can send an email to <strong>enesdgn063@gmail.com</strong> for your requests.',
    'modal.h6': '6. Contact',
    'modal.p6': 'To exercise your data protection rights or to ask questions about this policy:',
    'modal.p7': '<strong>Email:</strong> enesdgn063@gmail.com<br/><strong>Phone:</strong> +90 (507) 077 06 63',
  }
};

/* ================================================
   LANGUAGE ENGINE
   ================================================ */
let currentLang = localStorage.getItem('lang') || 'tr';

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);

  // Update <html> lang attribute
  document.documentElement.lang = lang;

  const t = translations[lang];

  // Apply textContent translations
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) {
      el.textContent = t[key];
    }
  });

  // Apply innerHTML translations (for elements with <strong>, <br> etc.)
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (t[key] !== undefined) {
      el.innerHTML = t[key];
    }
  });

  // Update active button state
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  // Update aria-label on kvkk button
  const kvkkBtn = document.getElementById('kvkk-open');
  if (kvkkBtn) kvkkBtn.setAttribute('aria-label', t['footer.kvkk'] || '');
}

/* ================================================
   KVKK MODAL
   ================================================ */
const kvkkModal = document.getElementById('kvkk-modal');
const kvkkOpen  = document.getElementById('kvkk-open');
const kvkkClose = document.getElementById('kvkk-close');

function openModal() {
  kvkkModal.classList.add('active');
  document.body.style.overflow = 'hidden';
  kvkkClose.focus();
}

function closeModal() {
  kvkkModal.classList.remove('active');
  document.body.style.overflow = '';
  kvkkOpen.focus();
}

kvkkOpen.addEventListener('click', openModal);
kvkkClose.addEventListener('click', closeModal);

kvkkModal.addEventListener('click', (e) => {
  if (e.target === kvkkModal) closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && kvkkModal.classList.contains('active')) closeModal();
});

/* ================================================
   LANGUAGE BUTTONS
   ================================================ */
document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const lang = btn.dataset.lang;
    if (lang !== currentLang) {
      // Animate out → in
      document.querySelector('.page-wrapper').style.opacity = '0';
      document.querySelector('.page-wrapper').style.transform = 'translateY(6px)';
      document.querySelector('.page-wrapper').style.transition = 'opacity 0.2s ease, transform 0.2s ease';

      document.querySelector('.site-footer').style.opacity = '0';
      document.querySelector('.site-footer').style.transition = 'opacity 0.2s ease';

      setTimeout(() => {
        applyLanguage(lang);
        document.querySelector('.page-wrapper').style.opacity = '1';
        document.querySelector('.page-wrapper').style.transform = 'translateY(0)';
        document.querySelector('.site-footer').style.opacity = '1';
      }, 200);
    }
  });
});

/* ================================================
   STAGGERED ENTRY ANIMATIONS
   ================================================ */
const cards = document.querySelectorAll('.social-card');
cards.forEach((card, i) => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(20px)';
  card.style.transition = `opacity 0.5s ease ${0.3 + i * 0.09}s, transform 0.5s ease ${0.3 + i * 0.09}s, background 0.25s, border-color 0.25s`;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    });
  });
});

const infoItems = document.querySelectorAll('.info-item');
infoItems.forEach((item, i) => {
  item.style.opacity = '0';
  item.style.transform = 'translateY(16px)';
  item.style.transition = `opacity 0.5s ease ${0.18 + i * 0.09}s, transform 0.5s ease ${0.18 + i * 0.09}s, background 0.25s, border-color 0.25s, transform 0.25s`;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      item.style.opacity = '1';
      item.style.transform = 'translateY(0)';
    });
  });
});

/* ================================================
   TOUCH RIPPLE EFFECT
   ================================================ */
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `@keyframes ripple { to { transform: scale(2.4); opacity: 0; } }`;
document.head.appendChild(rippleStyle);

function addRipple(el) {
  el.addEventListener('pointerdown', function (e) {
    const circle = document.createElement('span');
    const rect = el.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    circle.style.cssText = `
      position:absolute; width:${size}px; height:${size}px;
      left:${x}px; top:${y}px; border-radius:50%;
      background:rgba(255,255,255,0.08); transform:scale(0);
      animation:ripple 0.5s ease-out forwards;
      pointer-events:none; z-index:0;
    `;
    el.appendChild(circle);
    setTimeout(() => circle.remove(), 550);
  });
}

document.querySelectorAll('.social-card, .info-item').forEach(addRipple);

/* ================================================
   INIT — Apply saved or default language
   ================================================ */
applyLanguage(currentLang);
