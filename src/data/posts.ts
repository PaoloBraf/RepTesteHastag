import { IMAGENS } from "./images";
import type { Post } from "./types";

export const POSTS: Post[] = [
  {
    slug: "a-luz-como-material",
    titulo: "A luz como material de construção",
    data: "2026-10-14",
    categoria: "Ensaio",
    autor: "Helena Vasques",
    leitura: "6 min de leitura",
    resumo:
      "Tratamos a luz natural como um material com custo, comportamento e prazo de entrega. Essa mudança de vocabulário altera o projeto desde o primeiro croqui.",
    imagem: {
      src: IMAGENS.postLuz,
      alt: "Feixe de luz natural atravessando uma sala de concreto",
      orientacao: "paisagem",
    },
    corpo: [
      "Existe um momento em todo projeto em que a luz deixa de ser um efeito e passa a ser uma decisão estrutural. Normalmente ele acontece tarde, quando a planta já está fechada e a única alternativa é compensar com luminárias.",
      "Nos nossos processos, invertemos essa ordem. Antes de definir o programa, estudamos a trajetória solar do terreno em quatro datas do ano e marcamos no desenho onde a luz chega de graça e onde ela vai custar caro.",
      "## O custo invisível da orientação errada",
      "Uma sala voltada a oeste em Belo Horizonte recebe, em janeiro, cerca de três horas de insolação direta em pleno horário de uso. Resolver isso depois significa brise, película, cortina e ar condicionado: quatro sistemas pagos para corrigir uma decisão que era gratuita na fase de estudo.",
      "Quando a mesma sala é deslocada quinze graus e protegida por uma varanda de dois metros, nenhum desses sistemas é necessário. A diferença de custo de obra chega a ser maior do que a economia de energia dos primeiros dez anos.",
      "## Luz sul, a mais confiável",
      "Para espaços de trabalho e exposição, a luz sul é insubstituível. Ela varia pouco ao longo do dia, não produz sombras duras e dispensa controle solar. No Pavilhão Areia, isso permitiu que duas salas de exposição funcionassem sem iluminação artificial entre nove e dezesseis horas.",
      "O custo dessa escolha foi perder a vista para o mar em uma das fachadas. Foi uma troca consciente, discutida com o cliente em reunião, com desenho na mesa.",
      "## O que levamos para o próximo projeto",
      "Luz não é acabamento. É infraestrutura. Quando ela entra no projeto na mesma reunião em que se discute estrutura e instalações, o edifício fica mais barato e mais silencioso.",
    ],
  },
  {
    slug: "materia-que-envelhece-bem",
    titulo: "Matéria que envelhece bem",
    data: "2026-08-02",
    categoria: "Materiais",
    autor: "Mateus Aroeira",
    leitura: "5 min de leitura",
    resumo:
      "Especificar um material é escolher como ele vai parecer em quinze anos. Quase nunca conversamos sobre isso com a clareza necessária.",
    imagem: {
      src: IMAGENS.postMateria,
      alt: "Superfícies e materiais de acabamento em ambiente claro",
      orientacao: "paisagem",
    },
    corpo: [
      "Toda especificação de material carrega uma previsão. Dizemos concreto aparente e imaginamos a parede recém desformada, de tom uniforme. Em cinco anos ela terá manchas de escorrimento, eflorescência nas juntas e uma variação de cor que nenhum render antecipa.",
      "A pergunta útil não é se o material vai mudar, porque ele vai. A pergunta é se vai mudar para melhor.",
      "## Três materiais que ganham com o tempo",
      "Pedra local assentada sem revestimento acumula liquens e escurece de forma irregular, aproximando a construção do terreno. Madeira de reflorestamento tratada com óleo perde a cor saturada e chega a um cinza prateado estável em cerca de dois anos. Argamassa pigmentada com óxidos minerais desgasta nas quinas e revela as camadas inferiores, o que entendemos como ganho.",
      "## Três que pedem cautela",
      "Pintura branca em fachada exposta exige repintura a cada quatro anos em clima litorâneo. Metais sem tratamento adequado próximos ao mar falham antes do prazo de garantia. Pisos vinílicos de alto brilho acusam cada risco e não aceitam recuperação pontual.",
      "## Como isso aparece no contrato",
      "Desde 2024 entregamos, junto ao projeto executivo, uma tabela de envelhecimento previsto por material, com periodicidade de manutenção e custo estimado. É um documento de duas páginas que mudou a qualidade das conversas com os clientes.",
      "Nenhum material é neutro em relação ao tempo. Fingir que é apenas transfere o problema para quem vai morar ali.",
    ],
  },
  {
    slug: "o-valor-do-silencio-no-projeto",
    titulo: "O valor do silêncio no projeto",
    data: "2026-06-19",
    categoria: "Processo",
    autor: "Joana Beltrão",
    leitura: "4 min de leitura",
    resumo:
      "Sobre a disciplina de não desenhar: por que deixamos áreas inteiras de um projeto deliberadamente sem resolução formal.",
    imagem: {
      src: IMAGENS.postSilencio,
      alt: "Ambiente interno silencioso, resolvido com poucos elementos",
      orientacao: "paisagem",
    },
    corpo: [
      "Há uma pressão natural, em qualquer escritório, para resolver tudo. Cada parede recebe um detalhe, cada nicho ganha uma função, cada superfície pede um material especificado. O projeto fica completo e, com frequência, insuportável.",
      "Aprendemos a reservar áreas de silêncio: espaços resolvidos no mínimo possível, com um único material e nenhum gesto autoral.",
      "## Onde o silêncio funciona",
      "Circulações longas, paredes de fundo de salas de estar e tetos de ambientes com vista são os melhores candidatos. São superfícies que o olho atravessa, e enchê-las de informação apenas cansa.",
      "Na Casa Horizonte, o grande vão da sala tem uma parede de dezoito metros sem um único elemento além do concreto. Foi o ponto mais discutido do projeto e é o que os moradores mais citam quando falam da casa.",
      "## Silêncio não é economia",
      "Vale separar as duas coisas. Uma parede sem revestimento pode custar mais caro que uma revestida, porque exige concretagem perfeita, fôrma planejada e nenhuma chance de correção. O silêncio formal costuma vir acompanhado de rigor construtivo.",
      "A contenção é um recurso de projeto, não um corte de orçamento. Quando ela é confundida com economia, o resultado não é silêncio: é descuido.",
    ],
  },
  {
    slug: "reuso-antes-de-construir",
    titulo: "Reuso antes de construir",
    data: "2026-04-07",
    categoria: "Ensaio",
    autor: "Helena Vasques",
    leitura: "7 min de leitura",
    resumo:
      "O edifício mais sustentável é quase sempre aquele que já existe. O que mudou na nossa prática desde que passamos a tratar demolição como último recurso.",
    imagem: {
      src: IMAGENS.postReuso,
      alt: "Ambiente com alvenaria original preservada em reforma",
      orientacao: "paisagem",
    },
    corpo: [
      "A estrutura de um edifício responde, em média, por metade das emissões de carbono incorporado da construção. Demolir um galpão íntegro para erguer outro no mesmo lugar é, antes de qualquer discussão estética, um desperdício de material já pago e já emitido.",
      "Desde 2022, nosso primeiro estudo em qualquer terreno com construção existente é um levantamento de aproveitamento estrutural. Em três dos últimos cinco projetos comerciais, ele mudou completamente a proposta.",
      "## O caso do Atelier Nove",
      "A oficina mecânica que virou o Atelier Nove tinha cobertura comprometida e nenhuma instalação aproveitável, mas a estrutura metálica estava íntegra. Mantê-la reduziu o custo de obra em cerca de dezoito por cento e encurtou o prazo em quatro meses.",
      "Houve custos que ninguém previu: três semanas de levantamento estrutural, laudo de engenheiro especialista e retrabalho no detalhamento das ligações novas com as existentes. Ainda assim, o balanço foi claramente favorável.",
      "## Quando demolir é a decisão correta",
      "Não defendemos preservação indiscriminada. Estruturas com patologia avançada, pé direito incompatível com o uso pretendido ou implantação que inviabiliza acessibilidade devem ser substituídas. O ponto é que essa conclusão precisa vir de um estudo, não de um hábito.",
      "## O que pedimos aos clientes",
      "Duas semanas e um orçamento de levantamento antes de qualquer decisão sobre demolir. É o investimento mais barato de todo o processo e o que tem maior chance de mudar o projeto para melhor.",
    ],
  },
  {
    slug: "escala-e-corpo",
    titulo: "Escala e corpo: medidas que o desenho esconde",
    data: "2026-02-11",
    categoria: "Processo",
    autor: "Rafael Antunes",
    leitura: "5 min de leitura",
    resumo:
      "Por que construímos maquetes em escala um para um de trechos críticos antes de aprovar o executivo.",
    imagem: {
      src: IMAGENS.postEscala,
      alt: "Mãos desenhando um estudo sobre a prancheta",
      orientacao: "paisagem",
    },
    corpo: [
      "Uma escada com espelho de dezenove centímetros parece idêntica, no desenho, a uma de dezesseis e meio. No corpo, a diferença é enorme: a primeira cansa em dois pavimentos, a segunda não.",
      "Nenhuma representação em tela comunica isso. Por isso, em todo projeto com elemento de circulação relevante, construímos um trecho em escala real.",
      "## O que vale testar em tamanho real",
      "Escadas, bancos fixos, peitoris, alturas de bancada e vãos de passagem estreitos. São elementos que o corpo julga em meio segundo e que o desenho técnico aprova sem resistência.",
      "O material é irrelevante: papelão, madeira de descarte e fita adesiva resolvem. O que importa é subir, sentar, passar.",
      "## Um exemplo que mudou o projeto",
      "Na Biblioteca das Marés, as salas de leitura entre estantes tinham um metro e dez de largura no estudo aprovado. Montado em escala real, o corredor se mostrou claustrofóbico para duas pessoas lendo de costas uma para a outra. Passamos para um metro e trinta e cinco, perdemos duas estantes e ganhamos o espaço que hoje é o mais usado do edifício.",
      "Essa correção custou um dia de trabalho e trinta reais de papelão. Depois da obra, custaria o projeto inteiro.",
    ],
  },
];

export function buscarPost(slug: string): Post | undefined {
  return POSTS.find((post) => post.slug === slug);
}
