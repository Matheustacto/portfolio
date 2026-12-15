# Matheus Tacto · Portfólio

Do processo manual ao automatizado. Este é o código do meu site: automações, integração de CRMs e sistemas web, em português e inglês.

**Site no ar:** [matheustacto.vercel.app](https://matheustacto.vercel.app) · [LinkedIn](https://www.linkedin.com/in/matheus-tacto-zapella-7703292b7)

## O que tem no site

- **Serviços** com telas em notebook e celular, que ampliam ao clicar.
- **FitFlow**, projeto próprio: app web de treinos, cargas e dieta.
- **Exemplos demonstrativos** de automação de contratos, dashboard de vendas e CRM. Nomes e números são fictícios.
- **Skills** em um círculo de teclas, que funciona com mouse, teclado e toque.
- **Contato** por WhatsApp, e-mail e LinkedIn, com mensagem pronta no idioma da página.

## Tecnologias

- [Next.js 16](https://nextjs.org) (App Router), React 19 e TypeScript
- CSS Modules, sem biblioteca de componentes
- Logos do [Simple Icons](https://simpleicons.org)
- Fontes Poppins e Space Mono

As páginas `/pt` e `/en` são geradas no build, e `/` leva para `/pt`. O site respeita a opção "reduzir movimento" do sistema.

## Como rodar

Precisa do Node.js 22.

```bash
npm install
npm run dev
```

Depois, abra http://localhost:3000.

| Comando | O que faz |
|---|---|
| `npm run dev` | ambiente de desenvolvimento |
| `npm run lint` | verificação do código |
| `npm run build` | versão de produção |
| `npm start` | serve a versão de produção |

## Organização

```
app/             rotas, layout e estilos globais
components/
  effects/       partículas, surgimento ao rolar e digitação
  layout/        menu do topo, troca de idioma e rodapé
  sections/      abertura, boas-vindas, serviços, skills, sobre e contato
  services/      cards de serviço: molduras, galeria e o projeto próprio
  skills/        círculo de skills e logos
  ui/            ícones e links com dica
content/         textos (pt, en) e dados de contato
public/          foto e telas dos projetos
```

## Como editar o conteúdo

| O que mudar | Onde |
|---|---|
| Textos, serviços, skills e mensagens de contato | [content/pt.ts](content/pt.ts) e [content/en.ts](content/en.ts) |
| Telefone, e-mail e LinkedIn | [content/shared.ts](content/shared.ts) |
| Imagens dos serviços | [public/](public/): as que terminam em `-en` aparecem na versão em inglês |
| Cores, fontes e estilo | [DESIGN.md](DESIGN.md) e [app/globals.css](app/globals.css) |

Os dois idiomas seguem o mesmo formato ([content/types.ts](content/types.ts)): se faltar um texto em um deles, o build falha.
