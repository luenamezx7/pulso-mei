# Pulso MEI — Painel financeiro

Tela principal (dashboard) do **Pulso MEI**, uma fintech de organização e gestão financeira para o microempreendedor individual.
Atividade da Fase 3 (FIAP): recriar uma tela do projeto Fintech com **HTML, CSS e Tailwind CSS**.

## Como abrir
Abra o arquivo `index.html` direto no navegador (duplo clique). **Não precisa de internet nem de instalação.**
O CSS do Tailwind já está compilado em `css/style.css`.

## Estrutura
```
index.html          → estrutura da tela (HTML)
css/style.css       → CSS final, gerado pelo Tailwind CSS
src/input.css       → CSS-fonte: diretivas do Tailwind + componentes da identidade visual (@apply)
tailwind.config.js  → paleta (preto, branco, azul royal), fontes e raios
img/                → logo e avatar (SVG)
```

## Identidade visual
- Cores: preto `#0A0A0B`, branco, cinza claro `#F6F6F7` e azul royal suave `#3D5BD9`
- Cards com borda fina, raio de 16px e números tabulares
- Responsivo: menu lateral no desktop, barra inferior no mobile e grid que se reorganiza por breakpoint (`sm`, `xl`, `lg`)

## Recompilar o CSS (opcional)
```bash
npm install
npm run build   # ou: npm run dev (modo watch)
```
