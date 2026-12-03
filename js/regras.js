/* regras.js — funções puras do painel (sem DOM, sem armazenamento). Testadas em tests/painel/regras.test.mjs. */
(function (raiz) {
  'use strict';

  /* Situações aceitas e o texto exibido no selo. A cor nunca é o único indicador: o selo sempre tem texto. */
  var SITUACOES = {
    conferida: { rotulo: 'Fonte oficial conferida', validada: true },
    parcial: { rotulo: 'Conferida em parte', validada: false },
    pendente: { rotulo: 'PENDENTE DE FONTE OFICIAL', validada: false },
    proposta: { rotulo: 'Proposta da equipe, a validar', validada: false }
  };

  function situacaoValida(situacao) {
    return Object.prototype.hasOwnProperty.call(SITUACOES, situacao);
  }

  /* Junta todos os itens de uma seção (grupos e riscos). Seção sem itens devolve lista vazia. */
  function itensDaSecao(secao) {
    if (!secao || typeof secao !== 'object') { return []; }
    var itens = [];
    (secao.grupos || []).forEach(function (g) { (g.itens || []).forEach(function (i) { itens.push(i); }); });
    (secao.riscos || []).forEach(function (r) { itens.push(r); });
    return itens;
  }

  /* Progresso de validação: itens com fonte oficial conferida sobre o total. Situação desconhecida conta como
     não validada e é listada em "invalidos" para a equipe corrigir o conteúdo. */
  function progressoSecao(secao) {
    var itens = itensDaSecao(secao);
    var r = { total: itens.length, conferidos: 0, pendentes: 0, percentual: 0, invalidos: [] };
    itens.forEach(function (i) {
      if (!situacaoValida(i.situacao)) { r.invalidos.push(i.id || i.titulo || i.risco || '(sem id)'); return; }
      if (SITUACOES[i.situacao].validada) { r.conferidos += 1; }
      if (i.situacao === 'pendente') { r.pendentes += 1; }
    });
    r.percentual = r.total === 0 ? 0 : Math.round((r.conferidos / r.total) * 100);
    return r;
  }

  /* Filtro: com somentePendentes, mantém só os itens pendentes de fonte oficial. */
  function filtrarItens(itens, somentePendentes) {
    if (!Array.isArray(itens)) { return []; }
    if (!somentePendentes) { return itens.slice(); }
    return itens.filter(function (i) { return i && i.situacao === 'pendente'; });
  }

  /* Variáveis entre colchetes em caixa alta, como [TRECHO_NORMATIVO]. */
  function variaveisDoPrompt(texto) {
    if (typeof texto !== 'string') { return []; }
    var achadas = texto.match(/\[[A-Z0-9_]+\]/g) || [];
    return achadas.filter(function (v, i) { return achadas.indexOf(v) === i; });
  }

  /* Substitui as variáveis informadas; as não informadas (ou vazias) permanecem entre colchetes. */
  function preencherPrompt(texto, valores) {
    if (typeof texto !== 'string') { throw new TypeError('O prompt precisa ser um texto.'); }
    var v = valores || {};
    return texto.replace(/\[([A-Z0-9_]+)\]/g, function (marca, nome) {
      var valor = v[nome];
      return (typeof valor === 'string' && valor.trim() !== '') ? valor.trim() : marca;
    });
  }

  /* Progresso da lista de prontidão. Ids marcados que não existem na lista são ignorados. */
  function progressoProntidao(lista, marcados) {
    var total = Array.isArray(lista) ? lista.length : 0;
    var conjunto = marcados || {};
    var feitos = total === 0 ? 0 : lista.filter(function (i) { return conjunto[i.id] === true; }).length;
    return { total: total, feitos: feitos, percentual: total === 0 ? 0 : Math.round((feitos / total) * 100) };
  }

  /* Lê um estado de prontidão importado (texto JSON). Devolve só ids conhecidos com valor booleano.
     Lança erro com mensagem para o usuário se o arquivo não for válido. */
  function lerEstadoImportado(texto, lista) {
    var dados;
    try { dados = JSON.parse(texto); }
    catch (e) { throw new Error('O arquivo não é um JSON válido. Exporte de novo a lista e tente outra vez.'); }
    if (!dados || typeof dados !== 'object' || typeof dados.marcados !== 'object' || dados.marcados === null) {
      throw new Error('O arquivo não tem a lista de itens marcados. Use um arquivo exportado por este painel.');
    }
    var ids = (lista || []).map(function (i) { return i.id; });
    var limpo = {};
    Object.keys(dados.marcados).forEach(function (id) {
      if (ids.indexOf(id) !== -1 && typeof dados.marcados[id] === 'boolean') { limpo[id] = dados.marcados[id]; }
    });
    return limpo;
  }

  var REGRAS = {
    SITUACOES: SITUACOES, situacaoValida: situacaoValida, itensDaSecao: itensDaSecao, progressoSecao: progressoSecao,
    filtrarItens: filtrarItens, variaveisDoPrompt: variaveisDoPrompt, preencherPrompt: preencherPrompt,
    progressoProntidao: progressoProntidao, lerEstadoImportado: lerEstadoImportado
  };

  if (typeof module !== 'undefined' && module.exports) { module.exports = REGRAS; }
  else { raiz.PainelRegras = REGRAS; }
}(typeof globalThis !== 'undefined' ? globalThis : this));
