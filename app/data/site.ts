// Todo o texto do site fica aqui. Cada idioma tem a própria copy, não é tradução literal.

export const contact = {
  email: 'contact@lucasschimidt.com',
  linkedin: 'https://www.linkedin.com/in/lucas-schimidt/',
  github: 'https://github.com/LucSchimidt'
}

const stacks = {
  product: ['Nuxt', 'Vue', 'TypeScript', 'FastAPI', 'Supabase', 'RAG', 'pgvector'],
  agents: ['Claude Code', 'Skills', 'LangGraph', 'LangChain', 'GitHub Actions'],
  api: ['REST', 'Python', 'Node.js', 'PostgreSQL', 'Supabase'],
  cloud: ['GCP', 'Cloud Run', 'Cloud Storage', 'Functions', 'GitHub Actions', 'Docker']
}

const en = {
  meta: {
    title: 'Lucas Schimidt · Software engineer',
    description: 'Senior software engineer building AI products, agents and automations, and the GCP infrastructure they run on.'
  },
  skip: 'Skip to content',
  deck: { home: 'Home', label: 'Pages', previous: 'Previous', next: 'Next' },
  crate: { open: 'Open', back: 'Back to the folder', sideA: 'problem.md', sideB: 'solution.md', hint: 'Pick a disk to preview it, click again to open' },
  palette: { close: 'Close', open: 'Search', title: 'Go to', placeholder: 'Type a page name', empty: 'No page found.', hint: '↑↓ move · Enter open · Esc close' },
  nav: { services: 'Services', work: 'Work', about: 'About', blog: 'Blog', contact: 'Contact' },
  hero: {
    kicker: 'Software engineer · Brazil · Remote',
    lead: 'I build AI products end to end, agents that take work off your team, and the cloud infrastructure that keeps it all running.',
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
      { name: 'AI products', text: 'Anyone can generate a screen with AI. The work is turning it into a system that holds up: real data, access rules and maintenance.', list: ['Web systems and SaaS with AI built in', 'Assistants and search over your own content (RAG)', 'Multi-tenant platforms and internal tools', 'Planning, interface, API and database'], tags: stacks.product },
      { name: 'GCP infrastructure', text: 'Where the product actually lives. Environments, releases and cloud resources set up so shipping is routine and safe.', list: ['Cloud Run services', 'Development, staging and production', 'Storage, Functions, VMs and cloud databases', 'Release pipeline and CI with GitHub Actions'], tags: stacks.cloud },
      { name: 'Agents and automation', text: 'AI that does part of the work instead of only answering. Less repetitive work, both in your operation and in your development team.', list: ['Agents for business workflows', 'Custom skills for AI assistants', 'Shared rules for AI-assisted development', 'Automation of reviews, releases and routine tasks'], tags: stacks.agents },
      { name: 'Integrations and data', text: 'Your tools stop living apart. Data moves between them without manual work.', list: ['Third-party and AI APIs', 'REST API design', 'SQL tuning and database analysis', 'Refactoring of legacy code'], tags: stacks.api }
    ]
  },
  work: {
    title: 'Selected work',
    intro: 'Each project is a floppy disk. Inside, the problem and what I did about it.',
    side: 'projects',
    placeholder: 'Placeholder',
    empty: 'No disks in the drive yet. The first projects are on their way.',
    labels: { problem: 'Problem', solution: 'What I did' }
  },
  about: {
    title: 'About',
    careerFile: 'career.txt',
    cv: { label: 'Download résumé', href: '/cv/lucas-schimidt-resume-en.pdf' },
    text: 'I have been writing software professionally since 2020, for companies in Brazil and clients in the United States, Europe and South Africa. I care about organisation as much as code.',
    more: 'I started on front-end work, spent a year and a half deep in databases and legacy code, then moved to full-stack products. Today I build AI features and look after the cloud they run on.',
    jobs: [
      { when: '2025 – now', where: 'Deelan AI', role: 'Senior Software Engineer', text: 'AI features for a multi-tenant training platform. GCP infrastructure on Cloud Run and the weekly release pipeline.' },
      { when: '2023 – now', where: 'Upwork', role: 'Freelance Full-Stack Developer', text: 'End-to-end web solutions for international clients, including AI API integrations.' },
      { when: '2024 – 2025', where: 'Grupo SOITIC', role: 'Full-Stack Developer', text: 'Digital products with Next.js and NestJS, third-party integrations and hosting on GCP.' },
      { when: '2021 – 2023', where: 'Napp Solutions', role: 'Development Analyst', text: 'Refactoring in Python and C#, and SQL work across more than 200 databases.' },
      { when: '2020', where: 'Tewyx', role: 'Front-end Developer', text: 'Design and front end of an e-learning platform.' }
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
    empty: 'Nothing here yet. The first notes are on their way.',
    back: 'Back to docs/',
    read: 'Read'
  },
  contact: {
    title: 'Let’s talk',
    text: 'Tell me what you need to build. I reply in English or Portuguese.',
    linkedin: 'Message on LinkedIn',
    email: 'Send an email',
    github: 'GitHub',
    stepsTitle: 'How it goes',
    steps: [
      ['Message', 'You describe what you need and what already exists.'],
      ['Proposal', 'I ask what is missing and send the scope and the price.'],
      ['Development', 'I deliver in parts, and you test each one.']
    ]
  }
}

const pt: typeof en = {
  meta: {
    title: 'Lucas Schimidt · Soluções de tecnologia',
    description: 'Produtos com IA, agentes, automações e infraestrutura em nuvem sob medida.'
  },
  skip: 'Ir para o conteúdo',
  deck: { home: 'Início', label: 'Páginas', previous: 'Anterior', next: 'Próximo' },
  crate: { open: 'Abrir', back: 'Voltar à pasta', sideA: 'problema.md', sideB: 'solucao.md', hint: 'Escolha um disquete para ver e clique de novo para abrir' },
  palette: { close: 'Fechar', open: 'Buscar', title: 'Ir para', placeholder: 'Digite o nome da página', empty: 'Nenhuma página encontrada.', hint: '↑↓ mover · Enter abrir · Esc fechar' },
  nav: { services: 'Serviços', work: 'Projetos', about: 'Sobre', blog: 'Blog', contact: 'Contato' },
  hero: {
    kicker: 'Schimidt Soluções de Tecnologia',
    lead: 'Crio produtos com inteligência artificial, agentes que automatizam o trabalho e a infraestrutura em nuvem que mantém tudo no ar.',
    more: 'Você fala direto com quem escreve o código. Planejo com você, entrego em etapas que dá para testar e continuo por perto depois da publicação.',
    primary: 'Ver projetos',
    secondary: 'Pedir orçamento',
    meter: 'Sinal',
    dial: 'Sem digitar: escolha um comando',
    facts: [['Experiência', '6 anos'], ['Contrato', 'PJ com nota'], ['Base', 'Campinas, SP']],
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
      { name: 'Produtos com IA', text: 'Gerar uma tela com IA qualquer um consegue. O trabalho é transformar isso em um sistema que aguenta o uso: dados reais, permissões e manutenção.', list: ['Sistemas web e SaaS com IA por dentro', 'Assistentes e buscas sobre o seu conteúdo (RAG)', 'Plataformas multiempresa e sistemas internos', 'Planejamento, telas, API e banco de dados'], tags: stacks.product },
      { name: 'Infraestrutura GCP', text: 'É onde o produto vive de verdade. Ambientes, publicação e recursos em nuvem organizados para que entregar seja rotina, sem susto.', list: ['Serviços no Cloud Run', 'Desenvolvimento, homologação e produção', 'Storage, Functions, VMs e bancos em nuvem', 'Publicação e CI com GitHub Actions'], tags: stacks.cloud },
      { name: 'Agentes e automação', text: 'IA que faz parte do trabalho, em vez de só responder. Menos tarefa repetida, na operação da empresa e no time de desenvolvimento.', list: ['Agentes para processos do negócio', 'Skills sob medida para assistentes de IA', 'Regras compartilhadas para desenvolver com IA', 'Automação de revisões, publicações e tarefas de rotina'], tags: stacks.agents },
      { name: 'Integrações e dados', text: 'Suas ferramentas param de viver separadas. Os dados passam de uma para outra sem digitação.', list: ['APIs de terceiros e de IA', 'Criação de APIs REST', 'Análise de banco e otimização de SQL', 'Reforma de código antigo'], tags: stacks.api }
    ]
  },
  work: {
    title: 'Projetos',
    intro: 'Cada projeto é um disquete. Dentro, o problema e o que fiz a respeito.',
    side: 'projetos',
    placeholder: 'Provisório',
    empty: 'Nenhum disquete no drive ainda. Os primeiros projetos estão a caminho.',
    labels: { problem: 'Problema', solution: 'O que fiz' }
  },
  about: {
    title: 'Sobre',
    careerFile: 'carreira.txt',
    cv: { label: 'Baixar currículo', href: '/cv/lucas-schimidt-curriculo-pt.pdf' },
    text: 'Trabalho com software desde 2020, para empresas no Brasil e clientes nos Estados Unidos, Europa e África do Sul. Levo organização tão a sério quanto código.',
    more: 'Comecei no front-end, passei um ano e meio mergulhado em bancos de dados e código antigo e depois fui para produtos completos. Hoje construo recursos de IA e cuido da nuvem onde eles rodam.',
    jobs: [
      { when: '2025 – hoje', where: 'Deelan AI', role: 'Engenheiro de Software Sênior', text: 'Recursos de IA em uma plataforma de treinamento multiempresa. Infraestrutura GCP com Cloud Run e publicação semanal.' },
      { when: '2023 – hoje', where: 'Upwork', role: 'Desenvolvedor Full-Stack freelancer', text: 'Soluções web completas para clientes de fora, com integração de APIs de IA.' },
      { when: '2024 – 2025', where: 'Grupo SOITIC', role: 'Desenvolvedor Full-Stack', text: 'Produtos digitais com Next.js e NestJS, integrações e hospedagem no GCP.' },
      { when: '2021 – 2023', where: 'Napp Solutions', role: 'Analista de Desenvolvimento', text: 'Refatoração em Python e C# e trabalho com SQL em mais de 200 bancos de dados.' },
      { when: '2020', where: 'Tewyx', role: 'Desenvolvedor Front-end', text: 'Design e front-end de uma plataforma de ensino.' }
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
    empty: 'Nada por aqui ainda. As primeiras anotações estão a caminho.',
    back: 'Voltar para docs/',
    read: 'Ler'
  },
  contact: {
    title: 'Vamos conversar',
    text: 'Me conte o que você precisa construir.',
    linkedin: 'Chamar no LinkedIn',
    email: 'Mandar e-mail',
    github: 'GitHub',
    stepsTitle: 'Como funciona',
    steps: [
      ['Mensagem', 'Você descreve o que precisa e o que já existe.'],
      ['Proposta', 'Pergunto o que faltar e envio o escopo e o valor.'],
      ['Desenvolvimento', 'Entrego em partes, e você testa cada uma.']
    ]
  }
}

export const site = { en, pt }
