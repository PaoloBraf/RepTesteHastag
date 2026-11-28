import type { Servico } from "./types";

export const SERVICOS: Servico[] = [
  {
    numero: "01",
    titulo: "Projeto Arquitetônico",
    descricao:
      "Do estudo preliminar ao projeto executivo completo, incluindo compatibilização com estrutura e instalações, aprovações legais e acompanhamento técnico de obra. Trabalhamos com um número reduzido de projetos por ano para manter a presença do escritório em cada etapa.",
    entregas: [
      "Estudo de viabilidade e implantação",
      "Anteprojeto e maquete física de estudo",
      "Projeto legal e aprovações",
      "Projeto executivo e detalhamento",
      "Acompanhamento técnico de obra",
    ],
  },
  {
    numero: "02",
    titulo: "Interiores",
    descricao:
      "Projetos de interiores desenvolvidos com a mesma lógica construtiva da arquitetura: poucos materiais, detalhes resolvidos e marcenaria desenhada sob medida. Atuamos tanto em obras novas quanto em apartamentos existentes.",
    entregas: [
      "Levantamento e diagnóstico do existente",
      "Planta de layout e estudo de materiais",
      "Projeto de marcenaria e metais",
      "Projeto luminotécnico integrado",
      "Curadoria de mobiliário e arte",
    ],
  },
  {
    numero: "03",
    titulo: "Consultoria",
    descricao:
      "Pareceres técnicos pontuais para quem já tem projeto em andamento ou precisa decidir sobre a compra de um imóvel. Formato objetivo, com entrega em até três semanas e sem vínculo de continuidade.",
    entregas: [
      "Análise de potencial construtivo",
      "Parecer sobre projeto de terceiros",
      "Estudo de aproveitamento estrutural",
      "Revisão de especificações e orçamento",
      "Relatório técnico com recomendações",
    ],
  },
  {
    numero: "04",
    titulo: "Reforma e Retrofit",
    descricao:
      "Intervenções em edificações existentes, com ênfase no aproveitamento máximo da estrutura e das instalações em condições de uso. Começamos sempre por um levantamento detalhado antes de propor qualquer demolição.",
    entregas: [
      "Levantamento cadastral e laudo estrutural",
      "Estudo de reuso e inventário de materiais",
      "Projeto de intervenção e demolição seletiva",
      "Detalhamento de encontros entre novo e existente",
      "Gestão de licenças e regularização",
    ],
  },
  {
    numero: "05",
    titulo: "Paisagismo",
    descricao:
      "Projetos de paisagem com espécies nativas e baixa demanda de irrigação, desenvolvidos junto ao projeto de arquitetura e não depois dele. Priorizamos vegetação que aceita a estiagem local sem perder a presença.",
    entregas: [
      "Diagnóstico de solo, insolação e drenagem",
      "Plano de massas e seleção de espécies",
      "Projeto de irrigação e drenagem",
      "Detalhamento de pisos e canteiros",
      "Plano de manutenção dos dois primeiros anos",
    ],
  },
];
