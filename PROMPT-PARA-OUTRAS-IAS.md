# Prompt para criar um kit de Design System alternativo

Não era pra criar sites, não era pra criar um ambiente, não era pra criar nada desse tipo. Quero comparar novos designs de componentes, cores e gráficos numa galeria HTML de amostras isoladas.

Abra e examine o arquivo `design-system-catalog.html` que acompanha este pedido. Ele é a referência para o formato, a organização e as famílias de componentes. Crie seu próprio kit com exemplos visualmente distintos. O catálogo anexado é o ponto de comparação para avaliar o que uma nova proposta melhora.

## Como organizar a galeria

Use uma seção por família, com um menu no topo que leve diretamente às seções. Mostre cada componente em um bloco próprio. Quando houver mais de uma alternativa válida, coloque as opções lado a lado, com os mesmos rótulos e dados para facilitar a comparação. Empilhe as opções no celular quando faltar espaço. Limite as interações a cada amostra. Use composições pequenas somente quando for necessário explicar a relação entre componentes, como duas barras de abas aninhadas.

Inclua uma proposta somente se ela trouxer uma vantagem concreta, como legibilidade, contraste, hierarquia, clareza dos estados, densidade útil ou facilidade de uso por toque e teclado. Em cada amostra, explique brevemente o que mudou, qual problema resolveu e em que situação a proposta funciona melhor. Uma alternativa boa por família basta. Se nenhuma alternativa trouxer uma melhoria clara, mantenha a seção com uma nota curta indicando que não há proposta para ela e siga para a próxima.

## O que mostrar

1. **Cores.** Compare paletas para marca, fundos, superfícies, texto, bordas, seleção e estados de sucesso, aviso e erro. Mostre cada amostra com seu nome e código HEX nos temas claro e escuro.
2. **Ícones.** Compare conjuntos usando as mesmas ações, como Buscar, Editar, Salvar e Excluir. Identifique o conjunto e o nome do ícone. Mostre como fica dentro de um botão só de ícone quando fizer sentido.
3. **Botões.** Mostre alternativas para ações principais, secundárias e destrutivas, com exemplos como Salvar, Cancelar e Excluir. Demonstre estados normal, hover, foco, pressionado, desativado e carregando quando aplicável.
4. **Chips, badges e pills.** Um chip de filtro seleciona ou remove um critério, como Matéria ou Banca. Um chip de ação executa um comando, como Importar. Um badge ou pill informa um estado, como Pendente, Em revisão ou Concluído. Mostre como distinguir essas funções. Inclua seleção múltipla, remoção individual e limpar filtros.
5. **Toolbars.** Uma toolbar agrupa ações sobre o conteúdo atual. Demonstre busca, filtros, ordenação, alternância entre lista e cartões e ações em lote em um bloco pequeno. Mostre como aparecem a contagem e as ações quando há itens selecionados. Inclua a adaptação para celular.
6. **Navbars, abas e controles segmentados.** Mostre esses níveis em amostras separadas. Uma navbar global troca a área, como Painel, Questões ou Configurações. As abas de página trocam a seção, como Geral e Gráficos. As subabas trocam a visão dentro de Gráficos, como Evolução, Matérias, Horas e Consistência. Um controle segmentado altera um parâmetro da visão atual, como o período Semana, Mês ou Ano. Para demonstrar abas aninhadas, faça um único bloco pequeno com a barra Geral/Gráficos, as subabas de Gráficos e um painel curto que muda ao selecionar uma opção.
7. **Painéis e formulários.** Um painel agrupa conteúdo relacionado. Compare superfícies e densidade com exemplos pequenos. Mostre também campos de texto, textarea, dropdown, checkbox e switch, incluindo estados relevantes de foco, erro e desativado.
8. **Alertas e feedback.** Demonstre alertas informativos, de sucesso, aviso e erro. Inclua alternativas para spinner, estado vazio e rodapé de modal, com ações como Cancelar e Confirmar.
9. **Métricas e gráficos.** Mostre cartões de métricas e amostras de gráficos de linha, barras, rosca e mapa de atividade. Use dados fictícios e, ao comparar o mesmo tipo de gráfico, use os mesmos dados. Demonstre como cores, legendas, rótulos ou tooltips melhoram a leitura.

## Identifique a origem de cada amostra

Mostre no próprio bloco o nome exato da biblioteca ou sistema de design e o nome do componente, como **Radix UI Primitives · Tabs**, **Radix Themes · Button** ou **Material Design 3 · Filter Chip**. Inclua o link da documentação quando houver. Use **Implementado com** se usou a biblioteca, **Inspirado em** se criou a implementação com base na referência, ou **Design autoral** se a proposta for própria. Identifique também a origem dos ícones, das paletas e dos gráficos. Se houver várias referências num bloco, indique qual parte veio de cada uma.

## Entrega e revisão

Entregue um único arquivo HTML autocontido, com CSS e JavaScript incorporados, pronto para abrir no navegador sem internet. Faça as demonstrações relevantes funcionarem com clique e teclado, com foco visível e áreas de toque confortáveis. Inclua alternância entre claro e escuro. Ao alternar o tema, a cor de cada amostra e seu código HEX devem mudar juntos quando o valor do token mudar.

Antes de entregar, confira se consigo abrir o HTML e comparar as propostas pela galeria. Cada amostra precisa indicar sua origem e explicar a melhoria em relação ao anexo. Retire propostas que apenas repitam o catálogo atual ou tenham uma vantagem vaga.
