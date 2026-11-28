# ARCH STUDIO

Site institucional de um estúdio de arquitetura. React + Vite + TypeScript, Tailwind CSS
com componentes no padrão shadcn/ui, React Router e formulário validado com
react-hook-form e zod.

## Como rodar

```bash
npm install
npm run dev
```

O site sobe em `http://localhost:5173`.

Outros comandos:

```bash
npm run build      # typecheck e build de produção em /dist
npm run preview    # serve o build de produção
npm run typecheck  # apenas a verificação de tipos
```

## Rotas

| Rota | Página |
| --- | --- |
| `/` | Home, com hero de tela cheia, projetos em destaque, filosofia, prêmios e chamada de contato |
| `/sobre` | História, abordagem, valores e equipe |
| `/projetos` | Portfólio em grid assimétrico com filtro por categoria |
| `/projetos/:slug` | Detalhe do projeto, com metadados, texto e galeria |
| `/servicos` | Lista numerada de serviços e entregas |
| `/blog` | Lista editorial de posts |
| `/blog/:slug` | Post completo, em coluna de leitura estreita |
| `/contato` | Formulário validado e informações de contato |
| qualquer outra | Página 404 |

## Publicação

O projeto está pronto para a Vercel. Basta importar o repositório em
[vercel.com/new](https://vercel.com/new): o [vercel.json](vercel.json) já define o
framework, o comando de build e a pasta de saída, então não é preciso configurar nada no
painel. Não há variáveis de ambiente a definir.

Como é uma aplicação de página única, o `vercel.json` também redireciona para
`index.html` qualquer rota que não corresponda a um arquivo. Sem isso, abrir
`/projetos/casa-horizonte` direto na barra de endereços, ou simplesmente recarregar a
página, devolveria 404. Arquivos existentes têm prioridade sobre esse redirecionamento,
então os assets continuam sendo servidos normalmente.

Para publicar em outro servidor estático, reproduza a mesma regra. No Nginx:
`try_files $uri /index.html`.

## Onde trocar as imagens

Todas as URLs ficam em [`src/data/images.ts`](src/data/images.ts), em um único objeto
`IMAGENS`. São placeholders do Unsplash montados pela função `unsplash(id, proporcao)`,
que aplica o recorte conforme a proporção desejada (`retrato`, `paisagem` ou `quadrado`).

Para usar fotos próprias, coloque os arquivos em `public/imagens/` e troque o valor da
chave pelo caminho do arquivo:

```ts
heroHome: "/imagens/hero-home.jpg",
```

O texto alternativo de cada imagem fica junto do conteúdo que a usa
(`src/data/projetos.ts`, `src/data/posts.ts`, `src/data/estudio.ts` e as páginas em
`src/pages`). Atualize o `alt` sempre que trocar a foto.

## Onde trocar os dados mockados

Tudo vive em `src/data`:

- [`types.ts`](src/data/types.ts): interfaces `Projeto`, `Post`, `Servico`,
  `Reconhecimento`, `MembroEquipe` e `Valor`.
- [`projetos.ts`](src/data/projetos.ts): os projetos do portfólio, quais aparecem na home
  (`PROJETOS_DESTAQUE`) e as funções de busca e de próximo projeto. O `slug` de cada
  projeto é o que aparece na URL, então use apenas letras sem acento, números e hífens.
- [`posts.ts`](src/data/posts.ts): os posts do blog. No campo `corpo`, uma linha que
  começa com `## ` vira subtítulo; as demais viram parágrafos.
- [`servicos.ts`](src/data/servicos.ts): os serviços, com número, descrição e entregas.
- [`estudio.ts`](src/data/estudio.ts): endereço, e-mail, telefone, redes sociais,
  prêmios, clientes, equipe e valores.

## Formulário de contato

A validação está em [`src/lib/contato-schema.ts`](src/lib/contato-schema.ts). O envio é
simulado: os dados vão para o `console.log` e o usuário recebe um toast de sucesso. Em
[`src/pages/Contato.tsx`](src/pages/Contato.tsx), dentro de `onSubmit`, há um bloco
comentado mostrando onde plugar uma API real.

## Design

Os tokens da paleta ficam como CSS variables em [`src/index.css`](src/index.css) e são
expostos ao Tailwind em [`tailwind.config.js`](tailwind.config.js):

| Token | Cor | Uso |
| --- | --- | --- |
| `paper` | `#F5F3EF` | fundo padrão |
| `ink` | `#1A1A1A` | texto e títulos |
| `sand` | `#D9CFC1` | divisores e molduras |
| `stone` | `#8A8580` | texto secundário e legendas |
| `earth` | `#6E5C4E` | acento em hover e micro-detalhes |

Tipografia: Cormorant Garamond para títulos e números, Inter para corpo e navegação,
ambas carregadas pelo Google Fonts em `index.html`. As classes utilitárias
`display-xl`, `display-lg`, `display-md`, `display-sm`, `label-caps`, `link-quiet` e
`media-frame` estão definidas em `src/index.css`.

As animações de entrada usam `IntersectionObserver` pelo hook
[`useReveal`](src/hooks/useReveal.ts), consumido pelo componente
[`Reveal`](src/components/Reveal.tsx), e respeitam `prefers-reduced-motion`.
