# Formehel Arquitetura | Müller Formehel

Site institucional e portfólio arquitetônico da **Formehel Arquitetura** (Araguaína - TO).

## Desenvolvimento local

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
```

Os arquivos estáticos serão gerados na pasta `dist/`.

## Publicação

- **Vercel**: importe o repositório do GitHub ou faça upload do projeto. O arquivo `vercel.json` já configura o build (`npm run build`), a pasta de saída (`dist`) e o roteamento.
- **Netlify**: importe o repositório do GitHub ou arraste a pasta `dist/` após executar `npm run build`. Os arquivos `netlify.toml` e `public/_redirects` já configuram o deploy.
