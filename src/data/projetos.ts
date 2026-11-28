import { IMAGENS } from "./images";
import type { CategoriaProjeto, Projeto } from "./types";

export const CATEGORIAS: CategoriaProjeto[] = [
  "Residencial",
  "Comercial",
  "Cultural",
  "Interiores",
];

export const PROJETOS: Projeto[] = [
  {
    slug: "casa-horizonte",
    nome: "Casa Horizonte",
    categoria: "Residencial",
    ano: 2025,
    local: "Serra da Mantiqueira, MG",
    area: "420 m²",
    cliente: "Família Vilar",
    resumo:
      "Uma casa de concreto aparente que se deita sobre a encosta e devolve a paisagem em três planos.",
    descricao: [
      "A Casa Horizonte nasceu de uma restrição simples: não cortar nenhuma das árvores centenárias do terreno. O programa foi então distribuído em três volumes baixos que acompanham a curva natural da encosta, ligados por passarelas abertas onde a mata entra livremente.",
      "O concreto aparente foi escolhido pela sua inércia térmica e pela forma como envelhece. Com o tempo, as manchas de chuva desenham a fachada e a casa se aproxima da cor da pedra local. Nenhuma superfície recebeu pintura.",
      "A luz é o segundo material do projeto. Rasgos verticais estreitos marcam as horas do dia nas paredes internas, enquanto o grande vão da sala permanece em penumbra controlada, obrigando o olhar a buscar o horizonte.",
    ],
    capa: {
      src: IMAGENS.patio,
      alt: "Volume externo da Casa Horizonte recortado pela vegetação da encosta",
      orientacao: "paisagem",
    },
    galeria: [
      {
        src: IMAGENS.concreto,
        alt: "Superfície clara de concreto recebendo luz rasante",
        orientacao: "retrato",
      },
      {
        src: IMAGENS.vazio,
        alt: "Vão central da sala com pé direito duplo e vista para a serra",
        orientacao: "paisagem",
      },
      {
        src: IMAGENS.escada,
        alt: "Escada clara de lance único junto à parede cega",
        orientacao: "retrato",
      },
      {
        src: IMAGENS.patio,
        alt: "Pátio externo com piso contínuo e vegetação preservada",
        orientacao: "paisagem",
      },
    ],
  },
  {
    slug: "pavilhao-areia",
    nome: "Pavilhão Areia",
    categoria: "Cultural",
    ano: 2024,
    local: "Paraty, RJ",
    area: "1.180 m²",
    cliente: "Instituto Mar Aberto",
    resumo:
      "Um pavilhão de exposições que troca paredes por sombra e deixa o vento atravessar a sala principal.",
    descricao: [
      "O pavilhão abriga mostras temporárias de arte contemporânea a duzentos metros do mar. A corrosão salina determinou cada decisão construtiva: estrutura de madeira laminada, vedações cerâmicas e nenhum elemento metálico exposto.",
      "A planta é um quadrado perfeito atravessado por um corredor aberto. Esse corte divide o programa em duas salas de exposição independentes e cria uma praça coberta que o público usa mesmo quando não há mostra em cartaz.",
      "A cobertura em shed capta apenas luz sul, estável ao longo do dia. O resultado é uma sala que dispensa iluminação artificial entre nove e dezesseis horas.",
    ],
    capa: {
      src: IMAGENS.museu,
      alt: "Interior do Pavilhão Areia com luz difusa vinda da cobertura em shed",
      orientacao: "paisagem",
    },
    galeria: [
      {
        src: IMAGENS.claraboia,
        alt: "Claraboia longitudinal iluminando a parede de exposição",
        orientacao: "retrato",
      },
      {
        src: IMAGENS.salaoVazio,
        alt: "Sala de exposição vazia antes da montagem da mostra",
        orientacao: "paisagem",
      },
      {
        src: IMAGENS.detalhePedra,
        alt: "Detalhe de ambiente claro com mobiliário de madeira e luz difusa",
        orientacao: "quadrado",
      },
    ],
  },
  {
    slug: "atelier-nove",
    nome: "Atelier Nove",
    categoria: "Comercial",
    ano: 2025,
    local: "Vila Madalena, São Paulo, SP",
    area: "640 m²",
    cliente: "Estúdio Nove Editorial",
    resumo:
      "A reconversão de uma oficina mecânica dos anos cinquenta em escritório de edição e fotografia.",
    descricao: [
      "O galpão chegou ao projeto com a estrutura metálica íntegra e tudo o mais em ruína. A intervenção se resumiu a três gestos: limpar, abrir a cobertura em duas faixas e inserir um volume leve de madeira que não toca as paredes originais.",
      "Esse volume concentra as áreas que precisam de silêncio e condicionamento. Ao redor dele, o galpão permanece como era, com piso de cimento queimado e as marcas das antigas baias de manutenção preservadas.",
      "O mobiliário foi desenhado para ser desmontável. A empresa cresce rápido e o espaço precisava aceitar duas reconfigurações por ano sem obra.",
    ],
    capa: {
      src: IMAGENS.galpao,
      alt: "Galpão reconvertido em escritório, com estrutura aparente e pé direito alto",
      orientacao: "paisagem",
    },
    galeria: [
      {
        src: IMAGENS.mezanino,
        alt: "Mezanino de madeira inserido dentro do galpão original",
        orientacao: "paisagem",
      },
      {
        src: IMAGENS.recepcao,
        alt: "Recepção com balcão baixo e parede de tijolo original",
        orientacao: "retrato",
      },
      {
        src: IMAGENS.madeira,
        alt: "Detalhe da estrutura de madeira laminada do volume interno",
        orientacao: "paisagem",
      },
    ],
  },
  {
    slug: "apartamento-cinza-claro",
    nome: "Apartamento Cinza Claro",
    categoria: "Interiores",
    ano: 2024,
    local: "Higienópolis, São Paulo, SP",
    area: "210 m²",
    cliente: "Reservado",
    resumo:
      "Um apartamento dos anos setenta reduzido ao essencial, com paredes removidas e materiais originais à vista.",
    descricao: [
      "O apartamento havia passado por quatro reformas que sobrepuseram revestimentos até apagar qualquer traço do edifício original. O projeto começou pela remoção: cinco toneladas de material retirado antes do primeiro desenho definitivo.",
      "Sob as camadas, encontramos piso de taco de ipê em bom estado e vigas de concreto com a textura da fôrma de tábua corrida. Ambos foram mantidos como estavam, apenas limpos.",
      "As novas inserções são claramente novas: marcenaria em compensado de freijó, bancadas de pedra sabão e cortinas de linho cru do piso ao teto. Nada tenta imitar o que já existia.",
    ],
    capa: {
      src: IMAGENS.salaLuz,
      alt: "Sala de estar com piso de taco, linho cru e luz lateral suave",
      orientacao: "paisagem",
    },
    galeria: [
      {
        src: IMAGENS.cozinha,
        alt: "Cozinha integrada com bancada de pedra sabão e marcenaria clara",
        orientacao: "paisagem",
      },
      {
        src: IMAGENS.quarto,
        alt: "Quarto com luz natural lateral e paleta neutra",
        orientacao: "retrato",
      },
      {
        src: IMAGENS.corredor,
        alt: "Corredor com viga de concreto aparente e piso de taco restaurado",
        orientacao: "retrato",
      },
    ],
  },
  {
    slug: "casa-patio-seco",
    nome: "Casa Pátio Seco",
    categoria: "Residencial",
    ano: 2023,
    local: "Brumadinho, MG",
    area: "310 m²",
    cliente: "Família Andrade",
    resumo:
      "Uma casa cega para a rua que organiza toda a vida em torno de um pátio de pedra e vegetação rústica.",
    descricao: [
      "O terreno é plano, exposto e cercado por construções sem interesse. A resposta foi fechar o perímetro com um muro de alvenaria de pedra local e abrir a casa inteira para dentro.",
      "O pátio tem doze metros por nove e recebe apenas espécies que sobrevivem sem irrigação. Em seis meses de estiagem ele fica cinza e seco, e esse também é o projeto.",
      "Os quartos recebem ventilação cruzada por aberturas altas voltadas ao muro, resolvendo o conforto térmico sem abrir mão da privacidade total.",
    ],
    capa: {
      src: IMAGENS.vazio,
      alt: "Galeria interna da Casa Pátio Seco aberta para o pátio",
      orientacao: "paisagem",
    },
    galeria: [
      {
        src: IMAGENS.fachada,
        alt: "Fachada fechada da casa vista da rua",
        orientacao: "retrato",
      },
      {
        src: IMAGENS.corredor,
        alt: "Galeria coberta que contorna o pátio",
        orientacao: "retrato",
      },
      {
        src: IMAGENS.detalhePedra,
        alt: "Detalhe de ambiente interno com acabamento contínuo e luz natural",
        orientacao: "quadrado",
      },
    ],
  },
  {
    slug: "biblioteca-das-mares",
    nome: "Biblioteca das Marés",
    categoria: "Cultural",
    ano: 2023,
    local: "Ilhabela, SP",
    area: "890 m²",
    cliente: "Prefeitura de Ilhabela",
    resumo:
      "Biblioteca pública apoiada em pilotis, com o térreo livre para o uso do bairro em dias de chuva.",
    descricao: [
      "O edifício ocupa a única área pública de um bairro adensado sobre encosta. Elevá-lo em pilotis preservou a passagem de pedestres entre duas ruas e criou uma área coberta de quatrocentos metros quadrados que a comunidade passou a usar como praça.",
      "O acervo ocupa o pavimento superior, protegido da umidade do solo e das enchentes recorrentes. As estantes são perpendiculares às fachadas, formando pequenas salas de leitura entre elas.",
      "Brises de concreto pré-moldado controlam a incidência solar oeste e dispensam qualquer cortina ou película.",
    ],
    capa: {
      src: IMAGENS.heroProjetos,
      alt: "Volume da Biblioteca das Marés elevado sobre pilotis de concreto",
      orientacao: "paisagem",
    },
    galeria: [
      {
        src: IMAGENS.claraboia,
        alt: "Sala de leitura iluminada por claraboia entre as estantes",
        orientacao: "retrato",
      },
      {
        src: IMAGENS.vazio,
        alt: "Térreo livre sob os pilotis usado como praça coberta",
        orientacao: "paisagem",
      },
    ],
  },
  {
    slug: "loja-materia",
    nome: "Loja Matéria",
    categoria: "Comercial",
    ano: 2022,
    local: "Jardins, São Paulo, SP",
    area: "180 m²",
    cliente: "Matéria Objetos",
    resumo:
      "Uma loja de objetos de autor onde o projeto desaparece para que as peças apareçam.",
    descricao: [
      "O briefing pedia neutralidade radical: o acervo muda a cada dois meses e qualquer gesto arquitetônico forte competiria com as peças expostas.",
      "A solução foi uma caixa de argamassa pigmentada em tom de areia, contínua em piso, paredes e teto, sem rodapé, sem sanca e sem emenda visível.",
      "Toda a infraestrutura de iluminação corre em um único rasgo linear no teto, e os expositores são blocos de pedra bruta que podem ser deslocados a cada nova montagem.",
    ],
    capa: {
      src: IMAGENS.heroServicos,
      alt: "Interior da Loja Matéria em argamassa pigmentada tom areia",
      orientacao: "paisagem",
    },
    galeria: [
      {
        src: IMAGENS.detalhePedra,
        alt: "Expositor baixo sobre piso de argamassa contínua",
        orientacao: "quadrado",
      },
      {
        src: IMAGENS.madeira,
        alt: "Detalhe do rasgo linear de iluminação no teto",
        orientacao: "paisagem",
      },
    ],
  },
  {
    slug: "cobertura-linho",
    nome: "Cobertura Linho",
    categoria: "Interiores",
    ano: 2022,
    local: "Leblon, Rio de Janeiro, RJ",
    area: "265 m²",
    cliente: "Reservado",
    resumo:
      "Interiores de uma cobertura voltada ao mar, resolvida com cinco materiais e nenhuma cor.",
    descricao: [
      "A vista é tão dominante que qualquer elemento colorido no interior se tornaria ruído. O projeto se impôs uma paleta de cinco materiais: linho cru, freijó, pedra sabão, aço escovado e cal.",
      "As divisórias internas foram substituídas por painéis deslizantes de linho esticado em caixilho de madeira, que filtram a luz sem bloquear a brisa.",
      "A iluminação é toda indireta e rebatida no teto de cal, de modo que a noite reduz o apartamento a volumes e sombras.",
    ],
    capa: {
      src: IMAGENS.heroContato,
      alt: "Sala da Cobertura Linho com painéis de linho esticado e vista para o mar",
      orientacao: "paisagem",
    },
    galeria: [
      {
        src: IMAGENS.quarto,
        alt: "Quarto com painel divisório entreaberto",
        orientacao: "retrato",
      },
      {
        src: IMAGENS.salaLuz,
        alt: "Estar com teto de cal e iluminação indireta",
        orientacao: "paisagem",
      },
    ],
  },
];

/** Projetos exibidos na home, em ordem de destaque. */
export const PROJETOS_DESTAQUE: Projeto[] = [
  PROJETOS[0],
  PROJETOS[1],
  PROJETOS[2],
  PROJETOS[3],
];

export function buscarProjeto(slug: string): Projeto | undefined {
  return PROJETOS.find((projeto) => projeto.slug === slug);
}

/** Próximo projeto da lista, com volta ao início. Usado na navegação do detalhe. */
export function proximoProjeto(slug: string): Projeto {
  const indice = PROJETOS.findIndex((projeto) => projeto.slug === slug);
  return PROJETOS[(indice + 1) % PROJETOS.length];
}
