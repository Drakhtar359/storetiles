document.addEventListener('DOMContentLoaded', () => {
  // --- SELECTORS ---
  const header = document.querySelector('header');
  const langButtons = document.querySelectorAll('.lang-btn');
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-item');
  const sections = document.querySelectorAll('section');
  
  // Collections Gallery
  const filterButtons = document.querySelectorAll('.filter-btn');
  const tileCards = document.querySelectorAll('.tile-card');

  // Contact Form
  const contactForm = document.getElementById('contact-form');

  // --- LANGUAGE SWITCHER (EN / AR) ---
  const translations = {
    en: {
      pageTitle: 'Store Tiles - S.A.R.L | Premium Tiles, Sanitary & Water Mixers',
      'nav.home': 'Home',
      'nav.story': 'Our Story',
      'nav.showroom': 'Showroom',
      'hero.title': 'Premium Tiles, <span>Sanitary</span> &amp; Water Mixers',
      'hero.desc': 'Your luxury destination for elegant Sanitary Sets, high-end Tiles, modern Water Mixers, and professional-grade Tiles Adhesives & Grout. Curated for modern residential and commercial spaces.',
      'hero.cta': 'Visit Zalka Showroom',
      'banner.title': 'Zalka Showroom',
      'banner.street': 'Khalil Said Street',
      'heritage.subtitle': 'Since 1999',
      'heritage.title': 'Premium Bath & Floor Finishes',
      'heritage.lead': 'Providing high-end materials for the architectural landscape of Lebanon. We source the finest sanitary sets, tiles, water mixers, and adhesives to complete your design vision.',
      'heritage.heading': 'Bath & Flooring Excellence',
      'heritage.p1': 'Since 1999, Store Tiles - S.A.R.L has been a premier provider of high-end bathroom and flooring solutions in Lebanon. We curate our collections from top-tier international manufacturers to offer luxury Sanitary Sets, elegant Tiles & Marble, and state-of-the-art Water Mixers.',
      'heritage.p2': 'To support professional installations, we supply high-performance Tiles Adhesives & Grout. These technical materials are engineered for durability, water resistance, and high-strength bonding, protecting your premium surfaces for decades.',
      'features.f1.title': 'Sanitary Sets',
      'features.f1.desc': 'Luxury bathroom ceramics, bathtubs, and vanity cabinets.',
      'features.f2.title': 'Premium Tiles',
      'features.f2.desc': 'High-end porcelain, marble slabs, and cement designs.',
      'features.f3.title': 'Water Mixers',
      'features.f3.desc': 'Elegant modern faucets, mixers, and shower columns.',
      'features.f4.title': 'Tiling Essentials',
      'features.f4.desc': 'Professional tile adhesives, spacing tools, and grout.',
      'features.f5.title': 'Bathroom Mirrors',
      'features.f5.desc': 'Modern illuminated, framed, and frameless architectural bathroom mirrors.',
      'features.f6.title': 'Shower Cabins & Bath Tubs',
      'features.f6.desc': 'Tempered glass shower enclosures, walk-in cabins, and freestanding bath tubs.',
      'origins.subtitle': 'Global Sourcing',
      'origins.title': 'Curated From Around the World',
      'contact.subtitle': 'Showroom Location',
      'contact.title': 'Visit Our Showroom',
      'contact.lead': 'Come feel the organic textures, examine the veining, and inspect custom tiles in person.',
      'contact.locationTitle': 'Zalka Showroom',
      'contact.locationAddress': 'Khalil Said Street, Zalka, Lebanon',
      'contact.phoneTitle': 'Phone & WhatsApp',
      'contact.emailTitle': 'Email Inquiries',
      'contact.hoursTitle': 'Opening Hours',
      'contact.hoursValue': 'Monday - Friday: 9:00 AM - 6:00 PM<br>Saturday: 9:00 AM - 1:30 PM (Sunday Closed)',
      'footer.slogan': 'Any where, Any time, Any Jehez',
      'footer.productsTitle': 'Products',
      'footer.prodTiles': 'Tiles & Marble',
      'footer.prodSanitary': 'Sanitary Sets',
      'footer.prodMixers': 'Water Mixers',
      'footer.prodAdhesives': 'Adhesives & Grout',
      'footer.prodMirrors': 'Bathroom Mirrors',
      'footer.prodCabins': 'Shower Cabins & Bath Tubs',
      'footer.linksTitle': 'Links',
      'footer.linkStory': 'Artisan Story',
      'footer.linkMap': 'Showroom Map',
      'footer.linkContact': 'Contact Us',
      'footer.copyright': '&copy; 1999-2026 Store Tiles - S.A.R.L. All rights reserved.',
      'footer.builtBy': 'Built by <a href="https://mozuk.net" target="_blank" rel="noopener noreferrer" style="color: var(--accent); text-decoration: none; font-weight: 500;">Mozuk &reg;</a>'
    },
    ar: {
      pageTitle: 'ستور تايلز ش.م.م | بلاط، أدوات صحية وخلاطات مياه فاخرة',
      'nav.home': 'الرئيسية',
      'nav.story': 'قصتنا',
      'nav.showroom': 'صالة العرض',
      'hero.title': 'بلاط فاخر، <span>أدوات صحية</span> وخلاطات مياه',
      'hero.desc': 'وجهتكم الراقية لأطقم الحمامات الأنيقة، البلاط الفاخر، خلاطات المياه العصرية، ومواد لاصقة وفواصل احترافية للبلاط. مختارة بعناية للمساحات السكنية والتجارية الحديثة.',
      'hero.cta': 'زوروا صالة العرض في الزلقا',
      'banner.title': 'صالة عرض الزلقا',
      'banner.street': 'شارع خليل سعيد',
      'heritage.subtitle': 'منذ 1999',
      'heritage.title': 'تشطيبات فاخرة للحمامات والأرضيات',
      'heritage.lead': 'نقدّم أرقى المواد للمشهد المعماري في لبنان. نختار أجود أطقم الأدوات الصحية، البلاط، خلاطات المياه، والمواد اللاصقة لإتمام رؤيتكم التصميمية.',
      'heritage.heading': 'التميّز في الحمامات والأرضيات',
      'heritage.p1': 'منذ عام 1999، تُعد شركة ستور تايلز ش.م.م من أبرز المزوّدين لحلول الحمامات والأرضيات الراقية في لبنان. ننتقي مجموعاتنا من كبرى المصانع العالمية لنقدّم أطقم أدوات صحية فاخرة، بلاطاً ورخاماً أنيقاً، وأحدث خلاطات المياه.',
      'heritage.p2': 'ولدعم التركيب الاحترافي، نوفّر مواد لاصقة وفواصل بلاط عالية الأداء. تم تصميم هذه المواد التقنية لتمنح المتانة، مقاومة الماء، وقوة الالتصاق العالية، مما يحمي أسطحكم الفاخرة لعقود.',
      'features.f1.title': 'أطقم صحية',
      'features.f1.desc': 'سيراميك حمامات فاخر، أحواض استحمام، وخزائن مغاسل.',
      'features.f2.title': 'بلاط فاخر',
      'features.f2.desc': 'بورسلان راقٍ، ألواح رخام، وتصاميم بلاط إسمنتي.',
      'features.f3.title': 'خلاطات مياه',
      'features.f3.desc': 'حنفيات عصرية أنيقة، خلاطات، وأعمدة دوش.',
      'features.f4.title': 'مستلزمات التبليط',
      'features.f4.desc': 'لواصق بلاط احترافية، أدوات فواصل، ومواد حشو.',
      'features.f5.title': 'مرايا الحمامات',
      'features.f5.desc': 'مرايا حمامات عصرية مضاءة، مؤطّرة وبدون إطار بتصاميم أنيقة.',
      'features.f6.title': 'كبائن الدوش وأحواض الاستحمام',
      'features.f6.desc': 'كبائن دوش من الزجاج المقسّى، غرف استحمام عصرية، وأحواض استحمام فاخرة.',
      'origins.subtitle': 'مصادرنا العالمية',
      'origins.title': 'مختارة بعناية من حول العالم',
      'contact.subtitle': 'موقع صالة العرض',
      'contact.title': 'زوروا صالة العرض',
      'contact.lead': 'تفضّلوا لتلمسوا الملمس الطبيعي، وتتأملوا تفاصيل العروق، وتعاينوا البلاط المخصّص عن قرب.',
      'contact.locationTitle': 'صالة عرض الزلقا',
      'contact.locationAddress': 'شارع خليل سعيد، الزلقا، لبنان',
      'contact.phoneTitle': 'الهاتف وواتساب',
      'contact.emailTitle': 'الاستفسارات عبر البريد الإلكتروني',
      'contact.hoursTitle': 'أوقات الدوام',
      'contact.hoursValue': 'الإثنين - الجمعة: 9:00 صباحاً - 6:00 مساءً<br>السبت: 9:00 صباحاً - 1:30 ظهراً (الأحد مغلق)',
      'footer.slogan': 'أينما كان، متى كان، أي جهاز',
      'footer.productsTitle': 'المنتجات',
      'footer.prodTiles': 'بلاط ورخام',
      'footer.prodSanitary': 'أطقم صحية',
      'footer.prodMixers': 'خلاطات مياه',
      'footer.prodAdhesives': 'مواد لاصقة وفواصل',
      'footer.prodMirrors': 'مرايا الحمامات',
      'footer.prodCabins': 'كبائن الدوش وأحواض الاستحمام',
      'footer.linksTitle': 'روابط سريعة',
      'footer.linkStory': 'قصتنا',
      'footer.linkMap': 'خريطة صالة العرض',
      'footer.linkContact': 'تواصل معنا',
      'footer.copyright': '&copy; 1999-2026 ستور تايلز ش.م.م. جميع الحقوق محفوظة.',
      'footer.builtBy': 'تم التطوير بواسطة <a href="https://mozuk.net" target="_blank" rel="noopener noreferrer" style="color: var(--accent); text-decoration: none; font-weight: 500;">Mozuk &reg;</a>'
    }
  };

  function applyLanguage(lang) {
    const dict = translations[lang] || translations.en;
    const isArabic = lang === 'ar';

    document.documentElement.lang = isArabic ? 'ar' : 'en';
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    langButtons.forEach(btn => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    localStorage.setItem('lang', lang);
  }

  const savedLang = localStorage.getItem('lang') === 'ar' ? 'ar' : 'en';
  applyLanguage(savedLang);

  langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetLang = btn.getAttribute('data-lang');
      if (targetLang) {
        applyLanguage(targetLang);
      }
    });
  });

  // --- MOBILE MENU TOGGLE ---
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const spans = menuToggle.querySelectorAll('span');
    spans[0].style.transform = navLinks.classList.contains('active') ? 'rotate(45deg) translate(5px, 5px)' : 'none';
    spans[1].style.opacity = navLinks.classList.contains('active') ? '0' : '1';
    spans[2].style.transform = navLinks.classList.contains('active') ? 'rotate(-45deg) translate(6px, -6px)' : 'none';
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      const spans = menuToggle.querySelectorAll('span');
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    });
  });

  // --- STICKY HEADER & ACTIVE SECTIONS ---
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navItems.forEach(item => {
      item.classList.remove('active');
      const link = item.querySelector('a');
      if (link && link.getAttribute('href') === `#${currentSectionId}`) {
        item.classList.add('active');
      }
    });
  });

  // --- COLLECTIONS GALLERY FILTERS ---
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      tileCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95) translateY(5px)';
        
        setTimeout(() => {
          if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
            card.style.display = 'flex';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'none';
            }, 50);
          } else {
            card.style.display = 'none';
          }
        }, 300);
      });
    });
  });

  // --- CONTACT FORM SUBMISSION ---
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending Message...';
      
      setTimeout(() => {
        const formParent = contactForm.parentElement;
        contactForm.style.opacity = '0';
        
        setTimeout(() => {
          contactForm.style.display = 'none';
          
          const successDiv = document.createElement('div');
          successDiv.className = 'form-success-message';
          successDiv.style.textAlign = 'center';
          successDiv.style.padding = '3rem';
          successDiv.style.animation = 'fadeInUp 0.6s ease';
          successDiv.innerHTML = `
            <div style="font-size: 3rem; color: var(--accent); margin-bottom: 1.5rem;">✓</div>
            <h3 style="font-size: 1.75rem; margin-bottom: 1rem;">Thank you!</h3>
            <p style="color: var(--text-muted); margin-bottom: 2rem;">Your message has been sent successfully. Our team at Store Tiles - S.A.R.L will contact you within 24 hours.</p>
            <button class="btn btn-primary" id="btn-form-reset">Send Another Message</button>
          `;
          
          formParent.appendChild(successDiv);
          
          document.getElementById('btn-form-reset').addEventListener('click', () => {
            successDiv.remove();
            contactForm.reset();
            contactForm.style.display = 'flex';
            setTimeout(() => {
              contactForm.style.opacity = '1';
              submitBtn.disabled = false;
              submitBtn.textContent = originalText;
            }, 50);
          });
        }, 300);
      }, 1500);
    });
  }

  // --- STORY BANNER SCROLL DISSOLVE EFFECT ---
  window.addEventListener('scroll', () => {
    const banner = document.querySelector('.story-banner-img');
    const card = document.querySelector('.story-floating-card');
    if (banner) {
      const parent = banner.parentElement;
      const rect = parent.getBoundingClientRect();
      
      const startFade = 100;
      const fadeDist = 350;
      
      if (rect.top <= startFade) {
        const progress = Math.max(0, Math.min(1, (startFade - rect.top) / fadeDist));
        banner.style.opacity = (1 - progress).toFixed(3);
        banner.style.transform = `scale(${1 + progress * 0.04})`;
        
        if (card) {
          card.style.opacity = (1 - progress).toFixed(3);
        }
      } else {
        banner.style.opacity = "1";
        banner.style.transform = "scale(1)";
        if (card) {
          card.style.opacity = "1";
        }
      }
    }
  });

  // --- HERO SCROLL-DRIVEN CORNER-TO-CORNER TILING SQUARE ---
  const heroTilingFrame = document.getElementById('hero-tiling-frame');
  const heroTilingGrid = document.getElementById('hero-tiling-grid');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (heroTilingFrame && heroTilingGrid) {
    const GRID_SIZE = 6;
    const finishes = ['finish-calacatta', 'finish-crema-marfil', 'finish-cement'];
    const lastFinish = sessionStorage.getItem('lastHeroFinish');
    const availableFinishes = finishes.filter(f => f !== lastFinish);
    const chosenFinish = availableFinishes[Math.floor(Math.random() * availableFinishes.length)];
    sessionStorage.setItem('lastHeroFinish', chosenFinish);
    heroTilingFrame.classList.add(chosenFinish);

    const tileCells = [];
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        const cell = document.createElement('div');
        cell.className = 'hero-tile-cell';
        cell.style.backgroundPosition = `${c * 20}% ${r * 20}%`;
        heroTilingGrid.appendChild(cell);
        tileCells.push({
          el: cell,
          diag: r + c,
          col: c
        });
      }
    }

    // Order strictly from starting corner (0,0) diagonally toward opposite corner (5,5)
    const orderedTiles = tileCells
      .slice()
      .sort((a, b) => (a.diag - b.diag) || (a.col - b.col));

    const INITIAL_CORNER_TILES = 3; // Top-left starter corner already laid at scroll 0
    let tilingScheduled = false;

    function updateHeroTiling() {
      tilingScheduled = false;

      if (prefersReducedMotion) {
        orderedTiles.forEach(t => t.el.classList.add('is-laid'));
        return;
      }

      const vh = window.innerHeight;
      let progress = 0;

      if (window.innerWidth > 768) {
        // Desktop: fill smoothly over the first ~42% viewport scroll while hero is in clear view
        const maxScroll = Math.max(220, Math.min(360, vh * 0.42));
        progress = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      } else {
        // Mobile: fill corner-to-corner as the square rises into focus on screen
        const frameDocTop = heroTilingFrame.getBoundingClientRect().top + window.scrollY;
        const startY = Math.max(0, frameDocTop - vh * 0.78);
        const endY = Math.max(startY + 200, frameDocTop - 135);
        progress = Math.max(0, Math.min(1, (window.scrollY - startY) / (endY - startY)));
      }

      const laidCount = Math.round(
        INITIAL_CORNER_TILES + progress * (orderedTiles.length - INITIAL_CORNER_TILES)
      );

      for (let i = 0; i < orderedTiles.length; i++) {
        orderedTiles[i].el.classList.toggle('is-laid', i < laidCount);
      }

      heroTilingFrame.classList.toggle('is-complete', laidCount >= orderedTiles.length);
    }

    function scheduleHeroTiling() {
      if (!tilingScheduled) {
        tilingScheduled = true;
        requestAnimationFrame(updateHeroTiling);
      }
    }

    window.addEventListener('scroll', scheduleHeroTiling, { passive: true });
    window.addEventListener('resize', scheduleHeroTiling, { passive: true });
    updateHeroTiling();
  }

  // --- MOBILE-ONLY INTERACTIVE SECTION-AWARE SCROLL CHOREOGRAPHY ---
  const featuresWrap = document.getElementById('heritage-features');
  const featuresSpineFill = document.getElementById('mobile-features-spine-fill');
  const featureItems = Array.from(document.querySelectorAll('.heritage-features .feature-item'));
  const contactItems = Array.from(document.querySelectorAll('#contact .contact-item'));
  const mapContainer = document.querySelector('#contact .map-container');

  let scrollScheduled = false;

  function updateMobileChoreography() {
    scrollScheduled = false;

    if (window.innerWidth > 768) {
      return;
    }

    const vh = window.innerHeight;
    const focalY = vh * 0.54;

    // 1. Scroll-drawn vertical spine & card spotlight through Features 01 -> 06
    if (featuresWrap && featuresSpineFill && featureItems.length > 0) {
      const wrapRect = featuresWrap.getBoundingClientRect();
      const spineProgress = Math.max(0, Math.min(1, (focalY - wrapRect.top) / Math.max(1, wrapRect.height)));
      featuresSpineFill.style.transform = `scaleY(${spineProgress.toFixed(4)})`;

      let closestItem = null;
      let closestDist = Infinity;

      featureItems.forEach(item => {
        const rect = item.getBoundingClientRect();
        const centerY = rect.top + rect.height / 2;
        item.classList.toggle('is-passed', centerY <= focalY + 12);

        if (rect.top < vh * 0.82 && rect.bottom > vh * 0.18) {
          const dist = Math.abs(centerY - focalY);
          if (dist < closestDist) {
            closestDist = dist;
            closestItem = item;
          }
        }
      });

      featureItems.forEach(item => {
        item.classList.toggle('is-active', item === closestItem);
      });
    }

    // 3. Scroll-reactive Contact items & Google Map focus
    let closestContact = null;
    let closestContactDist = Infinity;
    contactItems.forEach(item => {
      const rect = item.getBoundingClientRect();
      if (rect.top < vh * 0.92) {
        item.classList.add('is-inview');
      }
      if (rect.top < vh * 0.82 && rect.bottom > vh * 0.18) {
        const dist = Math.abs((rect.top + rect.height / 2) - focalY);
        if (dist < closestContactDist) {
          closestContactDist = dist;
          closestContact = item;
        }
      }
    });
    contactItems.forEach(item => {
      item.classList.toggle('is-active', item === closestContact);
    });

    if (mapContainer) {
      const mapRect = mapContainer.getBoundingClientRect();
      mapContainer.classList.toggle('is-inview', mapRect.top < vh * 0.88);
    }
  }

  function scheduleChoreography() {
    if (!scrollScheduled) {
      scrollScheduled = true;
      requestAnimationFrame(updateMobileChoreography);
    }
  }

  window.addEventListener('scroll', scheduleChoreography, { passive: true });
  window.addEventListener('resize', scheduleChoreography, { passive: true });
  updateMobileChoreography();

});
