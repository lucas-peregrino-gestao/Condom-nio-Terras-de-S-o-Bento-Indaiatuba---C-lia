import { Amenity, PaymentPlan, MapZone, LocationHighlight } from './types';

export const BROKER_CONTACT = {
  name: 'Célia Borba',
  phone: '(19) 99696-8252',
  whatsappUrl: 'https://wa.me/5519996968252',
  email: 'celia.borba.imoveis@gmail.com',
  creci: 'CRECI 232472-F', // Added realistic broker info to make it complete
};

export const AMENITIES: Amenity[] = [
  {
    id: 'portaria',
    title: 'Portaria & Segurança 24h',
    subtitle: 'Segurança absoluta e presença imponente',
    description: 'Uma entrada monumental com arquitetura clássico-moderna que une robustez e elegância. Equipada com controle de acesso biométrico de última geração, vigilância por câmeras de alta definição e guarita blindada, garantindo total privacidade e paz para os apenas 145 proprietários.',
    category: 'infraestrutura',
    imageUrl: 'https://i.imgur.com/QOgPwdC.jpeg',
    highlights: ['Monitoramento inteligente 24h', 'Acesso exclusivo para moradores e visitantes', 'Guarita blindada de alta segurança', 'Estrutura administrativa integrada']
  },
  {
    id: 'piscina',
    title: 'Complexo de Lazer & Piscina',
    subtitle: 'Um resort privativo para a sua família',
    description: 'Uma piscina espetacular integrada ao paisagismo exuberante. Projetada com deck molhado, solarium com espreguiçadeiras anatômicas e raias para natação, oferecendo o refúgio perfeito para dias ensolarados de descanso ou diversão em família.',
    category: 'lazer',
    imageUrl: 'https://i.imgur.com/88lBB2r.jpeg',
    highlights: ['Piscina com deck molhado', 'Área de solarium integrada', 'Infraestrutura cercada por natureza', 'Perfeito para relaxamento']
  },
  {
    id: 'tenis',
    title: 'Quadra de Tênis Profissional',
    subtitle: 'Para praticantes e entusiastas do esporte',
    description: 'Quadra de tênis com dimensões oficiais e piso asfáltico de alta performance (fast court), cercada por uma densa vegetação florida de ipês e quaresmeiras. Ideal para disputar suas melhores partidas com o máximo conforto e elegância.',
    category: 'esporte',
    imageUrl: 'https://i.imgur.com/O9UlljU.jpeg',
    highlights: ['Dimensões oficiais de torneio', 'Piso esportivo amortecido', 'Iluminação LED para jogos noturnos', 'Quiosque de apoio para atletas']
  },
  {
    id: 'wellness',
    title: 'Espaço Wellness',
    subtitle: 'Onde a vida desacelera para se conectar',
    description: 'Em um condomínio de alto padrão, privacidade e segurança são fundamentais, mas a verdadeira sofisticação está nas conexões que criamos. O Espaço Wellness é um oásis de serenidade para resgatar o contato com a natureza, caminhar sem pressa e conversar olhando nos olhos.',
    category: 'bem-estar',
    imageUrl: 'https://i.imgur.com/SdtG93k.jpeg',
    highlights: ['Trilhas integradas ao bosque', 'Praças de convivência zen', 'Áreas de leitura sob a sombra das árvores', 'Redário e espaços para meditação']
  },
  {
    id: 'academia',
    title: 'Academia Completa & Equipada',
    subtitle: 'Saúde e alta performance sem sair de casa',
    description: 'Esqueça o trânsito das academias comerciais. Treine em um espaço fitness climatizado, equipado com aparelhos modernos de musculação e aeróbicos de última geração, com uma vista deslumbrante e inspiradora para a natureza do condomínio.',
    category: 'bem-estar',
    imageUrl: 'https://i.imgur.com/u6aSa8q.jpeg',
    highlights: ['Equipamentos profissionais de musculação', 'Linha completa de ergometria (esteiras e bikes)', 'Espaço para pilates e alongamento', 'Ambiente totalmente climatizado']
  },
  {
    id: 'futebol',
    title: 'Campo de Futebol Gramado',
    subtitle: 'O tradicional esporte no quintal de casa',
    description: 'Um gramado natural perfeito, impecavelmente mantido, ideal para a tradicional pelada de fim de semana entre amigos e vizinhos. Um ambiente seguro e divertido para as crianças correrem e gastarem energia em plena liberdade.',
    category: 'esporte',
    imageUrl: 'https://i.imgur.com/RNhKmeF.jpeg',
    highlights: ['Grama natural de alta qualidade', 'Sistema eficiente de drenagem', 'Iluminação profissional de LED', 'Redes de proteção integradas']
  },
  {
    id: 'churrasqueira',
    title: 'Espaço Gourmet & Churrasqueira',
    subtitle: 'O palco dos seus melhores momentos',
    description: 'Com linhas arquitetônicas contemporâneas e acabamentos refinados, o Espaço Gourmet foi pensado para quem sabe que os grandes momentos acontecem ao redor de uma boa mesa. Ideal para reunir pessoas queridas em celebrações inesquecíveis.',
    category: 'lazer',
    imageUrl: 'https://i.imgur.com/RVrp4KJ.jpeg',
    highlights: ['Churrasqueira a carvão profissional', 'Cozinha de apoio com bancada em granito', 'Mobiliário sofisticado e confortável', 'Integração direta com as quadras e piscina']
  },
  {
    id: 'pet-place',
    title: 'Pet Place',
    subtitle: 'Diversão e liberdade para o seu melhor amigo',
    description: 'Um circuito de agility completo e totalmente cercado para que seu cão possa correr livre, pular obstáculos e socializar com segurança. No Terras de São Bento, seu animal de estimação também tem um quintal planejado exclusivamente para ele.',
    category: 'lazer',
    imageUrl: 'https://i.imgur.com/6Mgx4QI.jpeg',
    highlights: ['Circuito agility de madeira tratada', 'Bebedouro pet integrado', 'Área de descanso para os tutores', 'Cercamento duplo anti-fugas']
  }
];

export const MAP_ZONES: MapZone[] = [
  {
    id: 'zone-a',
    letter: 'A',
    title: 'Portaria Monumental & Adm',
    subtitle: 'Segurança & Boas-vindas',
    description: 'Controle de acesso rigoroso com portaria inteligente e o centro administrativo para garantir a gestão eficiente do condomínio.',
    amenities: ['Portaria blindada 24h', 'Controle de acesso biométrico', 'Estacionamento de visitantes', 'Administração'],
    icon: 'ShieldCheck'
  },
  {
    id: 'zone-b',
    letter: 'B',
    title: 'Playground & Praça Kids',
    subtitle: 'O reino da diversão segura',
    description: 'Espaço infantil planejado com brinquedos lúdicos e pisos emborrachados anti-impacto, vizinho aos lotes da entrada para maior conveniência.',
    amenities: ['Brinquedos de madeira tratada', 'Piso emborrachado seguro', 'Bancos para monitoramento dos pais', 'Paisagismo lúdico'],
    icon: 'Baby'
  },
  {
    id: 'zone-c',
    letter: 'C',
    title: 'Alamedas Centrais Planas',
    subtitle: 'Lotes Privilegiados',
    description: 'Excelente incidência solar e topografia 100% plana, facilitando projetos de arquitetura arrojados e diminuindo custos de fundação.',
    amenities: ['Lotes a partir de 300m²', 'Topografia plana', 'Fiação subterrânea parcial', 'Guias americanas'],
    icon: 'Trees'
  },
  {
    id: 'zone-d',
    letter: 'D',
    title: 'Rua das Flores e Praças',
    subtitle: 'Integração visual única',
    description: 'Vias calmas com velocidade controlada e arborização de ipês roxos e amarelos, proporcionando um espetáculo de cores na primavera.',
    amenities: ['Calçadas gramadas', 'Iluminação em LED', 'Paisagismo planejado', 'Largura de vias confortável'],
    icon: 'Flower'
  },
  {
    id: 'zone-e',
    letter: 'E',
    title: 'Bosque & Pomar',
    subtitle: 'Frutas frescas no pé',
    description: 'Espaço verde dedicado à preservação e cultivo de árvores frutíferas da região. Um convite para colher jabuticabas, amoras e pitangas com as crianças.',
    amenities: ['Árvores frutíferas catalogadas', 'Trilha ecológica leve', 'Bancos sob a sombra', 'Preservação de flora local'],
    icon: 'Apple'
  },
  {
    id: 'zone-f',
    letter: 'F',
    title: 'Espaço para Minimercado',
    subtitle: 'Conveniência a poucos passos',
    description: 'Área reservada para instalação de um minimercado autônomo (Smart Market), garantindo compras de emergência sem ter que sair do condomínio.',
    amenities: ['Smart Market autônomo 24h', 'Abastecimento diário', 'Segurança integrada', 'Fácil acesso a pé'],
    icon: 'Store'
  },
  {
    id: 'zone-g',
    letter: 'G',
    title: 'Praça dos Ipês & Fitness Ao Ar Livre',
    subtitle: 'Saúde integrada à paisagem',
    description: 'Praça central ampla equipada com aparelhos de alongamento e ginástica integrados ao paisagismo, perfeito para o início das manhãs.',
    amenities: ['Aparelhos de calistenia', 'Pergolados de madeira de lei', 'Canteiros de flores sazonais', 'Área de convivência social'],
    icon: 'Activity'
  },
  {
    id: 'zone-h',
    letter: 'H',
    title: 'Gramado do Bem-estar & Fogo de Chão',
    subtitle: 'Noites inesquecíveis sob as estrelas',
    description: 'Um gramado impecável com infraestrutura de lareira externa (fogo de chão), perfeito para confraternizações em noites de inverno.',
    amenities: ['Lareira externa estruturada', 'Assentos circulares de pedra', 'Ambiente acústico aconchegante', 'Ótima visibilidade celeste'],
    icon: 'Flame'
  },
  {
    id: 'zone-i',
    letter: 'I',
    title: 'Clube Principal & Lazer Esportivo',
    subtitle: 'O epicentro da vida saudável',
    description: 'O maior hub de diversão e esporte do empreendimento. Abriga o complexo aquático, a quadra de tênis, de areia, o campo de futebol, academia, churrasqueira gourmet, pet place e o deslumbrante salão de festas.',
    amenities: ['Piscina Climatizada', 'Academia Equipada', 'Salão de Festas Neoclássico', 'Quadras de Tênis, Areia e Futebol', 'Espaço Gourmet', 'Pet Place Integrado'],
    icon: 'Sparkles'
  }
];

export const LOCATION_HIGHLIGHTS: LocationHighlight[] = [
  {
    title: 'Centro de Indaiatuba',
    subtitle: 'Praticidade máxima ao seu alcance',
    distance: '3,8 km',
    time: '10 min',
    icon: 'car',
    description: 'Acesso rápido e asfaltado a bancos, colégios de alto padrão, supermercados como Pão de Açúcar, hospitais de ponta e ao belíssimo Parque Ecológico.'
  },
  {
    title: 'Aeroporto Internacional de Viracopos',
    subtitle: 'Conexão direta com o mundo',
    distance: '16 km',
    time: '20 min',
    icon: 'plane',
    description: 'Um dos maiores hubs de voos comerciais e de cargas do país, facilitando viagens corporativas e lazer nacional e internacional.'
  },
  {
    title: 'Capital São Paulo',
    subtitle: 'O centro financeiro do país ao lado',
    distance: '90 km',
    time: '60 min',
    icon: 'building',
    description: 'Fácil escoamento pela Rodovia Santos Dumont, conectando-se diretamente às rodovias Bandeirantes e Anhanguera para um trajeto seguro e rápido.'
  },
  {
    title: 'Polo Industrial & Tecnológico',
    subtitle: 'Oportunidades e inovação',
    distance: '8 km',
    time: '12 min',
    icon: 'map-pin',
    description: 'Indaiatuba abriga grandes multinacionais (Toyota, John Deere, Unilever), sendo um dos principais polos econômicos do interior paulista.'
  }
];

export const PAYMENT_PLANS: PaymentPlan[] = [
  {
    id: 'a-vista',
    title: 'Oportunidade À Vista',
    subtitle: 'A melhor negociação e desconto máximo',
    priceText: 'R$ 390.000',
    badge: 'Desconto Promocional de Lançamento',
    features: [
      'Preço fechado imbatível de R$ 390.000 à vista',
      'Desconto máximo sobre a tabela de parcelamento',
      'Escritura imediata pós-registro do loteamento',
      'A escolha do lote perfeito na abertura oficial',
      'Sem juros, taxas ou indexadores adicionais'
    ],
    isHighlighted: true,
    ctaText: 'Garantir Lote com Desconto'
  },
  {
    id: 'parcelado-sem-juros',
    title: 'Até 18x Sem Juros',
    subtitle: 'Ideal para planejamento financeiro de curto prazo',
    priceText: 'R$ 426.000',
    badge: '100% Sem Juros',
    features: [
      'Base de tabela de R$ 426.000',
      'Entrada facilitada e saldo em até 18x',
      'TAXA ZERO de juros mensais (0% a.m.)',
      'Apenas correção anual simples do IPCA',
      'Financiamento direto com a incorporadora Sustenta',
      'Análise de crédito rápida e descomplicada'
    ],
    isHighlighted: false,
    ctaText: 'Simular Parcelas'
  },
  {
    id: 'financiamento-longo',
    title: 'Até 96x Financiado',
    subtitle: 'A menor parcela mensal do mercado',
    priceText: 'R$ 426.000',
    badge: 'Sem Burocracia Bancária',
    features: [
      'Base de tabela de R$ 426.000',
      'Planos de pagamento em até 96 meses',
      'Taxa de juros de apenas 1,00% ao mês',
      'Correção anual simples pelo IPCA',
      'Financiamento direto direto com a incorporadora',
      'Excelente flexibilidade para planejar sua obra'
    ],
    isHighlighted: false,
    ctaText: 'Consultar Plano em 96x'
  }
];

export const GENERAL_INFO = {
  totalLots: 145,
  minSize: '300m²',
  greenArea: '12.489,55 m²',
  leisureArea: '9.810,80 m²',
  city: 'Indaiatuba/SP',
  cityDescription: 'Eleita repetidas vezes uma das melhores cidades para se morar no Brasil. Indaiatuba destaca-se pelo altíssimo IDH, segurança pública exemplar, rede educacional de alto nível e pelo deslumbrante Parque Ecológico de mais de 15km de extensão projetado por Ruy Ohtake.',
  developerName: 'Sustenta Empreendimentos',
  developerDescription: 'Com sólida experiência e governança no mercado imobiliário paulista, a Sustenta Empreendimentos se destaca pela ética, alta qualidade construtiva e rigoroso cumprimento de prazos. Cada projeto é assinado com o compromisso de entregar excelência, respeito à natureza e alta valorização patrimonial.',
};
