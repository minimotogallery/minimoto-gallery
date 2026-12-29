(() => {
  const lang = document.documentElement.lang === "zh-CN"
    ? "zh"
    : document.documentElement.lang.startsWith("en") ? "en" : "es";

  const copy = {
    es: {
      circulationTitle: "Información y documentación",
      documentation: "Documentación",
      dossier: "Solicitar dossier ↗",
      pressDossier: "Dosier de prensa ↗",
      availability: "Consultar obra y disponibilidad ↗",
      artistInfo: "Solicitar información ↗",
      participantsIntro: "Este archivo reúne a quienes han participado en exposiciones, residencias y acciones de MiniMoto. Cada perfil recoge una colaboración concreta y no implica representación exclusiva.",
      projectPrefix: "Proyecto"
    },
    en: {
      circulationTitle: "Information and documentation",
      documentation: "Documentation",
      dossier: "Request dossier ↗",
      pressDossier: "Press dossier ↗",
      availability: "Ask about works and availability ↗",
      artistInfo: "Request information ↗",
      participantsIntro: "This archive brings together people who have taken part in MiniMoto exhibitions, residencies and events. Each profile documents a specific collaboration and does not imply exclusive representation.",
      projectPrefix: "Project"
    },
    zh: {
      circulationTitle: "信息与文献",
      documentation: "文献",
      dossier: "索取项目资料 ↗",
      pressDossier: "媒体资料 ↗",
      availability: "咨询作品与可获得性 ↗",
      artistInfo: "索取相关信息 ↗",
      participantsIntro: "这里记录了参与 MiniMoto 展览、驻留和现场活动的人员。每份简介对应具体的合作项目，并不意味着独家代理关系。",
      projectPrefix: "项目"
    }
  }[lang];

  const categories = {
    "MM-001": "exhibitions",
    "MM-001/A": "artists",
    "MM-001/B": "artists",
    "MM-002": "exhibitions",
    "MM-005": "exhibitions"
  };

  const information = {
    es: {
      "MM-001": {
        circulation: [
          "Residencia · Centro Negra, Blanca",
          "Exposición · Centro Párraga",
          "Organización y acompañamiento · MiniMoto Gallery"
        ],
        documentation: "Dossier, imágenes de instalación y documentación del proceso disponibles bajo consulta."
      },
      "MM-001/A": {
        circulation: [
          "Residencia · Centro Negra, Blanca",
          "Exposición · Centro Párraga",
          "Constelación de proyecto · MM-001"
        ],
        documentation: "Documentación de proceso e información de obra disponibles bajo consulta."
      },
      "MM-001/B": {
        circulation: [
          "Residencia · Centro Negra, Blanca",
          "Exposición · Centro Párraga",
          "Constelación de proyecto · MM-001"
        ],
        documentation: "Documentación de proceso e información de obra disponibles bajo consulta."
      },
      "MM-002": {
        circulation: [
          "Activación · La Justa / La Central Baja",
          "Exposición · MiniMoto Gallery",
          "Próxima exposición individual · Centro Párraga"
        ],
        documentation: "Proyecto en producción. Dossier de trabajo y condiciones de colaboración disponibles bajo consulta."
      },
      "MM-005": {
        circulation: [
          "Exposición · MiniMoto Gallery / La Central Baja",
          "Inauguración · 30.10.2026 · 20:00",
          "Comisariado · Cristina Luna Rodríguez"
        ],
        documentation: "Dossier, documentación del proceso e información de obra disponibles bajo consulta."
      }
    },
    en: {
      "MM-001": {
        circulation: [
          "Residency · Centro Negra, Blanca",
          "Exhibition · Centro Párraga",
          "Organisation and accompaniment · MiniMoto Gallery"
        ],
        documentation: "Dossier, installation images and process documentation are available upon request."
      },
      "MM-001/A": {
        circulation: [
          "Residency · Centro Negra, Blanca",
          "Exhibition · Centro Párraga",
          "Project constellation · MM-001"
        ],
        documentation: "Process documentation and information on works are available upon request."
      },
      "MM-001/B": {
        circulation: [
          "Residency · Centro Negra, Blanca",
          "Exhibition · Centro Párraga",
          "Project constellation · MM-001"
        ],
        documentation: "Process documentation and information on works are available upon request."
      },
      "MM-002": {
        circulation: [
          "Activation · La Justa / La Central Baja",
          "Exhibition · MiniMoto Gallery",
          "Upcoming solo exhibition · Centro Párraga"
        ],
        documentation: "Project in production. Working dossier and collaboration conditions are available upon request."
      },
      "MM-005": {
        circulation: [
          "Exhibition · MiniMoto Gallery / La Central Baja",
          "Opening · 30.10.2026 · 20:00",
          "Curated by · Cristina Luna Rodríguez"
        ],
        documentation: "Dossier, process documentation and information on works are available upon request."
      }
    },
    zh: {
      "MM-001": {
        circulation: [
          "驻留 · Centro Negra，布兰卡",
          "展览 · Centro Párraga",
          "组织与陪伴 · MiniMoto Gallery"
        ],
        documentation: "项目资料、布展图像与过程文献可通过邮件索取。"
      },
      "MM-001/A": {
        circulation: [
          "驻留 · Centro Negra，布兰卡",
          "展览 · Centro Párraga",
          "项目星座 · MM-001"
        ],
        documentation: "过程文献与作品信息可通过邮件索取。"
      },
      "MM-001/B": {
        circulation: [
          "驻留 · Centro Negra，布兰卡",
          "展览 · Centro Párraga",
          "项目星座 · MM-001"
        ],
        documentation: "过程文献与作品信息可通过邮件索取。"
      },
      "MM-002": {
        circulation: [
          "激活行动 · La Justa / La Central Baja",
          "展览 · MiniMoto Gallery",
          "即将举行的个展 · Centro Párraga"
        ],
        documentation: "项目正在制作中。工作资料与合作条件可通过邮件索取。"
      },
      "MM-005": {
        circulation: [
          "展览 · MiniMoto Gallery / La Central Baja",
          "开幕 · 30.10.2026 · 20:00",
          "策展 · Cristina Luna Rodríguez"
        ],
        documentation: "项目资料、过程文献与作品信息可通过邮件索取。"
      }
    }
  }[lang];

  // MiniEXPANDEDMind — Pabellón 1, Murcia
  const [artist,type,opening,context,ending,curated,production,biennale,documentation,views] = {
  "es": [
    "Exposición colectiva",
    "Arte digital",
    "¿Dónde termina el cuerpo cuando entra en una pantalla? En el Pabellón 1, dos monitores suspendidos a distinta altura obligaban a levantar y bajar la mirada. Al fondo, otra imagen se extendía por el suelo en forma de reflejo. Para pasar de una a otra había que caminar.",
    "MiniEXPANDEDMind reunió a diez artistas en torno a la experiencia de habitar internet. El texto de sala recuperaba la aspereza de los primeros blogs, los cables a la vista y la espera frente a una barra de carga. ¿Qué perdemos cuando la interfaz se vuelve tan fluida que dejamos de percibirla?",
    "En la nave, cada pantalla tenía un reverso. Al rodearla, la imagen desaparecía y quedaban a la vista los soportes que la mantenían en el aire.",
    "Comisariado",
    "Producción",
    "Proyecto seleccionado para The Wrong Biennale",
    "Texto e imágenes de sala disponibles bajo consulta.",
    [
      "Dos monitores suspendidos a distinta altura",
      "Proyección al fondo de la nave",
      "Instalación entre cajas y pantalla",
      "Reflejo naranja sobre el suelo del pabellón",
      "Texto de sala iluminado desde el suelo"
    ]
  ],
  "en": [
    "Group exhibition",
    "Digital art",
    "Where does the body end when it enters a screen? In Pavilion 1, two monitors suspended at different heights drew the gaze up and down. Further back, another image spread across the floor as a reflection. Moving between them meant walking.",
    "MiniEXPANDEDMind brought ten artists together to explore what it means to inhabit the internet. The wall text recalled the rough edges of early blogs, exposed cables and the wait for a progress bar to fill. What do we lose when an interface becomes so seamless that we stop noticing it?",
    "In the hall, every screen had a back. Walk around it and the image disappeared, revealing the structure that held it in the air.",
    "Curated by",
    "Production",
    "Selected for The Wrong Biennale",
    "Exhibition text and installation views available on request.",
    [
      "Two monitors suspended at different heights",
      "Projection at the far end of the hall",
      "Installation with boxes and a screen",
      "Orange reflection on the pavilion floor",
      "Exhibition text lit from below"
    ]
  ],
  "zh": [
    "群展",
    "数字艺术",
    "当身体进入屏幕，它的边界在哪里？在一号展馆，两台悬挂高度不同的显示器让观众的视线随之上下移动。远处，另一幅影像倒映在地面上。从一幅影像到另一幅，需要走过去。",
    "MiniEXPANDEDMind 汇集了十位艺术家，共同探讨栖居于互联网的体验。展览前言回顾了早期博客的粗粝质感、裸露的线缆和等待进度条走完的时刻。当界面流畅得让人忘记它的存在时，我们失去了什么？",
    "展厅里的每一块屏幕都有背面。绕到背后，影像消失了，映入眼帘的是将屏幕悬在空中的支架。",
    "策展",
    "制作",
    "入选 The Wrong Biennale",
    "展览文本及现场照片可按需索取。",
    [
      "高低错落的两台显示器",
      "展厅尽头的投影",
      "箱子和屏幕组成的装置",
      "展馆地面上的橙色倒影",
      "由下方照亮的展览前言"
    ]
  ]
}[lang];
  const venue = "Pabellón 1 · Cuartel de Artillería · Murcia";
  const mind = {
    id:"MM-006", group:"expanded-mind", title:"MiniEXPANDEDMind", artist, type,
    year:"2024", status:"29.02 — 22.03.2024",
    images:[8,29,40,18,0].map((n,i)=>({
      src:"./assets/mind-"+n+".svg",alt:views[i],caption:views[i]+" · Murcia, 2024"
    })),
    tags:[type,"The Wrong Biennale","Murcia"],
    body:"<p>"+opening+"</p><p>"+context+"</p><p>"+ending+"</p><p><a href='https://lacarcelvieja.es/2024/02/28/murcia-capital-del-arte-digital-miniexpandedmind-transforma-el-cuartel-de-artilleria-en-un-oasis-de-innovacion/' target='_blank' rel='noopener'>La Cárcel Vieja ↗</a></p>",
    x:"38%", y:"42%", w:"21vw", maxW:340, ratio:"2 / 3", rotation:"-1deg", mobileRotation:"0deg", shape:"", mark:"MM-006"
  };
  categories[mind.id]="exhibitions";
  information[mind.id]={circulation:[mind.status,venue,curated+" · Paloma Hurtado & Diego Lobenal",production+" · MiniMoto & Cuartel de Artillería",biennale],documentation};
  projects.push(mind);
  projectLayer.append(createProjectCard(mind,projects.length-1));
  renderIndex();

  const artists = {
    es: [
      {
        name: "Andrea Angulo",
        role: "Artista",
        relation: "MM-001 · Centro Párraga",
        bio: "Trabaja con objetos cotidianos, materiales fabricados en masa, agua y desplazamientos de uso para producir situaciones de extrañamiento.",
        focus: ["objeto", "agua", "escultura", "extrañamiento"],
        projects: ["MM-001", "MM-001/A"]
      },
      {
        name: "Jose Casas",
        role: "Artista",
        relation: "MM-001 · Centro Párraga",
        bio: "Desarrolla una pintura instalativa atravesada por el paisaje, las telas encontradas y la transformación material del espacio.",
        focus: ["pintura", "paisaje", "materialidad", "instalación"],
        projects: ["MM-001", "MM-001/B"]
      },
      {
        name: "Joel Blanco",
        role: "Artista",
        relation: "MM-002 · Ejercicios para la unificación",
        bio: "Investiga la masculinidad, las micromitologías digitales y la construcción de épicas domésticas mediante objetos, activaciones y dispositivos expositivos.",
        focus: ["masculinidad", "activación", "dormitorio", "bienes digitales"],
        projects: ["MM-002"]
      },
      {
        name: "Juan Sánchez",
        role: "Artista",
        relation: "Exposición MM-005",
        bio: "Investiga los límites de la pintura mediante bricolaje, herramientas cotidianas y sistemas mecanizados que convierten el hacer pictórico en infraestructura.",
        focus: ["pintura", "bricolaje", "sistema hidráulico", "automatización"],
        projects: ["MM-005"]
      },
      {
        name: "Cristina Luna Rodríguez",
        role: "Comisaria",
        relation: "Pintura por aspersión",
        bio: "Comisaria de la exposición Pintura por aspersión de Juan Sánchez en MiniMoto Gallery.",
        focus: ["comisariado", "pintura", "exposición"],
        projects: ["MM-005"]
      },
      {
        name: "Diego Lobenal",
        role: "Dirección / comisariado",
        relation: "Estructura y acompañamiento",
        bio: "Acompaña procesos, construye contextos de mediación y articula el contexto y el acompañamiento de los proyectos dentro y fuera de MiniMoto.",
        focus: ["comisariado", "mediación", "producción", "contexto"],
        projects: ["MM-002"]
      }
    ],
    en: [
      {
        name: "Andrea Angulo",
        role: "Artist",
        relation: "MM-001 · Centro Párraga",
        bio: "She works with everyday objects, mass-produced materials, water and displaced uses to create situations of estrangement.",
        focus: ["object", "water", "sculpture", "estrangement"],
        projects: ["MM-001", "MM-001/A"]
      },
      {
        name: "Jose Casas",
        role: "Artist",
        relation: "MM-001 · Centro Párraga",
        bio: "He develops an installation-based painting practice shaped by landscape, found fabrics and the material transformation of space.",
        focus: ["painting", "landscape", "materiality", "installation"],
        projects: ["MM-001", "MM-001/B"]
      },
      {
        name: "Joel Blanco",
        role: "Artist",
        relation: "MM-002 · Exercises for Unification",
        bio: "He investigates masculinity, digital micromythologies and domestic epics through objects, activations and exhibition devices.",
        focus: ["masculinity", "activation", "bedroom", "digital assets"],
        projects: ["MM-002"]
      },
      {
        name: "Juan Sánchez",
        role: "Artist",
        relation: "Exhibition MM-005",
        bio: "He investigates the limits of painting through DIY methods, everyday tools and mechanised systems that turn pictorial making into infrastructure.",
        focus: ["painting", "DIY", "hydraulic system", "automation"],
        projects: ["MM-005"]
      },
      {
        name: "Cristina Luna Rodríguez",
        role: "Curator",
        relation: "Spray Painting",
        bio: "Curator of Juan Sánchez’s exhibition Spray Painting at MiniMoto Gallery.",
        focus: ["curating", "painting", "exhibition"],
        projects: ["MM-005"]
      },
      {
        name: "Diego Lobenal",
        role: "Direction / curating",
        relation: "Structure and accompaniment",
        bio: "He accompanies processes, constructs contexts of mediation and articulates project development within and beyond MiniMoto.",
        focus: ["curating", "mediation", "production", "circulation"],
        projects: ["MM-002"]
      }
    ],
    zh: [
      {
        name: "Andrea Angulo",
        role: "艺术家",
        relation: "MM-001 · Centro Párraga",
        bio: "她以日常物件、批量生产材料、水与用途位移，构成产生陌生感的情境。",
        focus: ["物件", "水", "雕塑", "陌生化"],
        projects: ["MM-001", "MM-001/A"]
      },
      {
        name: "Jose Casas",
        role: "艺术家",
        relation: "MM-001 · Centro Párraga",
        bio: "他的装置性绘画围绕景观、拾得织物与空间的物质转化展开。",
        focus: ["绘画", "景观", "物质性", "装置"],
        projects: ["MM-001", "MM-001/B"]
      },
      {
        name: "Joel Blanco",
        role: "艺术家",
        relation: "MM-002 · 统一练习",
        bio: "他通过物件、激活行动与展览装置，研究男性气质、数字微型神话与家庭内部的史诗想象。",
        focus: ["男性气质", "激活行动", "卧室", "数字资产"],
        projects: ["MM-002"]
      },
      {
        name: "Juan Sánchez",
        role: "艺术家",
        relation: "MM-005 展览",
        bio: "通过 DIY、日常工具与机械系统研究绘画边界，使绘画行为转化为基础设施。",
        focus: ["绘画", "DIY", "液压系统", "自动化"],
        projects: ["MM-005"]
      },
      {
        name: "Cristina Luna Rodríguez",
        role: "策展人",
        relation: "喷洒绘画",
        bio: "Juan Sánchez 在 MiniMoto Gallery 的《喷洒绘画》展览策展人。",
        focus: ["策展", "绘画", "展览"],
        projects: ["MM-005"]
      },
      {
        name: "Diego Lobenal",
        role: "方向 / 策展",
        relation: "结构与陪伴",
        bio: "他陪伴创作过程、建立调解语境，并组织项目在 MiniMoto 内外的发展。",
        focus: ["策展", "调解", "制作", "流通"],
        projects: ["MM-002"]
      }
    ]
  }[lang];

  function projectById(id) {
    return typeof projects !== "undefined" ? projects.find(project => project.id === id) : null;
  }

  function openProjectById(id) {
    const project = projectById(id);
    if (project && typeof openProject === "function") openProject(project);
  }

  function setupCurrentProject() {
    document.querySelectorAll("[data-open-project]").forEach(button => {
      button.addEventListener("click", () => openProjectById(button.dataset.openProject));
    });
  }

  function setupFilters() {
    const buttons = [...document.querySelectorAll("[data-project-filter]")];
    const cards = [...document.querySelectorAll(".project-card")];
    cards.forEach(card => {
      card.dataset.category = categories[card.dataset.projectId] || "research";
    });

    buttons.forEach(button => {
      button.addEventListener("click", () => {
        const filter = button.dataset.projectFilter;
        buttons.forEach(item => {
          const active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        cards.forEach(card => {
          const hidden = filter !== "all" && card.dataset.category !== filter;
          card.classList.toggle("is-filtered-out", hidden);
          card.setAttribute("aria-hidden", String(hidden));
        });
      });
    });
  }

  function ensureProfessionalPanel() {
    const aside = document.querySelector(".expanded-project-aside");
    if (!aside) return null;
    let panel = aside.querySelector(".project-professional");
    if (!panel) {
      panel = document.createElement("section");
      panel.className = "project-professional";
      aside.append(panel);
    }
    return panel;
  }

  function renderProfessionalProject(id) {
    const data = information[id];
    const project = projectById(id);
    const panel = ensureProfessionalPanel();
    if (!panel || !data || !project) return;

    const subject = encodeURIComponent(`${copy.projectPrefix} — ${project.title}`);
    const dossierHref = id === "MM-005"
      ? "./prensa-pintura-aspersion.html"
      : `https://mail.google.com/mail/u/?authuser=minimoto.studio@gmail.com&view=cm&fs=1&to=minimoto.studio@gmail.com&su=${subject}%20/%20dossier`;
    const dossierLabel = id === "MM-005" ? copy.pressDossier : copy.dossier;
    panel.innerHTML = `
      <h3>${copy.circulationTitle}</h3>
      <ol>${data.circulation.map(item => `<li>${item}</li>`).join("")}</ol>
      <div class="project-documentation">
        <span>${copy.documentation}</span>
        <p>${data.documentation}</p>
      </div>
      <div class="project-professional-actions">
        <a href="${dossierHref}">${dossierLabel}</a>
        <a href="https://mail.google.com/mail/u/?authuser=minimoto.studio@gmail.com&view=cm&fs=1&to=minimoto.studio@gmail.com&su=${subject}%20/%20availability">${copy.availability}</a>
      </div>
    `;
  }

  function watchProjectDialog() {
    const idNode = document.querySelector("#dialog-id");
    if (!idNode) return;
    const update = () => renderProfessionalProject(idNode.textContent.trim());
    new MutationObserver(update).observe(idNode, { childList: true, characterData: true, subtree: true });
    update();
  }

  function renderProfessionalArtists() {
    const root = document.querySelector("#artists-list");
    if (!root) return;
    root.replaceChildren();

    const intro = document.createElement("p");
    intro.className = "artists-professional-intro";
    intro.textContent = copy.participantsIntro;
    root.append(intro);

    artists.forEach((artist, index) => {
      const article = document.createElement("article");
      article.className = "artist-entry artist-entry-professional";
      const projectButtons = artist.projects.map(id => {
        const project = projectById(id);
        const label = project ? `${id} — ${project.title}` : id;
        return `<button type="button" data-artist-project="${id}">${label}</button>`;
      }).join("");
      const subject = encodeURIComponent(`${artist.name} — MiniMoto Gallery`);
      article.innerHTML = `
        <header>
          <span>${String(index + 1).padStart(2, "0")} / ${artist.relation}</span>
          <h3>${artist.name}</h3>
          <p>${artist.role}</p>
        </header>
        <div class="artist-entry-professional-copy">
          <p>${artist.bio}</p>
          <div class="artist-entry-focus">${artist.focus.map(item => `<span>${item}</span>`).join("")}</div>
          <div class="artist-entry-projects">${projectButtons}</div>
          <a href="https://mail.google.com/mail/u/?authuser=minimoto.studio@gmail.com&view=cm&fs=1&to=minimoto.studio@gmail.com&su=${subject}">${copy.artistInfo}</a>
        </div>
      `;
      root.append(article);
    });

    root.querySelectorAll("[data-artist-project]").forEach(button => {
      button.addEventListener("click", () => {
        document.querySelector("#artists-dialog")?.close();
        openProjectById(button.dataset.artistProject);
      });
    });
  }

  function setupArtistOpeners() {
    document.querySelectorAll("[data-open-artists]").forEach(button => {
      button.addEventListener("click", () => {
        const dialog = document.querySelector("#artists-dialog");
        const name = button.querySelector("span")?.textContent;
        const entry = [...dialog.querySelectorAll("article")].find(el => el.querySelector("h3")?.textContent === name);
        dialog.showModal();
        if (entry) entry.scrollIntoView({block:"start"});
        else dialog.scrollTop = 0;
      });
    });
  }

  function init() {
    setupCurrentProject();
    setupFilters();
    watchProjectDialog();
    renderProfessionalArtists();
    setupArtistOpeners();
  }

  init();
})();

