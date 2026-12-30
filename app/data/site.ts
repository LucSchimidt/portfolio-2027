// Todo o texto do site fica aqui. Cada idioma tem a própria copy, não é tradução literal.

export const contact = {
  linkedin: 'https://www.linkedin.com/in/lucas-schimidt/',
  github: 'https://github.com/LucSchimidt'
}

const stacks = {
  web: ['Nuxt', 'Vue', 'TypeScript', 'FastAPI', 'Django', 'NestJS'],
  ai: ['RAG', 'LangGraph', 'LangChain', 'pgvector'],
  api: ['REST', 'Python', 'Node.js', 'PostgreSQL', 'Supabase'],
  cloud: ['GCP', 'Cloud Run', 'Cloud Storage', 'Functions', 'GitHub Actions', 'Docker']
}

const en = {
  meta: {
    title: 'Lucas Schimidt · Software engineer',
    description: 'Senior software engineer building web products, AI features and the GCP infrastructure they run on.'
  },
  skip: 'Skip to content',
  deck: { home: 'Home', label: 'Pages', previous: 'Previous', next: 'Next' },
  crate: { open: 'Open', back: 'Back to the folder', sideA: 'problem.md', sideB: 'solution.md', hint: 'Pick a disk to preview it, click again to open' },
  nav: { services: 'Services', work: 'Work', about: 'About', blog: 'Blog', contact: 'Contact' },
  hero: {
    kicker: 'Software engineer · Brazil · Remote',
    lead: 'I build web products and AI features end to end, and the cloud infrastructure that keeps them running.',
    more: 'You work directly with the person writing the code. I plan with you, ship in small steps you can try, and stay around after launch.',
    primary: 'See the work',
    secondary: 'Get in touch',
    meter: 'Signal',
    dial: 'Type less: pick a command',
    facts: [['Experience', '6 years'], ['Markets', 'US · EU · ZA'], ['Time zone', 'UTC−3']],
    principles: [
      { title: 'One owner, end to end', text: 'Planning, interface, API, database and deployment with the same person. Fewer handoffs, fewer things lost in translation.' },
      { title: 'AI where it pays off', text: 'I work on retrieval pipelines in production: chunking, hybrid search and reranking. I also tell you when a simple query does the job.' },
      { title: 'Built to be operated', text: 'Separate environments, a release routine and infrastructure on Google Cloud, so the product can change without fear.' }
    ]
  },
  services: {
    title: 'What I do',
    intro: 'Four modules. Use one of them, or all four in the same project.',
    channel: 'Module',
    items: [
      { name: 'Web products', text: 'You have an idea or a process stuck in spreadsheets. I turn it into a product people use.', list: ['SaaS and multi-tenant platforms', 'Internal tools and dashboards', 'E-learning platforms', 'Planning, interface and back end'], tags: stacks.web },
      { name: 'AI features', text: 'Assistants and search that answer from your own content, built into your product.', list: ['RAG over your knowledge base', 'Agent workflows with LangGraph', 'Content generation inside the product', 'Vector search on PostgreSQL'], tags: stacks.ai },
      { name: 'Integrations and data', text: 'Your tools stop living apart. Data moves between them without manual work.', list: ['Third-party and AI APIs', 'REST API design', 'SQL tuning and database analysis', 'Refactoring of legacy code'], tags: stacks.api },
      { name: 'GCP infrastructure', text: 'Environments, releases and cloud resources set up so shipping is routine.', list: ['Cloud Run services', 'Development, staging and production', 'Storage, Functions, VMs and cloud databases', 'Release pipeline and CI with GitHub Actions'], tags: stacks.cloud }
    ]
  },
  work: {
    title: 'Selected work',
    intro: 'Each project is a floppy disk. Inside, the problem and what I did about it.',
    side: 'projects',
    placeholder: 'Placeholder',
    labels: { problem: 'Problem', solution: 'What I did', result: 'Result' },
    items: [
      { slug: 'gamertag', name: 'Gamertag', kind: 'Micro-SaaS', problem: 'Gamers have their data spread across several platforms.', solution: 'A public profile that brings it together.', result: 'To be written.', draft: true },
      { slug: 'project-two', name: 'Project two', kind: 'AI', problem: 'To be written.', solution: 'To be written.', result: 'To be written.', draft: true },
      { slug: 'project-three', name: 'Project three', kind: 'Web app', problem: 'To be written.', solution: 'To be written.', result: 'To be written.', draft: true }
    ]
  },
  about: {
    title: 'About',
    text: 'I have been writing software professionally since 2021, for companies in Brazil and clients in the United States, Europe and South Africa. I care about organisation as much as code.',
    more: 'I started on front-end work, spent a year and a half deep in databases and legacy code, then moved to full-stack products. Today I build AI features and look after the cloud they run on.',
    jobs: [
      { when: '2025 – now', where: 'Deelan AI', role: 'Senior Software Engineer', text: 'AI features for a multi-tenant training platform. GCP infrastructure on Cloud Run and the weekly release pipeline.' },
      { when: '2023 – now', where: 'Upwork', role: 'Freelance Full-Stack Developer', text: 'End-to-end web solutions for international clients, including AI API integrations.' },
      { when: '2024 – 2025', where: 'Grupo SOITIC', role: 'Full-Stack Developer', text: 'Digital products with Next.js and NestJS, third-party integrations and hosting on GCP.' },
      { when: '2021 – 2023', where: 'Napp Solutions', role: 'Development Analyst', text: 'Refactoring in Python and C#, and SQL work across more than 200 databases.' },
      { when: '2021', where: 'Tewyx', role: 'Front-end Developer', text: 'Design and front end of an e-learning platform.' }
    ],
    infraTitle: 'Infrastructure on GCP',
    infra: [
      ['Compute', 'Cloud Run, Functions, virtual machines'],
      ['Data', 'Cloud databases, Cloud Storage, PostgreSQL, pgvector'],
      ['Environments', 'Development, staging and production'],
      ['Releases', 'Trunk-based development, release branches, QA validation'],
      ['Migrations', 'Vector storage from Pinecone to pgvector across all environments']
    ],
    eduTitle: 'Training',
    edu: [
      ['Computer Science, PUC Minas (partial)', '2024 – 2025'],
      ['Google Cloud Platform Fundamentals', '2024'],
      ['Python back-end development, EBAC', '2023'],
      ['Communication and public speaking, Conquer', '2023']
    ]
  },
  blog: {
    title: 'Notes',
    intro: 'Notes from the workbench: what I learn building AI features and running them in the cloud.',
    issue: 'Issue 01',
    soon: 'Draft',
    back: 'Back to docs/',
    read: 'Read'
  },
  contact: {
    title: 'Let’s talk',
    text: 'Tell me what you need to build. I reply in English or Portuguese.',
    linkedin: 'Message on LinkedIn',
    github: 'GitHub',
    stepsTitle: 'How it goes',
    steps: [
      ['You tell me', 'The problem, who it affects and what you already have.'],
      ['I map it', 'I come back with questions, then a scope and a proposal.'],
      ['We build', 'In small deliveries you can try, until it is in production.']
    ]
  }
}

const pt: typeof en = {
  meta: {
    title: 'Lucas Schimidt · Soluções de tecnologia',
    description: 'Sistemas web, inteligência artificial e infraestrutura em nuvem sob medida.'
  },
  skip: 'Ir para o conteúdo',
  deck: { home: 'Início', label: 'Páginas', previous: 'Anterior', next: 'Próximo' },
  crate: { open: 'Abrir', back: 'Voltar à pasta', sideA: 'problema.md', sideB: 'solucao.md', hint: 'Escolha um disquete para ver e clique de novo para abrir' },
  nav: { services: 'Serviços', work: 'Projetos', about: 'Sobre', blog: 'Blog', contact: 'Contato' },
  hero: {
    kicker: 'Schimidt Soluções de Tecnologia',
    lead: 'Crio sistemas web, recursos de inteligência artificial e a infraestrutura em nuvem que mantém tudo no ar.',
    more: 'Você fala direto com quem escreve o código. Planejo com você, entrego em etapas que dá para testar e continuo por perto depois da publicação.',
    primary: 'Ver projetos',
    secondary: 'Pedir orçamento',
    meter: 'Sinal',
    dial: 'Sem digitar: escolha um comando',
    facts: [['Experiência', '6 anos'], ['Contrato', 'PJ com nota'], ['Base', 'Leme, SP']],
    principles: [
      { title: 'Um responsável do início ao fim', text: 'Planejamento, telas, API, banco de dados e publicação com a mesma pessoa. Menos repasse, menos coisa perdida no caminho.' },
      { title: 'IA onde ela se paga', text: 'Trabalho com busca em base de conhecimento em produção. E aviso quando uma consulta simples resolve.' },
      { title: 'Feito para ser operado', text: 'Ambientes separados, rotina de publicação e infraestrutura no Google Cloud, para o sistema mudar sem susto.' }
    ]
  },
  services: {
    title: 'O que eu faço',
    intro: 'Quatro módulos. Use um deles, ou os quatro no mesmo projeto.',
    channel: 'Módulo',
    items: [
      { name: 'Sistemas web', text: 'Sua ideia ou o processo preso em planilhas vira um sistema que as pessoas usam.', list: ['SaaS e plataformas multiempresa', 'Sistemas internos e painéis', 'Plataformas de ensino', 'Planejamento, telas e servidor'], tags: stacks.web },
      { name: 'Inteligência artificial', text: 'Assistentes e buscas que respondem com o conteúdo da sua empresa, dentro do seu sistema.', list: ['Busca na base de conhecimento (RAG)', 'Fluxos com agentes usando LangGraph', 'Geração de conteúdo dentro do sistema', 'Busca vetorial no PostgreSQL'], tags: stacks.ai },
      { name: 'Integrações e dados', text: 'Suas ferramentas param de viver separadas. Os dados passam de uma para outra sem digitação.', list: ['APIs de terceiros e de IA', 'Criação de APIs REST', 'Análise de banco e otimização de SQL', 'Reforma de código antigo'], tags: stacks.api },
      { name: 'Infraestrutura GCP', text: 'Ambientes, publicação e recursos em nuvem organizados para que entregar vire rotina.', list: ['Serviços no Cloud Run', 'Desenvolvimento, homologação e produção', 'Storage, Functions, VMs e bancos em nuvem', 'Publicação e CI com GitHub Actions'], tags: stacks.cloud }
    ]
  },
  work: {
    title: 'Projetos',
    intro: 'Cada projeto é um disquete. Dentro, o problema e o que fiz a respeito.',
    side: 'projetos',
    placeholder: 'Provisório',
    labels: { problem: 'Problema', solution: 'O que fiz', result: 'Resultado' },
    items: [
      { slug: 'gamertag', name: 'Gamertag', kind: 'Micro-SaaS', problem: 'Quem joga tem os dados espalhados em várias plataformas.', solution: 'Um perfil público que reúne tudo.', result: 'A escrever.', draft: true },
      { slug: 'project-two', name: 'Projeto dois', kind: 'IA', problem: 'A escrever.', solution: 'A escrever.', result: 'A escrever.', draft: true },
      { slug: 'project-three', name: 'Projeto três', kind: 'Sistema web', problem: 'A escrever.', solution: 'A escrever.', result: 'A escrever.', draft: true }
    ]
  },
  about: {
    title: 'Sobre',
    text: 'Trabalho com software desde 2021, para empresas no Brasil e clientes nos Estados Unidos, Europa e África do Sul. Levo organização tão a sério quanto código.',
    more: 'Comecei no front-end, passei um ano e meio mergulhado em bancos de dados e código antigo e depois fui para produtos completos. Hoje construo recursos de IA e cuido da nuvem onde eles rodam.',
    jobs: [
      { when: '2025 – hoje', where: 'Deelan AI', role: 'Engenheiro de Software Sênior', text: 'Recursos de IA em uma plataforma de treinamento multiempresa. Infraestrutura GCP com Cloud Run e publicação semanal.' },
      { when: '2023 – hoje', where: 'Upwork', role: 'Desenvolvedor Full-Stack freelancer', text: 'Soluções web completas para clientes de fora, com integração de APIs de IA.' },
      { when: '2024 – 2025', where: 'Grupo SOITIC', role: 'Desenvolvedor Full-Stack', text: 'Produtos digitais com Next.js e NestJS, integrações e hospedagem no GCP.' },
      { when: '2021 – 2023', where: 'Napp Solutions', role: 'Analista de Desenvolvimento', text: 'Refatoração em Python e C# e trabalho com SQL em mais de 200 bancos de dados.' },
      { when: '2021', where: 'Tewyx', role: 'Desenvolvedor Front-end', text: 'Design e front-end de uma plataforma de ensino.' }
    ],
    infraTitle: 'Infraestrutura no GCP',
    infra: [
      ['Execução', 'Cloud Run, Functions, máquinas virtuais'],
      ['Dados', 'Bancos em nuvem, Cloud Storage, PostgreSQL, pgvector'],
      ['Ambientes', 'Desenvolvimento, homologação e produção'],
      ['Publicação', 'Trunk-based, branches de release e validação de QA'],
      ['Migrações', 'Vetores do Pinecone para o pgvector em todos os ambientes']
    ],
    eduTitle: 'Formação',
    edu: [
      ['Ciência da Computação, PUC Minas (parcial)', '2024 – 2025'],
      ['Google Cloud Platform Fundamentals', '2024'],
      ['Back-end com Python, EBAC', '2023'],
      ['Comunicação e oratória, Conquer', '2023']
    ]
  },
  blog: {
    title: 'Anotações',
    intro: 'Anotações de bancada: o que aprendo construindo recursos de IA e rodando isso na nuvem.',
    issue: 'Edição 01',
    soon: 'Rascunho',
    back: 'Voltar para docs/',
    read: 'Ler'
  },
  contact: {
    title: 'Vamos conversar',
    text: 'Me conte o que você precisa construir.',
    linkedin: 'Chamar no LinkedIn',
    github: 'GitHub',
    stepsTitle: 'Como funciona',
    steps: [
      ['Você conta', 'O problema, quem sofre com ele e o que já existe.'],
      ['Eu desenho', 'Volto com perguntas e depois com escopo e proposta.'],
      ['A gente constrói', 'Em entregas pequenas, que dá para testar, até ir para produção.']
    ]
  }
}

export const site = { en, pt }
