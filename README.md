# Matheus Ferreira Folgado

**Português** · [Español](README.es.md)

### Administração · Gestão de processos · Tecnologia

Bacharel em Administração, com mais de três anos de experiência em rotinas administrativas, atendimento e suporte a operações. Em logística de última milha, trabalhei com análise de pré-faturamento, roteirização, acompanhamento de motoristas, prevenção de perdas e indicadores operacionais.

Em projetos independentes, desenvolvo sistemas, integro dados e automatizo rotinas administrativas e logísticas. Curso pós-graduação em Inteligência Artificial para Devs.

## Experiência profissional

- **Auxiliar Administrativo I | Transporte e logística:** análise de pré-faturamento, fretes, descontos e divergências; acompanhamento de rotas, bases e motoristas; suporte a fechamentos e melhoria de processos.
- **Assistente de Atendimento | Área Azul:** atendimento multicanal, validação documental, abertura e fechamento de loja, lançamentos no TOTVS e classificação de centros de custo.
- **Estágio Administrativo | Prefeitura de São Sebastião:** organização de documentos, atualização de bases de dados, atendimento telefônico e apoio a diferentes setores.

## Competências e tecnologias

- **Gestão e operações:** Excel, Google Sheets, TOTVS, Wickos, análise de dados, indicadores (KPIs), requisitos e regras de negócio.
- **Desenvolvimento e dados:** JavaScript, TypeScript, React, Next.js, Node.js, C#/.NET, HTML, CSS, Tailwind CSS, SQL, PostgreSQL, Supabase e APIs REST.
- **Qualidade e infraestrutura:** Git/GitHub, GitHub Actions, Vitest, Playwright, CI/CD, Railway, Vercel e desenvolvimento assistido por IA.

## Projetos em destaque

### ARCHI

**Protótipo de plataforma modular para gestão operacional**

Projeto independente que reúne módulos administrativos e operacionais em uma interface comum. O protótipo explora autenticação, controle de acesso por perfil e integração de módulos, incluindo prevenção de perdas e atendimento.

### MLDDS — Automação de Processos Logísticos

Solução desktop integrada para automação de processos logísticos, com aplicação de regras de negócio, integração de dados, roteirização, validações e rastreabilidade operacional.

**Stack:** C# · .NET 8 · WPF · Integrações de dados · Automação

### Site ALC & Pereira Filho

Protótipo de um site institucional para a transportadora, pensado como proposta para substituir o site da empresa. O projeto não teve continuidade e permaneceu na fase de protótipo.

## Experiência visual do portfólio

A direção visual do portfólio é editorial, em grafite e prata, com um escritório 3D como fundo e conteúdo estável acima da cena. O projeto fornecido em `archviz-dev-office.zip` está versionado em `integrations/office-background/`, com sua versão compilada em `public/office/`.

- **GSAP ScrollTrigger:** uma timeline mantém a câmera estática até metade da página, aproxima fisicamente a estação na segunda metade e retorna ao enquadramento centralizado na seção final. O percurso é reversível com o scroll e não usa órbita automática nem zoom por CSS.
- **GSAP nos conteúdos:** evolução do histórico profissional e da metodologia conforme cada elemento atravessa a viewport; animação de perspectiva da visualização ARCHI.
- **Motion for React:** preserva o reveal tipográfico dos títulos e a barra de progresso de leitura.
- **Cenário visual:** Three.js / React Three Fiber em um iframe local, isolando o React 18 da cena do React 19 do site. Texturas legíveis, chuva leve, até 30 fps no desktop e 24 no celular, carregamento adiado e pausa em abas inativas.
- **Acessibilidade:** respeita `prefers-reduced-motion` e preserva a leitura com conteúdo sem animação obrigatória.
- **Identidade:** monograma `MF` do brand kit local, preservado com os demais conteúdos do site.
- **Publicação:** Railway, serviço `ofmrmatte`, branch `main`.

A logo principal do Hero mantém o tamanho original de 440 px no desktop, 290 px no tablet e 230 px no celular, preservando a proporção e sem animação de subida. Após o contato, `#imersao` deixa a aproximação da estação visível sem cartões sobre os monitores. A seção `#escritorio` oferece 160svh para o encerramento: câmera estabilizada, escritório em tela cheia, cabeçalho oculto e uma assinatura institucional discreta.

Para atualizar a cena, execute `npm run build:office`, versione o código e a saída juntos e rode `npm run lint` e `npm run build`. O Railway continua construindo somente o aplicativo Next na raiz. Detalhes em [integrations/office-background/INTEGRATION.md](integrations/office-background/INTEGRATION.md). Os créditos dos assets ficam acessíveis pelo rodapé, em `/office/ASSET_CREDITS.md`.

## Formação acadêmica

- **Bacharelado em Administração** | Centro Universitário FAM, concluído em junho de 2026.
- **Pós-graduação em Inteligência Artificial para Devs** | Faculdade Unyleya, em andamento desde setembro de 2026.

## Idiomas

Português nativo. Espanhol e inglês: leitura e escrita técnica, com conversação em desenvolvimento.

## Contato

- LinkedIn: [linkedin.com/in/mrmatte](https://linkedin.com/in/mrmatte)
- GitHub: [github.com/ofmrmatte](https://github.com/ofmrmatte)
- Portfólio: [ofmrmatte-production.up.railway.app](https://ofmrmatte-production.up.railway.app)

---

> Meu foco é conectar visão de negócio, processos e tecnologia para transformar problemas operacionais em soluções digitais confiáveis.

## Aplicativos independentes no monorepo

Além do portfólio Next.js implantado a partir da raiz, este repositório mantém aplicativos isolados em `apps/`. Cada aplicativo tem suas dependências e seu processo de deploy, sem alterar o serviço principal do Railway.

- **Consumo por Convicção** — diretório de declarações institucionais públicas de estabelecimentos, com busca por cidade e UF, envio anônimo de fontes, moderação antes de publicar e contestação. Código em [apps/consumo-por-conviccao](apps/consumo-por-conviccao), com [instruções de execução](apps/consumo-por-conviccao/README.md). Aplicativo FastAPI/Python, com testes próprios em `.github/workflows/consumo-por-conviccao.yml`. **Não faz parte do build Next.js da raiz e não foi publicado automaticamente no Railway.**
