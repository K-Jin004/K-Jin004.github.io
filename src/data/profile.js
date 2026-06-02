const sharedProfile = {
  name: "Xiangyu Jin",
  role: "MSCS @ USC · Backend Engineer · AI Builder",
  email: "mjxiangyu@gmail.com",
  github: "#",
  linkedin: "#",
  avatarUrl: "avatar.jpg",
  resumeUrl: "resume.pdf",
};

const skills = [
  "Java",
  "Python",
  "SQL",
  "React",
  "Kotlin",
  "Go",
  "HTML/CSS",
  "Node.js",
  "R",
  "TypeScript",
  "C++",
  "Express",
  "MongoDB",
  "Angular",
  "NestJS",
  "JavaScript",
  "Spring Boot",
  "Next.js",
  "Flask",
  "Tailwind CSS",
  "AWS",
  "Redux",
  "Jetpack Compose",
  "PostgreSQL",
  "MySQL",
  "Redis",
  "Docker",
  "GCP",
  "RESTful APIs",
  "JWT",
  "OAuth2",
  "TCP/UDP",
  "OpenAI API",
  "LangChainGo",
];

export const siteContent = {
  en: {
    profile: {
      ...sharedProfile,
      location: "Los Angeles, CA · Open to Backend / AI / Full-stack roles",
      summary:
        "I am a Master of Computer Science student at USC with a data science and statistics background from NUS and UIUC. My work focuses on backend systems, cloud infrastructure, full-stack products, and AI-powered applications.",
      highlights: [
        "Optimized NestJS backend infrastructure and background worker services on DigitalOcean App Platform",
        "Built RESTful services with Go, Gin, JWT auth, MongoDB, OpenAI API, and LangChainGo",
        "Shipped web and Android experiences using Angular, TypeScript, Bootstrap, Kotlin, and Jetpack Compose",
      ],
      metrics: [
        { value: "3", label: "Degrees across CS, DS, Stats" },
        { value: "30%", label: "Website performance gain" },
        { value: "3.5x", label: "Faster MongoDB queries" },
      ],
    },
    nav: {
      home: "Home",
      about: "About",
      projects: "Projects",
      life: "Life",
      menu: "Toggle navigation",
      language: "中文",
      languageLabel: "Switch language to Chinese",
    },
    footer: {
      built: "Built with React and Tailwind CSS.",
      tagline: "Backend · AI Applications · Full-stack Systems",
    },
    home: {
      eyebrow: "Learning all the time...",
      title: "Hi, I'm Xiangyu",
      typewriter: ["<Fullstack/>", "<Web Developer/>", "<AI/>"],
      ctaResume: "Download resume",
      workKicker: "Selected Work",
      workTitle: "Backend depth with product-facing execution",
      workText:
        "A focused selection of backend, AI, web, mobile, and networking projects from my resume.",
    },
    about: {
      eyebrow: "About",
      title:
        "About Me",
      description:
        "I am currently pursuing an MS in Computer Science at USC and looking for roles where I can build scalable backend systems, full-stack products, and AI-enabled experiences.",
      introTitle: "Self introduction",
      experienceTitle: "Experience",
      detailsHint: "Click to view details",
      openExperienceDetails: "Open details for",
      closeExperienceDetails: "Close experience details",
      skillsKicker: "Skills",
      skillsTitle: "Technical stack",
    },
    projectsPage: {
      eyebrow: "Projects",
      title: "Projects",
      description:
        "A focused set of backend, AI, web, mobile, and networking projects from my resume.",
    },
    experience: {
      eyebrow: "Experience",
      title: "Software engineering experience backed by CS, data science, and statistics.",
      description:
        "A timeline of my internship, graduate study, and technical foundation across backend systems, machine learning, and data.",
      journeyKicker: "Journey",
      journeyTitle: "From statistics to data science to backend and AI products",
      journeyText:
        "A quick visual map of how my background has moved across quantitative reasoning, machine learning, computer science, and production engineering.",
      timelineKicker: "Timeline",
      timelineTitle: "Experience and education",
      timelineText:
        "The highlights below are adapted from my resume and emphasize backend reliability, performance, AI integration, and full-stack delivery.",
    },
    lifePage: {
      eyebrow: "Life",
      title: "Things Outside Work",
      description:
        "Small pieces of life that keep me curious and balanced.",
      kicker: "Outside Work",
    },
    skills,
    journey: [
      {
        year: "2019",
        title: "UIUC",
        label: "Statistics foundation",
        place: "Champaign, IL",
        text: "Built the quantitative base behind my data and AI work.",
      },
      {
        year: "2023",
        title: "NUS",
        label: "Data science & ML",
        place: "Singapore",
        text: "Connected statistical thinking with applied machine learning.",
      },
      {
        year: "2024",
        title: "USC",
        label: "Computer science",
        place: "Los Angeles, CA",
        text: "Deepened software systems, backend architecture, and engineering practice.",
      },
      {
        year: "2025",
        title: "TheCampStack",
        label: "Software engineer intern",
        place: "Production systems",
        text: "Optimized backend workers, Redis caching, React rendering, and UI maintainability.",
      },
    ],
    experiences: [
      {
        title: "Software Engineer Intern",
        org: "TheCampStack",
        period: "June 2025 - Aug 2025",
        type: "Professional Experience",
        description:
          "Worked on backend infrastructure, performance optimization, and frontend maintainability for production services.",
        points: [
          "Optimized backend infrastructure on DigitalOcean App Platform by decoupling the NestJS API layer from background worker services",
          "Reduced database load and improved API response time by implementing Redis caching for repetitive high-traffic GET endpoints",
          "Improved website performance by about 30% through React rendering optimization and Tailwind CSS refactoring",
        ],
      },
      {
        title: "Master of Computer Science",
        org: "University of Southern California · Los Angeles, CA",
        period: "Aug 2024 - Dec 2026 expected",
        type: "Education",
        description:
          "Graduate study focused on computer science foundations, software systems, and applied engineering.",
        points: [
          "Building deeper foundations for backend systems, distributed services, and scalable software design",
          "Pursuing roles in backend engineering, AI applications, and full-stack product engineering",
        ],
      },
      {
        title: "MSc in Data Science and Machine Learning",
        org: "National University of Singapore · Singapore",
        period: "Aug 2023 - May 2024",
        type: "Education",
        description:
          "Completed graduate coursework in data science and machine learning with a 3.78 GPA.",
        points: [
          "Strengthened applied machine learning, data analysis, and model-driven problem solving",
          "Built a bridge between statistical reasoning and practical AI application development",
        ],
      },
      {
        title: "BS in Statistics",
        org: "University of Illinois at Urbana-Champaign · Champaign, IL",
        period: "Aug 2019 - May 2023",
        type: "Education",
        description:
          "Completed a statistics degree with a 3.76 GPA, forming a strong quantitative foundation.",
        points: [
          "Developed foundations in probability, statistical modeling, data analysis, and quantitative reasoning",
          "Built the analytical background that now supports backend and AI product engineering work",
        ],
      },
    ],
    projects: [
      {
        name: "AI-Powered Movie Streaming Platform Backend",
        stack: "Go · Gin · MongoDB · JWT · OpenAI API · LangChainGo",
        description:
          "Built RESTful backend services for authentication, content management, AI sentiment analysis, and recommendation workflows. Designed RBAC middleware and selected MongoDB for 3.5x faster query performance.",
      },
      {
        name: "Artist Search Platform",
        stack: "Angular · TypeScript · Node.js · GCP · MongoDB Atlas · Kotlin",
        description:
          "Designed a web and Android application for searching artists, viewing profiles, and exploring artworks through the Artsy API, with JWT auth, HTTP-only cookies, cloud APIs, and persistent mobile sessions.",
      },
      {
        name: "Git450 Code Management Platform",
        stack: "TCP · UDP · Select · Client-server Architecture",
        description:
          "Implemented a lightweight GitHub-like platform with concurrent client-server communication, TCP between clients and proxy, and UDP between proxy and backend services.",
      },
    ],
    life: [
      {
        title: "Badminton",
        text: "Fast rallies, quick decisions, and a good way to reset after long coding sessions.",
      },
      {
        title: "Photography",
        text: "I like noticing light, structure, and small details in ordinary places.",
      },
      {
        title: "Travel",
        text: "New cities help me understand people, systems, and culture from another angle.",
      },
      {
        title: "Dogs",
        text: "Reliable companions, honest energy, and a strong reminder to touch grass.",
      },
    ],
  },
  zh: {
    profile: {
      ...sharedProfile,
      location: "Los Angeles, CA · 寻找 Backend / AI / Full-stack 相关机会",
      summary:
        "我目前在 USC 攻读计算机科学硕士，此前在 NUS 学习数据科学与机器学习，并在 UIUC 完成统计学本科。我的方向集中在后端系统、云端基础设施、全栈产品和 AI 应用开发。",
      highlights: [
        "在 DigitalOcean App Platform 上优化 NestJS 后端基础设施和后台 worker 服务",
        "使用 Go、Gin、JWT、MongoDB、OpenAI API 和 LangChainGo 构建 RESTful 后端服务",
        "使用 Angular、TypeScript、Bootstrap、Kotlin 和 Jetpack Compose 交付 Web 与 Android 产品体验",
      ],
      metrics: [
        { value: "3", label: "CS / DS / Stats 教育背景" },
        { value: "30%", label: "网站性能提升" },
        { value: "3.5x", label: "MongoDB 查询提速" },
      ],
    },
    nav: {
      home: "首页",
      about: "关于我",
      projects: "项目",
      life: "生活",
      menu: "打开导航",
      language: "EN",
      languageLabel: "切换到英文",
    },
    footer: {
      built: "使用 React 和 Tailwind CSS 构建。",
      tagline: "后端 · AI 应用 · 全栈系统",
    },
    home: {
      eyebrow: "Learning all the time...",
      title: "Hi, I'm Xiangyu",
      typewriter: ["<Fullstack/>", "<Web Developer/>", "<AI/>"],
      ctaResume: "下载简历",
      workKicker: "Selected Work",
      workTitle: "有后端深度，也能面向产品完整交付",
      workText:
        "这里精选了简历中的后端、AI、Web、移动端和网络通信项目。",
    },
    about: {
      eyebrow: "About Me",
      title: "关于我",
      description:
        "我目前在 USC 攻读计算机科学硕士，正在寻找能构建可扩展后端系统和 AI 产品能力的机会。",
      introTitle: "自我介绍",
      experienceTitle: "个人经历",
      detailsHint: "点击查看详情",
      openExperienceDetails: "打开详情",
      closeExperienceDetails: "关闭经历详情",
      skillsKicker: "Skills",
      skillsTitle: "技术栈",
    },
    projectsPage: {
      eyebrow: "Projects",
      title: "项目",
      description:
        "这里整理了简历中的后端、AI、Web、移动端和网络通信项目。",
    },
    experience: {
      eyebrow: "Experience",
      title: "软件工程经历，叠加 CS、数据科学和统计学背景。",
      description:
        "这里展示我的实习、研究生学习和技术基础，覆盖后端系统、机器学习和数据方向。",
      journeyKicker: "Journey",
      journeyTitle: "从统计学到数据科学，再到后端与 AI 产品工程",
      journeyText:
        "这条路径展示了我的背景如何从量化基础、机器学习，逐步连接到计算机科学和生产级工程实践。",
      timelineKicker: "Timeline",
      timelineTitle: "经历与教育",
      timelineText:
        "以下内容根据简历整理，重点突出后端可靠性、性能优化、AI 集成和全栈交付能力。",
    },
    lifePage: {
      eyebrow: "Life",
      title: "工作之外的一些兴趣",
      description:
        "一些让我保持好奇和松弛感的日常。",
      kicker: "Outside Work",
    },
    skills,
    journey: [
      {
        year: "2019",
        title: "UIUC",
        label: "统计学基础",
        place: "Champaign, IL",
        text: "建立支撑数据分析和 AI 应用的量化基础。",
      },
      {
        year: "2023",
        title: "NUS",
        label: "数据科学与机器学习",
        place: "Singapore",
        text: "把统计思维进一步连接到应用机器学习。",
      },
      {
        year: "2024",
        title: "USC",
        label: "计算机科学",
        place: "Los Angeles, CA",
        text: "强化软件系统、后端架构和工程实践能力。",
      },
      {
        year: "2025",
        title: "TheCampStack",
        label: "软件工程实习",
        place: "Production systems",
        text: "优化后台 worker、Redis 缓存、React 渲染和前端可维护性。",
      },
    ],
    experiences: [
      {
        title: "Software Engineer Intern",
        org: "TheCampStack",
        period: "2025 年 6 月 - 2025 年 8 月",
        type: "Professional Experience",
        description:
          "参与生产服务的后端基础设施、性能优化和前端可维护性改进。",
        points: [
          "在 DigitalOcean App Platform 上拆分 NestJS API 层和后台 worker 服务，提升长流程自动化任务的可靠性与可扩展性",
          "为高频重复 GET 接口实现 Redis 缓存，包括 cache key 策略与 TTL 管理，降低数据库负载并改善响应时间",
          "通过 React 渲染优化和 Tailwind CSS 重构，将网站性能提升约 30%",
        ],
      },
      {
        title: "Master of Computer Science",
        org: "University of Southern California · Los Angeles, CA",
        period: "2024 年 8 月 - 2026 年 12 月预计毕业",
        type: "Education",
        description:
          "计算机科学硕士在读，持续强化软件系统、后端服务和工程实践基础。",
        points: [
          "重点学习后端系统、分布式服务和可扩展软件设计",
          "求职方向包括后端工程、AI 应用开发和全栈产品工程",
        ],
      },
      {
        title: "MSc in Data Science and Machine Learning",
        org: "National University of Singapore · Singapore",
        period: "2023 年 8 月 - 2024 年 5 月",
        type: "Education",
        description:
          "完成数据科学与机器学习硕士课程，GPA 3.78。",
        points: [
          "强化机器学习、数据分析和模型驱动的问题解决能力",
          "将统计建模能力与实际 AI 应用开发连接起来",
        ],
      },
      {
        title: "BS in Statistics",
        org: "University of Illinois at Urbana-Champaign · Champaign, IL",
        period: "2019 年 8 月 - 2023 年 5 月",
        type: "Education",
        description:
          "完成统计学本科，GPA 3.76，形成扎实的量化和数据基础。",
        points: [
          "建立概率、统计建模、数据分析和量化推理基础",
          "这些分析能力支撑了后续后端工程和 AI 产品开发方向",
        ],
      },
    ],
    projects: [
      {
        name: "AI-Powered Movie Streaming Platform Backend",
        stack: "Go · Gin · MongoDB · JWT · OpenAI API · LangChainGo",
        description:
          "构建支持认证、内容管理、AI 情感分析和电影推荐的 RESTful 后端服务。设计 RBAC 中间件，并选择 MongoDB 将查询性能提升 3.5 倍。",
      },
      {
        name: "Artist Search Platform",
        stack: "Angular · TypeScript · Node.js · GCP · MongoDB Atlas · Kotlin",
        description:
          "设计 Web 与 Android 多端应用，支持通过 Artsy API 搜索艺术家、查看资料和探索作品，并实现 JWT 认证、HTTP-only cookies、云端 API 与移动端持久会话。",
      },
      {
        name: "Git450 Code Management Platform",
        stack: "TCP · UDP · Select · Client-server Architecture",
        description:
          "实现轻量级 GitHub-like 平台，使用 TCP 连接客户端与反向代理，并使用 UDP 连接代理与认证、仓库和部署后端服务。",
      },
    ],
    life: [
      {
        title: "Badminton",
        text: "喜欢羽毛球的速度、判断和运动后的放松感。",
      },
      {
        title: "Photography",
        text: "喜欢观察光线、结构和日常场景里的细节。",
      },
      {
        title: "Travel",
        text: "旅行让我从新的角度理解城市、文化和人的生活方式。",
      },
      {
        title: "Dogs",
        text: "喜欢狗的真诚能量，也提醒自己多去户外走走。",
      },
    ],
  },
};
