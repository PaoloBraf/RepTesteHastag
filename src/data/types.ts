export type CategoriaProjeto =
  | "Residencial"
  | "Comercial"
  | "Cultural"
  | "Interiores";

export interface ImagemProjeto {
  /** URL da imagem. Troque aqui ou em src/data/images.ts */
  src: string;
  /** Texto alternativo descritivo, obrigatorio para acessibilidade */
  alt: string;
  /** Proporcao usada pelo layout assimetrico */
  orientacao: "retrato" | "paisagem" | "quadrado";
}

export interface Projeto {
  slug: string;
  nome: string;
  categoria: CategoriaProjeto;
  ano: number;
  local: string;
  /** Area construida, em metros quadrados, ja formatada */
  area: string;
  cliente: string;
  /** Frase curta usada nas listagens */
  resumo: string;
  /** Paragrafos do texto descritivo da pagina de detalhe */
  descricao: string[];
  capa: ImagemProjeto;
  galeria: ImagemProjeto[];
}

export interface Post {
  slug: string;
  titulo: string;
  /** Data em formato ISO, ex: 2026-03-18 */
  data: string;
  categoria: string;
  autor: string;
  /** Tempo estimado de leitura, ja formatado */
  leitura: string;
  resumo: string;
  imagem: ImagemProjeto;
  /** Corpo do post. Paragrafos simples e subtitulos marcados com "## " */
  corpo: string[];
}

export interface Servico {
  numero: string;
  titulo: string;
  descricao: string;
  /** Entregaveis listados em tipografia pequena */
  entregas: string[];
}

export interface Reconhecimento {
  ano: string;
  titulo: string;
  origem: string;
}

export interface MembroEquipe {
  nome: string;
  cargo: string;
  bio: string;
  foto: ImagemProjeto;
}

export interface Valor {
  numero: string;
  titulo: string;
  texto: string;
}
