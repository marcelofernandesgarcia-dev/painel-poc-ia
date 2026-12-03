/* app.js — monta a página a partir de PainelConteudo e trata os controles.
 * Não guarda dado próprio: o conteúdo vem de conteudo.js e os cálculos de regras.js.
 * Texto sempre por textContent (nunca innerHTML com dado).
 * Armazenamento local: só a preferência de contraste e as marcações da lista de prontidão (nenhum dado pessoal).
 */
(function () {
  'use strict';

  var C = window.PainelConteudo;
  var R = window.PainelRegras;
  var CHAVE_PRONTIDAO = 'painel-poc-prontidao-v1';
  var CHAVE_CONTRASTE = 'painel-poc-contraste';
  var anuncio = document.getElementById('anuncio');

  function avisar(texto) {
    anuncio.textContent = '';
    window.setTimeout(function () { anuncio.textContent = texto; }, 50);
  }

  /* Falha de carregamento: mensagem útil em vez de página vazia. */
  if (!C || !R) {
    var falha = document.getElementById('secoes');
    var p = document.createElement('p');
    p.className = 'largura aviso-sem-script';
    p.textContent = 'Não foi possível carregar o conteúdo do painel. Confira se as pastas js/ e css/ estão ao lado do index.html e abra a página de novo.';
    falha.appendChild(p);
    return;
  }

  /* ---------- armazenamento local, sempre protegido ---------- */
  var armazenamentoOk = true;
  function ler(chave) {
    try { return window.localStorage.getItem(chave); } catch (e) { armazenamentoOk = false; return null; }
  }
  function gravar(chave, valor) {
    try { window.localStorage.setItem(chave, valor); return true; } catch (e) { armazenamentoOk = false; return false; }
  }

  /* ---------- auxiliares de DOM ---------- */
  function el(tag, classe, texto) {
    var e = document.createElement(tag);
    if (classe) { e.className = classe; }
    if (texto !== undefined && texto !== null) { e.textContent = texto; }
    return e;
  }
  function icone(id) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'icone');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    var use = document.createElementNS(ns, 'use');
    use.setAttribute('href', '#' + id);
    svg.appendChild(use);
    return svg;
  }
  function linkExterno(texto, url) {
    var a = el('a', 'link-externo');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.appendChild(document.createTextNode(texto));
    a.appendChild(el('span', 'sr-only', ' (abre em nova aba)'));
    a.appendChild(icone('i-externo'));
    return a;
  }

  function linhaFonte(item) {
    var p = el('p', 'fonte');
    p.appendChild(el('span', 'rotulo-fonte', 'Fonte: '));
    if (item.url) { p.appendChild(linkExterno(item.fonte, item.url)); }
    else { p.appendChild(document.createTextNode(item.fonte)); }
    return p;
  }

  function cartaoItem(item) {
    var li = el('li', 'item');
    var topo = el('div', 'item-topo');
    topo.appendChild(el('h4', 'item-titulo', item.titulo));
    li.appendChild(topo);
    if (item.comoApoia) {
      var ap = el('p', 'item-apoio');
      ap.appendChild(el('strong', null, 'Como apoia a POC: '));
      ap.appendChild(document.createTextNode(item.comoApoia));
      li.appendChild(ap);
    }
    li.appendChild(el('p', 'item-texto', item.texto));
    if (item.somenteTexto) { return li; }
    li.appendChild(linhaFonte(item));
    if (item.responsavel) {
      var r = el('p', 'responsavel');
      r.appendChild(el('strong', null, 'Quem alimenta: '));
      r.appendChild(document.createTextNode(item.responsavel));
      li.appendChild(r);
    }
    return li;
  }

  function tituloSecao(secao) {
    var h2 = el('h2', 'titulo-secao');
    h2.id = 'titulo-' + secao.id;
    h2.appendChild(el('span', 'numero-camada', 'Camada ' + secao.numero));
    h2.appendChild(document.createTextNode(secao.titulo));
    return h2;
  }

  function grupoLista(grupo) {
    var g = el('div', 'grupo');
    g.appendChild(el('h3', 'titulo-grupo', grupo.titulo));
    if (grupo.fluxo) {
      var fl = el('ol', 'fluxo');
      fl.setAttribute('aria-label', 'Caminho no TRANSFEREGOV.BR');
      grupo.fluxo.forEach(function (passo) { fl.appendChild(el('li', null, passo)); });
      g.appendChild(fl);
    }
    var ul = el('ul', 'lista-itens');
    grupo.itens.forEach(function (i) {
      if ((C.EXIBIR.itensOcultos || []).indexOf(i.id) === -1) { ul.appendChild(cartaoItem(i)); }
    });
    g.appendChild(ul);
    return g;
  }

  /* Matriz da camada 3: tabela com cabeçalhos de linha por categoria. */
  function matrizOportunidades(secao) {
    var envoltorio = el('div', 'tabela-rolagem');
    envoltorio.setAttribute('role', 'region');
    envoltorio.setAttribute('aria-labelledby', 'legenda-matriz');
    envoltorio.tabIndex = 0;
    var t = el('table', 'tabela');
    var cap = el('caption', null, 'Matriz de oportunidades por categoria');
    cap.id = 'legenda-matriz';
    t.appendChild(cap);
    var thead = el('thead');
    var tr = el('tr');
    ['Oportunidade', 'Como apoia a POC', 'Fonte'].forEach(function (c) {
      var th = el('th', null, c); th.scope = 'col'; tr.appendChild(th);
    });
    thead.appendChild(tr);
    t.appendChild(thead);
    secao.grupos.forEach(function (grupo) {
      var tb = el('tbody', 'grupo-tabela');
      var trg = el('tr', 'linha-categoria');
      var thg = el('th', null, grupo.titulo); thg.scope = 'rowgroup'; thg.colSpan = 3;
      trg.appendChild(thg); tb.appendChild(trg);
      grupo.itens.forEach(function (item) {
        var l = el('tr', 'item-linha');
        var th = el('th', null, item.titulo); th.scope = 'row';
        l.appendChild(th);
        var tdA = el('td'); tdA.appendChild(el('p', null, item.comoApoia)); tdA.appendChild(el('p', 'texto-suave', item.texto));
        l.appendChild(tdA);
        var tdF = el('td'); tdF.appendChild(linhaFonte(item));
        if (item.responsavel) { var rr = el('p', 'responsavel'); rr.appendChild(el('strong', null, 'Quem alimenta: ')); rr.appendChild(document.createTextNode(item.responsavel)); tdF.appendChild(rr); }
        l.appendChild(tdF);
        tb.appendChild(l);
      });
      t.appendChild(tb);
    });
    envoltorio.appendChild(t);
    return envoltorio;
  }

  function cadeiaPbia(secao) {
    var caixa = el('figure', 'cadeia');
    var ol = el('ol', 'cadeia-lista');
    secao.cadeia.forEach(function (c) {
      var li = el('li', 'cadeia-elo');
      li.appendChild(el('strong', 'cadeia-rotulo', c.rotulo));
      li.appendChild(el('span', 'cadeia-texto', c.texto));
      ol.appendChild(li);
    });
    caixa.appendChild(ol);
    caixa.appendChild(el('figcaption', 'fonte', 'Do plano nacional ao caso de uso. Fonte: ' + secao.cadeiaFonte + '.'));
    return caixa;
  }

  /* Camada 5: telas das consultas públicas, na ordem de navegação. A miniatura abre a imagem inteira. */
  function blocoTelas(secao) {
    var caixa = el('div', 'grupo');
    var ol = el('ol', 'telas');
    ol.setAttribute('aria-label', 'Telas na ordem de navegação');
    secao.telas.forEach(function (t, i) {
      var li = el('li', 'tela');
      var a = el('a', 'tela-miniatura');
      a.href = t.imagem;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      var img = el('img');
      img.src = t.imagem;
      img.alt = t.alt;
      img.width = t.largura;
      img.height = t.altura;
      img.loading = 'lazy';
      img.decoding = 'async';
      a.appendChild(img);
      a.appendChild(el('span', 'sr-only', ' Ampliar a tela ' + (i + 1) + ' (abre em nova aba)'));
      li.appendChild(a);
      var corpoTela = el('div', 'tela-corpo');
      corpoTela.appendChild(el('span', 'tela-passo', 'Tela ' + (i + 1)));
      corpoTela.appendChild(el('h3', 'tela-nome', t.nome));
      corpoTela.appendChild(el('p', 'tela-texto', t.texto));
      var end = el('p', 'fonte');
      end.appendChild(el('span', 'rotulo-fonte', 'Endereço: '));
      if (t.url) { end.appendChild(linkExterno(t.endereco, t.url)); }
      else { end.appendChild(document.createTextNode(t.endereco)); }
      corpoTela.appendChild(end);
      li.appendChild(corpoTela);
      ol.appendChild(li);
    });
    caixa.appendChild(ol);
    caixa.appendChild(el('p', 'fonte', secao.telasNota));
    return caixa;
  }

  /* Matriz de riscos e mitigação da camada 6 (exibida conforme EXIBIR.riscos). */
  function blocoRiscos(secao) {
    var gr = el('div', 'grupo');
    gr.appendChild(el('h3', 'titulo-grupo', 'Matriz de riscos e mitigação'));
    var env = el('div', 'tabela-rolagem');
    env.setAttribute('role', 'region'); env.setAttribute('aria-labelledby', 'legenda-riscos'); env.tabIndex = 0;
    var t = el('table', 'tabela');
    var cap = el('caption', null, 'Riscos da POC e mitigação'); cap.id = 'legenda-riscos'; t.appendChild(cap);
    var th = el('thead'); var tr = el('tr');
    ['Risco', 'Mitigação', 'Fonte'].forEach(function (c) { var h = el('th', null, c); h.scope = 'col'; tr.appendChild(h); });
    th.appendChild(tr); t.appendChild(th);
    var tb = el('tbody');
    secao.riscos.forEach(function (r) {
      var l = el('tr', 'item-linha');
      var h = el('th', null, r.risco); h.scope = 'row'; l.appendChild(h);
      l.appendChild(el('td', null, r.mitigacao));
      l.appendChild(el('td', null, r.fonte));
      tb.appendChild(l);
    });
    t.appendChild(tb); env.appendChild(t); gr.appendChild(env);
    return gr;
  }

  function blocoPlanejamento(secao, corpo) {
    /* Etapas */
    var ge = el('div', 'grupo');
    ge.appendChild(el('h3', 'titulo-grupo', 'Etapas de execução'));
    var ol = el('ol', 'etapas');
    secao.etapas.forEach(function (e) {
      var li = el('li');
      li.appendChild(el('strong', null, e.titulo));
      li.appendChild(el('span', null, e.texto));
      ol.appendChild(li);
    });
    ge.appendChild(ol);
    corpo.appendChild(ge);

    /* Indicadores */
    var gi = el('div', 'grupo');
    gi.appendChild(el('h3', 'titulo-grupo', 'Indicadores e critérios de sucesso'));
    var ul = el('ul', 'lista-itens indicadores');
    secao.indicadores.forEach(function (k) {
      var li = el('li', 'item');
      var topo = el('div', 'item-topo');
      topo.appendChild(el('h4', 'item-titulo', k.titulo));
      li.appendChild(topo);
      li.appendChild(el('p', 'item-texto', k.texto));
      li.appendChild(el('p', 'responsavel', k.meta + '.'));
      ul.appendChild(li);
    });
    gi.appendChild(ul);
    gi.appendChild(el('p', 'fonte', 'Fonte: ' + secao.indicadoresFonte + '.'));
    corpo.appendChild(gi);

    if (C.EXIBIR.riscos) { corpo.appendChild(blocoRiscos(secao)); }

    if (C.EXIBIR.prompts) { corpo.appendChild(blocoPrompts()); }
    if (C.EXIBIR.prontidao) { corpo.appendChild(blocoProntidao()); }
  }

  /* ---------- copiar texto ---------- */
  function copiar(texto, sucesso) {
    function alternativa() {
      var area = el('textarea', 'sr-only');
      area.value = texto;
      area.setAttribute('aria-hidden', 'true');
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(area);
      avisar(ok ? sucesso : 'Não foi possível copiar automaticamente. Selecione o texto do prompt e use Ctrl+C.');
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(texto).then(function () { avisar(sucesso); }, alternativa);
    } else { alternativa(); }
  }

  function blocoPrompts() {
    var g = el('div', 'grupo');
    g.id = 'prompts';
    g.appendChild(el('h3', 'titulo-grupo', 'Biblioteca de prompts de teste'));
    var regras = el('p', 'regras-prompt');
    regras.appendChild(el('strong', null, 'Regras para todos os prompts: '));
    regras.appendChild(document.createTextNode(C.REGRAS_PROMPT));
    g.appendChild(regras);
    var ul = el('ul', 'prompts');
    C.PROMPTS.forEach(function (pr) {
      var li = el('li', 'prompt');
      var cab = el('div', 'item-topo');
      cab.appendChild(el('h4', 'item-titulo', pr.titulo));
      cab.appendChild(el('span', 'cenario', pr.cenario));
      li.appendChild(cab);
      var texto = el('p', 'prompt-texto', pr.texto);
      texto.id = 'texto-' + pr.id;
      li.appendChild(texto);
      li.appendChild(el('p', 'fonte', 'Origem: ' + pr.origem + '.'));

      var botao = el('button', 'br-button secondary small');
      botao.type = 'button';
      botao.appendChild(icone('i-copiar'));
      botao.appendChild(document.createTextNode('Copiar prompt'));
      botao.appendChild(el('span', 'sr-only', ': ' + pr.titulo));
      botao.addEventListener('click', function () { copiar(pr.texto, 'Prompt "' + pr.titulo + '" copiado.'); });
      li.appendChild(botao);

      var vars = R.variaveisDoPrompt(pr.texto);
      if (vars.length) {
        var det = el('details', 'preencher');
        det.appendChild(el('summary', null, 'Preencher as variáveis e copiar'));
        var form = el('form', 'form-variaveis');
        form.setAttribute('novalidate', '');
        vars.forEach(function (v) {
          var nome = v.slice(1, -1);
          var campo = el('div', 'campo');
          var id = pr.id + '-' + nome;
          var lab = el('label', null, v); lab.htmlFor = id;
          var inp = el('textarea'); inp.id = id; inp.name = nome; inp.rows = 2;
          inp.setAttribute('aria-describedby', pr.id + '-aviso');
          campo.appendChild(lab); campo.appendChild(inp);
          form.appendChild(campo);
        });
        form.appendChild(el('p', 'texto-suave', 'Use só dados anonimizados. Variável vazia continua entre colchetes.')).id = pr.id + '-aviso';
        var b2 = el('button', 'br-button primary small', 'Copiar prompt preenchido');
        b2.type = 'submit';
        form.appendChild(b2);
        form.addEventListener('submit', function (ev) {
          ev.preventDefault();
          var valores = {};
          Array.prototype.forEach.call(form.querySelectorAll('textarea'), function (t) { valores[t.name] = t.value; });
          copiar(R.preencherPrompt(pr.texto, valores), 'Prompt "' + pr.titulo + '" preenchido e copiado.');
        });
        det.appendChild(form);
        li.appendChild(det);
      }
      ul.appendChild(li);
    });
    g.appendChild(ul);
    return g;
  }

  /* ---------- lista de prontidão ---------- */
  var marcados = {};
  var desfazer = null;

  function carregarProntidao() {
    var bruto = ler(CHAVE_PRONTIDAO);
    if (!bruto) { return {}; }
    try { return R.lerEstadoImportado(bruto, C.PRONTIDAO); }
    catch (e) { avisar('As marcações salvas neste navegador estavam corrompidas e foram ignoradas.'); return {}; }
  }
  function salvarProntidao() {
    var ok = gravar(CHAVE_PRONTIDAO, JSON.stringify({ versao: 1, marcados: marcados }));
    if (!ok) { document.getElementById('aviso-armazenamento').hidden = false; }
  }
  function atualizarProgressoProntidao() {
    var p = R.progressoProntidao(C.PRONTIDAO, marcados);
    document.getElementById('prontidao-rotulo').textContent = 'Itens prontos: ' + p.feitos + ' de ' + p.total + ' (' + p.percentual + '%).';
    document.getElementById('prontidao-barra').value = p.percentual;
  }

  function blocoProntidao() {
    marcados = carregarProntidao();
    var g = el('div', 'grupo');
    g.id = 'prontidao';
    g.appendChild(el('h3', 'titulo-grupo', 'Lista de prontidão da POC'));
    g.appendChild(el('p', null, 'Marque o que já está validado. As marcações ficam só neste navegador; para compartilhar com a equipe, use Exportar e envie o arquivo.'));
    var aviso = el('p', 'alerta', 'O navegador bloqueou o armazenamento local. As marcações valem só até fechar a página; use Exportar para guardar.');
    aviso.id = 'aviso-armazenamento';
    aviso.hidden = armazenamentoOk;
    g.appendChild(aviso);

    var prog = el('div', 'progresso');
    var rot = el('p', 'progresso-rotulo'); rot.id = 'prontidao-rotulo'; prog.appendChild(rot);
    var barra = el('progress', 'progresso-barra'); barra.id = 'prontidao-barra'; barra.max = 100; barra.setAttribute('aria-labelledby', 'prontidao-rotulo');
    prog.appendChild(barra);
    g.appendChild(prog);

    var grupos = [];
    C.PRONTIDAO.forEach(function (i) { if (grupos.indexOf(i.grupo) === -1) { grupos.push(i.grupo); } });
    grupos.forEach(function (nome) {
      var fs = el('fieldset', 'grupo-prontidao');
      fs.appendChild(el('legend', null, nome));
      C.PRONTIDAO.filter(function (i) { return i.grupo === nome; }).forEach(function (i) {
        var c = el('div', 'campo-caixa');
        var inp = el('input'); inp.type = 'checkbox'; inp.id = i.id; inp.checked = marcados[i.id] === true;
        inp.addEventListener('change', function () { marcados[i.id] = inp.checked; salvarProntidao(); atualizarProgressoProntidao(); });
        var lab = el('label', null, i.texto); lab.htmlFor = i.id;
        c.appendChild(inp); c.appendChild(lab);
        fs.appendChild(c);
      });
      g.appendChild(fs);
    });

    var acoes = el('div', 'acoes');
    var bExp = el('button', 'br-button secondary small', 'Exportar marcações (JSON)'); bExp.type = 'button';
    bExp.addEventListener('click', function () {
      var dados = JSON.stringify({ versao: 1, painel: C.VERSAO.rotulo, exportado_em: new Date().toISOString(), marcados: marcados }, null, 2);
      var blob = new Blob([dados], { type: 'application/json' });
      var a = el('a'); a.href = URL.createObjectURL(blob); a.download = 'prontidao-poc.json';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      window.setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
      avisar('Arquivo prontidao-poc.json gerado.');
    });
    var lImp = el('button', 'br-button secondary small', 'Importar marcações (JSON)'); lImp.type = 'button';
    var iImp = el('input'); iImp.type = 'file'; iImp.id = 'importar-prontidao'; iImp.accept = 'application/json,.json'; iImp.hidden = true;
    iImp.setAttribute('aria-label', 'Arquivo de marcações exportado por este painel');
    lImp.addEventListener('click', function () { iImp.click(); });
    iImp.addEventListener('change', function () {
      var arq = iImp.files && iImp.files[0];
      if (!arq) { return; }
      if (arq.size > 100000) { avisar('O arquivo passa de 100 KB e não parece ser uma exportação deste painel.'); iImp.value = ''; return; }
      var leitor = new FileReader();
      leitor.onload = function () {
        try {
          marcados = R.lerEstadoImportado(String(leitor.result), C.PRONTIDAO);
          C.PRONTIDAO.forEach(function (i) { document.getElementById(i.id).checked = marcados[i.id] === true; });
          salvarProntidao(); atualizarProgressoProntidao();
          avisar('Marcações importadas.');
        } catch (e) { avisar(e.message); }
        iImp.value = '';
      };
      leitor.onerror = function () { avisar('Não foi possível ler o arquivo. Tente de novo ou exporte outra vez.'); };
      leitor.readAsText(arq);
    });
    var bLimpar = el('button', 'br-button secondary small', 'Limpar marcações'); bLimpar.type = 'button';
    var bDesfazer = el('button', 'br-button tertiary small', 'Desfazer a limpeza'); bDesfazer.type = 'button'; bDesfazer.hidden = true;
    bLimpar.addEventListener('click', function () {
      desfazer = JSON.parse(JSON.stringify(marcados));
      marcados = {};
      C.PRONTIDAO.forEach(function (i) { document.getElementById(i.id).checked = false; });
      salvarProntidao(); atualizarProgressoProntidao();
      bDesfazer.hidden = false; bDesfazer.focus();
      avisar('Marcações limpas. Use "Desfazer a limpeza" para voltar.');
    });
    bDesfazer.addEventListener('click', function () {
      if (!desfazer) { return; }
      marcados = desfazer; desfazer = null;
      C.PRONTIDAO.forEach(function (i) { document.getElementById(i.id).checked = marcados[i.id] === true; });
      salvarProntidao(); atualizarProgressoProntidao();
      bDesfazer.hidden = true; bLimpar.focus();
      avisar('Marcações restauradas.');
    });
    acoes.appendChild(bExp); acoes.appendChild(lImp); acoes.appendChild(iImp); acoes.appendChild(bLimpar); acoes.appendChild(bDesfazer);
    g.appendChild(acoes);
    return g;
  }

  /* ---------- montagem ---------- */
  function montar() {
    /* Números de abertura */
    var numeros = document.getElementById('numeros');
    C.NUMEROS.forEach(function (n) {
      var li = el('li', 'numero');
      li.appendChild(el('span', 'numero-valor', n.valor));
      li.appendChild(el('span', 'numero-rotulo', n.rotulo));
      var f = el('span', 'numero-fonte'); f.appendChild(document.createTextNode('Fonte: ')); f.appendChild(linkExterno(n.fonte, n.url));
      li.appendChild(f);
      numeros.appendChild(li);
    });

    /* Navegação e seções */
    var nav = document.getElementById('navegacao-lista');
    var raiz = document.getElementById('secoes');
    C.SECOES.forEach(function (secao) {
      var li = el('li');
      var a = el('a'); a.href = '#' + secao.id;
      a.appendChild(el('span', 'nav-numero', String(secao.numero)));
      a.appendChild(el('span', 'nav-titulo', secao.rotuloCurto || secao.titulo));
      li.appendChild(a);
      nav.appendChild(li);

      var s = el('section', 'secao');
      s.id = secao.id;
      s.setAttribute('aria-labelledby', 'titulo-' + secao.id);
      var corpo = el('div', 'largura');
      corpo.appendChild(tituloSecao(secao));
      corpo.appendChild(el('p', 'lead', secao.resumo));
      if (secao.cadeia) { corpo.appendChild(cadeiaPbia(secao)); }
      if (secao.matriz) { corpo.appendChild(matrizOportunidades(secao)); }
      else { (secao.grupos || []).forEach(function (g) { corpo.appendChild(grupoLista(g)); }); }
      if (secao.telas) { corpo.appendChild(blocoTelas(secao)); }
      if (secao.etapas) { blocoPlanejamento(secao, corpo); }
      s.appendChild(corpo);
      raiz.appendChild(s);
    });
    if (C.EXIBIR.prompts || C.EXIBIR.prontidao) {
      var rotuloExtra = C.EXIBIR.prompts && C.EXIBIR.prontidao ? 'Prompts e prontidão' : (C.EXIBIR.prompts ? 'Prompts' : 'Prontidão');
      var liP = el('li'); var aP = el('a'); aP.href = C.EXIBIR.prompts ? '#prompts' : '#prontidao'; aP.appendChild(el('span', 'nav-titulo', rotuloExtra)); liP.appendChild(aP); nav.appendChild(liP);
    }

    document.getElementById('nome-caderno').textContent = C.CADERNO;
    document.getElementById('versao').textContent = C.VERSAO.rotulo + ' de ' + C.VERSAO.data + ' · uso interno.';
    if (C.EXIBIR.prontidao) { atualizarProgressoProntidao(); }
  }

  /* ---------- alto contraste ---------- */
  function aplicarContraste(ativo) {
    document.documentElement.classList.toggle('alto-contraste', ativo);
    document.getElementById('botao-contraste').setAttribute('aria-pressed', ativo ? 'true' : 'false');
  }

  /* ---------- download da apresentação ----------
     Aberto do disco ou de servidor local, o link baixa o arquivo direto (atributo download).
     Publicado no claude.ai, a página roda isolada e só entrega arquivo pela capacidade "downloads",
     que pede a confirmação de quem baixa. O claude.ai não serve .pptx, então a versão publicada leva o
     arquivo em base64 (data-base64) e o reconstrói no clique. Sem a capacidade, o link segue o normal. */
  function base64ParaBytes(texto) {
    var binario = window.atob(texto.replace(/\s+/g, ''));
    var bytes = new Uint8Array(binario.length);
    for (var i = 0; i < binario.length; i++) { bytes[i] = binario.charCodeAt(i); }
    return bytes;
  }
  var linkApresentacao = document.getElementById('baixar-apresentacao');
  var salvarArquivo = null;
  if (window.claude && typeof window.claude.use === 'function') {
    window.claude.use('downloads').then(function (d) { salvarArquivo = d; }, function () { salvarArquivo = null; });
  }
  linkApresentacao.addEventListener('click', function (evento) {
    if (!salvarArquivo) { return; }
    evento.preventDefault();
    avisar('Preparando o arquivo da apresentação.');
    fetch(linkApresentacao.getAttribute('data-base64'))
      .then(function (resposta) {
        if (!resposta.ok) { throw { code: 'http_' + resposta.status }; }
        return resposta.text();
      })
      .then(function (texto) {
        return salvarArquivo.save({ filename: linkApresentacao.getAttribute('download'), data: base64ParaBytes(texto) });
      })
      .then(function () {
        avisar('Apresentação liberada para download.');
      }, function (erro) {
        var codigo = erro && erro.code ? erro.code : 'desconhecido';
        console.warn('[painel] download da apresentação não concluído', { codigo: codigo });
        if (codigo === 'declined') { avisar('Download cancelado. Clique de novo no botão quando quiser baixar.'); return; }
        if (codigo === 'rate_limited') { avisar('Já há um pedido de download aberto. Confirme ou feche esse pedido e tente de novo.'); return; }
        avisar('Não foi possível baixar a apresentação nesta tela. Abra o painel em um navegador de computador e tente de novo.');
      });
  });

  montar();
  aplicarContraste(ler(CHAVE_CONTRASTE) === 'sim');
  document.getElementById('botao-contraste').addEventListener('click', function () {
    var ativo = !document.documentElement.classList.contains('alto-contraste');
    aplicarContraste(ativo);
    gravar(CHAVE_CONTRASTE, ativo ? 'sim' : 'nao');
    avisar(ativo ? 'Alto contraste ativado.' : 'Alto contraste desativado.');
  });
}());
