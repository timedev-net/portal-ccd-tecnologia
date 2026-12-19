# Portal CCD Tecnologia

Nova versão do site institucional da CCD Tecnologia (https://ccdtecnologia.com), feita com [Astro](https://astro.build). Protótipo em revisão: identidade visual e textos ainda são provisórios.

## Rodar localmente

```sh
npm install
npm run dev      # servidor de desenvolvimento em http://localhost:4321
npm run build    # gera o site estático em dist/
npm run preview  # serve o build
```

## Estrutura

- `src/pages/`: páginas (início, soluções, sobre, contato)
- `src/layouts/Base.astro`: cabeçalho, rodapé e estilos globais (paleta e tipografia)
- `src/data/site.ts`: contatos, menu, soluções e etapas do processo
- `src/components/`: logo e ilustração da home
- `public/marca/`: logo em vetor (SVG, texto convertido em curvas), versões clara e escura, e símbolo
- `public/favicon.svg`: favicon

## Identidade visual (proposta)

| Nome | Cor |
| --- | --- |
| Noite | `#0B1310` |
| Papel | `#F4F3EE` |
| Circuito | `#3DDC84` |
| Circuito escuro | `#0E7A4A` |
| Âmbar | `#FFB547` |
| Grafite | `#5B6660` |

Tipografia: Space Grotesk (títulos) e Inter (texto), servidas pelo próprio site via Fontsource.

Logo: direção "Salto", três módulos em degrau com o último em verde.

## Contato

O formulário de contato ainda não tem back-end: ele abre o e-mail do visitante com a mensagem pronta para contato@ccdtecnologia.com.

## Documentação

Artefatos do rebranding (proposta de marca, direções de logo, inventário do site atual, prévia do protótipo) ficam em [`docs/`](docs/README.md). A pasta não entra no build.
