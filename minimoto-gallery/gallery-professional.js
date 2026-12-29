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
    "¿Quién querría vivir para siempre en internet? En la invitación que compartió Ru Kim, la vieja promesa de sobrevivir al cuerpo reaparecía en un lugar extraño: la misma red en la que cuesta sostener la atención unos segundos.",
    "Al preparar <em>MiniEXPANDEDMind</em>, Paloma Hurtado y Diego Lobenal recuperaron en el texto de sala la memoria de los primeros blogs. Allí había que inventarse un nombre, hacerse una página y esperar a que alguien llegara. Ese recuerdo se cruzaba con una ambición mucho más antigua: que la mente pudiera seguir existiendo por su cuenta.",
    "En el Cuartel de Artillería reunimos a diez artistas alrededor de esa distancia. Entre el deseo de dejar atrás el cuerpo y el de que alguien, al otro lado, nos conteste.",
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
    "Who would want to live forever online? In the invitation Ru Kim shared, the old promise of outliving the body resurfaced in a strange place: the very network where it is hard to keep anyone’s attention for more than a few seconds.",
    "In their wall text for <em>MiniEXPANDEDMind</em>, Paloma Hurtado and Diego Lobenal recalled the early days of blogging. You invented a name, built a page and waited for someone to turn up. That memory met a far older ambition: for the mind to carry on by itself.",
    "At the Cuartel de Artillería we brought ten artists together around that distance. Between wanting to leave the body behind and wanting someone at the other end to write back.",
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
    "谁愿意在网上永生？在 Ru Kim 分享的邀请中，超越肉身的古老愿望出现在一个奇怪的地方：恰恰是在这个连几秒钟的注意力都很难维持的网络上。",
    "在《MiniEXPANDEDMind》的展览前言中，Paloma Hurtado 和 Diego Lobenal 回忆起早期的博客。那时要给自己起个名字，做一个网页，等人来访。这段记忆与一个更古老的愿望交织：让心智能够独立延续。",
    "我们在 Cuartel de Artillería 邀请十位艺术家一起探讨两种愿望之间的距离。一边是想摆脱身体，另一边是盼着屏幕那头有人回信。",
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
  const essays = {
  "es": [
    "Para volver a activar <em>Pintura por aspersión</em>, Juan Sánchez trajo una trompeta. Tocó <em>Toque de silencio</em> mientras la bomba impulsaba el pigmento. En su relato de aquella tarde, Juan empareja dos conductos. Por uno pasa pintura a presión. Por el otro, el aire que le cabe en los pulmones.|La diferencia entre esas dos medidas del tiempo cambia la pregunta por la autoría. Juan tiene que parar a respirar. La bomba puede seguir. Y a cualquiera de nosotras, incluso si hemos venido solo a mirar, nos basta entrar para ponerla en marcha.|De todas las maneras de participar en una pintura, quizá la más incómoda sea esta: descubrir que ya hemos empezado antes de decidir si queríamos hacerlo.",
    "«El objeto traiciona su uso, el paisaje traiciona su imagen, el cuerpo traiciona su memoria». Así contábamos en MiniMoto lo que había pasado en Blanca. La palabra que nos sigue interesando es traición.|Durante la residencia que organizamos con AADK Spain en Centro Negra, Andrea Angulo y Jose Casas tuvieron que aprender a trabajar en un lugar que todavía no conocían. A Andrea, esa distancia le sirvió para desconfiar de lo que sabía hacer con las cosas de siempre. En el trabajo de Jose, bastaba un cambio de luz para que el mismo monte pidiera otro color.|Al reunir sus trabajos en la Sala de Máquinas del Centro Párraga, el título también nos jugó una mala pasada. Empieza hablando del cielo y, cuando llega la segunda frase, quien ha perdido pie eres tú.",
    "Hay un momento, al llegar a una casa ajena, en que hasta abrir un grifo exige un poco de atención. A los pocos días la mano ya sabe cuánto girar. Andrea Angulo trabajó en Blanca en ese intervalo.|Era su primera residencia. Mientras aprendía las rutinas de Centro Negra, ensayaba cómo deshacer otras: las que traen incorporadas un juguete o un utensilio fabricado por miles. A esa operación la llamamos redomesticar. Y queda una duda bastante doméstica: después de tanto repetir el mismo gesto, ¿quién ha enseñado a quién?",
    "¿Cuánto dura el color de una montaña? En la investigación de Jose Casas en Blanca, la respuesta dependía de la hora del día.|Para trabajar con esa inestabilidad eligió telas que ya habían tenido otra vida. Allí donde la cal y el yeso encontraban una arruga, la historia de una casa intervenía en la del monte. En la Sala de Máquinas resultaba difícil decidir a qué lugar pertenecía un pliegue.|Quizá esa sea la mentira que el cielo le contó a Jose: que un paisaje se queda quieto si una se queda quieta delante.",
    "En la invitación a <em>La Justa</em> pedíamos venir con las mejores galas neomedievales. Para que dos personas sobre minimotos puedan disputarse el honor hace falta gente dispuesta a concedérselo.|En <em>Ejercicios para la unificación</em>, Joel Blanco sigue el rastro de una épica que se entrena a solas, en el dormitorio, a golpe de tutorial y ejercicio de mandíbula. El 3 de octubre de 2026 la sacamos a la pista de La Central Baja. Joel y Diego Lobenal se enfrentaron ante un público que podía animarlos y reírse de ellos al mismo tiempo.|Diego introdujo <em>Escarnio público</em> en el encuentro. Ahí se rozaron los dos trabajos: en lo poco que separa ofrecer el cuerpo a la admiración de los demás y ofrecerlo al ridículo."
  ],
  "en": [
    "When Juan Sánchez reactivated <em>Pintura por aspersión</em>, he brought a trumpet. He played <em>Toque de silencio</em> as the pump drove pigment through the pipes. In his account of that afternoon Juan pairs two conduits. One carries paint under pressure. The other carries as much air as his lungs can hold.|The difference between those two measures of time complicates the question of authorship. Juan has to stop for breath. The pump can keep going. And all it takes to start it is for one of us to walk in, even if we only came to look.|Perhaps the most uncomfortable way to take part in a painting is to discover we have already begun before deciding whether we wanted to.",
    "“The object betrays its use, the landscape betrays its image, the body betrays its memory.” That was how we described what happened in Blanca. The word we keep coming back to is betrayal.|During the residency we organised with AADK Spain at Centro Negra, Andrea Angulo and Jose Casas had to find their bearings somewhere unfamiliar. For Andrea, that distance cast doubt on what she knew about handling everyday things. In Jose’s work, a shift in the light was enough for the same mountain to demand another colour.|When we brought their work together in the Sala de Máquinas at Centro Párraga, the title played a trick on us too. It starts with the sky. By the second clause, you are the one falling.",
    "In someone else’s home, even turning on a tap takes a little thought. A few days later your hand knows how far to turn. Andrea Angulo worked in that interval in Blanca.|It was her first residency. As she learnt the routines of Centro Negra, she tried undoing others: the habits built into a toy or a utensil made by the thousand. We called it re-domestication. After all those repetitions, who has trained whom?",
    "How long does the colour of a mountain last? In Jose Casas’s research in Blanca, the answer depended on the time of day.|To work with that instability he chose fabrics that had already lived another life. Wherever lime and plaster met a crease, the history of a home entered that of the mountain. In the Sala de Máquinas it was hard to tell which place a fold belonged to.|Perhaps that was the lie the sky told Jose: that a landscape will hold still if you stand still before it.",
    "We asked guests at <em>La Justa</em> to wear their finest neo-medieval attire. For two people on minibikes to fight over honour, someone has to be willing to bestow it.|In <em>Ejercicios para la unificación</em>, Joel Blanco traces a heroism rehearsed alone in a bedroom, one tutorial and jaw exercise at a time. On 3 October 2026 we took it to La Central Baja. Joel and Diego Lobenal faced a crowd that could cheer them on and laugh at them in the same breath.|Diego brought <em>Escarnio público</em> into the encounter. The two works met in the narrow gap between offering your body up for admiration and offering it up for ridicule."
  ],
  "zh": [
    "再次启动《Pintura por aspersión》时，Juan Sánchez 带来了一把小号。水泵输送颜料，他同时吹响了《Toque de silencio》。回忆那个下午，Juan 把两种管道联系在一起。一种输送加压的颜料，另一种输送双肺所能容纳的空气。|两种不同的时间尺度，让作品的署名变得耐人寻味。Juan 必须停下来换气，水泵却可以继续运转。即使我们只是来看看，走进展厅的那一步就能启动它。|参与绘画最令人不安的方式，或许就是还没决定要不要参与，便发现自己已经动手了。",
    "“物件背叛了用途，风景背叛了图像，身体背叛了记忆。”当时我们这样讲述在布兰卡发生的事。至今让我们念念不忘的，是“背叛”这个词。|在我们与 AADK Spain 共同举办的 Centro Negra 驻留中，Andrea Angulo 和 Jose Casas 要在陌生的地方重新摸索工作方法。距离让 Andrea 开始怀疑自己使用日常物件的习惯。在 Jose 的作品里，光线稍有变化，同一座山便需要另一种颜色。|两人的作品在 Centro Párraga 的 Sala de Máquinas 相遇，展名也跟我们开了个玩笑。开头说的是天空，到了后半句，失足坠落的却是自己。",
    "刚到别人家，连开水龙头都得留心。几天之后，手自然知道该拧多少。Andrea Angulo 在布兰卡的创作就发生在这段间隙里。|这是她第一次参加驻留。一边熟悉 Centro Negra 的生活节奏，她一边试着拆解另一些习惯，那些藏在量产玩具和日用品里的动作。我们把这叫作重新驯化。一个动作重复了那么多次，到底是谁教会了谁？",
    "一座山的颜色能维持多久？在 Jose Casas 于布兰卡的研究中，答案取决于一天中的时刻。|为了处理这种不稳定，他选择了用过的织物。石灰和石膏碰到褶皱的地方，一个家的历史便介入了山的历史。在 Sala de Máquinas，很难分清一道折痕究竟属于哪里。|也许这就是天空对 Jose 说的谎：只要你站着不动，眼前的风景也会静止。",
    "在《La Justa》的邀请中，我们请大家穿上最隆重的新中世纪服装。两个人骑着迷你摩托车争夺荣誉，得先有人愿意授予他们这份荣誉。|在《Ejercicios para la unificación》中，Joel Blanco 追踪一种独自在卧室里靠视频教程和下颌训练练成的英雄气概。2026 年 10 月 3 日，我们把它带到 La Central Baja。Joel 和 Diego Lobenal 在众人面前交锋，观众可以一边喝彩一边笑话他们。|Diego 将《Escarnio público》带入现场。两件作品在此交汇：把身体交给众人仰慕，与把身体交给众人嘲笑，只有一步之遥。"
  ]
}[lang];
  const sources = [
    ['juansanchezstudio/p/DhLdwhBiJOP','Juan Sánchez'],
    ['minimotogallery/p/DGTopESoh2Q','MiniMoto'],
    ['minimotogallery/p/DGTopESoh2Q','MiniMoto'],
    ['minimotogallery/p/DGTopESoh2Q','MiniMoto'],
    ['lacentralbaja/reel/Ddj1r-zs5tQ','La Justa'],
    ['rupauls.hair/p/C3j8iaNJe-X','Ru Kim']
  ];
  ['MM-005','MM-001','MM-001/A','MM-001/B','MM-002','MM-006'].forEach((id,i)=>{
    const entry=projects.find(item=>item.id===id);
    if(!entry) return;
    if(essays[i]){
      const press=i===0 ? entry.body.slice(entry.body.indexOf('<blockquote>')) : '';
      entry.body=essays[i].split('|').map(p=>'<p>'+p+'</p>').join('')+press;
    }
    const [path,name]=sources[i];
    entry.body+='<p><a target="_blank" rel="noopener" href="https://www.instagram.com/'+path+'/">'+name+' · Instagram ↗</a></p>';
  });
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

  const L=(es,en,zh)=>({es,en,zh})[lang];
  const local=s=>L(...s.split('|'));
  const credits=[
  [
    "Gala Bannana",
    "MM-006",
    "Arte y diseño|Art and design|艺术与设计",
    "Una emoción cotidiana tiene volumen, duración y temperatura. ¿Cuánto de ella cabe en una pantalla? Gala ensaya esa traducción entre diseño y materia.|How much of a feeling fits on a screen? Gala tests what happens to the weight and duration of everyday emotions as they pass between design and matter.|一种日常情绪有重量、温度和持续时间。屏幕能容纳其中多少？Gala 在设计与实物之间尝试这种转译。",
    "https://www.instagram.com/miniexpmind/p/C3yKHGoI3_Y/"
  ],
  [
    "Sima Kim",
    "MM-006",
    "Arte multimedia|Multimedia art|多媒体艺术",
    "De la música a los videojuegos y la escultura, Sima Kim trabaja con una posibilidad: que la tecnología nos permita ensayar sentidos que aún no tenemos.|Through music, games and sculpture, Sima Kim tests whether technology might let us rehearse senses we do not yet have.|Sima Kim 通过音乐、游戏与雕塑，探索技术能否让人预先体验尚未拥有的感官。",
    "https://www.instagram.com/miniexpmind/p/C3yJmMVIhcm/"
  ],
  [
    "Lena Kuzmich",
    "MM-006",
    "Imagen digital|Digital imaging|数字影像",
    "El cansancio también puede ser una propiedad de la imagen. Kuzmich cruza archivos científicos y cultura de internet para pensar la sobrecarga que comparten cuerpos y máquinas.|Can an image get tired? Kuzmich draws on scientific archives and internet culture to think about the overload bodies and machines share.|图像也会疲惫吗？Kuzmich 将科学档案与网络文化并置，思考身体与机器共同承受的过载。",
    "https://www.instagram.com/miniexpmind/p/C3yJBdsI7l5/"
  ],
  [
    "Danny Choi",
    "MM-006",
    "Vídeo y sonido|Video and sound|录像与声音",
    "Choi lleva la relación entre lo que vemos y lo que oímos hasta el colapso. Cuando una señal deja de confirmar a la otra, ¿a cuál creemos?|Choi pushes the relationship between sight and sound to breaking point. When one signal stops confirming the other, which do we trust?|Choi 将视听关系推向临界点。当两种信号无法相互印证，我们相信哪一种？",
    "https://www.instagram.com/miniexpmind/p/C3qfeo1NAhE/"
  ],
  [
    "Andreas Palfinger",
    "MM-006",
    "Arquitectura digital|Digital architecture|数字建筑",
    "Palfinger aborda el vacío como un problema de escala corporal. En sus entornos digitales, la arquitectura también puede crecer y cambiar de forma.|Palfinger approaches empty space at the scale of the body. In his digital environments, architecture too can grow and change shape.|Palfinger 以身体为尺度研究空隙。在他的数字环境中，建筑也能生长和变形。",
    "https://www.instagram.com/miniexpmind/p/C3qd7cytqrE/"
  ],
  [
    "Melle Nieling",
    "MM-006",
    "Vídeo e instalación|Video and installation|录像与装置",
    "¿Por qué confiamos en una interfaz antes de saber quién está detrás? Nieling toma prestados los códigos visuales de las empresas para poner a prueba esa confianza.|Why trust an interface before knowing who is behind it? Nieling borrows corporate visual codes to put that trust to the test.|为何在认识界面背后的人之前就信任它？Nieling 借用企业视觉语言来检验这种信任。",
    "https://www.instagram.com/miniexpmind/p/C3qazF7NWOv/"
  ],
  [
    "Jo Ahyung",
    "MM-006",
    "Videoarte|Video art|录像艺术",
    "Desde Seúl, Jo Ahyung se sirve del humor de internet para dar una segunda vida a preguntas existenciales. Forma parte de HEAVYMETALKOREA.|Based in Seoul, Jo Ahyung gives existential questions a second life through internet humour. A member of HEAVYMETALKOREA.|来自首尔的 Jo Ahyung 借网络幽默重新提出存在的问题，也是 HEAVYMETALKOREA 的成员。",
    "https://www.instagram.com/miniexpmind/p/C3lU9OVN0sg/"
  ],
  [
    "Cymoonv",
    "MM-006",
    "Arte digital|Digital art|数字艺术",
    "Simone García trabaja como Cymoonv. En sus ficciones digitales, cambiar de forma o de género abre otras maneras de reconocerse en un cuerpo.|Simone García works as Cymoonv. In these digital fictions, changes of shape or gender open up other ways of recognising oneself in a body.|Simone García 以 Cymoonv 为名创作。在这些数字虚构中，形态与性别的变化开启了认识自身的其他方式。",
    "https://www.instagram.com/miniexpmind/p/C3lUy_wt30a/"
  ],
  [
    "Ru Kim",
    "MM-006",
    "Performance y medios digitales|Performance and digital media|行为与数字媒体",
    "Ru Kim investiga quién tiene el poder de fijar una identidad. La performance, el vídeo y el sonido permiten discutir las categorías que imponen el racismo, el sexismo y la violencia imperial.|Ru Kim asks who has the power to fix an identity. Performance, video and sound challenge categories imposed by racism, sexism and imperial violence.|Ru Kim 追问谁有权界定身份，借行为、录像与声音质疑种族主义、性别歧视和帝国暴力强加的分类。",
    "https://www.instagram.com/miniexpmind/p/C3lUnzzNNnP/"
  ],
  [
    "VLDP",
    "MM-006",
    "Música|Music|音乐",
    "Vibración Libre de Partículas (VLDP) figura en el programa de MiniEXPANDEDMind junto a las prácticas de imagen digital y sonido reunidas en Murcia.|Vibración Libre de Partículas (VLDP) joined the programme of digital image and sound practices in Murcia.|Vibración Libre de Partículas（VLDP）参与了穆尔西亚的数字影像与声音项目。",
    "https://www.instagram.com/miniexpmind/p/C3BQGsaI1NX/"
  ],
  [
    "simple and dirty",
    "MM-006",
    "DJ set|DJ set|DJ 演出",
    "La sesión de simple and dirty abrió el programa musical de MiniEXPANDEDMind el 29 de febrero de 2024 en el Cuartel de Artillería.|A DJ set by simple and dirty opened the music programme at the Cuartel de Artillería on 29 February 2024.|2024 年 2 月 29 日，simple and dirty 在 Cuartel de Artillería 带来开幕 DJ 演出。",
    "https://www.instagram.com/miniexpmind/p/C3BQGsaI1NX/"
  ],
  [
    "Atlas Parlor",
    "MM-006",
    "Directo|Live set|现场演出",
    "El 21 de marzo, tras la última visita guiada, Atlas Parlor propuso una despedida a través del sonido: un directo entre electrónica analógica y digital.|After the final tour on 21 March, Atlas Parlor brought the programme to a close with a live set weaving analogue and digital sound together.|3 月 21 日最后一场导览结束后，Atlas Parlor 以交织模拟与数字声音的现场演出收尾。",
    "https://www.instagram.com/miniexpmind/p/C4v95fiKPNV/"
  ],
  [
    "Paloma Hurtado",
    "MM-006",
    "Comisariado|Curator|策展",
    "Junto a Diego Lobenal comisarió MiniEXPANDEDMind para The Wrong Biennale. El proyecto enlazó la cultura de internet con una vieja aspiración espiritual: sobrevivir al propio cuerpo.|With Diego Lobenal, Hurtado curated MiniEXPANDEDMind for The Wrong Biennale, tracing an old spiritual ambition through internet culture: to outlive the body.|与 Diego Lobenal 共同为 The Wrong Biennale 策划 MiniEXPANDEDMind，探讨网络文化中超越肉身的古老愿望。",
    "https://www.instagram.com/miniexpmind/p/C3BQGsaI1NX/"
  ],
  [
    "Pau Torrijos",
    "MM-002",
    "Maestro de ceremonias|Master of ceremonies|主持",
    "Como maestro de ceremonias de La Justa, Pau Torrijos (@brys.vass) medió entre el público y los dos contrincantes, Joel Blanco y Diego Lobenal.|As master of ceremonies at La Justa, Pau Torrijos (@brys.vass) stood between the audience and the two contenders, Joel Blanco and Diego Lobenal.|Pau Torrijos（@brys.vass）主持了 La Justa，连接观众与两位对手 Joel Blanco 和 Diego Lobenal。",
    "https://www.instagram.com/lacentralbaja/reel/Ddj1r-zs5tQ/"
  ],
  [
    "Euphorigkeit",
    "MM-002",
    "Actuación musical|Music performance|音乐演出",
    "Euphorigkeit actuó en el intermedio de La Justa, la acción de Joel Blanco que inauguró MiniMoto Gallery en La Central Baja el 3 de octubre de 2026.|Euphorigkeit performed at the interval of La Justa, Joel Blanco’s action opening MiniMoto Gallery at La Central Baja on 3 October 2026.|2026 年 10 月 3 日，Euphorigkeit 在 Joel Blanco 的 La Justa 中场演出，为 MiniMoto Gallery 在 La Central Baja 的开幕助阵。",
    "https://www.instagram.com/lacentralbaja/reel/Ddj1r-zs5tQ/"
  ]
];
  for(const [name,id,role,bio,url] of credits){
    artists.push({name,role:local(role),bio:local(bio),relation:id==='MM-002'?'La Justa':'MiniEXPANDEDMind',projects:[id],focus:[],url});
  }
  const diego=artists.find(a=>a.name==='Diego Lobenal');
  Object.assign(diego,{
    projects:['MM-006','MM-001','MM-002'],relation:'2024–2026',
    role:L('Artista y comisario','Artist and curator','艺术家及策展人'),
    bio:L('Comisarió MiniEXPANDEDMind con Paloma Hurtado y acompañó la residencia de Andrea Angulo y Jose Casas en Blanca como comisario. En La Justa se enfrentó a Joel Blanco e incorporó su acción Escarnio público.','Co-curated MiniEXPANDEDMind with Paloma Hurtado and worked with Andrea Angulo and Jose Casas as curator in Blanca. In La Justa he faced Joel Blanco and performed Escarnio público.','与 Paloma Hurtado 共同策划 MiniEXPANDEDMind，并担任 Andrea Angulo 和 Jose Casas 在布兰卡驻留项目的策展人。在 La Justa 中与 Joel Blanco 交锋，表演 Escarnio público。')
  });
  const links={'MM-001':1,'MM-005':0,'MM-002':4};
  for(const a of artists){
    const id=a.projects[0];
    if(!a.url && sources[links[id]])a.url='https://www.instagram.com/'+sources[links[id]][0]+'/';
    if(id==='MM-001')a.relation='Centro Párraga';
    if(id==='MM-005')a.relation='Pintura por aspersión';
    if(id==='MM-002')a.relation='La Justa';
  }
  artists.sort((a,b)=>a.name.localeCompare(b.name,'es',{sensitivity:'base'}));
  function participantDirectory(){
    const host=document.querySelector('.artist-lines');
    if(!host) return;
    const hint=host.querySelector('.mm-intro');
    host.replaceChildren();
    if(hint) host.append(hint);
    const tools=document.createElement('div');
    tools.className='mm-find';
    const input=document.createElement('input'), count=document.createElement('output');
    input.type='search';
    input.placeholder=L('Buscar por nombre, proyecto o función','Search by name, project or role','搜索姓名、项目或角色');
    input.setAttribute('aria-label',input.placeholder);
    tools.append(input,count); host.append(tools);
    const clean=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
    const entries=artists.map(a=>{
      const b=document.createElement('button');
      b.type='button'; b.dataset.openArtists='';
      b.innerHTML='<span>'+a.name+'</span><small>'+a.role+' · '+a.relation+'</small><b aria-hidden="true">↗</b>';
      host.append(b);
      return [b,clean([a.name,a.role,a.relation,a.bio,...a.projects.map(id=>projectById(id)?.title)].join(' '))];
    });
    input.oninput=()=>{
      let n=0;
      for(const [b,key] of entries){
        b.hidden=!clean(input.value.trim()).split(/\s+/).every(w=>key.includes(w));
        if(!b.hidden)n++;
      }
      count.textContent=n+' / '+entries.length;
    };
    input.oninput();
    const css=document.createElement('style');
    css.textContent='.artist-lines button[hidden]{display:none!important}.mm-find{display:flex;align-items:center;gap:1em;padding:1rem 0;border-bottom:1px solid currentColor}.mm-find input{flex:1;min-width:0;background:transparent;color:inherit;font:inherit;border:0;padding:8px 0}.mm-find output{font:13px monospace;white-space:nowrap}.artist-lines [data-open-artists] small{overflow-wrap:anywhere}';
    document.head.append(css);
  }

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
          <p>${artist.bio}${artist.url ? '<a target="_blank" rel="noopener" href="'+artist.url+'">'+L('Publicación original','Original post','原始发布')+' ↗</a>':''}</p>
          <div class="artist-entry-focus">${artist.focus.map(item => `<span>${item}</span>`).join("")}</div>
          <div class="artist-entry-projects">${projectButtons}</div>
          <a href="https://mail.google.com/mail/u/?authuser=minimoto.studio@gmail.com&view=cm&fs=1&to=minimoto.studio@gmail.com&su=${subject}">${copy.artistInfo}</a>
        </div>
      `;
      const mail=article.querySelector('a[href^="https://mail.google.com"]');
      if(mail)article.prepend(mail);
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
    participantDirectory();
    setupArtistOpeners();
  }

  init();
})();

