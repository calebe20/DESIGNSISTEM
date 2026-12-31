# Prompt para criar um catálogo de propostas para o Design System do EstudoPro

Crie **um catálogo HTML de amostras interativas por IA**. Proponha novos designs e novas implementações visuais para **componentes que já existem** em `design-system-catalog.html`. Esse arquivo é a referência obrigatória para identificar o que existe e avaliar o que cada proposta melhora.

Para cada proposta, localize primeiro o componente correspondente no catálogo principal. Preserve a finalidade, o contexto de uso e os dados necessários à comparação. Explore, por exemplo, novas hierarquias, formas, cores, superfícies, densidades e tratamentos de estados. **Uma proposta é uma nova versão de um componente existente.** Não invente componentes, famílias, telas de produto, funcionalidades ou fluxos que o catálogo principal não apresente. Se uma família não tiver uma melhoria clara, mantenha a seção com a nota “Esta IA não apresentou uma proposta para esta família.”

## Estrutura obrigatória

Abra `design-system-catalog.html` no navegador e examine um dos catálogos reorganizados em `catalogos/`, como `catalogos/design-system-catalog-carbon-high.html`. Use o principal como referência dos componentes e use a versão reorganizada como modelo de entrega. Reproduza o cabeçalho compacto com título, identificação da IA e controle Claro/Escuro, os atalhos de navegação, a ordem das seções e o formato dos blocos de amostra. Aplique a identidade visual proposta dentro das demonstrações.

**Use as 16 seções abaixo, nesta ordem, com os mesmos rótulos de menu, títulos e identificadores.** Os atalhos do menu devem levar às seções correspondentes. Mantenha todas as seções, mesmo quando estiverem vazias.

| Menu | ID da seção | Título da seção | Conteúdo |
| --- | --- | --- | --- |
| Cores | `colors` | Cores | Variações de tokens existentes. Mostre nome, amostra e valor HEX do tema ativo. |
| Ícones | `icons` | Ícones | Variações de ícones para as mesmas ações, identificadas pelo conjunto e pelo nome do ícone. |
| Gráficos | `charts` | Gráficos | Variações dos gráficos já presentes. Use os mesmos dados em cada comparação. |
| Aprovados | `approved` | Componentes aprovados pelo Conselho | Reserve para aprovações registradas no catálogo principal. Indique que as propostas da IA aguardam avaliação. |
| Botões | `buttons` | DsButton / DsIconButton | Hierarquia, ações e estados dos botões existentes. |
| Chips | `chips` | Chips / Toolbar | Chips de filtro e ação. Inclua aqui as variações das toolbars existentes. |
| Badges | `badges` | DsBadge / SectionLabel | Badges e rótulos de seção já presentes no catálogo. |
| Painéis | `panels` | DsPanel | Variações de superfície e densidade para painéis existentes. |
| Alertas | `alerts` | DsAlert | Variações dos alertas existentes e de seus estados. |
| Forms | `forms` | Forms (Field, Input, Switch, Checkbox) | Campos de texto, textarea, dropdown, switches e checkboxes existentes. |
| Nav / Tabs | `nav` | TabNavBar / TabNavButton | Navegação, abas, subabas e controles segmentados presentes no catálogo. |
| Stats | `stats` | DsStatCard / DsStatCardGrid | Variações dos cartões de métricas e de seu agrupamento. |
| Feedback | `feedback` | Spinner / EmptyState | Variações dos indicadores de carregamento e estados vazios existentes. |
| Modal footer | `modal` | ModalFooter | Variações do rodapé de modal com as ações do componente correspondente. |
| Pills | `pills` | StudyStatusPill / StudyActionPill | Pills de estado e de ação do EstudoPro. |
| Alternativas | `alternatives` | Bibliotecas e alternativas | Referências das propostas e documentação das bibliotecas utilizadas ou consultadas. |

Mantenha **Chips, Badges e Pills** em seções distintas. A mesma regra vale para **Painéis, Alertas, Forms, Feedback e Modal footer**, assim como para **Gráficos e Stats**. Quando uma demonstração precisar combinar famílias, coloque o bloco na seção principal e use um link direto para ele nas demais seções pertinentes.

## Como apresentar cada proposta

Use bordas quase invisíveis, finas e em tom próximo ao fundo, nos modos claro e escuro. Para separar superfícies, prefira uma diferença leve de fundo, espaçamento ou uma sombra suave e difusa. Evite bordas fortes, grossas ou tracejadas e sombras pesadas. Mantenha legíveis os textos e ícones e preserve a visibilidade dos limites necessários para identificar controles, do foco de teclado e dos estados interativos.

Use um bloco por componente, nesta ordem:

1. **Título e origem.** Identifique o componente correspondente no catálogo principal e nomeie a proposta. Informe o sistema, a biblioteca ou o conjunto de ícones e inclua o link da documentação, quando houver. Use **Implementado com** para uma biblioteca efetivamente usada, **Inspirado em** para uma referência de design e **Design autoral** para uma solução própria.
2. **Demonstração.** Mostre o componente atual e a proposta lado a lado quando isso ajudar a avaliar a diferença, usando os mesmos rótulos, estados e dados. Empilhe as amostras no celular. Mantenha cada interação dentro do seu bloco.
3. **Justificativa.** Explique o que mudou, qual limitação do componente atual a proposta resolve e onde a melhoria aparece. Priorize diferenças demonstráveis, como leitura, contraste, hierarquia, clareza de estado ou facilidade de uso com toque e teclado.

Uma alternativa sólida por componente basta. Inclua composições pequenas somente quando elas explicarem a relação entre componentes existentes, como abas e subabas. Garanta que os controles de demonstração funcionem com clique e teclado, tenham foco visível e respondam à troca de tema. Nas amostras de cores, atualize a cor e o código HEX juntos.

## Entrega e envio para o Git

Salve **um único HTML autocontido por IA**, com CSS, JavaScript e recursos necessários incorporados. O arquivo deve abrir diretamente no navegador, inclusive sem internet.

- **Pasta:** `catalogos/` na raiz do repositório. Use esse caminho também no GitHub.
- **Nome:** `design-system-catalog-<nome-da-ia>.html`. Use minúsculas e hífens no identificador da IA. Inclua a versão ou variante quando conhecida, como em `catalogos/design-system-catalog-muse-spark-1.3.html` e `catalogos/design-system-catalog-carbon-high.html`.
- **Git:** quando o envio for solicitado, adicione ao commit o HTML da sua IA nesse caminho e publique-o no repositório indicado. Mantenha `design-system-catalog.html` como referência na raiz e preserve os arquivos das outras IAs.

Antes de entregar, abra o HTML salvo e confirme que os 16 atalhos funcionam, as seções seguem a ordem da tabela e as amostras cabem em desktop e celular. Teste a troca Claro/Escuro e confira se cada proposta aponta para um componente real do catálogo principal e explica uma melhoria concreta. Informe na entrega o caminho exato do HTML.
