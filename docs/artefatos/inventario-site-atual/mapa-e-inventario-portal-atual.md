# Mapa e inventário do portal atual da CCD Tecnologia

Dec 18, 2026 · @CCD Tecnologia

Levantamento feito lendo o site público https://ccdtecnologia.com/ no navegador, sem alterar nada. O que é dedução, e não algo visto no site, está marcado como **\[suposição\]**.

## 1. Resumo

- O site público é **uma única página** (one-page) com 6 seções ligadas por âncoras, mais um link para a **Área do Cliente** em `/portal`.
- Há tema **escuro (padrão) e claro**, com botão de troca no cabeçalho.
- O formulário de contato **não envia para um servidor**: ele abre o programa de e-mail do visitante (`mailto:`).
- Existe um widget de atendimento **Chatwoot** (`chatwoot.ccdtecnologia.com`) carregado na página.
- O sitemap aponta para páginas e **posts**, mas os dois arquivos não responderam no teste. Não há blog visível na navegação.

## 2. Mapa do site

| Endereço | O que é | Migrar? |
| --- | --- | --- |
| `/` | Página inicial, one-page | Sim |
| `/#inicio` | Hero | Sim |
| `/#sobre` | Apresentação da CCD | Sim |
| `/#solucoes` | 8 soluções | Sim |
| (sem âncora) | Faixa “Menos ruído. Mais movimento.” | Sim |
| `/#processo` | Como fazemos, 4 etapas | Sim |
| `/#contato` | Contato e formulário | Sim |
| `/portal` | Área do Cliente | A definir (ver perguntas). Não carregou no teste, ficou em espera por mais de 50 s. |
| `/sitemap.xml` | Índice com `pages-sitemap.xml` e `posts-sitemap.xml` | Recriar no Astro. Os dois sub-arquivos não responderam. |
| `/robots.txt` | Gerado pela Cloudflare, permite busca e proíbe treino de IA | Rever |
| `/og/ccd-tecnologia-social.png` | Imagem de compartilhamento 1200×630 | Sim, refazer no rebranding |
| `/favicon.ico`, `/favicon-32x32.png`, `/apple-touch-icon.png` | Ícones | Sim, refazer no rebranding |

Não há páginas separadas de serviço, blog, cases, política de privacidade ou termos de uso.

## 3. Navegação

**Cabeçalho:** logo (link para `/`) · Sobre · Soluções · Como fazemos · Contato · botão de tema (“Ativar tema claro/escuro”) · botão **Área do Cliente** (`/portal`).

**Rodapé:** “© 2026 CCD Tecnologia. Tecnologia que move negócios.” · link Área do Cliente. Sem endereço, CNPJ, redes sociais ou links legais.

## 4. Inventário de conteúdo, seção por seção

### 4.1 Hero (`#inicio`)

- Rótulo decorativo: “CCD / SOFTWARE” e um trecho de código: `const impact = strategy .connect(data) .ship();`
- Sobretítulo: TECNOLOGIA QUE ACOMPANHA SUA AMBIÇÃO
- Título (H1): **O próximo salto do seu negócio começa agora.**
- Texto: Desenvolvemos produtos digitais, automações e estratégias de tecnologia para empresas que querem transformar intenção em impacto.
- Botões: **Vamos conversar** (→ `#contato`) · **Conheça as soluções** (→ `#solucoes`)
- Legenda: Pessoas, dados e tecnologia trabalhando na mesma direção.
- Fundo: animação de partículas em `<canvas>` com gradientes roxo e verde.

### 4.2 Sobre (`#sobre`)

- Sobretítulo: CCD TECNOLOGIA
- Título: **Transformamos desafios de hoje em estruturas prontas para o amanhã.**
- Texto: Não entregamos apenas código. Combinamos visão de negócio, design e engenharia para criar uma operação mais ágil, inteligente e conectada.
- Link: **Como construímos** (→ `#processo`)

### 4.3 Soluções (`#solucoes`)

- Sobretítulo: ECOSSISTEMA DIGITAL
- Título: **Uma parceira para toda a sua evolução.**
- Texto: Da primeira ideia à infraestrutura que mantém sua operação em movimento.

| # | Serviço | Descrição atual |
| --- | --- | --- |
| 01 | Software sob medida | Sistemas que traduzem processos complexos em experiências simples. |
| 02 | Aplicativos mobile | Produtos nativos e multiplataforma sempre perto do seu cliente. |
| 03 | Automações | Fluxos inteligentes que eliminam trabalho manual e aceleram decisões. |
| 04 | IA e chatbots | Atendimento e operação ampliados por inteligência artificial. |
| 05 | Integrações | Todos os seus sistemas conversando sem atrito. |
| 06 | Dados e BI | Indicadores claros para decisões que movem o negócio. |
| 07 | Cloud e on-premise | Infraestrutura segura, escalável e feita para a sua realidade. |
| 08 | Presença digital | Site, e-mail profissional, social media e estratégia conectados. |

Os cards não têm link para páginas próprias.

### 4.4 Faixa de propósito (sem âncora)

- Sobretítulo: TECNOLOGIA COM PROPÓSITO
- Título: **Menos ruído. Mais movimento.**
- Texto: Construímos uma base digital em que cada ferramenta resolve um problema real e cria espaço para o seu time ir além.

### 4.5 Como fazemos (`#processo`)

- Sobretítulo: NOSSO JEITO DE FAZER
- Título: **Clareza no caminho. Evolução em cada entrega.**

| # | Etapa | Descrição |
| --- | --- | --- |
| 01 | Diagnóstico estratégico | Entendemos o contexto, as pessoas e a oportunidade antes de propor qualquer solução. |
| 02 | Produto digital | Projetamos experiências e tecnologias que fazem sentido para o seu negócio. |
| 03 | Integração e automação | Conectamos ferramentas, dados e times em fluxos de alto desempenho. |
| 04 | Evolução contínua | Acompanhamos resultados e evoluímos o que importa com você. |

### 4.6 Contato (`#contato`)

- Sobretítulo: VAMOS COMEÇAR?
- Título: **Sua ideia merece ganhar escala.**
- Texto: Conte um pouco sobre o desafio da sua empresa. Nossa equipe entra em contato para desenhar o próximo passo.
- Telefone e WhatsApp: **69 3185-0955** (`tel:+556931850955`)
- E-mail: **contato@ccdtecnologia.com** (protegido pela Cloudflare contra robôs)
- Botão **Fale conosco** → WhatsApp `wa.me/556931850955` com a mensagem pronta “Olá, venho através do site e gostaria de algumas informações!”

## 5. Formulário de contato

| Campo | Nome técnico | Tipo | Placeholder | Obrigatório |
| --- | --- | --- | --- | --- |
| Seu nome | `nome` | texto | Como podemos te chamar? | Sim |
| E-mail corporativo | `email` | e-mail | voce@empresa.com | Sim |
| O que você quer transformar? | `mensagem` | texto longo (4 linhas) | Conte brevemente sobre seu projeto | Sim |

- Botão: **Enviar mensagem** (ícone de envelope).
- Envio: `action="mailto:contato@ccdtecnologia.com"`. Isso depende do visitante ter um programa de e-mail configurado e não gera registro do lead. **Recomendo trocar por envio real** na versão Astro (ver perguntas).
- Sem campo de telefone, empresa, consentimento LGPD ou proteção antispam.

## 6. Todas as chamadas para ação

| Texto | Onde | Destino |
| --- | --- | --- |
| Área do Cliente | Cabeçalho e rodapé | `/portal` |
| Vamos conversar | Hero | `#contato` |
| Conheça as soluções | Hero | `#solucoes` |
| Como construímos | Sobre | `#processo` |
| 69 3185-0955 | Contato | ligação |
| contato@ccdtecnologia.com | Contato | e-mail |
| Fale conosco | Contato | WhatsApp |
| Enviar mensagem | Formulário | mailto |
| Widget Chatwoot | Toda a página | chat ao vivo |

## 7. SEO e compartilhamento

- Idioma: `pt-BR`
- Título da página: **CCD Tecnologia | Soluções digitais que movem negócios**
- Meta description: Software, aplicativos, automações, inteligência artificial, dados e infraestrutura para sua empresa evoluir.
- Open Graph: título “CCD Tecnologia” · descrição “Tecnologia sob medida para transformar e acelerar negócios.” · imagem `/og/ccd-tecnologia-social.png` (1200×630) · alt “CCD Tecnologia — Soluções digitais que transformam negócios.”
- Twitter/X: card grande · criador `@ccdtecnologia` · descrição “Soluções digitais, dados, inteligência artificial e infraestrutura para empresas em movimento.”
- Não há dados estruturados (Schema.org) de empresa local, telefone ou endereço **\[suposição: não encontrei, mas não inspecionei scripts JSON-LD um a um\]**.
- Hoje há três slogans diferentes em uso: “Soluções digitais que movem negócios”, “Tecnologia que move negócios” e “Tecnologia sob medida para transformar e acelerar negócios”. Vale escolher um no rebranding.

## 8. Identidade visual atual

### Cores da marca (variáveis `--ccd-*` no CSS)

| Papel | Tema escuro (padrão) | Tema claro |
| --- | --- | --- |
| Fundo (ink) | `#06110D` | `#EDF7EA` |
| Superfície | `#0B1912` | `#EFF9ED` |
| Card | `#0E2217` | `#FFFFFF` |
| Texto | `#F4FFF2` | `#082514` |
| Texto secundário | `#A9BCAE` | `#355940` |
| Destaque (texto e botões) | Lima `#C6FF3B` | Verde `#176B39` |
| Verde da marca | `#20B45A` | `#20B45A` |
| Roxo | `#9B6CFF` |  |
| Violeta | `#6236BB` |  |
| Roxo profundo | `#17102D` |  |
| Linhas e bordas | branco 12% | verde escuro 14% |

- Fundo do hero: preto esverdeado `#071310` com brilho roxo (`#7446D6`) no canto superior direito e verde (`#27C96B`) no inferior esquerdo.
- Partículas animadas em lima e verde.
- Botões em formato pílula (raio 999px), peso 650. Cantos padrão de 10px (`.625rem`).
- O CSS também traz uma paleta neutra cinza de um kit de componentes (shadcn/ui), usada na Área do Cliente **\[suposição\]**.

### Tipografia

- **Geist Sans** para tudo (títulos e textos). H1 com cerca de 57px, peso 650.
- **Geist Mono** para o trecho de código e detalhes técnicos.
- Ambas são fontes gratuitas da Vercel, fáceis de usar no Astro.

### Logotipo

- `/logos/logo-ccdtecnologia-branca.png`: versão para fundo escuro, usada no cabeçalho (exibida com 144×96px).
- `/logos/logo-ccdtecnologia.png`: versão para fundo claro.
- Os dois são **PNG de 1536×1024**, com fundo transparente e muito espaço vazio em volta. Cores predominantes: verdes e lima sobre tons escuros.
- **Não existe versão vetorial (SVG)** publicada no site. Para o rebranding é preciso o arquivo vetorial original ou um logo novo.

## 9. Tecnologia atual (para referência)

- **Next.js** (App Router), com rotas agrupadas em “(frontend)”.
- Sitemaps separados em “pages” e “posts” sugerem um **CMS headless, provavelmente Payload CMS** **\[suposição\]**. Ou seja, pode haver posts cadastrados que não aparecem no site.
- **Cloudflare** na frente do site (Web Analytics, proteção de e-mail, robots.txt gerenciado).
- **Chatwoot** próprio em `chatwoot.ccdtecnologia.com` para chat ao vivo.
- Animação de partículas em canvas no hero.

## 10. Pontos de atenção para a migração

1. Formulário via `mailto:` perde leads. Trocar por envio real (por exemplo, Chatwoot, e-mail transacional ou um endpoint) com antispam.
2. `pages-sitemap.xml`, `posts-sitemap.xml` e `/portal` não responderam no teste. Pode ser lentidão pontual ou algo quebrado no servidor atual.
3. Faltam política de privacidade e consentimento LGPD no formulário e no chat.
4. Faltam endereço, CNPJ e redes sociais. Isso pesa para confiança e para SEO local.
5. Os serviços não têm páginas próprias, o que limita SEO por serviço.
6. Logo só em PNG grande. Precisa de SVG.
7. Manter os mesmos endereços de âncora (`#sobre`, `#solucoes`, `#processo`, `#contato`) e o `/portal`, para não quebrar links já divulgados.

## 11. Perguntas para o Daniel

1. **Área do Cliente (`/portal`)**: ela continua no sistema atual (Next.js) e o Astro só aponta o link para ela, ou também entra na migração?
2. **Posts**: existem posts ou artigos cadastrados no CMS? Se sim, devem ir para a nova versão como blog?
3. **Formulário**: para onde os contatos devem chegar? E-mail, Chatwoot, CRM ou WhatsApp?
4. **Rebranding**: o nome “CCD Tecnologia” fica? Você tem o logo em vetor, ou o logo também será redesenhado?
5. **Conteúdo**: os textos atuais servem de base, ou serão reescritos junto com a nova marca?
6. **Dados da empresa**: quer exibir endereço, cidade de atuação, CNPJ e redes sociais (Instagram, LinkedIn etc.)? Quais são?
7. **Serviços**: os 8 serviços continuam os mesmos? Quer uma página própria para cada um?
8. **Hospedagem**: onde o novo site em Astro vai rodar (Cloudflare, Hostinger, outro)?
