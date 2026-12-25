# Portfólio de Mohamad Assaf

Next.js (App Router), TypeScript, Tailwind CSS, Motion e Three.js com React Three Fiber.

## Rodar

```
npm install
npm run dev
```

Abra http://localhost:3000. Antes de publicar, confira com `npm run build`.

## Onde editar

| O quê | Arquivo |
|---|---|
| E-mail, LinkedIn, GitHub | `src/data/site.ts` |
| Projetos (links, textos, capturas de tela) | `src/data/projects.ts` |
| Carreira acadêmica e profissional | `src/data/experience.ts` |
| Conquistas e eventos (destaque, cartões e lista curta) | `src/data/events.ts` |
| Habilidades | `src/data/skills.ts` |
| Demais textos, em inglês e português | `src/data/dictionary.ts` |
| Cores e fontes | `src/app/globals.css` |
| Currículos em PDF | `public/cv` (um por idioma) |

- **Link de projeto:** preencha `github` ou `demo` no projeto e o botão aparece.
- **Captura de tela:** salve em `public/images/projects` e preencha `screenshots`. A primeira vira a capa. Para usar um vídeo no lugar dela, salve em `public/videos` e preencha `video`.
- **Ampliar imagem:** envolva a imagem em `Lightbox` (`src/components/ui/Lightbox.tsx`) com a lista de fotos do grupo.
- **Currículo:** edite o HTML em `cv`, abra no Chrome, use Imprimir, Salvar como PDF, e salve em `public/cv` com o mesmo nome.
- **Logo de ferramenta:** copie o `path` de simpleicons.org para `src/data/logos.ts`, com o mesmo nome usado em `skills.ts`.
- **Projeto novo:** acrescente em `projects.ts` com `screenshots`. Se foi em grupo, preencha `team`.

## Escultura do hero

`src/lib/sculpture.ts` calcula a forma: cada andar é o cruzamento de um corte do M (visto de frente) com um
corte do A (visto de lado). `HeroScene.tsx` só desenha e anima o resultado.

## Publicar

Na Vercel, importe o repositório e configure as variáveis de `.env.example`:

- `NEXT_PUBLIC_SITE_URL`: endereço final do site.
- `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM`: envio do formulário. Sem elas, o formulário avisa que está
  indisponível e mostra o e-mail.

`package.json` fixa o `magic-string` em 0.30 porque a versão 1 não carrega no Node 21.3. Com Node 22.12 ou mais
novo, o bloco `overrides` pode sair.
