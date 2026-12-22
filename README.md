DevLinks

Página de links em estilo neon e terminal, feita para ser meu cartão de visitas online.
Ver o projeto no ar

Sobre | Funcionalidades | Tecnologias | Como rodar | Créditos | Licença

Mostrar imagem

DevLinks no tema escuro DevLinks no tema claro

<p align="center"> <sub>Tema escuro (esquerda) e tema claro (direita)</sub> </p>
💻 Sobre

O DevLinks reúne em uma única página os links que mais importam para a minha vida profissional: portfólio, Instagram e LinkedIn.

O projeto começou a partir do DevLinks da Rocketseat, e eu refiz o visual e parte do comportamento para treinar HTML, CSS e JavaScript na prática.

Acesse o projeto online
✨ Funcionalidades
Tema escuro e tema claro, com botão para alternar
Visual neon com brilho na foto, nos botões e nos ícones
Botões em fonte monoespaçada, com cursor piscando ao passar o mouse
Frase de apresentação que digita e apaga sozinha
Entrada animada dos botões
Respeita quem prefere menos animação (prefers-reduced-motion)
Foco visível para navegação pelo teclado
Layout responsivo para celular e computador
🚀 Tecnologias
HTML
CSS (variáveis, gradientes, box-shadow, animações)
JavaScript (alternância de tema e efeito de digitação)
Git e GitHub Pages
Google Fonts (Inter e JetBrains Mono)
Ionicons (ícones das redes sociais)
🛠️ Como rodar localmente
bash

# clonar o repositório

git clone https://github.com/keshver/projetosite.git

# entrar na pasta

cd projetosite

Depois é só abrir o index.html no navegador. Se preferir, use a extensão Live Server do VS Code, que atualiza a página sozinha a cada alteração.

Estrutura
projetosite/
├── assets/ # imagens e ícones
├── index.html
├── style.css
├── script.js
└── README.md
🎨 Personalização

As cores do brilho ficam em duas variáveis no começo do style.css:

css
--neon: #00f0ff;
--neon-2: #ff2bd6;

Trocar esses dois valores muda o brilho da página inteira. As frases do efeito de digitação ficam na lista phrases do script.js.

🙏 Créditos

Projeto baseado no DevLinks, programa gratuito da Rocketseat para ensino de tecnologias web. O redesign (tema neon, botões em estilo comando, efeito de digitação e foto) é de Keshiner Verônica.

📝 Licença

Este projeto está sob a licença MIT. Consulte o arquivo LICENSE para mais detalhes.
