# Portfólio de Pablo Pellizzari Bisollo

Site em React e Vite.

[Ver portfólio online](https://portfolio-pablo-pellizzari.vercel.app)

## Desenvolvimento local

```sh
npm ci
npm run dev
npm run lint
npm run build
```

O build fica em `dist/`. Use `npm run preview` para conferir essa versão localmente.

## Editar o portfólio

- `src/App.jsx` reúne a apresentação, os estudos e o contato.
- `src/components/Projects.jsx` renderiza os cartões e a lista de repositórios.
- `src/data/projects.js` concentra os projetos, suas descrições e seus links. Adicione `description` e `demo` ao projeto de traduções quando esses dados estiverem disponíveis.
- `src/style.css` define cores, tipografia e a largura da coluna grafite sobre a imagem de fundo.
- `src/assets/black-hole.jpg` é o fundo local de reserva das laterais. Quando há conexão, as laterais exibem a [ilustração de FECYT e IAC](https://unsplash.com/photos/17hchodU6sA).
