
var CATS = ["Todos","Alimentação","Saúde & beleza","Lojas","Serviços","Automóveis","Interativos","Convites"];
var PROJECTS = [
 {slug:"cafeteria-parallax",name:"Aroma Café",cat:"Alimentação",desc:"Cafeteria com parallax na xícara: vapor subindo, leite escorrendo e grãos flutuando, cardápio com preços e pedido pelo WhatsApp.",tags:["Parallax","Cardápio","WhatsApp"],folder:"cafeteria-parallax-publicado",img:"xicara.jpg"},
 {slug:"seis-irmaos-burger",name:"Seis Irmãos Burger",cat:"Alimentação",desc:"Hamburgueria cinematográfica: smash duplo com queijo derretendo, camadas do lanche em 3D, cardápio e pedido pelo WhatsApp.",tags:["3D na rolagem","Cardápio","WhatsApp"],folder:"seis-irmaos-burger-publicado",img:"hero.jpg"},
 {slug:"fornello-pizzaria",name:"Fornello Pizzaria",cat:"Alimentação",desc:"Pizzaria de luxo escura e cinematográfica, com a pizza napolitana em destaque, coleção com preços e reserva.",tags:["Cinematográfico","Reserva","WhatsApp"],folder:"fornello-pizzaria-publicado",img:"hero.jpg"},
 {slug:"ember-brasa-kebab",name:"EMBER Brasa Kebab",cat:"Alimentação",desc:"Kebab premium com brasas brilhando, espeto girando em parallax, cardápio com preços, carrinho e pedido pelo WhatsApp.",tags:["Parallax","Carrinho","WhatsApp"],folder:"ember-brasa-kebab-publicado",img:"brasas.jpg"},
 {slug:"ninja-sushi",name:"Ninja Sushi",cat:"Alimentação",desc:"Sushi bar estilo anime: o ninja corta ingredientes no ar na rolagem, cardápio com filtros, combos e carrinho completo.",tags:["Anime","Combos","Carrinho"],folder:"ninja-sushi-publicado",img:"ninja.webp"},
 {slug:"conto-culinario-restaurante",name:"Conto Culinário",cat:"Alimentação",desc:"Restaurante cinematográfico: abertura de filme, capítulos em tela cheia com parallax, cardápio por categorias, carrinho e reserva de mesa.",tags:["Cinematográfico","Cardápio","Reserva"],folder:"conto-culinario-publicado",img:"legumes.jpg"},
 {slug:"puresmile-clinica-odontologica",name:"PureSmile Clínica Odontológica",cat:"Saúde & beleza",desc:"Clínica odontológica premium com dente 3D girando, antes e depois arrastável, tratamentos com preços e agendamento.",tags:["3D","Antes e depois","Agendamento"],folder:"puresmile-clinica-publicado",img:"sorriso.jpg"},
 {slug:"lumina-clinica-de-estetica",name:"LUMINA Clínica de Estética",cat:"Saúde & beleza",desc:"Clínica de estética de luxo em verde-sálvia e ouro rosé: a gota de sérum vira orquídea, tratamentos e produtos com preços.",tags:["Luxo","Tratamentos","WhatsApp"],folder:"lumina-clinica-publicado",img:"orquidea.webp"},
 {slug:"atlas-ortopedia",name:"ATLAS Ortopedia",cat:"Saúde & beleza",desc:"Ortopedia cinematográfica escura com coluna holográfica, escolha do especialista, tratamentos e agendamento.",tags:["Holograma","Especialistas","Agendamento"],folder:"atlas-ortopedia-publicado",img:"coluna.jpg"},
 {slug:"skincare-premium",name:"VELUNA Skincare Premium",cat:"Saúde & beleza",desc:"Skincare premium: o pote de creme abre na rolagem, ingredientes flutuam em parallax, rotina de cuidados e carrinho.",tags:["Parallax","Rotina","Carrinho"],folder:"skincare-premium-publicado",img:"hero.jpg"},
 {slug:"skincare-interativo",name:"AURELLE Skin",cat:"Saúde & beleza",desc:"Loja de skincare premium e interativa: ingredientes flutuantes com parallax, quiz da pele, ritual em 4 passos e sacola com cupom.",tags:["E-commerce","Quiz da pele","Parallax"],folder:"skincare-interativo-publicado",img:"foto-1.webp"},
 {slug:"alessandra-bernardes-psicologia",name:"Alessandra Bernardes — Psicologia",cat:"Saúde & beleza",desc:"Site de psicóloga em vinho, creme e dourado: acolhimento, áreas de atendimento, como funciona a terapia e agendamento.",tags:["Modelo 1","Agendamento","Online e presencial"],folder:"alessandra-bernardes-publicado",img:"alessandra.jpg"},
 {slug:"alessandra-bernardes-psicologia-modelo-2",name:"Alessandra Bernardes — Modelo 2",cat:"Saúde & beleza",desc:"Segundo modelo, minimalista e poético em verde-sálvia: frases de identificação, respiração guiada e agendamento.",tags:["Modelo 2","Respiração guiada","Agendamento"],folder:"alessandra-bernardes-2-publicado",img:"alessandra.webp"},
 {slug:"afterhours-barbearia",name:"Afterhours Barbearia",cat:"Saúde & beleza",desc:"Barbearia premium com transformação antes e depois na rolagem, serviços com preços, escolha do barbeiro e clube de assinatura.",tags:["Antes e depois","Clube","Reserva"],folder:"afterhours-barbearia-publicado",img:"resultado.jpg"},
 {slug:"blade-e-crown-barbearia",name:"Blade & Crown Barbearia",cat:"Saúde & beleza",desc:"Poste de barbeiro realista girando na abertura, seletor de estilos que troca a foto na hora e reserva pelo WhatsApp.",tags:["Abertura animada","Estilos","Reserva"],folder:"blade-e-crown-publicado",img:"hero.webp"},
 {slug:"aura-moda-luxo",name:"AURA Moda Luxo",cat:"Lojas",desc:"Loja de moda de luxo com mármore e dourado: peças flutuando sobre o pedestal, vitrine com preços e carrinho.",tags:["E-commerce","Carrinho","Luxo"],folder:"aura-moda-luxo-publicado",img:"vestido.webp"},
 {slug:"kickx-tenis",name:"KICKX Tênis",cat:"Lojas",desc:"Loja de tênis premium com o calçado flutuando em destaque, escolha de cor e tamanho, coleção com preços e carrinho.",tags:["E-commerce","Cor e tamanho","Carrinho"],folder:"kickx-tenis-publicado",img:"tenis-preto.jpg"},
 {slug:"purevita-organicos",name:"PureVita Orgânicos",cat:"Lojas",desc:"Loja de produtos orgânicos em verde e branco: categorias, mais vendidos com preços, carrinho completo e WhatsApp.",tags:["E-commerce","Categorias","Carrinho"],folder:"purevita-organicos-publicado",img:"hero.jpg"},
 {slug:"pip-e-paw-pet-shop",name:"Pip & Paw Pet Shop",cat:"Lojas",desc:"Pet shop lúdico: o gatinho e a borboleta acompanham a rolagem, produtos com preços, carrinho e fechamento no WhatsApp.",tags:["Parallax","Produtos","Carrinho"],folder:"pip-e-paw-publicado",img:"pip.jpg"},
 {slug:"good-dog-banho-e-tosa",name:"GOOD DOG Banho e Tosa",cat:"Serviços",desc:"Banho e tosa com antes e depois na rolagem, serviços com preços por porte, pacotes e agendamento pelo WhatsApp.",tags:["Antes e depois","Pacotes","Agendamento"],folder:"good-dog-banho-publicado",img:"resultado.jpg"},
 {slug:"next-chapter-mudancas",name:"Next Chapter Mudanças",cat:"Serviços",desc:"Empresa de mudanças com jornada na rolagem e simulador de orçamento por tamanho da casa e distância.",tags:["Simulador","Orçamento","WhatsApp"],folder:"next-chapter-mudancas-publicado",img:"caminhao.jpg"},
 {slug:"litho-arquitetura",name:"LITHO Arquitetura & Interiores",cat:"Serviços",desc:"Estúdio de arquitetura que se constrói sozinho na abertura: planta em blueprint, Casa Cala com parallax e travessia do exterior para o interior na rolagem.",tags:["Abertura animada","Parallax","Projetos"],folder:"litho-arquitetura-publicado",img:"casa-cala.jpg"},
 {slug:"roadster-carros-de-luxo",name:"ROADSTER Carros de Luxo",cat:"Automóveis",desc:"Concessionária de luxo escura com vermelho: superesportivo em parallax, números de performance, modelos com preços e financiamento.",tags:["Luxo","Financiamento","Filtros"],folder:"roadster-carros-publicado",img:"roadster.jpg"},
 {slug:"carzone-concessionaria",name:"CarZone Concessionária",cat:"Automóveis",desc:"Concessionária premium com busca e filtros de veículos, destaques com preços, avaliação do usado e simulador de financiamento.",tags:["Busca","Avaliação","Financiamento"],folder:"carzone-concessionaria-publicado",img:"hero.jpg"},
 {slug:"simulador-cdi",name:"Simulador CDI",cat:"Interativos",desc:"Simulador de investimento em CDI: valor, percentual, prazo e aporte mensal, com bruto, IR regressivo, líquido e média por mês na hora.",tags:["Calculadora","IR regressivo","Aportes"],folder:"simulador-cdi-publicado",img:"",cover:"📈",bg:"linear-gradient(135deg,#0f5132,#198754 55%,#7fd6a4)"},
 {slug:"login-interativo",name:"Login Interativo",cat:"Interativos",desc:"Card de login com cordinha: puxa para abrir, a cada puxada o card vira em 3D e muda de cor, com validação e modo criar conta.",tags:["Animação 3D","Formulário","7 temas"],folder:"login-interativo-publicado",img:"",cover:"🔐",bg:"linear-gradient(135deg,#3b1d8f,#7c3aed 55%,#c4b5fd)"},
 {slug:"painel-administrativo",name:"Painel Administrativo",cat:"Interativos",desc:"Dashboard administrativo roxo escuro com 6 telas, gráficos animados, métricas, tabela de pedidos com busca e filtros e tema claro/escuro.",tags:["Dashboard","Gráficos","Tema claro/escuro"],folder:"painel-administrativo-publicado",img:"",cover:"📊",bg:"linear-gradient(135deg,#2a0a4a,#6d28d9 55%,#c4b5fd)"},
 {slug:"painel-administrativo-2",name:"Painel Administrativo 2",cat:"Interativos",desc:"Dashboard claro premium em azul e ciano com efeito vidro: 6 telas, métricas animadas, gráficos interativos, pedidos com busca e filtros e tema claro/escuro.",tags:["Dashboard","Gráficos","Efeito vidro"],folder:"painel-administrativo-2-publicado",img:"",cover:"📈",bg:"linear-gradient(135deg,#0b3b6e,#0284c7 55%,#67e8f9)"},
 {slug:"essencia-psi-alessandra-bernardes",name:"Essência Psi — Alessandra Bernardes",cat:"Interativos",desc:"Sistema de gestão para psicóloga em verde acolhedor: perfil editável, agenda editável, pacientes, prontuário, plano terapêutico, genograma, WhatsApp e emissão de recibo.",tags:["Sistema","Agenda","Recibo"],folder:"essencia-psi-publicado",img:"logo.jpg",cover:"🌿",bg:"linear-gradient(135deg,#14532d,#16a34a 55%,#bbf7d0)"},
 {slug:"calculadora-forro-drywall",name:"Calculadora de Forro Drywall",cat:"Interativos",desc:"Calculadora de material para forro de drywall suspenso: medidas do cômodo, desenho da malha com cada arame, lista de compras copiável e como regular a altura.",tags:["Calculadora","Lista de compras","Malha ao vivo"],folder:"calculadora-forro-drywall-publicado",img:"",cover:"🧮",bg:"linear-gradient(135deg,#713f12,#d97706 55%,#fde68a)"},
 {slug:"login-aurora-boreal",name:"Login Aurora Boreal",cat:"Interativos",desc:"Tela de login cinematográfica sobre montanhas nevadas: a aurora boreal reage a cada tecla, senha errada vira tempestade vermelha e a certa inunda o céu de cor.",tags:["Login","Aurora boreal","Canvas"],folder:"login-aurora-boreal-publicado",img:"",cover:"🌌",bg:"linear-gradient(135deg,#020617,#065f46 55%,#6ee7b7)"},
 {slug:"feliz-ano-novo-2027",name:"Feliz Ano Novo 2027",cat:"Interativos",desc:"Contagem regressiva ao vivo para a virada de 2027, fogos de artifício ao tocar no céu e mensagem de Ano Novo editável pronta para enviar no WhatsApp.",tags:["Contagem regressiva","Fogos","WhatsApp"],folder:"feliz-ano-novo-2027-publicado",img:"",cover:"🎆",bg:"linear-gradient(135deg,#111827,#7c2d12 55%,#fbbf24)"},
 {slug:"arvore-de-natal-3d",name:"Árvore de Natal 3D",cat:"Interativos",desc:"Árvore de Natal 3D feita só com código: gira arrastando, 210 luzinhas piscando, neve caindo, estrela no topo e música natalina no navegador.",tags:["3D","Three.js","Música"],folder:"arvore-de-natal-3d-publicado",img:"",cover:"🎄",bg:"linear-gradient(135deg,#052e16,#166534 55%,#facc15)"},
 {slug:"botoes-switch-animados",name:"Botões Switch Animados",cat:"Vitrines",desc:"Vitrine com 11 botões liga/desliga animados — clássico, sol e lua com tema claro/escuro, ON/OFF, elástico, neon, vidro, 3D e mais — todos clicáveis.",tags:["Animação CSS","Tema claro/escuro","11 modelos"],folder:"botoes-switch-animados-publicado",img:"",cover:"🎚️",bg:"linear-gradient(135deg,#312e81,#7c3aed 55%,#67e8f9)"},
 {slug:"loaders-css-animados",name:"Loaders CSS Animados",cat:"Vitrines",desc:"Vitrine com 21 animações de carregamento em CSS puro — bolinha pulando, círculo girando, bateria, equalizador e mais — com busca, velocidade e código para copiar.",tags:["Animação CSS","21 modelos","Copiar código"],folder:"loaders-css-animados-publicado",img:"",cover:"⏳",bg:"linear-gradient(135deg,#111827,#0ea5e9 55%,#a5f3fc)"},
 {slug:"emojis-e-codigos-para-site",name:"Emojis e Códigos para Site",cat:"Vitrines",desc:"Vitrine com 242 emojis em 8 categorias, busca em português e todos os códigos para usar no site — HTML, hexadecimal, CSS, JavaScript e Unicode — prontos para copiar.",tags:["242 emojis","HTML/CSS/JS","Copiar código"],folder:"emojis-e-codigos-para-site-publicado",img:"",cover:"😀",bg:"linear-gradient(135deg,#7c2d12,#f59e0b 55%,#fde68a)"},
 {slug:"botoes-animados-para-site",name:"Botões Animados para Site",cat:"Vitrines",desc:"Vitrine com 30 botões animados em HTML e CSS puro, em 6 categorias, com busca, filtros e código de cada botão para copiar.",tags:["30 modelos", "HTML/CSS", "Copiar código"],folder:"botoes-animados-para-site-publicado",img:"",cover:"🔘",bg:"linear-gradient(135deg,#312e81,#7c3aed 55%,#f472b6)"},
 {slug:"cores-e-degrades-para-site",name:"Cores e Degradês para Site",cat:"Vitrines",desc:"Vitrine com 24 degradês, 12 paletas completas por tipo de negócio e 36 cores sólidas, com gerador de degradê e teste de contraste.",tags:["24 degradês", "12 paletas", "Copiar código"],folder:"cores-e-degrades-para-site-publicado",img:"",cover:"🎨",bg:"linear-gradient(135deg,#7c2d12,#f59e0b 45%,#ec4899 75%,#8b5cf6)"},
 {slug:"icones-svg-para-site",name:"Ícones SVG para Site",cat:"Vitrines",desc:"Vitrine com 80 ícones SVG em 7 categorias, com busca, tamanho, espessura e cor ajustáveis e código pronto para copiar ou baixar.",tags:["80 ícones", "SVG", "Copiar código"],folder:"icones-svg-para-site-publicado",img:"",cover:"✨",bg:"linear-gradient(135deg,#0f172a,#0ea5e9 55%,#a5f3fc)"},
 {slug:"cards-para-site",name:"Cards para Site",cat:"Vitrines",desc:"Vitrine com 24 modelos de cards em HTML e CSS puro — produto, preço, perfil, depoimento, serviço e blog — com código para copiar.",tags:["24 modelos", "HTML/CSS", "Copiar código"],folder:"cards-para-site-publicado",img:"",cover:"🃏",bg:"linear-gradient(135deg,#1e3a8a,#2563eb 55%,#93c5fd)"},
 {slug:"menus-para-site",name:"Menus para Site",cat:"Vitrines",desc:"Vitrine com 24 modelos de menu ao vivo em 6 categorias, incluindo hambúrguer, mega menu, sidebar e menu inferior de aplicativo.",tags:["24 modelos", "Responsivo", "Copiar código"],folder:"menus-para-site-publicado",img:"",cover:"☰",bg:"linear-gradient(135deg,#111827,#374151 55%,#9ca3af)"},
 {slug:"formularios-para-site",name:"Formulários para Site",cat:"Vitrines",desc:"Vitrine com 24 formulários ao vivo — contato, login, cadastro, busca e newsletter — com senha com olhinho, upload e código para copiar.",tags:["24 modelos", "Validação", "Copiar código"],folder:"formularios-para-site-publicado",img:"",cover:"📝",bg:"linear-gradient(135deg,#064e3b,#059669 55%,#6ee7b7)"},
 {slug:"rodapes-para-site",name:"Rodapés para Site",cat:"Vitrines",desc:"Vitrine com 20 modelos completos de rodapé em HTML e CSS puro, para negócios, portfólio, casamento e celular, com código para copiar.",tags:["20 modelos", "HTML/CSS", "Copiar código"],folder:"rodapes-para-site-publicado",img:"",cover:"🦶",bg:"linear-gradient(135deg,#3b0764,#7e22ce 55%,#d8b4fe)"},
 {slug:"tabelas-de-preco-para-site",name:"Tabelas de Preço para Site",cat:"Vitrines",desc:"Vitrine com 12 modelos de planos lado a lado, incluindo mensal ou anual com interruptor funcionando e tabela comparativa.",tags:["12 modelos", "Planos", "Copiar código"],folder:"tabelas-de-preco-para-site-publicado",img:"",cover:"💎",bg:"linear-gradient(135deg,#713f12,#d97706 55%,#fde68a)"},
 {slug:"faq-acordeao-para-site",name:"FAQ Acordeão para Site",cat:"Vitrines",desc:"Vitrine com 18 modelos de perguntas frequentes que abrem e fecham, incluindo 2 sem JavaScript, com código para copiar.",tags:["18 modelos", "Acordeão", "Copiar código"],folder:"faq-acordeao-para-site-publicado",img:"",cover:"❓",bg:"linear-gradient(135deg,#0c4a6e,#0284c7 55%,#7dd3fc)"},
 {slug:"modais-e-avisos-para-site",name:"Modais e Avisos para Site",cat:"Vitrines",desc:"Vitrine com 24 modelos testáveis ao vivo: modais, confirmações, avisos toast, faixas de promoção e carrinho lateral.",tags:["24 modelos", "Testar ao vivo", "Copiar código"],folder:"modais-e-avisos-para-site-publicado",img:"",cover:"🪟",bg:"linear-gradient(135deg,#500724,#db2777 55%,#f9a8d4)"},
 {slug:"carrosseis-para-site",name:"Carrosséis para Site",cat:"Vitrines",desc:"Vitrine com 12 carrosséis ao vivo — clássico, automático, fade, zoom, produtos, depoimentos, miniaturas e 3D coverflow.",tags:["12 modelos", "Automático", "Copiar código"],folder:"carrosseis-para-site-publicado",img:"",cover:"🎠",bg:"linear-gradient(135deg,#172554,#4f46e5 55%,#a5b4fc)"},
 {slug:"sombras-css-para-site",name:"Sombras CSS para Site",cat:"Vitrines",desc:"Vitrine com 36 sombras ao vivo em 6 categorias e gerador de sombra com controles, gerando o CSS na hora para copiar.",tags:["36 modelos", "Gerador", "Copiar CSS"],folder:"sombras-css-para-site-publicado",img:"",cover:"🌫️",bg:"linear-gradient(135deg,#18181b,#52525b 55%,#d4d4d8)"},
 {slug:"fontes-para-site",name:"Fontes para Site",cat:"Vitrines",desc:"Vitrine com 33 combinações de fonte de título e texto do Google Fonts, com prévia ao vivo e código de importação pronto.",tags:["33 combinações", "Google Fonts", "Copiar código"],folder:"fontes-para-site-publicado",img:"",cover:"Aa",bg:"linear-gradient(135deg,#431407,#ea580c 55%,#fdba74)"},
 {slug:"fundos-animados-para-site",name:"Fundos Animados para Site",cat:"Vitrines",desc:"Vitrine com 25 fundos animados em HTML e CSS puro: degradês, bolhas, partículas, ondas, neon e geométricos.",tags:["25 modelos", "Animação CSS", "Copiar código"],folder:"fundos-animados-para-site-publicado",img:"",cover:"🌊",bg:"linear-gradient(135deg,#082f49,#0891b2 50%,#22d3ee 80%,#a5f3fc)"},
 {slug:"efeitos-de-texto-para-site",name:"Efeitos de Texto para Site",cat:"Vitrines",desc:"Vitrine com 26 efeitos de texto ao vivo em 6 categorias, com campo de teste que atualiza todas as prévias.",tags:["26 modelos", "Texto ao vivo", "Copiar código"],folder:"efeitos-de-texto-para-site-publicado",img:"",cover:"✍️",bg:"linear-gradient(135deg,#4a044e,#a21caf 55%,#f0abfc)"},
 {slug:"animacoes-de-entrada-para-site",name:"Animações de Entrada para Site",cat:"Vitrines",desc:"Vitrine com 30 animações de entrada ao rolar a página ou ao carregar, com duração ajustável e código para copiar.",tags:["30 modelos", "Ao rolar", "Copiar código"],folder:"animacoes-de-entrada-para-site-publicado",img:"",cover:"🚀",bg:"linear-gradient(135deg,#052e16,#16a34a 55%,#86efac)"},
 {slug:"efeitos-em-foto-para-site",name:"Efeitos em Foto para Site",cat:"Vitrines",desc:"Vitrine com 25 efeitos em foto em HTML e CSS puro, com fotos de exemplo e opção de testar com uma foto própria.",tags:["25 modelos", "Hover", "Copiar código"],folder:"efeitos-em-foto-para-site-publicado",img:"",cover:"🖼️",bg:"linear-gradient(135deg,#365314,#65a30d 55%,#bef264)"},
 {slug:"scrollbar-e-cursor-para-site",name:"Scrollbar e Cursor para Site",cat:"Vitrines",desc:"Vitrine com 18 barras de rolagem estilizadas e 18 cursores personalizados, com geradores ao vivo e CSS para copiar.",tags:["18 + 18 modelos", "Geradores", "Copiar CSS"],folder:"scrollbar-e-cursor-para-site-publicado",img:"",cover:"🖱️",bg:"linear-gradient(135deg,#1c1917,#78716c 55%,#e7e5e4)"},
 {slug:"setas-e-simbolos-para-site",name:"Setas e Símbolos para Site",cat:"Vitrines",desc:"Vitrine com 513 símbolos em 8 categorias, busca em português e todos os códigos para usar no site prontos para copiar.",tags:["513 símbolos", "HTML/CSS/JS", "Copiar código"],folder:"setas-e-simbolos-para-site-publicado",img:"",cover:"➜",bg:"linear-gradient(135deg,#450a0a,#dc2626 55%,#fca5a5)"},
 {slug:"flexbox-e-grid-interativo",name:"Flexbox e Grid Interativo",cat:"Vitrines",desc:"Página para aprender Flexbox e Grid mexendo nos botões: playgrounds ao vivo, código gerado na hora, 6 exemplos e 6 desafios.",tags:["Playgrounds", "6 desafios", "Aprender CSS"],folder:"flexbox-e-grid-interativo-publicado",img:"",cover:"🧩",bg:"linear-gradient(135deg,#0f172a,#0369a1 55%,#38bdf8)"},
 {slug:"bordas-e-cantos-para-site",name:"Bordas e Cantos para Site",cat:"Vitrines",desc:"Vitrine com 41 modelos de bordas e cantos e montador interativo dos 4 cantos, espessura, estilo e cor gerando o código.",tags:["41 modelos", "Montador", "Copiar CSS"],folder:"bordas-e-cantos-para-site-publicado",img:"",cover:"⬜",bg:"linear-gradient(135deg,#134e4a,#0d9488 55%,#5eead4)"},
 {slug:"micro-animacoes-para-site",name:"Micro-animações para Site",cat:"Vitrines",desc:"Vitrine com 48 micro-animações em loop infinito — loaders, pontinhos pulsando, relógio, sinal, ícones vivos — com busca, seletor de cor e código para copiar.",tags:["48 modelos","Loop infinito","Copiar código"],folder:"micro-animacoes-para-site-publicado",img:"",cover:"✨",bg:"linear-gradient(135deg,#1e1b4b,#6d28d9 55%,#67e8f9)"},
 {slug:"icones-animados-para-site",name:"Ícones Animados para Site",cat:"Vitrines",desc:"Vitrine com 38 ícones SVG animados no clique e no hover, mais 9 toques que fazem o app parecer vivo, com código para copiar.",tags:["38 ícones","Microinterações","Copiar código"],folder:"icones-animados-para-site-publicado",img:"",cover:"💗",bg:"linear-gradient(135deg,#500724,#db2777 55%,#fda4af)"},
 {slug:"texto-dividido-e-liquido-para-site",name:"Texto Dividido e Líquido para Site",cat:"Vitrines",desc:"Vitrine com 20 efeitos de texto só com CSS: título que se parte em duas metades e título que enche de cor varrendo no hover.",tags:["20 modelos","Só CSS","Copiar código"],folder:"texto-dividido-e-liquido-para-site-publicado",img:"",cover:"✂️",bg:"linear-gradient(135deg,#2e1065,#7c3aed 55%,#c4b5fd)"},
 {slug:"numeros-animados-para-site",name:"Números Animados para Site",cat:"Vitrines",desc:"Vitrine com 32 jeitos de animar um número: contadores, dígitos girando estilo caça-níquel, valores em reais e estatísticas de painel.",tags:["32 modelos","Contadores","Copiar código"],folder:"numeros-animados-para-site-publicado",img:"",cover:"🔢",bg:"linear-gradient(135deg,#082f49,#0284c7 55%,#7dd3fc)"},
 {slug:"codigo-de-verificacao-animado-para-site",name:"Código de Verificação Animado para Site",cat:"Vitrines",desc:"Vitrine com 13 telas de código de verificação testáveis: dominós que caem no acerto e travam no erro, confete, check desenhado e mais.",tags:["13 modelos","OTP","Testar ao vivo"],folder:"codigo-de-verificacao-animado-para-site-publicado",img:"",cover:"🎲",bg:"linear-gradient(135deg,#111827,#0f766e 55%,#5eead4)"},
 {slug:"transicoes-entre-telas-para-site",name:"Transições entre Telas para Site",cat:"Vitrines",desc:"Vitrine com 9 transições premium: clica no cartão ou na foto pequena e ela voa crescendo até virar o destaque da próxima tela.",tags:["9 modelos","Elemento compartilhado","Copiar código"],folder:"transicoes-entre-telas-para-site-publicado",img:"",cover:"🪄",bg:"linear-gradient(135deg,#172554,#4338ca 55%,#a5b4fc)"},
 {slug:"abas-animadas-para-site",name:"Abas Animadas para Site",cat:"Vitrines",desc:"Vitrine com 22 menus de abas animados: bolha que desliza, 9 estilos de vidro, barra estilo aplicativo e conteúdo trocando junto.",tags:["22 modelos","Vidro","Copiar código"],folder:"abas-animadas-para-site-publicado",img:"",cover:"🗂️",bg:"linear-gradient(135deg,#0f172a,#475569 55%,#e2e8f0)"},
 {slug:"menus-laterais-para-site",name:"Menus Laterais para Site",cat:"Vitrines",desc:"Vitrine com 12 menus laterais de painel clicáveis: vidro roxo brilhante, vinho elegante, recolhível só para ícones e submenu em acordeão.",tags:["12 modelos","Painel","Copiar código"],folder:"menus-laterais-para-site-publicado",img:"",cover:"📌",bg:"linear-gradient(135deg,#3b0764,#86198f 55%,#f0abfc)"},
 {slug:"botoes-animados-2-para-site",name:"Botões Animados 2 para Site",cat:"Vitrines",desc:"Vitrine com 29 botões animados premium, parte 2: vidro, neon, magnético, líquido e o botão Entrar que foge do mouse.",tags:["29 modelos","Premium","Copiar código"],folder:"botoes-animados-2-para-site-publicado",img:"",cover:"🔘",bg:"linear-gradient(135deg,#312e81,#7c3aed 55%,#f472b6)"},
 {slug:"temas-claro-e-escuro-criativos-para-site",name:"Temas Claro e Escuro Criativos para Site",cat:"Vitrines",desc:"Vitrine com 12 interruptores de tema que mudam a página inteira: sol que vira lua, cortina que desce, círculo que expande do botão.",tags:["12 modelos","Tema claro/escuro","Copiar código"],folder:"temas-claro-e-escuro-criativos-para-site-publicado",img:"",cover:"🌗",bg:"linear-gradient(135deg,#0c4a6e,#f59e0b 55%,#fde68a)"},
 {slug:"convite-alessandra-e-jonathan",name:"Convite Modelo 1 — Creme",cat:"Convites",desc:"Envelope interativo em creme com aquarela do casal na praia ao pôr do sol, contagem regressiva, cerimônia e presentes.",tags:["Envelope","Contagem regressiva","Presentes"],folder:"convite-1-publicado",img:"foto.jpg"},
 {slug:"convite-alessandra-e-jonathan-modelo-animado",name:"Convite Modelo 2 — Animado",cat:"Convites",desc:"Cerimônia dourada ao pôr do sol com envelope animado, alianças, pétalas e pombas até o cartão final.",tags:["Animação","Alianças","Pétalas"],folder:"convite-2-publicado",img:"fundo.webp"},
 {slug:"convite-alessandra-e-jonathan-azul",name:"Convite Modelo 3 — Azul e Dourado",cat:"Convites",desc:"Azul e dourado com envelope interativo, música, carrossel de fotos, contagem regressiva, RSVP e manual do convidado.",tags:["Música","RSVP","Manual do convidado"],folder:"convite-3-azul-publicado",img:"foto.jpg"},
 {slug:"convite-alessandra-e-jonathan-verde-oliva",name:"Convite Modelo 4 — Verde Oliva",cat:"Convites",desc:"Branco e verde-oliva com música, envelope, foto do casal, cerimônia e recepção, manual do convidado e Pix.",tags:["Música","Recepção","Pix"],folder:"convite-4-verde-oliva-publicado",img:"foto.jpg"},
 {slug:"convite-alessandra-e-jonathan-igreja",name:"Convite Modelo 5 — Igreja que Abre",cat:"Convites",desc:"A igrejinha branca abre como livro pop-up, com capa personalizada, paleta de cores dos trajes, RSVP e caixinha das alianças.",tags:["Pop-up","Paleta de trajes","RSVP"],folder:"convite-5-igreja-publicado",img:"igreja.webp"},
 {slug:"convite-alessandra-e-jonathan-capela",name:"Convite Modelo 6 — Capela Cine 3D",cat:"Convites",desc:"Porta da capela creme com flores azuis que abre e revela o casal, calendário com a data, presentes, RSVP e álbum.",tags:["3D","Álbum","RSVP"],folder:"convite-6-capela-publicado",img:"capela.webp"},
 {slug:"convite-alessandra-e-jonathan-verde-luxo",name:"Convite Modelo 7 — Verde Luxo",cat:"Convites",desc:"Verde escuro de luxo com capa floral em relevo, coração de raspadinha que revela a data, programa e RSVP.",tags:["Raspadinha","Programa","RSVP"],folder:"convite-7-verde-luxo-publicado",img:"capa.webp"},
 {slug:"convite-alessandra-e-jonathan-lirios",name:"Convite Modelo 8 — Lírios",cat:"Convites",desc:"Creme e dourado com lírios brancos: botões abrem presentes, traje, galeria, RSVP com acompanhantes e localização.",tags:["Galeria","Acompanhantes","Localização"],folder:"convite-8-lirios-publicado",img:"envelope.webp"},
 {slug:"convite-alessandra-e-jonathan-marfim",name:"Convite Modelo 9 — Marfim",cat:"Convites",desc:"Editorial marfim romântico: porta que abre para pétalas de rosa, linha do tempo do dia, detalhes e QR Code de RSVP.",tags:["Editorial","Linha do tempo","QR Code"],folder:"convite-9-marfim-publicado",img:"foto.webp"},
 {slug:"convite-alessandra-e-jonathan-cinematografico",name:"Convite Modelo 10 — Cinematográfico",cat:"Convites",desc:"Porta dupla creme e dourada abrindo para a luz, corredor de rosas, nomes na coroa de rosas brancas, contagem e RSVP.",tags:["Cinematográfico","Contagem regressiva","RSVP"],folder:"convite-10-cinematografico-publicado",img:"porta.webp"}
];
var PUBLIC_LINKS = {
 "micro-animacoes-para-site":"https://jhonaclima-sketch.github.io/micro-animacoes-para-site/",
 "icones-animados-para-site":"https://jhonaclima-sketch.github.io/icones-animados-para-site/",
 "texto-dividido-e-liquido-para-site":"https://jhonaclima-sketch.github.io/texto-dividido-e-liquido-para-site/",
 "numeros-animados-para-site":"https://jhonaclima-sketch.github.io/numeros-animados-para-site/",
 "codigo-de-verificacao-animado-para-site":"https://jhonaclima-sketch.github.io/codigo-de-verificacao-animado-para-site/",
 "transicoes-entre-telas-para-site":"https://jhonaclima-sketch.github.io/transicoes-entre-telas-para-site/",
 "abas-animadas-para-site":"https://jhonaclima-sketch.github.io/abas-animadas-para-site/",
 "menus-laterais-para-site":"https://jhonaclima-sketch.github.io/menus-laterais-para-site/",
 "botoes-animados-2-para-site":"https://jhonaclima-sketch.github.io/botoes-animados-2-para-site/",
 "temas-claro-e-escuro-criativos-para-site":"https://jhonaclima-sketch.github.io/temas-claro-e-escuro-criativos-para-site/",
 "login-aurora-boreal":"https://jhonaclima-sketch.github.io/login-aurora-boreal/",
 "feliz-ano-novo-2027":"https://jhonaclima-sketch.github.io/feliz-ano-novo-2027/",
 "arvore-de-natal-3d":"https://jhonaclima-sketch.github.io/arvore-de-natal-3d/",
 "calculadora-forro-drywall":"https://jhonaclima-sketch.github.io/calculadora-forro-drywall/",
 "botoes-animados-para-site":"https://jhonaclima-sketch.github.io/botoes-animados-para-site/",
 "cores-e-degrades-para-site":"https://jhonaclima-sketch.github.io/cores-e-degrades-para-site/",
 "icones-svg-para-site":"https://jhonaclima-sketch.github.io/icones-svg-para-site/",
 "cards-para-site":"https://jhonaclima-sketch.github.io/cards-para-site/",
 "menus-para-site":"https://jhonaclima-sketch.github.io/menus-para-site/",
 "formularios-para-site":"https://jhonaclima-sketch.github.io/formularios-para-site/",
 "rodapes-para-site":"https://jhonaclima-sketch.github.io/rodapes-para-site/",
 "tabelas-de-preco-para-site":"https://jhonaclima-sketch.github.io/tabelas-de-preco-para-site/",
 "faq-acordeao-para-site":"https://jhonaclima-sketch.github.io/faq-acordeao-para-site/",
 "modais-e-avisos-para-site":"https://jhonaclima-sketch.github.io/modais-e-avisos-para-site/",
 "carrosseis-para-site":"https://jhonaclima-sketch.github.io/carrosseis-para-site/",
 "sombras-css-para-site":"https://jhonaclima-sketch.github.io/sombras-css-para-site/",
 "fontes-para-site":"https://jhonaclima-sketch.github.io/fontes-para-site/",
 "fundos-animados-para-site":"https://jhonaclima-sketch.github.io/fundos-animados-para-site/",
 "efeitos-de-texto-para-site":"https://jhonaclima-sketch.github.io/efeitos-de-texto-para-site/",
 "animacoes-de-entrada-para-site":"https://jhonaclima-sketch.github.io/animacoes-de-entrada-para-site/",
 "efeitos-em-foto-para-site":"https://jhonaclima-sketch.github.io/efeitos-em-foto-para-site/",
 "scrollbar-e-cursor-para-site":"https://jhonaclima-sketch.github.io/scrollbar-e-cursor-para-site/",
 "setas-e-simbolos-para-site":"https://jhonaclima-sketch.github.io/setas-e-simbolos-para-site/",
 "flexbox-e-grid-interativo":"https://jhonaclima-sketch.github.io/flexbox-e-grid-interativo/",
 "bordas-e-cantos-para-site":"https://jhonaclima-sketch.github.io/bordas-e-cantos-para-site/",
 "painel-administrativo":"https://jhonaclima-sketch.github.io/painel-administrativo/",
 "painel-administrativo-2":"https://jhonaclima-sketch.github.io/painel-administrativo-2/",
 "essencia-psi-alessandra-bernardes":"https://jhonaclima-sketch.github.io/essencia-psi-alessandra-bernardes/",
 "botoes-switch-animados":"https://jhonaclima-sketch.github.io/botoes-switch-animados/",
 "loaders-css-animados":"https://jhonaclima-sketch.github.io/loaders-css-animados/",
 "emojis-e-codigos-para-site":"https://jhonaclima-sketch.github.io/emojis-e-codigos-para-site/",
 "fornello-pizzaria":"https://jhonaclima-sketch.github.io/fornello-pizzaria/",
 "lumina-clinica-de-estetica":"https://jhonaclima-sketch.github.io/lumina-clinica/",
 "conto-culinario-restaurante":"https://jhonaclima-sketch.github.io/conto-culinario/",
 "skincare-interativo":"https://jhonaclima-sketch.github.io/skincare-interativo/",
 "litho-arquitetura":"https://jhonaclima-sketch.github.io/litho-arquitetura/",
 "simulador-cdi":"https://jhonaclima-sketch.github.io/simulador-cdi/",
 "login-interativo":"https://jhonaclima-sketch.github.io/login-interativo/",
 "afterhours-barbearia":"https://muse.ai/s/afterhours-barbearia-mxk6txvxuhxfhxjq/o86pKNPq66Ek6GoUUXSHqaeI4WUKPaDOHQUvaq17Gao",
 "alessandra-bernardes-psicologia":"https://muse.ai/s/alessandra-bernardes-psicologia-xgc6txvxue3vis/7Azio1mcyhzObW2hFfxgl6z2mdK-zD4OZYPRFUqgGi0",
 "alessandra-bernardes-psicologia-modelo-2":"https://muse.ai/s/alessandra-bernardes-11d96bf6-lr6txvxu5xi0xfl/zH_wuY1gAsSjbp5EN8hC_mUcp2tCyzQX_Eo4gyiAOwk",
 "atlas-ortopedia":"https://muse.ai/s/atlas-ortopedia-ixl6txvxtexhdxu0/mZIVyYQkfOyUSjhf_Be8FApnPntKDyyzcsGuwuS2o8Y",
 "aura-moda-luxo":"https://muse.ai/s/aura-moda-luxo-xgxu6txvxyxaxl5xv2/AHT_j-OmdIm139wauYqo8ENoxvXAe_ty5d9iYa4MkaQ",
 "blade-e-crown-barbearia":"https://muse.ai/s/blade-e-crown-barbearia-oc6txvxuqexlvxy/qrhsKew_8NDljL2_bAq1CRFIyhO0ychayGp2eBOXW48",
 "cafeteria-parallax":"https://muse.ai/s/cafeteria-parallax-xfxe6txcxdmk97xr/RwP0aLvL6vBAgmn87KtphFbvGCFCeyLmXU_zOCllCss",
 "carzone-concessionaria":"https://muse.ai/s/carzone-concessionaria-qs6txvxtvxqbt6/3S_O8kl6lKLZx-CMtLHvhqS28P5wKQq_8-vVV9kbjwg",
 "convite-alessandra-e-jonathan":"https://muse.ai/s/convite-alessandra-e-jonathan-cd6txvxu1xsf4xw/xRGEhFb9eBN3vou8EAHRQnezBjCXyEXF0D5U8idpKTo",
 "convite-alessandra-e-jonathan-azul":"https://muse.ai/s/convite-alessandra-e-jonathan-azul-xhxu6sxrp5rpxzxp/zgYdDCowIDa-G2PnKg9eSDJLGH7qR43Upuu_mq2ZaRw",
 "convite-alessandra-e-jonathan-capela":"https://muse.ai/s/convite-alessandra-e-jonathan-capela-xbxe6sxrxhbvovxv/joC2SLcmoEpFgk7CqHOgAedwVIJo9a1pR214rLez7GE",
 "convite-alessandra-e-jonathan-cinematografico":"https://muse.ai/s/convite-alessandra-e-jonathan-92571e1b-oxz6txcqxohjexs/_BfDBDkbwiVN5S_PWdPPzWLjrFCqpVsnZdFW_v4tv7o",
 "convite-alessandra-e-jonathan-igreja":"https://muse.ai/s/convite-alessandra-e-jonathan-igreja-rb6sxrxbx0xoxtuxv/VVm8ZjHeTklIjA9wTzdK_v24sk_bCA_i-zccrnxyzNo",
 "convite-alessandra-e-jonathan-lirios":"https://muse.ai/s/convite-alessandra-e-jonathan-lirios-xtxb6txcmxfxmxrcxj/_VC3IQ6oOQhOlcEglROmBYwgzeAKvGi1bCscc3pJtgA",
 "convite-alessandra-e-jonathan-marfim":"https://muse.ai/s/convite-alessandra-e-jonathan-marfim-oxt6sxwxipxtxhhxm/BFjzAGDEeAwg2Vjgy0rW7iWufWxNijoysimmQBF3BLU",
 "convite-alessandra-e-jonathan-modelo-animado":"https://muse.ai/s/convite-alessandra-e-jonathan-0f9ad3ed-xnr6txvxulxx1xcxh/uSp8fEdRjvzOalp80iEc9Cp0RFaf7Qkikpo0Hz5faYo",
 "convite-alessandra-e-jonathan-verde-luxo":"https://muse.ai/s/convite-alessandra-e-jonathan-c4a727ca-kz6sxuxibuxb4xc/msYgJvmQucG7_LfF4yxc7K-b3FfJc2wRnczTBJKAGY8",
 "convite-alessandra-e-jonathan-verde-oliva":"https://muse.ai/s/convite-alessandra-e-jonathan-a052caaa-xuf6sxrxzjuuxds/dIrmuR0EMG1aD6cDLgo1PzERVLuQOjHq4XoyTJui7mI",
 "ember-brasa-kebab":"https://muse.ai/s/ember-brasa-kebab-xzc6txcxoczoxdxb/UZ2kteVZllY702jRdsqAiHh6y0RZFShSlYcz27cBFIE",
 "good-dog-banho-e-tosa":"https://muse.ai/s/good-dog-banho-e-tosa-exv6txvxyndxuxmxu/iWA8kk2VooaoTBmOIo6RCQNd7qZxWg9KmQ49JoNtFHs",
 "kickx-tenis":"https://muse.ai/s/kickx-tenis-tn6txvxixvxbxxxlh/hMOxUQUEU_Ug1YuvrHJ4TXeGtFda2tkCWvGKqMFuYck",
 "next-chapter-mudancas":"https://muse.ai/s/next-chapter-mudancas-yxl6txvxt3xrxsxb6/cJH0GDUkcwPCg0l-hVBY0e7MWgd8NhW3YvbbYHs5v4c",
 "ninja-sushi":"https://muse.ai/s/ninja-sushi-xic6txvxuxlxts7xm/Y8C6q41XazBLExN5A_qRf0cLGJU4mbzaVVXUWY6j6Zc",
 "pip-e-paw-pet-shop":"https://muse.ai/s/pip-e-paw-pet-shop-os6txvxsxy0exdxm/MQDB4SqzgUorR-DmUpG-aL1lI8HlQoasPMzEub7kegg",
 "puresmile-clinica-odontologica":"https://muse.ai/s/puresmile-clinica-odontologica-ixu6txvxjpxc90c/wcnOZ_1iBxhd3a_-ZLtx9fa_eHrz2NdnTrbnyYopTS8",
 "purevita-organicos":"https://muse.ai/s/purevita-organicos-ys6txvxtqqvxoxe/kyvSjH8SL2eBoiP1qAox_EazOqYFvZa00fmV-mVX5r4",
 "roadster-carros-de-luxo":"https://muse.ai/s/roadster-carros-de-luxo-xad6txvxtcrmnxe/_4udw427dhOhOC4reFXCIrk-9OrLPPHiIyoSKaALqaA",
 "seis-irmaos-burger":"https://muse.ai/s/seis-irmaos-burger-xmz6txcxjj9xmxwxs/addP9MunTr4KGHQOoNY4AKa6McCwmEgVYQIIAFgo1E8",
 "skincare-premium":"https://muse.ai/s/skincare-premium-xsxl6txvxsxqkxhsxy/jvdhDWgonw7VwBsVkXx2KAimQSAw6VlC9X7LaE3Xtsg"
};
var SKILLS = [
 {name:"HTML & CSS",pct:90,note:"estrutura, layout e animação"},
 {name:"JavaScript",pct:82,note:"filtros, carrinhos e simuladores"},
 {name:"Design responsivo",pct:88,note:"celular primeiro, desktop junto"},
 {name:"Python",pct:70,note:"lógica e coleções · SENAI"},
 {name:"Node.js",pct:55,note:"em estudo · trilha full stack"}
];

function esc(s){return s.replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function norm(s){return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")}

/* marquee */
(function(){
  var names = PROJECTS.map(function(p){return p.name}).join(" <b>✦</b> ") + " <b>✦</b> ";
  document.getElementById("marquee").innerHTML = names + names;
})();

/* filters + grid */
var activeCat = "Todos", query = "";
var filtersEl = document.getElementById("filters");
CATS.forEach(function(cat){
  var n = cat==="Todos" ? PROJECTS.filter(function(p){return p.cat!=="Vitrines"}).length : PROJECTS.filter(function(p){return p.cat===cat}).length;
  var b = document.createElement("button");
  b.className = "chip"; b.type = "button";
  b.setAttribute("aria-pressed", cat===activeCat ? "true" : "false");
  b.innerHTML = esc(cat) + '<span class="n">' + n + "</span>";
  b.addEventListener("click", function(){
    activeCat = cat;
    filtersEl.querySelectorAll(".chip").forEach(function(c){c.setAttribute("aria-pressed","false")});
    b.setAttribute("aria-pressed","true");
    render();
  });
  filtersEl.insertBefore(b, filtersEl.querySelector(".search"));
});
document.getElementById("search").addEventListener("input", function(e){ query = norm(e.target.value.trim()); render(); });

function cardHTML(p){
  var url = PUBLIC_LINKS[p.slug];
  var cover = p.img
    ? '<img src="../' + p.folder + '/' + p.img + '" alt="Capa do projeto ' + esc(p.name) + '" loading="lazy" width="960" height="640">'
    : '<span style="display:grid;place-items:center;width:100%;height:100%;font-size:88px;background:' + p.bg + '" role="img" aria-label="Capa do projeto ' + esc(p.name) + '">' + p.cover + '</span>';
  var mediaInner = cover +
    '<span class="card-cat">' + esc(p.cat) + '</span>' +
    (url ? '<span class="card-open" aria-hidden="true">↗</span>' : '');
  var media = url
    ? '<a class="card-media" href="' + url + '" target="_blank" rel="noopener" aria-label="Abrir ' + esc(p.name) + '">' + mediaInner + '</a>'
    : '<div class="card-media">' + mediaInner + '</div>';
  var title = url
    ? '<h3><a href="' + url + '" target="_blank" rel="noopener">' + esc(p.name) + '</a></h3>'
    : '<h3>' + esc(p.name) + '</h3>';
  var action = url
    ? '<a class="open-link" href="' + url + '" target="_blank" rel="noopener">Abrir projeto ↗</a>'
    : '<span class="open-link soon" aria-disabled="true">Em breve</span>';
  return '<article class="card">' + media +
    '<div class="card-body">' + title +
    '<p>' + esc(p.desc) + '</p>' +
    '<div class="tags">' + p.tags.map(function(t){return '<span class="tag">' + esc(t) + '</span>'}).join("") + '</div>' +
    '<div class="card-foot">' + action +
    '<span class="folder" title="Pasta dos arquivos no VS Code">' + esc(p.folder) + '</span></div></div></article>';
}
function render(){
  var list = PROJECTS.filter(function(p){
    if (p.cat === "Vitrines") return false;
    if (activeCat !== "Todos" && p.cat !== activeCat) return false;
    if (query && norm(p.name + " " + p.cat + " " + p.desc + " " + p.tags.join(" ")).indexOf(query) === -1) return false;
    return true;
  });
  document.getElementById("grid").innerHTML = list.map(cardHTML).join("");
  document.getElementById("empty").hidden = list.length > 0;
  document.getElementById("countLine").innerHTML =
    "Mostrando <b>" + list.length + "</b> de <b>" + PROJECTS.filter(function(p){return p.cat!=="Vitrines"}).length + "</b> projetos" +
    (activeCat !== "Todos" ? " em <b>" + esc(activeCat) + "</b>" : "") +
    (query ? " para a busca atual" : "") + ". Toque num card para abrir o site.";
}
render();

/* vitrines: seção própria com os 34 cards */
document.getElementById("vitrinesGrid").innerHTML =
  PROJECTS.filter(function(p){return p.cat==="Vitrines"}).map(cardHTML).join("");

/* skills */
document.getElementById("skills").innerHTML = SKILLS.map(function(s){
  return '<div class="skill"><div class="skill-head">' + esc(s.name) + '<span>' + esc(s.note) + '</span></div>' +
    '<div class="bar"><i data-pct="' + s.pct + '"></i></div></div>';
}).join("");
var bars = document.querySelectorAll(".bar i");
if ("IntersectionObserver" in window) {
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){ if (en.isIntersecting) { en.target.style.width = en.target.dataset.pct + "%"; io.unobserve(en.target); } });
  }, {threshold:.4});
  bars.forEach(function(b){ io.observe(b); });
} else { bars.forEach(function(b){ b.style.width = b.dataset.pct + "%"; }); }

/* brief builder */
var refSel = document.getElementById("fRef");
PROJECTS.forEach(function(p){
  var o = document.createElement("option"); o.value = p.name; o.textContent = p.name; refSel.appendChild(o);
});
function briefText(){
  var tipo = document.getElementById("fTipo").value;
  var nome = document.getElementById("fNome").value.trim();
  var ref = refSel.value;
  var ideia = document.getElementById("fIdeia").value.trim();
  var lines = ["Olá, Jonathan! Vi seu portfólio e quero pedir um projeto.", ""];
  lines.push("Tipo: " + tipo);
  if (nome) lines.push("Nome: " + nome);
  if (ref) lines.push("Projeto que curti: " + ref);
  if (ideia) lines.push("Minha ideia: " + ideia);
  lines.push("", "Podemos conversar sobre prazo e valor?");
  return lines.join("\n");
}
function updatePreview(){ document.getElementById("previewText").textContent = briefText(); }
["fTipo","fNome","fRef","fIdeia"].forEach(function(id){
  document.getElementById(id).addEventListener("input", updatePreview);
  document.getElementById(id).addEventListener("change", updatePreview);
});
updatePreview();
document.getElementById("copyBtn").addEventListener("click", function(){
  var note = document.getElementById("copyNote");
  function done(){ note.textContent = "Mensagem copiada ✓ Agora é só colar na conversa com o Jonathan."; }
  function fail(){ note.textContent = "Não consegui copiar automaticamente — selecione o texto acima e copie manualmente."; }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(briefText()).then(done, fail);
  } else {
    var ta = document.createElement("textarea");
    ta.value = briefText(); ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy") ? done() : fail(); } catch(e){ fail(); }
    document.body.removeChild(ta);
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
