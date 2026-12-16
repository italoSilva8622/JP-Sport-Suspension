# 🚗 JP Sport Suspension — Especialistas em Suspensão Automotiva

Landing page institucional e portfólio de projetos desenvolvida para a **JP Sport Suspension**, oficina especializada em suspensão automotiva sob medida localizada em Fortaleza/CE. O site apresenta os serviços oferecidos, uma galeria interativa com projetos reais entregues, a história da oficina desde 2012 e canais rápidos para orçamento e localização.

![Status do Projeto](https://img.shields.io/badge/STATUS-Concluido-y)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

---

## 🔗 Demonstração

Acesse o projeto online no GitHub Pages: **[JP Sport Suspension — Site Oficial](https://italosilva8622.github.io/JP-Sport-Suspension/)**

![Preview do Projeto](./assets/img/Preview/Hero-principal.png)
![Preview do Projeto](./assets/img/Preview/Bento-grid.png)
![Preview do Projeto](./assets/img/Preview/Gallery.png)
![Preview do Projeto](./assets/img/Preview/About.png)
![Preview do Projeto](./assets/img/Preview/Contatos.png)


---

## ✨ Funcionalidades e Destaques

* **Galeria de Projetos em Bento Grid + Modal Interativo:** Exibição de 15 projetos reais (como BMW 320i, Honda Civic, Troller T-4, Hilux SRX e clássicos) com modal em tela cheia.
* **Visualizador Avançado de Fotos:** Suporte a miniaturas, pré-carregamento de imagens vizinhas, navegação por teclado (`ESC`, `←`, `→`), gestos de arrastar (*swipe*) no mobile e **zoom interativo** com clique duplo ou toque duplo.
* **Orçamento Contextual via WhatsApp:** Botão dentro de cada projeto que gera automaticamente uma mensagem personalizada no WhatsApp já informando o modelo do veículo visualizado.
* **Status da Oficina em Tempo Real:** Indicador dinâmico que verifica o fuso horário de Fortaleza (`America/Fortaleza`) e informa se a oficina está **"Aberto agora"** ou **"Fechado no momento"** de acordo com o dia e horário de funcionamento.
* **Contadores Animados e Scroll Reveal:** Animações acionadas via `IntersectionObserver` que calculam automaticamente os anos de mercado desde a fundação (2012) e revelam as seções suavemente durante a rolagem.
* **Ações Rápidas de Contato e Localização:** Botões com cópia automática para área de transferência (endereço e telefone) e atalhos diretos para rotas no Google Maps e Waze.
* **Design Responsivo e Identidade Visual:** Layout *dark* com tipografia personalizada, *marquee* contínuo na seção principal e menu hambúrguer adaptado para dispositivos móveis.

---

## 🛠️ Tecnologias Utilizadas

O projeto foi construído do zero com foco em performance e sem dependências externas:

* **HTML5:** Estrutura semântica e meta tags configuradas para SEO e compartilhamento social (`Open Graph`).
* **CSS3:** Variáveis CSS (`:root`), CSS Grid (Bento Grid), Flexbox, animações com `@keyframes` e media queries para responsividade completa.
* **JavaScript (Vanilla):** Manipulação do DOM, `IntersectionObserver`, `Clipboard API`, eventos de toque/arraste e controle de estado do modal.

---

## 📂 Estrutura de Pastas

```text
📁 JP-Sport-Suspension
 ├── 📁 .vscode/             # Configurações do editor
 ├── 📁 assets/
 │    ├── 📁 css/
 │    │    └── 📄 style.css  # Estilização global, variáveis e responsividade
 │    ├── 📁 img/
 │    │    ├── 📁 Bmw-320/   # Fotos dos projetos (15 pastas por veículo)
 │    │    ├── 📁 Civic/
 │    │    ├── 📁 ...
 │    │    ├── 📁 preview/   # Captura de tela utilizada neste README
 │    │    ├── 🖼️ Johnattan.jpg
 │    │    ├── 🖼️ logo_jp_sport_suspension.png
 │    │    └── 🖼️ Virtus-panel.jpg
 │    └── 📁 js/
 │         └── 📄 script.js  # Galeria, modal com zoom, status e animações
 ├── 📄 index.html           # Estrutura principal da landing page
 └── 📄 README.md            # Documentação do projeto
```

---

## 🚀 Como executar localmente

1. Clone o repositório:
   ```bash
   git clone https://github.com
   ```
2. Acesse a pasta do projeto:
   ```bash
   cd JP-Sport-Suspension
   ```
3. Abra o arquivo `index.html` no seu navegador de preferência ou utilize a extensão **Live Server** no VS Code.

---

## 👨‍💻 Autor

Desenvolvido por **[Italo Silva](https://github.com/italoSilva8622)**.
