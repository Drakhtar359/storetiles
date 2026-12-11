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
      'cards.flipTip': 'Hover to Flip',
      'cards.tiles.front': 'Premium Tiles',
      'cards.tiles.backTitle': 'Tiles & Marble',
      'cards.tiles.backDesc': 'Italian porcelain, Levant marble, and traditional hand-pressed cement tiles.',
      'cards.sanitary.front': 'Sanitary Sets',
      'cards.sanitary.backTitle': 'Sanitary Ware',
      'cards.sanitary.backDesc': 'Luxury ceramic bathroom sets, basins, bathtubs, and vanity cabinets.',
      'cards.mixers.front': 'Water Mixers',
      'cards.mixers.backTitle': 'Mixers & Faucets',
      'cards.mixers.backDesc': 'Solid brass mixers, premium shower systems, and European faucets.',
      'cards.adhesives.front': 'Tiling Essentials',
      'cards.adhesives.backTitle': 'Adhesives & Grout',
      'cards.adhesives.backDesc': 'Professional high-strength tiling adhesives and water-resistant grout.',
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
      'cards.flipTip': 'اقلب البطاقة',
      'cards.tiles.front': 'بلاط فاخر',
      'cards.tiles.backTitle': 'بلاط ورخام',
      'cards.tiles.backDesc': 'بورسلان إيطالي، رخام مشرقي، وبلاط إسمنتي تقليدي مضغوط يدوياً.',
      'cards.sanitary.front': 'أطقم صحية',
      'cards.sanitary.backTitle': 'أدوات صحية',
      'cards.sanitary.backDesc': 'أطقم حمامات سيراميك فاخرة، مغاسل، أحواض استحمام، وخزائن حمام.',
      'cards.mixers.front': 'خلاطات مياه',
      'cards.mixers.backTitle': 'خلاطات وحنفيات',
      'cards.mixers.backDesc': 'خلاطات من النحاس الصلب، أنظمة دوش فاخرة، وحنفيات أوروبية.',
      'cards.adhesives.front': 'مستلزمات التبليط',
      'cards.adhesives.backTitle': 'مواد لاصقة وفواصل',
      'cards.adhesives.backDesc': 'مواد لاصقة احترافية عالية القوة ومواد فواصل مقاومة للماء.',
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
    window.dispatchEvent(new CustomEvent('storetiles:langchange', { detail: lang }));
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

  // --- MOBILE TAP-TO-FLIP FOR 3D CARDS ---
  document.querySelectorAll('.card-3d').forEach(card => {
    card.addEventListener('click', function() {
      if (window.innerWidth <= 768) {
        this.classList.toggle('active');
      }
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

  // --- THREE.JS 3D MODELS (DESKTOP ONLY) ---
  let threeJSInitialized = false;

  function maybeInitThreeJS() {
    if (!threeJSInitialized && typeof THREE !== 'undefined' && window.innerWidth > 768) {
      threeJSInitialized = true;
      initThreeJSModels();
    }
  }

  maybeInitThreeJS();
  window.addEventListener('resize', maybeInitThreeJS);

  function initThreeJSModels() {
    const containers = document.querySelectorAll('.scene-3d[data-product]');
    containers.forEach(container => {
      const product = container.getAttribute('data-product');
      const width = container.clientWidth || 100;
      const height = container.clientHeight || 100;
      
      // Scene
      const scene = new THREE.Scene();
      
      // Camera
      const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
      camera.position.set(0, 0.8, 5.5);
      
      // Renderer
      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      container.appendChild(renderer.domElement);
      
      const modelGroup = new THREE.Group();
      
      if (product === 'bath') {
        // Soft defined lighting for matte ceramic and cabinet details
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.45);
        scene.add(ambientLight);
        
        const dirLight1 = new THREE.DirectionalLight(0xffffff, 0.85);
        dirLight1.position.set(4, 7, 4);
        scene.add(dirLight1);
        
        const dirLight2 = new THREE.DirectionalLight(0x507B8C, 0.3); // Soft Aqua
        dirLight2.position.set(-4, -2, 2);
        scene.add(dirLight2);
        
        const headLight = new THREE.DirectionalLight(0xffffff, 0.25); // Subtle headlight for curvature definition
        headLight.position.set(0, 0, 6);
        scene.add(headLight);

        // Cabinet base
        const cabGeom = new THREE.BoxGeometry(2.1, 1.2, 1.3);
        const cabMat = new THREE.MeshStandardMaterial({ color: 0x898989, roughness: 0.5, metalness: 0.15 });
        const cabinet = new THREE.Mesh(cabGeom, cabMat);
        cabinet.position.y = -0.5;
        modelGroup.add(cabinet);
        
        // Countertop
        const counterGeom = new THREE.BoxGeometry(2.2, 0.12, 1.4);
        const counterMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25, metalness: 0.05 });
        const counter = new THREE.Mesh(counterGeom, counterMat);
        counter.position.y = 0.16;
        modelGroup.add(counter);
        
        // Ceramic Basin (rounded bowl shape)
        const basinGeom = new THREE.CylinderGeometry(0.65, 0.5, 0.35, 24, 1, false);
        const basinMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.1, metalness: 0.02 });
        const basin = new THREE.Mesh(basinGeom, basinMat);
        basin.position.y = 0.4;
        modelGroup.add(basin);
        
        // Chrome Mixer Faucet
        const tapGeom = new THREE.CylinderGeometry(0.05, 0.05, 0.45, 12);
        const tapMat = new THREE.MeshStandardMaterial({ color: 0xdcdcdc, metalness: 0.95, roughness: 0.1 });
        const faucetBody = new THREE.Mesh(tapGeom, tapMat);
        faucetBody.position.set(0, 0.75, -0.4);
        modelGroup.add(faucetBody);
        
        const spoutGeom = new THREE.CylinderGeometry(0.035, 0.035, 0.35, 12);
        const faucetSpout = new THREE.Mesh(spoutGeom, tapMat);
        faucetSpout.rotation.x = Math.PI / 2.2;
        faucetSpout.position.set(0, 0.9, -0.23);
        modelGroup.add(faucetSpout);
        
        const handleGeom = new THREE.BoxGeometry(0.12, 0.04, 0.04);
        const handle = new THREE.Mesh(handleGeom, tapMat);
        handle.position.set(0, 0.96, -0.4);
        modelGroup.add(handle);
        
        camera.lookAt(0, 0, 0);
        
      } else if (product === 'mixer') {
        // Bright metallic lighting for chrome faucet
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
        scene.add(ambientLight);
        
        const dirLight1 = new THREE.DirectionalLight(0xffffff, 1.1);
        dirLight1.position.set(5, 8, 5);
        scene.add(dirLight1);
        
        const dirLight2 = new THREE.DirectionalLight(0x507B8C, 0.65);
        dirLight2.position.set(-5, -2, 2);
        scene.add(dirLight2);
        
        const headLight = new THREE.DirectionalLight(0xffffff, 0.65);
        headLight.position.set(0, 0, 6);
        scene.add(headLight);

        // Continuous, high-fidelity Water Mixer Faucet using TubeGeometry
        const chromeMat = new THREE.MeshStandardMaterial({ 
          color: 0xe5eaec, // bright light-grey silver
          metalness: 0.85, 
          roughness: 0.22 
        });
        
        // Define points for gooseneck faucet curve
        const curvePoints = [];
        curvePoints.push(new THREE.Vector3(-0.3, -1.1, 0)); // base offset
        curvePoints.push(new THREE.Vector3(-0.3, 0.4, 0));  // straight column
        curvePoints.push(new THREE.Vector3(-0.25, 0.9, 0)); // bend starts
        curvePoints.push(new THREE.Vector3(0.15, 1.25, 0)); // arch top
        curvePoints.push(new THREE.Vector3(0.65, 0.85, 0)); // spout down-arch
        curvePoints.push(new THREE.Vector3(0.7, 0.35, 0));  // spout tip
        
        const curve = new THREE.CatmullRomCurve3(curvePoints);
        const tubeGeom = new THREE.TubeGeometry(curve, 40, 0.24, 16, false);
        const faucetNeck = new THREE.Mesh(tubeGeom, chromeMat);
        modelGroup.add(faucetNeck);
        
        // Base plate collar
        const baseGeom = new THREE.CylinderGeometry(0.5, 0.5, 0.12, 32);
        const base = new THREE.Mesh(baseGeom, chromeMat);
        base.position.set(-0.3, -1.1, 0);
        modelGroup.add(base);
        
        // Spout tip aerator collar
        const tipGeom = new THREE.CylinderGeometry(0.26, 0.26, 0.22, 24);
        const tip = new THREE.Mesh(tipGeom, chromeMat);
        tip.position.set(0.7, 0.35, 0);
        modelGroup.add(tip);
        
        // Modern control lever/handle (on the column side)
        const jointGeom = new THREE.SphereGeometry(0.18, 16, 16);
        const joint = new THREE.Mesh(jointGeom, chromeMat);
        joint.position.set(-0.3, 0.0, 0.24); // side mounting
        modelGroup.add(joint);
        
        const leverGeom = new THREE.CylinderGeometry(0.05, 0.05, 0.65, 12);
        const lever = new THREE.Mesh(leverGeom, chromeMat);
        lever.position.set(-0.3, 0.3, 0.35);
        lever.rotation.x = Math.PI / 6;
        lever.rotation.z = -Math.PI / 12;
        modelGroup.add(lever);
        
        camera.position.set(0, 0.3, 5.0);
        camera.lookAt(0, 0.1, 0);
        
      } else if (product === 'adhesive') {
        // Defined soft lighting to prevent paper sack washout
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.45);
        scene.add(ambientLight);
        
        const dirLight1 = new THREE.DirectionalLight(0xffffff, 0.75);
        dirLight1.position.set(3, 6, 3);
        scene.add(dirLight1);
        
        const dirLight2 = new THREE.DirectionalLight(0x507B8C, 0.25);
        dirLight2.position.set(-3, -2, 2);
        scene.add(dirLight2);
        
        const headLight = new THREE.DirectionalLight(0xffffff, 0.25);
        headLight.position.set(0, 0, 6);
        scene.add(headLight);

        // Puffy paper sack geometry with 8 subdivisions
        const bagGeom = new THREE.BoxGeometry(1.6, 2.3, 0.7, 8, 8, 8);
        
        const pos = bagGeom.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          let x = pos.getX(i);
          let y = pos.getY(i);
          let z = pos.getZ(i);
          
          // Parabolic bulge factor (1 at center y=0, 0 at top/bottom y=±1.15)
          let dy = y / 1.15;
          let bulge = 1.0 - dy * dy;
          
          // Bulge Z (thickness) and X (width) to look pillowed in the center
          pos.setZ(i, z * (0.5 + 0.8 * bulge));
          pos.setX(i, x * (0.95 + 0.12 * bulge));
          
          // Fold the extreme top/bottom edges flat
          if (Math.abs(y) > 1.05) {
            pos.setZ(i, z * 0.22);
          }
        }
        bagGeom.computeVertexNormals();
        
        // Canvas texture for paper bag surface
        const texCanvas = document.createElement('canvas');
        texCanvas.width = 256;
        texCanvas.height = 256;
        const ctx = texCanvas.getContext('2d');
        
        // Background paper color
        ctx.fillStyle = '#dfdfdf';
        ctx.fillRect(0, 0, 256, 256);
        
        // Texture noise overlay
        ctx.fillStyle = 'rgba(0,0,0,0.03)';
        for (let i = 0; i < 3000; i++) {
          let rx = Math.random() * 256;
          let ry = Math.random() * 256;
          ctx.fillRect(rx, ry, 1, 1);
        }
        
        // Horizontal grey bands
        ctx.fillStyle = '#898989';
        ctx.fillRect(0, 35, 256, 12);
        ctx.fillRect(0, 209, 256, 12);
        
        // Aqua circular logo
        ctx.fillStyle = '#507B8C';
        ctx.beginPath();
        ctx.arc(128, 128, 48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3;
        ctx.stroke();
        
        // Labels
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 13px Montserrat, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STORE TILES', 128, 115);
        ctx.font = 'bold 11px Montserrat, sans-serif';
        ctx.fillText('ADHESIVE', 128, 138);
        ctx.font = '8px Montserrat, sans-serif';
        ctx.fillStyle = '#898989';
        ctx.fillText('CLASS C2TE - 25 KG', 128, 235);
        
        const texture = new THREE.CanvasTexture(texCanvas);
        const bagMat = new THREE.MeshStandardMaterial({ map: texture, roughness: 1.0, metalness: 0.0 });
        const bag = new THREE.Mesh(bagGeom, bagMat);
        modelGroup.add(bag);
        
        camera.position.set(0, 0, 5.0);
        camera.lookAt(0, 0, 0);
      }
      
      scene.add(modelGroup);
      
      // Auto-rotation animation loop
      let animId;
      function animateModel() {
        animId = requestAnimationFrame(animateModel);
        modelGroup.rotation.y += 0.012;
        renderer.render(scene, camera);
      }
      animateModel();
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

  // --- MOBILE-ONLY INTERACTIVE SECTION-AWARE SCROLL CHOREOGRAPHY ---
  const journeyPill = document.getElementById('mobile-journey-pill');
  const pillRingFg = document.getElementById('pill-ring-fg');
  const pillIcon = document.getElementById('pill-icon');
  const pillLabel = document.getElementById('pill-label');
  const featuresWrap = document.getElementById('heritage-features');
  const featuresSpineFill = document.getElementById('mobile-features-spine-fill');
  const featureItems = Array.from(document.querySelectorAll('.heritage-features .feature-item'));
  const contactItems = Array.from(document.querySelectorAll('#contact .contact-item'));
  const mapContainer = document.querySelector('#contact .map-container');
  const heroImageWrapper = document.querySelector('.hero-image-wrapper');
  const heroSection = document.getElementById('hero');
  const heritageSection = document.getElementById('heritage');
  const contactSection = document.getElementById('contact');

  if (journeyPill && pillRingFg && pillIcon && pillLabel) {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const RING_CIRCUMFERENCE = 94.25;

    const stageConfig = {
      hero: {
        icon: '❖',
        en: 'Explore Story',
        ar: 'اكتشف قصتنا',
        next: () => heritageSection
      },
      story: {
        icon: '🏛',
        en: 'Since 1999',
        ar: 'منذ 1999',
        next: () => featuresWrap
      },
      f1: {
        icon: '01',
        en: 'Sanitary Sets',
        ar: 'أطقم صحية',
        next: () => featureItems[1] || contactSection
      },
      f2: {
        icon: '02',
        en: 'Premium Tiles',
        ar: 'بلاط فاخر',
        next: () => featureItems[2] || contactSection
      },
      f3: {
        icon: '03',
        en: 'Water Mixers',
        ar: 'خلاطات مياه',
        next: () => featureItems[3] || contactSection
      },
      f4: {
        icon: '04',
        en: 'Tiling Essentials',
        ar: 'مستلزمات التبليط',
        next: () => contactSection
      },
      contact: {
        icon: '📍',
        en: 'Zalka Showroom',
        ar: 'صالة عرض الزلقا',
        next: () => mapContainer || heroSection
      },
      bottom: {
        icon: '❖',
        en: 'Back to Top',
        ar: 'العودة للأعلى',
        next: () => heroSection,
        isTop: true
      }
    };

    let activeStage = 'hero';
    let morphTimer = null;
    let scrollScheduled = false;

    function getCurrentLang() {
      return document.documentElement.lang === 'ar' ? 'ar' : 'en';
    }

    function applyPillStage(stageKey, animate) {
      const cfg = stageConfig[stageKey] || stageConfig.hero;
      const lang = getCurrentLang();
      pillIcon.textContent = cfg.icon;
      pillLabel.textContent = cfg[lang];
      journeyPill.classList.toggle('is-top-mode', Boolean(cfg.isTop));

      if (animate && !prefersReducedMotion) {
        journeyPill.classList.remove('is-morphing');
        void journeyPill.offsetWidth;
        journeyPill.classList.add('is-morphing');
        clearTimeout(morphTimer);
        morphTimer = setTimeout(() => {
          journeyPill.classList.remove('is-morphing');
        }, 280);
      }
    }

    function updateMobileChoreography() {
      scrollScheduled = false;

      // Reset inline transforms on desktop viewports
      if (window.innerWidth > 768) {
        if (heroImageWrapper) heroImageWrapper.style.transform = '';
        return;
      }

      const vh = window.innerHeight;
      const focalY = vh * 0.54;
      const scrollable = Math.max(1, document.documentElement.scrollHeight - vh);
      const progress = Math.max(0, Math.min(1, window.scrollY / scrollable));

      // Update circular progress ring on the floating pill
      pillRingFg.style.strokeDashoffset = (RING_CIRCUMFERENCE * (1 - progress)).toFixed(2);

      // 1. Subtle Hero photo scroll-linked depth parallax
      if (heroImageWrapper && heroSection && !prefersReducedMotion) {
        const heroRect = heroSection.getBoundingClientRect();
        if (heroRect.bottom > 0 && heroRect.top < vh) {
          const heroProgress = Math.max(0, Math.min(1, -heroRect.top / Math.max(1, heroRect.height)));
          const shiftY = (heroProgress * 18).toFixed(2);
          const scale = (1 - heroProgress * 0.035).toFixed(4);
          heroImageWrapper.style.transform = `translate3d(0, ${shiftY}px, 0) scale(${scale})`;
        } else {
          heroImageWrapper.style.transform = '';
        }
      }

      // 2. Scroll-drawn vertical spine & card spotlight through Features 01 -> 04
      let activeFeatureStage = null;
      if (featuresWrap && featuresSpineFill && featureItems.length > 0) {
        const wrapRect = featuresWrap.getBoundingClientRect();
        const spineProgress = Math.max(0, Math.min(1, (focalY - wrapRect.top) / Math.max(1, wrapRect.height)));
        featuresSpineFill.style.transform = `scaleY(${spineProgress.toFixed(4)})`;

        let closestItem = null;
        let closestDist = Infinity;

        featureItems.forEach(item => {
          const rect = item.getBoundingClientRect();
          const centerY = rect.top + rect.height / 2;
          const isPassed = centerY <= focalY + 12;
          item.classList.toggle('is-passed', isPassed);

          if (rect.top < vh * 0.82 && rect.bottom > vh * 0.18) {
            const dist = Math.abs(centerY - focalY);
            if (dist < closestDist) {
              closestDist = dist;
              closestItem = item;
            }
          }
        });

        featureItems.forEach(item => {
          const isCurrent = item === closestItem;
          item.classList.toggle('is-active', isCurrent);
          if (isCurrent) {
            activeFeatureStage = item.getAttribute('data-stage');
          }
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

      // 4. Determine current journey stage for the interactive pill
      let nextStage = 'hero';
      if (progress >= 0.9) {
        nextStage = 'bottom';
      } else if (contactSection && contactSection.getBoundingClientRect().top <= focalY) {
        nextStage = 'contact';
      } else if (activeFeatureStage) {
        nextStage = activeFeatureStage;
      } else if (heritageSection && heritageSection.getBoundingClientRect().top <= focalY) {
        nextStage = 'story';
      }

      if (nextStage !== activeStage) {
        activeStage = nextStage;
        applyPillStage(activeStage, true);
      }
    }

    function scheduleChoreography() {
      if (!scrollScheduled) {
        scrollScheduled = true;
        requestAnimationFrame(updateMobileChoreography);
      }
    }

    // Tap the pill to smoothly advance to the next landmark (or back to top)
    journeyPill.addEventListener('click', () => {
      const cfg = stageConfig[activeStage] || stageConfig.hero;
      const targetEl = cfg.next ? cfg.next() : null;
      if (cfg.isTop) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (targetEl) {
        const y = targetEl.getBoundingClientRect().top + window.scrollY - 95;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    });

    // Keep pill label synced immediately when switching between EN and Arabic
    window.addEventListener('storetiles:langchange', () => {
      applyPillStage(activeStage, false);
    });

    window.addEventListener('scroll', scheduleChoreography, { passive: true });
    window.addEventListener('resize', scheduleChoreography, { passive: true });

    applyPillStage(activeStage, false);
    updateMobileChoreography();
  }

});
