const S = {
 1:"Transformação digital",
 2:"Transformação de dados",
 3:"Inteligência artificial",
 4:"Infraestrutura e aplicações",
 5:"Confiança e segurança",
 6:"Operações e custos"
};
const W = {1:"~18%",2:"~18%",3:"~18%",4:"~18%",5:"~18%",6:"~10%"};

/* Cada questão: s = seção, q = enunciado, k = quantas corretas (1 ou 2), o = [texto, explicação].
   As k primeiras alternativas são as corretas; a ordem é embaralhada na tela. */
const Q = [
/* ===== Seção 1 ===== */
{s:1,k:1,q:"Um e-commerce recebe 10 vezes mais acessos na Black Friday e quer capacidade só nesses dias, sem comprar servidores para o pico. Qual benefício da nuvem resolve isso?",o:[
["Escalabilidade (elasticidade)","Recursos crescem e diminuem conforme a demanda, e você paga pelo que usou no período."],
["Residência de dados","Trata de onde os dados ficam guardados fisicamente, não de capacidade para picos."],
["Investimento de capital (CapEx)","CapEx é comprar infraestrutura antecipadamente, justamente o que a empresa quer evitar."],
["Aprisionamento ao fornecedor (lock-in)","Lock-in é um risco de depender de um fornecedor, não um benefício."]]},
{s:1,k:1,q:"Uma equipe quer usar um software cujo código-fonte é público e pode ser modificado e redistribuído. Que termo descreve isso?",o:[
["Open source (código aberto)","O código fica disponível para qualquer pessoa ver, alterar e distribuir, conforme a licença."],
["Open standard (padrão aberto)","Padrão aberto é uma especificação pública que várias empresas implementam; não implica que o código de um produto seja aberto."],
["SaaS","SaaS é um modelo de entrega de software pronto pela internet; o código normalmente é fechado."],
["Infraestrutura gerenciada","Fala de quem opera a infraestrutura, não de acesso ao código."]]},
{s:1,k:1,q:"Uma empresa receia ficar presa a um único provedor de nuvem. Qual diferencial do Google Cloud responde diretamente a essa preocupação?",o:[
["Abertura e interoperabilidade (padrões abertos, multicloud)","Tecnologias abertas e ferramentas que funcionam em várias nuvens reduzem o lock-in."],
["Rede global privada","Melhora desempenho e alcance, mas não resolve a dependência de fornecedor."],
["AI Hypercomputer","É a infraestrutura de IA (GPUs, TPUs); não trata de portabilidade entre provedores."],
["Data centers próprios","Ajuda em segurança e eficiência, não em evitar lock-in."]]},
{s:1,k:1,q:"Um assistente recebe o objetivo «repor o estoque», consulta níveis, escolhe o fornecedor, cria o pedido e avisa o comprador, com pouca intervenção humana. Que tipo de IA é essa?",o:[
["IA agêntica","Agentes planejam e executam ações em várias etapas, usando ferramentas, para atingir um objetivo."],
["IA generativa apenas","IA generativa cria conteúdo (texto, imagem); aqui o destaque é agir em várias etapas, não só gerar."],
["Business intelligence","BI mostra dados em relatórios e painéis para pessoas decidirem; não executa ações."],
["Regra fixa de automação","Uma regra fixa não planeja nem escolhe entre caminhos; o cenário descreve decisão e uso de ferramentas."]]},
{s:1,k:1,q:"Uma empresa mantém o ERP no próprio data center e roda o site de vendas no Google Cloud, com os dois integrados. Qual arquitetura é essa?",o:[
["Nuvem híbrida","Combina ambiente on-premises (ou nuvem privada) com nuvem pública, trabalhando juntos."],
["Multicloud","Multicloud é usar mais de um provedor de nuvem pública."],
["Nuvem privada","Nuvem privada é só infraestrutura dedicada à empresa, sem nuvem pública."],
["Nuvem pública pura","Haveria só o provedor público, sem o data center próprio."]]},
{s:1,k:1,q:"Uma empresa usa Google Cloud para análises e outro provedor público para e-mail corporativo. Qual termo descreve esse uso?",o:[
["Multicloud","Usar serviços de dois ou mais provedores de nuvem pública."],
["Nuvem híbrida","Híbrida exige combinação com ambiente on-premises ou privado."],
["Edge computing","Edge é processar perto do usuário; não tem relação com usar vários provedores."],
["Nuvem privada","Não há infraestrutura dedicada no cenário."]]},
{s:1,k:1,q:"Para que uma aplicação continue no ar se um data center falhar, onde ela deve ser implantada?",o:[
["Em várias zonas da mesma região (ou em várias regiões)","Zonas são áreas isoladas dentro de uma região; distribuir entre elas evita um único ponto de falha."],
["Em uma única zona com mais memória","Mais recursos não protegem contra a falha da zona inteira."],
["Em um ponto de presença de borda (edge)","A borda aproxima conteúdo do usuário, não hospeda a aplicação para alta disponibilidade."],
["Em um único projeto","Projeto organiza recursos e custos; não define onde eles rodam fisicamente."]]},
{s:1,k:1,q:"Usuários na Ásia reclamam de lentidão ao baixar imagens de um site hospedado nos EUA. O que mais ajuda?",o:[
["Entregar o conteúdo a partir de locais de borda (edge), perto dos usuários","Cachear o conteúdo em pontos de presença próximos reduz a latência."],
["Aumentar a largura de banda do servidor nos EUA","Banda é capacidade; o problema principal é a distância, que gera latência."],
["Trocar o banco de dados","O banco não é o gargalo de arquivos estáticos distantes."],
["Mudar para SaaS","O modelo de serviço não resolve a distância até os usuários."]]},
{s:1,k:1,q:"Em uma chamada de vídeo, há atraso entre a fala e o áudio chegar ao outro lado. Qual conceito de rede descreve esse atraso?",o:[
["Latência","É o tempo que um dado leva para ir de um ponto a outro."],
["Largura de banda","É a quantidade de dados que passa por segundo, não o atraso."],
["DNS","Traduz nomes em endereços IP; não mede atraso."],
["Endereço IP","Identifica um dispositivo na rede."]]},
{s:1,k:1,q:"Qual serviço de rede traduz um nome como loja.exemplo.com em um endereço IP?",o:[
["DNS","O Domain Name System resolve nomes legíveis em endereços IP."],
["VPN","Cria um túnel cifrado entre redes; não resolve nomes."],
["Balanceador de carga","Distribui tráfego entre instâncias."],
["Firewall","Permite ou bloqueia tráfego com base em regras."]]},
{s:1,k:1,q:"Uma empresa quer e-mail e documentos para os funcionários, sem administrar servidores, sistemas nem atualizações. Qual modelo?",o:[
["SaaS","O provedor entrega o software pronto e cuida de tudo; ex.: Google Workspace."],
["PaaS","Em PaaS você ainda desenvolve e implanta seu código na plataforma."],
["IaaS","Em IaaS você gerencia sistema operacional e aplicações."],
["On-premises","Exigiria comprar e manter os próprios servidores."]]},

/* ===== Seção 2 ===== */
{s:2,k:1,q:"Uma empresa quer guardar barato dados brutos de muitos formatos (logs, imagens, CSV) para análises futuras ainda não definidas. Qual tipo de armazenamento?",o:[
["Data lake","Guarda dados brutos em qualquer formato, em grande volume e baixo custo, para uso posterior."],
["Data warehouse","Guarda dados estruturados e organizados para análise; não é o lugar de dados brutos variados."],
["Banco transacional","Feito para operações do dia a dia (inserir, atualizar), não para acumular dados brutos."],
["Cache em memória","Guarda dados temporários para respostas rápidas."]]},
{s:2,k:1,q:"A diretoria quer relatórios sobre 5 anos de vendas, com dados limpos e estruturados de vários sistemas. Qual tipo de armazenamento?",o:[
["Data warehouse","Consolida dados estruturados e históricos para consultas analíticas; ex.: BigQuery."],
["Data lake","Serve para dados brutos; para relatórios consolidados, o warehouse é o mais adequado."],
["Banco de documentos","Atende aplicações com dados flexíveis, não relatórios analíticos de grande volume."],
["Armazenamento de bloco","É disco para máquinas virtuais."]]},
{s:2,k:1,q:"Uma rede de supermercados usa os dados de compras do próprio programa de fidelidade. Que tipo de dado é esse?",o:[
["Dado de primeira parte (first-party)","Coletado diretamente pela empresa junto aos próprios clientes."],
["Dado de segunda parte (second-party)","É o dado de primeira parte de outra empresa, compartilhado com você por parceria."],
["Dado de terceira parte (third-party)","É comprado de agregadores que não têm relação direta com seus clientes."],
["Dado não estruturado","Fala do formato, não da origem; dados de compras costumam ser estruturados."]]},
{s:2,k:1,q:"Os eventos de um aplicativo chegam em JSON, com campos que variam de um evento para outro. Como classificar esses dados?",o:[
["Semiestruturados","Têm alguma organização (chaves e valores), mas sem esquema fixo de tabela."],
["Estruturados","Seguiriam um esquema fixo de linhas e colunas."],
["Não estruturados","Seriam vídeos, imagens, áudio ou texto livre, sem organização interna."],
["Dados de terceira parte","Isso descreve a origem, não o formato."]]},
{s:2,k:1,q:"Na cadeia de dados (gênese, coleta, processamento, armazenamento, análise, ativação), em qual etapa um sistema envia automaticamente uma oferta personalizada com base na análise?",o:[
["Ativação","É quando os insights viram ação: decisões, campanhas, automações."],
["Coleta","É a captura dos dados; ainda não há ação de negócio."],
["Processamento","Limpa e transforma os dados para uso."],
["Análise","Gera o insight; a ação que vem depois é a ativação."]]},
{s:2,k:1,q:"Uma empresa tem dados em outra nuvem e quer analisá-los com SQL do BigQuery sem copiar tudo para o Google Cloud. Qual opção?",o:[
["BigQuery Omni","Permite consultar dados que estão em outras nuvens, reduzindo silos e movimentação de dados."],
["Transfer Appliance","É para enviar dados fisicamente ao Google, o oposto do pedido."],
["Cloud SQL","Banco relacional transacional; não consulta dados em outras nuvens."],
["Memorystore","É cache em memória."]]},
{s:2,k:1,q:"Uma empresa usa PostgreSQL e precisa de alto desempenho para transações e também para consultas analíticas sobre os mesmos dados, com serviço gerenciado. Qual produto?",o:[
["AlloyDB","Banco gerenciado compatível com PostgreSQL, voltado a alto desempenho em cargas transacionais e analíticas."],
["Bigtable","É NoSQL de colunas largas; não é compatível com PostgreSQL."],
["Firestore","É banco de documentos NoSQL para apps."],
["Cloud Storage","É armazenamento de objetos, não banco relacional."]]},
{s:2,k:1,q:"Um sistema de reservas precisa de banco relacional com transações consistentes em vários continentes e escala praticamente ilimitada. Qual produto?",o:[
["Spanner","Relacional, distribuído globalmente, com escala horizontal e alta disponibilidade."],
["Cloud SQL","Relacional gerenciado, mas regional e com limite de escala."],
["Bigtable","NoSQL; não oferece transações relacionais entre várias linhas."],
["BigQuery","Data warehouse analítico, não banco transacional de reservas."]]},
{s:2,k:1,q:"Os arquivos de um bucket têm padrão de acesso imprevisível. A empresa quer que eles mudem sozinhos para a classe de armazenamento mais econômica. Qual recurso?",o:[
["Autoclass","Move objetos automaticamente entre classes conforme o acesso real."],
["Classe Archive fixa","Seria cara se os arquivos voltassem a ser acessados com frequência."],
["Classe Standard fixa","Desperdiça dinheiro com arquivos que quase não são acessados."],
["Persistent Disk","É disco de VM, não classe de armazenamento de objetos."]]},
{s:2,k:2,q:"Quais DOIS produtos formam o caminho típico para ingerir e processar dados em streaming?",o:[
["Pub/Sub","Recebe e entrega mensagens de forma assíncrona, desacoplando produtores e consumidores."],
["Dataflow","Processa fluxos e lotes de forma gerenciada (Apache Beam)."],
["Looker","Visualiza e modela dados; não faz ingestão nem processamento de streaming."],
["Cloud SQL","Banco relacional; não é a peça de ingestão de eventos."],
["Firestore","Banco de documentos para apps."]]},
{s:2,k:1,q:"A empresa quer que todas as áreas vejam métricas com a mesma definição (ex.: receita líquida), em painéis de autoatendimento. Qual produto?",o:[
["Looker","Plataforma de BI com camada semântica que padroniza métricas e democratiza o acesso a dados."],
["Pub/Sub","Mensageria; não cria painéis."],
["Dataflow","Processa dados; não é ferramenta de BI."],
["Spanner","Banco transacional."]]},

/* ===== Seção 3 ===== */
{s:3,k:1,q:"Qual afirmação descreve corretamente a relação entre IA e machine learning?",o:[
["ML é um subconjunto da IA em que sistemas aprendem padrões a partir de dados","IA é o campo amplo; ML é a abordagem que aprende com dados em vez de regras programadas."],
["IA e ML são exatamente a mesma coisa","ML é uma parte da IA, não um sinônimo."],
["IA é um subconjunto do ML","A relação é a inversa."],
["ML só funciona com imagens","ML trabalha com qualquer tipo de dado: texto, números, imagens, áudio."]]},
{s:3,k:1,q:"Uma loja quer criar automaticamente descrições novas para milhares de produtos a partir de atributos básicos. Que tecnologia é mais adequada?",o:[
["IA generativa","Gera conteúdo novo, como textos, a partir de instruções e dados."],
["Business intelligence","Mostra dados existentes; não cria texto novo."],
["Data warehouse","Armazena dados para análise."],
["Balanceamento de carga","É distribuição de tráfego de rede."]]},
{s:3,k:1,q:"O cadastro de clientes tem a mesma pessoa registrada três vezes. Qual dimensão de qualidade de dados está falhando?",o:[
["Unicidade","Cada entidade deveria aparecer uma única vez."],
["Atualidade (timeliness)","Trata de quão recentes os dados são."],
["Completude","Trata de campos faltando, não de duplicidade."],
["Validade","Trata de valores no formato ou faixa corretos."]]},
{s:3,k:1,q:"Um modelo de preços dinâmicos usa dados de estoque do mês passado e erra os preços de hoje. Qual dimensão de qualidade falhou?",o:[
["Atualidade (timeliness)","Os dados não estavam disponíveis a tempo para a decisão."],
["Unicidade","Não há duplicidade no cenário."],
["Consistência","Seria o mesmo dado com valores diferentes em sistemas diferentes."],
["Precisão","Os dados podiam estar corretos para o mês passado; o problema é a defasagem."]]},
{s:3,k:1,q:"Um banco usa IA para aprovar crédito e precisa mostrar ao cliente e ao regulador por que um pedido foi negado. Qual conceito atende isso?",o:[
["IA explicável (explainable AI)","Mostra quais fatores influenciaram a decisão do modelo, parte da IA responsável."],
["IA agêntica","Trata de agir em várias etapas, não de explicar decisões."],
["AutoML","Facilita treinar modelos; não é, por si, explicação de decisões."],
["Escalabilidade","Benefício de capacidade, sem relação com transparência."]]},
{s:3,k:1,q:"Uma empresa quer traduzir tickets de suporte em 20 idiomas já na próxima semana, sem equipe de ML. Qual a melhor opção?",o:[
["Cloud Translation API (modelo pré-treinado)","Pronto para usar por API, implantação rápida e sem treinar modelo."],
["Treinar um modelo do zero","Exige dados, tempo e especialistas; desnecessário para tradução genérica."],
["AutoML com dados próprios","Útil quando o caso é específico do negócio; tradução genérica já é atendida pela API."],
["BigQuery ML","Cria modelos em SQL sobre dados do BigQuery, não é o caminho para tradução pronta."]]},
{s:3,k:1,q:"Uma fábrica tem fotos rotuladas dos próprios defeitos e pouca experiência em ML. Quer um modelo que reconheça esses defeitos específicos. Qual opção?",o:[
["AutoML no Agent Platform","Cria modelos personalizados a partir dos seus dados rotulados, com pouco código."],
["Vision API pré-treinada","Reconhece objetos genéricos, mas não aprende os defeitos específicos da fábrica."],
["Speech-to-Text","Converte fala em texto."],
["Looker","Ferramenta de BI, não treina modelos de visão."]]},
{s:3,k:1,q:"Analistas que dominam SQL querem prever cancelamento de clientes com dados que já estão no BigQuery, sem movê-los. Qual opção?",o:[
["BigQuery ML","Cria e executa modelos de ML com SQL dentro do BigQuery."],
["Exportar para planilhas","Move dados e não oferece ML adequado."],
["Translation API","Não tem relação com previsão de cancelamento."],
["Cloud Run functions","Executa código por evento, não treina modelos com SQL."]]},
{s:3,k:1,q:"Uma empresa vai treinar um modelo grande e precisa de aceleradores especializados com opções flexíveis de consumo. Que componente do Google Cloud é esse?",o:[
["AI Hypercomputer (TPUs e GPUs)","Infraestrutura otimizada para IA, com aceleradores e modelos de consumo flexíveis."],
["Cloud Storage Archive","Armazenamento frio, não computação de IA."],
["Cloud DNS","Resolve nomes."],
["Apigee","Gerencia APIs."]]},
{s:3,k:1,q:"Uma empresa quer uma plataforma única para criar, implantar e governar agentes e modelos com Gemini. Qual produto o guia de 2026 cita para isso?",o:[
["Gemini Enterprise Agent Platform","Plataforma de desenvolvimento de IA do Google Cloud para modelos e agentes. No deck do curso, esse papel aparece como Vertex AI."],
["Looker","BI e painéis."],
["Pub/Sub","Mensageria."],
["Cloud Interconnect","Conexão física de rede."]]},
{s:3,k:2,q:"Na escolha entre API pré-treinada, AutoML e modelo personalizado, quais DOIS fatores o guia cita como critérios?",o:[
["Velocidade de implementação","Quanto mais pronto o modelo, mais rápido entra em uso."],
["Nível de especialização técnica da equipe","Modelos personalizados exigem mais especialistas; APIs exigem menos."],
["Cor da marca da empresa","Não influencia a escolha técnica."],
["Quantidade de zonas da região","É um fator de infraestrutura, não de escolha de solução de IA."],
["Tipo de faturamento (Self Serve ou Invoiced)","Afeta pagamento, não a abordagem de IA."]]},

/* ===== Seção 4 ===== */
{s:4,k:1,q:"Antes de migrar, a empresa precisa saber quais aplicações tem, como elas dependem umas das outras e quais estão prontas para a nuvem. Qual é essa etapa?",o:[
["Descoberta e avaliação (discovery and assessment)","Inventaria cargas de trabalho e dependências para planejar a migração."],
["Rehost","É uma estratégia de migração, que vem depois da avaliação."],
["Retire","É desativar aplicações; só se decide depois de avaliar."],
["Refactor","É reescrever; também depende da avaliação prévia."]]},
{s:4,k:1,q:"Uma aplicação precisa sair do data center em 30 dias, sem mudanças no código. Qual estratégia?",o:[
["Rehost (lift and shift)","Move a aplicação como está, com o mínimo de alterações."],
["Refactor","Exige reescrever código, o que não cabe no prazo."],
["Reimagine","Repensa a aplicação inteira, com o maior esforço de todos."],
["Retain","Manteria a aplicação no data center, o oposto do pedido."]]},
{s:4,k:1,q:"A equipe migra a aplicação e aproveita para trocar o banco mantido em VM por um banco gerenciado, sem reescrever a aplicação. Qual estratégia?",o:[
["Replatform (move and improve)","Leva a aplicação com pequenas otimizações, como usar serviços gerenciados."],
["Rehost","No rehost não haveria troca do banco por serviço gerenciado."],
["Refactor","Exigiria reescrever partes significativas do código."],
["Retire","Seria desligar a aplicação."]]},
{s:4,k:1,q:"Uma aplicação legada exige um sistema operacional específico e um software instalado manualmente. Qual serviço?",o:[
["Compute Engine (máquinas virtuais, IaaS)","Dá controle total sobre o sistema operacional e o software instalado."],
["Cloud Run","Executa contêineres sem controle sobre o sistema operacional do host."],
["Cloud Run functions","Executa pequenas funções por evento."],
["BigQuery","Data warehouse, não executa aplicações."]]},
{s:4,k:1,q:"Uma API em contêiner deve escalar sozinha, até zero sem tráfego, sem a equipe gerenciar servidores nem clusters. Qual serviço?",o:[
["Cloud Run","Executa contêineres de forma serverless, escalando automaticamente."],
["GKE","Orquestra contêineres, mas envolve gerenciar clusters."],
["Compute Engine","Exige gerenciar VMs."],
["Bare metal","Servidores dedicados, o oposto de serverless."]]},
{s:4,k:1,q:"Sempre que uma foto é enviada a um bucket, um pequeno trecho de código deve gerar a miniatura. Qual serviço?",o:[
["Cloud Run functions","Executa funções disparadas por eventos, como um arquivo novo no Cloud Storage. No deck aparece como Cloud Functions."],
["Compute Engine","Uma VM ligada o tempo todo seria mais cara e trabalhosa."],
["GKE","Excesso de complexidade para uma função simples."],
["Looker","Ferramenta de BI."]]},
{s:4,k:1,q:"Dezenas de microsserviços em contêiner precisam de orquestração com controle fino de rede, implantação e escalonamento. Qual serviço?",o:[
["GKE (Google Kubernetes Engine)","Kubernetes gerenciado, com controle detalhado sobre a orquestração."],
["Cloud Run functions","Feito para funções isoladas, não para orquestrar muitos serviços."],
["App Engine","PaaS sem controle de orquestração Kubernetes."],
["Cloud Storage","Armazena objetos."]]},
{s:4,k:1,q:"Um processamento em lote noturno tolera interrupções e precisa do menor custo possível. Qual opção de VM?",o:[
["Spot VMs","Têm grande desconto, mas o Google pode interrompê-las; servem para cargas tolerantes a falhas."],
["VM sob demanda","Preço cheio, sem necessidade aqui."],
["Sole-tenant node","Servidor dedicado, mais caro."],
["Desconto de uso comprometido de 3 anos","Exige compromisso longo; não é ideal para um lote noturno simples."]]},
{s:4,k:2,q:"Um site deve distribuir o tráfego entre várias instâncias e adicionar instâncias quando a carga sobe. Quais DOIS recursos atendem isso?",o:[
["Balanceamento de carga","Distribui as requisições entre as instâncias saudáveis."],
["Autoscaling","Aumenta ou reduz o número de instâncias conforme a carga."],
["Cloud DNS sozinho","Resolve nomes, mas não distribui carga nem cria instâncias."],
["Classe Coldline","É classe de armazenamento."],
["Cloud KMS","Gerencia chaves de criptografia."]]},
{s:4,k:1,q:"Uma empresa tem clusters Kubernetes no Google Cloud, no próprio data center e em outra nuvem, e quer gerenciá-los com políticas consistentes. Qual produto?",o:[
["GKE Enterprise","Gerencia frotas de clusters em ambientes híbridos e multicloud. É o antigo Anthos."],
["Cloud Run","Executa contêineres no Google Cloud, sem gerenciar clusters em outros ambientes."],
["Compute Engine","Fornece VMs."],
["Cloud SQL","Banco relacional."]]},
{s:4,k:1,q:"Uma empresa quer expor APIs públicas para parceiros, com segurança, controle de uso e cobrança por chamada. Qual produto?",o:[
["Apigee API Management","Gerencia, protege, analisa e permite monetizar APIs."],
["Cloud Armor","Protege contra ataques, mas não gerencia nem monetiza APIs."],
["Pub/Sub","Mensageria assíncrona."],
["Cloud Interconnect","Conexão física com o Google."]]},

/* ===== Seção 5 ===== */
{s:5,k:1,q:"No modelo de responsabilidade compartilhada, o que fica sempre com o cliente, em qualquer modelo de serviço?",o:[
["Seus dados e quem tem acesso a eles","O cliente sempre decide o que armazena e configura os acessos."],
["A segurança física dos data centers","É responsabilidade do Google."],
["O hardware dos servidores","Também é do Google."],
["A rede global do provedor","Infraestrutura do provedor."]]},
{s:5,k:1,q:"Um analista precisa só ler objetos de um bucket. Qual prática de IAM é a correta?",o:[
["Conceder um papel predefinido que permite apenas leitura de objetos","Segue o princípio do menor privilégio."],
["Conceder o papel básico de Editor no projeto","Dá muito mais acesso do que o necessário."],
["Conceder Owner temporariamente","Acesso total, contrário ao menor privilégio."],
["Compartilhar a senha de outro usuário","Viola identidade e auditoria."]]},
{s:5,k:1,q:"Qual processo responde à pergunta «quem é você?» ao entrar em um sistema?",o:[
["Autenticação","Verifica a identidade, por exemplo com senha e 2SV ou MFA."],
["Autorização","Define o que a identidade já verificada pode fazer."],
["Auditoria","Registra o que foi feito, depois."],
["Criptografia","Protege dados, não verifica identidade."]]},
{s:5,k:1,q:"Uma empresa já cifra dados em repouso e em trânsito, mas quer proteger também os dados enquanto estão sendo processados na memória. Qual opção?",o:[
["Confidential Computing","Protege dados em uso, cifrando a memória durante o processamento."],
["Cloud Storage Archive","Classe de armazenamento, não protege dados em uso."],
["Cloud VPN","Protege dados em trânsito entre redes."],
["Certificate Manager","Gerencia certificados TLS, que protegem dados em trânsito."]]},
{s:5,k:1,q:"Seguindo Zero Trust, funcionários devem acessar aplicações internas sem VPN, com acesso decidido por identidade e contexto. Qual produto?",o:[
["Identity-Aware Proxy (IAP)","Controla o acesso a aplicações com base em identidade e contexto, sem depender do perímetro da rede."],
["Cloud VPN","É o modelo de perímetro que o cenário quer evitar."],
["Cloud Interconnect","Conexão física de rede."],
["Cloud Logging","Registra eventos, não controla acesso."]]},
{s:5,k:1,q:"Um site sofre ataques de negação de serviço (DDoS) e tentativas de SQL injection. Qual produto ajuda a proteger?",o:[
["Cloud Armor","Protege aplicações contra DDoS e ataques web comuns."],
["Sensitive Data Protection","Descobre e mascara dados sensíveis; não filtra tráfego."],
["Cloud KMS","Gerencia chaves."],
["Looker","Ferramenta de BI."]]},
{s:5,k:1,q:"Uma empresa precisa encontrar e mascarar CPFs e números de cartão espalhados em tabelas e arquivos. Qual produto?",o:[
["Sensitive Data Protection","Descobre, classifica e mascara dados sensíveis. No deck aparece como Cloud DLP."],
["Cloud Armor","Protege tráfego web."],
["Identity-Aware Proxy","Controla acesso a aplicações."],
["Cloud Trace","Rastreia requisições."]]},
{s:5,k:1,q:"Um chatbot com LLM precisa ser protegido contra prompt injection e vazamento de dados sensíveis nas respostas. Qual produto?",o:[
["Model Armor","Analisa prompts e respostas de modelos para bloquear ataques e conteúdo sensível."],
["Cloud Armor","Protege contra ataques web e DDoS, não analisa o conteúdo dos prompts."],
["Cloud VPN","Protege tráfego entre redes."],
["Autoclass","Gerencia classes de armazenamento."]]},
{s:5,k:1,q:"A equipe de segurança quer centralizar a telemetria da empresa inteira, detectar ameaças, investigar e automatizar respostas. Qual produto?",o:[
["Google Security Operations","Plataforma de operações de segurança para detecção, investigação e resposta em escala."],
["Security Command Center","Foca na postura e nos riscos dos recursos do Google Cloud."],
["Cloud Billing","Faturamento."],
["Apigee","Gerencia APIs."]]},
{s:5,k:1,q:"Um bucket foi tornado público por engano e uma VM está com uma vulnerabilidade conhecida. Qual produto mostra esses riscos nos recursos do Google Cloud?",o:[
["Security Command Center","Mostra configurações incorretas, vulnerabilidades e ameaças nos recursos do Google Cloud."],
["Google Security Operations","Foca em detecção e resposta com telemetria ampla; o SCC é o painel de postura do Google Cloud."],
["Cloud Monitoring","Mostra métricas de desempenho."],
["Pub/Sub","Mensageria."]]},
{s:5,k:2,q:"Quais DUAS fontes de inteligência de ameaças o guia cita como parte do que o Google oferece?",o:[
["Mandiant","Inteligência de ameaças e resposta a incidentes."],
["VirusTotal","Base de análise de arquivos e URLs maliciosos."],
["Looker","Ferramenta de BI."],
["Cloud Storage","Armazenamento de objetos."],
["Spanner","Banco de dados."]]},
{s:5,k:1,q:"Uma lei exige que dados de clientes fiquem armazenados dentro do país. O que a empresa deve fazer no Google Cloud?",o:[
["Escolher regiões no país exigido (residência de dados)","A residência de dados controla a localização física onde os dados ficam."],
["Usar só criptografia","Cifrar não muda onde os dados ficam."],
["Ativar autoscaling","Não tem relação com localização."],
["Usar Spot VMs","Opção de custo de computação."]]},

/* ===== Seção 6 ===== */
{s:6,k:1,q:"Ao migrar para a nuvem, uma empresa deixa de comprar servidores e passa a pagar pelo uso mensal. Que mudança financeira é essa?",o:[
["De CapEx para OpEx","Sai o investimento antecipado e entra a despesa operacional conforme o uso."],
["De OpEx para CapEx","É o caminho inverso."],
["Aumento do TCO","A meta costuma ser reduzir o custo total, não aumentar."],
["De SLA para SLO","São conceitos de confiabilidade, não financeiros."]]},
{s:6,k:1,q:"O departamento financeiro tem 12 projetos. A empresa quer aplicar a mesma política de acesso a todos de uma vez. Onde aplicar?",o:[
["Em uma pasta (folder) que agrupa os 12 projetos","As políticas aplicadas na pasta são herdadas pelos projetos dentro dela."],
["Em cada recurso individualmente","Funciona, mas é trabalhoso e propenso a erro."],
["Na conta de faturamento","A conta de faturamento trata de pagamento, não de acesso."],
["Em uma zona","Zona é localização física."]]},
{s:6,k:1,q:"A empresa quer ser avisada quando o gasto do mês chegar a 50%, 90% e 100% do valor planejado. Qual recurso?",o:[
["Orçamento com regras de alerta (budget alerts)","Envia alertas quando o gasto atinge os limites definidos."],
["Pricing Calculator","Estima custos antes de implantar, não acompanha gastos reais."],
["Cloud Trace","Rastreia requisições."],
["Dynamic Workload Scheduler","Ajuda a obter capacidade de aceleradores para cargas de IA; não envia alertas de gasto."]]},
{s:6,k:1,q:"Entre os quatro sinais de desempenho (latência, tráfego, saturação e erros), qual mede quão perto do limite estão CPU, memória ou disco?",o:[
["Saturação","Indica o quanto o serviço está cheio em relação à capacidade."],
["Latência","É o tempo de resposta."],
["Tráfego","É a demanda, como requisições por segundo."],
["Erros","É a taxa de requisições que falham."]]},
{s:6,k:1,q:"Um serviço tem SLO de disponibilidade de 99,9%. Qual é o error budget?",o:[
["0,1%","Error budget = 100% − SLO."],
["0,01%","Seria de um SLO de 99,99%."],
["1%","Seria de um SLO de 99%."],
["99,9%","Esse é o próprio SLO."]]},
{s:6,k:1,q:"Uma requisição passa por oito microsserviços e está lenta. Qual ferramenta mostra em qual serviço o tempo é gasto?",o:[
["Cloud Trace","Rastreamento distribuído que mostra o caminho e o tempo de cada etapa."],
["Error Reporting","Agrupa exceções; não mede tempo entre serviços."],
["Cloud Billing reports","Mostra custos."],
["Cloud Logging","Centraliza logs, mas não monta a linha do tempo da requisição."]]}
];

/* Glossário: [termo, seção, definição, atenção] */
const G = [
["Agentic AI (IA agêntica)",1,"Sistemas que planejam e executam ações em várias etapas, com ferramentas, para atingir um objetivo.","Gerar conteúdo é IA generativa; agir em etapas é agêntica."],
["Transformação digital",1,"Usar tecnologia para mudar processos, produtos e a forma de gerar valor.",""],
["Open source e open standard",1,"Open source: código público e modificável. Open standard: especificação pública que vários fornecedores implementam.",""],
["Benefícios da nuvem",1,"Escalabilidade, custo, agilidade, velocidade, flexibilidade, segurança, alcance global e alta disponibilidade, insights de dados e foco estratégico.",""],
["Diferenciais do Google Cloud",1,"IA de ponta, abertura e interoperabilidade, AI Hypercomputer, plataforma de dados pronta para IA, segurança e rede global.",""],
["Nuvem privada, híbrida e multicloud",1,"Privada: dedicada à empresa. Híbrida: on-premises mais nuvem pública. Multicloud: mais de um provedor público.",""],
["Região, zona e borda (edge)",1,"Região: área geográfica. Zona: área isolada dentro da região. Borda: pontos de presença perto dos usuários.","Use várias zonas para alta disponibilidade."],
["Latência e largura de banda",1,"Latência: atraso. Largura de banda: quantidade de dados por segundo.",""],
["DNS e endereço IP",1,"O IP identifica um dispositivo na rede; o DNS traduz nomes em IPs.",""],
["IaaS, PaaS e SaaS",1,"IaaS: você gerencia SO e apps (Compute Engine). PaaS: você cuida do código. SaaS: software pronto (Workspace).",""],
["Banco de dados, data warehouse e data lake",2,"Banco: operações do dia a dia. Warehouse: dados estruturados para análise. Lake: dados brutos de qualquer formato.",""],
["Dados de primeira, segunda e terceira parte",2,"Primeira: coletados por você. Segunda: de um parceiro. Terceira: comprados de agregadores.",""],
["Estruturado, semiestruturado e não estruturado",2,"Tabelas fixas; JSON ou XML flexíveis; imagens, vídeos e texto livre.",""],
["Cadeia de dados",2,"Gênese, coleta, processamento, armazenamento, análise e ativação.","Ativação é transformar insight em ação."],
["Silos e lock-in",2,"Dados isolados entre áreas ou presos a um fornecedor. Governança e abertura reduzem os dois.",""],
["Cloud Storage",2,"Armazenamento de objetos em buckets.",""],
["Classes do Cloud Storage",2,"Standard (acesso frequente), Nearline (30 dias mínimos), Coldline (90), Archive (365).","Quanto mais fria, mais barato guardar e mais caro acessar."],
["Autoclass",2,"Move objetos automaticamente entre classes conforme o acesso.","Para padrões de acesso imprevisíveis."],
["Cloud SQL",2,"Relacional gerenciado (MySQL, PostgreSQL, SQL Server), regional.",""],
["AlloyDB",2,"Banco gerenciado compatível com PostgreSQL para alto desempenho transacional e analítico.",""],
["AlloyDB Omni",4,"Versão do AlloyDB que roda fora do Google Cloud, em outros ambientes.",""],
["Spanner",2,"Relacional distribuído globalmente, com escala horizontal.",""],
["Bigtable",2,"NoSQL de colunas largas para grandes volumes, IoT e séries temporais.",""],
["Firestore",2,"Banco NoSQL de documentos para apps web e mobile.",""],
["Relacional e não relacional (SQL e NoSQL)",2,"Relacional: tabelas com esquema e SQL. NoSQL: modelos flexíveis (documentos, chave-valor, colunas).",""],
["BigQuery",2,"Data warehouse serverless em escala de petabytes, com SQL.",""],
["BigQuery Omni",2,"Consulta dados em outras nuvens com o BigQuery, sem copiá-los.",""],
["Looker",2,"BI com camada semântica: métricas padronizadas e painéis de autoatendimento.",""],
["Pub/Sub",2,"Mensageria assíncrona que desacopla quem envia de quem recebe.",""],
["Dataflow",2,"Processamento gerenciado de streaming e lote (Apache Beam).",""],
["Managed Service for Apache Spark",2,"Serviço gerenciado para executar Spark. Nome usado no guia de 2026; no deck esse papel aparece como Dataproc.",""],
["IA, ML e IA generativa",3,"IA: campo amplo. ML: aprende com dados. IA generativa: cria conteúdo novo.",""],
["Business intelligence e análise de dados",3,"Transformar dados em relatórios, painéis e insights para decisões.",""],
["Dimensões de qualidade de dados",3,"Completude, unicidade, atualidade, validade, precisão e consistência.",""],
["IA responsável e IA explicável",3,"Usar IA com transparência e justiça; explicável mostra por que o modelo decidiu algo.",""],
["Critérios de escolha de solução de IA",3,"Velocidade de implementação, esforço de desenvolvimento, diferenciação, especialização técnica, escolha e flexibilidade.",""],
["Gemini Enterprise Agent Platform",3,"Plataforma do Google Cloud para criar, implantar e governar modelos e agentes. No deck, esse papel aparece como Vertex AI.",""],
["Agent Studio",3,"Ferramenta do Agent Platform para criar agentes e soluções personalizadas.",""],
["AutoML",3,"Cria modelos personalizados a partir dos seus dados, com pouca especialização.",""],
["APIs pré-treinadas",3,"Modelos prontos por API: Vision, Translation, Speech-to-Text, Gemini.","Mais rápidas, menos personalizadas."],
["Gemini",3,"Família de modelos de IA do Google.",""],
["AI Hypercomputer",3,"Infraestrutura para IA: GPUs, TPUs, padrões abertos e consumo flexível.",""],
["TPU e GPU",3,"Aceleradores para treinar e executar modelos; TPUs são projetadas pelo Google.",""],
["BigQuery ML",3,"Cria e usa modelos de ML com SQL dentro do BigQuery.",""],
["Carga de trabalho (workload)",4,"Uma aplicação ou processo que roda na infraestrutura.",""],
["Descoberta e avaliação",4,"Inventário de aplicações e dependências antes da migração.",""],
["Estratégias de migração",4,"Retire, retain, rehost (lift and shift), replatform (move and improve), refactor e reimagine.","O guia usa reimagine; o deck usa replace."],
["VM, contêiner e serverless",4,"VM: máquina virtual completa. Contêiner: app empacotado e leve. Serverless: sem gerenciar servidores.",""],
["Microsserviços",4,"Aplicação dividida em serviços pequenos e independentes.",""],
["Compute Engine",4,"Máquinas virtuais (IaaS).",""],
["Spot VMs",4,"VMs com grande desconto que podem ser interrompidas.","Só para cargas tolerantes a falhas."],
["Autoscaling e balanceamento de carga",4,"Ajusta o número de instâncias e distribui o tráfego entre elas.",""],
["Cloud Run",4,"Contêineres serverless, com escala automática.",""],
["Cloud Run functions",4,"Funções serverless disparadas por eventos. No deck: Cloud Functions.",""],
["GKE",4,"Kubernetes gerenciado.",""],
["GKE Enterprise",4,"Gerencia frotas de clusters em nuvem, on-premises e multicloud. Antigo Anthos.",""],
["API e Apigee",4,"API: interface para sistemas conversarem. Apigee: gerencia, protege e monetiza APIs.",""],
["Ameaças",5,"DDoS, ransomware, cryptomining, malware, phishing, configuração incorreta, terceiros inseguros, dano físico e ataques a LLMs.",""],
["Princípios de segurança",5,"Controle, conformidade, confidencialidade, integridade e disponibilidade.",""],
["Responsabilidade compartilhada",5,"Google protege a infraestrutura; o cliente protege dados, acessos e configurações.",""],
["Menor privilégio",5,"Dar só o acesso necessário para a tarefa.",""],
["Zero Trust",5,"Nada é confiável por padrão; cada acesso é verificado por identidade e contexto.",""],
["Criptografia em repouso, em trânsito e em uso",5,"Dados armazenados, em movimento e em processamento.",""],
["Autenticação, autorização e auditoria",5,"Quem é você; o que pode fazer; o que foi feito.",""],
["2SV e MFA",5,"Verificação com mais de um fator, além da senha.",""],
["IAM",5,"Define quem pode fazer o quê em quais recursos, por papéis.",""],
["Postura de segurança e resiliência cibernética",5,"Estado geral de proteção; capacidade de resistir e se recuperar de ataques.",""],
["Inteligência de ameaças",5,"Informação sobre atacantes e técnicas. Fontes: visibilidade global do Google, Mandiant, VirusTotal.",""],
["Security Command Center",5,"Postura e riscos dos recursos do Google Cloud.",""],
["Google Security Operations",5,"Detecção, investigação e resposta a ameaças em escala. Inclui Gemini.",""],
["AI Protection e Model Armor",5,"Protegem cargas de IA; o Model Armor filtra prompts e respostas de LLMs.",""],
["Camadas da pilha de IA",5,"Infraestrutura, dados, modelos, plataforma e agentes.",""],
["Cloud Armor",5,"Proteção contra DDoS e ataques web.",""],
["Sensitive Data Protection",5,"Descobre e mascara dados sensíveis. Antigo Cloud DLP.",""],
["Confidential Computing",5,"Protege dados em uso, na memória.",""],
["Identity-Aware Proxy",5,"Acesso a aplicações por identidade e contexto, sem VPN.",""],
["Certificate Manager",5,"Gerencia certificados TLS.",""],
["VPC, Cloud VPN e Cloud Interconnect",5,"VPC: rede privada na nuvem. VPN: túnel cifrado pela internet. Interconnect: conexão física dedicada.",""],
["Firewall",5,"Permite ou bloqueia tráfego por regras.",""],
["Soberania digital e residência de dados",5,"Controle sobre onde ficam e quem acessa os dados.",""],
["Mecanismos de confiança",5,"Relatórios de transparência, auditorias de terceiros e gerenciador de recursos de conformidade.",""],
["CapEx e OpEx",6,"CapEx: investimento antecipado. OpEx: pagamento pelo uso.",""],
["TCO",6,"Custo total de propriedade, incluindo infraestrutura, pessoas, software e energia.",""],
["Hierarquia de recursos",6,"Organização, pastas, projetos e recursos. Políticas são herdadas de cima para baixo.",""],
["Governança de custos",6,"Ferramentas de custo combinadas com pessoas, processos e tecnologia.",""],
["Cotas e orçamentos",6,"Cotas limitam uso de recursos; orçamentos alertam ao atingir limites de gasto.",""],
["Cloud Billing reports",6,"Relatórios de gasto por projeto, serviço e rótulo.",""],
["Dynamic Workload Scheduler",6,"Ajuda a obter capacidade de GPUs e TPUs para cargas de IA de forma flexível.",""],
["Observabilidade",6,"Cloud Monitoring, Logging, Trace, Profiler e Error Reporting.",""],
["Confiabilidade, alta disponibilidade e resiliência",6,"Redundância, replicação, infraestrutura escalável e backups.",""],
["Sinais de desempenho",6,"Latência, tráfego, saturação e erros.",""],
["SLI, SLO e SLA",6,"SLI: a medida. SLO: a meta. SLA: a meta com consequência contratual.","Error budget = 100% − SLO."],
["DevOps e SRE",6,"Práticas para entregar rápido e manter serviços confiáveis.",""]
];

/* Duelos de pares confusos: a = opção 0, b = opção 1, r = regra que separa, p = [afirmação, 0|1] */
const D = [
{id:"scc",a:"Security Command Center",b:"Google Security Operations",r:"Security Command Center mostra a postura e os riscos dos recursos do Google Cloud. Security Operations reúne a telemetria da empresa inteira para detectar, investigar e responder a ameaças.",p:[
["Aponta um bucket que ficou público por engano no projeto",0],["Centraliza logs de firewalls, computadores e várias nuvens para caçar ameaças",1],["Automatiza a resposta a um incidente detectado na empresa",1],["Lista VMs do Google Cloud com vulnerabilidades conhecidas",0]]},
{id:"rungke",a:"Cloud Run",b:"GKE",r:"Cloud Run executa contêineres sem você gerenciar cluster. GKE dá controle do Kubernetes, com mais trabalho de operação.",p:[
["Uma API em contêiner que escala até zero sem ninguém cuidar de servidores",0],["A equipe precisa configurar rede entre pods e políticas do Kubernetes",1],["Dezenas de microsserviços com orquestração detalhada",1],["Publicar um contêiner rápido, pagando só quando há requisições",0]]},
{id:"runfn",a:"Cloud Run",b:"Cloud Run functions",r:"Cloud Run roda um serviço ou aplicação em contêiner. Cloud Run functions roda um trecho curto de código disparado por evento.",p:[
["Gerar uma miniatura sempre que uma foto chega ao bucket",1],["Hospedar um site completo empacotado em contêiner",0],["Reagir a uma mensagem nova do Pub/Sub com poucas linhas de código",1]]},
{id:"spalloy",a:"Spanner",b:"AlloyDB",r:"Spanner é relacional global, com escala horizontal. AlloyDB é compatível com PostgreSQL e focado em alto desempenho transacional e analítico.",p:[
["Transações consistentes entre continentes",0],["Migrar um PostgreSQL exigente mantendo a compatibilidade",1],["Escala praticamente ilimitada para um sistema global de reservas",0],["Consultas analíticas rápidas sobre os mesmos dados transacionais em PostgreSQL",1]]},
{id:"sqlsp",a:"Cloud SQL",b:"Spanner",r:"Cloud SQL é relacional gerenciado e regional (MySQL, PostgreSQL, SQL Server). Spanner é para escala global.",p:[
["Um sistema interno em MySQL que roda em uma região",0],["Banco relacional com usuários no mundo todo e escala horizontal",1],["Levar um SQL Server existente para a nuvem sem reescrever",0]]},
{id:"armor",a:"Cloud Armor",b:"Model Armor",r:"Cloud Armor protege aplicações web contra DDoS e ataques no tráfego. Model Armor inspeciona prompts e respostas de modelos de IA.",p:[
["Bloquear prompt injection em um chatbot",1],["Barrar um ataque de negação de serviço no site",0],["Evitar que um LLM devolva dados sensíveis na resposta",1],["Filtrar tentativas de SQL injection no tráfego HTTP",0]]},
{id:"lakewh",a:"Data lake",b:"Data warehouse",r:"Data lake guarda dados brutos de qualquer formato. Data warehouse guarda dados estruturados e organizados para análise.",p:[
["Vídeos, logs e CSVs brutos guardados para uso futuro",0],["Relatórios de vendas consolidados de vários sistemas",1],["Dados limpos, com esquema definido, para BI",1]]},
{id:"bqbt",a:"BigQuery",b:"Bigtable",r:"BigQuery é data warehouse para análise com SQL. Bigtable é NoSQL para volume enorme com leitura e escrita rápidas, como IoT.",p:[
["Milhões de leituras de sensores por segundo com baixa latência",1],["Analistas consultando anos de dados com SQL",0],["Séries temporais de dispositivos para o app consultar em milissegundos",1],["Painel de BI sobre petabytes",0]]},
{id:"psdf",a:"Pub/Sub",b:"Dataflow",r:"Pub/Sub transporta mensagens entre sistemas. Dataflow processa e transforma os dados.",p:[
["Receber eventos de milhares de apps de forma desacoplada",0],["Agregar e limpar um fluxo de eventos antes de gravar no BigQuery",1],["Entregar a mesma mensagem a vários consumidores",0]]},
{id:"hibmc",a:"Nuvem híbrida",b:"Multicloud",r:"Híbrida combina ambiente próprio (on-premises) com nuvem pública. Multicloud usa mais de um provedor de nuvem pública.",p:[
["ERP no data center próprio e site no Google Cloud",0],["Análises no Google Cloud e e-mail em outro provedor público",1],["Dois provedores públicos para não depender de um só",1]]},
{id:"rehost",a:"Rehost",b:"Replatform",r:"Rehost move a aplicação como está. Replatform move com pequenas melhorias, como trocar por serviços gerenciados.",p:[
["Copiar a VM para a nuvem sem mudar nada",0],["Migrar e trocar o banco em VM por um banco gerenciado",1],["Prazo curtíssimo e nenhuma mudança no código",0]]},
{id:"slosla",a:"SLO",b:"SLA",r:"SLO é a meta interna de confiabilidade. SLA é o compromisso com o cliente, com consequência se não for cumprido.",p:[
["Contrato prevê crédito ao cliente se a disponibilidade cair abaixo de 99,9%",1],["A equipe define a meta interna de 99,95% de disponibilidade",0],["Base para calcular o error budget da equipe",0]]},
{id:"authn",a:"Autenticação",b:"Autorização",r:"Autenticação verifica quem você é. Autorização define o que você pode fazer.",p:[
["Senha mais um código no celular (2SV)",0],["Um papel do IAM que só permite ler o bucket",1],["Confirmar a identidade antes de entrar",0]]},
{id:"visml",a:"Vision API",b:"AutoML",r:"Vision API é pré-treinada para tarefas genéricas. AutoML cria um modelo a partir dos seus próprios dados rotulados.",p:[
["Detectar se uma foto tem um carro ou um gato",0],["Reconhecer os defeitos específicos das peças da sua fábrica",1],["Ler textos impressos em fotos sem treinar nada",0]]},
{id:"iapvpn",a:"Identity-Aware Proxy",b:"Cloud VPN",r:"IAP libera acesso a aplicações por identidade e contexto (Zero Trust). Cloud VPN liga redes por um túnel cifrado.",p:[
["Funcionário acessa um app interno fora da rede da empresa, com verificação de identidade",0],["Ligar a rede do escritório à VPC por um túnel cifrado",1],["Aplicar Zero Trust no acesso a aplicações",0]]},
{id:"latbw",a:"Latência",b:"Largura de banda",r:"Latência é o atraso. Largura de banda é quanto dado passa por segundo.",p:[
["Atraso entre falar e o outro ouvir na chamada",0],["Um arquivo grande demora porque o link transporta poucos dados por segundo",1],["Usuários longe do servidor sentem lentidão mesmo em páginas pequenas",0]]}
];

/* Tema de cada questão, na mesma ordem de Q (usado no mapa de domínio) */
const T = [
"Benefícios e diferenciais","Conceitos e termos","Benefícios e diferenciais","Conceitos e termos","Arquiteturas de nuvem","Arquiteturas de nuvem","Rede e geografia","Rede e geografia","Rede e geografia","Rede e geografia","Modelos de serviço",
"Armazenamento","Armazenamento","Tipos e cadeia de dados","Tipos e cadeia de dados","Tipos e cadeia de dados","Análise e streaming","Bancos de dados","Bancos de dados","Armazenamento","Análise e streaming","Análise e streaming",
"Fundamentos de IA","Fundamentos de IA","Qualidade de dados","Qualidade de dados","Fundamentos de IA","Escolha da solução de IA","Escolha da solução de IA","Escolha da solução de IA","Plataforma e infraestrutura de IA","Plataforma e infraestrutura de IA","Escolha da solução de IA",
"Migração","Migração","Migração","Computação","Computação","Computação","Computação","Computação","Computação","Híbrido, multicloud e APIs","Híbrido, multicloud e APIs",
"Fundamentos de segurança","Identidade e acesso","Identidade e acesso","Proteção de dados","Identidade e acesso","Proteção de rede, apps e IA","Proteção de dados","Proteção de rede, apps e IA","Operações de segurança","Operações de segurança","Operações de segurança","Proteção de dados",
"Custos e governança","Custos e governança","Custos e governança","Confiabilidade e observabilidade","Confiabilidade e observabilidade","Confiabilidade e observabilidade"
];

/* Missões: empresas fictícias que passam pelas seções em sequência.
   Em cada passo, a primeira alternativa é a correta (a ordem é embaralhada na tela). */
const M = [
{id:"varejo",nome:"Varejo Sol",sub:"Rede de lojas que quer sair do data center próprio",
intro:"A Varejo Sol tem 120 lojas, um data center antigo e picos enormes na Black Friday. Você é quem orienta a diretoria nessa mudança.",
p:[
{s:1,ctx:"A diretoria pergunta por que ir para a nuvem, se os servidores atuais ainda funcionam.",q:"Qual argumento responde melhor à dor da empresa?",o:[
["Capacidade que cresce e diminui com a demanda, pagando pelo uso","Resolve os picos sem comprar servidores para o ano inteiro e troca CapEx por OpEx."],
["Comprar servidores maiores para aguentar o pico","Aumenta o custo fixo e a capacidade fica ociosa no resto do ano."],
["Renegociar o contrato de energia do data center","Reduz um custo, mas não resolve a falta de capacidade nos picos."],
["Migrar só o e-mail para a nuvem","Ajuda pouco: os sistemas que sofrem nos picos continuam no data center."]],
dep:"A diretoria aprova a migração e pede um plano para as 40 aplicações."},
{s:4,ctx:"O ERP antigo precisa sair do data center em dois meses, e ninguém pode mexer no código.",q:"Qual estratégia de migração usar no ERP?",o:[
["Rehost (lift and shift)","Move a aplicação como está, o mais rápido possível."],
["Refactor","Exige reescrever código, o que não cabe no prazo."],
["Reimagine","Repensa o sistema inteiro: o maior esforço de todos."],
["Retire","Desligaria o ERP, que ainda é essencial."]],
dep:"O ERP roda em máquinas virtuais no Google Cloud. Agora a equipe olha para o app de pedidos."},
{s:4,ctx:"O app de pedidos online será refeito em contêineres. A equipe é pequena e não quer cuidar de clusters.",q:"Onde rodar o novo app?",o:[
["Cloud Run","Executa contêineres sem cluster, escalando sozinho conforme o tráfego."],
["GKE","Funciona, mas exige operar Kubernetes, que a equipe quer evitar."],
["Compute Engine","Exigiria gerenciar VMs e escalonamento."],
["Cloud Run functions","Serve para trechos curtos disparados por evento, não para o app inteiro."]],
dep:"O app aguenta a Black Friday escalando sozinho. A diretoria agora quer relatórios."},
{s:2,ctx:"A diretoria quer relatórios diários com as vendas de todas as lojas, consultados com SQL.",q:"Onde consolidar os dados para análise?",o:[
["BigQuery","Data warehouse serverless para análise com SQL em grande volume."],
["Cloud SQL","Banco transacional regional, não feito para análises desse porte."],
["Firestore","Banco de documentos para apps."],
["Memorystore","Cache em memória."]],
dep:"Os relatórios saem toda manhã. A próxima ideia é prever a demanda."},
{s:3,ctx:"Querem prever a demanda de cada loja. Os analistas dominam SQL e os dados já estão no BigQuery.",q:"Qual o caminho mais direto?",o:[
["BigQuery ML","Cria modelos com SQL onde os dados já estão, sem movê-los."],
["Contratar uma equipe para treinar um modelo do zero","Possível, mas muito mais lento e caro para esse caso."],
["Translation API","Traduz textos; não prevê demanda."],
["Vision API","Analisa imagens; não prevê demanda."]],
dep:"As previsões reduzem a falta de estoque. Mas uma auditoria encontrou um problema."},
{s:5,ctx:"A auditoria achou números de cartão e CPF gravados em logs do app.",q:"Qual produto encontra e mascara esses dados?",o:[
["Sensitive Data Protection","Descobre, classifica e mascara dados sensíveis."],
["Cloud Armor","Protege contra ataques web, mas não trata dados dentro dos logs."],
["Identity-Aware Proxy","Controla acesso a aplicações."],
["Cloud CDN","Entrega conteúdo perto dos usuários."]],
dep:"Os dados sensíveis passam a ser mascarados. Falta o financeiro ficar tranquilo."},
{s:6,ctx:"A fatura do mês veio acima do previsto e ninguém percebeu a tempo.",q:"O que evita a surpresa no próximo mês?",o:[
["Orçamento com alertas de gasto","Avisa quando o gasto atinge os limites definidos, como 50%, 90% e 100%."],
["Pricing Calculator","Estima custos antes de implantar, mas não acompanha o gasto real."],
["Cloud Trace","Mostra o tempo das requisições, não o gasto."],
["Desligar o autoscaling","Poderia derrubar o app nos picos."]],
dep:"Com alertas e revisões semanais, a Varejo Sol fecha a migração dentro do orçamento."}
]},
{id:"clinica",nome:"Clínica Vida+",sub:"Rede de clínicas com app de agendamento e chatbot",
intro:"A Vida+ tem 30 clínicas, prontuários sensíveis e quer um app de agendamento com assistente de IA. Você conduz a parte técnica.",
p:[
{s:1,ctx:"Por decisão interna, os exames continuam no data center próprio. O app de agendamento vai para o Google Cloud, e os dois precisam conversar.",q:"Que arquitetura é essa?",o:[
["Nuvem híbrida","Combina ambiente próprio com nuvem pública, integrados."],
["Multicloud","Seria usar mais de um provedor público."],
["Nuvem privada","Não haveria nuvem pública no desenho."],
["SaaS","É um modelo de serviço, não descreve a arquitetura."]],
dep:"A arquitetura está definida. O jurídico traz uma exigência."},
{s:5,ctx:"A lei exige que os dados de pacientes fiquem armazenados no país.",q:"O que fazer no Google Cloud?",o:[
["Usar regiões dentro do país (residência de dados)","Define onde os dados ficam fisicamente."],
["Apenas criptografar os dados","Cifrar não muda o local onde os dados ficam."],
["Ativar autoscaling","Não tem relação com localização."],
["Usar locais de borda","A borda aproxima conteúdo dos usuários, não garante residência."]],
dep:"Os dados ficam no país. Agora vem o assistente."},
{s:3,ctx:"Querem um assistente que entenda o paciente, consulte a agenda e marque a consulta sozinho.",q:"Que abordagem atende esse pedido?",o:[
["Um agente de IA criado no Gemini Enterprise Agent Platform","Agentes planejam e executam ações com ferramentas, como consultar e marcar na agenda."],
["Um painel no Looker","Mostra dados, não conversa nem marca consultas."],
["Um modelo de previsão no BigQuery ML","Faz previsões, não conduz uma conversa com ações."],
["Speech-to-Text sozinho","Só transcreve voz em texto."]],
dep:"O assistente funciona. A equipe de segurança faz um alerta."},
{s:5,ctx:"Testes mostram que alguém pode enganar o assistente com instruções escondidas e fazê-lo revelar dados de outros pacientes.",q:"Qual produto protege o assistente?",o:[
["Model Armor","Inspeciona prompts e respostas para bloquear prompt injection e vazamento de dados."],
["Cloud Armor","Protege tráfego web contra DDoS, não analisa o conteúdo das conversas."],
["Cloud VPN","Protege tráfego entre redes."],
["Certificate Manager","Gerencia certificados TLS."]],
dep:"O assistente fica protegido. Os médicos pedem outra coisa."},
{s:5,ctx:"Os médicos querem acessar o prontuário web de casa, sem instalar VPN, com verificação de identidade.",q:"Qual solução segue Zero Trust?",o:[
["Identity-Aware Proxy","Libera o acesso à aplicação por identidade e contexto, sem depender da rede."],
["Cloud VPN para cada médico","É o modelo de perímetro que o pedido quer evitar."],
["Cloud Interconnect","Conexão física entre data center e Google."],
["Abrir o firewall para a internet","Expõe o sistema sem verificar quem acessa."]],
dep:"O acesso remoto está seguro. Agora o volume de exames cresce rápido."},
{s:2,ctx:"As imagens de exames são acessadas muito no primeiro mês e depois quase nunca, mas há exceções imprevisíveis.",q:"Como armazenar as imagens com o menor custo?",o:[
["Cloud Storage com Autoclass","Guarda objetos e move cada um para a classe mais econômica conforme o acesso."],
["Persistent Disk","É disco de VM, caro para arquivo de longo prazo."],
["Bigtable","Banco NoSQL, não armazenamento de arquivos."],
["Spanner","Banco relacional global."]],
dep:"O custo de armazenamento cai. Falta um último ajuste de desempenho."},
{s:6,ctx:"O app às vezes fica lento, e ninguém sabe qual dos serviços atrasa a resposta.",q:"Qual ferramenta mostra onde o tempo é gasto em cada requisição?",o:[
["Cloud Trace","Rastreia a requisição entre os serviços e mostra o tempo de cada etapa."],
["Cloud Billing reports","Mostra custos."],
["Error Reporting","Agrupa erros, não mede tempo entre serviços."],
["Security Command Center","Mostra riscos de segurança."]],
dep:"O gargalo é encontrado e corrigido. A Vida+ lança o app com segurança e dentro da lei."}
]}
];
