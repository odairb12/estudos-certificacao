/* Cartas colecionáveis: q = questões que liberam a carta (todas precisam estar aprendidas) */
const C = [
{id:"ce",n:"Compute Engine",s:4,q:[36],poder:"Máquina virtual com controle total do sistema operacional e do software.",fraq:"Você cuida de atualizações, escala e sistema.",rival:"Cloud Run, quando não precisa controlar o sistema."},
{id:"run",n:"Cloud Run",s:4,q:[37],poder:"Roda contêineres sem servidor, escalando até zero.",fraq:"Não dá controle de cluster nem do sistema operacional.",rival:"GKE"},
{id:"fn",n:"Cloud Run functions",s:4,q:[38],poder:"Trecho curto de código disparado por um evento.",fraq:"Não é para aplicações inteiras.",rival:"Cloud Run"},
{id:"gke",n:"GKE",s:4,q:[39],poder:"Kubernetes gerenciado, com controle fino da orquestração.",fraq:"Exige operar clusters.",rival:"Cloud Run"},
{id:"gkee",n:"GKE Enterprise",s:4,q:[42],poder:"Gerencia frotas de clusters na nuvem, no data center e em outras nuvens.",fraq:"É demais para quem usa um único cluster no Google Cloud.",rival:"GKE"},
{id:"spot",n:"Spot VMs",s:4,q:[40],poder:"Grande desconto para cargas que toleram interrupção.",fraq:"Podem ser interrompidas a qualquer momento.",rival:"Desconto de uso comprometido"},
{id:"apigee",n:"Apigee",s:4,q:[43],poder:"Gerencia, protege e monetiza APIs.",fraq:"Sozinho, não barra DDoS.",rival:"Cloud Armor"},
{id:"lake",n:"Data lake",s:2,q:[11],poder:"Guarda dados brutos de qualquer formato, a baixo custo.",fraq:"Não é feito para relatórios prontos.",rival:"Data warehouse"},
{id:"bq",n:"BigQuery",s:2,q:[12],poder:"Data warehouse sem servidor para análise com SQL em petabytes.",fraq:"Não é banco transacional nem de leitura rápida por linha.",rival:"Bigtable"},
{id:"omni",n:"BigQuery Omni",s:2,q:[16],poder:"Consulta dados em outras nuvens sem copiá-los.",fraq:"Não substitui uma migração de dados.",rival:"Transfer Appliance"},
{id:"alloy",n:"AlloyDB",s:2,q:[17],poder:"PostgreSQL gerenciado com alto desempenho transacional e analítico.",fraq:"Não é global como o Spanner.",rival:"Spanner"},
{id:"spanner",n:"Spanner",s:2,q:[18],poder:"Relacional global, com escala horizontal e consistência.",fraq:"É demais para um sistema regional simples.",rival:"Cloud SQL"},
{id:"autoclass",n:"Autoclass",s:2,q:[19],poder:"Move cada objeto para a classe mais barata conforme o acesso.",fraq:"Não se aplica a disco de VM.",rival:"Classe Archive fixa"},
{id:"pubsub",n:"Pub/Sub",s:2,q:[20],poder:"Transporta mensagens entre sistemas e os desacopla.",fraq:"Não transforma os dados.",rival:"Dataflow"},
{id:"dataflow",n:"Dataflow",s:2,q:[20],poder:"Processa fluxos e lotes de dados, sem servidor.",fraq:"Não recebe eventos como uma mensageria.",rival:"Pub/Sub"},
{id:"looker",n:"Looker",s:2,q:[21],poder:"BI com métricas padronizadas para a empresa inteira.",fraq:"Não processa nem armazena os dados.",rival:"BigQuery"},
{id:"bqml",n:"BigQuery ML",s:3,q:[29],poder:"Cria modelos de ML com SQL, onde os dados já estão.",fraq:"Não serve para tarefas prontas, como tradução.",rival:"AutoML"},
{id:"automl",n:"AutoML",s:3,q:[28],poder:"Modelo personalizado a partir dos seus dados rotulados, com pouco código.",fraq:"Mais lento que usar uma API pronta.",rival:"Vision API"},
{id:"apis",n:"APIs pré-treinadas",s:3,q:[27],poder:"Tradução, visão e voz prontas por API, em dias.",fraq:"Não aprendem o que é específico do seu negócio.",rival:"AutoML"},
{id:"hyper",n:"AI Hypercomputer",s:3,q:[30],poder:"GPUs e TPUs com consumo flexível para treinar modelos grandes.",fraq:"Não é uma plataforma de desenvolvimento por si só.",rival:"Agent Platform"},
{id:"agent",n:"Gemini Enterprise Agent Platform",s:3,q:[31],poder:"Cria, implanta e governa modelos e agentes.",fraq:"Não é ferramenta de BI.",rival:"Looker"},
{id:"agentic",n:"IA agêntica",s:1,q:[3],poder:"Planeja e executa ações em várias etapas.",fraq:"Precisa de ferramentas e limites bem definidos.",rival:"IA generativa"},
{id:"hybrid",n:"Nuvem híbrida",s:1,q:[4],poder:"Une o data center próprio e a nuvem pública.",fraq:"Exige integração e rede entre os dois ambientes.",rival:"Multicloud"},
{id:"iap",n:"Identity-Aware Proxy",s:5,q:[48],poder:"Acesso a aplicações por identidade e contexto, sem VPN.",fraq:"Não conecta redes inteiras.",rival:"Cloud VPN"},
{id:"armor",n:"Cloud Armor",s:5,q:[49],poder:"Protege sites contra DDoS e ataques web.",fraq:"Não inspeciona prompts de IA.",rival:"Model Armor"},
{id:"marmor",n:"Model Armor",s:5,q:[51],poder:"Protege modelos contra prompt injection e vazamento de dados.",fraq:"Não barra DDoS.",rival:"Cloud Armor"},
{id:"sdp",n:"Sensitive Data Protection",s:5,q:[50],poder:"Descobre e mascara dados sensíveis.",fraq:"Não filtra tráfego.",rival:"Cloud Armor"},
{id:"secops",n:"Google Security Operations",s:5,q:[52],poder:"Detecta, investiga e responde a ameaças com a telemetria da empresa toda.",fraq:"Não é o painel de postura do Google Cloud.",rival:"Security Command Center"},
{id:"scc",n:"Security Command Center",s:5,q:[53],poder:"Mostra riscos e configurações erradas no Google Cloud.",fraq:"Não centraliza os logs da empresa inteira.",rival:"Google Security Operations"},
{id:"cc",n:"Confidential Computing",s:5,q:[47],poder:"Protege dados em uso, na memória.",fraq:"Não define em que país os dados ficam.",rival:"Residência de dados"},
{id:"trace",n:"Cloud Trace",s:6,q:[61],poder:"Mostra o caminho e o tempo de cada requisição.",fraq:"Não agrupa erros.",rival:"Error Reporting"},
{id:"budget",n:"Orçamentos e alertas",s:6,q:[58],poder:"Avisam antes de o gasto estourar.",fraq:"Não estimam o custo antes de implantar.",rival:"Pricing Calculator"},
{id:"ebudget",n:"Error budget",s:6,q:[60],poder:"Diz quanta falha cabe dentro do SLO.",fraq:"Não é multa contratual.",rival:"SLA"}
];

/* Advogado do diabo: [alternativa errada (índice em Q[i].o), o que teria que mudar para ela ser a certa]. null = sem desafio. */
const DA = [
[1,"Se a dúvida fosse em que país os dados ficam guardados por exigência legal, e não a capacidade nos picos."],
[1,"Se a pergunta fosse sobre uma especificação pública que várias empresas implementam, como um formato ou protocolo, sem falar do código."],
[1,"Se a preocupação fosse latência e alcance para usuários no mundo todo, e não a dependência de um fornecedor."],
[1,"Se o assistente só redigisse o pedido para alguém revisar, sem consultar sistemas nem executar ações."],
[1,"Se o ERP estivesse em outro provedor de nuvem pública, e não no data center próprio."],
[1,"Se um dos dois ambientes fosse o data center da própria empresa."],
[2,"Se o objetivo fosse reduzir a latência de conteúdo para usuários distantes, e não sobreviver à falha de um data center."],
[1,"Se os usuários estivessem perto do servidor e o problema fosse um link saturado, que transporta poucos dados por segundo."],
[1,"Se o vídeo travasse porque o link não aguenta o volume de dados, e não por causa do atraso."],
[1,"Se a pergunta fosse como ligar duas redes por um túnel cifrado."],
[1,"Se a empresa quisesse desenvolver o próprio sistema de e-mail e só não quisesse cuidar da infraestrutura por baixo."],
[1,"Se os dados já estivessem limpos, estruturados e destinados a relatórios definidos."],
[1,"Se os dados ainda fossem brutos, em formatos variados e sem uso definido."],
[1,"Se os dados viessem do programa de fidelidade de um parceiro, compartilhados por acordo."],
[1,"Se todos os eventos tivessem exatamente as mesmas colunas, em uma tabela fixa."],
[3,"Se a pergunta fosse a etapa que descobre o padrão de compra, antes de qualquer ação automática."],
[1,"Se a empresa quisesse trazer os dados fisicamente para o Google Cloud e o volume fosse grande demais para a internet."],
[1,"Se não houvesse PostgreSQL e o caso fosse um volume enorme de leituras rápidas por chave, como em IoT."],
[1,"Se o sistema atendesse uma única região, com volume moderado."],
[1,"Se os arquivos quase nunca fossem acessados, de forma previsível, e precisassem ficar guardados por anos."],
[2,"Se a pergunta fosse como mostrar esses dados em painéis depois de processados."],
[2,"Se a pergunta fosse como transformar e agregar os dados antes de chegarem aos painéis."],
null,
[1,"Se a loja só quisesse ver quais descrições vendem mais, em relatórios, sem criar texto novo."],
[2,"Se os cadastros estivessem sem telefone ou e-mail preenchidos, em vez de duplicados."],
[2,"Se o estoque aparecesse com valores diferentes no ERP e no site ao mesmo tempo."],
[1,"Se a IA tivesse que analisar o pedido e executar sozinha as etapas da concessão."],
[2,"Se os tickets usassem jargão interno que a tradução genérica erra e houvesse exemplos rotulados."],
[1,"Se o objetivo fosse reconhecer objetos comuns, como pessoas ou carros, e não os defeitos da fábrica."],
null,
null,
[1,"Se a empresa quisesse só painéis de métricas, sem criar agentes."],
null,
[1,"Se a avaliação já estivesse feita e a pergunta fosse como mover rápido, sem mudar o código."],
[3,"Se uma lei ou contrato impedisse a aplicação de sair do data center agora."],
[1,"Se a equipe não trocasse nada, nem o banco, e só copiasse as VMs."],
[1,"Se a aplicação já estivesse em contêiner e não exigisse um sistema operacional específico."],
[1,"Se a equipe precisasse controlar a orquestração Kubernetes, a rede entre pods e as políticas."],
[1,"Se o processamento fosse contínuo e pesado, exigindo software instalado no sistema."],
[1,"Se fosse um único trecho de código reagindo a um evento."],
[3,"Se as VMs rodassem 24 horas por dia, por anos, sem tolerar interrupção."],
[2,"Se a pergunta fosse apenas como o nome do site chega ao endereço certo."],
[1,"Se todos os contêineres rodassem só no Google Cloud, sem clusters em outros ambientes."],
[1,"Se o problema fosse barrar ataques de negação de serviço contra as APIs."],
null,
[1,"Se o analista precisasse criar e alterar recursos no projeto e nenhum papel mais restrito atendesse."],
[1,"Se a pergunta fosse o que a pessoa pode fazer depois de entrar."],
[2,"Se o risco fosse os dados viajarem pela internet entre o escritório e a nuvem."],
[1,"Se o objetivo fosse ligar a rede inteira do escritório à VPC, e não dar acesso a um aplicativo."],
[1,"Se o problema fosse dados sensíveis expostos em tabelas e logs, e não ataques no tráfego."],
[1,"Se a ameaça fosse um ataque ao site, e não dados sensíveis guardados."],
[1,"Se o chatbot sofresse DDoS ou SQL injection no tráfego HTTP."],
[1,"Se a equipe quisesse só ver riscos e configurações erradas nos recursos do Google Cloud."],
[1,"Se a equipe quisesse correlacionar logs da empresa inteira e automatizar respostas."],
null,
[1,"Se a exigência fosse proteger o conteúdo, sem regra sobre o país onde os dados ficam."],
[1,"Se a empresa saísse da nuvem e comprasse os próprios servidores."],
[2,"Se a pergunta fosse como juntar a cobrança dos 12 projetos em uma única fatura."],
[1,"Se a empresa quisesse estimar o custo antes de criar os recursos."],
[1,"Se a medida fosse o tempo que cada resposta demora."],
null,
[3,"Se a equipe precisasse ler as mensagens detalhadas que cada serviço registrou."]
];

/* Carreira: requisitos de cada cargo. d = questões dominadas, mi = missões concluídas, pv = melhor nota em prova, pvc = exige prova completa */
const CARGOS = [
{n:"Estagiário"},
{n:"Analista",d:8},
{n:"Consultor",d:20,mi:1},
{n:"Especialista",d:35,mi:2,pv:70},
{n:"Arquiteto de nuvem",d:50,mi:3,pv:80,pvc:true}
];

/* Missão difícil, liberada no cargo de Consultor. vidas = erros que a diretoria tolera. */
M.push({id:"banco",nome:"Banco Horizonte",sub:"Missão difícil: banco regulado, sem margem para erro",cargo:2,vidas:3,
intro:"O Banco Horizonte quer modernizar a operação sem arriscar a confiança dos clientes nem dos reguladores. A diretoria tolera no máximo três decisões erradas.",
p:[
{s:6,ctx:"São mais de 300 projetos. A área de cartões precisa de regras de acesso próprias, iguais em todos os projetos dela.",q:"Onde aplicar essas regras de uma vez?",o:[
["Em uma pasta que agrupa os projetos de cartões","As políticas aplicadas na pasta são herdadas pelos projetos dentro dela."],
["Em cada projeto, um por um","Funciona, mas é trabalhoso e abre espaço para esquecer um projeto."],
["Na conta de faturamento","A conta de faturamento organiza a cobrança, não o acesso."],
["Em rótulos (labels) nos recursos","Rótulos ajudam a organizar e a ratear custos, mas não aplicam permissões."]],
dep:"A área de cartões ganha regras próprias. O jurídico pede uma trava para o banco inteiro."},
{s:5,ctx:"O regulador exige que nenhum projeto do banco crie recursos fora do Brasil, nem por engano.",q:"Qual controle impede isso na organização inteira?",o:[
["Uma política da organização que restringe os locais permitidos","Aplicada no topo da hierarquia, vale para todos os projetos e impede recursos fora das regiões permitidas."],
["Confiar que cada equipe escolha a região certa","Depende de pessoas e não impede o erro."],
["Criptografar todos os dados","Protege o conteúdo, mas não controla onde os recursos são criados."],
["Ativar alertas de orçamento","Avisam sobre gastos, não sobre a localização dos recursos."]],
dep:"A trava de localização está ativa. A equipe de segurança traz um pedido maior."},
{s:5,ctx:"O centro de operações de segurança quer correlacionar logs do mainframe, dos firewalls das agências e da nuvem, e automatizar a resposta a incidentes.",q:"Qual produto atende isso?",o:[
["Google Security Operations","Reúne a telemetria da empresa inteira para detectar, investigar e responder em escala."],
["Security Command Center","Mostra a postura e os riscos dos recursos do Google Cloud, não correlaciona os logs da empresa toda."],
["Cloud Armor","Protege aplicações web contra ataques no tráfego."],
["Cloud Logging sozinho","Guarda logs, mas não faz detecção e resposta em escala."]],
dep:"O centro de segurança ganha visão única. Agora vem o sistema de transferências."},
{s:2,ctx:"O novo sistema de transferências precisa de saldo consistente para clientes de vários países, sem nunca duplicar uma transação.",q:"Qual banco de dados escolher?",o:[
["Spanner","Relacional distribuído globalmente, com transações consistentes e escala horizontal."],
["AlloyDB","Ótimo para PostgreSQL exigente, mas não é distribuído globalmente como o Spanner."],
["Bigtable","NoSQL de alto volume, sem transações relacionais entre várias linhas."],
["Cloud SQL","Relacional regional, com limite de escala."]],
dep:"As transferências funcionam em vários países. O time de crédito usa IA e o regulador quer explicações."},
{s:3,ctx:"Um modelo de IA nega crédito, e o regulador exige que cada cliente saiba quais fatores pesaram na decisão.",q:"Qual conceito o banco precisa aplicar?",o:[
["IA explicável","Mostra quais fatores influenciaram cada decisão do modelo."],
["IA agêntica","Trata de executar ações em etapas, não de explicar decisões."],
["Um modelo maior, treinado em TPUs","Mais capacidade não torna a decisão explicável."],
["Mais dados no data lake","Ajuda no treino, mas não explica a decisão."]],
dep:"As decisões de crédito passam a ter justificativa. Um parceiro propõe uma análise conjunta."},
{s:5,ctx:"O banco e uma seguradora querem cruzar dados sensíveis de clientes, e nenhum dos dois aceita que os dados fiquem expostos nem durante o processamento.",q:"O que protege os dados enquanto são processados?",o:[
["Confidential Computing","Mantém os dados cifrados também em uso, na memória."],
["Cloud VPN","Protege os dados em trânsito entre redes, não durante o processamento."],
["Sensitive Data Protection","Descobre e mascara dados, mas não protege o processamento em memória."],
["Residência de dados","Define o país onde os dados ficam, não protege o processamento."]],
dep:"A análise conjunta sai sem expor dados. Mas o app passa por instabilidades."},
{s:6,ctx:"O app tem SLO de 99,95% e o error budget do mês acabou no dia 12, por causa de várias falhas em lançamentos.",q:"Qual é a decisão mais coerente com SRE?",o:[
["Pausar lançamentos de novidades e priorizar confiabilidade até o budget se recuperar","O error budget esgotado indica que o risco de mudanças precisa cair."],
["Prometer um SLA maior aos clientes","Aumentaria o compromisso justamente quando o serviço está instável."],
["Baixar o SLO para 99% neste mês","Mascara o problema sem resolver a causa."],
["Ignorar, porque o mês ainda não acabou","O budget existe para orientar decisões antes de o problema piorar."]],
dep:"Com lançamentos pausados, o app se estabiliza. Falta reduzir o custo do processamento de risco."},
{s:4,ctx:"Toda noite roda um cálculo de risco que pode ser interrompido e reiniciado sem prejuízo, e o custo está alto.",q:"Como reduzir o custo desse processamento?",o:[
["Usar Spot VMs","Têm grande desconto e servem para cargas tolerantes a interrupção."],
["Usar sole-tenant nodes","São servidores dedicados, mais caros."],
["Manter VMs sob demanda ligadas 24 horas","Paga por capacidade parada durante o dia."],
["Migrar o cálculo para o Looker","Looker é BI, não roda processamento de risco."]],
dep:"O custo noturno cai. O Banco Horizonte termina a modernização com a confiança do regulador."}
]});
/* ===== Complemento: termos do glossário oficial que ainda não tinham questão ===== */
const NQ = [
/* Seção 1 */
["Conceitos e termos",{s:1,k:1,q:"Uma startup vai criar um aplicativo do zero pensado para a nuvem: microsserviços, contêineres e escala automática desde o primeiro dia. Como se chama essa abordagem?",o:[
["Cloud-native (nativa da nuvem)","A aplicação nasce desenhada para aproveitar a nuvem: partes independentes, contêineres e escala automática."],
["Lift and shift (rehost)","É mover uma aplicação que já existe, sem mudanças. Aqui o app está sendo criado do zero."],
["On-premises","É infraestrutura no data center da própria empresa, o contrário do que foi descrito."],
["Nuvem privada","Diz onde a infraestrutura roda e para quem é dedicada, não como a aplicação é desenhada."]]}],
["Rede e geografia",{s:1,k:1,q:"Uma empresa tem clientes em vários continentes. Como a rede privada do Google, com fibra óptica, cabos submarinos próprios e pontos de borda perto dos usuários, ajuda esse negócio?",o:[
["Reduz a latência e leva o tráfego por uma rede privada de alta velocidade","Os pontos de borda recebem o usuário perto de onde ele está, e o tráfego segue pela rede do Google em vez da internet pública."],
["Garante que os dados fiquem dentro de um país","Isso é residência de dados, definida pela região escolhida, não pela rede."],
["Dispensa a escolha de regiões e zonas","Os recursos continuam rodando em regiões e zonas; a rede só os conecta melhor."],
["Elimina a necessidade de criptografia","Criptografia continua necessária. Rede privada não substitui proteção dos dados."]]}],
/* Seção 2 */
["Tipos e cadeia de dados",{s:2,k:1,q:"Um banco precisa definir quem pode ver os dados de clientes, como garantir que estejam corretos e por quanto tempo guardá-los. Como se chama esse conjunto de políticas e processos?",o:[
["Governança de dados","Reúne regras para que os dados sejam seguros, privados, precisos, disponíveis e usados corretamente."],
["Data lake","É um repositório de dados brutos. Guarda dados, mas não define regras sobre eles."],
["Pipeline de dados","Move e transforma dados de uma origem até um destino; não decide quem pode usá-los."],
["Autoclass","Move objetos do Cloud Storage entre classes conforme o acesso. Trata de custo, não de regras de uso."]]}],
["Bancos de dados",{s:2,k:1,q:"Uma empresa quer levar seu banco MySQL para a nuvem logo, com o mínimo de mudanças, e só depois pensar em recursos novos. Qual é esse primeiro passo?",o:[
["Migração do banco, por exemplo para o Cloud SQL","Migrar é mover o banco quase como está (lift and shift) para um serviço gerenciado compatível."],
["Modernização para o Spanner já no primeiro passo","Modernizar exige mudanças maiores. A empresa pediu o mínimo de mudanças agora."],
["Reescrever tudo como NoSQL no Firestore","É uma mudança profunda de modelo de dados, o oposto de mudar pouco."],
["Copiar o banco para o BigQuery e desligar o MySQL","BigQuery é para análise, não para as transações do dia a dia do sistema."]]}],
["Bancos de dados",{s:2,k:1,q:"Depois de migrar, a mesma empresa quer um banco gerenciado, compatível com PostgreSQL, que escale melhor e permita análises rápidas sobre os dados transacionais. Que passo é esse?",o:[
["Modernização do banco, por exemplo para o AlloyDB","Modernizar é adotar um banco nativo da nuvem para ganhar escala e recursos novos."],
["Rehost (lift and shift)","Rehost é mover sem mudar. Aqui a empresa quer trocar o banco por um melhor."],
["Retire","Retire é desativar algo que não é mais necessário."],
["Backup","Backup guarda cópias para restaurar; não traz escala nem recursos novos."]]}],
["Análise e streaming",{s:2,k:1,q:"Os dados saem de sensores, entram pelo Pub/Sub, são transformados no Dataflow e chegam ao BigQuery. Como se chama essa sequência de etapas?",o:[
["Pipeline de dados","Uma sequência de etapas que coleta, transforma e entrega dados da origem ao destino."],
["Silo de dados","Silo é dado isolado em um sistema que não conversa com os outros, o contrário de um fluxo integrado."],
["Data warehouse","O BigQuery é só o destino. O warehouse guarda e analisa; não é o caminho inteiro."],
["Governança de dados","Governança define regras de uso dos dados, não o caminho que eles percorrem."]]}],
["Armazenamento",{s:2,k:1,q:"Uma empresa guarda relatórios que são consultados mais ou menos uma vez por mês. Qual classe do Cloud Storage é a mais adequada?",o:[
["Nearline","Feita para acesso cerca de uma vez por mês, com permanência mínima de 30 dias."],
["Standard","Serve para dados acessados com frequência. Funciona, mas o armazenamento custa mais do que o necessário."],
["Coldline","Pensada para acesso cerca de uma vez por trimestre (mínimo de 90 dias). Ler todo mês encarece a recuperação."],
["Archive","Para acesso menos de uma vez por ano (mínimo de 365 dias). O custo de leitura mensal seria alto."]]}],
["Análise e streaming",{s:2,k:1,q:"Um time de dados já tem muitos jobs escritos em Apache Spark e quer rodá-los na nuvem sem administrar o cluster na mão. Qual serviço atende melhor?",o:[
["Managed Service for Apache Spark","Roda cargas Spark de código aberto num serviço gerenciado. Em materiais antigos, esse caso é o Dataproc."],
["Bigtable","É um banco NoSQL de baixa latência, não um motor de processamento Spark."],
["Looker","É a ferramenta de BI para dashboards e relatórios, não de processamento."],
["Cloud SQL","É banco relacional gerenciado; não executa jobs de big data."]]}],
/* Seção 3 */
["Fundamentos de IA",{s:3,k:1,q:"Um modelo grande, pré-treinado com enormes volumes de dados variados, que pode ser adaptado para resumir, traduzir, classificar e muito mais. Como se chama?",o:[
["Foundation model (modelo de fundação)","É a base geral que depois é adaptada a várias tarefas. Um LLM é um foundation model focado em linguagem."],
["Sistema baseado em regras","Segue regras escritas por pessoas; não aprende com dados nem se adapta a novas tarefas."],
["Modelo AutoML treinado com os dados da empresa","AutoML cria um modelo para uma tarefa específica com os seus dados; não é um modelo geral pré-treinado."],
["Dashboard de BI","BI mostra o que aconteceu nos dados; não é um modelo de IA."]]}],
["Plataforma e infraestrutura de IA",{s:3,k:1,q:"Uma loja quer saber se milhares de avaliações de clientes são positivas ou negativas e quais produtos são citados, sem treinar modelo próprio. O que usar?",o:[
["Natural Language API","API pré-treinada que extrai sentimento, entidades e sintaxe de textos."],
["Vision API","Analisa imagens, não textos escritos pelos clientes."],
["Text-to-Speech API","Converte texto em fala. Não interpreta o que o texto diz."],
["Cloud Translation API","Traduz entre idiomas, mas não diz se a opinião é positiva."]]}],
["Plataforma e infraestrutura de IA",{s:3,k:1,q:"Uma central de atendimento quer transformar as ligações gravadas em texto para depois analisá-las. Qual API pré-treinada faz essa primeira etapa?",o:[
["Speech-to-Text API","Converte áudio de fala em texto."],
["Text-to-Speech API","Faz o caminho contrário: transforma texto em fala natural."],
["Natural Language API","Analisa texto já escrito. Pode ser a etapa seguinte, mas não transcreve o áudio."],
["Vision API","Trabalha com imagens, não com áudio."]]}],
["Fundamentos de IA",{s:3,k:1,q:"Qual é o conjunto de ferramentas de código aberto criado pelo Google para construir e treinar modelos de machine learning?",o:[
["TensorFlow","Biblioteca open source do Google para criar e treinar modelos de ML."],
["Kubernetes","Também é open source e veio do Google, mas orquestra contêineres, não treina modelos."],
["BigQuery ML","Cria modelos com SQL dentro do BigQuery; é um produto gerenciado, não uma biblioteca aberta."],
["TPU","É o chip do Google que acelera ML. É hardware, não um conjunto de ferramentas de software."]]}],
["Plataforma e infraestrutura de IA",{s:3,k:1,q:"Uma analista quer testar prompts e ajustar o comportamento de um foundation model numa interface, antes de levar para produção. Onde ela faz isso?",o:[
["Agent Studio on Agent Platform","Ambiente para testar prompts e personalizar foundation models. Em materiais antigos, Vertex AI Studio."],
["AutoML on Agent Platform","Treina um modelo próprio com os dados da empresa; não é a bancada para testar prompts."],
["Vision API","É um modelo pronto de imagens; não permite experimentar prompts em foundation models."],
["Looker","Ferramenta de BI para dashboards, sem relação com prompts."]]}],
/* Seção 4 */
["Híbrido, multicloud e APIs",{s:4,k:1,q:"Uma empresa quer o desempenho do AlloyDB, mas, por exigência regulatória, o banco precisa rodar no próprio data center. Qual opção atende?",o:[
["AlloyDB Omni","Versão do AlloyDB que roda em qualquer lugar: no data center da empresa ou em outras nuvens."],
["BigQuery Omni","Analisa dados que estão em outras nuvens; não é um banco transacional no data center."],
["Spanner","É um serviço gerenciado que roda no Google Cloud, não no data center do cliente."],
["Firestore","É NoSQL serverless no Google Cloud, sem versão para o data center próprio."]]}],
/* Seção 5 */
["Fundamentos de segurança",{s:5,k:1,q:"Os arquivos de uma empresa foram criptografados por um software malicioso, e os criminosos exigem pagamento para liberá-los. Que ameaça é essa?",o:[
["Ransomware","Malware que sequestra os dados com criptografia e pede resgate. Backups protegidos são a principal defesa."],
["Phishing","É a mensagem falsa que rouba credenciais. Pode ser a porta de entrada, mas não é o sequestro dos dados."],
["DDoS","Derruba um serviço com excesso de tráfego, sem criptografar arquivos."],
["Cryptomining","Usa seus recursos para minerar criptomoeda; não sequestra dados."]]}],
["Fundamentos de segurança",{s:5,k:1,q:"Funcionários recebem e-mails que imitam o banco da empresa e pedem que digitem a senha num site falso. Que ameaça é essa?",o:[
["Phishing","Mensagens falsas para roubar credenciais ou dados. MFA reduz o dano se a senha vazar."],
["Ransomware","Criptografa os dados e pede resgate; aqui o golpe busca a senha."],
["Configuração incorreta","É um erro de configuração da própria empresa, não um golpe enviado por e-mail."],
["Dano físico","Fala de desastres e falhas de equipamento."]]}],
["Fundamentos de segurança",{s:5,k:1,q:"A conta da nuvem disparou porque surgiram VMs desconhecidas com a CPU em 100%, minerando criptomoeda. Que ameaça é essa?",o:[
["Cryptomining (uso indevido para mineração)","Invasores usam seus recursos de computação para minerar criptomoeda, e você paga a conta."],
["DDoS","É um ataque de tráfego vindo de fora contra um serviço, não VMs criadas dentro da conta."],
["Phishing","É o golpe da mensagem falsa; pode ter dado o acesso, mas não descreve o uso das VMs."],
["Dano físico","Trata de equipamentos danificados, não de uso indevido de recursos."]]}],
["Fundamentos de segurança",{s:5,k:1,q:"Um invasor entrou na rede da empresa pelo sistema de um fornecedor que tinha acesso a ela e não estava protegido. Que tipo de ameaça é essa?",o:[
["Sistemas de terceiros sem proteção","Fornecedores e parceiros com acesso viram porta de entrada se não forem protegidos."],
["DDoS","Busca derrubar o serviço com tráfego, não entrar pela conexão de um fornecedor."],
["Dano físico","Fala de desastres e falhas de energia ou equipamento."],
["Ataque a LLM (prompt injection)","Manipula um modelo de linguagem com instruções escondidas; aqui o alvo foi o acesso do fornecedor."]]}],
["Confiança e conformidade",{s:5,k:1,q:"Uma empresa de saúde precisa demonstrar que segue a LGPD e as normas do seu setor. Que conceito é esse?",o:[
["Compliance (conformidade)","Aderir e comprovar aderência a leis, normas e padrões, como LGPD, GDPR e ISO."],
["Disponibilidade","Parte da tríade CIA: sistemas acessíveis quando necessário. Não trata de leis."],
["Elasticidade","Aumentar e diminuir recursos conforme a demanda."],
["Latência","Tempo que o dado leva de um ponto a outro."]]}],
["Confiança e conformidade",{s:5,k:1,q:"O auditor pede os relatórios de auditoria e certificados (como ISO 27001 e SOC 2) que comprovam os controles do Google Cloud. Onde a empresa os obtém?",o:[
["Compliance Reports Manager / central de recursos de conformidade","Portais com certificações, relatórios de auditoria e documentação de conformidade do Google Cloud."],
["Cloud Billing reports","Mostram custos por projeto e serviço, não certificações."],
["Security Command Center","Mostra riscos e configurações dos seus recursos, não os certificados do Google."],
["Cloud Logging","Guarda os logs das suas aplicações; não traz relatórios de auditoria do provedor."]]}],
["Identidade e acesso",{s:5,k:1,q:"Alguns administradores têm permissões capazes de apagar todos os dados da empresa. Qual é a forma certa de tratar esse acesso privilegiado?",o:[
["Conceder só a quem precisa, pelo tempo necessário, com MFA e auditoria de tudo","Acesso privilegiado exige controle rigoroso: menor privilégio, verificação forte e registro das ações."],
["Dar a mesma permissão para toda a equipe, para não travar o trabalho","Aumenta muito o estrago de uma conta comprometida e fere o menor privilégio."],
["Compartilhar uma única senha de administrador entre todos","Impede saber quem fez o quê e espalha a credencial mais sensível."],
["Desligar os logs para não expor as ações dos administradores","Sem auditoria, abusos e invasões passam despercebidos."]]}],
["Proteção de dados",{s:5,k:1,q:"No Google Cloud, os dados já são criptografados em repouso sem que o cliente precise configurar nada. Que princípio isso mostra?",o:[
["Segurança por padrão (security by default)","As proteções já vêm ativadas de fábrica, sem depender de o cliente lembrar de ligar."],
["Responsabilidade compartilhada","Divide as tarefas entre provedor e cliente; não descreve proteção que já vem ligada."],
["Menor privilégio","Trata de dar só o acesso mínimo a cada usuário."],
["Zero trust","Verificar sempre quem acessa, não proteções ativas por padrão nos dados."]]}],
["Fundamentos de segurança",{s:5,k:1,q:"Uma empresa usa ao mesmo tempo firewall, IAM, criptografia e monitoramento, para que a falha de uma barreira não exponha tudo. Que princípio é esse?",o:[
["Defesa em profundidade","Várias camadas de proteção, do hardware ao aplicativo; se uma falha, as outras seguram."],
["Segurança por padrão","Fala de proteções já ligadas de fábrica, não de somar camadas."],
["Menor privilégio","É uma das camadas (acesso mínimo), não a ideia de combinar várias."],
["Residência de dados","Trata do local onde os dados ficam guardados."]]}],
["Operações de segurança",{s:5,k:1,q:"Depois de um ataque, a empresa continuou atendendo clientes e restaurou os sistemas afetados a partir de backups em poucas horas. Que capacidade isso demonstra?",o:[
["Resiliência cibernética","Capacidade de resistir a ataques e se recuperar rápido, mantendo o negócio funcionando."],
["Postura de segurança","É o estado geral de segurança da organização, medido antes de um incidente."],
["Inteligência de ameaças","Informação sobre atacantes e ameaças; ajuda a prevenir, mas não é a recuperação."],
["Compliance","Aderência a leis e normas, não a capacidade de se recuperar."]]}],
["Proteção de rede, apps e IA",{s:5,k:1,q:"A empresa quer descobrir quais modelos, dados e agentes de IA existem nos seus projetos e avaliar os riscos de cada um. Qual capacidade atende?",o:[
["AI Protection","Descobre, avalia e protege os ativos de IA: modelos, dados e agentes."],
["Model Armor","Filtra prompts e respostas em tempo real contra prompt injection e vazamento; não faz o inventário dos ativos."],
["Cloud Armor","Protege aplicações web contra DDoS e ataques de rede."],
["Cloud Billing reports","Mostram custos, não riscos de IA."]]}],
["Confiança e conformidade",{s:5,k:1,q:"Um cliente quer uma prova independente de que os controles do Google Cloud funcionam, e não só a palavra do Google. O que atende a esse pedido?",o:[
["Auditorias de terceiros (third-party audits)","Auditores independentes verificam os controles e emitem certificações e relatórios."],
["Relatórios de transparência","Mostram os pedidos de dados feitos por governos, não auditam os controles."],
["SLA","É o contrato de nível de serviço, com compensação se a disponibilidade não for cumprida."],
["Princípios de confiança","São compromissos do próprio Google; o cliente quer verificação de fora."]]}],
["Confiança e conformidade",{s:5,k:1,q:"Qual afirmação faz parte dos princípios de confiança (trust principles) do Google Cloud?",o:[
["O cliente é dono dos dados, e o Google não os usa para publicidade","Também há transparência sobre quando e como o Google acessa os dados."],
["O Google pode vender dados de clientes se forem anonimizados","O Google se compromete a não vender os dados dos clientes."],
["O Google responde por quem tem acesso aos dados do cliente","Pela responsabilidade compartilhada, dados e acessos são sempre do cliente."],
["Os dados ficam sempre armazenados nos Estados Unidos","O cliente escolhe as regiões onde os dados ficam."]]}],
["Confiança e conformidade",{s:5,k:1,q:"Onde é possível ver quantos pedidos de dados de usuários o Google recebe de governos?",o:[
["Relatórios de transparência (transparency reports)","Publicações abertas sobre pedidos de governos por dados."],
["Compliance Reports Manager","Traz certificações e relatórios de auditoria, não os pedidos de governos."],
["Cloud Logging","Registra a atividade dos seus recursos, não pedidos feitos ao Google."],
["Security Command Center","Mostra riscos dos seus recursos."]]}],
["Confiança e conformidade",{s:5,k:1,q:"Um órgão público exige mais do que guardar os dados no país: quer controle sobre dados, operações e software, sob as leis locais. Que conceito é esse?",o:[
["Soberania digital","Controle da organização sobre dados, operações e software, com os dados sujeitos às leis do país."],
["Residência de dados","É só o local físico onde os dados ficam. O órgão pede mais do que isso."],
["Multicloud","É usar mais de um provedor de nuvem; não garante controle sob as leis locais."],
["Alta disponibilidade","Trata de o serviço continuar no ar, não de controle legal."]]}],
/* Seção 6 */
["Custos e governança",{s:6,k:1,q:"Para controlar gastos na nuvem, uma empresa monta um time com finanças e TI, cria regras de aprovação e adota relatórios e alertas. Quais são os três pilares da governança financeira da nuvem?",o:[
["Pessoas, processos e tecnologia","FinOps depende de quem decide, de como se decide e das ferramentas que mostram e controlam o gasto."],
["CapEx, OpEx e TCO","São tipos e medidas de custo, não os pilares da governança."],
["SLI, SLO e SLA","São medidas e metas de confiabilidade."],
["Autenticação, autorização e auditoria","São os três A da segurança."]]}],
["Custos e governança",{s:6,k:1,q:"Uma VM elegível roda o mês inteiro, sem nenhum contrato assinado. Que desconto o Google aplica sozinho?",o:[
["Desconto por uso contínuo (sustained use discount)","É automático para tipos de máquina elegíveis que rodam boa parte do mês."],
["Desconto por uso comprometido (committed use)","Exige compromisso de uso por 1 ou 3 anos."],
["Spot VMs","Dão desconto grande, mas a VM pode ser interrompida e precisa ser escolhida desse tipo."],
["Cotas de recursos","Limitam o uso; não dão desconto."]]}],
["Confiabilidade e observabilidade",{s:6,k:1,q:"Um aplicativo consome CPU e memória demais, e o time quer descobrir quais funções do código gastam mais. Qual ferramenta usar?",o:[
["Cloud Profiler","Analisa o uso de CPU e memória do código, função por função."],
["Cloud Trace","Mostra a latência de cada requisição entre serviços, não o consumo por função."],
["Error Reporting","Agrupa e avisa sobre erros da aplicação."],
["Cloud Billing reports","Mostram o custo, não onde o código gasta recursos."]]}],
["Confiabilidade e observabilidade",{s:6,k:1,q:"A capacidade de entender o estado interno de um sistema a partir de métricas, logs e traces se chama:",o:[
["Observabilidade","No Google Cloud, é apoiada pelo Google Cloud Observability: Monitoring, Logging, Trace, Profiler e Error Reporting."],
["Elasticidade","É aumentar e diminuir recursos conforme a demanda."],
["Governança de dados","São regras sobre o uso dos dados, não visibilidade do sistema."],
["Soberania digital","Trata de controle legal sobre dados e operações."]]}],
["Confiabilidade e observabilidade",{s:6,k:1,q:"Um dos servidores de um grupo falha, e o sistema continua funcionando sem que o usuário perceba. Que propriedade é essa?",o:[
["Tolerância a falhas","O sistema segue funcionando quando um componente falha."],
["Backup","Permite restaurar depois de uma perda; não mantém o sistema funcionando durante a falha."],
["Escalabilidade","Aumentar recursos para atender mais demanda, não resistir a falhas."],
["Latência","É o tempo de resposta."]]}],
["Confiabilidade e observabilidade",{s:6,k:1,q:"Para não depender de um único equipamento, a empresa coloca dois balanceadores e duas conexões de rede fazendo a mesma função. Que conceito é esse?",o:[
["Redundância","Componentes duplicados eliminam pontos únicos de falha."],
["Replicação","Fala de cópias dos dados em mais de um local, não de equipamentos duplicados."],
["Autoscaling","Ajusta a quantidade de recursos conforme a demanda."],
["Cota","É um limite de uso de recursos."]]}],
["Confiabilidade e observabilidade",{s:6,k:1,q:"O banco mantém cópias dos dados em outra zona, atualizadas continuamente, para que outra cópia assuma se a primeira cair. Como se chama isso?",o:[
["Replicação","Cópias dos dados em mais de um local, mantidas em sincronia."],
["Backup","É uma cópia feita em um momento, para restaurar depois; não assume no lugar na hora."],
["Autoclass","Muda objetos do Cloud Storage de classe para economizar."],
["Cota","Limita o uso de recursos."]]}],
["Confiabilidade e observabilidade",{s:6,k:1,q:"Um funcionário apagou uma tabela por engano há dois dias. O que permite voltar ao estado anterior?",o:[
["Backups","Cópias de pontos no tempo permitem restaurar o que foi perdido."],
["Replicação","Copia as mudanças quase na hora, então a exclusão também foi replicada."],
["Balanceamento de carga","Distribui tráfego; não guarda dados antigos."],
["Autoscaling","Ajusta capacidade; não recupera dados."]]}],
["Confiabilidade e observabilidade",{s:6,k:1,q:"Uma enchente destrói o data center principal. A empresa tem um plano documentado e recursos em outra região para voltar a operar em poucas horas. Como se chama isso?",o:[
["Recuperação de desastres (disaster recovery)","Plano e recursos para retomar a operação depois de um desastre."],
["Autoscaling","Ajusta capacidade a demanda; não recupera um local destruído."],
["Cloud Billing reports","Mostram custos."],
["Menor privilégio","Princípio de acesso mínimo, sem relação com desastres."]]}],
["Confiabilidade e observabilidade",{s:6,k:1,q:"Operar sistemas de forma eficiente, confiável e melhorando continuamente é a definição de:",o:[
["Excelência operacional","Juntar eficiência, confiabilidade e melhoria contínua na operação."],
["TCO","É o custo total de uma solução ao longo da vida."],
["CapEx","É gasto inicial com ativos."],
["Vendor lock-in","É a dependência de um fornecedor."]]}],
["Confiabilidade e observabilidade",{s:6,k:1,q:"Qual é a relação entre DevOps e SRE?",o:[
["SRE é a forma do Google de pôr DevOps em prática, aplicando engenharia de software às operações","DevOps é a cultura de unir desenvolvimento e operações; SRE traz práticas concretas como SLOs e orçamento de erros."],
["SRE substitui o DevOps e proíbe entregas frequentes","SRE equilibra entregas e estabilidade pelo orçamento de erros; não proíbe entregas."],
["DevOps é um produto do Google Cloud","DevOps é uma cultura e um conjunto de práticas, não um produto."],
["SRE é apenas monitorar servidores","Monitorar é parte; SRE inclui automação, metas de confiabilidade e resposta a incidentes."]]}],
["Suporte e sustentabilidade",{s:6,k:1,q:"Um sistema de produção está totalmente fora do ar, com impacto grave no negócio. Que prioridade o chamado ao suporte deve ter?",o:[
["P1, a prioridade mais alta","P1 é impacto crítico e recebe o menor tempo de resposta, conforme o nível de suporte contratado."],
["P4","É a prioridade mais baixa, para dúvidas e impacto mínimo."],
["P3","Indica impacto moderado, não um sistema de produção fora do ar."],
["Não abrir chamado e esperar a próxima janela de manutenção","Um impacto crítico deve ser aberto logo, com a prioridade certa."]]}],
["Suporte e sustentabilidade",{s:6,k:1,q:"Dos níveis do Google Cloud Customer Care (Basic, Standard, Enhanced e Premium), qual oferece os menores tempos de resposta e o atendimento mais próximo?",o:[
["Premium","É o nível mais alto, com respostas mais rápidas e acompanhamento mais próximo."],
["Basic","É o nível de entrada, sem suporte técnico pago."],
["Standard","Atende casos técnicos, com tempos de resposta maiores que os níveis acima."],
["Enhanced","É intermediário: mais rápido que o Standard, mas abaixo do Premium."]]}],
["Suporte e sustentabilidade",{s:6,k:1,q:"Uma empresa precisa medir as emissões de carbono do seu uso do Google Cloud para o relatório de sustentabilidade. O que usar?",o:[
["Carbon Footprint","Mostra as emissões associadas ao uso do Google Cloud."],
["Cloud Billing reports","Mostram custos, não emissões."],
["Cloud Monitoring","Acompanha métricas de desempenho dos sistemas."],
["Security Command Center","Mostra riscos de segurança."]]}]
];
NQ.forEach(([t,q])=>{ Q.push(q); T.push(t); });
/* Glossário completo: cada termo do glossário oficial do exame */
G.push(...[["Cloud (nuvem)", 1, "Recursos de TI (computação, armazenamento, rede, software) entregues pela internet, sob demanda e pagos conforme o uso.", ""], ["Infrastructure (infraestrutura)", 1, "A base de hardware, rede e software que sustenta as aplicações.", ""], ["Digital transformation", 1, "Uso de tecnologia moderna para criar ou mudar processos, cultura e experiências do cliente. É mudança de negócio, não só de TI.", ""], ["Cloud-native", 1, "Aplicação desenhada desde o início para a nuvem (microsserviços, contêineres, escala automática).", ""], ["Open source", 1, "Software com código aberto, que qualquer um pode usar, inspecionar e modificar. Reduz dependência de fornecedor.", ""], ["Open standard", 1, "Especificação pública que permite que produtos de fornecedores diferentes funcionem juntos.", ""], ["On-premises", 1, "Infraestrutura hospedada e mantida pela própria empresa em seu data center.", ""], ["Scalability (escalabilidade)", 1, "Capacidade de aumentar recursos para atender ao crescimento da demanda.", ""], ["Elasticity (elasticidade)", 1, "Aumentar e diminuir recursos automaticamente conforme a demanda varia.", ""], ["Flexibility", 1, "Escolher e trocar serviços, ferramentas e configurações conforme a necessidade.", ""], ["Agility / Speed", 1, "Desenvolver, testar e lançar mais rápido.", ""], ["Cost-effectiveness", 1, "Pagar só pelo que usa, sem grande investimento inicial.", ""], ["Enhanced security", 1, "Segurança em camadas mantida por um provedor com escala e especialistas.", ""], ["Global reach", 1, "Entregar serviços perto dos usuários em qualquer região do mundo.", ""], ["High availability (alta disponibilidade)", 1, "O serviço continua no ar mesmo com falhas.", ""], ["Reliability (confiabilidade)", 1, "O serviço funciona como esperado de forma consistente.", ""], ["Data-driven insights", 1, "Decisões baseadas em análise de dados.", ""], ["Strategic value / Focus", 1, "A equipe deixa de cuidar de servidores e foca no que diferencia o negócio.", ""], ["CapEx (capital expenditure)", 1, "Gasto inicial alto em ativos (comprar servidores, construir data center).", ""], ["OpEx (operational expenditure)", 1, "Gasto recorrente conforme o uso (a conta mensal da nuvem). Migrar para a nuvem troca CapEx por OpEx.", ""], ["TCO (total cost of ownership)", 1, "Custo total de uma solução ao longo da vida: hardware, licenças, energia, espaço, equipe, manutenção.", ""], ["Public cloud", 1, "Infraestrutura de um provedor compartilhada entre vários clientes pela internet.", ""], ["Private cloud", 1, "Nuvem dedicada a uma única organização. Mais controle, mais custo e gestão.", ""], ["Hybrid cloud", 1, "Combinação de on-premises/nuvem privada com nuvem pública, funcionando de forma integrada.", ""], ["Multicloud", 1, "Uso de dois ou mais provedores de nuvem pública. Evita lock-in e permite usar o melhor de cada um.", ""], ["IaaS (Infrastructure as a Service)", 1, "O provedor entrega computação, armazenamento e rede; você gerencia sistema operacional, dados e aplicações. Máximo controle. Ex.: Compute Engine.", ""], ["PaaS (Platform as a Service)", 1, "O provedor gerencia infraestrutura e plataforma; você cuida só do código e dos dados. Ex.: Cloud Run, App Engine.", ""], ["SaaS (Software as a Service)", 1, "Software pronto, usado pelo navegador; você gerencia apenas seus dados e acessos. Ex.: Google Workspace.", ""], ["Shared responsibility model", 1, "O provedor é responsável pela segurança da nuvem (hardware, rede, data centers); o cliente, pela segurança na nuvem (dados, acessos, configurações). Quanto mais gerenciado (IaaS → PaaS → SaaS), menor a parte do cliente. Os dados e quem tem acesso a eles são sempre responsabilidade do cliente.", ""], ["IP address", 1, "Número que identifica um dispositivo na rede.", ""], ["DNS (Domain Name System)", 1, "Traduz nomes de domínio (ex.: google.com) em endereços IP.", ""], ["ISP (internet service provider)", 1, "Empresa que fornece acesso à internet.", ""], ["Latency (latência)", 1, "Tempo que o dado leva para ir da origem ao destino. Menor é melhor.", ""], ["Bandwidth (largura de banda)", 1, "Quantidade máxima de dados transmitida por unidade de tempo.", ""], ["Region (região)", 1, "Área geográfica independente com data centers (ex.: southamerica-east1, São Paulo). Contém várias zonas.", ""], ["Zone (zona)", 1, "Área de implantação dentro de uma região. Distribuir recursos em várias zonas protege contra falhas.", ""], ["Edge location / network edge", 1, "Pontos onde a rede do Google se conecta à internet, perto dos usuários, reduzindo latência.", ""], ["Fiber optics / subsea cables", 1, "Fibra óptica e cabos submarinos que formam a rede privada global do Google.", ""], ["World-leading AI", 1, "Modelos e pesquisa próprios (Gemini).", ""], ["Openness and interoperability", 1, "Base em open source e padrões abertos, com suporte a multicloud.", ""], ["AI-ready data platform", 1, "Plataforma de dados unificada, pronta para alimentar IA (BigQuery e afins).", ""], ["Security (diferencial do Google Cloud)", 1, "Segurança embutida em todas as camadas.", ""], ["Global network", 1, "Rede privada global de alta velocidade.", ""], ["Data", 2, "Qualquer informação útil para a organização. É a base de insights e de IA.", ""], ["Structured data", 2, "Dados organizados em linhas e colunas (tabelas, planilhas, transações).", ""], ["Unstructured data", 2, "Dados sem formato predefinido (imagens, vídeos, áudio, e-mails, documentos). A maior parte dos dados das empresas.", ""], ["Semi-structured data", 2, "Meio-termo, com tags ou marcadores, mas sem tabela rígida (JSON, XML).", ""], ["First-party data", 2, "Dados que a própria empresa coleta de seus clientes e operações.", ""], ["Second-party data", 2, "Dados de primeira mão de um parceiro, compartilhados com você.", ""], ["Third-party data", 2, "Dados comprados ou obtidos de agregadores externos.", ""], ["Data silos", 2, "Dados isolados em departamentos ou sistemas, que não se comunicam.", ""], ["Vendor lock-in", 2, "Dependência de um fornecedor que torna difícil ou caro trocar.", ""], ["Data governance", 2, "Políticas e processos que garantem que os dados sejam seguros, privados, precisos, disponíveis e usados corretamente.", ""], ["Data genesis", 2, "Origem/criação do dado.", ""], ["Data collection", 2, "Coleta/ingestão.", ""], ["Data processing", 2, "Limpeza e transformação.", ""], ["Data storage", 2, "Armazenamento.", ""], ["Data analysis", 2, "Análise para gerar insights.", ""], ["Data activation", 2, "Uso do insight para agir e gerar valor.", ""], ["Database (banco de dados)", 2, "Coleção organizada de dados para armazenar e consultar, em geral transacional (operações do dia a dia).", ""], ["Data warehouse", 2, "Repositório central de dados estruturados de várias fontes, otimizado para análise.", ""], ["Data lake", 2, "Repositório que guarda dados brutos em qualquer formato, estruturados ou não.", ""], ["Relational", 2, "Dados em tabelas relacionadas entre si, com esquema fixo. Consultado com SQL.", ""], ["Non-relational / NoSQL", 2, "Dados sem esquema tabular rígido (documentos, chave-valor, colunas largas). Flexível e escalável.", ""], ["SQL (Structured Query Language)", 2, "Linguagem padrão para consultar bancos relacionais.", ""], ["Object storage", 2, "Armazenamento de arquivos como objetos (dado + metadados + identificador), ideal para dados não estruturados.", ""], ["Database migration", 2, "Mover o banco para a nuvem com poucas mudanças (lift and shift).", ""], ["Database modernization", 2, "Adotar um banco gerenciado/nativo da nuvem para ganhar escala e novos recursos.", ""], ["Standard (classe do Cloud Storage)", 2, "Dados acessados com frequência (\"hot\"). Sem tempo mínimo.", ""], ["Nearline", 2, "Acesso cerca de uma vez por mês. Mínimo de 30 dias.", ""], ["Coldline", 2, "Acesso cerca de uma vez por trimestre. Mínimo de 90 dias.", ""], ["Archive", 2, "Acesso menos de uma vez por ano; arquivamento e conformidade. Mínimo de 365 dias. Menor custo de armazenamento, maior custo de acesso.", ""], ["Smart analytics", 2, "Análise avançada apoiada por IA/ML.", ""], ["Business intelligence (BI)", 2, "Ferramentas para explorar dados e gerar relatórios e dashboards sobre o que aconteceu.", ""], ["Streaming analytics", 2, "Análise de dados em tempo real, conforme são gerados. Oposto de batch (lotes).", ""], ["Data pipeline", 2, "Sequência de etapas que move e transforma dados da origem ao destino.", ""], ["Artificial intelligence (AI)", 3, "Campo amplo de sistemas que executam tarefas que normalmente exigem inteligência humana.", ""], ["Machine learning (ML)", 3, "Subárea da IA em que o sistema aprende padrões a partir de dados, sem regras programadas manualmente.", ""], ["Generative AI (gen AI)", 3, "IA que cria conteúdo novo (texto, imagem, código, áudio) a partir do que aprendeu.", ""], ["Agentic AI / AI agents", 3, "IA que raciocina, planeja e age em várias etapas para cumprir um objetivo.", ""], ["Data analytics / BI x AI/ML", 3, "Analytics e BI explicam o passado e o presente; ML faz previsões e gen AI cria conteúdo.", ""], ["Rule-based systems", 3, "Sistemas com regras fixas escritas por pessoas. ML pode substituí-los ou simplificá-los.", ""], ["Foundation model", 3, "Modelo grande, pré-treinado em muitos dados, adaptável a várias tarefas.", ""], ["LLM (large language model)", 3, "Foundation model especializado em linguagem.", ""], ["Explainable AI", 3, "Capacidade de entender e explicar como o modelo chegou a um resultado.", ""], ["Responsible AI", 3, "Desenvolver e usar IA de forma justa, segura, transparente, com privacidade e responsabilização.", ""], ["Completeness", 3, "Não faltam dados.", ""], ["Uniqueness", 3, "Sem duplicatas.", ""], ["Timeliness", 3, "Dados atualizados.", ""], ["Validity", 3, "No formato e faixa esperados.", ""], ["Accuracy", 3, "Refletem a realidade.", ""], ["Consistency", 3, "Iguais entre sistemas.", ""], ["Implementation speed", 3, "Rapidez para colocar em uso.", ""], ["Development effort", 3, "Esforço de desenvolvimento.", ""], ["Business differentiation", 3, "Quanto a solução diferencia o negócio.", ""], ["Technical expertise", 3, "Conhecimento técnico exigido.", ""], ["Choice and flexibility", 3, "Liberdade de escolha de modelos e ferramentas.", ""], ["Agent Platform API", 3, "Acesso por API aos foundation models da plataforma.", ""], ["Agent Studio on Agent Platform", 3, "Ambiente para testar prompts e personalizar foundation models (em materiais antigos, Vertex AI Studio).", ""], ["AutoML on Agent Platform", 3, "Treina modelos customizados com os dados da empresa, com pouco ou nenhum código.", ""], ["Pre-trained APIs", 3, "Modelos prontos, sem necessidade de treinar: Vision, Cloud Translation, Speech-to-Text, Text-to-Speech e Natural Language API.", ""], ["Vision API", 3, "Analisa imagens (objetos, rostos, texto).", ""], ["Cloud Translation API", 3, "Traduz textos entre idiomas.", ""], ["Speech-to-Text API", 3, "Converte fala em texto.", ""], ["Text-to-Speech API", 3, "Converte texto em fala natural.", ""], ["Natural Language API", 3, "Extrai sentimento, entidades e sintaxe de textos.", ""], ["GPU (graphics processing unit)", 3, "Processador que acelera cálculos paralelos de IA.", ""], ["TPU (Tensor Processing Unit)", 3, "Chip criado pelo Google especificamente para acelerar ML.", ""], ["TensorFlow", 3, "Conjunto de ferramentas open source do Google para criar e treinar modelos de ML.", ""], ["Workload (carga de trabalho)", 4, "Aplicação, serviço ou conjunto de recursos que roda na nuvem ou on-premises.", ""], ["Discovery and assessment", 4, "Levantar e avaliar o que existe antes de migrar.", ""], ["Retire", 4, "Desativar o que não é mais necessário.", ""], ["Retain", 4, "Manter onde está (on-premises), por ora.", ""], ["Rehost (lift and shift)", 4, "Mover como está, sem alterar. Mais rápido; bom para sistemas legados especializados.", ""], ["Replatform (move and improve)", 4, "Mover com pequenas otimizações para aproveitar a nuvem.", ""], ["Refactor", 4, "Alterar o código/arquitetura para usar recursos nativos da nuvem.", ""], ["Reimagine", 4, "Repensar e reconstruir a solução do zero.", ""], ["Virtual machine (VM)", 4, "Computador virtual com sistema operacional próprio rodando em hardware compartilhado.", ""], ["Container", 4, "Pacote leve com a aplicação e suas dependências, que compartilha o sistema operacional do host. Inicia mais rápido e é mais portátil que uma VM.", ""], ["Containerization", 4, "Empacotar aplicações em contêineres.", ""], ["Microservices", 4, "Arquitetura que divide a aplicação em serviços pequenos e independentes. Oposto de monolito.", ""], ["Kubernetes", 4, "Sistema open source (criado pelo Google) para orquestrar contêineres.", ""], ["Serverless computing", 4, "Você entrega o código e o provedor cuida de toda a infraestrutura; escala automática (até zero) e pagamento por uso.", ""], ["Managed services", 4, "Serviços em que o provedor cuida de operação, atualização e escala.", ""], ["Autoscaling", 4, "Ajuste automático da quantidade de recursos conforme a demanda.", ""], ["Load balancing", 4, "Distribuição do tráfego entre vários recursos para evitar sobrecarga.", ""], ["Google Kubernetes Engine (GKE)", 4, "Kubernetes gerenciado para rodar contêineres em escala.", ""], ["App Engine", 4, "PaaS serverless para aplicações web (aparece em materiais antigos).", ""], ["Cloud SQL e Looker", 4, "Também citados pelo guia como produtos que apoiam ambientes híbridos e multicloud.", ""], ["API (application programming interface)", 4, "Conjunto de regras que permite que sistemas diferentes se comuniquem. Permite expor e monetizar serviços e integrar sistemas legados.", ""], ["Apigee API Management", 4, "Plataforma para criar, proteger, gerenciar, monitorar e monetizar APIs.", ""], ["DDoS (distributed denial-of-service)", 5, "Sobrecarga de um serviço com tráfego de muitas origens para derrubá-lo.", ""], ["Ransomware", 5, "Malware que criptografa os dados e exige resgate.", ""], ["Cryptomining", 5, "Uso indevido dos seus recursos para minerar criptomoedas.", ""], ["Malware / viruses", 5, "Software malicioso.", ""], ["Phishing", 5, "Mensagens falsas para roubar credenciais ou dados.", ""], ["Misconfiguration", 5, "Configuração incorreta que expõe recursos. Uma das causas mais comuns de incidentes na nuvem.", ""], ["Unsecured third-party systems", 5, "Sistemas de terceiros sem a devida proteção.", ""], ["Physical damage", 5, "Dano físico a equipamentos (desastres, falha de energia).", ""], ["LLM attacks", 5, "Ataques a modelos de linguagem, como prompt injection.", ""], ["Control", 5, "O cliente decide como os dados são acessados e usados.", ""], ["Compliance", 5, "Aderência a leis, normas e padrões (ex.: LGPD, GDPR, ISO).", ""], ["CIA triad", 5, "Confidentiality: só pessoas autorizadas acessam; Integrity: os dados não são alterados indevidamente; Availability: dados e sistemas acessíveis quando necessário.", ""], ["Confidentiality", 5, "Só pessoas autorizadas acessam.", ""], ["Integrity", 5, "Os dados não são alterados indevidamente.", ""], ["Availability", 5, "Dados e sistemas acessíveis quando necessário.", ""], ["Least privilege", 5, "Dar a cada usuário apenas o acesso mínimo necessário.", ""], ["Privileged access", 5, "Acesso com permissões elevadas, que exige controle rigoroso.", ""], ["Zero-trust architecture", 5, "Não confiar em ninguém por padrão; verificar sempre, dentro ou fora da rede.", ""], ["Security by default", 5, "Proteções já ativadas de fábrica.", ""], ["Security posture", 5, "Estado geral de segurança da organização.", ""], ["Cyber resilience", 5, "Capacidade de resistir e se recuperar de ataques.", ""], ["Defense in depth", 5, "Várias camadas de segurança, do hardware ao aplicativo.", ""], ["Data loss prevention (DLP)", 5, "Impedir vazamento ou perda de dados sensíveis.", ""], ["Encryption / decryption", 5, "Embaralhar dados para que só quem tem a chave leia / reverter o processo.", ""], ["Estados do dado", 5, "At rest: armazenado; In transit: trafegando pela rede; In use: sendo processado na memória.", ""], ["At rest", 5, "Armazenado.", ""], ["In transit", 5, "Trafegando pela rede.", ""], ["In use", 5, "Sendo processado na memória.", ""], ["Os três \"A\"", 5, "Authentication: quem é você?; Authorization: o que você pode fazer?; Auditing: o que você fez? (registro de atividades).", ""], ["Authentication", 5, "Quem é você?", ""], ["Authorization", 5, "O que você pode fazer?", ""], ["Auditing", 5, "O que você fez? (registro de atividades)", ""], ["Multi-factor authentication (MFA) / two-step verification (2SV)", 5, "Exigir mais de uma prova de identidade (senha + código/chave).", ""], ["IAM (Identity and Access Management)", 5, "Define quem pode fazer o quê em qual recurso.", ""], ["SecOps (Security Operations)", 5, "Práticas e equipes para detectar, investigar e responder a ameaças.", ""], ["Threat intelligence", 5, "Informação sobre ameaças e atacantes.", ""], ["Threat response", 5, "Ações para conter e resolver um incidente.", ""], ["AI Protection", 5, "Capacidade para descobrir, avaliar e proteger ativos de IA (modelos, dados, agentes).", ""], ["Model Armor", 5, "Filtra prompts e respostas de modelos de IA contra prompt injection, jailbreak e vazamento de dados sensíveis.", ""], ["Gemini in Google Security Operations", 5, "IA generativa que ajuda analistas a investigar e responder em linguagem natural.", ""], ["Google Threat Intelligence", 5, "Inteligência de ameaças do Google.", ""], ["Mandiant", 5, "Empresa do Google especializada em resposta a incidentes e consultoria de segurança.", ""], ["VirusTotal", 5, "Serviço que analisa arquivos e URLs em busca de malware.", ""], ["Cloud VPC (Virtual Private Cloud)", 5, "Rede privada e isolada dentro do Google Cloud.", ""], ["Cloud VPN", 5, "Conexão criptografada entre sua rede e o Google Cloud pela internet.", ""], ["Cloud Interconnect", 5, "Conexão dedicada e privada entre on-premises e Google Cloud, com alta capacidade.", ""], ["Cloud Logging", 5, "Coleta e armazena logs (base para auditoria).", ""], ["Identity-Aware Proxy (IAP)", 5, "Controla o acesso a aplicações com base em identidade e contexto, sem VPN (zero trust).", ""], ["Trust principles", 5, "Compromissos do Google: o cliente é dono dos dados, o Google não vende nem usa os dados do cliente para publicidade, e há transparência sobre o acesso.", ""], ["Transparency reports", 5, "Relatórios públicos sobre pedidos de governos por dados.", ""], ["Third-party audits", 5, "Auditorias independentes que comprovam conformidade.", ""], ["Data residency", 5, "Local físico onde os dados ficam armazenados.", ""], ["Data sovereignty / digital sovereignty", 5, "Dados sujeitos às leis do país onde estão; controle da organização sobre dados, operações e software.", ""], ["Compliance resource center / Compliance Reports Manager", 5, "Portais com certificações, relatórios de auditoria e documentação de conformidade.", ""], ["Cloud financial governance (FinOps)", 6, "Práticas para controlar e prever gastos na nuvem. Apoia-se em três pilares: people, process, technology.", ""], ["Budget threshold rules (budgets and alerts)", 6, "Alertas quando o gasto atinge percentuais do orçamento. Avisam, mas não bloqueiam o uso.", ""], ["Resource quota policies (quotas)", 6, "Limites de uso de recursos, que evitam consumo inesperado.", ""], ["Committed use discounts", 6, "Desconto em troca de compromisso de uso por 1 ou 3 anos (aparece em materiais de estudo).", ""], ["Sustained use discounts", 6, "Desconto automático por uso contínuo no mês (idem).", ""], ["Pricing Calculator", 6, "Ferramenta para estimar custos (idem).", ""], ["Organization node", 6, "Nó raiz, representa a empresa.", ""], ["Folders", 6, "Agrupam projetos por departamento, equipe ou ambiente.", ""], ["Projects", 6, "Unidade básica onde os recursos são criados; base para faturamento e permissões.", ""], ["Resources", 6, "Os serviços em si (VMs, buckets, bancos).", ""], ["Inheritance and propagation", 6, "Políticas aplicadas em um nível são herdadas pelos níveis abaixo.", ""], ["Benefícios da hierarquia de recursos", 6, "Controle de acesso, segurança e conformidade, visibilidade e auditoria.", ""], ["Observability", 6, "Capacidade de entender o estado interno de um sistema a partir de métricas, logs e traces.", ""], ["Google Cloud Observability (operations suite)", 6, "Conjunto de ferramentas de monitoramento: Cloud Monitoring, Cloud Logging, Cloud Trace, Cloud Profiler e Error Reporting.", ""], ["Cloud Monitoring", 6, "Métricas, dashboards e alertas.", ""], ["Cloud Trace", 6, "Rastreia requisições para achar gargalos de latência.", ""], ["Cloud Profiler", 6, "Analisa uso de CPU e memória do código.", ""], ["Error Reporting", 6, "Agrupa e notifica erros das aplicações.", ""], ["Operational excellence", 6, "Operar sistemas de forma eficiente, confiável e em melhoria contínua.", ""], ["High availability", 6, "Sistema continua acessível mesmo com falhas.", ""], ["Fault tolerance", 6, "Sistema continua funcionando quando um componente falha.", ""], ["Redundancy", 6, "Componentes duplicados para eliminar pontos únicos de falha.", ""], ["Replication", 6, "Cópias dos dados em mais de um local.", ""], ["Backups", 6, "Cópias para restauração em caso de perda.", ""], ["Disaster recovery", 6, "Plano e recursos para retomar a operação após um desastre.", ""], ["Scalable infrastructure", 6, "Infraestrutura que cresce com a demanda.", ""], ["DevOps", 6, "Cultura que une desenvolvimento e operações para entregar software mais rápido e com mais qualidade.", ""], ["SRE (Site Reliability Engineering)", 6, "Abordagem do Google que aplica engenharia de software às operações. É uma forma concreta de implementar DevOps.", ""], ["Four golden signals (quatro sinais de ouro)", 6, "Latency: tempo de resposta; Traffic: volume de demanda; Saturation: quão cheio o sistema está; Errors: taxa de falhas.", ""], ["Latency (sinal de ouro)", 6, "Tempo de resposta.", ""], ["Traffic (sinal de ouro)", 6, "Volume de demanda.", ""], ["Saturation (sinal de ouro)", 6, "Quão cheio o sistema está.", ""], ["Errors (sinal de ouro)", 6, "Taxa de falhas.", ""], ["SLI (service level indicator)", 6, "Métrica medida (ex.: 99,95% das requisições com sucesso).", ""], ["SLO (service level objective)", 6, "Meta interna para o SLI (ex.: 99,9%).", ""], ["SLA (service level agreement)", 6, "Contrato com o cliente, com consequências se não for cumprido.", ""], ["Error budget", 6, "Margem de falha permitida (100% − SLO). Equilibra inovação e estabilidade.", ""], ["Google Cloud Customer Care", 6, "Suporte do Google Cloud em níveis (Basic, Standard, Enhanced, Premium), com tempos de resposta menores nos níveis mais altos.", ""], ["Support case", 6, "Chamado aberto com o suporte, priorizado por impacto (P1 a P4).", ""], ["Sustainability", 6, "Compromisso do Google com energia livre de carbono; ferramentas como Carbon Footprint medem as emissões do uso da nuvem.", ""], ["Valor de negócio do ML", 3, "Trabalhar com grandes volumes de dados estruturados e não estruturados, escalar decisões de negócio e substituir ou simplificar sistemas baseados em regras. Casos de uso: produtividade, atendimento ao cliente, vendas, inovação de produto, operações e pesquisa.", ""], ["Pre-trained API x AutoML x modelo customizado", 3, "APIs pré-treinadas: mais rápido, menos esforço, menos diferenciação. Modelo customizado: mais lento, mais esforço e expertise, mais diferenciação. AutoML fica no meio.", ""], ["Dica: SLI, SLO e SLA", 6, "O SLI mede, o SLO é a meta, o SLA é o contrato.", ""]]);
/* Qual produto para qual caso */
const PR = [["Arquivos, imagens, backups", "Cloud Storage"], ["Banco relacional tradicional", "Cloud SQL"], ["Relacional com escala global", "Spanner"], ["PostgreSQL de alto desempenho", "AlloyDB"], ["NoSQL para IoT / séries temporais", "Bigtable"], ["NoSQL para app móvel/web", "Firestore"], ["Data warehouse / análise com SQL", "BigQuery"], ["ML usando SQL", "BigQuery ML"], ["Dashboards e BI", "Looker"], ["Ingestão de eventos em tempo real", "Pub/Sub"], ["Processar streaming e batch", "Dataflow"], ["Cargas Spark", "Managed Service for Apache Spark"], ["VMs com controle total", "Compute Engine"], ["Contêineres orquestrados", "GKE"], ["Contêineres serverless", "Cloud Run"], ["Função acionada por evento", "Cloud Run functions"], ["Kubernetes híbrido/multicloud", "GKE Enterprise"], ["Gerenciar e monetizar APIs", "Apigee"], ["Criar modelos e agentes de IA", "Gemini Enterprise Agent Platform"], ["IA pronta (visão, fala, tradução)", "Pre-trained APIs"], ["Modelo customizado sem código", "AutoML on Agent Platform"], ["Proteção DDoS / WAF", "Cloud Armor"], ["Visão central de riscos", "Security Command Center"], ["Proteger prompts e respostas de IA", "Model Armor"], ["Descobrir e mascarar dados sensíveis", "Sensitive Data Protection"], ["Quem acessa o quê", "IAM"], ["Acesso a apps sem VPN", "Identity-Aware Proxy"], ["Conexão dedicada com on-premises", "Cloud Interconnect"], ["Acompanhar custos", "Cloud Billing reports"]];
G.push(["Camadas protegidas: infrastructure, data, models, platform e agents",5,"O guia atual fala em proteger cinco camadas da IA: infraestrutura, dados, modelos, plataforma e agentes.",""]);
/* Topo do glossário: dados da prova e "qual produto para qual caso" (só na lista completa, sem busca) */
(function(){
  const topo=()=>`<details class="gi" data-topo><summary><b>Sobre a prova</b></summary><p>90 minutos · 50 a 60 questões de múltipla escolha e múltipla seleção · disponível em português · validade de 3 anos · sem pré-requisitos.</p><p>${Object.keys(S).map(s=>`Seção ${s}: ${S[s]} (${W[s]})`).join("<br>")}</p></details><details class="gi" data-topo><summary><b>Qual produto para qual caso?</b> <span class="note">${PR.length} pares</span></summary>${PR.map(r=>`<p style="margin:6px 0"><span class="note">${r[0]}</span><br><b>${r[1]}</b></p>`).join("")}</details>`;
  const pronto=()=>{ const gl=document.getElementById("gl"); if(!gl) return;
    new MutationObserver(()=>{ const n=gl.querySelector(".note"); const m=n&&n.textContent.trim().match(/^(\d+) de (\d+) termos$/); if(!gl.querySelector("[data-topo]") && m && m[1]===m[2]){ const conta=gl.querySelector("p.note"); conta.insertAdjacentHTML("afterend",topo()); } }).observe(gl,{childList:true}); };
  document.readyState==="loading"?document.addEventListener("DOMContentLoaded",pronto):pronto();
})();
