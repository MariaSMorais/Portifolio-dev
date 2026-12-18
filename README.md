<img width="1920" height="1080" alt="Template github (1)" src="https://github.com/user-attachments/assets/96bdbd75-2a67-4edf-b1be-19ac06eb8369" />


# Portfólio — Maria Morais

Portfólio pessoal de **Maria Morais**, desenvolvedora Full Stack. O site apresenta minhas tecnologias, projetos em destaque, serviços e formas de contato.

## Sobre o projeto

Este é um site estático desenvolvido com HTML, CSS e JavaScript puro. Não utiliza frameworks, backend ou processo de build.

O layout tem tema escuro e é organizado em quatro seções:

- **Apresentação:** introdução, tecnologias e animações no nome e no indicador de navegação.
- **Projetos:** carrossel horizontal com navegação por botões, rolagem suave e ajuste aos cards.
- **Serviços:** apresentação dos serviços de desenvolvimento de interfaces, APIs e bancos de dados, e DevOps.
- **Contato:** links para LinkedIn, GitHub, Gmail e WhatsApp.

O link de e-mail abre a composição do Gmail com destinatário, assunto e mensagem pré-preenchidos. É necessário estar conectado à conta Google para enviar a mensagem.

## Tecnologias

- HTML5
- CSS3
- JavaScript
- Google Fonts: Asap, Inconsolata e Maven Pro

## Como executar

Não é necessário instalar dependências nem executar `npm install`.

### Com Python

Na pasta raiz do projeto, inicie um servidor local:

```bash
python -m http.server 8000
```

Depois, acesse [http://localhost:8000](http://localhost:8000) no navegador.

### Com Live Server no VS Code

1. Abra a pasta do projeto no VS Code.
2. Instale a extensão **Live Server**, caso ainda não esteja instalada.
3. Clique com o botão direito em `index.html` e selecione **Open with Live Server**.

Usar um servidor local é recomendado para que os caminhos dos arquivos e das imagens de fundo sejam carregados corretamente.

## Estrutura

```text
Portifolio-dev/
├── assets/
│   ├── icons/       # Ícones de tecnologias e redes sociais
│   ├── images/      # Imagens dos projetos
│   ├── avatar.svg
│   ├── Background_Contacts.png
│   └── Background_Intro.png
├── styles/
│   ├── index.css    # Importa os módulos de estilo
│   ├── global.css   # Tokens, tipografia e estilos base
│   ├── hero.css
│   ├── projects.css
│   ├── cards.css
│   ├── services.css
│   ├── links.css
│   ├── footer.css
│   ├── tags.css
│   └── utility.css
├── index.html
├── script.js        # Navegação do carrossel de projetos
└── README.md
```

## Contato

Os links de contato estão disponíveis no rodapé do site. O botão de WhatsApp abre uma conversa com o número configurado no projeto; o botão **E-mail** abre uma nova composição no Gmail.
