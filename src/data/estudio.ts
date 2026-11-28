import { IMAGENS } from "./images";
import type { MembroEquipe, Reconhecimento, Valor } from "./types";

/** Informações institucionais e de contato, usadas no header, footer e contato. */
export const ESTUDIO = {
  nome: "ARCH STUDIO",
  posicionamento: "Espaços que respiram. Arquitetura que permanece.",
  fundacao: 2009,
  endereco: {
    linha1: "Rua Fradique Coutinho, 1482",
    linha2: "Vila Madalena, São Paulo, SP",
    cep: "05416 011",
  },
  email: "contato@archstudio.com.br",
  telefone: "+55 11 3064 2200",
  telefoneLink: "+551130642200",
  horario: "Segunda a sexta, das 9h às 18h",
  redes: [
    { nome: "Instagram", url: "https://instagram.com" },
    { nome: "Behance", url: "https://behance.net" },
    { nome: "LinkedIn", url: "https://linkedin.com" },
    { nome: "Archdaily", url: "https://archdaily.com.br" },
  ],
} as const;

export const RECONHECIMENTOS: Reconhecimento[] = [
  { ano: "2026", titulo: "Prêmio IAB São Paulo, Habitação Unifamiliar", origem: "Casa Horizonte" },
  { ano: "2025", titulo: "Bienal de Arquitetura, Seleção Oficial", origem: "Pavilhão Areia" },
  { ano: "2025", titulo: "Dezeen Awards, Finalista Interiores", origem: "Atelier Nove" },
  { ano: "2024", titulo: "Prêmio Saint Gobain, Menção Honrosa", origem: "Biblioteca das Marés" },
  { ano: "2023", titulo: "AsBEA, Melhor Obra de Requalificação", origem: "Atelier Nove" },
  { ano: "2022", titulo: "Archdaily Building of the Year, Indicação", origem: "Casa Pátio Seco" },
];

export const CLIENTES: string[] = [
  "Instituto Mar Aberto",
  "Prefeitura de Ilhabela",
  "Estúdio Nove Editorial",
  "Matéria Objetos",
  "Fundação Vale Verde",
  "Grupo Terrano",
  "Companhia de Teatro Olho",
  "Editora Cardume",
];

export const EQUIPE: MembroEquipe[] = [
  {
    nome: "Helena Vasques",
    cargo: "Sócia fundadora, arquiteta e urbanista",
    bio: "Formada pela FAU USP, com mestrado em tecnologia da construção. Conduz os projetos culturais e institucionais do escritório e responde pela direção de projeto.",
    foto: {
      src: IMAGENS.equipeHelena,
      alt: "Retrato em preto e branco de Helena Vasques",
      orientacao: "retrato",
    },
  },
  {
    nome: "Mateus Aroeira",
    cargo: "Sócio, arquiteto",
    bio: "Formado pela UFMG, com passagem por escritórios em Porto e Lisboa. Coordena o desenvolvimento executivo e a relação técnica com engenharia e obra.",
    foto: {
      src: IMAGENS.equipeMateus,
      alt: "Retrato em preto e branco de Mateus Aroeira",
      orientacao: "retrato",
    },
  },
  {
    nome: "Joana Beltrão",
    cargo: "Coordenadora de interiores",
    bio: "Arquiteta pela Mackenzie, especializada em marcenaria autoral e materiais de baixo impacto. Responde pelos projetos de interiores e pela biblioteca de materiais do escritório.",
    foto: {
      src: IMAGENS.equipeJoana,
      alt: "Retrato em preto e branco de Joana Beltrão",
      orientacao: "retrato",
    },
  },
  {
    nome: "Rafael Antunes",
    cargo: "Coordenador de obra",
    bio: "Arquiteto pela UnB, com dez anos de canteiro antes de entrar no escritório. Faz a ponte entre desenho e execução e mantém o registro técnico de cada obra.",
    foto: {
      src: IMAGENS.equipeRafael,
      alt: "Retrato em preto e branco de Rafael Antunes",
      orientacao: "retrato",
    },
  },
];

export const VALORES: Valor[] = [
  {
    numero: "01",
    titulo: "Poucos materiais",
    texto:
      "Limitamos cada projeto a cinco materiais principais. A restrição obriga o desenho a resolver o problema, e não a decorá-lo.",
  },
  {
    numero: "02",
    titulo: "O existente primeiro",
    texto:
      "Antes de propor qualquer demolição, levantamos o que já está construído. Reaproveitar estrutura é a decisão ambiental mais relevante de uma obra.",
  },
  {
    numero: "03",
    titulo: "Presença em obra",
    texto:
      "Aceitamos um número reduzido de projetos por ano para estar no canteiro. Detalhe não resolvido na obra não é detalhe, é intenção.",
  },
  {
    numero: "04",
    titulo: "Tempo como material",
    texto:
      "Especificamos pensando em quinze anos de uso. Entregamos, com o executivo, a previsão de envelhecimento de cada superfície.",
  },
];
