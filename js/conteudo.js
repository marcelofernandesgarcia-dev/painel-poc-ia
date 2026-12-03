/* conteudo.js — dados do painel, separados da apresentação.
 *
 * Origem: somente documentos já conferidos no repositório (docs/guia-metodologico-poc.md, docs/fundamentacao-poc.md,
 * docs/plano-implementacao.md, docs/estudo-navegacao-relatorio-gestao.md, docs/analises/). Nenhum dado novo foi criado.
 * Situações de cada item (ver regras.js, SITUACOES):
 *   conferida  — fonte oficial lida e conferida (marca [V] do Guia Metodológico)
 *   parcial    — conferida em parte, ou por outra fonte oficial (marcas [V, lida em parte], [V, via Nota], [C])
 *   pendente   — PENDENTE DE FONTE OFICIAL: falta documento, endereço ou vigência conferidos (marca [P])
 *   proposta   — texto de planejamento da equipe, sem efeito normativo, a validar
 * Para trocar um dado, altere só este arquivo e a data em VERSAO.
 */
(function (raiz) {
  'use strict';

  var VERSAO = { rotulo: 'Rascunho 0.3', data: '03/12/2026' };

  var URL = {
    in93: 'https://www.gov.br/transferegov/pt-br/legislacao/instrucoes-normativas/instrucao-normativa-tcu-no-93-de-17-de-janeiro-de-2024',
    notaConjunta: 'https://www.gov.br/agu/pt-br/comunicacao/noticias/agu-e-tcu-disciplinam-analise-de-relatorios-de-gestao-de-emendas-pix/Nota_Conjunta_TCUAGUCGUMGI_081025.pdf/@@download/file',
    res14: 'https://www.gov.br/gestao/pt-br/acesso-a-informacao/estrategia-e-governanca/estrutura-de-governanca/cgdsi/resolucoes-arquivos/resolucao-cgdsi-mgi-n14.pdf',
    res13: 'https://www.gov.br/gestao/pt-br/acesso-a-informacao/estrategia-e-governanca/estrutura-de-governanca/cgdsi/resolucoes-arquivos/resolucao-cgdsi-mgi-n13.pdf',
    efgd: 'https://www.gov.br/governodigital/pt-br/estrategias-e-governanca-digital/EFGD/portaria-sgd-mgi-no-6-618-de-25-de-setembro-de-2024',
    seges9446: 'https://www.gov.br/transferegov/pt-br/legislacao/portarias/portaria-seges-mgi-no-9-446-de-23-de-outubro-de-2025',
    pbiaMcti: 'https://www.gov.br/mcti/pt-br/acompanhe-o-mcti/transformacaodigital/plano-brasileiro-de-inteligencia-artificial',
    pbiaPortal: 'https://pbia.cgee.org.br/',
    pbiaPainel: 'https://pbia.cgee.org.br/resultados',
    pbiaGt: 'https://pbia.cgee.org.br/gt-pbia',
    pbiaAcoes: 'https://pbia.cgee.org.br/acoes-instituicoes',
    inspire: 'https://www.gov.br/gestao/pt-br/assuntos/noticias/2026/maio/ministerio-da-gestao-e-cpqd-fazem-balanco-de-primeiras-acoes-de-inteligencia-artificial-do-projeto-inspire',
    bancoSolucoes: 'https://bancobrasileiro.ia.br/',
    pc41: 'https://www.gov.br/transferegov/pt-br/sobre/analise-informatizada-dos-instrumentos-do-transferegov.br/portaria-conjunta-mgi-cgu-no-41-de-31-de-outubro-de-2023',
    lgpd: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm',
    p5950: 'https://www.gov.br/governodigital/pt-br/contratacoes-de-tic/legislacao/modelo-de-contratacao-de-software-e-servicos-em-nuvem/vigentes/portaria-sgd-mgi-no-5-950-de-26-de-outubro-de-2023',
    res10: 'https://www.gov.br/gestao/pt-br/acesso-a-informacao/estrategia-e-governanca/estrutura-de-governanca/cgdsi/resolucoes-arquivos/copy_of_Resolucao_536503741.pdf',
    sgdGuias: 'https://www.gov.br/governodigital/pt-br/infraestrutura-nacional-de-dados/inteligencia-artificial/guias-de-ia',
    pbiaDoc: 'https://www.gov.br/mcti/pt-br/centrais-de-conteudo/publicacoes-mcti/plano-brasileiro-de-inteligencia-artificial/pbia_mcti_2025.pdf',
    pc15: 'https://www.gov.br/transferegov/pt-br/legislacao/portarias/portaria-conjunta-mf-mgi-no-15-de-28-de-julho-de-2025',
    cf: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm',
    areaPublica: 'https://especiais.transferegov.sistema.gov.br/transferencia-especial/programa/consulta',
    portal: 'https://portal.transferegov.sistema.gov.br/portal/home',
    planosConsulta: 'https://especiais.transferegov.sistema.gov.br/transferencia-especial/plano-acao/consulta'
  };

  /* Números de abertura: cada um com a fonte. */
  var NUMEROS = [
    { valor: '35.032', rotulo: 'relatórios de gestão de 2020 a 2024 a analisar', fonte: 'Nota Conjunta TCU/AGU/CGU/MGI nº 1/2025', url: URL.notaConjunta },
    { valor: '2 de 25', rotulo: 'experimentações de IA no governo feitas na ação 24 do PBIA', fonte: 'Painel do PBIA, consultado em 30/11/2026', url: URL.pbiaPainel },
    { valor: 'R$ 1,76 bi', rotulo: 'previstos no eixo 3 do PBIA (IA para a melhoria dos serviços públicos)', fonte: 'Painel do PBIA, consultado em 30/11/2026', url: URL.pbiaPainel }
  ];

  var SECOES = [
    {
      id: 'apf',
      rotuloCurto: 'Diretrizes da APF',
      numero: 1,
      titulo: 'Diretrizes e limites na Administração Pública Federal',
      resumo: 'O que a POC precisa respeitar antes de qualquer teste: conformidade legal, governança da IA no MGI, segurança da informação, proteção de dados e decisão humana.',
      grupos: [
        {
          titulo: 'Princípios que valem para toda a POC',
          itens: [
            { id: 'apf-humana', titulo: 'Decisão humana', texto: 'A IA produz insumo. A análise, o parecer e a decisão sobre o relatório de gestão continuam com o agente público competente, que revisa e assina.', fonte: 'Resolução CGDSI/MGI nº 14/2025; Guia Metodológico, seção 7', url: URL.res14, situacao: 'conferida' },
            { id: 'apf-soberania', titulo: 'Soberania dos dados', texto: 'Informação com restrição de acesso prevista em lei (sigilo fiscal, bancário, comercial, entre outros) fica em nuvem de governo, salvo decisão do Comitê de Governança Digital do órgão (item 5.4.3). Como regra, os dados em nuvem ficam em data centers no Brasil (item 5.4.5). Regra do projeto, mais restritiva: nenhum dado não público vai a serviço de IA estrangeiro (D-010).', fonte: 'Portaria SGD/MGI nº 5.950/2023, itens 5.4.3 e 5.4.5 do modelo de contratação; regra do projeto (D-010)', url: URL.p5950, situacao: 'conferida' },
            { id: 'apf-lgpd', titulo: 'Proteção de dados pessoais', texto: 'A POC pode usar dados abertos reais (D-018). Dado pessoal é anonimizado antes de ir a qualquer modelo. Dado pessoal de acesso público continua protegido: o tratamento considera a finalidade, a boa-fé e o interesse público que justificaram sua publicação (art. 7º, § 3º). Dado anonimizado, sem reversão, deixa de ser dado pessoal (arts. 5º, III, e 12).', fonte: 'Lei nº 13.709/2018 (LGPD), arts. 5º, III; 7º, § 3º; e 12', url: URL.lgpd, situacao: 'conferida' },
            { id: 'apf-rastreio', titulo: 'Rastreabilidade', texto: 'Cada achado da IA aponta a evidência de origem: norma com dispositivo, campo ou página do relatório. O que não tem fonte aparece como "não localizado".', fonte: 'Guia Metodológico, seção 5 (regras comuns aos prompts)', situacao: 'proposta' }
          ]
        },
        {
          titulo: 'Governança da IA no MGI e na Secretaria de Governo Digital',
          itens: [
            { id: 'apf-res14', titulo: 'Subcomitê de IA do MGI', texto: 'Cria o Subcomitê de IA, que emite parecer sobre projetos de risco alto ou excessivo e mantém o inventário público de aplicações de IA. A POC passa por esse rito.', fonte: 'Resolução CGDSI/MGI nº 14/2025 (15/12/2025)', url: URL.res14, situacao: 'conferida' },
            { id: 'apf-res13', titulo: 'Software e nuvem no MGI', texto: 'Estratégia de Uso de Software e de Nuvem do MGI. Orienta a escolha do ambiente em que a POC roda.', fonte: 'Resolução CGDSI/MGI nº 13/2025 (07/10/2025)', url: URL.res13, situacao: 'conferida' },
            { id: 'apf-res10', titulo: 'Estratégia de IA do MGI', texto: 'Aprova a Estratégia de Inteligência Artificial do MGI para 2025 a 2027, com quatro pilares: engajamento humano; otimização e automação; geração de insights; e transversalidade (governança, capacitação, colaboração e padrões técnicos). Revisão a cada dois anos.', fonte: 'Resolução CGDSI/MGI nº 10, de 15/09/2025', url: URL.res10, situacao: 'conferida' },
            { id: 'apf-efgd', titulo: 'Estratégia Federal de Governo Digital 2024–2027', texto: 'A iniciativa 6.5 prevê 25 ciclos de estruturação de projetos de IA no PBIA, e a 6.9, 10 experimentações pelo Núcleo de IA, ambas até 2026.', fonte: 'Decreto nº 12.198/2024; Portaria SGD/MGI nº 6.618/2024, iniciativas 6.5 e 6.9 (redação da Portaria nº 473/2026)', url: URL.efgd, situacao: 'conferida' },
            { id: 'apf-sgd-ia', titulo: 'Orientações da SGD sobre uso de IA', texto: 'A Secretaria de Governo Digital reúne guias para servidores: boas práticas de IA generativa, cenários de aplicabilidade, prompts e pesquisa, introdução ao RAG e glossário, além de guias para desenvolver soluções de IA.', fonte: 'Página Guias de Inteligência Artificial para Servidores Públicos (SGD/MGI), consultada em 03/12/2026', url: URL.sgdGuias, situacao: 'conferida' }
          ]
        },
        {
          titulo: 'Competência para propor a POC',
          itens: [
            { id: 'apf-seges', titulo: 'Órgão central e evolução do TRANSFEREGOV.BR', texto: 'São atividades do órgão central do Sigpar gerir os projetos de manutenção e evolução do TRANSFEREGOV.BR e propor novos projetos e funcionalidades, inclusive a melhor disponibilização dos dados aos usuários.', fonte: 'Portaria SEGES/MGI nº 9.446/2025, art. 2º, I, d e e', url: URL.seges9446, situacao: 'conferida' },
            { id: 'apf-sigpar', titulo: 'MGI como órgão central do Sigpar', texto: 'O MGI é órgão central e gere o TRANSFEREGOV.BR. Os setoriais são subordinados tecnicamente ao órgão central, e é proibido exigir documento já disponível nas bases.', fonte: 'Decreto nº 11.271/2022, arts. 4º, 5º e 9º (texto compilado lido em 30/11/2026)', situacao: 'conferida' }
          ]
        }
      ]
    },
    {
      id: 'pbia',
      rotuloCurto: 'PBIA',
      numero: 2,
      titulo: 'Eixos e recursos do PBIA',
      resumo: 'Onde a POC se encaixa no Plano Brasileiro de Inteligência Artificial: o eixo de serviços públicos, as duas ações em que o MGI está envolvido e os recursos previstos.',
      cadeia: [
        { rotulo: 'PBIA 2024–2028', texto: '5 eixos; R$ 22,57 bi previstos e R$ 7,83 bi utilizados' },
        { rotulo: 'Eixo 3', texto: 'IA para a melhoria dos serviços públicos: R$ 1,76 bi previstos, R$ 169 mi utilizados' },
        { rotulo: 'Ações 23 e 24', texto: 'Prospecção e estruturação; experimentação. O MGI é instituição envolvida' },
        { rotulo: 'Estratégia Federal de Governo Digital', texto: 'Iniciativas 6.5 e 6.9, até 2026' },
        { rotulo: 'POC dos relatórios de gestão', texto: 'Candidata à experimentação, com rito do Subcomitê de IA' }
      ],
      cadeiaFonte: 'Painel do PBIA (30/11/2026); Portaria SGD/MGI nº 6.618/2024; Guia Metodológico, seção 1.4-A',
      grupos: [
        {
          titulo: 'As duas portas de entrada da POC no eixo 3',
          itens: [
            { id: 'pbia-23', titulo: 'Ação 23 — Prospecção e estruturação de projetos de IA', texto: 'Metodologia para prospectar e estruturar projetos estratégicos de IA no governo. Meta: 10 áreas prioritárias e 25 projetos de alto impacto estruturados até 2026. Situação: 60 soluções prospectadas, 18 priorizadas e estruturadas. Recurso: R$ 0 de R$ 7,5 mi (FNDCT, não reembolsável). Instituições: MGI, CPQD, Dataprev, Salesforce.', fonte: 'Painel do PBIA, consultado em 30/11/2026', url: URL.pbiaPainel, situacao: 'conferida' },
            { id: 'pbia-24', titulo: 'Ação 24 — Experimentação de projetos de IA no governo', texto: 'Projetos-piloto de IA no governo federal para avaliar viabilidade, riscos e benefícios antes da implantação em larga escala. Meta: 25 experimentações no Núcleo de IA até 2026. Situação: 2 feitas; 8 previstas para 2026. Recurso: R$ 0 de R$ 15 mi (FNDCT, não reembolsável). Instituições: MGI, CPQD, Serpro, Dataprev.', fonte: 'Painel do PBIA, consultado em 30/11/2026', url: URL.pbiaPainel, situacao: 'conferida' }
          ]
        },
        {
          titulo: 'Pilares ligados à POC',
          itens: [
            { id: 'pbia-governanca', titulo: 'Governança', texto: 'O grupo de trabalho interministerial do PBIA foi instituído em julho de 2025 e publicou o primeiro relatório anual em janeiro de 2026. O MGI tem representante titular e suplente.', fonte: 'Página do GT do PBIA, consultada em 30/11/2026', url: URL.pbiaGt, situacao: 'conferida' },
            { id: 'pbia-capacitacao', titulo: 'Capacitação', texto: 'Ação 26 (Capacitação de servidores públicos em IA): meta de 115 mil servidores federais capacitados até 2026.', fonte: 'PBIA, versão final de 2025 (MCTI), ação 26', url: URL.pbiaDoc, situacao: 'conferida' },
            { id: 'pbia-infra', titulo: 'Infraestrutura e dados', texto: 'Ações 22 (Plataforma de Inteligência Artificial do Governo), 27 (Nuvem Soberana: nuvem gerida só por órgãos ou empresas públicas, para proteger dados sigilosos), 28 (Catalogação, Governança e Estratégia de Uso de Dados) e 29 (Integração e Reúso Estratégico de Dados, em conformidade com a LGPD).', fonte: 'PBIA, versão final de 2025 (MCTI), ações 22, 27, 28 e 29', url: URL.pbiaDoc, situacao: 'conferida' },
            { id: 'pbia-reuso', titulo: 'Reuso de soluções', texto: 'Ação 33 (Soluções de IA para o governo): chamadas periódicas para soluções de IA que atendam desafios do setor público, inclusive a análise do grande volume de dados governamentais.', fonte: 'PBIA, versão final de 2025 (MCTI), ação 33', url: URL.pbiaDoc, situacao: 'conferida' },
            { id: 'pbia-etica', titulo: 'Uso responsável e ética', texto: 'Eixo 5: ação 50 (Guias Brasileiros de IA Responsável, com o Guia para IA Ética e Responsável e o Guia de IA para o Setor Público) e ação 51 (Centro Nacional de Transparência Algorítmica e IA Confiável).', fonte: 'PBIA, versão final de 2025 (MCTI), ações 50 e 51', url: URL.pbiaDoc, situacao: 'conferida' },
            { id: 'pbia-eixos', titulo: 'Os outros quatro eixos do PBIA', texto: 'Eixo 1: Infraestrutura e Desenvolvimento de IA; Eixo 2: Difusão, Formação e Capacitação em IA; Eixo 4: IA para Inovação Empresarial; Eixo 5: Apoio ao Processo Regulatório e de Governança da IA. A POC se liga ao eixo 3, IA para Melhoria dos Serviços Públicos.', fonte: 'Página do PBIA no MCTI, consultada em 03/12/2026', url: URL.pbiaMcti, situacao: 'conferida' }
          ]
        }
      ]
    },
    {
      id: 'oportunidades',
      rotuloCurto: 'Oportunidades',
      numero: 3,
      titulo: 'Oportunidades no ecossistema',
      resumo: 'O que já existe e pode ser aproveitado pela POC, por categoria, com a situação de validação de cada item.',
      matriz: true,
      grupos: [
        {
          titulo: 'Guias e orientações oficiais',
          itens: [
            { id: 'op-rag', titulo: 'Guia de introdução ao RAG no setor público (MGI, jun/2026)', comoApoia: 'Referência técnica produzida no próprio MGI para consulta a documentos com citação da fonte.', texto: 'Publicado no portal do PBIA.', fonte: 'Portal do PBIA, página de publicações', url: URL.pbiaPortal, situacao: 'conferida' },
            { id: 'op-pc41', titulo: 'Análise informatizada de prestação de contas (Portaria Conjunta MGI/CGU nº 41/2023)', comoApoia: 'Método de priorização por nota de risco e faixa de valor, a adaptar ao regime próprio das transferências especiais.', texto: 'Referência de método, por analogia: a norma trata da análise informatizada das prestações de contas de convênios e contratos de repasse (art. 1º).', fonte: 'Portaria Conjunta MGI/CGU nº 41, de 31/10/2023, art. 1º', url: URL.pc41, situacao: 'conferida' }
          ]
        },
        {
          titulo: 'Capacitação e maturidade',
          itens: [
            { id: 'op-inspire-cap', titulo: 'Projeto INSPIRE (MGI e CPQD)', comoApoia: 'Inclui capacitação entre as metas e mostra a experiência do próprio MGI com IA em governo digital.', texto: 'R$ 390 milhões em quatro anos (FNDCT/Finep), sete metas até 2029; Chat GOV.BR, dados, busca do GOV.BR e capacitação.', fonte: 'Notícia do MGI, 29/05/2026', url: URL.inspire, situacao: 'conferida' },
            { id: 'op-acao26', titulo: 'Ação 26 do PBIA — Capacitação', comoApoia: 'Possível trilha de formação para a equipe que vai revisar as saídas da IA.', texto: 'Capacitação de servidores públicos federais em IA; meta de 115 mil servidores até 2026.', fonte: 'PBIA, versão final de 2025 (MCTI), ação 26', url: URL.pbiaDoc, situacao: 'conferida' }
          ]
        },
        {
          titulo: 'Soluções e repositórios reutilizáveis',
          itens: [
            { id: 'op-banco', titulo: 'Banco Brasileiro de Soluções de IA para a Gestão Pública (BBSIA)', comoApoia: 'Procurar soluções já mapeadas antes de desenvolver.', texto: '1.127 itens mapeados em 03/12/2026: 815 disponíveis e 312 em curadoria. Mantido pelo LIIA/Enap.', fonte: 'Página do BBSIA, consultada em 03/12/2026', url: URL.bancoSolucoes, situacao: 'conferida' },
            { id: 'op-sitrico', titulo: 'Trilhas de auditoria do SITRICO (CGU)', comoApoia: 'Trilhas reaproveitáveis com dados sintéticos; as de conflito de interesse ficam só em desenho.', texto: 'Catálogo em config/parametros.yaml, a validar.', fonte: 'Relatório de Consultoria CGU/SFC nº 1568529 (05/03/2026): documento interno lido pela equipe (Guia Metodológico, E12), sem link público', situacao: 'conferida' }
          ]
        },
        {
          titulo: 'Avaliação de risco e ética',
          itens: [
            { id: 'op-subcomite', titulo: 'Parecer do Subcomitê de IA do MGI', comoApoia: 'Rito de governança para projetos de risco alto ou excessivo, com inventário público.', texto: 'Obrigatório para a POC.', fonte: 'Resolução CGDSI/MGI nº 14/2025', url: URL.res14, situacao: 'conferida' },
            { id: 'op-impacto', titulo: 'Avaliação de impacto ético em IA', comoApoia: 'Identifica riscos para direitos e mitigação antes de qualquer código.', texto: 'Pendência do projeto antes do desenvolvimento.', fonte: 'Plano da POC, seção 9', situacao: 'proposta' }
          ]
        },
        {
          titulo: 'Bases de dados e APIs públicas do TRANSFEREGOV.BR',
          itens: [
            { id: 'op-api', titulo: 'API de dados abertos das transferências especiais', comoApoia: 'Lista de relatórios de gestão (tipo, situação, valores) para montar lotes de teste com dados abertos reais (D-018).', texto: 'Dados abertos, por transparência: consulta sem login, aberta a qualquer cidadão. A consulta relatorio_gestao_novo_especial tinha 25.957 relatórios em 02/12/2026. Os anexos dos relatórios não estão na API.', fonte: 'API pública em api.transferegov.gestao.gov.br/transferenciasespeciais, testada em 02/12/2026 (endereço técnico, citado só como informação)', situacao: 'conferida' },
            { id: 'op-area', titulo: 'Área pública do módulo Transferências Especiais', comoApoia: 'Telas, abas e seções do relatório de gestão já mapeadas em 15 planos; anexos baixáveis sem login.', texto: 'Dados abertos, por transparência: consulta sem login, aberta a qualquer cidadão. Sem login, as abas Análises e Devoluções não carregaram. Os anexos (notas, contratos, fotos) podem trazer dado pessoal: anonimizar antes de qualquer modelo e não versionar no Git (LGPD).', fonte: 'Consulta pública do TRANSFEREGOV.BR, navegada em 02/12/2026; nomes de telas e campos validados na base do sistema (F-012 e F-013)', url: URL.areaPublica, situacao: 'conferida' }
          ]
        }
      ]
    },
    {
      id: 'regramento',
      rotuloCurto: 'Regramento',
      numero: 4,
      titulo: 'Regramento das transferências especiais e dos relatórios de gestão',
      resumo: 'O que o relatório de gestão precisa conter, quando é entregue, como aparece no TRANSFEREGOV.BR e onde estão os gargalos que a IA pode ajudar a reduzir.',
      grupos: [
        {
          titulo: 'Requisitos e prazos',
          itens: [
            { id: 'rg-prazo', titulo: 'Prazo do relatório', texto: 'Relatório de gestão até 30 de junho do ano seguinte ao recebimento, anualmente, e relatório final ao fim da execução.', fonte: 'IN-TCU nº 93/2024, art. 3º, §§ 1º e 2º', url: URL.in93, situacao: 'conferida' },
            { id: 'rg-execucao', titulo: 'Prazo de execução', texto: 'A execução deve terminar em até 36 meses (transferências até R$ 2,5 milhões), 48 meses (acima de R$ 2,5 milhões até R$ 5 milhões) ou 60 meses (acima de R$ 5 milhões), contados de 1º de janeiro do ano seguinte ao recebimento; o art. 5º admite prorrogação excepcional. Planos com 12, 24 e 31 meses ficam dentro desses prazos. O sistema informa que, para planos até 2024, a contagem começa em 01/01/2025.', fonte: 'IN-TCU nº 93/2024, arts. 4º e 5º; aviso exibido no TRANSFEREGOV.BR', url: URL.in93, situacao: 'conferida' },
            { id: 'rg-capital', titulo: 'Despesas de capital', texto: 'Pelo menos 70% das transferências especiais devem ser aplicadas em despesas de capital. Os planos observados indicam que a regra vale para o conjunto, e não para cada plano; a forma de aferição ainda deve ser confirmada com a área responsável.', fonte: 'Constituição, art. 166-A, § 5º (incluído pela EC nº 105/2019)', url: URL.cf, situacao: 'conferida' },
            { id: 'rg-nota', titulo: 'Modelo de análise de 2020 a 2024', texto: 'Priorização da análise por risco, relevância, materialidade e oportunidade, com papéis e cronograma definidos.', fonte: 'Nota Conjunta TCU/AGU/CGU/MGI nº 1/2025 (08/10/2025)', url: URL.notaConjunta, situacao: 'conferida' },
            { id: 'rg-adpf', titulo: 'Obrigação de analisar os relatórios', texto: 'O STF dispensou a análise dos planos de trabalho de 2020 a 2024, mas manteve a obrigação de analisar os relatórios de gestão.', fonte: 'Nota Conjunta TCU/AGU/CGU/MGI nº 1/2025, item III (decisão de 24/08/2025 na ADPF 854/DF)', url: URL.notaConjunta, situacao: 'conferida' },
            { id: 'rg-metodologia-stf', titulo: 'Metodologia de priorização entregue ao STF', texto: 'Documento necessário para que a POC não divirja do que já foi pactuado.', fonte: 'Marco de 31/01/2026 da Nota Conjunta; documento não obtido', situacao: 'pendente', responsavel: 'Representantes do MGI: obter a metodologia e a situação do marco de 10/07/2026' }
          ]
        },
        {
          titulo: 'Vedações e regras de despesa',
          itens: [
            { id: 'rg-pc15', titulo: 'Relatório de gestão, guarda de documentos e devolução', texto: 'O ente inclui o relatório de gestão no TRANSFEREGOV.BR até 30 de junho do ano seguinte ao recebimento e o atualiza todo ano até o fim da execução (art. 23); guarda os documentos por cinco anos após o relatório final (art. 24); e devolve os recursos à União nos casos do art. 25.', fonte: 'Portaria Conjunta MF/MGI nº 15, de 28/07/2025, arts. 23 a 25', url: URL.pc15, situacao: 'conferida' },
            { id: 'rg-pc33', titulo: 'Regras de convênio não se aplicam', texto: 'As normas de convênios e contratos de repasse não se aplicam às transferências especiais; servem só como contraste.', fonte: 'Nota Conjunta nº 1/2025, item III', url: URL.notaConjunta, situacao: 'conferida' }
          ]
        },
        {
          titulo: 'Como o relatório aparece no TRANSFEREGOV.BR',
          fluxo: ['Plano de Ação › Detalhe', 'Aba Relatório Gestão', 'Lista de Relatórios de Gestão', 'Detalhar', 'Subabas Relatório e Análises'],
          itens: [
            { id: 'rg-secoes', titulo: 'Estrutura igual em todos os relatórios', texto: 'Identificação; Desempenho de Metas; Processo de Execução - Liquidação; Contrato; Documento de Liquidação; Registros Fotográficos; Devoluções Concluídas; Informações Complementares (Processos Administrativos). As mesmas seções no Parcial e no Final, nos 14 relatórios abertos.', fonte: 'Estudo de navegação, 15 planos (02/12/2026); termos validados na base do sistema', situacao: 'conferida' },
            { id: 'rg-executor', titulo: 'Um relatório por executor', texto: 'Plano com vários executores tem uma linha por executor, com tipo, valores e situação próprios.', fonte: 'Estudo de navegação (02/12/2026)', situacao: 'conferida' }
          ]
        },
        {
          titulo: 'Gargalos operacionais em que a IA pode apoiar',
          itens: [
            { id: 'rg-volume', titulo: 'Volume sem capacidade de análise simultânea', texto: '35.032 relatórios de 2020 a 2024, sem capacidade técnica e operacional de análise simultânea.', fonte: 'Nota Conjunta nº 1/2025', url: URL.notaConjunta, situacao: 'conferida' },
            { id: 'rg-fisico', titulo: 'Execução física e financeira sem cruzamento', texto: 'A tela mostra a execução física de cada meta e o valor executado separadamente. Foram vistos casos de meta a 100% com R$ 0,00 executado.', fonte: 'Estudo de navegação, seção 9 (sinais observados, sem efeito de decisão)', situacao: 'conferida' },
            { id: 'rg-documental', titulo: 'Checagem de aderência documental', texto: 'Conferir se os anexos (empenho, liquidação, contrato, fotos) sustentam o que o relatório declara.', fonte: 'Plano da POC, objetivo 3', situacao: 'proposta' },
            { id: 'rg-linguagem', titulo: 'Padronização de linguagem e rascunho assistido', texto: 'Minuta de análise em formato padrão, com citação da evidência, para revisão do analista.', fonte: 'Guia Metodológico, prompt 8 (minuta de parecer)', situacao: 'proposta' }
          ]
        }
      ]
    },
    {
      /* Telas capturadas em 03/12/2026 na área pública, sem login (D-018, D-020). Nomes de tela como exibidos,
       * todos validados na base do sistema (fonte F-014; os quatro novos validados pelo usuário em 03/12/2026).
       * Nomes de parlamentares ocultados nas imagens (minimização, LGPD). */
      id: 'acesso',
      rotuloCurto: 'Consultas públicas',
      numero: 5,
      titulo: 'Como acessar as consultas públicas',
      resumo: 'Os dados das transferências especiais são abertos: qualquer pessoa consulta programas e planos de ação sem login. Este é o caminho até a tela de onde partem os relatórios de gestão.',
      telasNota: 'Capturas da área pública feitas em 03/12/2026. A tela pode mudar depois dessa data. Nomes de parlamentares foram ocultados nas imagens.',
      telas: [
        { id: 'tela-portal', nome: 'Bem-vindo ao Transferegov.br', texto: 'Página inicial do portal. No card Transferências Especiais, o botão Acessar abre o módulo.', endereco: 'portal.transferegov.sistema.gov.br/portal/home', url: URL.portal, imagem: 'img/telas/01-portal-inicio.png', largura: 800, altura: 500, alt: 'Página inicial do portal Transferegov.br, com o título Bem-vindo ao Transferegov.br e os cards Cadastros, Gestão de Parcerias e Transferências Especiais, cada um com o botão Acessar.' },
        { id: 'tela-modulo', nome: 'Transferências Especiais: menu e Consulta de Programa', texto: 'O módulo abre na lista de programas. O menu de três linhas, ao lado do nome do módulo, leva a Programa, Plano de Ação, Empenho, Documento Hábil e Ordem de Pagamento.', endereco: 'especiais.transferegov.sistema.gov.br/transferencia-especial/programa/consulta', url: URL.areaPublica, imagem: 'img/telas/02-modulo-menu.png', largura: 800, altura: 500, alt: 'Módulo Transferências Especiais com o menu lateral aberto (Programa, Plano de Ação, Empenho, Documento Hábil, Ordem de Pagamento) e, ao lado, a tela Programa com a Lista de Programas por órgão, código e ano.' },
        { id: 'tela-planos', nome: 'Plano de Ação: Consulta', texto: 'Lista de Planos de Ação com emenda parlamentar, UF, beneficiário, valor e as situações do plano de ação e do plano de trabalho. O botão Detalhar abre o plano.', endereco: 'especiais.transferegov.sistema.gov.br/transferencia-especial/plano-acao/consulta', url: URL.planosConsulta, imagem: 'img/telas/03-plano-acao-consulta.png', largura: 800, altura: 500, alt: 'Tela Plano de Ação, Lista de Planos de Ação, com as colunas Plano de Ação, Emenda Parlamentar, UF, Beneficiário, Valor, Situação do Plano de Ação, Situação do Plano de Trabalho e Ações. Os nomes de parlamentares estão cobertos por faixas cinza.' },
        { id: 'tela-plano', nome: 'Dados do Plano de Ação', texto: 'Detalhe do plano, com cabeçalho e abas. A aba Relatório Gestão reúne os relatórios de gestão que a POC vai analisar.', endereco: 'especiais.transferegov.sistema.gov.br/transferencia-especial/plano-acao/detalhe/(número do plano)', imagem: 'img/telas/04-plano-acao-detalhe.png', largura: 800, altura: 359, alt: 'Tela Dados do Plano de Ação, com o cabeçalho do plano (plano de ação, programa, situação, beneficiário e emenda parlamentar, com o nome do parlamentar coberto) e as abas Dados Básicos, Dados Orçamentários, Plano de Trabalho, Análises, Relatório Gestão e Devoluções.' }
      ]
    },
    {
      id: 'planejamento',
      rotuloCurto: 'Planejamento da POC',
      numero: 6,
      titulo: 'Planejamento da POC',
      resumo: 'Recorte, etapas e critérios de sucesso. As metas numéricas e a duração ainda dependem de decisão.',
      grupos: [
        {
          titulo: 'Escopo e delimitação',
          itens: [
            { id: 'pl-dados', titulo: 'Amostra', texto: 'Dados sintéticos ou anonimizados até haver autorização formal; lote sintético com casos plantados.', fonte: 'Plano da POC, seção 4', situacao: 'proposta' },
            { id: 'pl-exclusao', titulo: 'Fora da POC', texto: 'Trilhas de conflito de interesse com bases restritas (CPF, RAIS/eSocial, SIAPE): só desenho e dados sintéticos. Produção depende de acordos de cooperação, da LGPD e da regra de soberania.', fonte: 'Plano da POC, seção 3.1', situacao: 'proposta' },
            /* somenteTexto: a pedido do usuário (03/12/2026), o card mostra só o texto, sem as linhas Fonte e Quem alimenta;
             * fonte e responsável continuam aqui para rastrear a pendência. */
            { id: 'pl-duracao', titulo: 'Duração e entrega final', texto: 'Duração da POC e o que deve estar demonstrável ao final. A definir com a equipe responsável pela POC.', fonte: 'Decisão pendente da equipe responsável pela POC', situacao: 'pendente', responsavel: 'Equipe responsável pela POC', somenteTexto: true }
          ]
        }
      ],
      etapas: [
        { titulo: 'Consolidação normativa e curadoria de fontes', texto: 'Fechar as fontes marcadas como pendentes neste painel.' },
        { titulo: 'Definição de cenários e engenharia de prompts', texto: 'Escolher os cenários de teste e ajustar os prompts de teste.' },
        { titulo: 'Testes controlados em ambiente seguro', texto: 'Rodar só com dados sintéticos ou anonimizados, em ambiente de governo.' },
        { titulo: 'Validação humana por especialistas e gestores', texto: 'Comparar as saídas com a análise manual de uma amostra.' },
        { titulo: 'Avaliação de resultados e decisão', texto: 'Decidir sobre continuidade, ajustes ou ampliação.' }
      ],
      indicadores: [
        { titulo: 'Tempo de consolidação e triagem', texto: 'Tempo médio por relatório contra a análise manual.', meta: 'Definir com a equipe responsável por acompanhar a POC' },
        { titulo: 'Aderência normativa e precisão', texto: 'Concordância com os casos plantados e taxa de falsos alertas.', meta: 'Definir com a equipe responsável por acompanhar a POC' },
        { titulo: 'Rastreabilidade das fontes', texto: 'Percentual de análises com rastreabilidade completa.', meta: 'Definir com a equipe responsável por acompanhar a POC' },
        { titulo: 'Conformidade de privacidade (LGPD)', texto: 'Nenhum dado pessoal em logs, prompts ou saídas.', meta: 'Definir com a equipe responsável por acompanhar a POC' }
      ],
      indicadoresFonte: 'Plano da POC, seção 8 (métricas propostas, a validar com o Gabinete)',
      riscos: [
        { risco: 'Alucinação ou imprecisão do modelo', mitigacao: 'Validação da saída por esquema, citação obrigatória da fonte e revisão humana.', fonte: 'Guia Metodológico, seção 7', situacao: 'conferida' },
        { risco: 'Desatualização normativa', mitigacao: 'Monitorar a ADPF 854 e as normas, registrando a data de cada conferência.', fonte: 'Guia Metodológico, seção 7', situacao: 'conferida' },
        { risco: 'Exposição indevida de dados', mitigacao: 'Anonimização em código, minimização e avaliação de impacto.', fonte: 'Guia Metodológico, seção 7', situacao: 'conferida' },
        { risco: 'Viés ou ambiguidade nas respostas', mitigacao: 'Prompts com critério de conferência explícito, resposta "não localizado" em vez de suposição e comparação com análise manual.', fonte: 'Proposta da equipe, a validar', situacao: 'proposta' }
      ]
    }
  ];

  /* Biblioteca de prompts. Os 4 primeiros são do Guia Metodológico (seção 5); os demais são propostas para os
     cenários da POC. Variáveis entre colchetes são substituídas pela equipe antes do uso. */
  var REGRAS_PROMPT = 'Não inclua dado pessoal; anonimize antes. Use só modelo em ambiente de governo para dado não público. Cite norma com número, data e dispositivo. Responda "não localizado" em vez de supor. A saída é insumo e depende de revisão humana.';

  var PROMPTS = [
    { id: 'pr-norma', titulo: 'Pesquisa normativa', cenario: 'Consolidação normativa', origem: 'Guia Metodológico, prompt 1',
      texto: 'Atue como especialista em direito administrativo e transferências da União. Tema: [TEMA]. Liste as normas aplicáveis em ordem hierárquica. Para cada uma informe nome, número, ano, emissor, objetivo, dispositivo pertinente, vigência (com a data e a fonte da conferência) e link oficial. Indique alterações e revogações. Não invente número nem link; se não localizar, escreva "não localizado".' },
    { id: 'pr-documental', titulo: 'Análise documental', cenario: 'Checagem de aderência documental', origem: 'Guia Metodológico, prompt 3',
      texto: 'Atue como analista de prestação de contas. Documento: [IDENTIFICADOR_ANONIMIZADO]. Extraia objetivo, objeto, valores, prazos, partes (sem dados pessoais), anexos e inconsistências. Compare com os requisitos [TRECHO_NORMATIVO]. Para cada achado, cite a página ou o campo de origem.' },
    { id: 'pr-riscos', titulo: 'Identificação de riscos', cenario: 'Matriz de riscos', origem: 'Guia Metodológico, prompt 4',
      texto: 'Atue como especialista em governança e riscos. Para [PROCESSO_OU_LOTE], identifique riscos regulatórios, operacionais e tecnológicos. Para cada risco: causa, evento, consequência, probabilidade, impacto, controle existente, mitigação proposta e evidência que o sustenta.' },
    { id: 'pr-parecer', titulo: 'Minuta de análise do relatório', cenario: 'Rascunho assistido', origem: 'Guia Metodológico, prompt 8',
      texto: 'Atue como analista do órgão setorial. Elabore minuta de parecer técnico sobre o relatório [IDENTIFICADOR_ANONIMIZADO], com relatório, fundamentação (normas com dispositivo), análise dos requisitos (objeto, metas, execução física, execução financeira), conclusão e encaminhamento proposto. A minuta é insumo; a conclusão depende de assinatura do servidor responsável.' },
    { id: 'pr-conferencia', titulo: 'Conferência de requisito', cenario: 'Aderência normativa', origem: 'Proposta para a POC, a validar',
      texto: 'Atue como analista de relatórios de gestão de transferências especiais. Requisito: [TRECHO_NORMATIVO]. Dados do relatório: [DADOS_RELATORIO_ANONIMIZADOS]. Critério de conferência: [CRITERIO_CONFERENCIA]. Responda para o requisito: atende, não atende ou não é possível concluir. Justifique citando o campo do relatório e o dispositivo. Não use informação que não esteja nos dados fornecidos.' },
    { id: 'pr-fisico', titulo: 'Execução física × financeira', cenario: 'Consistência do relatório', origem: 'Proposta para a POC, a validar',
      texto: 'Atue como analista de relatórios de gestão. Dados do relatório: [DADOS_RELATORIO_ANONIMIZADOS]. Para cada meta, compare a Execução Física informada com o Valor Executado (somatório dos documentos de liquidação) e com os documentos anexados. Aponte só divergências que os dados mostrem, como meta a 100% sem liquidação. Classifique cada divergência como sinal a verificar, nunca como irregularidade.' },
    { id: 'pr-linguagem', titulo: 'Padronização de linguagem', cenario: 'Padronização', origem: 'Proposta para a POC, a validar',
      texto: 'Reescreva o texto de análise abaixo em linguagem institucional, clara e direta, sem alterar fatos, números, datas nem citações de norma. Mantenha cada achado ligado à sua evidência. Marque o resultado como "elaborado com apoio de IA". Texto: [TEXTO_DA_ANALISE].' }
  ];

  /* Lista de prontidão: pendências registradas no cofre do projeto e no plano da POC. */
  var PRONTIDAO = [
    { id: 'pt-dados', texto: 'Dados confirmados como sintéticos ou anonimizados', grupo: 'Antes da POC' },
    { id: 'pt-ambiente', texto: 'Ambiente em Nuvem de Governo definido', grupo: 'Antes da POC' },
    { id: 'pt-stack', texto: 'Linguagem, framework e banco definidos', grupo: 'Antes da POC' },
    { id: 'pt-duracao', texto: 'Duração e entrega final da POC definidas', grupo: 'Antes da POC' },
    { id: 'pt-medicao', texto: 'Método de medição do tempo e responsável pela amostra manual definidos', grupo: 'Antes da POC' },
    { id: 'pt-metas', texto: 'Metas numéricas dos indicadores aprovadas pelo Gabinete', grupo: 'Antes da POC' },
    { id: 'pt-stf', texto: 'Metodologia de priorização entregue ao STF obtida', grupo: 'Antes da POC' },
    { id: 'pt-pesos', texto: 'Pesos e faixas do motor de risco validados com a equipe técnica', grupo: 'Validar com a equipe técnica' },
    { id: 'pt-sitrico', texto: 'Dados das trilhas do SITRICO confirmados com a CGU', grupo: 'Validar com a equipe técnica' },
    { id: 'pt-etica', texto: 'Avaliação de impacto ético em IA feita', grupo: 'Antes de qualquer código' },
    { id: 'pt-subcomite', texto: 'Rito do Subcomitê de IA iniciado (Resolução CGDSI/MGI nº 14/2025)', grupo: 'Antes de qualquer código' },
    { id: 'pt-proxy', texto: 'Proxy para credenciais de IA e política de anonimização definidos', grupo: 'Antes de qualquer código' },
    { id: 'pt-fontes', texto: 'Fontes pendentes deste painel conferidas', grupo: 'Curadoria' }
  ];

  var CADERNO = 'POC IA - Transferências Especiais, PBIA e APF';

  /* Blocos ocultos temporariamente a pedido do usuário (03/12/2026): biblioteca de prompts e lista de prontidão
   * (com exportar, importar, limpar e desfazer). O conteúdo continua aqui; para voltar a exibir, mude para true.
   * itensOcultos: cards ocultos temporariamente, pelo id; para voltar a exibir, tire o id da lista.
   *   rg-metodologia-stf: oculto a pedido do usuário em 03/12/2026.
   * riscos: matriz de riscos e mitigação da camada 6, oculta a pedido do usuário em 03/12/2026. Ao voltar a exibir,
   *   devolva "e riscos" ao resumo da seção planejamento. */
  var EXIBIR = { prompts: false, prontidao: false, riscos: false, itensOcultos: ['rg-metodologia-stf'] };

  var CONTEUDO = { VERSAO: VERSAO, URL: URL, NUMEROS: NUMEROS, SECOES: SECOES, PROMPTS: PROMPTS, REGRAS_PROMPT: REGRAS_PROMPT, PRONTIDAO: PRONTIDAO, CADERNO: CADERNO, EXIBIR: EXIBIR };

  if (typeof module !== 'undefined' && module.exports) { module.exports = CONTEUDO; }
  else { raiz.PainelConteudo = CONTEUDO; }
}(typeof globalThis !== 'undefined' ? globalThis : this));
