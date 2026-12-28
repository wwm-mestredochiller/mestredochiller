window.XPF = function (W) {
  const { $, bad, good, chPhase, chScene, CHTP, lever, chFans, disp, roShow, fxClear, RO, getS, fcsvg } = W;
  const XTP = Object.assign({}, CHTP, { suc: [252, 182], sucT: [276, 170], liq: [236, 158], liqT: [252, 166], coil: [180, 123] });
  const on = { on: true };

  // ---------- F7: medir superaquecimento ----------
  const F7 = chPhase({
    id: 'f7', name: 'Medir superaquecimento / subresfriamento', desc: 'Chiller com pouca capacidade. Me\u00e7a superaquecimento e subresfriamento e ache a causa.', TP: XTP,
    final() { chScene({ on: true, cold: true }); roShow('SH 6 K \u00b7 SC 6 K \u2713'); },
    steps: [
      { t: '\u00c1gua n\u00e3o gela', q: 'O chiller est\u00e1 rodando, mas a \u00e1gua gelada sai a 12 \u00b0C em vez de 7 \u00b0C. Como come\u00e7ar o diagn\u00f3stico?', sc: { on: true, alarm: 'CAPAC. BAIXA' },
        tools: [bad('Completar g\u00e1s pra ver se melhora', 'Sem medir voc\u00ea n\u00e3o sabe se falta fluido. Pode causar sobrecarga.'), good('Medir press\u00e3o e temperatura na suc\u00e7\u00e3o', 'meter'), bad('Trocar a v\u00e1lvula de expans\u00e3o', 'Trocar pe\u00e7a sem diagn\u00f3stico \u00e9 chute.')],
        game: [{ type: 'tap', ids: ['suc'], hint: 'Instale o man\u00f4metro na suc\u00e7\u00e3o.', labels: { suc: 'satura\u00e7\u00e3o 2 \u00b0C' } }, { type: 'tap', ids: ['sucT'], hint: 'Me\u00e7a a temperatura do tubo de suc\u00e7\u00e3o.', labels: { sucT: 'tubo 17 \u00b0C' } }],
        tip: 'Suc\u00e7\u00e3o: satura\u00e7\u00e3o 2 \u00b0C e tubo a 17 \u00b0C.' },
      { t: 'Calcule o superaquecimento', q: 'Satura\u00e7\u00e3o 2 \u00b0C e tubo de suc\u00e7\u00e3o a 17 \u00b0C. Qual o superaquecimento?', sc: { on: true, alarm: 'CAPAC. BAIXA' },
        tools: [bad('19 K', 'Superaquecimento \u00e9 tubo MENOS satura\u00e7\u00e3o: 17 \u2212 2.'), good('15 K, est\u00e1 alto', 'meter'), bad('2 K, est\u00e1 baixo', '2 \u00b0C \u00e9 s\u00f3 a satura\u00e7\u00e3o. Falta subtrair do tubo.')],
        game: [], tip: 'SH = 17 \u2212 2 = 15 K. Bem acima do normal (5 a 8 K).' },
      { t: 'Me\u00e7a o subresfriamento', q: 'Agora a linha de l\u00edquido, na sa\u00edda do condensador.', sc: { on: true, alarm: 'CAPAC. BAIXA', wet: false },
        tools: [good('Man\u00f4metro na linha de l\u00edquido e term\u00f4metro no tubo', 'meter'), bad('Medir na descarga do compressor', 'Na descarga \u00e9 vapor superaquecido. Subresfriamento se mede no l\u00edquido.')],
        game: [{ type: 'tap', ids: ['liq'], hint: 'Leia a press\u00e3o na linha de l\u00edquido.', labels: { liq: 'satura\u00e7\u00e3o 40 \u00b0C' } }, { type: 'tap', ids: ['liqT'], hint: 'Me\u00e7a a temperatura do tubo de l\u00edquido.', labels: { liqT: 'tubo 39 \u00b0C' } }],
        tip: 'SC = 40 \u2212 39 = 1 K. Muito baixo.' },
      { t: 'Qual a causa?', q: 'Superaquecimento 15 K (alto) e subresfriamento 1 K (baixo). O que est\u00e1 acontecendo?', sc: { on: true, alarm: 'CAPAC. BAIXA' },
        tools: [bad('Excesso de fluido', 'Excesso daria SH baixo e SC alto.'), good('Falta de fluido', 'test'), bad('V\u00e1lvula de expans\u00e3o aberta demais', 'V\u00e1lvula aberta demais daria SH baixo.')],
        game: [{ type: 'tap', ids: ['visor'], hint: 'Confirme no visor de l\u00edquido.', labels: { visor: 'BOLHAS' } }],
        tip: 'SH alto + SC baixo + bolhas no visor: falta de fluido.' },
      { t: 'O que fazer?', q: 'Confirmada a falta de fluido. Qual o procedimento certo?', sc: { on: true, alarm: 'CAPAC. BAIXA' },
        tools: [bad('Completar at\u00e9 o visor limpar', 'Sem achar o vazamento, o fluido vaza de novo.'), good('Achar e consertar o vazamento, v\u00e1cuo e carga pela balan\u00e7a', 'bubble'), bad('Fechar um pouco a v\u00e1lvula de expans\u00e3o', 'Isso piora: entra menos fluido ainda no evaporador.')],
        game: [], tip: 'Vazamento consertado, v\u00e1cuo feito e carga da etiqueta pela balan\u00e7a.' },
      { t: 'Conferir', q: 'Sistema carregado. Como liberar?', sc: { on: true },
        tools: [good('Religar e medir SH e SC de novo', 'meter'), bad('Liberar sem medir', 'Sempre confirme com as medi\u00e7\u00f5es.')],
        game: [{ type: 'tap', ids: ['suc', 'liq'], hint: 'Me\u00e7a de novo suc\u00e7\u00e3o e l\u00edquido.', labels: { suc: 'SH 6 K \u2713', liq: 'SC 6 K \u2713' } }],
        after: () => F7.final(), scDone: { on: true, cold: true }, tip: 'SH 6 K e SC 6 K. \u00c1gua gelada saindo a 7 \u00b0C!' },
    ],
  });

  // ---------- F8: manuten\u00e7\u00e3o preventiva ----------
  const F8 = chPhase({
    id: 'f8', name: 'Manuten\u00e7\u00e3o preventiva', desc: 'Checklist mensal do chiller: seguran\u00e7a, condensador, el\u00e9trica, medi\u00e7\u00f5es e \u00f3leo.', TP: XTP,
    final() { chScene({ on: true, cold: true }); roShow('Preventiva conclu\u00edda \u2713'); },
    steps: [
      { t: 'Seguran\u00e7a', q: 'In\u00edcio da preventiva mensal. Primeira coisa?', sc: { on: true },
        tools: [good('Avisar o cliente, desligar e travar o chiller', 'power'), bad('Abrir o painel com tudo ligado', 'Risco de choque e arco el\u00e9trico.', 'hand')],
        game: [{ type: 'tap', ids: ['lever'], hint: 'Desligue e trave a energia.', onHit: () => { lever(false, 152); chFans([0, 0, 0]); } }],
        scDone: { on: false }, tip: 'Equipamento desligado, travado e sinalizado.' },
      { t: 'Condensador', q: 'O que inspecionar no condensador?', sc: { on: false },
        tools: [good('Serpentina, h\u00e9lices e motores dos ventiladores', 'eye'), bad('S\u00f3 olhar de longe', 'Sujeira e h\u00e9lice com folga s\u00f3 aparecem de perto.')],
        game: [{ type: 'tap', ids: ['coil', 'fn0', 'fn1', 'fn2'], hint: 'Inspecione a serpentina e os 3 ventiladores.', labels: { coil: 'limpar', fn0: 'ok', fn1: 'ok', fn2: 'ok' } }],
        tip: 'Ventiladores ok. Serpentina programada pra limpeza.' },
      { t: 'Painel el\u00e9trico', q: 'No painel, o que fazer?', sc: { on: false },
        tools: [bad('Passar um pano e fechar', 'Sem reaperto, borne frouxo esquenta e derruba fase.'), good('Reapertar bornes e ver sinais de aquecimento', 'panel')],
        game: [{ type: 'tap', ids: ['b1', 'b2', 'b3', 'ctt'], hint: 'Reaperte os bornes e confira o contator.', labels: { b1: 'reapertado', b2: 'reapertado', b3: 'reapertado', ctt: 'contatos ok' } }],
        tip: 'Bornes reapertados, contator sem desgaste.' },
      { t: 'Medi\u00e7\u00f5es', q: 'Religado. O que medir?', sc: { on: false },
        tools: [good('Tens\u00e3o, corrente, press\u00f5es, SH e SC', 'meter'), bad('S\u00f3 ver se est\u00e1 gelando', 'O hist\u00f3rico de medi\u00e7\u00f5es mostra o problema antes da quebra.')],
        game: [{ type: 'tap', ids: ['lever'], hint: 'Religue o chiller.', onHit: () => { lever(true, 152); chFans([1, 1, 1]); } }, { type: 'tap', ids: ['m1', 'm2', 'm3', 'suc', 'liq'], hint: 'Me\u00e7a tens\u00f5es e as condi\u00e7\u00f5es do ciclo.', labels: { m1: '380 V', m2: '381 V', m3: '379 V', suc: 'SH 6 K', liq: 'SC 5 K' } }],
        scDone: { on: true }, tip: 'Tens\u00f5es equilibradas, SH e SC normais.' },
      { t: '\u00d3leo e visor', q: 'Por \u00faltimo, o que conferir?', sc: { on: true },
        tools: [good('N\u00edvel de \u00f3leo e visor de l\u00edquido', 'eye'), bad('Nada, j\u00e1 est\u00e1 bom', 'Visor e \u00f3leo mostram umidade e falta de fluido.')],
        game: [{ type: 'tap', ids: ['oilsg', 'visor'], hint: 'Confira o visor de \u00f3leo e o de l\u00edquido.', labels: { oilsg: 'n\u00edvel ok', visor: 'verde \u2713' } }],
        tip: '\u00d3leo no n\u00edvel e sistema seco.' },
      { t: 'Relat\u00f3rio', q: 'Servi\u00e7o feito. E agora?', sc: { on: true },
        tools: [good('Registrar tudo e comparar com o m\u00eas anterior', 'plan'), bad('N\u00e3o precisa anotar', 'Sem hist\u00f3rico voc\u00ea n\u00e3o enxerga a tend\u00eancia de piora.')],
        game: [], after: () => F8.final(), scDone: { on: true, cold: true }, tip: 'Relat\u00f3rio entregue. Preventiva em dia!' },
    ],
  });

  // ---------- F9: alarmes do chiller ----------
  const alarm = (t, a, q, ok, b1, w1, b2, w2, tip) => ({ t, q, sc: { on: true, fans: [0, 0, 0], alarm: a }, tools: [bad(b1, w1), good(ok, 'panel'), bad(b2, w2)].sort(() => 0), game: [{ type: 'tap', ids: ['disp'], hint: 'Toque no painel para reconhecer o alarme.' }], tip });
  const F9 = chPhase({
    id: 'f9', name: 'Alarmes do chiller', desc: '7 alarmes comuns. Para cada um, escolha a causa mais prov\u00e1vel.',
    final() { chScene({ on: true, cold: true }); roShow('Todos os alarmes resolvidos \u2713'); },
    steps: [
      alarm('Alta press\u00e3o', 'ALTA PRESS\u00c3O', 'O chiller desarmou por ALTA PRESS\u00c3O de descarga. Causa mais prov\u00e1vel?', 'Condensador sujo ou ventilador parado', 'Falta de fluido', 'Falta de fluido d\u00e1 press\u00e3o baixa.', 'Filtro de \u00f3leo sujo', 'Isso d\u00e1 alarme de \u00f3leo, n\u00e3o de alta.', 'Alta press\u00e3o: o calor n\u00e3o est\u00e1 saindo no condensador.'),
      alarm('Baixa press\u00e3o', 'BAIXA PRESS\u00c3O', 'Alarme de BAIXA PRESS\u00c3O de suc\u00e7\u00e3o. Causa mais prov\u00e1vel?', 'Falta de fluido, filtro secador entupido ou pouco fluxo no evaporador', 'Condensador sujo', 'Condensador sujo sobe a alta, n\u00e3o derruba a baixa.', 'Tens\u00e3o alta', 'Tens\u00e3o n\u00e3o muda a press\u00e3o de suc\u00e7\u00e3o.', 'Baixa press\u00e3o: falta fluido ou falta calor no evaporador.'),
      alarm('Falha de fluxo', 'FALHA FLUXO', 'Alarme de FALHA DE FLUXO de \u00e1gua gelada. Causa mais prov\u00e1vel?', 'Bomba parada, filtro Y sujo ou v\u00e1lvula fechada', 'Falta de \u00f3leo', '\u00d3leo n\u00e3o tem rela\u00e7\u00e3o com o fluxo de \u00e1gua.', 'Ventilador do condensador', 'O ventilador mexe com o ar, n\u00e3o com a \u00e1gua gelada.', 'Sem fluxo o evaporador pode congelar: o alarme protege.'),
      alarm('Temperatura de descarga', 'ALTA T DESC', 'Alarme de ALTA TEMPERATURA DE DESCARGA. Causa mais prov\u00e1vel?', 'Superaquecimento alto (falta de fluido) ou condensa\u00e7\u00e3o alta', 'Excesso de \u00f3leo', 'N\u00e3o \u00e9 a causa comum desse alarme.', '\u00c1gua gelada muito fria', 'Isso d\u00e1 anticongelamento.', 'Pouco fluido ou alta condensa\u00e7\u00e3o esquentam a descarga.'),
      alarm('Press\u00e3o de \u00f3leo', 'BAIXA P \u00d3LEO', 'Alarme de BAIXA PRESS\u00c3O DE \u00d3LEO. Causa mais prov\u00e1vel?', 'Falta de \u00f3leo, filtro de \u00f3leo sujo ou \u00f3leo dilu\u00eddo com fluido', 'Condensador sujo', 'N\u00e3o afeta direto a press\u00e3o de \u00f3leo.', 'Falta de fase', 'Falta de fase d\u00e1 alarme el\u00e9trico.', 'Confira n\u00edvel, filtro e aquecedor de c\u00e1rter.'),
      alarm('Anticongelamento', 'ANTICONGEL.', 'Alarme de ANTICONGELAMENTO no evaporador. Causa mais prov\u00e1vel?', 'Pouco fluxo de \u00e1gua ou setpoint muito baixo', 'Condensador sujo', 'Condensador n\u00e3o esfria a \u00e1gua gelada.', 'Tens\u00e3o baixa', 'N\u00e3o tem rela\u00e7\u00e3o com a temperatura da \u00e1gua.', 'Prote\u00e7\u00e3o contra congelar e romper os tubos do evaporador.'),
      Object.assign(alarm('Sobrecarga do motor', 'SOBRECARGA', 'Alarme de SOBRECARGA do motor do compressor. Causa mais prov\u00e1vel?', 'Tens\u00e3o baixa ou desequilibrada, alta condensa\u00e7\u00e3o ou compressor com defeito', 'Filtro secador', 'Filtro entupido d\u00e1 baixa press\u00e3o.', 'Setpoint da \u00e1gua', 'Setpoint n\u00e3o causa sobrecarga.', 'Me\u00e7a tens\u00e3o e corrente nas 3 fases antes de religar.'), { after: () => F9.final(), scDone: { on: true, cold: true } }),
    ],
  });

  // ---------- F10: bomba de \u00e1gua gelada ----------
  const F10 = {
    id: 'f10', name: 'Bomba de \u00e1gua gelada', desc: 'Falha de fluxo: cavita\u00e7\u00e3o, filtro Y, selo mec\u00e2nico e alinhamento.', sky: false,
    get svg() { return fcsvg() + '<g id="prop"></g><g id="fx"></g><g id="tgs"></g>' + RO; },
    TP: { pump: [190, 230], inl: [156, 230], out: [190, 196], mot: [209, 230], valv: [232, 80], fc: [300, 72] },
    props: {},
    scene(i, done) { const st = this.steps[i] || {}; const s = (done && st.scDone) || st.sc || {}; const sc = $('#scene'); sc.setAttribute('data-st', s.stop ? 'queda' : 'rede'); sc.querySelectorAll('.dim').forEach((g) => g.classList.remove('dim')); const r = $('#lchipR'); if (r) r.parentNode.style.display = 'none'; },
    final() { $('#scene').setAttribute('data-st', 'rede'); roShow('Fluxo normal \u2713'); },
    steps: [
      { t: 'Falha de fluxo', q: 'O chiller desarmou por FALHA DE FLUXO. A bomba de \u00e1gua gelada faz barulho de pedrinhas. O que verificar primeiro?', sc: { stop: true },
        tools: [bad('Fazer jumper no fluxostato', 'Sem fluxo o evaporador congela e rompe. Nunca jumpear!', 'hand'), good('Pressões na entrada e na sa\u00edda da bomba', 'meter'), bad('Trocar o motor da bomba', 'Sem diagn\u00f3stico \u00e9 chute.')],
        game: [{ type: 'tap', ids: ['inl', 'out'], hint: 'Leia as press\u00f5es na entrada e na sa\u00edda da bomba.', labels: { inl: 'entrada muito baixa', out: 'sa\u00edda oscilando' } }],
        tip: 'Press\u00e3o de entrada muito baixa e barulho de pedrinhas: cavita\u00e7\u00e3o.' },
      { t: 'Cavita\u00e7\u00e3o', q: 'Por que a press\u00e3o de entrada est\u00e1 baixa?', sc: { stop: true },
        tools: [good('Restri\u00e7\u00e3o na suc\u00e7\u00e3o: filtro Y sujo ou v\u00e1lvula fechada', 'eye'), bad('Rotor novo', 'Rotor novo n\u00e3o causa cavita\u00e7\u00e3o.'), bad('Excesso de \u00e1gua', 'Sistema cheio ajuda, n\u00e3o atrapalha.')],
        game: [{ type: 'find', mode: 'custom', leak: 'inl', ids: ['inl', 'out', 'mot'], hint: 'Inspecione a suc\u00e7\u00e3o, a descarga e o motor.', hitText: 'FILTRO Y SUJO', miss: { out: 'v\u00e1lvula aberta', mot: 'ok' } }],
        tip: 'Filtro Y entupido na suc\u00e7\u00e3o da bomba.' },
      { t: 'Limpar o filtro', q: 'Como resolver?', sc: { stop: true },
        tools: [good('Desligar, isolar com as v\u00e1lvulas, limpar o filtro Y e purgar o ar', 'flush'), bad('Tirar o filtro e deixar sem', 'A sujeira vai direto pro evaporador e pra bomba.'), bad('Bater no filtro com a bomba ligada', 'N\u00e3o resolve e pode danificar.', 'hand')],
        game: [{ type: 'tap', ids: ['inl'], hint: 'Limpe o filtro Y.' }], tip: 'Filtro limpo e ar purgado.' },
      { t: 'Vazamento no eixo', q: 'Religou e agora est\u00e1 pingando \u00e1gua no eixo da bomba, que tem selo mec\u00e2nico. E agora?', sc: { stop: false },
        tools: [bad('Apertar o selo at\u00e9 parar', 'Selo mec\u00e2nico n\u00e3o tem aperto. Quem tem aperto \u00e9 gaxeta.'), good('Programar a troca do selo mec\u00e2nico', 'cutter'), bad('Deixar pingando', 'A \u00e1gua corr\u00f3i o rolamento do motor.')],
        game: [{ type: 'tap', ids: ['pump'], hint: 'Marque a bomba para a troca do selo.' }], tip: 'Selo mec\u00e2nico trocado.' },
      { t: 'Vibra\u00e7\u00e3o', q: 'Depois da troca, a bomba vibra. O que conferir?', sc: { stop: false },
        tools: [good('Alinhamento do acoplamento motor-bomba', 'meter'), bad('Aumentar a velocidade', 'Desalinhamento piora com mais rota\u00e7\u00e3o.'), bad('Colocar borracha no p\u00e9', 'Esconde o problema, n\u00e3o resolve.')],
        game: [{ type: 'tap', ids: ['mot'], hint: 'Alinhe o acoplamento.' }], tip: 'Acoplamento alinhado, vibra\u00e7\u00e3o normal.' },
      { t: 'Liberar', q: 'Tudo pronto. Como liberar?', sc: { stop: false },
        tools: [good('Conferir press\u00e3o diferencial, corrente e fluxo no chiller', 'meter'), bad('Liberar sem medir', 'Confirme o fluxo antes de partir o chiller.')],
        game: [{ type: 'tap', ids: ['inl', 'out'], hint: 'Confira as press\u00f5es de novo.', labels: { inl: 'entrada ok', out: '\u0394p ok' } }],
        after: () => F10.final(), tip: 'Fluxo normal, chiller rodando e fan coils climatizando!' },
    ],
  };

  // ---------- F11: diagn\u00f3stico livre ----------
  const NAMES = { disp: 'Painel', suc: 'Suc\u00e7\u00e3o (SH)', liq: 'L\u00edquido (SC)', visor: 'Visor de l\u00edquido', filt: 'Filtro secador', coil: 'Serpentina', fn1: 'Ventiladores', m2: 'Tens\u00e3o', oilsg: 'Visor de \u00f3leo' };
  const DC = {
    falta: { name: 'Falta de fluido', alarm: 'BAIXA PRESS\u00c3O', sym: '\u00c1gua gelada saindo quente e o chiller desarmando de vez em quando.', read: { disp: 'BAIXA PRESS\u00c3O', suc: 'SH 16 K', liq: 'SC 1 K', visor: 'muitas bolhas', filt: 'sem diferen\u00e7a de temp.', coil: 'limpa', fn1: 'girando', m2: '380 V equilibrado', oilsg: 'n\u00edvel ok' },
      ok: 'Falta de fluido por vazamento', act: 'Achar o vazamento, consertar, v\u00e1cuo e carga pela balan\u00e7a', b: ['Condensador sujo', 'V\u00e1lvula de expans\u00e3o aberta demais'], ba: ['Completar g\u00e1s e liberar', 'Trocar o compressor'] },
    cond: { name: 'Condensador sujo', alarm: 'ALTA PRESS\u00c3O', sym: 'Chiller desarmando \u00e0 tarde, nas horas mais quentes do dia.', read: { disp: 'ALTA PRESS\u00c3O', suc: 'SH 6 K', liq: 'SC 9 K', visor: 'cheio', filt: 'sem diferen\u00e7a de temp.', coil: 'MUITO SUJA', fn1: 'girando', m2: '380 V equilibrado', oilsg: 'n\u00edvel ok' },
      ok: 'Condensador sujo', act: 'Limpar a serpentina com produto e lavadora', b: ['Falta de fluido', 'Falta de fase'], ba: ['Recolher fluido pra baixar a press\u00e3o', 'Aumentar o setpoint'] },
    filtro: { name: 'Filtro secador entupido', alarm: 'BAIXA PRESS\u00c3O', sym: 'Capacidade baixa e o tubo depois do filtro est\u00e1 suando frio.', read: { disp: 'BAIXA PRESS\u00c3O', suc: 'SH 14 K', liq: 'SC 12 K', visor: 'bolhas', filt: 'sa\u00edda 6 \u00b0C mais fria', coil: 'limpa', fn1: 'girando', m2: '380 V equilibrado', oilsg: 'n\u00edvel ok' },
      ok: 'Filtro secador entupido (restri\u00e7\u00e3o)', act: 'Recolher, trocar o filtro secador, v\u00e1cuo e carga', b: ['Falta de fluido', 'Excesso de fluido'], ba: ['Completar g\u00e1s', 'Abrir a v\u00e1lvula de expans\u00e3o'] },
    excesso: { name: 'Excesso de fluido', alarm: 'ALTA PRESS\u00c3O', sym: 'Depois de uma carga feita "no olho", o chiller passou a desarmar.', read: { disp: 'ALTA PRESS\u00c3O', suc: 'SH 2 K', liq: 'SC 15 K', visor: 'cheio, sem bolhas', filt: 'sem diferen\u00e7a de temp.', coil: 'limpa', fn1: 'girando', m2: '380 V equilibrado', oilsg: 'n\u00edvel ok' },
      ok: 'Excesso de fluido (sobrecarga)', act: 'Recolher o excesso e acertar a carga pela balan\u00e7a', b: ['Condensador sujo', 'Filtro secador entupido'], ba: ['Lavar o condensador', 'Trocar a v\u00e1lvula de expans\u00e3o'] },
  };
  const DK = Object.keys(DC);
  const C = () => DC[getS().case || 'falta'];
  const mix = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  let cache = {};
  const F11 = chPhase({
    id: 'f11', name: 'Caso surpresa', desc: 'S\u00f3 o sintoma, sem dica. Me\u00e7a o que quiser e descubra o defeito. Cada rodada \u00e9 um caso.', TP: XTP,
    setup(prev) { const k = DK.filter((c) => c !== prev); cache = {}; return k[Math.floor(Math.random() * k.length)]; },
    final() { chScene({ on: true, cold: true }); roShow('Defeito resolvido \u2713'); },

  });

  Object.defineProperty(F11, 'caseName', { get() { return C().name; } });
  Object.defineProperty(F11, 'steps', { get() {
      const c = C(), key = getS().case;
      if (cache.k === key) return cache.s;
      const s = [
        { t: 'Chamado', q: 'Sintoma: ' + c.sym + ' Investigue: me\u00e7a pelo menos 3 pontos antes de dar o diagn\u00f3stico.', sc: { on: true, alarm: c.alarm },
          tools: [good('Medir antes de mexer', 'meter'), bad('Chutar a pe\u00e7a e trocar', 'Diagn\u00f3stico se faz medindo.')],
          game: [{ type: 'diag', ids: Object.keys(NAMES), names: NAMES, read: c.read, hint: 'Toque nos pontos que voc\u00ea quer medir. Sem dicas!' }], tip: 'Medi\u00e7\u00f5es feitas. Hora de decidir.' },
        { t: 'Diagn\u00f3stico', q: 'Com base no que voc\u00ea mediu, qual \u00e9 o defeito?', sc: { on: true, alarm: c.alarm },
          tools: mix([good(c.ok, 'test'), bad(c.b[0], 'As medi\u00e7\u00f5es n\u00e3o batem. Reveja SH, SC, visor e painel.'), bad(c.b[1], 'As medi\u00e7\u00f5es n\u00e3o batem. Reveja SH, SC, visor e painel.')]), game: [], tip: 'Diagn\u00f3stico certo: ' + c.ok + '.' },
        { t: 'A\u00e7\u00e3o', q: 'Qual o procedimento correto?', sc: { on: true, alarm: c.alarm },
          tools: mix([good(c.act, 'plan'), bad(c.ba[0], 'N\u00e3o resolve a causa.'), bad(c.ba[1], 'N\u00e3o resolve a causa.')]), game: [], after: () => F11.final(), scDone: { on: true, cold: true }, tip: 'Problema resolvido de verdade!' },
      ];
      cache = { k: key, s };
      return s;
    } });

  // ---------- F12: diagnóstico no P-h ----------
  const PHC = window.PHC || {};
  const pt = (k, i) => (PHC[k] ? PHC[k][i] : [200, 150]);
  const F12 = {
    id: 'f12', name: 'Diagnóstico no P-h', desc: 'Trace o ciclo no diagrama de entalpia e ache golpe de líquido, compressor ruim e flash gas.', sky: false,
    get svg() { return (window.PHSVG || '') + '<g id="prop"></g><g id="fx"></g><g id="tgs"></g>' + RO; },
    TP: { p1lq: pt('base', 0), p2ef: pt('base', 1), p3fg: pt('base', 2), p1ok: pt('base', 0) },
    props: {},
    scene(i, done) { const st = this.steps[i] || {}; $('#scene').setAttribute('data-st', (done && st.stDone) || st.st || 'base'); },
    final() { $('#scene').setAttribute('data-st', 'base'); roShow('Ciclo normal no P-h \u2713'); },
    steps: [
      { t: 'Compressor batendo', st: 'base', stDone: 'lq', q: 'Chiller com R-134a. Suc\u00e7\u00e3o a 36 psi (5 \u00b0C de satura\u00e7\u00e3o) e tubo de suc\u00e7\u00e3o tamb\u00e9m a 5 \u00b0C. O cabe\u00e7ote do compressor est\u00e1 suando frio e fazendo barulho. Onde cai o ponto 1 no P-h?',
        tools: [good('Dentro da curva de saturação, na mistura', 'meter'), bad('Sobre a curva de vapor, com superaquecimento normal', 'Com SH = 0 K n\u00e3o tem superaquecimento nenhum: o ponto n\u00e3o fica \u00e0 direita da curva.'), bad('Bem \u00e0 direita, vapor muito superaquecido', 'Isso seria SH alto. Aqui o tubo est\u00e1 na mesma temperatura da satura\u00e7\u00e3o.'), bad('\u00c0 esquerda da curva de saturação, l\u00edquido subresfriado', 'Na suc\u00e7\u00e3o n\u00e3o chega l\u00edquido subresfriado: a press\u00e3o \u00e9 de evapora\u00e7\u00e3o.')],
        game: [{ type: 'tap', ids: ['p1lq'], hint: 'Toque no ponto 1 do ciclo.', labels: { p1lq: 'SH = 0 K' } }], tip: 'Ponto 1 dentro da curva de saturação: est\u00e1 entrando l\u00edquido no compressor. Golpe de l\u00edquido!' },
      { t: 'Corrigir o golpe', st: 'lq', q: 'Golpe de l\u00edquido confirmado. Qual a a\u00e7\u00e3o certa?',
        tools: [good('Corrigir o retorno de l\u00edquido: bulbo, ajuste da v\u00e1lvula e fluxo de \u00e1gua no evaporador', 'plan'), bad('Completar fluido', 'Mais fluido piora o retorno de l\u00edquido.'), bad('Trocar o compressor e liberar', 'Sem corrigir a causa, o compressor novo quebra igual.'), bad('Subir o setpoint da \u00e1gua gelada', 'Disfar\u00e7a o sintoma, mas n\u00e3o corrige a v\u00e1lvula nem o fluxo.')],
        game: [], tip: 'Bulbo fixado e isolado, v\u00e1lvula ajustada: SH volta pra uns 6 K.' },
      { t: 'Descarga muito quente', st: 'base', stDone: 'ef', q: 'Outro chiller: SH 6 K, SC 5 K e press\u00f5es normais, mas a descarga est\u00e1 a 79 \u00b0C, quando o normal seria uns 58 \u00b0C. No P-h, a linha 1\u21922 ficou bem deitada pra direita. O que isso indica?',
        tools: [good('Compressor comprimindo mal: v\u00e1lvulas ou palhetas danificadas, desgaste interno', 'test'), bad('Condensador sujo', 'Condensador sujo subiria a press\u00e3o de alta, e ela est\u00e1 normal.'), bad('Excesso de fluido', 'Excesso daria SC alto e SH baixo.'), bad('Falta de fluido', 'Falta de fluido daria SH alto e SC baixo, e aqui est\u00e3o normais.')],
        game: [{ type: 'tap', ids: ['p2ef'], hint: 'Toque no ponto 2, a descarga.', labels: { p2ef: '79 \u00b0C' } }], tip: 'Mais energia pra mesma press\u00e3o: o compressor est\u00e1 perdendo efici\u00eancia. Confirme com teste de bombeamento e an\u00e1lise de \u00f3leo.' },
      { t: 'Ponto 3 fora do lugar', st: 'base', stDone: 'fg', q: 'Linha de l\u00edquido: 133 psi (40 \u00b0C de satura\u00e7\u00e3o) e tubo tamb\u00e9m a 40 \u00b0C, com bolhas no visor. Onde cai o ponto 3?',
        tools: [good('Dentro da curva de saturação: \u00e9 flash gas', 'meter'), bad('\u00c0 esquerda da curva de saturação, l\u00edquido subresfriado', 'Com SC = 0 n\u00e3o h\u00e1 subresfriamento.'), bad('\u00c0 direita, vapor superaquecido', 'Na sa\u00edda do condensador o fluido j\u00e1 condensou boa parte.'), bad('Em cima do ponto cr\u00edtico', 'O ponto cr\u00edtico fica muito acima da press\u00e3o de trabalho.')],
        game: [{ type: 'tap', ids: ['p3fg'], hint: 'Toque no ponto 3.', labels: { p3fg: 'SC = 0 K' } }], tip: 'Vapor no l\u00edquido antes da v\u00e1lvula: flash gas. A linha de baixa encurta e a capacidade cai.' },
      { t: 'O ciclo desceu', st: 'ff', q: 'Agora a suc\u00e7\u00e3o caiu pra 23 psi, SH 18 K e SC 1 K. No P-h o ciclo desceu e esticou pra direita. Qual o diagn\u00f3stico?',
        tools: [good('Falta de fluido', 'test'), bad('Excesso de fluido', 'Excesso subiria a press\u00e3o de alta e o SC.'), bad('V\u00e1lvula de expans\u00e3o aberta demais', 'V\u00e1lvula aberta demais derrubaria o SH, n\u00e3o subiria.'), bad('Golpe de l\u00edquido', 'Com SH 18 K n\u00e3o chega l\u00edquido no compressor.')],
        game: [], after: () => F12.final(), tip: 'Falta de fluido: achar o vazamento, consertar, v\u00e1cuo e carga pela balan\u00e7a.' },
    ],
  };


  // ---------- fases de resolu\u00e7\u00e3o de problemas (4 alternativas) ----------
  const Q4 = (t, q, ok, okIc, wrongs, game, tip, extra) => Object.assign({ t, q, sc: { on: true }, tools: [good(ok, okIc), ...wrongs.map(([n, w]) => bad(n, w))], game: game || [], tip }, extra || {});
  const F13 = chPhase({
    id: 'f13', name: 'Chiller n\u00e3o parte', desc: 'Sem alarme e sem partir: intertravamentos, fluxo, Δp e temporizador.', TP: XTP,
    final() { chScene({ on: true, cold: true }); roShow('Chiller rodando \u2713'); },
    steps: [
      Q4('Aguardando', 'O painel mostra \u201caguardando\u201d e os compressores n\u00e3o partem. N\u00e3o h\u00e1 alarme ativo. Primeiro passo?', 'Verificar os intertravamentos: fluxo de \u00e1gua, bomba e permiss\u00e3o de partida', 'panel',
        [['Trocar o contator do compressor', 'Sem comando de partida, o contator n\u00e3o \u00e9 o primeiro suspeito.'], ['Fazer jumper na partida', 'Nunca anule intertravamentos: eles protegem o chiller.'], ['Completar fluido', 'Sem alarme de baixa press\u00e3o n\u00e3o h\u00e1 ind\u00edcio de falta de fluido.']],
        [{ type: 'tap', ids: ['disp'], hint: 'Leia o painel.', labels: { disp: 'AGUARD. FLUXO' } }], 'O chiller est\u00e1 esperando confirma\u00e7\u00e3o de fluxo de \u00e1gua.', { sc: { on: true, fans: [0, 0, 0], alarm: 'AGUARDANDO' } }),
      Q4('Bomba ligada', '\u201cAguardando fluxo\u201d, mas a bomba de \u00e1gua gelada est\u00e1 ligada. O que conferir?', 'Fluxostato e press\u00e3o diferencial da \u00e1gua no evaporador', 'meter',
        [['Press\u00e3o de alta do circuito', 'O chiller nem partiu: a alta n\u00e3o diz nada agora.'], ['Ventiladores do condensador', 'N\u00e3o t\u00eam rela\u00e7\u00e3o com o fluxo de \u00e1gua gelada.'], ['N\u00edvel de \u00f3leo', 'N\u00e3o \u00e9 o que bloqueia a partida por fluxo.']],
        [{ type: 'tap', ids: ['evap'], hint: 'Me\u00e7a o Δp no evaporador.', labels: { evap: 'Δp baixo' } }], 'Δp abaixo do m\u00ednimo: pouca \u00e1gua passando.', { sc: { on: true, fans: [0, 0, 0], alarm: 'AGUARD. FLUXO' } }),
      Q4('Pouca \u00e1gua', 'Δp baixo no evaporador com a bomba girando normal. Mais prov\u00e1vel?', 'Filtro Y sujo ou v\u00e1lvula de bloqueio parcialmente fechada', 'eye',
        [['Excesso de fluido refrigerante', 'O fluido n\u00e3o muda o fluxo de \u00e1gua.'], ['Compressor queimado', 'O compressor n\u00e3o interfere no Δp de \u00e1gua.'], ['Rotor da bomba maior que o original', 'Rotor maior daria mais vaz\u00e3o, n\u00e3o menos.']],
        [], 'Filtro limpo e v\u00e1lvulas totalmente abertas: Δp normal.', { sc: { on: true, fans: [0, 0, 0], alarm: 'AGUARD. FLUXO' } }),
      Q4('Demora pra partir', 'Fluxo normal, mas o compressor s\u00f3 parte alguns minutos depois. Por qu\u00ea?', 'Temporizador anti-reciclagem protegendo o compressor', 'plan',
        [['Contator com defeito', 'Contator ruim n\u00e3o espera tempo certo pra fechar.'], ['Falta de fase', 'Falta de fase atuaria o rel\u00e9 e daria alarme.'], ['Excesso de fluido', 'N\u00e3o tem rela\u00e7\u00e3o com o tempo de partida.']],
        [], 'O temporizador limita partidas por hora pra n\u00e3o aquecer o motor.', { sc: { on: true } }),
      Q4('Liberar', 'Chiller rodando. Antes de liberar, o que conferir?', 'Δp, temperaturas de entrada e sa\u00edda da \u00e1gua e corrente', 'meter',
        [['S\u00f3 se o painel est\u00e1 sem alarme', 'Sem medir voc\u00ea n\u00e3o sabe se est\u00e1 entregando a capacidade.'], ['S\u00f3 a press\u00e3o de alta', 'Uma leitura s\u00f3 n\u00e3o mostra o funcionamento.'], ['Nada, j\u00e1 partiu', 'Sempre confirme o funcionamento.']],
        [], 'Tudo normal. Chiller liberado!', { sc: { on: true }, after: () => F13.final(), scDone: { on: true, cold: true } }),
    ],
  });
  const F14 = chPhase({
    id: 'f14', name: '\u00c1gua fora do setpoint', desc: 'A \u00e1gua gelada n\u00e3o chega nos 7 \u00b0C. Carga t\u00e9rmica, fluxo ou limita\u00e7\u00e3o?', TP: XTP,
    final() { chScene({ on: true, cold: true }); roShow('Capacidade conferida \u2713'); },
    steps: [
      Q4('Reclama\u00e7\u00e3o de calor', 'Setpoint 7 \u00b0C, mas a \u00e1gua sai a 10 \u00b0C com todos os compressores ligados. Primeiro passo?', 'Medir entrada e sa\u00edda da \u00e1gua, SH, SC e press\u00f5es', 'meter',
        [['Baixar o setpoint pra 5 \u00b0C', 'Se o chiller n\u00e3o chega em 7 \u00b0C, n\u00e3o vai chegar em 5 \u00b0C.'], ['Completar fluido', 'Sem medir voc\u00ea pode sobrecarregar.'], ['Desligar metade dos fan coils', 'Isso esconde o problema sem diagnosticar.']],
        [{ type: 'tap', ids: ['suc', 'liq'], hint: 'Me\u00e7a SH e SC.', labels: { suc: 'SH 6 K', liq: 'SC 6 K' } }], 'Ciclo de refrigera\u00e7\u00e3o normal.', { sc: { on: true, alarm: 'SA\u00cdDA 10 \u00b0C' } }),
      Q4('\u00c1gua chegando quente', 'A \u00e1gua entra a 16 \u00b0C e sai a 10 \u00b0C (projeto: 12 \u2192 7 \u00b0C). Press\u00f5es, SH e SC normais. Diagn\u00f3stico?', 'Carga t\u00e9rmica do pr\u00e9dio acima da capacidade do chiller', 'test',
        [['Falta de fluido', 'SH e SC normais descartam falta de fluido.'], ['Condensador sujo', 'As press\u00f5es de alta est\u00e3o normais.'], ['Sensor de \u00e1gua com defeito', 'O term\u00f4metro confirmou as temperaturas.']],
        [], 'O chiller est\u00e1 entregando tudo que pode: falta capacidade ou sobra carga.', { sc: { on: true, alarm: 'SA\u00cdDA 10 \u00b0C' } }),
      Q4('Outro dia', 'Agora a \u00e1gua entra a 12 \u00b0C e sai a 10 \u00b0C, os compressores est\u00e3o em carga parcial e a corrente est\u00e1 baixa. Mais prov\u00e1vel?', 'Limite de corrente ou de capacidade ativo na configura\u00e7\u00e3o', 'panel',
        [['Carga t\u00e9rmica muito alta', 'Com carga alta o chiller estaria em carga total.'], ['Evaporador congelado', 'Daria alarme de anticongelamento e press\u00e3o baixa.'], ['Falta de \u00f3leo', 'Daria alarme de \u00f3leo.']],
        [{ type: 'tap', ids: ['disp'], hint: 'Confira a configura\u00e7\u00e3o no painel.', labels: { disp: 'LIMITE 60%' } }], 'Limite de demanda em 60%: o chiller n\u00e3o carrega.', { sc: { on: true, alarm: 'LIMITE 60%' } }),
      Q4('Evapora\u00e7\u00e3o baixa', 'Press\u00e3o de evapora\u00e7\u00e3o baixa, ΔT da \u00e1gua alto (12 \u2192 4 \u00b0C) e Δp do evaporador baixo. Causa?', 'Pouca vaz\u00e3o de \u00e1gua no evaporador', 'eye',
        [['Falta de fluido', 'Falta de fluido n\u00e3o derruba o Δp de \u00e1gua.'], ['Excesso de fluido', 'Subiria as press\u00f5es, n\u00e3o baixaria.'], ['Carga t\u00e9rmica alta', 'Carga alta subiria a evapora\u00e7\u00e3o.']],
        [], 'Pouca \u00e1gua passando: ΔT alto e risco de congelar.', { sc: { on: true, alarm: 'BAIXA EVAP.' } }),
      Q4('Confirmar a capacidade', 'Como calcular quanto o chiller est\u00e1 entregando?', 'Vaz\u00e3o de \u00e1gua \u00d7 ΔT da \u00e1gua', 'meter',
        [['S\u00f3 pela corrente do compressor', 'Corrente mostra consumo, n\u00e3o capacidade.'], ['S\u00f3 pela press\u00e3o de alta', 'Press\u00e3o n\u00e3o diz quanto calor sai da \u00e1gua.'], ['S\u00f3 pela temperatura de sa\u00edda', 'Sem vaz\u00e3o e ΔT n\u00e3o d\u00e1 pra calcular.']],
        [], 'Capacidade (kW) \u2248 1,16 \u00d7 vaz\u00e3o (m\u00b3/h) \u00d7 ΔT (\u00b0C).', { sc: { on: true }, after: () => F14.final(), scDone: { on: true, cold: true } }),
    ],
  });
  const XRTP = { cond: [78, 172], tor: [301, 150], pump: [180, 224], trat: [214, 262], fan: [301, 60] };
  const F15 = {
    id: 'f15', name: 'Condensa\u00e7\u00e3o alta (chiller a \u00e1gua)', desc: 'Alta press\u00e3o no chiller a \u00e1gua: torre, approach e incrusta\u00e7\u00e3o.', sky: false,
    get svg() { return ((window.XS && window.XS.XR) || '') + '<g id="prop"></g><g id="fx"></g><g id="tgs"></g>' + RO; },
    TP: XRTP, props: {},
    scene() { const sc = $('#scene'); sc.querySelectorAll('.dim').forEach((g) => g.classList.remove('dim')); const r = $('#lchipR'); if (r) r.parentNode.style.display = 'none'; },
    final() { roShow('Condensa\u00e7\u00e3o normal \u2713'); },
    steps: [
      Q4('Alta \u00e0 tarde', 'Chiller a \u00e1gua desarmando por alta press\u00e3o \u00e0 tarde. A \u00e1gua de condensa\u00e7\u00e3o chega a 34 \u00b0C (projeto 29,5 \u00b0C). Onde olhar primeiro?', 'Na torre: ventilador, distribui\u00e7\u00e3o de \u00e1gua e enchimento', 'eye',
        [['No evaporador', 'O problema \u00e9 a \u00e1gua de condensa\u00e7\u00e3o chegando quente.'], ['Na v\u00e1lvula de expans\u00e3o', 'Ela n\u00e3o esquenta a \u00e1gua de condensa\u00e7\u00e3o.'], ['Nos fan coils', 'Os fan coils est\u00e3o no circuito de \u00e1gua gelada.']],
        [{ type: 'tap', ids: ['fan', 'tor'], hint: 'Inspecione o ventilador e o enchimento.', labels: { fan: 'correia patinando', tor: 'enchimento sujo' } }], 'Correia patinando e enchimento sujo: a torre n\u00e3o resfria.'),
      Q4('Approach alto', 'Torre arrumada: a \u00e1gua chega a 29,5 \u00b0C, mas a condensa\u00e7\u00e3o continua alta. Approach do condensador 7 K (normal ~2 K). Diagn\u00f3stico?', 'Incrusta\u00e7\u00e3o nos tubos do condensador', 'test',
        [['Falta de fluido', 'Falta de fluido baixaria a press\u00e3o de alta.'], ['Torre ainda com problema', 'A \u00e1gua j\u00e1 chega na temperatura de projeto.'], ['Vaz\u00e3o de \u00e1gua alta demais', 'Mais vaz\u00e3o baixaria a condensa\u00e7\u00e3o.']],
        [{ type: 'tap', ids: ['cond'], hint: 'Confira o condensador.', labels: { cond: 'approach 7 K' } }], 'A \u00e1gua n\u00e3o consegue tirar o calor: tubos incrustados.'),
      Q4('Limpar', 'Como resolver a incrusta\u00e7\u00e3o?', 'Limpeza dos tubos (escova ou qu\u00edmica) e corrigir o tratamento de \u00e1gua', 'flush',
        [['Aumentar a reposi\u00e7\u00e3o de \u00e1gua', 'N\u00e3o remove o calc\u00e1rio que j\u00e1 est\u00e1 nos tubos.'], ['S\u00f3 trocar o biocida', 'Biocida combate microrganismos, n\u00e3o incrusta\u00e7\u00e3o.'], ['Baixar o setpoint da \u00e1gua gelada', 'Piora: o compressor trabalha mais.']],
        [], 'Tubos limpos, approach volta pra ~2 K.'),
      Q4('N\u00e3o deixar voltar', 'O que controlar pra incrusta\u00e7\u00e3o n\u00e3o voltar?', 'Condutividade, com purga e dosagem de anti-incrustante', 'plan',
        [['Fechar a purga pra economizar \u00e1gua', 'Sem purga os sais concentram e incrusta de novo.'], ['Usar s\u00f3 biocida', 'Biocida n\u00e3o segura sais.'], ['Mais reposi\u00e7\u00e3o com a purga fechada', 'Sem purga a concentra\u00e7\u00e3o continua subindo.']],
        [{ type: 'tap', ids: ['trat'], hint: 'Ajuste a dosagem e a purga.' }], 'Tratamento ajustado e condutividade sob controle.'),
      Q4('Liberar', 'Chiller rodando. O que conferir pra liberar?', 'Press\u00e3o de condensa\u00e7\u00e3o, approach e ΔT da \u00e1gua de condensa\u00e7\u00e3o', 'meter',
        [['S\u00f3 se parou de desarmar', 'Pode voltar a desarmar no pr\u00f3ximo dia quente.'], ['S\u00f3 a \u00e1gua gelada', 'O problema estava no lado da condensa\u00e7\u00e3o.'], ['S\u00f3 a corrente', 'N\u00e3o mostra se a troca de calor normalizou.']],
        [], 'Condensa\u00e7\u00e3o normal. Chiller liberado!', { after: () => F15.final() }),
    ],
  };

  // ---------- chamados emergenciais ----------
  const CALL = (who, msg, ok, wrongs) => Q4('\ud83d\udcde O telefone toca', who + ': \u201c' + msg + '\u201d. Voc\u00ea \u00e9 o supervisor. O que fazer?', ok, 'panel', wrongs, [], 'Chamado registrado e t\u00e9cnico a caminho.', { sc: { on: true, fans: [0, 0, 0], alarm: 'CHAMADO' } });
  const F16 = chPhase({
    id: 'f16', name: 'Emerg\u00eancia na farmac\u00eautica', desc: 'Sala de produ\u00e7\u00e3o esquentando e lote de medicamentos em risco. Chiller parado.', TP: XTP,
    final() { chScene({ on: true, cold: true }); roShow('Sala de produ\u00e7\u00e3o normalizada \u2713'); },
    steps: [
      CALL('Ind\u00fastria farmac\u00eautica', 'A sala de produ\u00e7\u00e3o passou de 25 \u00b0C e o lote pode ser perdido!', 'Registrar, entender a urg\u00eancia e mandar o t\u00e9cnico mais perto na hora', [['Agendar pra semana que vem', 'Lote de medicamento em risco \u00e9 emerg\u00eancia.'], ['Pedir pro cliente resetar o chiller', 'Resetar sem saber a causa pode queimar o compressor.'], ['Mandar o t\u00e9cnico sem anotar nada', 'Sem registro o t\u00e9cnico chega sem saber o que aconteceu.']]),
      Q4('No local', 'O painel mostra FALHA DE FASE e o rel\u00e9 est\u00e1 vermelho. Primeiro passo?', 'Medir a tens\u00e3o entre as fases', 'meter', [['Fazer jumper no rel\u00e9 pra ganhar tempo', 'O compressor queima rodando em duas fases.'], ['Trocar o compressor', 'O compressor n\u00e3o tem culpa da fase que caiu.'], ['Completar fluido', 'N\u00e3o tem rela\u00e7\u00e3o com falta de fase.']],
        [{ type: 'tap', ids: ['m1', 'm2', 'm3'], hint: 'Me\u00e7a as tr\u00eas tens\u00f5es.', labels: { m1: 'L1-L2 380 V', m2: 'L2-L3 0 V', m3: 'L1-L3 0 V' } }], 'Caiu a fase L3.', { sc: { on: true, fans: [0, 0, 0], alarm: 'FALHA FASE', rmf: 'red' } }),
      Q4('A sala n\u00e3o pode esperar', 'O conserto vai levar uma hora. O que fazer pela sala de produ\u00e7\u00e3o enquanto isso?', 'Acionar o chiller reserva e avisar o cliente do prazo', 'plan', [['Nada, s\u00f3 consertar r\u00e1pido', 'O cliente precisa de climatiza\u00e7\u00e3o e de informa\u00e7\u00e3o agora.'], ['Abrir as portas da sala', 'Sala limpa n\u00e3o pode ser aberta: contamina a produ\u00e7\u00e3o.'], ['Ligar ventiladores comuns', 'N\u00e3o controla temperatura nem umidade da sala.']],
        [], 'Reserva ligada, sala voltando ao normal.', { sc: { on: false, rmf: 'red' } }),
      Q4('A causa', 'Fus\u00edvel F3 aberto e borne escurecido no contator. O que fazer?', 'Refazer o terminal, reapertar e trocar o fus\u00edvel pelo mesmo valor', 'cutter', [['Trocar s\u00f3 o fus\u00edvel', 'Com o borne ruim, queima de novo.'], ['Colocar fus\u00edvel maior', 'Fus\u00edvel maior n\u00e3o protege o cabo nem o motor.'], ['Passar fita no borne', 'Fita n\u00e3o resolve mau contato.']],
        [{ type: 'tap', ids: ['b3', 'fu3'], hint: 'Refa\u00e7a o borne e troque o fus\u00edvel.' }], 'Conex\u00e3o refeita e fus\u00edvel novo.', { sc: { on: false, fuseOpen: true, burn: true, rmf: 'red' } }),
      Q4('Fechar o chamado', 'Chiller rodando. Como encerrar?', 'Medir tens\u00e3o e corrente, liberar e mandar relat\u00f3rio com causa e a\u00e7\u00e3o', 'meter', [['Ir embora sem falar com o cliente', 'O cliente precisa saber o que houve e o que foi feito.'], ['Desligar o chiller reserva sem conferir', 'Confirme o principal antes de voltar a reserva pro modo espera.'], ['S\u00f3 avisar por mensagem que acabou', 'Relat\u00f3rio com causa e a\u00e7\u00e3o \u00e9 obrigat\u00f3rio em cliente cr\u00edtico.']],
        [], 'Sala est\u00e1vel, relat\u00f3rio entregue. Cliente salvo!', { sc: { on: true }, after: () => F16.final(), scDone: { on: true, cold: true } }),
    ],
  });
  const F17 = chPhase({
    id: 'f17', name: 'Emerg\u00eancia no hospital', desc: 'Centro cir\u00fargico esquentando no meio de uma cirurgia. Chiller em baixa press\u00e3o.', TP: XTP,
    final() { chScene({ on: true, cold: true }); roShow('Centro cir\u00fargico climatizado \u2713'); },
    steps: [
      CALL('Hospital', 'O centro cir\u00fargico est\u00e1 esquentando e tem cirurgia acontecendo!', 'Prioridade m\u00e1xima: registrar e mandar o t\u00e9cnico imediatamente', [['Pedir pra ligar de novo amanh\u00e3', 'Centro cir\u00fargico \u00e9 o cliente mais cr\u00edtico que existe.'], ['Mandar desligar o chiller', 'Piora: a sala esquenta ainda mais.'], ['Esperar o fim da cirurgia', 'A temperatura da sala faz parte da seguran\u00e7a do paciente.']]),
      Q4('Baixa press\u00e3o', 'Alarme de BAIXA PRESS\u00c3O. O que medir?', 'Superaquecimento, subresfriamento e visor de l\u00edquido', 'meter', [['S\u00f3 a tens\u00e3o', 'Baixa press\u00e3o \u00e9 do circuito de refrigera\u00e7\u00e3o.'], ['S\u00f3 a press\u00e3o de alta', 'Precisa de SH, SC e visor pra fechar o diagn\u00f3stico.'], ['Nada, completar fluido direto', 'Sem achar o vazamento ele volta.']],
        [{ type: 'tap', ids: ['suc', 'liq', 'visor'], hint: 'Me\u00e7a SH, SC e olhe o visor.', labels: { suc: 'SH 15 K', liq: 'SC 1 K', visor: 'bolhas' } }], 'SH alto, SC baixo e bolhas: falta de fluido.', { sc: { on: true, alarm: 'BAIXA PRESS\u00c3O' } }),
      Q4('Onde vaza?', 'Espuma nas v\u00e1lvulas de servi\u00e7o: bolhas na Schrader. A\u00e7\u00e3o r\u00e1pida e correta?', 'Apertar o n\u00facleo com a chave certa, recolocar a tampa e acertar a carga', 'cutter', [['Soldar a Schrader com o sistema carregado', 'Soldar com fluido no sistema \u00e9 perigoso.'], ['Deixar sem tampa', 'A tampa \u00e9 a segunda veda\u00e7\u00e3o.'], ['Completar e ir embora', 'O vazamento continua.']],
        [{ type: 'tap', ids: ['visor'], hint: 'Confira o visor depois do reparo.', labels: { visor: 'sem bolhas' } }], 'Vazamento estancado, carga ajustada.', { sc: { on: true, alarm: 'BAIXA PRESS\u00c3O' } }),
      Q4('O centro cir\u00fargico', 'Enquanto o chiller se recupera, o que mais combinar com o hospital?', 'Manter a equipe do hospital informada e acompanhar a temperatura da sala', 'plan', [['Nada, o problema \u00e9 s\u00f3 do chiller', 'Em hospital a comunica\u00e7\u00e3o faz parte do servi\u00e7o.'], ['Desligar os outros fan coils sem avisar', 'Mexer em outros ambientes sem combinar pode causar outro problema.'], ['Abrir a porta da sala', 'Centro cir\u00fargico n\u00e3o pode ser aberto: risco de contamina\u00e7\u00e3o.']],
        [], 'Temperatura voltando ao normal e equipe informada.', { sc: { on: true } }),
      Q4('Fechar o chamado', 'Como encerrar o atendimento?', 'Conferir SH e SC, temperatura da sala e mandar relat\u00f3rio', 'meter', [['S\u00f3 ver se o alarme sumiu', 'Confirme o funcionamento com as medi\u00e7\u00f5es.'], ['Programar a revis\u00e3o pra daqui a um ano', 'Cliente cr\u00edtico pede retorno e acompanhamento logo.'], ['Encerrar sem relat\u00f3rio', 'Hospital precisa de registro do servi\u00e7o.']],
        [], 'Centro cir\u00fargico climatizado. Atendimento conclu\u00eddo!', { sc: { on: true }, after: () => F17.final(), scDone: { on: true, cold: true } }),
    ],
  });
  const F18 = chPhase({
    id: 'f18', name: 'Emerg\u00eancia no data center', desc: 'Servidores esquentando. Falha de fluxo de \u00e1gua gelada no chiller.', TP: XTP,
    final() { chScene({ on: true, cold: true }); roShow('Data center resfriado \u2713'); },
    steps: [
      CALL('Data center', 'A sala de servidores j\u00e1 est\u00e1 a 30 \u00b0C e os equipamentos v\u00e3o desligar!', 'Registrar, mandar o t\u00e9cnico e orientar o cliente a verificar o chiller reserva', [['Mandar o cliente desligar os servidores', 'Isso \u00e9 decis\u00e3o do cliente, n\u00e3o resolve a climatiza\u00e7\u00e3o.'], ['Agendar visita', 'Data center parado \u00e9 preju\u00edzo por minuto.'], ['Pedir pra jumpear o fluxostato', 'Nunca: o evaporador pode congelar e romper.']]),
      Q4('Falha de fluxo', 'Painel: FALHA DE FLUXO. A bomba principal de \u00e1gua gelada est\u00e1 parada. Primeiro passo?', 'Passar pra bomba reserva e depois ver o que desarmou a principal', 'flush', [['Jumper no fluxostato', 'Sem fluxo o evaporador congela.'], ['Trocar o compressor', 'O compressor est\u00e1 parado por prote\u00e7\u00e3o, n\u00e3o tem defeito.'], ['Resetar a bomba v\u00e1rias vezes', 'Pode queimar o motor da bomba.']],
        [{ type: 'tap', ids: ['disp'], hint: 'Confira o painel.', labels: { disp: 'FLUXO OK (reserva)' } }], 'Bomba reserva rodando, fluxo de volta.', { sc: { on: true, fans: [0, 0, 0], alarm: 'FALHA FLUXO' } }),
      Q4('Por que parou?', 'O rel\u00e9 t\u00e9rmico da bomba principal desarmou e a corrente estava 25% acima da nominal. Causa prov\u00e1vel?', 'Problema mec\u00e2nico: rolamento ou desalinhamento', 'meter', [['Falta de fluido no chiller', 'N\u00e3o tem rela\u00e7\u00e3o com a bomba de \u00e1gua.'], ['Filtro secador entupido', '\u00c9 do circuito de refrigera\u00e7\u00e3o.'], ['Setpoint baixo', 'Setpoint n\u00e3o aumenta a corrente da bomba.']],
        [], 'Rolamento com ru\u00eddo e vibra\u00e7\u00e3o: troca programada.', { sc: { on: true } }),
      Q4('Proteger o cliente', 'Enquanto a bomba principal est\u00e1 em manuten\u00e7\u00e3o, o que garantir?', 'Que a reserva fica monitorada e o cliente sabe que est\u00e1 sem redund\u00e2ncia', 'plan', [['Nada, a reserva d\u00e1 conta', 'Se a reserva falhar, o data center para de novo.'], ['Desligar o alarme de fluxo', 'Nunca desative a prote\u00e7\u00e3o.'], ['Rodar a reserva no m\u00e1ximo', 'A vaz\u00e3o tem que ser a de projeto.']],
        [], 'Cliente ciente e reserva monitorada.', { sc: { on: true } }),
      Q4('Fechar o chamado', 'Como encerrar?', 'Conferir \u0394p, temperaturas da \u00e1gua e da sala, e relat\u00f3rio com o plano de troca', 'meter', [['S\u00f3 ver se o chiller partiu', 'Confirme a temperatura da sala de servidores.'], ['Esquecer a bomba principal', 'Sem redund\u00e2ncia o risco continua.'], ['Encerrar sem relat\u00f3rio', 'Data center exige registro.']],
        [], 'Sala de servidores resfriada. Miss\u00e3o cumprida!', { sc: { on: true }, after: () => F18.final(), scDone: { on: true, cold: true } }),
    ],
  });

  // ---------- novos problemas (N\u00edvel 4) ----------
  const F19 = Object.assign({}, F15, { id: 'f19', name: 'Torre com problema', desc: '\u00c1gua de condensa\u00e7\u00e3o quente: bicos, n\u00edvel da bacia, tratamento e ventilador da torre.',
    TP: Object.assign({}, XRTP, { rep: [354, 208] }), final() { roShow('Torre normalizada \u2713'); },
    steps: [
      Q4('\u00c1gua quente', 'A \u00e1gua de condensa\u00e7\u00e3o volta da torre quente, mas o ventilador est\u00e1 girando normal. O que inspecionar?', 'Distribui\u00e7\u00e3o de \u00e1gua: bicos e enchimento', 'eye', [['O evaporador do chiller', 'O problema est\u00e1 na torre, n\u00e3o no evaporador.'], ['A v\u00e1lvula de expans\u00e3o', 'N\u00e3o influencia a \u00e1gua da torre.'], ['Os fan coils', 'Ficam no circuito de \u00e1gua gelada.']],
        [{ type: 'tap', ids: ['tor'], hint: 'Inspecione os bicos e o enchimento.', labels: { tor: 'bicos entupidos' } }], 'Bicos entupidos: a \u00e1gua n\u00e3o se espalha pelo enchimento.'),
      Q4('N\u00edvel baixo', 'A bacia est\u00e1 com o n\u00edvel baixo e a bomba de condensa\u00e7\u00e3o faz barulho de pedrinhas. Causa?', 'Boia de reposi\u00e7\u00e3o travada: n\u00edvel baixo faz a bomba cavitar', 'eye', [['Excesso de \u00e1gua na torre', 'O n\u00edvel est\u00e1 baixo, n\u00e3o alto.'], ['Ventilador invertido', 'N\u00e3o explica o n\u00edvel baixo.'], ['Falta de fluido no chiller', 'Fluido n\u00e3o tem rela\u00e7\u00e3o com a bacia.']],
        [{ type: 'tap', ids: ['rep'], hint: 'Confira a boia de reposi\u00e7\u00e3o.', labels: { rep: 'boia travada' } }], 'Boia destravada, n\u00edvel normal.'),
      Q4('\u00c1gua verde', 'A \u00e1gua da bacia est\u00e1 verde e com lodo. O que est\u00e1 falhando?', 'O tratamento: falta biocida e limpeza peri\u00f3dica', 'test', [['Excesso de anti-incrustante', 'Lodo e alga v\u00eam de microrganismos.'], ['Purga aberta demais', 'Purga n\u00e3o causa alga.'], ['\u00c1gua de reposi\u00e7\u00e3o fria', 'Temperatura da reposi\u00e7\u00e3o n\u00e3o causa lodo.']],
        [{ type: 'tap', ids: ['trat'], hint: 'Ajuste a dosagem.' }], 'Limpeza feita e biocida dosado. Aten\u00e7\u00e3o \u00e0 legionela!'),
      Q4('Vibra\u00e7\u00e3o', 'O ventilador da torre come\u00e7ou a vibrar forte. O que fazer?', 'Parar e verificar h\u00e9lice, balanceamento e rolamentos', 'meter', [['Aumentar a velocidade', 'Vibra\u00e7\u00e3o piora com mais rota\u00e7\u00e3o.'], ['Deixar rodando at\u00e9 a preventiva', 'Pode soltar a h\u00e9lice e destruir a torre.'], ['Apertar s\u00f3 a correia', 'Correia n\u00e3o causa vibra\u00e7\u00e3o forte na h\u00e9lice.']],
        [{ type: 'tap', ids: ['fan'], hint: 'Inspecione o ventilador.', labels: { fan: 'p\u00e1 desbalanceada' } }], 'H\u00e9lice balanceada, vibra\u00e7\u00e3o normal.'),
      Q4('Liberar', 'Torre arrumada. O que conferir?', 'Approach da torre, temperatura da \u00e1gua e press\u00e3o de condensa\u00e7\u00e3o do chiller', 'meter', [['S\u00f3 se a \u00e1gua est\u00e1 limpa', 'Confirme a troca de calor.'], ['S\u00f3 a corrente do ventilador', 'N\u00e3o mostra o resultado no chiller.'], ['Nada', 'Sempre confirme.']],
        [], 'Torre e chiller normais!', { after: () => F19.final() }),
    ] });
  const F20 = chPhase({
    id: 'f20', name: 'Pressostato com defeito', desc: 'Chiller desarma por alta, mas o man\u00f4metro mostra press\u00e3o normal.', TP: XTP,
    final() { chScene({ on: true, cold: true }); roShow('Pressostato novo \u2713'); },
    steps: [
      Q4('Desarme estranho', 'O chiller desarma por ALTA PRESS\u00c3O, mas o man\u00f4metro na descarga mostra press\u00e3o normal pra condensa\u00e7\u00e3o de 40 \u00b0C. Primeiro passo?', 'Comparar a press\u00e3o real com o ponto de desarme do pressostato', 'meter', [['Limpar o condensador', 'A press\u00e3o real est\u00e1 normal.'], ['Recolher fluido', 'N\u00e3o h\u00e1 excesso: a press\u00e3o est\u00e1 normal.'], ['Fazer jumper no pressostato', 'Nunca: \u00e9 a prote\u00e7\u00e3o contra explos\u00e3o e queima.']],
        [{ type: 'tap', ids: ['disp', 'rmf'], hint: 'Leia o painel e o pressostato.', labels: { disp: 'ALTA PRESS\u00c3O', rmf: 'abre muito antes do ajuste' } }], 'Ele abre bem abaixo do ponto ajustado.', { sc: { on: true, fans: [0, 0, 0], alarm: 'ALTA PRESS\u00c3O' } }),
      Q4('A causa', 'Press\u00e3o real normal e o pressostato abrindo antes da hora. O que \u00e9?', 'Pressostato desregulado, com defeito ou com problema no tubo de liga\u00e7\u00e3o', 'test', [['Condensador sujo', 'A press\u00e3o medida est\u00e1 normal.'], ['Excesso de fluido', 'Daria press\u00e3o alta de verdade.'], ['Falta de fluido', 'Daria alarme de baixa.']],
        [], 'O problema \u00e9 o pressostato, n\u00e3o o circuito.', { sc: { on: true, fans: [0, 0, 0], alarm: 'ALTA PRESS\u00c3O' } }),
      Q4('Testar', 'Como confirmar o defeito com seguran\u00e7a?', 'Desligar, testar a continuidade do contato e conferir o ajuste com man\u00f4metro padr\u00e3o', 'meter', [['Ligar sem o pressostato pra ver', 'Rodar sem prote\u00e7\u00e3o \u00e9 proibido.'], ['Bater no pressostato', 'N\u00e3o \u00e9 teste.'], ['Trocar o compressor', 'O compressor est\u00e1 bom.']],
        [], 'Contato abrindo fora do ajuste: pressostato com defeito.', { sc: { on: false } }),
      Q4('Resolver', 'Qual a solu\u00e7\u00e3o certa?', 'Trocar pelo pressostato do modelo e ajuste do fabricante', 'cutter', [['Subir o ajuste acima do limite', 'Perde a prote\u00e7\u00e3o do equipamento.'], ['Deixar jumpeado at\u00e9 chegar a pe\u00e7a', 'Nunca opere sem prote\u00e7\u00e3o de alta.'], ['Trocar por qualquer pressostato', 'Tem que ser o ajuste certo do equipamento.']],
        [], 'Pressostato correto instalado.', { sc: { on: false } }),
      Q4('Liberar', 'Antes de liberar?', 'Conferir que o pressostato desarma no ponto certo e registrar no relat\u00f3rio', 'meter', [['S\u00f3 ligar', 'Teste a prote\u00e7\u00e3o.'], ['Desligar o alarme no painel', 'Nunca desative prote\u00e7\u00e3o.'], ['Liberar sem relat\u00f3rio', 'Registre a troca.']],
        [], 'Prote\u00e7\u00e3o testada. Chiller liberado!', { sc: { on: true }, after: () => F20.final(), scDone: { on: true, cold: true } }),
    ],
  });
  const F21 = chPhase({
    id: 'f21', name: 'Sensor descalibrado', desc: 'Painel mostra uma temperatura e o term\u00f4metro mostra outra. Chiller desarmando \u00e0 toa.', TP: XTP,
    final() { chScene({ on: true, cold: true }); roShow('Sensor novo \u2713'); },
    steps: [
      Q4('Leituras diferentes', 'O painel mostra a \u00e1gua gelada saindo a 2 \u00b0C e desarma por ANTICONGELAMENTO. Mas a \u00e1gua est\u00e1 normal pelo cliente. Primeiro passo?', 'Medir a temperatura da \u00e1gua com term\u00f4metro calibrado', 'meter', [['Subir o setpoint', 'Esconde o problema.'], ['Desativar o anticongelamento', 'Nunca desative a prote\u00e7\u00e3o.'], ['Completar fluido', 'N\u00e3o h\u00e1 ind\u00edcio de falta de fluido.']],
        [{ type: 'tap', ids: ['disp', 'evap'], hint: 'Compare o painel com o term\u00f4metro.', labels: { disp: 'painel 2 \u00b0C', evap: 'term\u00f4metro 7 \u00b0C' } }], 'Diferen\u00e7a de 5 \u00b0C entre o painel e a medi\u00e7\u00e3o.', { sc: { on: true, fans: [0, 0, 0], alarm: 'ANTICONGEL.' } }),
      Q4('A causa', 'Term\u00f4metro mostra 7 \u00b0C e o painel 2 \u00b0C. Causa prov\u00e1vel?', 'Sensor de temperatura descalibrado ou com mau contato', 'test', [['Pouco fluxo de \u00e1gua', 'A temperatura real est\u00e1 normal.'], ['Falta de fluido', 'O ciclo est\u00e1 normal.'], ['Setpoint baixo', 'O setpoint n\u00e3o muda a leitura do sensor.']],
        [], 'A leitura errada vem do sensor.', { sc: { on: true, fans: [0, 0, 0], alarm: 'ANTICONGEL.' } }),
      Q4('Testar', 'Como confirmar?', 'Medir a resist\u00eancia do sensor e comparar com a tabela do fabricante', 'meter', [['Trocar o controlador', 'Teste o sensor antes.'], ['Esquentar o sensor com isqueiro', 'Pode danificar e n\u00e3o \u00e9 teste.'], ['Medir a tens\u00e3o da rede', 'N\u00e3o diz nada do sensor.']],
        [], 'Resist\u00eancia fora da tabela: sensor ruim.', { sc: { on: false } }),
      Q4('Resolver', 'Qual a solu\u00e7\u00e3o?', 'Trocar o sensor e conferir fia\u00e7\u00e3o e borne', 'cutter', [['Compensar com offset no painel', 'O sensor continua ruim e pode piorar.'], ['Deixar o anticongelamento desligado', 'Risco de congelar e romper o evaporador.'], ['Fazer jumper', 'Sem prote\u00e7\u00e3o nunca.']],
        [], 'Sensor novo instalado.', { sc: { on: false } }),
      Q4('Liberar', 'Antes de liberar?', 'Comparar painel e term\u00f4metro de novo e acompanhar o funcionamento', 'meter', [['Liberar direto', 'Confirme a leitura.'], ['S\u00f3 resetar o alarme', 'Confirme a causa resolvida.'], ['Mudar o setpoint', 'N\u00e3o \u00e9 necess\u00e1rio.']],
        [], 'Leituras iguais. Chiller liberado!', { sc: { on: true }, after: () => F21.final(), scDone: { on: true, cold: true } }),
    ],
  });

  // ---------- N\u00edvel 5: diagn\u00f3sticos livres fixos ----------
  const NM2 = Object.assign({}, NAMES, { ctt: 'Corrente do compressor', dsc: 'Temp. de descarga', evap: '\u00c1gua no evaporador', rmf: 'Pressostato de alta', b2: 'Sequ\u00eancia de fase no motor', inv: 'Inversor de frequ\u00eancia' });
  const XTP2 = Object.assign({}, XTP, { dsc: [124, 170], inv: [372, 226] });
  const N = 'normal';
  const BASE = { disp: 'sem alarme', suc: 'SH 6 K', liq: 'SC 6 K', visor: 'limpo', filt: 'sem diferen\u00e7a de temp.', coil: 'limpa', fn1: 'os 3 girando', m2: '380 V equilibrado', oilsg: 'n\u00edvel ok', ctt: 'normal', dsc: '75 \u00b0C (normal)', evap: '\u0394T 5 \u00b0C, \u0394p ok', rmf: 'ok', b2: 'sequ\u00eancia correta', inv: 'ok, sem falha' };
  const DX = [
    ['Escrit\u00f3rio', '\u00c1gua gelada saindo quente e o chiller desarma de vez em quando.', 'BAIXA PRESS\u00c3O', { disp: 'BAIXA PRESS\u00c3O', suc: 'SH 16 K', liq: 'SC 1 K', visor: 'muitas bolhas', ctt: 'abaixo do normal', dsc: '98 \u00b0C', evap: '\u0394T 2 \u00b0C' }, 'Falta de fluido por vazamento', ['Condensador sujo', 'Filtro secador entupido', 'Compressor queimado'], 'Achar o vazamento, consertar, v\u00e1cuo e carga pela balan\u00e7a', ['Completar e liberar', 'Trocar o filtro secador', 'Subir o setpoint']],
    ['Shopping', 'Chiller desarma \u00e0 tarde, nas horas mais quentes.', 'ALTA PRESS\u00c3O', { disp: 'ALTA PRESS\u00c3O', coil: 'MUITO SUJA', liq: 'SC 9 K', ctt: 'acima do normal', dsc: '102 \u00b0C' }, 'Condensador sujo', ['Excesso de fluido', 'Ventilador parado', 'Pressostato com defeito'], 'Limpar a serpentina com produto e lavadora', ['Recolher fluido', 'Trocar o pressostato', 'Aumentar o setpoint']],
    ['Hotel', 'Capacidade baixa e o tubo depois do filtro est\u00e1 suando frio.', 'BAIXA PRESS\u00c3O', { disp: 'BAIXA PRESS\u00c3O', suc: 'SH 14 K', liq: 'SC 12 K', visor: 'bolhas', filt: 'sa\u00edda 6 \u00b0C mais fria' }, 'Filtro secador entupido (restri\u00e7\u00e3o)', ['Falta de fluido', 'Excesso de fluido', 'V\u00e1lvula aberta demais'], 'Recolher, trocar o filtro secador, v\u00e1cuo e carga', ['Completar fluido', 'Abrir a v\u00e1lvula de expans\u00e3o', 'Limpar o condensador']],
    ['Escola', 'Depois de uma carga feita \u201cno olho\u201d, o chiller passou a desarmar.', 'ALTA PRESS\u00c3O', { disp: 'ALTA PRESS\u00c3O', suc: 'SH 2 K', liq: 'SC 15 K', visor: 'cheio, sem bolhas', ctt: 'acima do normal' }, 'Excesso de fluido (sobrecarga)', ['Condensador sujo', 'Filtro entupido', 'Ar no sistema'], 'Recolher o excesso e acertar a carga pela balan\u00e7a', ['Lavar o condensador', 'Trocar a v\u00e1lvula de expans\u00e3o', 'Trocar o pressostato']],
    ['Supermercado', 'Alta press\u00e3o constante, mesmo de manh\u00e3, com serpentina limpa.', 'ALTA PRESS\u00c3O', { disp: 'ALTA PRESS\u00c3O', fn1: '1 dos 3 PARADO', liq: 'SC 8 K', ctt: 'acima do normal', dsc: '96 \u00b0C' }, 'Ventilador do condensador parado', ['Condensador sujo', 'Excesso de fluido', 'Falta de fluido'], 'Diagnosticar e trocar o motor do ventilador, conferindo o sentido de giro', ['Lavar a serpentina', 'Recolher fluido', 'Trocar o compressor']],
    ['Cl\u00ednica', 'Compressor fazendo barulho e o cabe\u00e7ote suando frio.', 'sem alarme', { suc: 'SH 1 K', oilsg: 'espumando', dsc: '55 \u00b0C (baixa)', ctt: 'oscilando' }, 'Retorno de l\u00edquido: v\u00e1lvula aberta demais ou bulbo solto', ['Falta de fluido', 'Filtro entupido', 'Compressor queimado'], 'Fixar e isolar o bulbo e ajustar o superaquecimento', ['Completar fluido', 'Trocar o compressor', 'Fechar o registro de \u00e1gua']],
    ['Ind\u00fastria', 'Chiller desarma por anticongelamento e a \u00e1gua sai muito fria.', 'ANTICONGEL.', { disp: 'ANTICONGEL.', evap: '\u0394p BAIXO, \u0394T 9 \u00b0C', suc: 'SH 4 K, satura\u00e7\u00e3o \u22121 \u00b0C' }, 'Pouco fluxo de \u00e1gua no evaporador', ['Falta de fluido', 'Sensor descalibrado', 'Excesso de fluido'], 'Limpar o filtro Y e conferir v\u00e1lvulas e bomba', ['Completar fluido', 'Desativar o anticongelamento', 'Baixar o setpoint']],
    ['Pr\u00e9dio comercial', 'Depois de um reparo, a alta ficou mais alta que o normal.', 'ALTA PRESS\u00c3O', { disp: 'ALTA PRESS\u00c3O', liq: 'SC 3 K', visor: 'limpo', coil: 'limpa', dsc: '94 \u00b0C', rmf: 'ok, abre no ajuste' }, 'Ar (incondens\u00e1veis) no sistema', ['Excesso de fluido', 'Condensador sujo', 'Pressostato com defeito'], 'Recolher, fazer v\u00e1cuo e carga nova pela balan\u00e7a', ['Lavar o condensador', 'Trocar o pressostato', 'Completar fluido']],
    ['Universidade', 'Capacidade baixa e descarga muito quente com press\u00f5es normais.', 'CAPAC. BAIXA', { disp: 'CAPAC. BAIXA', dsc: '108 \u00b0C', ctt: 'abaixo do normal', oilsg: 'escuro' }, 'Compressor com baixa efici\u00eancia (desgaste ou v\u00e1lvulas)', ['Falta de fluido', 'Condensador sujo', 'Excesso de fluido'], 'Teste de bombeamento e an\u00e1lise de \u00f3leo; programar reparo ou troca do compressor', ['Completar fluido', 'Lavar o condensador', 'Trocar o filtro secador']],
    ['Restaurante', 'Compressor desarma pelo t\u00e9rmico depois de alguns minutos.', 'SOBRECARGA', { disp: 'SOBRECARGA', m2: '365 / 380 / 396 V', ctt: 'correntes desiguais' }, 'Tens\u00e3o desequilibrada na alimenta\u00e7\u00e3o', ['Compressor queimado', 'Condensador sujo', 'Falta de fluido'], 'Corrigir a alimenta\u00e7\u00e3o com a concession\u00e1ria ou o eletricista e reapertar conex\u00f5es', ['Aumentar o rel\u00e9 t\u00e9rmico', 'Trocar o compressor', 'Recolher fluido']],
    ['Academia', 'Desarma por alta, mas o man\u00f4metro marca press\u00e3o normal.', 'ALTA PRESS\u00c3O', { disp: 'ALTA PRESS\u00c3O', rmf: 'abre antes do ajuste', liq: 'SC 6 K', dsc: '75 \u00b0C (normal)' }, 'Pressostato de alta com defeito', ['Condensador sujo', 'Excesso de fluido', 'Ar no sistema'], 'Testar e trocar o pressostato pelo modelo do fabricante', ['Lavar o condensador', 'Jumpear o pressostato', 'Recolher fluido']],
    ['Teatro', 'Compressor n\u00e3o parte: faz um zumbido e o painel mostra falha de partida.', 'FALHA PARTIDA', { disp: 'FALHA PARTIDA', ctt: 'contatos queimados', m2: '380 V na entrada, 340 V na sa\u00edda do contator' }, 'Contator com contatos gastos', ['Compressor queimado', 'Falta de fluido', 'Pressostato com defeito'], 'Trocar o contator e reapertar as conex\u00f5es', ['Trocar o compressor', 'Fazer jumper no contator', 'Completar fluido']],
    ['Ind\u00fastria aliment\u00edcia', 'Chiller parafuso: depois da ret\u00edfica do compressor, ele faz barulho forte na partida e a corrente passa da nominal. Software e configura\u00e7\u00e3o j\u00e1 foram conferidos e est\u00e3o ok.', 'sem alarme', { disp: 'sem alarme \u00b7 software ok', ctt: '130% da nominal na partida', suc: 'press\u00f5es quase n\u00e3o se separam', liq: 'SC baixo, alta n\u00e3o sobe', dsc: 'n\u00e3o esquenta', m2: '380 V equilibrado, rede ok', rmf: 'ok', b2: 'INVERTIDA na liga\u00e7\u00e3o do motor ap\u00f3s a ret\u00edfica', oilsg: 'n\u00edvel ok' }, 'Fases invertidas na liga\u00e7\u00e3o do motor do compressor (girando ao contr\u00e1rio)', ['Compressor com defeito da ret\u00edfica', 'Erro de software ou configura\u00e7\u00e3o', 'Falta de fluido'], 'Desligar, travar e inverter duas fases na liga\u00e7\u00e3o do motor, conferindo o sentido de giro com sequenc\u00edmetro', ['Mandar o compressor de volta pra ret\u00edfica', 'Reinstalar o software', 'Completar fluido']],
    ['Hospital', 'Chiller parafuso com inversor n\u00e3o funciona: n\u00e3o parte e o painel mostra falha.', 'FALHA INVERSOR', { disp: 'FALHA INVERSOR / sem comunica\u00e7\u00e3o', inv: 'display apagado, cheiro de queimado, placa torrada', m2: '380 V na entrada do inversor', ctt: 'sem corrente no compressor', b2: 'sem tens\u00e3o na sa\u00edda do inversor', suc: 'parado, press\u00f5es equalizadas', liq: 'parado', dsc: 'frio (parado)' }, 'Inversor de frequ\u00eancia danificado (placa queimada)', ['Compressor queimado', 'Falta de fase na alimenta\u00e7\u00e3o', 'Contator gasto'], 'Desligar e travar, confirmar entrada e sa\u00edda, trocar ou reparar o inversor e investigar a causa (surto, calor, umidade no painel)', ['Trocar o compressor', 'Fazer jumper passando direto pelo inversor', 'Resetar o painel v\u00e1rias vezes']],
  ];
  const DXP = DX.map(([who, sym, alarm, read, ok, bads, act, badA], i) => {
    const r = Object.assign({}, BASE, read), sc = { on: true, alarm: alarm === 'sem alarme' ? undefined : alarm };
    const F = chPhase({
      id: 'dx' + (i + 1), name: 'Caso ' + (i + 1) + ' \u00b7 ' + who, desc: sym, TP: XTP2,
      final() { chScene({ on: true, cold: true }); roShow('Caso resolvido \u2713'); },
      steps: [
        { t: 'Chamado: ' + who, q: 'Sintoma: ' + sym + ' Me\u00e7a pelo menos 3 pontos antes de dar o diagn\u00f3stico.', sc, tools: [good('Medir antes de mexer', 'meter'), bad('Chutar a pe\u00e7a e trocar', 'Diagn\u00f3stico se faz medindo.')], game: [{ type: 'diag', ids: Object.keys(NM2), names: NM2, read: r, hint: 'Toque nos pontos que quer medir. Sem dicas!' }], tip: 'Medi\u00e7\u00f5es feitas. Hora de decidir.' },
        { t: 'Diagn\u00f3stico', q: 'Com base nas medi\u00e7\u00f5es, qual \u00e9 o defeito?', sc, tools: [good(ok, 'test'), ...bads.map((b) => bad(b, 'As medi\u00e7\u00f5es n\u00e3o batem com isso. Reveja o que voc\u00ea mediu.'))], game: [], tip: 'Diagn\u00f3stico certo: ' + ok + '.' },
        { t: 'A\u00e7\u00e3o', q: 'Qual o procedimento correto?', sc, tools: [good(act, 'plan'), ...badA.map((b) => bad(b, 'N\u00e3o resolve a causa.'))], game: [], after: () => F.final(), scDone: { on: true, cold: true }, tip: 'Problema resolvido de verdade!' },
      ],
    });
    return F;
  });

  return [F7, F8, F9, F10, F11, F12, F13, F14, F15, F16, F17, F18, F19, F20, F21, ...DXP];
};
