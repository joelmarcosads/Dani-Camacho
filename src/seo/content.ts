import { SITE } from './site';

export interface Faq { q: string; a: string }
export interface Section { h2: string; p: string[]; list?: string[] }

export interface ServicePage {
  slug: string;
  name: string;
  serviceType: string;
  title: string;
  description: string;
  h1: string;
  /** Resposta direta (40-60 palavras): usada por snippets, assistentes de voz e IAs. */
  answer: string;
  sections: Section[];
  care: string[];
  faq: Faq[];
  related: string[];
  image: 'daniele' | 'pedras';
  imageAlt: string;
}

export interface Article {
  slug: string;
  title: string;
  /** título da aba/Google (até ~60 caracteres) */
  seoTitle: string;
  description: string;
  h1: string;
  answer: string;
  sections: Section[];
  faq: Faq[];
  related: string[];
  datePublished: string;
}

export const CARE_NOTE =
  'A massoterapia é uma prática complementar de bem-estar e não substitui diagnóstico, tratamento ou acompanhamento médico. Em caso de dor intensa, súbita ou persistente, febre, dormência ou formigamento, procure um médico antes de agendar.';

const scheduleFaq = (service: string): Faq => ({
  q: `Como agendar ${service} em Itaboraí?`,
  a: `O agendamento é feito pelo WhatsApp ${SITE.phoneDisplay}. O atendimento é em ${SITE.district}, ${SITE.city} - ${SITE.region}, de ${SITE.hoursText.toLowerCase()}. Antes da sessão, a Daniele conversa com você sobre suas queixas e seu histórico de saúde.`,
});

export const services: ServicePage[] = [
  {
    slug: 'massagem-relaxante-itaborai',
    name: 'Massagem Relaxante',
    serviceType: 'Massagem relaxante',
    title: 'Massagem Relaxante em Itaboraí - RJ | Daniele Camacho',
    description:
      'Massagem relaxante em Itaboraí com a massoterapeuta Daniele Camacho: alívio da tensão do dia a dia e bem-estar. Agende pelo WhatsApp.',
    h1: 'Massagem Relaxante em Itaboraí - RJ',
    answer:
      'A massagem relaxante é uma técnica de toque suave a moderado, com manobras lentas e contínuas, que ajuda a reduzir a tensão muscular e a sensação de estresse. Em Itaboraí, a Daniele Camacho atende em Três Pontes, em sessões individuais e com avaliação prévia.',
    sections: [
      {
        h2: 'O que é a massagem relaxante',
        p: [
          'É uma massagem de manobras ritmadas, como deslizamentos, amassamentos e fricções, feitas com pressão leve a moderada. O objetivo é favorecer o relaxamento do corpo e da mente, aliviando a tensão acumulada na rotina.',
          'A sessão pode envolver o corpo todo ou regiões específicas, como costas, pescoço, ombros e pernas, conforme a sua necessidade e o seu conforto.',
        ],
      },
      {
        h2: 'Para quem a massagem relaxante é indicada',
        p: ['É uma boa escolha para quem busca uma pausa de qualidade e tem sinais comuns de rotina intensa:'],
        list: [
          'Sensação de ombros, pescoço e costas tensos ao fim do dia',
          'Rotina de trabalho sentado ou diante do computador',
          'Cansaço e dificuldade de desacelerar',
          'Desejo de um momento reservado de autocuidado',
        ],
      },
      {
        h2: 'Como é a sessão em Itaboraí',
        p: [
          'Antes de começar, a Daniele conversa com você sobre suas queixas, preferências de pressão e histórico de saúde. A sessão acontece em ambiente reservado, com atendimento individual, e a intensidade pode ser ajustada a qualquer momento.',
          'Ao final, você recebe orientações simples de cuidado, como hidratação e alongamentos leves, quando indicado.',
        ],
      },
    ],
    care: [
      'Informe antes da sessão se você tem febre, infecção, trombose, lesão de pele na região, fraturas ou lesões recentes.',
      'Gestantes e pessoas com doenças crônicas devem avisar antes e, quando necessário, ter liberação médica.',
    ],
    faq: [
      {
        q: 'Qual a diferença entre massagem relaxante e massagem terapêutica?',
        a: 'A massagem relaxante prioriza o bem-estar geral e o alívio da tensão, com pressão leve a moderada. A massagem terapêutica é direcionada a queixas específicas, como pontos de tensão e dor muscular, com técnicas mais focadas. Em ambas há avaliação antes da sessão.',
      },
      {
        q: 'Com que frequência posso fazer massagem relaxante?',
        a: 'Depende da sua rotina e do seu objetivo. Muitas pessoas fazem de forma quinzenal ou mensal para manutenção do bem-estar. A frequência ideal é combinada com a Daniele após a avaliação.',
      },
      {
        q: 'Posso fazer massagem relaxante se estou com dor?',
        a: 'Uma dor leve causada por tensão muscular costuma responder bem à massagem. Dor intensa, súbita ou que não melhora deve ser avaliada por um médico antes de agendar.',
      },
      scheduleFaq('massagem relaxante'),
    ],
    related: ['massagem-terapeutica-itaborai', 'massagem-pedras-quentes-itaborai', 'liberacao-miofascial-itaborai'],
    image: 'daniele',
    imageAlt: 'Daniele Camacho realizando massagem nas costas de uma cliente em Itaboraí',
  },
  {
    slug: 'ventosaterapia-itaborai',
    name: 'Ventosaterapia',
    serviceType: 'Ventosaterapia',
    title: 'Ventosaterapia em Itaboraí - RJ | Daniele Camacho',
    description:
      'Ventosaterapia e massagem com ventosas em Itaboraí. Atendimento individual com a massoterapeuta Daniele Camacho. Agende pelo WhatsApp.',
    h1: 'Ventosaterapia em Itaboraí - RJ',
    answer:
      'A ventosaterapia usa copos que criam uma sucção suave sobre a pele para estimular a circulação local e soltar a musculatura e a fáscia. É uma prática integrativa de origem milenar. Em Itaboraí, a Daniele Camacho aplica as ventosas após avaliação, ajustando a intensidade ao seu conforto.',
    sections: [
      {
        h2: 'O que é a ventosaterapia',
        p: [
          'Na ventosaterapia, copos de vidro, silicone ou acrílico são aplicados sobre a pele criando vácuo. A sucção eleva suavemente os tecidos, estimulando a circulação na área e ajudando a aliviar a sensação de rigidez e peso muscular.',
          'É uma técnica da medicina tradicional chinesa, hoje usada também em contextos de bem-estar e recuperação muscular.',
        ],
      },
      {
        h2: 'Ventosa estática e massagem com ventosas',
        p: [
          'Na ventosa estática, os copos permanecem fixos em pontos de tensão por alguns minutos. Na massagem com ventosas, também chamada de ventosa deslizante, os copos se movem sobre a pele com óleo ou creme, combinando a sucção com o deslizamento.',
          'A Daniele escolhe a técnica, o número de ventosas e a intensidade de acordo com a sua queixa e a sensibilidade da sua pele.',
        ],
      },
      {
        h2: 'Dói? E as marcas na pele?',
        p: [
          'A sensação costuma ser de repuxar ou sucção, geralmente tolerável, e a intensidade pode ser reduzida na hora se você preferir.',
          'Podem surgir marcas arredondadas avermelhadas ou arroxeadas, que em geral desaparecem em alguns dias. Elas variam de pessoa para pessoa e conforme a técnica usada.',
        ],
      },
      {
        h2: 'Como é a sessão em Itaboraí',
        p: [
          'A sessão começa com uma conversa sobre suas queixas e seu histórico de saúde. Em seguida, as ventosas são aplicadas na região combinada, e a sessão pode ser associada a outras técnicas, como a liberação miofascial, quando indicado.',
        ],
      },
    ],
    care: [
      'Avise antes se você usa anticoagulantes ou tem trombose, distúrbios de coagulação ou pele lesionada, queimada ou com infecção.',
      'Informe se está grávida, com febre, ou se tem doença cardíaca ou renal grave. Nesses casos a técnica pode ser contraindicada ou exigir liberação médica.',
      'Evite exposição ao sol e a água muito quente na região das ventosas logo após a sessão.',
    ],
    faq: [
      {
        q: 'Ventosaterapia dói?',
        a: 'Costuma causar uma sensação de repuxar ou sucção, geralmente tolerável. A pressão é ajustável e pode ser reduzida durante a sessão.',
      },
      {
        q: 'Quanto tempo duram as marcas da ventosa?',
        a: 'Em geral, as marcas desaparecem em alguns dias. O tempo varia conforme a sensibilidade da pele, a intensidade e a técnica usada.',
      },
      {
        q: 'Quem não deve fazer ventosaterapia?',
        a: 'Pessoas com trombose, distúrbios de coagulação, uso de anticoagulantes, pele lesionada ou infecção na área, febre ou doenças graves precisam de avaliação e, muitas vezes, de liberação médica antes de fazer.',
      },
      {
        q: 'Qual a diferença entre ventosaterapia e massagem com ventosas?',
        a: 'Na ventosaterapia estática, as ventosas ficam paradas em pontos de tensão. Na massagem com ventosas, elas deslizam sobre a pele com óleo, combinando sucção e movimento.',
      },
      scheduleFaq('ventosaterapia'),
    ],
    related: ['liberacao-miofascial-itaborai', 'massagem-terapeutica-itaborai', 'massagem-relaxante-itaborai'],
    image: 'daniele',
    imageAlt: 'Atendimento de massoterapia com a especialista Daniele Camacho em Itaboraí',
  },
  {
    slug: 'liberacao-miofascial-itaborai',
    name: 'Liberação Miofascial',
    serviceType: 'Liberação miofascial',
    title: 'Liberação Miofascial em Itaboraí - RJ | Daniele Camacho',
    description:
      'Liberação miofascial em Itaboraí: técnica manual para tensão muscular e rigidez. Atendimento individual com Daniele Camacho. Agende no WhatsApp.',
    h1: 'Liberação Miofascial em Itaboraí - RJ',
    answer:
      'A liberação miofascial é uma técnica manual que trabalha a fáscia, tecido que envolve os músculos, com pressão sustentada e deslizamentos lentos para reduzir a sensação de tensão e melhorar a mobilidade. Em Itaboraí, a Daniele Camacho a aplica de forma individualizada, após avaliar suas queixas.',
    sections: [
      {
        h2: 'O que é a liberação miofascial',
        p: [
          'A fáscia é uma rede de tecido conjuntivo que envolve músculos, articulações e órgãos. Quando há sobrecarga, má postura ou pouco movimento, a região pode ficar rígida, com a sensação de nós e restrição de movimento.',
          'A liberação miofascial usa pressão contínua e movimentos lentos para ajudar a soltar essas áreas e devolver a sensação de mobilidade.',
        ],
      },
      {
        h2: 'Para quem pode ser indicada',
        p: ['A técnica é procurada por pessoas que sentem:'],
        list: [
          'Rigidez no pescoço, ombros e parte alta das costas',
          'Tensão na lombar por longos períodos sentado',
          'Sensação de nós musculares e limitação de movimento',
          'Sobrecarga após treinos ou atividade física intensa',
        ],
      },
      {
        h2: 'Como é a sessão',
        p: [
          'A Daniele começa conversando sobre suas queixas e observando a região a ser trabalhada. A pressão é aplicada de forma gradual e você pode avisar a qualquer momento se quiser ajustar a intensidade. Um desconforto tolerável é comum durante a técnica, mas não deve haver dor intensa.',
          'A liberação miofascial pode ser combinada com ventosaterapia ou com a massagem terapêutica, conforme a necessidade.',
        ],
      },
    ],
    care: [
      'Avise se tiver inflamação aguda, fratura, trombose, febre, uso de anticoagulantes ou lesão recente na região.',
      'Dormência, formigamento, perda de força ou dor que não melhora devem ser avaliados por um médico antes da sessão.',
    ],
    faq: [
      {
        q: 'A liberação miofascial dói?',
        a: 'Pode haver um desconforto tolerável nos pontos mais tensos, mas a pressão deve ser ajustada ao seu limite. Você pode pedir para diminuir a intensidade a qualquer momento.',
      },
      {
        q: 'Quantas sessões de liberação miofascial são necessárias?',
        a: 'Depende da queixa, do tempo que ela existe e de como o seu corpo responde. A Daniele define uma sugestão de frequência depois da avaliação e reavalia ao longo do acompanhamento.',
      },
      {
        q: 'Qual a diferença entre liberação miofascial e massagem comum?',
        a: 'A massagem relaxante busca o bem-estar geral com manobras rítmicas. A liberação miofascial é mais focada, com pressão sustentada em regiões específicas de tensão e rigidez.',
      },
      {
        q: 'Posso treinar depois da liberação miofascial?',
        a: 'Em geral, recomenda-se leveza no dia da sessão e boa hidratação. A Daniele orienta sobre o retorno aos treinos conforme a região trabalhada e a intensidade da sessão.',
      },
      scheduleFaq('liberação miofascial'),
    ],
    related: ['ventosaterapia-itaborai', 'massagem-terapeutica-itaborai', 'massagem-relaxante-itaborai'],
    image: 'daniele',
    imageAlt: 'Massoterapeuta Daniele Camacho aplicando técnica manual nas costas em Itaboraí',
  },
  {
    slug: 'drenagem-linfatica-itaborai',
    name: 'Drenagem Linfática',
    serviceType: 'Drenagem linfática manual',
    title: 'Drenagem Linfática em Itaboraí - RJ | Daniele Camacho',
    description:
      'Drenagem linfática manual em Itaboraí: toques suaves e ritmados para leveza e bem-estar. Atendimento com Daniele Camacho. Agende no WhatsApp.',
    h1: 'Drenagem Linfática em Itaboraí - RJ',
    answer:
      'A drenagem linfática manual é uma técnica de toques leves, lentos e rítmicos que acompanha o trajeto do sistema linfático para auxiliar a circulação da linfa e a sensação de leveza. Em Itaboraí, a Daniele Camacho realiza a drenagem em sessões individuais, após avaliação.',
    sections: [
      {
        h2: 'O que é a drenagem linfática manual',
        p: [
          'O sistema linfático ajuda a transportar líquidos e resíduos do organismo. A drenagem manual usa movimentos suaves, em direção específica, para estimular esse fluxo e favorecer a sensação de leveza, principalmente em pernas e braços.',
          'A pressão é muito leve: quem faz drenagem não sente a pressão profunda de uma massagem tradicional.',
        ],
      },
      {
        h2: 'Para quem pode ser indicada',
        p: ['A drenagem costuma ser procurada por quem busca bem-estar e conforto, como:'],
        list: [
          'Sensação de peso e inchaço leve nas pernas ao fim do dia',
          'Rotina com longos períodos em pé ou sentado',
          'Desejo de um cuidado delicado e relaxante',
        ],
      },
      {
        h2: 'Drenagem linfática emagrece?',
        p: [
          'Não. A drenagem não é uma técnica de emagrecimento nem substitui alimentação equilibrada e atividade física. Ela é um cuidado de bem-estar que pode contribuir para a sensação de leveza.',
        ],
      },
    ],
    care: [
      'A drenagem é contraindicada ou exige liberação médica em casos de trombose, infecção aguda, febre, insuficiência cardíaca ou renal descompensadas e câncer ativo.',
      'Inchaço que surge de repente, em apenas uma perna ou que não melhora deve ser avaliado por um médico antes de qualquer massagem.',
    ],
    faq: [
      {
        q: 'Drenagem linfática emagrece?',
        a: 'Não. A drenagem é uma técnica de bem-estar e não substitui alimentação equilibrada e atividade física. Ela pode contribuir para a sensação de leveza.',
      },
      {
        q: 'Quantas sessões de drenagem linfática preciso fazer?',
        a: 'Varia conforme seu objetivo e sua rotina. A Daniele sugere uma frequência após a avaliação e ajusta ao longo do acompanhamento.',
      },
      {
        q: 'Gestante pode fazer drenagem linfática?',
        a: 'Somente com avaliação e liberação do médico que acompanha a gestação. Avise a Daniele no primeiro contato.',
      },
      {
        q: 'Inchaço nas pernas é motivo para fazer drenagem?',
        a: 'Se o inchaço for leve e ocasional, a drenagem pode trazer conforto. Se for súbito, em uma perna só, com dor, vermelhidão ou falta de ar, procure um médico antes.',
      },
      scheduleFaq('drenagem linfática'),
    ],
    related: ['massagem-relaxante-itaborai', 'massagem-pedras-quentes-itaborai', 'massagem-terapeutica-itaborai'],
    image: 'daniele',
    imageAlt: 'Atendimento individual de massoterapia em Itaboraí com Daniele Camacho',
  },
  {
    slug: 'massagem-pedras-quentes-itaborai',
    name: 'Massagem com Pedras Quentes',
    serviceType: 'Massagem com pedras quentes',
    title: 'Massagem com Pedras Quentes em Itaboraí | Daniele Camacho',
    description:
      'Massagem com pedras quentes em Itaboraí: calor e manobras para relaxar a musculatura. Atendimento com Daniele Camacho. Agende no WhatsApp.',
    h1: 'Massagem com Pedras Quentes em Itaboraí - RJ',
    answer:
      'A massagem com pedras quentes combina o calor de pedras aquecidas, geralmente de basalto, com manobras de massagem para relaxar a musculatura e trazer sensação de conforto. Em Itaboraí, a Daniele Camacho realiza o atendimento com avaliação prévia e controle da temperatura para o seu conforto.',
    sections: [
      {
        h2: 'O que é a massagem com pedras quentes',
        p: [
          'As pedras são aquecidas em temperatura controlada e posicionadas em pontos do corpo, como costas e ombros, ou usadas pela terapeuta para deslizar sobre a pele com óleo. O calor ajuda a relaxar a musculatura e facilita o trabalho das manobras.',
        ],
      },
      {
        h2: 'Para quem pode ser indicada',
        p: ['É uma opção procurada por quem gosta de calor e quer uma experiência de relaxamento profundo:'],
        list: [
          'Sensação de musculatura contraída, principalmente em dias frios',
          'Tensão acumulada nas costas e nos ombros',
          'Desejo de uma sessão de autocuidado mais sensorial',
        ],
      },
      {
        h2: 'Como é a sessão em Itaboraí',
        p: [
          'A Daniele conversa com você antes de iniciar, testa a temperatura das pedras e ajusta o calor ao seu conforto. Se você sentir calor demais, é só avisar: a temperatura é corrigida na hora.',
        ],
      },
    ],
    care: [
      'Avise se você tem diabetes ou alteração de sensibilidade na pele, varizes ou problemas circulatórios, pressão alta sem controle, febre ou pele lesionada.',
      'Gestantes devem informar antes e, quando necessário, ter liberação médica.',
    ],
    faq: [
      {
        q: 'A massagem com pedras quentes queima?',
        a: 'Não deve. A temperatura das pedras é controlada e testada antes do contato com a pele. Se estiver quente demais, avise e o ajuste é feito na hora.',
      },
      {
        q: 'Quem não deve fazer massagem com pedras quentes?',
        a: 'Pessoas com diabetes com alteração de sensibilidade, problemas circulatórios, febre, pele lesionada ou pressão alta sem controle precisam de avaliação antes e, às vezes, de liberação médica.',
      },
      {
        q: 'Qual a diferença entre pedras quentes e massagem relaxante?',
        a: 'A massagem relaxante usa as mãos com pressão leve a moderada. Na massagem com pedras quentes, o calor das pedras se soma às manobras para aprofundar a sensação de relaxamento.',
      },
      scheduleFaq('massagem com pedras quentes'),
    ],
    related: ['massagem-relaxante-itaborai', 'massagem-terapeutica-itaborai', 'drenagem-linfatica-itaborai'],
    image: 'pedras',
    imageAlt: 'Massagem com pedras quentes nas costas de uma cliente em ambiente de spa',
  },
  {
    slug: 'massagem-terapeutica-itaborai',
    name: 'Massagem Terapêutica',
    serviceType: 'Massagem terapêutica',
    title: 'Massagem Terapêutica em Itaboraí - RJ | Daniele Camacho',
    description:
      'Massagem terapêutica em Itaboraí para tensão muscular e dores de postura e sobrecarga. Atendimento com Daniele Camacho. Agende no WhatsApp.',
    h1: 'Massagem Terapêutica em Itaboraí - RJ',
    answer:
      'A massagem terapêutica é direcionada a queixas específicas, como tensão muscular e dores ligadas a postura e sobrecarga, usando técnicas manuais focadas nos pontos de maior desconforto. Em Itaboraí, a Daniele Camacho avalia suas queixas antes de definir as manobras e a intensidade.',
    sections: [
      {
        h2: 'O que é a massagem terapêutica',
        p: [
          'Diferente da massagem relaxante, que busca o bem-estar geral, a massagem terapêutica tem um objetivo definido: aliviar o desconforto muscular em regiões específicas, como pescoço, ombros, costas e lombar, associado a tensão e sobrecarga.',
          'Podem ser combinadas técnicas como amassamento profundo, pressão em pontos de tensão, alongamentos suaves e liberação miofascial.',
        ],
      },
      {
        h2: 'Quando a massagem terapêutica pode ajudar',
        p: ['Ela costuma ser procurada por pessoas com:'],
        list: [
          'Tensão no pescoço e nos ombros por postura ou trabalho sentado',
          'Desconforto na lombar relacionado a sobrecarga muscular',
          'Sensação de nós musculares e rigidez ao acordar',
          'Sobrecarga por esforço repetitivo ou treinos',
        ],
      },
      {
        h2: 'Como é a sessão e qual a frequência',
        p: [
          'A sessão começa com uma conversa sobre sua queixa, sua rotina e seu histórico. As manobras são aplicadas com a pressão que você tolera e podem ser ajustadas durante o atendimento.',
          'Em quadros de tensão frequente, é comum sugerir sessões semanais ou quinzenais no início, com espaçamento gradual conforme a evolução. A frequência é definida depois da avaliação.',
        ],
      },
    ],
    care: [
      'Dor súbita e intensa, formigamento, dormência, perda de força ou dor após queda ou trauma devem ser avaliados por um médico antes da massagem.',
      'Avise se tiver febre, infecção, trombose, fraturas ou lesões recentes.',
    ],
    faq: [
      {
        q: 'Massagem terapêutica serve para dor nas costas?',
        a: 'Pode ajudar no alívio da tensão muscular associada ao desconforto nas costas. Se a dor for intensa, persistente ou vier com dormência ou formigamento, é importante passar por avaliação médica.',
      },
      {
        q: 'Qual a diferença entre massagem terapêutica e relaxante?',
        a: 'A relaxante busca o bem-estar geral, com pressão leve a moderada. A terapêutica é focada em queixas específicas, com técnicas direcionadas aos pontos de tensão.',
      },
      {
        q: 'Com que frequência devo fazer massagem terapêutica?',
        a: 'Em geral, semanal ou quinzenal no início do acompanhamento, com espaçamento depois, de acordo com a evolução. A Daniele define uma sugestão após a avaliação.',
      },
      {
        q: 'A massagem terapêutica dói?',
        a: 'Pode haver desconforto tolerável nos pontos mais tensos, mas a pressão deve respeitar o seu limite. Avise sempre que quiser ajustar.',
      },
      scheduleFaq('massagem terapêutica'),
    ],
    related: ['liberacao-miofascial-itaborai', 'ventosaterapia-itaborai', 'massagem-relaxante-itaborai'],
    image: 'daniele',
    imageAlt: 'Daniele Camacho em atendimento de massagem terapêutica em Itaboraí',
  },
  {
    slug: 'auriculoterapia-itaborai',
    name: 'Auriculoterapia',
    serviceType: 'Auriculoterapia',
    title: 'Auriculoterapia em Itaboraí - RJ | Daniele Camacho',
    description:
      'Auriculoterapia em Itaboraí: estímulo de pontos da orelha como apoio ao relaxamento e ao bem-estar. Atendimento com Daniele Camacho.',
    h1: 'Auriculoterapia em Itaboraí - RJ',
    answer:
      'A auriculoterapia é uma prática integrativa da medicina tradicional chinesa que estimula pontos da orelha com sementes, esferas ou cristais, buscando favorecer o equilíbrio e o bem-estar como apoio ao relaxamento. Em Itaboraí, a Daniele Camacho aplica a técnica depois de conversar sobre suas queixas.',
    sections: [
      {
        h2: 'O que é a auriculoterapia',
        p: [
          'A orelha possui áreas associadas a diferentes regiões do corpo segundo a medicina tradicional chinesa. Na auriculoterapia, pequenos pontos da orelha são estimulados com sementes de mostarda, esferas ou cristais fixados com micropore, sem agulhas.',
          'Ela é uma prática complementar de bem-estar e não substitui tratamento médico ou psicológico.',
        ],
      },
      {
        h2: 'Como é a aplicação',
        p: [
          'Após a conversa inicial, a Daniele identifica os pontos adequados e aplica os materiais na orelha. Você recebe orientação para estimular os pontos em casa algumas vezes ao dia, se indicado, e por quanto tempo manter a aplicação.',
          'A técnica pode ser associada a massagens como apoio ao relaxamento.',
        ],
      },
    ],
    care: [
      'Avise se tem alergia a esparadrapo ou micropore, ou infecção, ferida ou inflamação na orelha.',
      'Gestantes devem informar antes, pois alguns pontos são evitados na gravidez.',
    ],
    faq: [
      {
        q: 'Auriculoterapia dói?',
        a: 'Geralmente causa apenas uma leve sensibilidade ao pressionar os pontos. Não há uso de agulhas nas aplicações com sementes, esferas ou cristais.',
      },
      {
        q: 'Quanto tempo ficam as sementes na orelha?',
        a: 'Em geral, por alguns dias, de acordo com a orientação da profissional. Caso haja coceira, vermelhidão ou incômodo, remova e avise a Daniele.',
      },
      {
        q: 'A auriculoterapia substitui tratamento médico ou psicológico?',
        a: 'Não. É uma prática complementar de bem-estar. Quem faz tratamento deve mantê-lo e conversar com o profissional que o acompanha.',
      },
      scheduleFaq('auriculoterapia'),
    ],
    related: ['massagem-relaxante-itaborai', 'massagem-terapeutica-itaborai', 'ventosaterapia-itaborai'],
    image: 'daniele',
    imageAlt: 'Massoterapeuta Daniele Camacho em atendimento em Itaboraí',
  },
];

export const articles: Article[] = [
  {
    slug: 'blog/ventosaterapia-doi',
    seoTitle: 'Ventosaterapia dói? Sessão e marcas | Daniele Camacho',
    title: 'Ventosaterapia dói? O que esperar da sessão e das marcas',
    description:
      'Ventosaterapia dói? Entenda a sensação durante a sessão, por que surgem marcas na pele e quem deve evitar a técnica. Guia da massoterapeuta.',
    h1: 'Ventosaterapia dói? O que esperar da sessão e das marcas',
    answer:
      'Na maioria dos casos, a ventosaterapia não causa dor: a sensação é de repuxar ou sucção, geralmente tolerável, e a intensidade pode ser ajustada. As marcas arredondadas que surgem na pele costumam desaparecer em alguns dias.',
    sections: [
      {
        h2: 'O que se sente durante a ventosaterapia',
        p: [
          'Ao aplicar o copo, o vácuo puxa a pele e a camada superficial do músculo. A sensação mais comum é de repuxar, calor local ou pressão. Quem tem a musculatura muito tensa pode sentir um desconforto maior nos pontos de rigidez.',
          'A pressão é regulada pela terapeuta e deve respeitar o seu limite. Se incomodar, é só avisar que a ventosa é aliviada ou retirada.',
        ],
      },
      {
        h2: 'Por que ficam marcas na pele',
        p: [
          'A sucção aproxima pequenos vasos da superfície da pele, e isso deixa marcas arredondadas avermelhadas ou arroxeadas. Elas variam conforme a sensibilidade da pele, a intensidade e o tempo de aplicação, e em geral desaparecem em alguns dias.',
          'Na massagem com ventosas deslizantes, as marcas tendem a ser mais leves, porque os copos se movem sobre a pele.',
        ],
      },
      {
        h2: 'Quem deve evitar ou pedir liberação médica',
        p: [
          'Avise antes se você usa anticoagulantes, tem trombose, distúrbios de coagulação, pele lesionada ou com infecção, febre ou doenças graves. Nesses casos, a técnica pode ser contraindicada ou exigir avaliação do médico.',
        ],
      },
    ],
    faq: [
      {
        q: 'Posso fazer ventosaterapia todos os dias?',
        a: 'Não é indicado repetir na mesma região em curto intervalo. Dê tempo para a pele se recuperar e combine o intervalo com a profissional.',
      },
      {
        q: 'Ventosaterapia é indicada para quem?',
        a: 'É procurada por quem sente tensão muscular, rigidez e peso nas costas e nos ombros. Antes de aplicar, é feita uma avaliação para confirmar se a técnica é adequada.',
      },
    ],
    related: ['ventosaterapia-itaborai', 'liberacao-miofascial-itaborai'],
    datePublished: '2026-12-09',
  },
  {
    slug: 'blog/massagem-relaxante-ou-terapeutica',
    seoTitle: 'Massagem relaxante ou terapêutica? | Daniele Camacho',
    title: 'Massagem relaxante ou terapêutica: qual escolher?',
    description:
      'Massagem relaxante ou terapêutica? Veja as diferenças, para quem cada uma é indicada e como escolher de acordo com a sua necessidade.',
    h1: 'Massagem relaxante ou terapêutica: qual escolher?',
    answer:
      'A massagem relaxante busca o bem-estar geral, com pressão leve a moderada e manobras lentas. A terapêutica é direcionada a queixas específicas, como tensão e dor muscular, com técnicas focadas. Se você quer desacelerar, escolha a relaxante; se tem um ponto de desconforto, a terapêutica tende a ser mais indicada.',
    sections: [
      {
        h2: 'Massagem relaxante: quando escolher',
        p: [
          'É a melhor opção para quem quer uma pausa, relaxar o corpo e aliviar o estresse do dia a dia. As manobras são contínuas e suaves, com foco na sensação de conforto.',
        ],
      },
      {
        h2: 'Massagem terapêutica: quando escolher',
        p: [
          'Indicada para quem tem um incômodo muscular definido, como tensão no pescoço, ombros ou lombar. Há mais foco nos pontos de tensão e podem ser usadas técnicas como a liberação miofascial.',
        ],
      },
      {
        h2: 'Como decidir',
        p: [
          'Se tiver dúvida, converse com a massoterapeuta antes de agendar. A avaliação inicial ajuda a definir qual abordagem faz mais sentido, e é possível combinar as duas em uma mesma sessão quando indicado.',
        ],
      },
    ],
    faq: [
      {
        q: 'Posso combinar massagem relaxante e terapêutica?',
        a: 'Sim. Quando indicado, é possível começar com técnicas mais focadas na região de tensão e finalizar com manobras relaxantes.',
      },
    ],
    related: ['massagem-relaxante-itaborai', 'massagem-terapeutica-itaborai'],
    datePublished: '2026-12-09',
  },
  {
    slug: 'blog/quantas-sessoes-de-massoterapia',
    seoTitle: 'Quantas sessões de massoterapia fazer? | Daniele Camacho',
    title: 'Quantas sessões de massoterapia fazer? Como definir a frequência',
    description:
      'Quantas sessões de massoterapia fazer? Entenda como a queixa, a rotina e a resposta do corpo definem a frequência ideal das sessões.',
    h1: 'Quantas sessões de massoterapia fazer? Como definir a frequência',
    answer:
      'Não existe um número único. A frequência depende da queixa, do tempo que ela existe e de como o corpo responde. Para tensões frequentes, é comum começar com sessões semanais ou quinzenais e espaçar depois. Para manutenção do bem-estar, muitas pessoas fazem uma vez por mês.',
    sections: [
      {
        h2: 'O que influencia o número de sessões',
        p: [
          'Quanto mais antigo e intenso for o desconforto, mais tempo costuma levar para o corpo responder. Rotina de trabalho, postura, sono e atividade física também pesam.',
        ],
      },
      {
        h2: 'Como costuma ser o acompanhamento',
        p: [
          'Em geral, a profissional propõe uma frequência inicial, reavalia a cada sessão e espaça o intervalo conforme a evolução. Depois que a queixa melhora, as sessões passam a ter caráter de manutenção.',
        ],
      },
      {
        h2: 'Quando procurar um médico',
        p: [
          'Se a dor não melhora, piora, vem com formigamento, dormência ou febre, ou surgiu depois de uma queda, vale buscar avaliação médica antes de continuar com as sessões.',
        ],
      },
    ],
    faq: [
      {
        q: 'Uma única sessão de massagem já ajuda?',
        a: 'Muitas pessoas sentem alívio e relaxamento já na primeira sessão, mas queixas antigas costumam pedir acompanhamento regular.',
      },
    ],
    related: ['massagem-terapeutica-itaborai', 'massagem-relaxante-itaborai'],
    datePublished: '2026-12-09',
  },
];

export const homeFaq: Faq[] = [
  {
    q: 'Onde fica o atendimento de massoterapia em Itaboraí?',
    a: `O atendimento da Daniele Camacho é na ${SITE.street}, em ${SITE.city} - ${SITE.region}, CEP ${SITE.postalCode}.`,
  },
  {
    q: 'Qual o horário de atendimento?',
    a: `${SITE.hoursText}. Os horários são agendados pelo WhatsApp ${SITE.phoneDisplay}.`,
  },
  {
    q: 'Como agendar uma sessão de massagem em Itaboraí?',
    a: `Basta chamar a Daniele pelo WhatsApp ${SITE.phoneDisplay}. Você conta sua queixa, escolhe o melhor horário e, antes da sessão, ela faz uma avaliação rápida para definir a técnica mais adequada.`,
  },
  {
    q: 'Quais os diferenciais da ventosaterapia no atendimento da Daniele?',
    a: 'A ventosaterapia é aplicada depois de uma avaliação dos pontos de tensão, com intensidade ajustada ao seu conforto. A técnica estimula a circulação local e ajuda a soltar a musculatura e a fáscia, e pode ser associada a outras técnicas, como a liberação miofascial.',
  },
  {
    q: 'A liberação miofascial é indicada para quem sente estresse e tensão no dia a dia?',
    a: 'Pode ajudar. A rotina acelerada costuma gerar rigidez muscular, e a liberação miofascial trabalha a fáscia com pressão sustentada para reduzir a sensação de tensão e melhorar a mobilidade. A indicação é confirmada na avaliação.',
  },
  {
    q: 'Com que frequência devo fazer massagem terapêutica?',
    a: 'Depende da sua queixa. É comum começar com sessões semanais ou quinzenais e espaçar depois, conforme a evolução. A Daniele sugere a frequência após a avaliação.',
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);

// ---------- Registro de rotas (usado pelo prerender, sitemap, head e schema) ----------

export type RouteKind = 'home' | 'service' | 'article' | 'blog' | 'legal' | 'notfound';

export interface RouteInfo {
  path: string; // '/', '/ventosaterapia-itaborai', '/blog/...'
  kind: RouteKind;
  title: string;
  description: string;
  index: boolean;
  priority: number;
}

export const HOME_TITLE = 'Massoterapia e Ventosas em Itaboraí - RJ | Daniele Camacho';
export const HOME_DESCRIPTION =
  'Massoterapeuta em Itaboraí: massagem relaxante, ventosaterapia, liberação miofascial e drenagem linfática. Agende sua sessão pelo WhatsApp.';

export const routes: RouteInfo[] = [
  { path: '/', kind: 'home', title: HOME_TITLE, description: HOME_DESCRIPTION, index: true, priority: 1.0 },
  ...services.map<RouteInfo>((s) => ({
    path: `/${s.slug}`,
    kind: 'service',
    title: s.title,
    description: s.description,
    index: true,
    priority: 0.9,
  })),
  {
    path: '/blog',
    kind: 'blog',
    title: 'Blog de Massoterapia em Itaboraí | Daniele Camacho',
    description:
      'Artigos sobre massagem, ventosaterapia, liberação miofascial e bem-estar, escritos pela massoterapeuta Daniele Camacho, de Itaboraí.',
    index: true,
    priority: 0.6,
  },
  ...articles.map<RouteInfo>((a) => ({
    path: `/${a.slug}`,
    kind: 'article',
    title: a.seoTitle,
    description: a.description,
    index: true,
    priority: 0.6,
  })),
  {
    path: '/politica-de-privacidade',
    kind: 'legal',
    title: 'Política de Privacidade | Dani Camacho - Massoterapia e Bem-Estar',
    description: 'Política de privacidade do site da massoterapeuta Daniele Camacho, em Itaboraí - RJ.',
    index: true,
    priority: 0.2,
  },
  {
    path: '/termos-de-uso',
    kind: 'legal',
    title: 'Termos de Uso | Dani Camacho - Massoterapia e Bem-Estar',
    description: 'Termos de uso do site da massoterapeuta Daniele Camacho, em Itaboraí - RJ.',
    index: true,
    priority: 0.2,
  },
];

export const notFoundRoute: RouteInfo = {
  path: '/404',
  kind: 'notfound',
  title: 'Página não encontrada | Dani Camacho - Massoterapia e Bem-Estar',
  description: 'A página que você procura não foi encontrada.',
  index: false,
  priority: 0,
};

export function normalizePath(p: string): string {
  const clean = p.split('?')[0].split('#')[0];
  return clean.length > 1 ? clean.replace(/\/+$/, '') : '/';
}

export function findRoute(p: string): RouteInfo {
  const n = normalizePath(p);
  return routes.find((r) => r.path === n) ?? notFoundRoute;
}
