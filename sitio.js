/* Portafolio Datnya Monzón — sin runtime, sin dependencias.
   Todo lo que aquí funciona chocaba contra el runtime de Claude Design. */
(function () {
  'use strict';

  var PROYECTOS = [
    {
      id: 'web', cat: 'web', cliente: 'APM Group', sector: 'Consultoría en normas ISO',
      titulo: 'Modernización y automatización de una web corporativa',
      resultado: 'Webinars y auditorías que antes se actualizaban a mano, ahora solos.',
      portada: 'assets/apm-portada.mp4',
      alt: 'Portada del nuevo sitio de APM Group',
      logo: 'assets/apm-logo.jpg',
      tags: ['Web', 'Automatización'],
      reto: 'Una página web desactualizada que no reflejaba la calidad de la empresa y requería constantes actualizaciones manuales.',
      solucion: 'Rediseñé completamente el sitio e incorporé herramientas interactivas y automatizaciones para mejorar la experiencia del usuario y reducir tareas manuales.',
      resultados: ['Imagen mucho más profesional', 'Simulador de auditoría personalizado',
                   'Webinars actualizados automáticamente', 'Diseño optimizado para computadoras y móviles'],
      evidencia: [
        { src: 'assets/apm-portada.mp4', cap: 'Portada rediseñada', alt: 'Portada del nuevo sitio de APM Group con el titular sobre una fotografía de montaña' },
        { src: 'assets/apm-servicios.mp4', cap: 'Servicios, con acceso directo a cada línea', alt: 'Sección de servicios con tarjetas de Consultoría y Auditoría' },
        { src: 'assets/apm-equipo.mp4', cap: 'Equipo, con perfil al pasar el cursor', alt: 'Tarjetas del equipo que revelan el perfil de cada consultor al pasar el cursor' }
      ],
      webLink: 'https://apm-landing.netlify.app'
    },
    {
      id: 'logra', cat: 'web', cliente: 'Logra Consulting', sector: 'Gestión y consultoría en construcción',
      titulo: 'Desarrollo de página web profesional para consultora de construcción',
      resultado: 'De no tener presencia digital a contar con un sitio profesional que refleja la seriedad de la empresa.',
      portada: 'assets/logra-1.mp4',
      alt: 'Portada del sitio web de Logra Consulting',
      logo: '',
      tags: ['Web', 'Diseño'],
      reto: 'Logra Consulting no contaba con una página web. Su presencia digital era inexistente, lo que dificultaba transmitir la profesionalidad y experiencia de la empresa en el sector de la construcción.',
      solucion: 'Diseñé y desarrollé desde cero una página web profesional alineada al branding de la empresa, con formulario de contacto, sección de blog para publicar contenido relevante del sector, y un diseño moderno adaptado a todos los dispositivos.',
      resultados: ['Presencia digital profesional desde cero', 'Diseño alineado al branding corporativo', 'Formulario de contacto integrado', 'Blog para contenido del sector', 'Sitio adaptado a computadoras y móviles'],
      evidencia: [
        { src: 'assets/logra-1.mp4', cap: 'Portada y presentación de la empresa', alt: 'Vista de la portada del sitio web de Logra Consulting', horizontal: true },
        { src: 'assets/logra-2.mp4', cap: 'Servicios y áreas de expertise', alt: 'Sección de servicios de Logra Consulting' },
        { src: 'assets/logra-3.mp4', cap: 'Blog con contenido del sector', alt: 'Sección de blog del sitio web de Logra Consulting' },
        { src: 'assets/logra-4.mp4', cap: 'Formulario de contacto', alt: 'Formulario de contacto integrado en el sitio' },
        { src: 'assets/logra-5.mp4', cap: 'Diseño responsive y navegación', alt: 'Vista de la navegación y diseño adaptativo del sitio' }
      ],
      webLink: 'https://lograconsulting.com/'
    },
    {
      id: 'dream', cat: 'web', cliente: 'DreamExps', sector: 'Agencia de viajes',
      titulo: 'Catálogo de experiencias de viaje con reserva directa',
      resultado: 'Catálogo digital interactivo optimizado para cerrar ventas por WhatsApp.',
      portada: 'assets/dream-1.mp4',
      alt: 'Portada del sitio web de DreamExps',
      logo: '',
      tags: ['Web', 'Turismo'],
      reto: 'La agencia no contaba con página web, por lo que los clientes no tenían un lugar centralizado donde ver los paquetes de experiencias de viaje de forma clara y accesible.',
      solucion: 'Diseñé una página web con secciones de Inicio, Quiénes somos, Blog, Contacto y Servicios. Todo el sitio está estructurado y optimizado con llamadas a la acción (CTAs) para que los usuarios contraten los paquetes directamente vía WhatsApp.',
      resultados: ['Catálogo digital de paquetes de viaje', 'Múltiples CTAs estratégicos hacia WhatsApp', 'Secciones de Blog e información corporativa', 'Diseño atractivo para el sector turismo'],
      evidencia: [
        { src: 'assets/dream-1.mp4', cap: 'Portada y presentación', alt: 'Vista de la portada de DreamExps', horizontal: true },
        { src: 'assets/dream-2.mp4', cap: 'Paquetes y experiencias', alt: 'Sección de paquetes y experiencias de viaje' },
        { src: 'assets/dream-3.mp4', cap: 'Contacto y Blog', alt: 'Sección de contacto y blog' }
      ],
      webLink: 'https://dreamexps.com/'
    },
    {
      id: 'sello-nostra', cat: 'web', cliente: 'Sello Nostra Corp', sector: 'Industria musical y asesoría legal',
      titulo: 'Sitio web y presencia digital para Sello Nostra Corp',
      resultado: 'De depender de redes sociales a tener web, dominio y correo corporativo propios.',
      portada: 'assets/sello-portada.mp4',
      alt: 'Portada de Sello Nostra Corp con el mensaje sobre convertir el arte en negocio',
      logo: '',
      tags: ['Web', 'Diseño', 'Infraestructura'],
      reto: 'La empresa solo tenía presencia en Instagram y TikTok. No contaba con un sitio propio para presentar sus servicios y planes, ni con dominio y correos corporativos.',
      solucion: 'Diseñé y desarrollé el sitio web, preparé sus contenidos para presentar las áreas de negocio musical, asesoría legal y planes de servicio, y configuré el dominio, hosting, cPanel y correos corporativos. El paquete incluye mi soporte durante un año para administrar esa infraestructura.',
      resultados: [
        'Sitio con diseño y contenidos propios para presentar servicios, planes y trayectoria',
        'Dominio, hosting y correos corporativos configurados',
        'Contacto directo desde la web por WhatsApp y correo',
        'Soporte anual para dominio, hosting y cPanel'
      ],
      evidencia: [
        { src: 'assets/sello-portada.mp4', cap: 'Portada y propuesta de valor', alt: 'Inicio de Sello Nostra Corp con el mensaje principal y acceso a sus servicios', horizontal: true },
        { src: 'assets/sello-servicios.mp4', cap: 'Trayectoria y áreas de servicio', alt: 'Indicadores de trayectoria y presentación de las áreas de servicio de Sello Nostra Corp', horizontal: true },
        { src: 'assets/sello-artistas.mp4', cap: 'Artistas y proyectos', alt: 'Carrusel de artistas y proyectos con un testimonio destacado', horizontal: true },
        { src: 'assets/sello-playlist.mp4', cap: 'Playlist de Sello Nostra', alt: 'Sección musical con una playlist integrada de Spotify', horizontal: true },
        { src: 'assets/sello-clientes.mp4', cap: 'Clientes y marcas', alt: 'Sección de clientes y marcas que confían en Sello Nostra Corp', horizontal: true }
      ],
      webLink: 'https://sellonostracorp.com/'
    },
    {
      id: 'crypto-solutions-latam', cat: 'web', cliente: 'Crypto Solutions Latam', sector: 'LegalTech y criptoactivos',
      titulo: 'Web corporativa para Crypto Solutions Latam',
      resultado: 'De no tener web a presentar sus dos áreas con marca propia y contacto directo por WhatsApp.',
      portada: 'assets/crypto-portada.mp4',
      alt: 'Portada de Crypto Solutions Latam con su propuesta de valor y acceso a sus áreas',
      logo: '',
      tags: ['Web', 'Diseño', 'Infraestructura'],
      reto: 'La empresa no tenía página web y necesitaba una presencia profesional para presentar sus áreas de trabajo y facilitar el primer contacto con sus clientes.',
      solucion: 'A partir de los logos entregados por el cliente, definí la paleta de colores y el diseño visual. Organicé la estructura, redacté los contenidos y desarrollé la web desde cero, con llamadas a la acción visibles hacia el WhatsApp de la empresa. También gestioné su dominio, hosting y correos corporativos. El servicio incluye soporte anual para el hosting y el dominio.',
      resultados: [
        'Sitio corporativo con diseño y contenidos propios para presentar ambas áreas',
        'Accesos visibles a WhatsApp a lo largo de la web',
        'Dominio, hosting y correos corporativos configurados',
        'Soporte anual para hosting y dominio'
      ],
      evidencia: [
        { src: 'assets/crypto-portada.mp4', cap: 'Portada y propuesta de valor', alt: 'Inicio de Crypto Solutions Latam con su mensaje principal y acceso a las áreas de trabajo', horizontal: true },
        { src: 'assets/crypto-orientacion.mp4', cap: 'Orientación y contacto directo', alt: 'Sección de orientación con una llamada a conversar sobre el caso por WhatsApp', horizontal: true },
        { src: 'assets/crypto-legaltech.mp4', cap: 'Área LegalTech Protectores', alt: 'Presentación del área LegalTech Protectores y su acceso de contacto', horizontal: true },
        { src: 'assets/crypto-activos.mp4', cap: 'Área de criptoactivos', alt: 'Presentación del área de criptoactivos de Crypto Solutions Latam', horizontal: true }
      ],
      webLink: 'https://cryptosolutionslatam.com/'
    },
    {
      id: 'global-forex', cat: 'web', cliente: 'Global Forex', sector: 'Formación en trading',
      titulo: 'Branding y sitio web para Global Forex',
      resultado: 'De no tener marca ni presencia digital a contar con identidad visual y web propias.',
      portada: 'assets/global-forex-portada.mp4',
      alt: 'Inicio de Global Forex con su logotipo y un observatorio de mercados interactivo',
      logo: '',
      tags: ['Web', 'Branding', 'Identidad visual'],
      reto: 'Global Forex no contaba con una identidad de marca ni con una página web. Necesitaba una presencia propia para presentar la empresa, explicar sus servicios de formación y facilitar el contacto con las personas interesadas.',
      solucion: 'Diseñé su branding, incluyendo el logotipo, la selección tipográfica y el diseño de firma. Después diseñé y desarrollé su sitio web desde cero, aplicando la identidad visual en la navegación, las páginas de contenido y las interfaces interactivas.',
      resultados: [
        'Identidad visual propia con logotipo, tipografía y firma',
        'Web para presentar la empresa y sus servicios de formación',
        'Observatorio de mercados y simulador educativo integrados en el sitio',
        'Recorridos de contacto con acceso directo a WhatsApp'
      ],
      evidencia: [
        { src: 'assets/global-forex-portada.mp4', cap: 'Portada, marca y observatorio interactivo', alt: 'Inicio de Global Forex con el logotipo y cambios de mercado y periodo en el observatorio', horizontal: true },
        { src: 'assets/global-forex-simulador.mp4', cap: 'Ejercicio educativo y simulador de escenarios', alt: 'Página de servicios con anatomía de una orden y simulador educativo de compra y venta', horizontal: true },
        { src: 'assets/global-forex-identidad.mp4', cap: 'Identidad visual aplicada a Quiénes somos', alt: 'Logo, tipografía y páginas de misión y visión de Global Forex', horizontal: true },
        { src: 'assets/global-forex-plataforma.mp4', cap: 'Presentación del acceso a clientes en la web', alt: 'Sección del sitio que presenta el acceso a clientes con el logo y la identidad visual', horizontal: true }
      ],
      webLink: 'https://www.globalforex.lat/'
    },
    {
      id: 'abad-informes', cat: 'software', cliente: 'ABAD CDE', sector: 'Mantenimiento y sistemas de extracción',
      titulo: 'ABAD Informes: automatización de informes técnicos',
      resultado: 'De fotos por WhatsApp y documentos en Word a informes PDF revisados en un solo sistema.',
      portada: 'assets/abad-preparar-informe.mp4',
      alt: 'Panel de ABAD Informes con servicios pendientes de revisión',
      logo: '',
      tags: ['Software a medida', 'PWA', 'Informes PDF'],
      reto: 'Los técnicos enviaban fotografías de cada intervención por WhatsApp. Después, la oficina debía encontrarlas, ordenar las evidencias por equipo y preparar manualmente el informe técnico en Word. Las correcciones y el estado de cada documento también requerían coordinación fuera de ese flujo.',
      solucion: 'Desarrollé ABAD Informes, una aplicación web instalable que conecta la oficina con los técnicos de campo. Administración prepara y asigna el servicio; el técnico registra las fotografías de antes y después para cada equipo; y la oficina revisa, corrige y aprueba el resultado. El sistema genera el informe PDF con el formato corporativo de ABAD.',
      funcionalidades: [
        'Catálogo de clientes y locales, preparación y asignación de servicios',
        'Captura guiada de fotografías antes y después por equipo',
        'Borradores y sincronización al recuperar la conexión',
        'Revisión, devolución y aprobación en el aplicativo',
        'Generación de PDF corporativo para descargar o compartir'
      ],
      resultados: [
        'Datos y evidencias organizados por servicio, local y equipo',
        'Informes técnicos PDF generados desde un flujo común',
        'Seguimiento de la revisión y las correcciones en un solo lugar',
        'Uso adaptado a celulares y computadoras'
      ],
      evidencia: [
        { src: 'assets/abad-preparar-informe.mp4', cap: 'Preparación del informe en oficina · datos de demostración', alt: 'Panel administrativo y preparación de un informe con cliente, local y equipos', horizontal: true },
        { src: 'assets/abad-asignar-tecnico.mp4', cap: 'Asignación del servicio al técnico', alt: 'Formulario de ABAD Informes con la acción para asignar el servicio a un técnico', horizontal: true },
        { src: 'assets/abad-servicio-asignado.mp4', cap: 'Servicio asignado en el celular', alt: 'Vista móvil del técnico con un servicio asignado y acceso al registro de fotos' },
        { src: 'assets/abad-capturar-evidencias.mp4', cap: 'Captura guiada de evidencias', alt: 'Vista móvil con espacios para fotografías de antes y después y progreso del servicio' },
        { src: 'assets/abad-enviar-consultar-pdf.mp4', cap: 'Envío a revisión y consulta de informes', alt: 'Vista móvil con evidencias completas, envío a revisión y consulta del historial de informes' },
        { src: 'assets/abad-revisar-aprobar.mp4', cap: 'Revisión y aprobación en oficina', alt: 'Panel administrativo para abrir, revisar y aprobar un informe técnico', horizontal: true }
      ]
    },
    {
      id: 'software', cat: 'software', cliente: 'Estacionamiento', sector: 'Movilidad urbana',
      titulo: 'Sistema de gestión para estacionamiento',
      resultado: 'El registro en papel pasó a ser digital, con tickets y reportes automáticos.',
      portada: 'assets/estacionamiento-pc.mp4', alt: 'Demo del sistema de estacionamiento', logo: '', tags: ['Software'],
      reto: 'El estacionamiento registraba manualmente el ingreso y salida de vehículos, lo que ocasionaba pérdida de información y dificultaba el control de los ingresos.',
      solucion: 'Desarrollé una aplicación personalizada para digitalizar todo el proceso de atención, desde el registro de vehículos hasta el control de pagos y reportes.',
      resultados: ['Registro digital de vehículos', 'Tickets automáticos', 'Control de ingresos en tiempo real'],
      evidencia: [
        { src: 'assets/estacionamiento-pc.mp4', cap: 'Adaptado para PC y dispositivos móviles', alt: 'Vista del sistema en computadora', horizontal: true },
        { src: 'assets/estacionamiento-1.mp4', cap: 'Registro de ingreso', alt: 'Muestra del proceso de registro de vehículos' },
        { src: 'assets/estacionamiento-2.mp4', cap: 'Gestión de tickets', alt: 'Muestra de la generación y gestión de tickets' },
        { src: 'assets/estacionamiento-3.mp4', cap: 'Reportes y control', alt: 'Visualización de reportes de ingresos' }
      ]
    },
    {
      id: 'lavanderia', cat: 'software', cliente: 'Lavandería', sector: 'Servicios de lavado',
      titulo: 'Sistema de gestión para lavandería',
      resultado: 'El cuaderno y los papeles fueron reemplazados por un sistema digital que agilizó toda la operación.',
      portada: 'assets/lavanderia.mp4', alt: 'Vista general del sistema de gestión para lavandería', logo: '', tags: ['Software'],
      reto: 'La lavandería registraba todo a mano en un cuaderno: clientes, horarios, peso de la ropa, pagos. Esto consumía demasiado tiempo y generaba acumulación de papeles todos los días, con riesgo constante de perder información.',
      solucion: 'Analicé el flujo de trabajo completo y desarrollé un software accesible desde PC y celular que permite registrar clientes, controlar ventas, dar seguimiento a pedidos en proceso y completados, generar tickets digitales (boletas de venta) y llevar un control detallado de los ingresos.',
      resultados: ['Registro digital de clientes y pedidos', 'Control de ventas e ingresos en tiempo real', 'Tickets digitales (boleta de venta)', 'Seguimiento de pedidos en proceso y realizados', 'Ahorro significativo de tiempo operativo'],
      evidencia: [
        { src: 'assets/lavanderia.mp4', cap: 'Vista general del sistema', alt: 'Demostración del sistema de lavandería', horizontal: true },
        { src: 'assets/lavanderia-1.mp4', cap: 'Registro y seguimiento de pedidos', alt: 'Muestra del registro y seguimiento de pedidos' },
        { src: 'assets/lavanderia-2.mp4', cap: 'Control de ventas y tickets digitales', alt: 'Muestra del control de ventas y generación de tickets' }
      ]
    },
    {
      id: 'platforms', cat: 'platforms', cliente: 'Consultora', sector: 'Servicios profesionales',
      titulo: 'Plataforma de gestión para consultoras',
      resultado: 'Clientes, proyectos y consultores centralizados en un solo lugar.',
      portada: 'assets/plataforma.mp4', alt: 'Vista general de la plataforma de gestión para consultoras', logo: '', tags: ['Plataforma', 'Gestión'],
      reto: 'La empresa gestionaba múltiples proyectos y consultores desde diferentes ubicaciones, lo que dificultaba conocer el avance real de cada servicio y centralizar toda la información.',
      solucion: 'Desarrollé una plataforma web totalmente personalizada para gestionar clientes, proyectos, consultores y el seguimiento de cada servicio desde un solo lugar y accesible desde cualquier dispositivo.',
      resultados: ['Control centralizado de todos los proyectos', 'Seguimiento en tiempo real'],
      evidencia: [
        { src: 'assets/plataforma.mp4', cap: 'Vista general de la plataforma', alt: 'Demostración general de la plataforma de gestión para consultoras', horizontal: true },
        { src: 'assets/plataforma-1.mp4', cap: 'Gestión de clientes y proyectos', alt: 'Demostración de la gestión de clientes y proyectos en la plataforma' },
        { src: 'assets/plataforma-2.mp4', cap: 'Seguimiento de servicios', alt: 'Demostración del seguimiento de servicios en la plataforma' },
        { src: 'assets/plataforma-3.mp4', cap: 'Control y reportes', alt: 'Demostración del control y reportes en la plataforma' }
      ]
    },
    {
      id: 'procurement-hotelero', cat: 'platforms', cliente: 'HPG International', sector: 'Compras y logística hotelera',
      titulo: 'VAAK: plataforma de gestión para Procurement Hotelero',
      resultado: 'Proyectos, proveedores, compras, facturación y logística centralizados en una única plataforma.',
      portada: 'assets/vaak-proyectos.mp4',
      alt: 'Panel de VAAK con el portafolio de proyectos hoteleros',
      logo: '',
      tags: ['Plataforma', 'Procurement', 'Hotelería'],
      reto: 'Centralizar procesos que involucraban proyectos hoteleros, proveedores, trabajadores, documentos y órdenes de compra.',
      solucion: 'Desarrollé una plataforma empresarial personalizada que reúne toda la operación en un único sistema y permite seguir ampliándola conforme aparecen nuevas necesidades.',
      funcionalidades: [
        'Gestión centralizada de proyectos hoteleros y SPECs',
        'Administración de proveedores y órdenes de compra',
        'Control de facturación y seguimiento logístico',
        'Gestión de usuarios, trabajadores y permisos',
        'Acceso dedicado para clientes'
      ],
      resultados: [
        'Toda la operación reunida en un único sistema',
        'Información y documentos accesibles desde un solo lugar',
        'Base flexible para incorporar nuevas funciones según evoluciona el negocio'
      ],
      evidencia: [
        { src: 'assets/vaak-proyectos.mp4', cap: 'Panel y portafolio de proyectos', alt: 'Panel de VAAK con proyectos hoteleros y acceso a la creación de proyectos', horizontal: true },
        { src: 'assets/vaak-detalle-proyecto.mp4', cap: 'Detalle de un proyecto hotelero', alt: 'Ficha de proyecto de VAAK con datos generales, áreas y equipo del cliente', horizontal: true },
        { src: 'assets/vaak-usuarios.mp4', cap: 'Gestión de usuarios', alt: 'Listado de usuarios de VAAK con roles, equipos y estados', horizontal: true },
        { src: 'assets/vaak-permisos.mp4', cap: 'Roles y permisos de acceso', alt: 'Formulario de edición de usuario con selección de rol y permisos', horizontal: true },
        { src: 'assets/vaak-objetivos.mp4', cap: 'Objetivos del equipo', alt: 'Panel de objetivos de VAAK con formulario para asignar un objetivo al equipo', horizontal: true }
      ]
    }
  ];

  var ORDEN_CASOS = [
    'sello-nostra', 'procurement-hotelero', 'abad-informes',
    'crypto-solutions-latam', 'platforms', 'lavanderia', 'software',
    'dream', 'web', 'logra', 'global-forex'
  ];
  function posicionCaso(proyecto) {
    var posicion = ORDEN_CASOS.indexOf(proyecto.id);
    return posicion < 0 ? ORDEN_CASOS.length : posicion;
  }

  var esc = function (t) { var d = document.createElement('div'); d.textContent = t == null ? '' : t; return d.innerHTML; };
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var activo = 'web', filtro = 'todos';

  /* Los videos solicitan su archivo solo cuando se acercan a la pantalla. */
  function startVideo(video) {
    if (!video.getAttribute('src')) video.src = video.dataset.src;
    if (!video.paused) return;
    var playing = video.play();
    if (playing && playing.catch) playing.catch(function () {});
  }

  function updateVisibleVideos(entries) {
    entries.forEach(function (entry) {
      var video = entry.target;
      if (entry.isIntersecting) startVideo(video);
      else video.pause();
    });
  }
  var mediaObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver(updateVisibleVideos, { rootMargin: '160px 0px', threshold: 0.01 }) : null;

  function updateCaseVideos() {
    var modal = $('#casoModal'), scrollArea = $('#casoModal .modal-content');
    if (!modal || !scrollArea) return;
    var root = scrollArea.getBoundingClientRect();
    scrollArea.querySelectorAll('video[data-src]').forEach(function (video) {
      var box = video.getBoundingClientRect();
      if (modal.classList.contains('open') && box.top < root.bottom + 80 && box.bottom > root.top - 80) {
        startVideo(video);
      } else video.pause();
    });
  }

  function watchVideos(container) {
    if (!container) return;
    if (container.id === 'casoCuerpo') { updateCaseVideos(); return; }
    container.querySelectorAll('video[data-src]').forEach(function (video) {
      if (mediaObserver) mediaObserver.observe(video);
      else startVideo(video);
    });
  }

  function unwatchVideos(container) {
    if (!container) return;
    container.querySelectorAll('video[data-src]').forEach(function (video) {
      if (container.id !== 'casoCuerpo' && mediaObserver) mediaObserver.unobserve(video);
      video.pause();
    });
  }

  var caseScrollArea = $('#casoModal .modal-content');
  if (caseScrollArea) caseScrollArea.addEventListener('scroll', updateCaseVideos, { passive: true });

  function videoMarkup(src, alt, className, style) {
    var vertical = /(?:estacionamiento-[1-3]|abad-servicio-asignado|abad-capturar-evidencias|abad-enviar-consultar-pdf)\.mp4$/.test(src);
    return '<video' + (className ? ' class="' + className + '"' : '') +
      ' data-src="' + src + '" poster="' + src.replace(/\.mp4$/, '.webp') +
      '" width="' + (vertical ? 720 : 1280) + '" height="' + (vertical ? 1280 : 720) +
      '" muted loop playsinline preload="none" loading="lazy" aria-label="' + esc(alt) + '"' +
      (style || '') + '></video>';
  }

  /* ---------- rejilla ---------- */
  function pintaRejilla() {
    var g = $('#rejilla'); if (!g) return;
    unwatchVideos(g);
    g.innerHTML = PROYECTOS
      .filter(function (p) { return filtro === 'todos' || p.cat === filtro; })
      .sort(function (a, b) { return posicionCaso(a) - posicionCaso(b); })
      .map(function (p) {
        var portada = '';
        if (p.portada) {
          if (p.portada.endsWith('.mp4')) {
            portada = videoMarkup(p.portada, p.alt, '', '');
          } else {
            portada = '<img src="' + p.portada + '" loading="lazy" alt="' + esc(p.alt) + '" />';
          }
        } else {
          portada = '<div class="ph"><span>captura pendiente</span></div>';
        }
        return '<a class="card' + (p.id === activo ? ' on' : '') + '" href="#caso" data-id="' + p.id + '">' +
          '<div class="card-cover">' + portada + '</div>' +
          '<p class="card-meta">' + esc(p.cliente) + ' · ' + esc(p.sector) + '</p>' +
          '<h3 class="card-title">' + esc(p.titulo) + '</h3>' +
          '<p class="card-res">' + esc(p.resultado) + '</p>' +
          '<div class="tags">' + p.tags.map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('') + '</div>' +
          '<p class="card-abrir">' + (p.id === activo ? '✓ Caso abierto abajo' : 'Ver el caso →') + '</p>' +
          '</a>';
      }).join('');
    watchVideos(g);
    revisaRail();
    reveal();
  }

  /* ---------- caso modal ---------- */
  function pintaCaso() {
    var c = PROYECTOS.filter(function (p) { return p.id === activo; })[0] || PROYECTOS[0];
    unwatchVideos($('#casoCuerpo'));
    var ev = c.evidencia.length
      ? '<div class="ev" style="grid-template-columns: 1fr; margin-top:0;">' + c.evidencia.map(function (e) {
          var isHoriz = e.horizontal;
          var style = isHoriz ? ' style="aspect-ratio:16/9;object-fit:cover;max-height:none;height:auto;"' : '';
          var media = e.src.endsWith('.mp4') 
            ? videoMarkup(e.src, e.alt, 'media-zoom', style)
            : '<img class="media-zoom" src="' + e.src + '" loading="lazy" alt="' + esc(e.alt) + '"' + style + ' />';
          return '<figure>' + media + '<figcaption>' + esc(e.cap) + '</figcaption></figure>';
        }).join('') + '</div>'
      : '<div class="ev-none" style="margin-top:0;"><span>capturas de este proyecto · pendientes</span></div>';
    $('#casoCuerpo').innerHTML =
      '<div class="case-layout">' +
        '<div class="case-left">' +
          '<div class="case-top">' + (c.logo ? '<img src="' + c.logo + '" alt="' + esc(c.cliente) + '" />' : '') +
            '<p class="eyebrow">' + esc(c.cliente) + ' · ' + esc(c.sector) + '</p></div>' +
          '<h3 class="case-h" style="max-width:none;">' + esc(c.titulo) + '</h3>' +
          '<div class="box"><h4>El reto</h4><p>' + esc(c.reto) + '</p></div>' +
          '<div class="box"><h4>La solución</h4><p>' + esc(c.solucion) + '</p></div>' +
          (c.funcionalidades && c.funcionalidades.length
            ? '<div class="res case-features" style="margin-top:0;"><h4 class="eyebrow">Funcionalidades</h4><div class="res-list">' +
                c.funcionalidades.map(function (t) { return '<p class="res-item"><i>→</i>' + esc(t) + '</p>'; }).join('') +
              '</div></div>'
            : '') +
          '<div class="res" style="margin-top:0;"><h4 class="eyebrow">El resultado</h4><div class="res-list">' +
            c.resultados.map(function (t) { return '<p class="res-item"><i>→</i>' + esc(t) + '</p>'; }).join('') +
          '</div></div>' +
          (c.webLink ? '<a href="' + c.webLink + '" target="_blank" rel="noopener noreferrer" class="btn-demo" style="background:var(--delta);color:#fff;margin-top:1rem">Ver página web →</a>' : '') +
        '</div>' +
        '<div class="case-right">' + ev + '</div>' +
      '</div>';
    
    var modal = $('#casoModal');
    if (modal) {
      modal.classList.add('open');
      var scrollArea = modal.querySelector('.modal-content');
      if (scrollArea) scrollArea.scrollTop = 0;
      document.body.style.overflow = 'hidden';
      watchVideos($('#casoCuerpo'));
    }
  }

  function cerrarCaso() {
    var modal = $('#casoModal');
    if (modal) {
      modal.classList.remove('open');
      document.body.style.overflow = '';
      unwatchVideos($('#casoCuerpo'));
    }
  }


  /* ---------- servicios ----------
     El copy va en clave de problema, no de característica: quien contrata
     reconoce primero su dolor y después el nombre del servicio. */
  var SERVICIOS = [
    {
      id: 'web', pill: 'Páginas web', eyebrow: 'Páginas web',
      titulo: 'Presencia digital desde cero',
      desc: 'Crypto Solutions Latam no tenía sitio web. Diseñé su identidad digital a partir de los logos del cliente, organicé los contenidos y desarrollé una web con acceso directo a WhatsApp.',
      media: 'assets/crypto-portada.mp4',
      tag: 'Crypto Solutions Latam',
      incluye: [
        ['Diseño y contenidos', 'alineados con la marca'],
        ['Contacto directo', 'accesos visibles a WhatsApp'],
        ['Infraestructura', 'dominio, hosting y correos corporativos']
      ],
      caso: 'crypto-solutions-latam', casoLabel: 'Ver el caso de Crypto Solutions Latam'
    },
    {
      id: 'software', pill: 'Software adaptado', eyebrow: 'Software adaptado',
      titulo: 'Del campo al informe, en un solo flujo',
      desc: 'Para ABAD desarrollé una aplicación web instalable que conecta a los técnicos con la oficina: asignación de servicios, registro de evidencias, revisión y generación de informes PDF.',
      media: 'assets/abad-preparar-informe.mp4', tag: 'ABAD Informes',
      incluye: [
        ['Servicios asignados', 'oficina y técnicos conectados'],
        ['Evidencias ordenadas', 'fotografías antes y después'],
        ['Informes PDF', 'revisados en el mismo sistema']
      ],
      caso: 'abad-informes', casoLabel: 'Ver el caso de ABAD Informes'
    },
    {
      id: 'platforms', pill: 'Plataformas', eyebrow: 'Plataformas digitales',
      titulo: 'La operación hotelera, en un solo lugar',
      desc: 'Para HPG International desarrollé VAAK, una plataforma a medida que reúne proyectos hoteleros, proveedores, compras, facturación y seguimiento logístico en un único sistema.',
      media: 'assets/vaak-proyectos.mp4', tag: 'VAAK · HPG International',
      incluye: [
        ['Proyectos y SPECs', 'información centralizada'],
        ['Compras y proveedores', 'órdenes y facturación'],
        ['Equipos y clientes', 'accesos según cada rol']
      ],
      caso: 'procurement-hotelero', casoLabel: 'Ver el caso de VAAK'
    }
  ];

  var svcActivo = 'web';

  function pintaServicio() {
    var v = SERVICIOS.filter(function (x) { return x.id === svcActivo; })[0];
    var media = $('#svcMedia'), cuerpo = $('#svcBody'), tag = $('#svcTag'), sw = $('#svcSwitch');
    if (!media || !cuerpo) return;
    unwatchVideos(media);

    media.className = 'svc-media ' + (v.media ? 'con-video' : 'sin-video');
    media.innerHTML = v.media
      ? (v.media.endsWith('.mp4') 
          ? videoMarkup(v.media, v.titulo, 'media-zoom', '')
          : '<img class="media-zoom" src="' + v.media + '" loading="lazy" aria-hidden="true" />')
      : '<p class="svc-word">' + esc(v.titulo) + '</p>';
    watchVideos(media);
    tag.textContent = v.tag;

    cuerpo.innerHTML =
      '<p class="eyebrow">' + esc(v.eyebrow) + '</p>' +
      '<h3>' + esc(v.titulo) + '</h3>' +
      '<p class="svc-desc">' + esc(v.desc) + '</p>' +
      '<ul class="svc-list">' + v.incluye.map(function (i) {
        return '<li><b>' + esc(i[0]) + '</b><em>' + esc(i[1]) + '</em></li>';
      }).join('') + '</ul>' +
      '<div style="display:flex;flex-wrap:wrap;gap:1rem;align-items:center;margin-top:2rem">' +
        '<a class="svc-prueba" style="margin-top:0" href="#caso" data-caso="' + v.caso + '">' + esc(v.casoLabel) + ' →</a>' +
      '</div>';

    sw.innerHTML = SERVICIOS.map(function (x) {
      return '<button type="button" role="tab" class="svc-pill' + (x.id === svcActivo ? ' on' : '') +
             '" data-svc="' + x.id + '" aria-selected="' + (x.id === svcActivo) + '">' + esc(x.pill) + '</button>';
    }).join('');

    /* reinicia la entrada para que el cambio se note */
    cuerpo.style.opacity = '0'; cuerpo.style.transform = 'translateY(12px)';
    void cuerpo.offsetWidth;
    cuerpo.style.transition = 'opacity .45s ease, transform .45s ease';
    cuerpo.style.opacity = '1'; cuerpo.style.transform = 'none';
    setTimeout(function(){ cuerpo.style.transition = ''; }, 500);
    
  }


  /* ---------- nav plegable ----------
     Se pliega al bajar y se despliega al subir o al pulsarlo. La anchura
     desplegada se mide, porque width:auto no es animable. */
  var navEl = $('#nav'), plegado = false, yPrevio = 0, yAlPlegar = 0, anchoAbierto = 0;
  var BAJAR_PARA_PLEGAR = 150, SUBIR_PARA_ABRIR = 80;

  function mideNav() {
    if (!navEl) return;
    var era = navEl.classList.contains('mini');
    navEl.classList.remove('mini');
    navEl.style.width = 'auto';
    anchoAbierto = Math.ceil(navEl.getBoundingClientRect().width);
    navEl.style.width = anchoAbierto + 'px';
    if (era) navEl.classList.add('mini');
  }

  function pliega(v) {
    if (!navEl || v === plegado) return;
    plegado = v;
    navEl.classList.toggle('mini', v);
    var b = navEl.querySelector('.nav-mini');
    if (b) b.setAttribute('aria-expanded', String(!v));
  }

  function revisaNav() {
    if (!navEl) return;
    var y = window.pageYOffset;
    if (!plegado && y > yPrevio && y > BAJAR_PARA_PLEGAR) { pliega(true); yAlPlegar = y; }
    else if (plegado) {
      /* Se sigue el punto MÁS profundo alcanzado; si no, tras bajar mucho habría
         que volver casi al punto de plegado para recuperar el nav. */
      if (y > yAlPlegar) yAlPlegar = y;
      else if (yAlPlegar - y > SUBIR_PARA_ABRIR) pliega(false);
    }
    if (y <= BAJAR_PARA_PLEGAR) pliega(false);
    yPrevio = y;
  }

  /* ---------- carril ---------- */
  function revisaRail() {
    var g = $('#rejilla'), r = $('.rail'); if (!g || !r) return;
    var hay = g.scrollWidth > g.clientWidth + 4;
    r.style.display = hay ? 'flex' : 'none';
    var b = r.querySelectorAll('.rail-btn');
    if (b[0]) b[0].disabled = g.scrollLeft <= 2;
    if (b[1]) b[1].disabled = g.scrollLeft >= g.scrollWidth - g.clientWidth - 2;
    var hint = r.querySelector('.rail-hint');
    if (hint && b[1]) hint.hidden = b[1].disabled;
  }

  /* ---------- aparición al hacer scroll ---------- */
  var io = null;
  function reveal() {
    if (reduce) return;
    if (!io) {
      io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); } });
      }, { threshold: 0.08, rootMargin: '0px 0px -5% 0px' });
    }
    $$('.svc-body,.card,.stats-grid>div,.ct-card,.head,.fbox,.box,.res,.ev figure,.met-grid,.demo-layout,.met-card,.test-container,.test-card').forEach(function (el) {
      if (!el.classList.contains('rv')) { el.classList.add('rv'); io.observe(el); }
    });
  }

  /* ---------- nav: seguimiento ---------- */
  function marcaNav() {
    var enlaces = $$('.nav-links a[href^="#"]');
    if (!enlaces.length) return;
    var y = window.pageYOffset + 140, act = 0;
    enlaces.forEach(function (a, i) {
      var d = document.getElementById(a.getAttribute('href').slice(1));
      if (d && d.getBoundingClientRect().top + window.pageYOffset <= y) act = i;
    });
    if (window.innerHeight + window.pageYOffset >= document.body.scrollHeight - 4) act = enlaces.length - 1;
    enlaces.forEach(function (a, i) { a.classList.toggle('on', i === act); });
  }

  /* ---------- eventos ---------- */
  document.addEventListener('click', function (e) {
    var t;
    if (plegado && e.target.closest('#nav')) { e.preventDefault(); pliega(false); yAlPlegar = 0; return; }
    if ((t = e.target.closest('.card'))) {
      e.preventDefault(); activo = t.dataset.id; pintaRejilla(); pintaCaso();
      return;
    }
    if ((t = e.target.closest('.filter'))) {
      filtro = t.dataset.f;
      $$('.filter').forEach(function (b) { b.classList.toggle('on', b === t); });
      var rejilla = $('#rejilla');
      if (rejilla) rejilla.scrollLeft = 0;
      pintaRejilla(); return;
    }
    if ((t = e.target.closest('.filtog'))) {
      var mas = $('.filmore'), ab = mas.style.display === 'inline-flex';
      mas.style.display = ab ? 'none' : 'inline-flex';
      t.textContent = ab ? '+' : '–';
      t.setAttribute('aria-expanded', ab ? 'false' : 'true'); return;
    }
    if ((t = e.target.closest('.svc-pill'))) {
      svcActivo = t.dataset.svc; pintaServicio(); return;
    }
    if ((t = e.target.closest('.svc-prueba'))) {
      e.preventDefault();
      activo = t.dataset.caso; filtro = 'todos';
      $$('.filter').forEach(function (b) { b.classList.toggle('on', b.dataset.f === 'todos'); });
      pintaRejilla(); pintaCaso();
      return;
    }
    if ((t = e.target.closest('.rail-btn'))) {
      var g = $('#rejilla'), c = g.querySelector('.card');
      var gap = parseFloat(getComputedStyle(g).gap) || 0;
      var paso = (c ? c.getBoundingClientRect().width : 300) + gap;
      g.scrollBy({ left: paso * (+t.dataset.dir), behavior: reduce ? 'auto' : 'smooth' });
      setTimeout(revisaRail, 420); return;
    }
    
    /* Enviar formulario de contacto */
    if ((t = e.target.closest('.btn2.send'))) {
      e.preventDefault();
      var btnSend = t;
      var nombre = $('#n').value.trim();
      var telefono = $('#t') ? $('#t').value.trim() : '';
      var correo = $('#e').value.trim();
      var servicio = $('#sv') ? $('#sv').value : '';
      var comentarios = $('#c') ? $('#c').value.trim() : '';

      if (!nombre || !correo) {
        alert("Por favor, ingresa tu nombre y correo para poder contactarte.");
        return;
      }

      var originalText = btnSend.textContent;
      btnSend.textContent = "Enviando...";
      btnSend.disabled = true;
      btnSend.style.opacity = '0.7';

      fetch("https://formsubmit.co/ajax/datnyamonzon1@gmail.com", {
        method: "POST",
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          Nombre: nombre,
          Telefono: telefono,
          Correo: correo,
          Servicio: servicio,
          Comentarios: comentarios,
          _subject: "Nuevo contacto desde el portafolio",
          _template: "table"
        })
      })
      .then(function(response) { return response.json(); })
      .then(function(data) {
        if(data.success === "true" || data.success === true) {
          var fbody = $('.fbody');
          if (fbody) {
            fbody.innerHTML = '<div class="success-msg rv">' +
                              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="success-icon"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>' +
                              '<h3>¡Formulario enviado!</h3>' +
                              '<p>Gracias por escribirme, en breve te estaré enviando una propuesta a tu medida.</p>' +
                              '</div>';
            setTimeout(function() { 
              var sm = $('.success-msg');
              if (sm) sm.classList.add('vis');
            }, 50);
          }
        } else {
          throw new Error("FormSubmit devolvió falso");
        }
      })
      .catch(function(error) {
        alert("Hubo un error al enviar el formulario. ¿Confirmaste tu correo electrónico de FormSubmit? Intenta nuevamente.");
        btnSend.textContent = originalText;
        btnSend.disabled = false;
        btnSend.style.opacity = '1';
      });
      return;
    }
    
    /* Cerrar modal de caso */
    if (e.target.closest('#casoClose') || e.target === $('#casoModal')) {
      cerrarCaso();
      return;
    }

    /* Abrir Lightbox */
    var imgZoom = e.target.closest('.media-zoom') || (e.target.tagName === 'IMG' && e.target.closest('.card-cover, .hero-photo')) || (e.target.tagName === 'VIDEO' && e.target.closest('.card-cover, .hero-photo'));
    if (imgZoom) {
      e.preventDefault();
      var lb = $('#lightbox');
      var lbC = $('#lightboxContent');
      if (lb && lbC) {
        if (imgZoom.tagName === 'VIDEO') {
          lbC.innerHTML = '<video src="' + (imgZoom.getAttribute('src') || imgZoom.dataset.src) + '" autoplay muted loop playsinline></video>';
        } else {
          lbC.innerHTML = '<img src="' + imgZoom.getAttribute('src') + '" />';
        }
        lb.classList.add('open');
      }
      return;
    }

    /* Cerrar Lightbox */
    var lb = $('#lightbox');
    if (lb && lb.classList.contains('open')) {
      if (e.target.closest('.lightbox-close') || e.target === lb) {
        lb.classList.remove('open');
        $('#lightboxContent').innerHTML = '';
      }
      return;
    }
  });

  var ult = 0;
  function alScroll() { var n = performance.now(); if (n - ult < 50) return; ult = n; marcaNav(); revisaNav(); }
  window.addEventListener('scroll', alScroll, { passive: true });
  window.addEventListener('resize', function () { mideNav(); marcaNav(); revisaRail(); }, { passive: true });
  var yTic = -1;
  setInterval(function () { if (window.pageYOffset !== yTic) { yTic = window.pageYOffset; marcaNav(); revisaNav(); } }, 140);
  var rj = $('#rejilla'); if (rj) rj.addEventListener('scroll', revisaRail, { passive: true });

  /* ---------- Supabase Reseñas ---------- */
  const SUPABASE_URL = 'https://ovflbrrnqgmooutlukyf.supabase.co';
  const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im92ZmxicnJucWdtb291dGx1a3lmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjgxMzk1NzUsImV4cCI6MjA4MzcxNTU3NX0.8Rd22mCnCigBpFCaKZmj2F2q2bwHdM9nutb1hUMqUKM';
  var sb = null;
  
  let currentReviewPage = 0;
  const REVIEWS_PER_PAGE = 3;

  function timeAgo(dateString) {
    const d = new Date(dateString);
    const diff = (new Date() - d) / 1000;
    if (diff < 60) return "hace unos segundos";
    if (diff < 3600) return `hace ${Math.floor(diff/60)} minutos`;
    if (diff < 86400) return `hace ${Math.floor(diff/3600)} horas`;
    if (diff < 2592000) {
      const days = Math.floor(diff/86400);
      return days === 1 ? "hace 1 día" : `hace ${days} días`;
    }
    if (diff < 31536000) {
      const months = Math.floor(diff/2592000);
      return months === 1 ? "hace 1 mes" : `hace ${months} meses`;
    }
    const years = Math.floor(diff/31536000);
    return years === 1 ? "hace 1 año" : `hace ${years} años`;
  }

  async function loadReviews() {
    if (!sb) return;
    var grid = $('#reviewsGrid');
    if (!grid) return;
    
    // Obtener hasta 4 reseñas para saber si hay más de 3
    var { data, error } = await sb
      .from('reviews')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(4);
      
    if (error || !data) return;
    
    var reviewsToRender = data.slice(0, 3);
    
    reviewsToRender.forEach(function(r) {
      var card = document.createElement('div');
      card.className = 'test-card';
      var starsStr = '★'.repeat(r.stars) + '☆'.repeat(5 - r.stars);
      card.innerHTML = 
        '<div class="test-stars">' + starsStr + '</div>' +
        '<p class="test-text">"' + r.text + '"</p>' +
        '<div class="test-author">' +
          '<span class="test-name">' + r.name + '</span>' +
          '<span class="test-date">' + timeAgo(r.created_at) + '</span>' +
        '</div>';
      grid.appendChild(card);
      // Forzar animación
      if (typeof io !== 'undefined') io.observe(card);
      else card.classList.add('vis');
    });
    
    var btnLoadMore = $('#btnLoadMoreReviews');
    if (btnLoadMore) {
      if (data.length <= 3) {
        btnLoadMore.style.display = 'none';
      } else {
        btnLoadMore.style.display = 'inline-block';
      }
    }
    
    reveal();
  }

  /* ---------- arranque ---------- */
  pintaRejilla(); pintaServicio(); mideNav(); marcaNav();
  document.documentElement.classList.add('anim');
  reveal();
  [200, 800].forEach(function (d) { setTimeout(function () { reveal(); revisaRail(); marcaNav(); }, d); });
  
  // Las reseñas se solicitan cuando el visitante se acerca a esta sección.
  function startReviews() {
    var script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
    script.async = true;
    script.onload = function () {
      if (!window.supabase) return;
      sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
      loadReviews();
    };
    document.head.appendChild(script);
  }

  var reviewsGrid = $('#reviewsGrid');
  if (reviewsGrid && 'IntersectionObserver' in window) {
    var reviewsObserver = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      reviewsObserver.disconnect();
      startReviews();
    }, { rootMargin: '700px 0px' });
    reviewsObserver.observe(reviewsGrid);
  } else if (reviewsGrid) {
    startReviews();
  }
})();
