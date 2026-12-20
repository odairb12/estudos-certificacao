const A=(lista,nome)=>Object.fromEntries(lista.map(x=>[x,nome]));
module.exports={
ALIAS:{
"Residência de dados":"Data residency","Escolher regiões no país exigido (residência de dados)":"Data residency","Garante que os dados fiquem dentro de um país":"Data residency",
"Soberania digital":"Data sovereignty / digital sovereignty",
"Aprisionamento ao fornecedor (lock-in)":"Vendor lock-in","Nuvem privada":"Private cloud","Nuvem pública pura":"Public cloud","Data centers próprios":"On-premises",
"Edge computing":"Edge location / network edge","Rede global privada":"Global network","Endereço IP":"IP address","VPN":"Cloud VPN",
"Balanceador de carga":"Load balancing","Balanceamento de carga":"Load balancing",
"Dado de terceira parte (third-party)":"Third-party data","Dados de terceira parte":"Third-party data",
"Dado não estruturado":"Unstructured data","Não estruturados":"Unstructured data","Semiestruturados":"Semi-structured data","Estruturados":"Structured data",
"Ativação":"Data activation","Coleta":"Data collection","Processamento":"Data processing","Análise":"Data analysis",
"Unicidade":"Uniqueness","Completude":"Completeness","Validade":"Validity","Consistência":"Consistency","Precisão":"Accuracy",
"Governança de dados":"Data governance","Pipeline de dados":"Data pipeline","Backup":"Backups","Silo de dados":"Data silos",
"Sistema baseado em regras":"Rule-based systems","Regra fixa de automação":"Rule-based systems","Dashboard de BI":"Business intelligence (BI)",
"IA generativa apenas":"Generative AI (gen AI)","Infraestrutura gerenciada":"Managed services",
"Configuração incorreta":"Misconfiguration","Dano físico":"Physical damage","Sistemas de terceiros sem proteção":"Unsecured third-party systems","Ataque a LLM (prompt injection)":"LLM attacks",
"Defesa em profundidade":"Defense in depth","Segurança por padrão":"Security by default","Relatórios de transparência":"Transparency reports","Princípios de confiança":"Trust principles",
"Desconto por uso contínuo (sustained use discount)":"Sustained use discounts","Desconto de uso comprometido de 3 anos":"Committed use discounts",
"Cotas de recursos":"Resource quota policies (quotas)","Cota":"Resource quota policies (quotas)",
"Tolerância a falhas":"Fault tolerance","Redundância":"Redundancy","Replicação":"Replication","Excelência operacional":"Operational excellence",
"Saturação":"Saturation (sinal de ouro)","Tráfego":"Traffic (sinal de ouro)","Erros":"Errors (sinal de ouro)",
"Premium":"Google Cloud Customer Care","Basic":"Google Cloud Customer Care","Enhanced":"Google Cloud Customer Care",
"P1, a prioridade mais alta":"Support case","P4":"Support case","P3":"Support case","Não abrir chamado e esperar a próxima janela de manutenção":"Support case",
"Carbon Footprint":"Sustainability","Em uma pasta (folder) que agrupa os 12 projetos":"Folders","Em um único projeto":"Projects","Em cada recurso individualmente":"Resources",
"Orçamento com regras de alerta (budget alerts)":"Budget threshold rules (budgets and alerts)","Pessoas, processos e tecnologia":"Cloud financial governance (FinOps)",
"Cloud DNS":"DNS (Domain Name System)","Cloud DNS sozinho":"DNS (Domain Name System)","Cloud KMS":"Encryption / decryption",
"Treinar um modelo do zero":"Pre-trained API x AutoML x modelo customizado","Velocidade de implementação":"Implementation speed","Nível de especialização técnica da equipe":"Technical expertise",
"Aumento do TCO":"TCO (total cost of ownership)","Usar só criptografia":"Encryption / decryption",
...A(["ML é um subconjunto da IA em que sistemas aprendem padrões a partir de dados","IA e ML são exatamente a mesma coisa","IA é um subconjunto do ML","ML só funciona com imagens"],"Machine learning (ML)"),
...A(["Seus dados e quem tem acesso a eles","O hardware dos servidores","A rede global do provedor"],"Shared responsibility model"),
...A(["O cliente é dono dos dados, e o Google não os usa para publicidade","O Google pode vender dados de clientes se forem anonimizados","O Google responde por quem tem acesso aos dados do cliente","Os dados ficam sempre armazenados nos Estados Unidos"],"Trust principles"),
...A(["Conceder só a quem precisa, pelo tempo necessário, com MFA e auditoria de tudo","Dar a mesma permissão para toda a equipe, para não travar o trabalho","Compartilhar uma única senha de administrador entre todos","Desligar os logs para não expor as ações dos administradores"],"Privileged access"),
"SRE é apenas monitorar servidores":"SRE (Site Reliability Engineering)","De SLA para SLO":"SLO (service level objective)"
},
EXTRA:{
"Memorystore":"Serviço gerenciado de cache em memória (Redis e Memcached), para respostas em milissegundos.",
"Cache em memória":"Guarda na memória os dados mais acessados, para responder em milissegundos sem consultar o banco toda vez.",
"Persistent Disk":"Disco em bloco ligado a VMs do Compute Engine. Os dados continuam lá quando a VM é desligada.",
"Armazenamento de bloco":"Guarda dados em blocos de tamanho fixo, como um disco ligado a uma VM. Exemplo: Persistent Disk.",
"Banco transacional":"Banco feito para muitas leituras e gravações pequenas e consistentes, como pedidos e pagamentos (OLTP). Exemplos: Cloud SQL e Spanner.",
"Banco de documentos":"Banco NoSQL que guarda cada registro como um documento flexível, no estilo JSON. Exemplo: Firestore.",
"Transfer Appliance":"Equipamento físico que o Google envia para você copiar grandes volumes de dados e levá-los até a nuvem quando a rede seria lenta demais.",
"Bare metal":"Servidor físico inteiro, sem camada de virtualização, para cargas que precisam do hardware dedicado.",
"VM sob demanda":"Máquina virtual criada quando você precisa e cobrada pelo uso, sem compromisso de prazo.",
"Sole-tenant node":"Servidor físico do Compute Engine reservado só para as suas VMs, por exigência de isolamento ou de licença.",
"Papel predefinido (IAM)":"Conjunto pronto de permissões do Google para uma tarefa específica, como só ler objetos. Ajuda a seguir o menor privilégio.",
"Papel básico Editor (IAM)":"Papel amplo que permite alterar quase todos os recursos do projeto. Dá mais acesso do que a maioria das tarefas precisa.",
"Papel Owner (IAM)":"Controle total do projeto, inclusive de permissões e faturamento. É o papel mais amplo que existe.",
"Conta de faturamento (Cloud Billing)":"Paga os custos de um ou mais projetos. Não organiza projetos nem serve para aplicar políticas de acesso.",
"Tipo de faturamento":"Self Serve: pagamento online, com cartão ou débito. Invoiced: fatura mensal, para empresas com crédito aprovado pelo Google."
},
POR_Q:{},
SKIP:["Cor da marca da empresa","Exportar para planilhas","0,1%","0,01%","1%","99,9%","Dispensa a escolha de regiões e zonas","Elimina a necessidade de criptografia","Compartilhar a senha de outro usuário"]
};
module.exports.ALIAS["Conceder um papel predefinido que permite apenas leitura de objetos"]="Papel predefinido (IAM)";
module.exports.ALIAS["Conceder o papel básico de Editor no projeto"]="Papel básico Editor (IAM)";
module.exports.ALIAS["Conceder Owner temporariamente"]="Papel Owner (IAM)";
module.exports.ALIAS["Na conta de faturamento"]="Conta de faturamento (Cloud Billing)";
module.exports.ALIAS["Tipo de faturamento (Self Serve ou Invoiced)"]="Tipo de faturamento";
Object.assign(module.exports.ALIAS,{"Cloud Storage Archive":"Archive","Reduz a latência e leva o tráfego por uma rede privada de alta velocidade":"Global network","A segurança física dos data centers":"Shared responsibility model","De OpEx para CapEx":"OpEx (operational expenditure)"});
delete module.exports.ALIAS["Cloud KMS"];
module.exports.EXTRA["Cloud KMS"]="Serviço do Google Cloud para criar, guardar e controlar chaves de criptografia, com rotação e registro de cada uso.";
module.exports.POR_Q["103:Standard"]="Google Cloud Customer Care";
module.exports.MELHOR={
"Accuracy":"Precisão: os dados refletem a realidade. Exemplo: o endereço cadastrado é o endereço real do cliente.",
"Completeness":"Completude: não faltam dados. Exemplo: todo pedido tem cliente, valor e data.",
"Consistency":"Consistência: o mesmo dado é igual em todos os sistemas. Exemplo: o CRM e o ERP mostram o mesmo telefone.",
"Uniqueness":"Unicidade: cada registro aparece uma única vez, sem duplicatas.",
"Validity":"Validade: o dado está no formato e na faixa esperados. Exemplo: CEP com 8 dígitos.",
"Timeliness":"Atualidade: o dado está atualizado e disponível quando é preciso.",
"Data collection":"Etapa do ciclo de vida dos dados em que eles são coletados e trazidos para dentro (ingestão).",
"Data processing":"Etapa do ciclo de vida em que os dados são limpos, transformados e preparados para uso.",
"Data analysis":"Etapa do ciclo de vida em que os dados são analisados para gerar insights.",
"Data activation":"Última etapa do ciclo de vida: usar o insight para agir, como mudar um preço ou disparar uma campanha.",
"Saturation (sinal de ouro)":"Um dos quatro sinais de ouro do SRE: mede quão cheio o sistema está (CPU, memória, fila).",
"Traffic (sinal de ouro)":"Um dos quatro sinais de ouro do SRE: mede o volume de demanda, como requisições por segundo.",
"Errors (sinal de ouro)":"Um dos quatro sinais de ouro do SRE: mede a taxa de requisições que falham.",
"Retain":"Uma das estratégias de migração: manter a carga onde está (on-premises), por ora.",
"Retire":"Uma das estratégias de migração: desativar o que não é mais necessário.",
"Reimagine":"Uma das estratégias de migração: repensar e reconstruir a solução do zero, já nativa da nuvem.",
"Implementation speed":"Critério para escolher a solução de IA: quão rápido ela entra em uso.",
"Technical expertise":"Critério para escolher a solução de IA: quanto conhecimento técnico a equipe precisa ter."
};
/* Definições que vinham das cartas colecionáveis (removidas). */
Object.assign(module.exports.EXTRA,{"Apigee":"Gerencia, protege e monetiza APIs.","Nuvem híbrida":"Une o data center próprio e a nuvem pública."});
