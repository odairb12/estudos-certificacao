# Glossário – Google Cloud Digital Leader (CDL)

Baseado no guia oficial do exame, versão lançada em **12 de agosto de 2026**. Os termos estão em inglês (como aparecem na prova e no material oficial) com a explicação em português.

> **Atenção aos nomes novos.** A versão atual do exame renomeou vários produtos. Muito material de estudo antigo ainda usa os nomes anteriores, então este glossário indica os dois quando aplicável (ex.: *Gemini Enterprise Agent Platform* = antigo *Vertex AI*).

## Sobre a prova

- **Duração:** 90 minutos
- **Questões:** 50 a 60, múltipla escolha e múltipla seleção
- **Idiomas:** inclui português
- **Validade:** 3 anos
- **Pré-requisitos:** nenhum

| Seção | Peso |
|---|---|
| 1. Digital Transformation with Google Cloud | ~18% |
| 2. Exploring Data Transformation with Google Cloud | ~18% |
| 3. Innovating with Google Cloud Artificial Intelligence | ~18% |
| 4. Modernize Infrastructure and Applications | ~18% |
| 5. Trust and Security with Google Cloud | ~18% |
| 6. Scaling with Google Cloud Operations | ~10% |

---

## Seção 1 – Transformação digital com o Google Cloud

### Conceitos básicos

- **Cloud (nuvem):** recursos de TI (computação, armazenamento, rede, software) entregues pela internet, sob demanda e pagos conforme o uso.
- **Infrastructure (infraestrutura):** a base de hardware, rede e software que sustenta as aplicações.
- **Digital transformation:** uso de tecnologia moderna para criar ou mudar processos, cultura e experiências do cliente. É mudança de negócio, não só de TI.
- **Agentic AI (IA agêntica):** sistemas de IA que planejam e executam tarefas de várias etapas com autonomia, usando ferramentas e dados, para atingir um objetivo.
- **Cloud-native:** aplicação desenhada desde o início para a nuvem (microsserviços, contêineres, escala automática).
- **Open source:** software com código aberto, que qualquer um pode usar, inspecionar e modificar. Reduz dependência de fornecedor.
- **Open standard:** especificação pública que permite que produtos de fornecedores diferentes funcionem juntos.
- **On-premises:** infraestrutura hospedada e mantida pela própria empresa em seu data center.

### Benefícios da nuvem

- **Scalability (escalabilidade):** capacidade de aumentar recursos para atender ao crescimento da demanda.
- **Elasticity (elasticidade):** aumentar *e diminuir* recursos automaticamente conforme a demanda varia.
- **Flexibility:** escolher e trocar serviços, ferramentas e configurações conforme a necessidade.
- **Agility / Speed:** desenvolver, testar e lançar mais rápido.
- **Cost-effectiveness:** pagar só pelo que usa, sem grande investimento inicial.
- **Enhanced security:** segurança em camadas mantida por um provedor com escala e especialistas.
- **Global reach:** entregar serviços perto dos usuários em qualquer região do mundo.
- **High availability (alta disponibilidade):** o serviço continua no ar mesmo com falhas.
- **Reliability (confiabilidade):** o serviço funciona como esperado de forma consistente.
- **Data-driven insights:** decisões baseadas em análise de dados.
- **Strategic value / Focus:** a equipe deixa de cuidar de servidores e foca no que diferencia o negócio.

### Custos

- **CapEx (capital expenditure):** gasto inicial alto em ativos (comprar servidores, construir data center).
- **OpEx (operational expenditure):** gasto recorrente conforme o uso (a conta mensal da nuvem). Migrar para a nuvem troca CapEx por OpEx.
- **TCO (total cost of ownership):** custo total de uma solução ao longo da vida: hardware, licenças, energia, espaço, equipe, manutenção.

### Modelos de implantação

- **Public cloud:** infraestrutura de um provedor compartilhada entre vários clientes pela internet.
- **Private cloud:** nuvem dedicada a uma única organização. Mais controle, mais custo e gestão.
- **Hybrid cloud:** combinação de on-premises/nuvem privada com nuvem pública, funcionando de forma integrada.
- **Multicloud:** uso de dois ou mais provedores de nuvem pública. Evita lock-in e permite usar o melhor de cada um.

### Modelos de serviço

- **IaaS (Infrastructure as a Service):** o provedor entrega computação, armazenamento e rede; você gerencia sistema operacional, dados e aplicações. Máximo controle. Ex.: Compute Engine.
- **PaaS (Platform as a Service):** o provedor gerencia infraestrutura e plataforma; você cuida só do código e dos dados. Ex.: Cloud Run, App Engine.
- **SaaS (Software as a Service):** software pronto, usado pelo navegador; você gerencia apenas seus dados e acessos. Ex.: Google Workspace.
- **Shared responsibility model:** o provedor é responsável pela segurança *da* nuvem (hardware, rede, data centers); o cliente, pela segurança *na* nuvem (dados, acessos, configurações). Quanto mais gerenciado (IaaS → PaaS → SaaS), menor a parte do cliente. Os dados e quem tem acesso a eles são **sempre** responsabilidade do cliente.

### Rede e infraestrutura global

- **IP address:** número que identifica um dispositivo na rede.
- **DNS (Domain Name System):** traduz nomes de domínio (ex.: google.com) em endereços IP.
- **ISP (internet service provider):** empresa que fornece acesso à internet.
- **Latency (latência):** tempo que o dado leva para ir da origem ao destino. Menor é melhor.
- **Bandwidth (largura de banda):** quantidade máxima de dados transmitida por unidade de tempo.
- **Region (região):** área geográfica independente com data centers (ex.: southamerica-east1, São Paulo). Contém várias zonas.
- **Zone (zona):** área de implantação dentro de uma região. Distribuir recursos em várias zonas protege contra falhas.
- **Edge location / network edge:** pontos onde a rede do Google se conecta à internet, perto dos usuários, reduzindo latência.
- **Fiber optics / subsea cables:** fibra óptica e cabos submarinos que formam a rede privada global do Google.

### Diferenciais do Google Cloud (versão atual)

- **World-leading AI:** modelos e pesquisa próprios (Gemini).
- **Openness and interoperability:** base em open source e padrões abertos, com suporte a multicloud.
- **AI Hypercomputer:** infraestrutura integrada e otimizada para cargas de IA (ver Seção 3).
- **AI-ready data platform:** plataforma de dados unificada, pronta para alimentar IA (BigQuery e afins).
- **Security:** segurança embutida em todas as camadas.
- **Global network:** rede privada global de alta velocidade.

---

## Seção 2 – Transformação de dados

### Valor e tipos de dados

- **Data:** qualquer informação útil para a organização. É a base de insights e de IA.
- **Structured data:** dados organizados em linhas e colunas (tabelas, planilhas, transações).
- **Unstructured data:** dados sem formato predefinido (imagens, vídeos, áudio, e-mails, documentos). A maior parte dos dados das empresas.
- **Semi-structured data:** meio-termo, com tags ou marcadores, mas sem tabela rígida (JSON, XML).
- **First-party data:** dados que a própria empresa coleta de seus clientes e operações.
- **Second-party data:** dados de primeira mão de um parceiro, compartilhados com você.
- **Third-party data:** dados comprados ou obtidos de agregadores externos.
- **Data silos:** dados isolados em departamentos ou sistemas, que não se comunicam.
- **Vendor lock-in:** dependência de um fornecedor que torna difícil ou caro trocar.
- **Data governance:** políticas e processos que garantem que os dados sejam seguros, privados, precisos, disponíveis e usados corretamente.

### Cadeia de valor dos dados (data value chain)

1. **Data genesis:** origem/criação do dado.
2. **Data collection:** coleta/ingestão.
3. **Data processing:** limpeza e transformação.
4. **Data storage:** armazenamento.
5. **Data analysis:** análise para gerar insights.
6. **Data activation:** uso do insight para agir e gerar valor.

### Conceitos de gestão de dados

- **Database (banco de dados):** coleção organizada de dados para armazenar e consultar, em geral transacional (operações do dia a dia).
- **Data warehouse:** repositório central de dados estruturados de várias fontes, otimizado para análise.
- **Data lake:** repositório que guarda dados brutos em qualquer formato, estruturados ou não.
- **Relational:** dados em tabelas relacionadas entre si, com esquema fixo. Consultado com SQL.
- **Non-relational / NoSQL:** dados sem esquema tabular rígido (documentos, chave-valor, colunas largas). Flexível e escalável.
- **SQL (Structured Query Language):** linguagem padrão para consultar bancos relacionais.
- **Object storage:** armazenamento de arquivos como objetos (dado + metadados + identificador), ideal para dados não estruturados.
- **Database migration:** mover o banco para a nuvem com poucas mudanças (lift and shift).
- **Database modernization:** adotar um banco gerenciado/nativo da nuvem para ganhar escala e novos recursos.

### Produtos de dados

- **Cloud Storage:** armazenamento de objetos para dados não estruturados (imagens, vídeos, backups, data lake).
- **Cloud SQL:** banco relacional gerenciado (MySQL, PostgreSQL, SQL Server). Para apps tradicionais e migrações simples.
- **Spanner:** banco relacional com escala global e consistência forte. Para transações em escala mundial (finanças, estoque global).
- **AlloyDB:** banco gerenciado compatível com PostgreSQL, de alto desempenho, para cargas transacionais e analíticas exigentes.
- **Bigtable:** NoSQL de colunas largas, baixíssima latência e volume enorme. Para IoT, séries temporais, dados financeiros.
- **Firestore:** NoSQL de documentos, serverless, com sincronização em tempo real. Para apps móveis e web.
- **BigQuery:** data warehouse serverless e gerenciado para análise de grandes volumes com SQL. Funciona em ambiente multicloud.

### Classes do Cloud Storage

- **Standard:** dados acessados com frequência ("hot"). Sem tempo mínimo.
- **Nearline:** acesso cerca de uma vez por mês. Mínimo de 30 dias.
- **Coldline:** acesso cerca de uma vez por trimestre. Mínimo de 90 dias.
- **Archive:** acesso menos de uma vez por ano; arquivamento e conformidade. Mínimo de 365 dias. Menor custo de armazenamento, maior custo de acesso.
- **Autoclass:** recurso que move os objetos automaticamente para a classe mais adequada conforme o padrão de acesso.

### Análise e pipelines

- **Smart analytics:** análise avançada apoiada por IA/ML.
- **Business intelligence (BI):** ferramentas para explorar dados e gerar relatórios e dashboards sobre o que aconteceu.
- **Looker:** plataforma de BI do Google Cloud. Democratiza o acesso aos dados com autoatendimento, dashboards e relatórios em tempo real, integrada ao BigQuery.
- **Streaming analytics:** análise de dados em tempo real, conforme são gerados. Oposto de *batch* (lotes).
- **Data pipeline:** sequência de etapas que move e transforma dados da origem ao destino.
- **Pub/Sub:** serviço de mensageria para ingestão de eventos em tempo real; desacopla quem envia de quem recebe.
- **Dataflow:** serviço serverless de processamento de dados em streaming e em lote.
- **Managed Service for Apache Spark:** serviço gerenciado para rodar cargas Apache Spark (big data de código aberto). É o nome usado no guia atual; materiais antigos tratam esse caso de uso como *Dataproc*.

---

## Seção 3 – Inteligência artificial

### Fundamentos

- **Artificial intelligence (AI):** campo amplo de sistemas que executam tarefas que normalmente exigem inteligência humana.
- **Machine learning (ML):** subárea da IA em que o sistema aprende padrões a partir de dados, sem regras programadas manualmente.
- **Generative AI (gen AI):** IA que cria conteúdo novo (texto, imagem, código, áudio) a partir do que aprendeu.
- **Agentic AI / AI agents:** IA que raciocina, planeja e age em várias etapas para cumprir um objetivo.
- **Data analytics / BI x AI/ML:** analytics e BI explicam o passado e o presente; ML faz previsões e gen AI cria conteúdo.
- **Rule-based systems:** sistemas com regras fixas escritas por pessoas. ML pode substituí-los ou simplificá-los.
- **Foundation model:** modelo grande, pré-treinado em muitos dados, adaptável a várias tarefas.
- **LLM (large language model):** foundation model especializado em linguagem.
- **Explainable AI:** capacidade de entender e explicar como o modelo chegou a um resultado.
- **Responsible AI:** desenvolver e usar IA de forma justa, segura, transparente, com privacidade e responsabilização.

### Valor de negócio do ML

- Trabalhar com grandes volumes de dados, estruturados e não estruturados.
- Escalar decisões de negócio.
- Substituir ou simplificar sistemas baseados em regras.
- Casos de uso de IA: produtividade da força de trabalho, atendimento ao cliente, vendas, inovação de produto, operações, pesquisa.

### Qualidade dos dados (6 dimensões)

- **Completeness:** não faltam dados.
- **Uniqueness:** sem duplicatas.
- **Timeliness:** dados atualizados.
- **Validity:** no formato e faixa esperados.
- **Accuracy:** refletem a realidade.
- **Consistency:** iguais entre sistemas.

Dados ruins geram modelos ruins ("garbage in, garbage out").

### Critérios para escolher uma solução de IA

- **Implementation speed:** rapidez para colocar em uso.
- **Development effort:** esforço de desenvolvimento.
- **Business differentiation:** quanto a solução diferencia o negócio.
- **Technical expertise:** conhecimento técnico exigido.
- **Choice and flexibility:** liberdade de escolha de modelos e ferramentas.

Regra geral: APIs pré-treinadas = mais rápido, menos esforço, menos diferenciação. Modelo customizado = mais lento, mais esforço e expertise, mais diferenciação. AutoML fica no meio.

### Produtos de IA

- **Gemini:** família de modelos de IA generativa multimodal do Google (texto, imagem, áudio, vídeo, código).
- **Gemini Enterprise Agent Platform:** plataforma unificada para criar, implantar e gerenciar modelos e agentes de IA. É o novo nome do **Vertex AI**.
- **Agent Platform API:** acesso por API aos foundation models da plataforma.
- **Agent Studio on Agent Platform:** ambiente para testar prompts e personalizar foundation models (em materiais antigos, *Vertex AI Studio*).
- **AutoML on Agent Platform:** treina modelos customizados com os dados da empresa, com pouco ou nenhum código.
- **Pre-trained APIs:** modelos prontos, sem necessidade de treinar:
  - **Vision API:** analisa imagens (objetos, rostos, texto).
  - **Cloud Translation API:** traduz textos entre idiomas.
  - **Speech-to-Text API:** converte fala em texto.
  - **Text-to-Speech API:** converte texto em fala natural.
  - **Natural Language API:** extrai sentimento, entidades e sintaxe de textos.
- **BigQuery ML:** cria e executa modelos de ML dentro do BigQuery usando SQL padrão, sem mover os dados.
- **AI Hypercomputer:** arquitetura integrada do Google para treinar e servir IA. Componentes: hardware otimizado (**GPUs e TPUs**), software líder e padrões abertos, e modelos de consumo flexíveis para controle de custo.
- **GPU (graphics processing unit):** processador que acelera cálculos paralelos de IA.
- **TPU (Tensor Processing Unit):** chip criado pelo Google especificamente para acelerar ML.
- **TensorFlow:** conjunto de ferramentas open source do Google para criar e treinar modelos de ML.

---

## Seção 4 – Modernização de infraestrutura e aplicações

### Termos de migração

- **Workload (carga de trabalho):** aplicação, serviço ou conjunto de recursos que roda na nuvem ou on-premises.
- **Discovery and assessment:** levantar e avaliar o que existe antes de migrar.
- **Retire:** desativar o que não é mais necessário.
- **Retain:** manter onde está (on-premises), por ora.
- **Rehost (lift and shift):** mover como está, sem alterar. Mais rápido; bom para sistemas legados especializados.
- **Replatform (move and improve):** mover com pequenas otimizações para aproveitar a nuvem.
- **Refactor:** alterar o código/arquitetura para usar recursos nativos da nuvem.
- **Reimagine:** repensar e reconstruir a solução do zero.

### Termos de computação

- **Virtual machine (VM):** computador virtual com sistema operacional próprio rodando em hardware compartilhado.
- **Container:** pacote leve com a aplicação e suas dependências, que compartilha o sistema operacional do host. Inicia mais rápido e é mais portátil que uma VM.
- **Containerization:** empacotar aplicações em contêineres.
- **Microservices:** arquitetura que divide a aplicação em serviços pequenos e independentes. Oposto de *monolito*.
- **Kubernetes:** sistema open source (criado pelo Google) para orquestrar contêineres.
- **Serverless computing:** você entrega o código e o provedor cuida de toda a infraestrutura; escala automática (até zero) e pagamento por uso.
- **Managed services:** serviços em que o provedor cuida de operação, atualização e escala.
- **Spot VMs:** VMs com grande desconto que podem ser interrompidas pelo Google a qualquer momento. Para cargas tolerantes a falhas (materiais antigos: *preemptible VMs*).
- **Autoscaling:** ajuste automático da quantidade de recursos conforme a demanda.
- **Load balancing:** distribuição do tráfego entre vários recursos para evitar sobrecarga.

### Produtos de computação

- **Compute Engine:** VMs sob demanda (IaaS). Máximo controle; ideal para rehost.
- **Google Kubernetes Engine (GKE):** Kubernetes gerenciado para rodar contêineres em escala.
- **Cloud Run:** plataforma serverless para rodar contêineres sem gerenciar servidores.
- **Cloud Run functions:** funções serverless acionadas por eventos (antigo *Cloud Functions*).
- **App Engine:** PaaS serverless para aplicações web (aparece em materiais antigos).

### Híbrido e multicloud

- **GKE Enterprise:** gestão unificada de clusters Kubernetes em on-premises e em várias nuvens (materiais antigos: *Anthos*).
- **AlloyDB Omni:** versão do AlloyDB que roda em qualquer lugar (on-premises, outras nuvens).
- **BigQuery Omni:** analisa dados armazenados em outras nuvens (AWS, Azure) sem movê-los.
- **Cloud SQL e Looker:** também citados pelo guia como produtos que apoiam ambientes híbridos e multicloud.

### APIs

- **API (application programming interface):** conjunto de regras que permite que sistemas diferentes se comuniquem. Permite expor e monetizar serviços e integrar sistemas legados.
- **Apigee API Management:** plataforma para criar, proteger, gerenciar, monitorar e monetizar APIs.

---

## Seção 5 – Confiança e segurança

### Ameaças

- **DDoS (distributed denial-of-service):** sobrecarga de um serviço com tráfego de muitas origens para derrubá-lo.
- **Ransomware:** malware que criptografa os dados e exige resgate.
- **Cryptomining:** uso indevido dos seus recursos para minerar criptomoedas.
- **Malware / viruses:** software malicioso.
- **Phishing:** mensagens falsas para roubar credenciais ou dados.
- **Misconfiguration:** configuração incorreta que expõe recursos. Uma das causas mais comuns de incidentes na nuvem.
- **Unsecured third-party systems:** sistemas de terceiros sem a devida proteção.
- **Physical damage:** dano físico a equipamentos (desastres, falha de energia).
- **LLM attacks:** ataques a modelos de linguagem, como *prompt injection*.

### Princípios e conceitos

- **Control:** o cliente decide como os dados são acessados e usados.
- **Compliance:** aderência a leis, normas e padrões (ex.: LGPD, GDPR, ISO).
- **CIA triad:**
  - **Confidentiality:** só pessoas autorizadas acessam.
  - **Integrity:** os dados não são alterados indevidamente.
  - **Availability:** dados e sistemas acessíveis quando necessário.
- **Least privilege:** dar a cada usuário apenas o acesso mínimo necessário.
- **Privileged access:** acesso com permissões elevadas, que exige controle rigoroso.
- **Zero-trust architecture:** não confiar em ninguém por padrão; verificar sempre, dentro ou fora da rede.
- **Security by default:** proteções já ativadas de fábrica.
- **Security posture:** estado geral de segurança da organização.
- **Cyber resilience:** capacidade de resistir e se recuperar de ataques.
- **Defense in depth:** várias camadas de segurança, do hardware ao aplicativo.
- **Data loss prevention (DLP):** impedir vazamento ou perda de dados sensíveis.
- **Firewall:** controla o tráfego de rede com base em regras.
- **Encryption / decryption:** embaralhar dados para que só quem tem a chave leia / reverter o processo.
- **Estados do dado:**
  - **At rest:** armazenado.
  - **In transit:** trafegando pela rede.
  - **In use:** sendo processado na memória.
- **Os três "A":**
  - **Authentication:** quem é você?
  - **Authorization:** o que você pode fazer?
  - **Auditing:** o que você fez? (registro de atividades)
- **Multi-factor authentication (MFA) / two-step verification (2SV):** exigir mais de uma prova de identidade (senha + código/chave).
- **IAM (Identity and Access Management):** define *quem* pode fazer *o quê* em *qual recurso*.
- **SecOps (Security Operations):** práticas e equipes para detectar, investigar e responder a ameaças.
- **Threat intelligence:** informação sobre ameaças e atacantes.
- **Threat response:** ações para conter e resolver um incidente.

### Camadas protegidas (IA segura)

O guia atual fala em proteger: **infrastructure, data, models, platform e agents**.

### Produtos de segurança

- **Security Command Center:** painel central de segurança e gestão de riscos; identifica vulnerabilidades e configurações incorretas.
- **AI Protection:** capacidade para descobrir, avaliar e proteger ativos de IA (modelos, dados, agentes).
- **Model Armor:** filtra prompts e respostas de modelos de IA contra prompt injection, jailbreak e vazamento de dados sensíveis.
- **Google Security Operations:** plataforma de SecOps para detecção, investigação e resposta (materiais antigos: *Chronicle*).
- **Gemini in Google Security Operations:** IA generativa que ajuda analistas a investigar e responder em linguagem natural.
- **Google Threat Intelligence:** inteligência de ameaças do Google.
- **Mandiant:** empresa do Google especializada em resposta a incidentes e consultoria de segurança.
- **VirusTotal:** serviço que analisa arquivos e URLs em busca de malware.
- **Cloud Armor:** proteção contra DDoS e firewall de aplicação web (WAF).
- **Cloud VPC (Virtual Private Cloud):** rede privada e isolada dentro do Google Cloud.
- **Cloud VPN:** conexão criptografada entre sua rede e o Google Cloud pela internet.
- **Cloud Interconnect:** conexão dedicada e privada entre on-premises e Google Cloud, com alta capacidade.
- **Cloud Logging:** coleta e armazena logs (base para auditoria).
- **Sensitive Data Protection:** descobre, classifica e mascara dados sensíveis (antigo *Cloud DLP*).
- **Confidential Computing:** criptografa os dados também durante o processamento (in use).
- **Certificate Manager:** gerencia certificados TLS.
- **Identity-Aware Proxy (IAP):** controla o acesso a aplicações com base em identidade e contexto, sem VPN (zero trust).

### Confiança e conformidade

- **Trust principles:** compromissos do Google: o cliente é dono dos dados, o Google não vende nem usa os dados do cliente para publicidade, e há transparência sobre o acesso.
- **Transparency reports:** relatórios públicos sobre pedidos de governos por dados.
- **Third-party audits:** auditorias independentes que comprovam conformidade.
- **Data residency:** local físico onde os dados ficam armazenados.
- **Data sovereignty / digital sovereignty:** dados sujeitos às leis do país onde estão; controle da organização sobre dados, operações e software.
- **Compliance resource center / Compliance Reports Manager:** portais com certificações, relatórios de auditoria e documentação de conformidade.

---

## Seção 6 – Operações e escala

### Governança financeira

- **Cloud financial governance (FinOps):** práticas para controlar e prever gastos na nuvem. Apoia-se em três pilares: **people, process, technology**.
- **Cloud Billing reports:** visualização dos custos por projeto, serviço e período.
- **Budget threshold rules (budgets and alerts):** alertas quando o gasto atinge percentuais do orçamento. Avisam, mas não bloqueiam o uso.
- **Resource quota policies (quotas):** limites de uso de recursos, que evitam consumo inesperado.
- **Spot VMs:** VMs com desconto, interrompíveis, para reduzir custo.
- **Dynamic Workload Scheduler:** agenda e obtém capacidade de aceleradores (GPUs/TPUs) para cargas de IA, melhorando disponibilidade e custo.
- **Committed use discounts:** desconto em troca de compromisso de uso por 1 ou 3 anos (aparece em materiais de estudo).
- **Sustained use discounts:** desconto automático por uso contínuo no mês (idem).
- **Pricing Calculator:** ferramenta para estimar custos (idem).

### Hierarquia de recursos

- **Organization node:** nó raiz, representa a empresa.
- **Folders:** agrupam projetos por departamento, equipe ou ambiente.
- **Projects:** unidade básica onde os recursos são criados; base para faturamento e permissões.
- **Resources:** os serviços em si (VMs, buckets, bancos).
- **Inheritance and propagation:** políticas aplicadas em um nível são herdadas pelos níveis abaixo.
- **Benefícios:** controle de acesso, segurança e conformidade, visibilidade e auditoria.

### Observabilidade

- **Observability:** capacidade de entender o estado interno de um sistema a partir de métricas, logs e traces.
- **Google Cloud Observability (operations suite):** conjunto de ferramentas de monitoramento:
  - **Cloud Monitoring:** métricas, dashboards e alertas.
  - **Cloud Logging:** coleta e análise de logs.
  - **Cloud Trace:** rastreia requisições para achar gargalos de latência.
  - **Cloud Profiler:** analisa uso de CPU e memória do código.
  - **Error Reporting:** agrupa e notifica erros das aplicações.

### Confiabilidade e resiliência

- **Operational excellence:** operar sistemas de forma eficiente, confiável e em melhoria contínua.
- **High availability:** sistema continua acessível mesmo com falhas.
- **Fault tolerance:** sistema continua funcionando quando um componente falha.
- **Redundancy:** componentes duplicados para eliminar pontos únicos de falha.
- **Replication:** cópias dos dados em mais de um local.
- **Backups:** cópias para restauração em caso de perda.
- **Disaster recovery:** plano e recursos para retomar a operação após um desastre.
- **Scalable infrastructure:** infraestrutura que cresce com a demanda.

### DevOps e SRE

- **DevOps:** cultura que une desenvolvimento e operações para entregar software mais rápido e com mais qualidade.
- **SRE (Site Reliability Engineering):** abordagem do Google que aplica engenharia de software às operações. É uma forma concreta de implementar DevOps.
- **Four golden signals (quatro sinais de ouro):**
  - **Latency:** tempo de resposta.
  - **Traffic:** volume de demanda.
  - **Saturation:** quão cheio o sistema está.
  - **Errors:** taxa de falhas.
- **SLI (service level indicator):** métrica medida (ex.: 99,95% das requisições com sucesso).
- **SLO (service level objective):** meta interna para o SLI (ex.: 99,9%).
- **SLA (service level agreement):** contrato com o cliente, com consequências se não for cumprido.
- **Error budget:** margem de falha permitida (100% − SLO). Equilibra inovação e estabilidade.

Dica para decorar: o **SLI** mede, o **SLO** é a meta, o **SLA** é o contrato.

### Suporte e sustentabilidade (aparecem em materiais de estudo)

- **Google Cloud Customer Care:** suporte do Google Cloud em níveis (Basic, Standard, Enhanced, Premium), com tempos de resposta menores nos níveis mais altos.
- **Support case:** chamado aberto com o suporte, priorizado por impacto (P1 a P4).
- **Sustainability:** compromisso do Google com energia livre de carbono; ferramentas como **Carbon Footprint** medem as emissões do uso da nuvem.

---

## Resumo rápido: "qual produto para qual caso?"

| Necessidade | Produto |
|---|---|
| Arquivos, imagens, backups | Cloud Storage |
| Banco relacional tradicional | Cloud SQL |
| Relacional com escala global | Spanner |
| PostgreSQL de alto desempenho | AlloyDB |
| NoSQL para IoT / séries temporais | Bigtable |
| NoSQL para app móvel/web | Firestore |
| Data warehouse / análise com SQL | BigQuery |
| ML usando SQL | BigQuery ML |
| Dashboards e BI | Looker |
| Ingestão de eventos em tempo real | Pub/Sub |
| Processar streaming e batch | Dataflow |
| Cargas Spark | Managed Service for Apache Spark |
| VMs com controle total | Compute Engine |
| Contêineres orquestrados | GKE |
| Contêineres serverless | Cloud Run |
| Função acionada por evento | Cloud Run functions |
| Kubernetes híbrido/multicloud | GKE Enterprise |
| Gerenciar e monetizar APIs | Apigee |
| Criar modelos e agentes de IA | Gemini Enterprise Agent Platform |
| IA pronta (visão, fala, tradução) | Pre-trained APIs |
| Modelo customizado sem código | AutoML on Agent Platform |
| Proteção DDoS / WAF | Cloud Armor |
| Visão central de riscos | Security Command Center |
| Proteger prompts e respostas de IA | Model Armor |
| Descobrir e mascarar dados sensíveis | Sensitive Data Protection |
| Quem acessa o quê | IAM |
| Acesso a apps sem VPN | Identity-Aware Proxy |
| Conexão dedicada com on-premises | Cloud Interconnect |
| Acompanhar custos | Cloud Billing reports |

---

## Fontes

- [Guia oficial do exame Cloud Digital Leader (PDF, versão de 12/08/2026)](https://services.google.com/fh/files/misc/cloud_digital_leader_exam_guide_english.pdf)
- [Página da certificação Cloud Digital Leader](https://cloud.google.com/learn/certification/cloud-digital-leader)

As definições são explicações de estudo; a lista de termos segue o guia oficial. Confira o guia antes da prova, pois o Google atualiza nomes de produtos com frequência.
