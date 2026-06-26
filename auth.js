/* =====================================================
   FIFA 2026™ — Sistema de Autenticación y Navegación
   ===================================================== */
(function () {
  'use strict';

  /* ── BASE DE CUENTAS (demo) ── */
  var ACCOUNTS = [
    {
      id: 1, nombre: 'Mateo Rivas', email: 'mateo@fan.com', password: 'fan123',
      rol: 'fan', rolLabel: 'Aficionado / Fan', avatar: 'MR',
      home: 'code.html', color: '#004788', icon: 'sports_soccer',
      descripcion: 'Acceso completo a la experiencia del aficionado'
    },
    {
      id: 2, nombre: 'Carlos Méndez', email: 'admin@fifa26.com', password: 'admin123',
      rol: 'admin', rolLabel: 'Admin. de Operaciones', avatar: 'CM',
      home: 'code_admin.html', color: '#0B5FB0', icon: 'admin_panel_settings',
      descripcion: 'Gestión de sedes, afluencia y operaciones FIFA'
    },
    {
      id: 3, nombre: 'Sofía Torres', email: 'seguridad@fifa26.com', password: 'seg123',
      rol: 'seguridad', rolLabel: 'Seguridad Táctica', avatar: 'ST',
      home: 'code_seguridad.html', color: '#bc0005', icon: 'security',
      descripcion: 'Control táctico de accesos, incidentes y alertas'
    },
    {
      id: 4, nombre: 'Roberto Paz', email: 'transporte@fifa26.com', password: 'trans123',
      rol: 'transporte', rolLabel: 'Logística y Transporte', avatar: 'RP',
      home: 'code_transporte.html', color: '#005322', icon: 'directions_bus',
      descripcion: 'Coordinación de rutas, flota y afluencia de viajeros'
    },
    {
      id: 5, nombre: 'Daniela Cruz', email: 'sponsor@brand26.com', password: 'sponsor123',
      rol: 'patrocinador', rolLabel: 'Patrocinador / Marca', avatar: 'DC',
      home: 'code_patrocinadores.html', color: '#C8902A', icon: 'storefront',
      descripcion: 'Campañas, analytics y activaciones de marca'
    }
  ];
  window.FIFA_ACCOUNTS = ACCOUNTS;

  /* ── PÁGINAS PERMITIDAS POR ROL ── */
  var PROTECTED = {
    fan:         ['code.html', 'code 2.html', 'code 4.html', 'code 5.html',
                  'code 6.html', 'code 7.html', 'code 8.html', 'code 9.html'],
    admin:       ['code_admin.html', 'admin_sedes.html', 'admin_afluencia.html', 'admin_reportes.html', 'admin_config.html'],
    seguridad:   ['code_seguridad.html'],
    transporte:  ['code_transporte.html'],
    patrocinador:['code_patrocinadores.html']
  };

  /* ── ITEMS DE NAVEGACIÓN POR ROL ── */
  var NAVS = {
    fan: [
      { href: 'code.html',    icon: 'home',                label: 'Inicio'    },
      { href: 'code 2.html',  icon: 'confirmation_number', label: 'Entradas'  },
      { href: 'code 4.html',  icon: 'qr_code_2',           label: 'Billetera' },
      { href: 'code 6.html',  icon: 'map',                 label: 'Mapa'      },
      { href: 'code 7.html',  icon: 'flight',              label: 'Viaje'     },
      { href: 'code 8.html',  icon: 'notifications',       label: 'Avisos'    },
      { href: 'code 9.html',  icon: 'person',              label: 'Perfil'    }
    ],
    admin: [
      { href: 'code_admin.html',                icon: 'dashboard',          label: 'Dashboard'  },
      { href: 'code_admin.html#sedes',          icon: 'stadium',            label: 'Sedes'      },
      { href: 'code_admin.html#afluencia',      icon: 'groups',             label: 'Afluencia'  },
      { href: 'code_admin.html#reportes',       icon: 'bar_chart',          label: 'Reportes'   },
      { href: 'code_admin.html#config',         icon: 'settings',           label: 'Config'     }
    ],
    seguridad: [
      { href: 'code_seguridad.html',                icon: 'security',              label: 'Tactical Board' },
      { href: 'code_seguridad.html#accesos',         icon: 'door_open',             label: 'Accesos'       },
      { href: 'code_seguridad.html#incidentes',      icon: 'warning',               label: 'Incidentes'    },
      { href: 'code_seguridad.html#alertas',         icon: 'notification_important',label: 'Alertas'       },
      { href: 'code_seguridad.html#comunicaciones',  icon: 'radio',                 label: 'Comms'         }
    ],
    transporte: [
      { href: 'code_transporte.html',                icon: 'directions_bus', label: 'Dashboard'    },
      { href: 'code_transporte.html#rutas',          icon: 'route',          label: 'Rutas'        },
      { href: 'code_transporte.html#flota',          icon: 'local_shipping', label: 'Flota'        },
      { href: 'code_transporte.html#afluencia',      icon: 'groups',         label: 'Afluencia'    },
      { href: 'code_transporte.html#coordinacion',   icon: 'sync',           label: 'Coordinación' }
    ],
    patrocinador: [
      { href: 'code_patrocinadores.html',                  icon: 'storefront',    label: 'Dashboard'    },
      { href: 'code_patrocinadores.html#campanas',          icon: 'campaign',      label: 'Campañas'     },
      { href: 'code_patrocinadores.html#analytics',         icon: 'analytics',     label: 'Analytics'    },
      { href: 'code_patrocinadores.html#activaciones',      icon: 'stars',         label: 'Activaciones' },
      { href: 'code_patrocinadores.html#beneficios',        icon: 'card_giftcard', label: 'Beneficios'   }
    ]
  };

  /* ── HELPERS DE SESIÓN ── */
  window.getCurrentUser = function () {
    try { return JSON.parse(localStorage.getItem('fifa26_user')); } catch (e) { return null; }
  };

  window.logoutUser = function () {
    localStorage.removeItem('fifa26_user');
    window.location.href = 'code 3.html';
  };

  window.loginUser = function (email, password) {
    var acc = ACCOUNTS.find(function (a) { return a.email === email && a.password === password; });
    if (!acc) return null;
    localStorage.setItem('fifa26_user', JSON.stringify(acc));
    return acc;
  };

  /* ── DETECCIÓN DE PÁGINA ── */
  function getPage() {
    var raw = window.location.pathname.split('/').pop() || '';
    return decodeURIComponent(raw) || 'code.html';
  }

  function getRoleForPage(page) {
    for (var role in PROTECTED) {
      if (PROTECTED[role].indexOf(page) !== -1) return role;
    }
    return null;
  }

  /* ── TOAST GLOBAL ── */
  window.showToast = function (msg, type) {
    type = type || 'success';
    var icons  = { success: 'check_circle', error: 'error', info: 'info' };
    var colors = { success: '#005322',      error: '#bc0005', info: '#004788' };
    var t = document.createElement('div');
    t.style.cssText = 'position:fixed;bottom:80px;left:50%;transform:translateX(-50%);z-index:20000;display:flex;align-items:center;gap:8px;padding:12px 20px;border-radius:16px;background:' + colors[type] + ';color:#fff;font-size:14px;font-weight:600;box-shadow:0 8px 24px rgba(0,0,0,.25);transition:all .4s ease;white-space:nowrap;max-width:90vw;';
    t.innerHTML = '<span class="material-symbols-outlined" style="font-size:18px;flex-shrink:0">' + icons[type] + '</span><span>' + msg + '</span>';
    document.body.appendChild(t);
    setTimeout(function () {
      t.style.opacity = '0'; t.style.transform = 'translateX(-50%) translateY(16px)';
      setTimeout(function () { t.remove(); }, 400);
    }, 2800);
  };

  /* ── INYECCIÓN DE NAVBAR ── */
  function injectNavbar(user) {
    if (document.getElementById('fn-bar')) return; // ya inyectado
    var navItems = NAVS[user.rol] || [];
    var page = getPage();
    var col = user.color;

    /* Construir links de escritorio */
    var links = navItems.map(function (item) {
      var base  = item.href.split('#')[0];
      var active = (page === item.href || page === base);
      return '<a href="' + item.href + '" class="fn-link' + (active ? ' fn-active' : '') + '" aria-current="' + (active ? 'page' : 'false') + '">' +
        '<span class="material-symbols-outlined" style="font-size:19px">' + item.icon + '</span>' +
        '<span>' + item.label + '</span></a>';
    }).join('');

    /* Links móvil */
    var mobileLinks = navItems.map(function (i) {
      return '<a href="' + i.href + '" class="fn-mob-link">' +
        '<span class="material-symbols-outlined" style="font-size:20px">' + i.icon + '</span>' +
        '<span>' + i.label + '</span></a>';
    }).join('');

    /* Estilos del navbar */
    var css = '<style id="fn-styles">' +
      /* Reset padding-top — header is hidden, body gets 64px nav, main compensated to 0 */
      'body{padding-top:64px!important;}' +
      'main{padding-top:24px!important;}' +
      /* Navbar base */
      '#fn-bar{position:fixed;top:0;left:0;right:0;z-index:10000;height:64px;' +
        'background:#fff;border-bottom:2px solid ' + col + '28;' +
        'box-shadow:0 2px 12px rgba(0,0,0,.07);display:flex;align-items:center;' +
        'padding:0 20px;justify-content:space-between;gap:12px;' +
        'font-family:"Noto Sans","Sora",system-ui,sans-serif;}' +
      /* Brand */
      '#fn-brand{font-family:"Sora",system-ui;font-weight:800;font-size:17px;color:' + col + ';' +
        'text-decoration:none;display:flex;align-items:center;gap:8px;white-space:nowrap;flex-shrink:0;}' +
      '#fn-brand .fn-pill{font-size:10px;font-weight:700;background:' + col + ';color:#fff;' +
        'padding:3px 8px;border-radius:5px;letter-spacing:.06em;text-transform:uppercase;}' +
      /* Nav links */
      '#fn-links{display:flex;gap:2px;align-items:center;flex-wrap:wrap;flex:1;justify-content:center;}' +
      '.fn-link{display:flex;align-items:center;gap:5px;padding:7px 10px;border-radius:9px;' +
        'text-decoration:none;font-size:13px;font-weight:500;color:#6b7280;transition:all .15s;white-space:nowrap;}' +
      '.fn-link:hover{background:' + col + '18;color:' + col + ';}' +
      '.fn-link.fn-active{background:' + col + '1a;color:' + col + ';font-weight:700;}' +
      /* User area */
      '#fn-user{display:flex;align-items:center;gap:10px;flex-shrink:0;}' +
      '#fn-avatar{width:36px;height:36px;border-radius:50%;background:' + col + ';color:#fff;' +
        'display:flex;align-items:center;justify-content:center;font-weight:800;font-size:12px;flex-shrink:0;}' +
      '#fn-meta{text-align:right;line-height:1.3;}' +
      '#fn-meta .fn-name{font-size:13px;font-weight:700;color:#1f2937;}' +
      '#fn-meta .fn-role{font-size:11px;color:#9ca3af;}' +
      '#fn-logout{padding:6px 14px;border-radius:8px;border:1.5px solid #e5e7eb;background:#fff;' +
        'color:#6b7280;font-size:12px;font-weight:600;cursor:pointer;transition:all .15s;white-space:nowrap;}' +
      '#fn-logout:hover{border-color:#bc0005;color:#bc0005;background:#fff5f5;}' +
      /* Hamburger */
      '#fn-hamburger{display:none;background:none;border:none;cursor:pointer;padding:4px;flex-shrink:0;}' +
      /* Mobile menu */
      '#fn-mobile{display:none;position:fixed;top:64px;left:0;right:0;background:#fff;' +
        'border-bottom:1px solid #e5e7eb;z-index:9999;padding:10px 12px;' +
        'box-shadow:0 6px 20px rgba(0,0,0,.09);}' +
      '#fn-mobile.fn-open{display:flex;flex-direction:column;}' +
      '.fn-mob-link{display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:10px;' +
        'text-decoration:none;color:#374151;font-size:14px;font-weight:500;transition:all .15s;}' +
      '.fn-mob-link:hover{background:' + col + '12;color:' + col + ';}' +
      '#fn-mob-footer{border-top:1px solid #e5e7eb;margin-top:8px;padding:12px 14px;' +
        'display:flex;justify-content:space-between;align-items:center;}' +
      /* Responsive */
      '@media(max-width:900px){#fn-links{display:none!important;}#fn-hamburger{display:flex!important;align-items:center;}#fn-meta{display:none!important;}}' +
      '@media(max-width:500px){#fn-bar{padding:0 12px;}#fn-brand .fn-pill{display:none;}}' +
      /* Light theme global override */
      'body{background:#f4f7fb!important;color:#191c21!important;}' +
      'body.bg-fifa-dark{background:#f4f7fb!important;color:#191c21!important;}' +
      '.glass-overlay{background:#fff!important;border:1px solid #e5e7eb!important;backdrop-filter:none!important;}' +
      '.glass-overlay h3,.glass-overlay h2,.glass-overlay p:not(.text-tertiary):not(.text-primary):not(.text-secondary){color:#1e293b!important;}' +
      '</style>';

    /* HTML del navbar */
    var bar = '<nav id="fn-bar" role="navigation" aria-label="Navegación principal">' +
      '<div style="display:flex;align-items:center;gap:10px;min-width:0">' +
        '<button id="fn-hamburger" aria-label="Abrir menú" onclick="document.getElementById(\'fn-mobile\').classList.toggle(\'fn-open\')">' +
          '<span class="material-symbols-outlined" style="font-size:24px;color:#6b7280">menu</span>' +
        '</button>' +
        '<a id="fn-brand" href="index.html">' +
          '<img src="logo.png" alt="FIFA Logo" style="height:24px;width:auto;object-fit:contain;margin-right:4px;">' +
          'FIFA 2026™ <span class="fn-pill">' + user.rolLabel.split('/')[0].trim() + '</span>' +
        '</a>' +
      '</div>' +
      '<div id="fn-links">' + links + '</div>' +
      '<div id="fn-user">' +
        '<div id="fn-meta"><div class="fn-name">' + user.nombre + '</div><div class="fn-role">' + user.rolLabel + '</div></div>' +
        '<div id="fn-avatar">' + user.avatar + '</div>' +
        '<button id="fn-logout" onclick="logoutUser()">Salir</button>' +
      '</div>' +
    '</nav>' +
    '<div id="fn-mobile">' +
      mobileLinks +
      '<div id="fn-mob-footer">' +
        '<span style="font-size:13px;color:#6b7280;font-weight:600">' + user.nombre + ' · ' + user.rolLabel + '</span>' +
        '<button onclick="logoutUser()" style="font-size:13px;color:#bc0005;font-weight:700;border:none;background:none;cursor:pointer">Cerrar sesión</button>' +
      '</div>' +
    '</div>';

    /* Ocultar cabeceras propias de la página */
    document.querySelectorAll('header').forEach(function (h) {
      if (!h.closest('main') && !h.closest('section') && !h.closest('article') && !h.closest('.card')) {
        h.style.display = 'none';
        h.setAttribute('aria-hidden', 'true');
      }
    });

    document.head.insertAdjacentHTML('beforeend', css);
    document.body.insertAdjacentHTML('afterbegin', bar);

    /* Cerrar menú móvil al hacer clic fuera */
    document.addEventListener('click', function (e) {
      var mob = document.getElementById('fn-mobile');
      var ham = document.getElementById('fn-hamburger');
      if (mob && ham && !mob.contains(e.target) && !ham.contains(e.target)) {
        mob.classList.remove('fn-open');
      }
    });
  }

  /* ── GUARDIA DE AUTENTICACIÓN ── */
  function autoGuard() {
    var page      = getPage();
    var user      = getCurrentUser();
    var LOGIN     = 'code 3.html';
    var ONBOARD   = 'code 10.html';

    /* Páginas públicas */
    var PUBLIC = [LOGIN, ONBOARD, 'index.html', ''];
    if (PUBLIC.indexOf(page) !== -1) {
      /* Si ya está logueado y visita login o landing → redirigir a home */
      if (user && (page === LOGIN || page === 'index.html' || page === '')) {
        window.location.replace(user.home);
      }
      return;
    }

    /* Sin sesión → login */
    if (!user) {
      window.location.replace(LOGIN);
      return;
    }

    /* Rol incorrecto para esta página → home del rol */
    var required = getRoleForPage(page);
    if (required && user.rol !== required) {
      window.location.replace(user.home);
      return;
    }

    /* Todo OK → inyectar navbar */
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () { injectNavbar(user); });
    } else {
      injectNavbar(user);
    }
  }

  /* ── EJECUTAR INMEDIATAMENTE ── */

  /* Forzar tema claro antes de que el body renderice */
  if (document.head) {
    var earlyStyle = document.createElement('style');
    earlyStyle.textContent = 'body{background:#f4f7fb!important;}';
    document.head.appendChild(earlyStyle);
  }

  /* Configurar PWA y Service Worker */
  function setupPWA() {
    if (typeof document === 'undefined') return;
    
    // Inyectar Manifiesto dinámicamente si no existe
    if (!document.querySelector('link[rel="manifest"]')) {
      var link = document.createElement('link');
      link.rel = 'manifest';
      link.href = 'manifest.json';
      document.head.appendChild(link);
    }

    // Inyectar etiquetas Meta para soporte iOS standalone
    var appleMetas = [
      { name: 'apple-mobile-web-app-capable', content: 'yes' },
      { name: 'apple-mobile-web-app-status-bar-style', content: 'black-translucent' },
      { name: 'apple-mobile-web-app-title', content: 'FIFA Ops 2026' }
    ];
    appleMetas.forEach(function(metaObj) {
      if (!document.querySelector('meta[name="' + metaObj.name + '"]')) {
        var meta = document.createElement('meta');
        meta.name = metaObj.name;
        meta.content = metaObj.content;
        document.head.appendChild(meta);
      }
    });

    if (!document.querySelector('link[rel="apple-touch-icon"]')) {
      var appleIcon = document.createElement('apple-touch-icon');
      appleIcon.rel = 'apple-touch-icon';
      appleIcon.href = 'icon-192.png';
      document.head.appendChild(appleIcon);
    }

    // Registrar Service Worker
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('sw.js').then(function (reg) {
          console.log('[PWA] ServiceWorker registrado con éxito:', reg.scope);
        }).catch(function (err) {
          console.warn('[PWA] Falló registro del ServiceWorker:', err);
        });
      });
    }

    // Capturar el evento de instalación nativo
    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      window.deferredPrompt = e;
      // Disparar evento personalizado para que las interfaces muestren botones de descarga
      window.dispatchEvent(new CustomEvent('fifa-pwa-installable'));
    });
  }

  setupPWA();
  autoGuard();

})();

