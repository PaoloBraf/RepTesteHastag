/**
 * Centro unico de imagens do site.
 *
 * Para trocar qualquer imagem, altere apenas a URL aqui: todas as paginas
 * consomem este arquivo. As URLs sao do Unsplash, com parametros de
 * recorte e qualidade aplicados pela funcao `unsplash`.
 *
 * Caso queira usar imagens proprias, coloque os arquivos em /public/imagens
 * e troque o valor por "/imagens/meu-arquivo.jpg".
 */

type Proporcao = "retrato" | "paisagem" | "quadrado";

const RECORTES: Record<Proporcao, { w: number; h: number }> = {
  retrato: { w: 1200, h: 1600 },
  paisagem: { w: 1800, h: 1200 },
  quadrado: { w: 1400, h: 1400 },
};

/** Monta uma URL do Unsplash com recorte consistente. */
function unsplash(id: string, proporcao: Proporcao): string {
  const { w, h } = RECORTES[proporcao];
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;
}

export const IMAGENS = {
  heroHome: unsplash("1487958449943-2429e8be8625", "paisagem"),
  heroSobre: unsplash("1523217582562-09d0def993a6", "paisagem"),
  heroProjetos: unsplash("1545324418-cc1a3fa10c00", "paisagem"),
  heroServicos: unsplash("1534349762230-e0cadf78f5da", "paisagem"),
  heroContato: unsplash("1537726235470-8504e3beef77", "paisagem"),

  concreto: unsplash("1496307653780-42ee777d4833", "retrato"),
  escada: unsplash("1502005229762-cf1b2da7c5d6", "retrato"),
  vazio: unsplash("1497366216548-37526070297c", "paisagem"),
  fachada: unsplash("1600585154340-be6161a56a0c", "retrato"),
  salaLuz: unsplash("1600607687939-ce8a6c25118c", "paisagem"),
  corredor: unsplash("1513584684374-8bab748fbf90", "retrato"),
  madeira: unsplash("1540932239986-30128078f3c5", "paisagem"),
  patio: unsplash("1494526585095-c41746248156", "paisagem"),
  galpao: unsplash("1497366811353-6870744d04b2", "paisagem"),
  mezanino: unsplash("1497366754035-f200968a6e72", "paisagem"),
  recepcao: unsplash("1517581177682-a085bb7ffb15", "retrato"),
  museu: unsplash("1518998053901-5348d3961a04", "paisagem"),
  claraboia: unsplash("1527576539890-dfa815648363", "retrato"),
  salaoVazio: unsplash("1531973576160-7125cd663d86", "paisagem"),
  cozinha: unsplash("1556912173-3bb406ef7e77", "paisagem"),
  quarto: unsplash("1540518614846-7eded433c457", "retrato"),
  detalhePedra: unsplash("1519710164239-da123dc03ef4", "quadrado"),

  equipeHelena: unsplash("1507003211169-0a1dd7228f2d", "retrato"),
  equipeMateus: unsplash("1500648767791-00dcc994a43e", "retrato"),
  equipeJoana: unsplash("1494790108377-be9c29b29330", "retrato"),
  equipeRafael: unsplash("1472099645785-5658abf4ff4e", "retrato"),

  postLuz: unsplash("1524758631624-e2822e304c36", "paisagem"),
  postMateria: unsplash("1516455207990-7a41ce80f7ee", "paisagem"),
  postSilencio: unsplash("1600566753086-00f18fb6b3ea", "paisagem"),
  postReuso: unsplash("1522708323590-d24dbb6b0267", "paisagem"),
  postEscala: unsplash("1503387762-592deb58ef4e", "paisagem"),
} as const;

export type ChaveImagem = keyof typeof IMAGENS;
