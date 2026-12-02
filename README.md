# João Victor Fonseca | Portfólio profissional

Portfólio profissional de Desenvolvedor Full Stack, em português e inglês. O foco do conteúdo é experiência, competências técnicas e contato. React, TypeScript, Vinext, Three.js, GSAP e i18next.

## Desenvolvimento

```sh
npm install
npm run dev
```

A prévia usa http://localhost:5173. Para verificar tipos e criar a versão de produção:

```sh
npx tsc --noEmit
npm run build
```

## Deploy

O GitHub Pages serve apenas arquivos estáticos. Por isso `next.config.ts` usa `output: "export"`: o build gera `dist/client/index.html`, e o workflow em `.github/workflows/deploy.yml` publica a pasta `dist/client` a cada push na `main`. Para conferir a versão exportada localmente:

```sh
npm run build
python3 -m http.server 4173 --directory dist/client
```

## Conteúdo e experiência

- `lib/locales/pt.ts` e `lib/locales/en.ts`: textos e dados profissionais (experiência, competências, formação). O namespace é `portfolio`. Ao mudar de cargo ou empresa, atualize aqui e em `scripts/pdf/content.json`.
- `components/portfolio/page-loader.tsx`: abertura com o avatar e progresso por etapas de carregamento, com limite de espera e suporte a movimento reduzido.
- `components/portfolio/use-portfolio-motion.ts`: entradas discretas no scroll (deslocamento e opacidade), leitura progressiva e microinterações com GSAP.
- `components/portfolio/sculpture.tsx`: Mickey glTF animado, rotação por arraste ou teclado, animação em loop, pausa, restauração e sombra em TSL.
- `app/page.tsx`: apresentação, experiência profissional, perfil e contato. O ano do rodapé e da edição é calculado em tempo de execução.
- Bloco `#ai` em `app/page.tsx` (textos em `ai` nos arquivos de locale): texto curto sobre o uso de agentes de IA no desenvolvimento.
- `app/layout.tsx`: metadados da página, incluindo Open Graph para compartilhamento.
- `app/globals.css`: identidade visual e layouts responsivos.
- `public/joao-victor-fonseca-portfolio.pdf` e `-en.pdf`: currículo em PDF, gerado por `scripts/pdf/build.py` a partir de `scripts/pdf/content.json`. O endereço do arquivo foi mantido; o nome sugerido no download é `joao-victor-fonseca-curriculo.pdf` (ou `-cv.pdf` em inglês).
- `components/portfolio/language-switcher.tsx`: na primeira visita, navegadores que não estão em português começam em inglês. A escolha manual fica salva e tem prioridade.

A renderização usa o backend WebGL 2 do WebGPURenderer para executar os materiais TSL. A cena carrega sob demanda, limita a densidade de pixels, suspende a renderização fora da tela e respeita movimento reduzido. A navegação usa rolagem nativa. Sem suporte gráfico, todo o conteúdo profissional permanece acessível.

As experiências de trabalho são apresentadas como trajetória, sem inventar projetos pessoais, imagens de produtos ou métricas. O site não inclui formulário com envio simulado: contato por e-mail, WhatsApp, LinkedIn e GitHub.

Os ícones em `public/icons` vêm de Simple Icons v11 (CC0): https://www.npmjs.com/package/simple-icons/v/11.0.0. Os nomes dos serviços permanecem visíveis e os ícones são decorativos para leitores de tela.

O Mickey em `public/models/mickey` vem de [Steamboat Willie — Animated](https://sketchfab.com/3d-models/steamboat-willie-animated-fd5073a9f0294743b2d6da0909bdb17b), de [Adrian Cojocaru](https://sketchfab.com/FatOfTheLand), sob [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). A animação original de aproximadamente 11 segundos é reproduzida em loop pelo AnimationMixer. A exportação Alembic original usa malhas por quadro e morph targets; `node scripts/prepare-mickey.mjs ../mickey` prepara a versão web com simplificação conservadora, quadros de topologia variável a 15 fps, morph targets interpolados a 7,5 fps e compressão Meshopt. O arquivo binário passa de 462 MB para aproximadamente 19 MB. Materiais monocromáticos, licença e crédito do autor foram mantidos. Quadros inativos não são desenhados e a animação pausa fora da tela ou com movimento reduzido.

A identidade visual usa preto e branco, títulos em Lilita One, contornos e sombras sólidas inspirados em cartoons antigos, com títulos alinhados e sem rotação para um tom mais sóbrio. A textura sutil é estática; não há cintilação. Enter ou espaço pausam/retomam o personagem, e as setas laterais giram a cena.

O cabeçalho alterna português/inglês com i18next (`lib/locales/pt.ts` e `en.ts`) e salva a escolha localmente. O contato reúne GitHub, Gmail, WhatsApp e LinkedIn; os destinos ficam em `lib/contact.ts`.

Os cursores de luva são do conjunto [Hand Mickey Mouse, por NaLexnu](http://www.rw-designer.com/cursor-set/handmickeymd), disponibilizado sob CC BY-NC, com crédito no rodapé e licença original em `public/cursors/LICENSE.txt`. Os arquivos fornecidos são usados sem modificações e apenas em dispositivos com mouse.

As animações de entrada são escalonadas e sem efeitos elásticos. A reação do personagem ao arraste é sutil e se soma à animação original. O modo de movimento reduzido desativa esses efeitos.

## Currículo em PDF e imagem de compartilhamento

O currículo usa `reportlab` e a imagem de compartilhamento (`public/og.png`, 1200x630) usa `pillow`, ambos com as fontes instaladas em `node_modules`:

```sh
python3 -m venv .venv && .venv/bin/pip install reportlab pillow
.venv/bin/python scripts/og/build.py
.venv/bin/python scripts/pdf/build.py
cp output/pdf/joao-victor-fonseca-portfolio-pt.pdf public/joao-victor-fonseca-portfolio.pdf
cp output/pdf/joao-victor-fonseca-portfolio-en.pdf public/joao-victor-fonseca-portfolio-en.pdf
```
