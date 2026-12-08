// Gera o HTML da LP "lista de espera" da Luma Chat.
// Texto: copy v2 (2026-12-08). Imagens do produto: mockups em HTML/CSS com dados fictícios
// (trocáveis por capturas reais da conta demo, ver README).
// Modo independente: links absolutos para a plataforma. Modo embutido (build com EMBED_DIR): links relativos
// (APP_ORIGIN vazio) e imagens em caminho absoluto (ASSETS_PATH), pois a página é servida em /lp sem barra final.
const APP = process.env.APP_ORIGIN ?? 'https://lumachat-crm.vercel.app';
const AS = process.env.ASSETS_PATH || './assets';
export const APP_URL = APP + '/login';
const CTA_TEXT = 'Quero entrar na lista de espera';
const MICRO = 'Deixe seus dados e avisamos quando o acesso for liberado.';

const cta = (p, c = '') => `<a class="btn${c ? ' ' + c : ''}" href="${APP_URL}" data-cta="${p}">${CTA_TEXT}</a>`;
const ctaBlock = (p, { micro = false, c = '', cls = '' } = {}) =>
  `<div class="cw ${cls}">${cta(p, c)}${micro ? `<small>${MICRO}</small>` : ''}</div>`;

const P = {
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18M10.5 14a1.7 1.7 0 1 1 2.4 1.5c-.6.3-.9.7-.9 1.3M12 19h.01"/>',
  mega: '<path d="M3 11v2a1 1 0 0 0 1 1h3l8 4V6L7 10H4a1 1 0 0 0-1 1z"/><path d="M18.5 9a4 4 0 0 1 0 6"/>',
  win: '<rect x="3" y="3" width="13" height="9" rx="2"/><rect x="8" y="8" width="13" height="9" rx="2"/><path d="M13 21h8"/>',
  hour: '<path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9"/>',
  chart: '<path d="M3 20h18M6 16v-3M11 16V9M16 16v-4"/><circle cx="18" cy="6" r="3"/><path d="m20.2 8.2 1.8 1.8"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  sync: '<path d="M20 11a8 8 0 0 0-14-4M4 4v4h4M4 13a8 8 0 0 0 14 4M20 20v-4h-4"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  kan: '<rect x="3" y="4" width="5" height="16" rx="1.5"/><rect x="10" y="4" width="5" height="10" rx="1.5"/><rect x="17" y="4" width="4" height="13" rx="1.5"/>',
  grid: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16M15 4v16"/>',
};
const ic = (n) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${P[n]}</svg>`;
const ck = ic('check');

const money = (n) => 'R$ ' + n.toLocaleString('pt-BR');
const kcol = (name, items) => {
  const sum = items.reduce((s, i) => s + i[0], 0);
  const cards = items
    .map(([v, n, f]) => {
      if (f === 'ghost') return `<div class="k ghost"><b>${n}</b><span>${money(v)}</span></div>`;
      if (n) return `<div class="k${f === 'hot' ? ' hot a' : ''}"${f === 'hot' ? ' style="--t:2.5s"' : ''}><b>${n}</b><span>${money(v)}</span></div>`;
      return `<div class="k"><i class="sk m"></i><span>${money(v)}</span></div>`;
    })
    .join('');
  return `<div class="col"><h4>${name}<small>${items.length} · ${money(sum)}</small></h4>${cards}</div>`;
};
const bar = '<div class="bar"><i></i><i></i><i></i></div>';

const mk = (alt, vars, inner, cls = 'lv') =>
  `<figure class="mk ${cls}" role="img" aria-label="${alt}" style="${vars}"><div class="mk-in">${inner}</div></figure>`;
const an = (x, y, t, st = '') => `<div class="an" style="left:${+(x / 0.82).toFixed(2)}em;top:${+(y / 0.82).toFixed(2)}em;${st}">${t}</div>`;
const SMALL = '--cw:30;--dw:30;--mw:30;--ch:22.5em;--ar:4/3;--arm:4/3;';

const convs = [
  ['Camila Duarte', 'Oi! Vi o anúncio da turma…', '22:14'],
  ['Rafael Nogueira', 'Pode me mandar o valor?', '21:40'],
  ['Bianca Torres', 'Perfeito, obrigada!', '18:05'],
  ['Marcos Lemos', 'Fechado, vou pagar hoje', '17:32'],
  ['Letícia Prado', 'Qual o horário da turma?', '16:10'],
  ['Henrique Salles', 'Combinado, até lá', '15:48'],
];
const ci = (n, sel, i) =>
  `<div class="ci${sel ? ' sel' : ''}"><span class="av">${n[0][0]}</span><div><b>${n[0]}</b><span>${n[1]}</span></div><span class="m2">${n[2]}</span></div>`;

const faq = [
  ['Preciso de um número novo? Como conecto?', 'Não necessariamente. Você pode conectar o número que já usa no aplicativo WhatsApp Business do celular, e o aplicativo continua funcionando. Também dá para conectar um número novo. A conexão é feita pelo botão da Meta, com um guia passo a passo e imagens de cada tela dentro do Luma.'],
  ['Como funciona a lista de espera?', 'Você deixa seus dados e avisamos quando o seu acesso for liberado. Entrar na lista não obriga a nada.'],
  ['Posso usar o celular e o Luma ao mesmo tempo?', 'Pode. O que você enviar pelo celular aparece no Luma como "pelo celular". Pelas regras da Meta, o aplicativo precisa estar atualizado e ser aberto de tempos em tempos, e grupos não funcionam nesse modo.'],
  ['Posso mandar mensagem para qualquer contato?', 'Não. Fora da janela de 24 horas, só com template aprovado pela Meta, e mensagem de marketing exige autorização do contato. O Luma bloqueia texto livre fora da janela e deixa de fora das transmissões quem pediu para sair. Garantir a permissão dos contatos é responsabilidade de quem envia.'],
  ['Funciona para equipe?', 'Funciona. Vários atendentes atendem na mesma conta, assumem conversas, e os leads novos podem ser distribuídos entre eles por porcentagem ou por tag.'],
  ['Serve para o meu tipo de negócio?', 'Serve para qualquer negócio que vende e atende pelo WhatsApp e precisa de um CRM com a API oficial.'],
  ['Conecta com outros sistemas?', 'Conecta. Webhooks de entrada recebem leads de formulários, n8n, Make ou Zapier, e webhooks de saída assinados avisam o seu sistema quando algo muda no funil.'],
  ['Meus dados ficam seguros?', 'Cada conta é isolada no banco, então uma conta não enxerga os dados de outra. Tokens e chaves ficam criptografados no servidor. Há política de privacidade, termos e página para pedir exclusão de dados.'],
];

export const meta = {
  title: 'Luma Chat: CRM e atendimento no WhatsApp oficial',
  desc: 'Cada conversa do WhatsApp vira um card no funil, com o anúncio de origem. Caixa de entrada, CRM e follow-up na API oficial. Entre na lista de espera.',
  ogTitle: 'Cada conversa do WhatsApp vira um card no funil',
  ogDesc: 'Caixa de entrada, CRM e automação na API oficial da Meta, com a origem do anúncio em cada contato.',
  faq,
};

export function body() {
  /* ---------- IMG-01 hero ---------- */
  const heroKb =
    kcol('Novo lead', [[1200, 'Camila Duarte', 'hot'], [497], [297], [890], [497]]) +
    kcol('Em conversa', [[1500], [990], [497], [1800]]) +
    kcol('Proposta', [[2400], [1200], [890]]) +
    kcol('Call agendada', [[1800], [990]]) +
    kcol('Ganho', [[1500]]);
  const hero = `
<section class="hero" id="top" data-host>
<div class="glow"></div>
<div class="w hg">
<div class="hc">
<span class="kk">Atendimento, CRM e automação para quem vende pelo WhatsApp</span>
<h1>Cada conversa do WhatsApp vira um card no funil, com o anúncio de onde veio.</h1>
<p class="lead">O Luma Chat junta caixa de entrada, funil de vendas e follow-up na API oficial do WhatsApp. Cada lead tem etapa e próximo passo, e você vê de qual anúncio ele veio.</p>
${ctaBlock('d1-hero', { micro: true })}
<ul class="seals">
<li>${ck}API oficial da Meta, sem QR Code</li>
<li>${ck}Seu número continua no app do celular</li>
<li>${ck}Conexão guiada, passo a passo</li>
</ul>
</div>
<div class="ha" data-par role="img" aria-label="Conversa de WhatsApp ao lado do funil de vendas do Luma Chat, com a etiqueta de origem do anúncio">
<div class="l l1" data-d="7"><div class="kbw"><div class="in">${bar}<div class="ui"><div class="kb">${heroKb}</div></div></div></div></div>
<div class="l l2" data-d="-13"><div class="ph"><div class="ph-s">
<div class="ph-h"><span class="av">C</span>Camila Duarte</div>
<div class="ph-b">
<div class="bb in a" style="--t:.4s">Oi! Vi o anúncio da turma de março. Ainda tem vaga?<small>22:14</small></div>
<div class="sl"><div class="ty"><i></i><i></i><i></i></div><div class="bb out">Oi, Camila! Tem sim. Posso te explicar como funciona?</div></div>
</div><div class="ph-i"></div></div></div></div>
<div class="l l3" data-d="-20"><div class="tag"><span class="mg">${ic('mega')}</span><div><b>Origem do lead</b><span>Anúncio · clique para WhatsApp</span><code>utm_source: meta</code></div></div></div>
</div>
</div>
</section>`;

  /* ---------- Dobra 2 + IMG-02 ---------- */
  const rows = ['Camila D.', 'Rafael N.', 'Bianca T.', 'Marcos L.'];
  const chaos = `
<div class="chaos" data-par role="img" aria-label="Celular com dezenas de conversas não lidas e uma planilha de acompanhamento desatualizada">
<div class="cz">
<div class="l sheet" data-d="9"><table><tr><th>Nome</th><th>Status</th><th>Falar em</th></tr>
<tr><td>${rows[0]}</td><td>quente?</td><td class="y">ligar sexta?</td></tr>
<tr><td>${rows[1]}</td><td></td><td></td></tr>
<tr><td>${rows[2]}</td><td>proposta</td><td></td></tr>
<tr><td>${rows[3]}</td><td></td><td>amanhã</td></tr>
<tr><td></td><td></td><td></td></tr></table></div>
<div class="l ph" data-d="-12"><div class="ph-s">
<div class="ph-h" style="font-size:.95em">WhatsApp Business <span class="bd" style="margin-left:auto">99+</span></div>
${[0, 1, 2, 3, 4, 5, 6].map((i) => `<div class="cr"><span class="av"></span><div><i class="sk m"></i><i class="sk s"></i></div>${i % 3 !== 2 ? `<span class="bd">${[3, 12, '', 7, 1, '', 24][i]}</span>` : ''}</div>`).join('')}
</div></div>
<div class="l pst" data-d="16">ligar sexta?</div>
<div class="l clk" data-d="-8"><i></i>22:14</div>
</div></div>`;
  const d2 = `
<section class="s" id="problema">
<div class="w two">
<div class="rv">
<span class="kk">A verdade incômoda</span>
<h2>Você paga pelo clique. O que acontece depois da primeira mensagem quase nunca é medido.</h2>
<div style="margin-top:22px">
<p>O lead chama no WhatsApp. A partir daí, a operação depende de memória: quem respondeu, quem ficou de voltar, quem pediu para falar amanhã.</p>
<p>Imagine 200 conversas iniciadas por anúncio em um mês. Se uma em cada cinco fica sem resposta no mesmo dia, são <strong>40 pessoas</strong> que você pagou para trazer e deixou falando sozinhas. <em class="mu" style="font-size:.9em">(exemplo hipotético)</em></p>
<p>E quando alguém pergunta qual anúncio trouxe quem comprou, a resposta está espalhada entre o Gerenciador, uma planilha e a cabeça do vendedor.</p>
</div>
<p class="pq">O anúncio continua gastando. A conversa continua esfriando.</p>
${ctaBlock('d2')}
</div>
<div class="rv" style="--i:2">${chaos}</div>
</div>
</section>`;

  /* ---------- Dobra 3 + IMG-03 ---------- */
  const scenes = [
    ['clock', 'O lead chamou às 22h. Você viu às 9h do dia seguinte. Ele já tinha fechado com outro.', '<span class="chip">22:14</span>'],
    ['cal', 'Alguém prometeu "te retorno na sexta". A sexta passou e ninguém anotou.', '<span class="chip"><s>sexta</s></span>'],
    ['mega', 'Você mandou a promoção para a base inteira, inclusive para quem comprou ontem.', '<span class="chip v">Comprou</span>'],
    ['win', 'Foi preciso abrir três ferramentas para descobrir em que pé está um único cliente.', ''],
    ['hour', 'O follow-up de 3, de 7 e de 15 dias depende de alguém lembrar de mandar.', ''],
    ['chart', 'Você quer saber qual anúncio trouxe quem comprou e descobre que ninguém guardou a origem.', ''],
  ];
  const d3 = `
<section class="s alt" id="cenas">
<div class="w">
<div class="sh rv"><h2>Se você vende pelo WhatsApp, já viveu alguma destas cenas</h2></div>
<div class="sg" aria-hidden="false">
${scenes.map(([i, t, ch], n) => `<div class="cd rv" style="--i:${n}"><span class="ico" aria-hidden="true">${ic(i)}</span><div><p>${t}</p>${ch}</div></div>`).join('\n')}
</div>
<p class="vr rv">Você não precisa de mais um aplicativo para abrir. Você precisa de um processo em que cada conversa já nasce com etapa, histórico e próximo passo.</p>
${ctaBlock('d3', { cls: 'c' })}
</div>
</section>`;

  /* ---------- Dobra 4 + IMG-04 ---------- */
  const m04a = mk(
    'Tela de canais do Luma Chat com número conectado',
    SMALL,
    `${bar}<div class="ui" style="flex-direction:column;padding:1.1em;gap:.8em">
<div class="rw"><b style="font-size:1.15em">Canais</b><span class="bt">Conectar com a Meta</span></div>
<div class="pn rw" style="gap:.8em"><span class="av">A</span><div style="flex:1;min-width:0"><b>Atelier Demo</b><div class="m2">+55 11 9XXXX-0000</div><div class="m2">ID da conta ••••••••••</div></div><span class="chip g">Conectado</span></div>
<div class="pn"><span class="chip v">Coexistência</span><div class="m2" style="margin-top:.5em">Número no aplicativo e no Luma</div></div>
</div>`,
  );
  const m04b = mk(
    'Caixa de entrada com uma conversa nova e o card criado',
    SMALL,
    `${bar}<div class="ui">
<div style="width:9.6em;background:#fff;border-right:1px solid var(--ln);padding:.4em;font-size:.82em">${convs.slice(0, 5).map((c, i) => ci(c, i === 0)).join('')}</div>
<div style="flex:1;min-width:0;background:#f3efe8;padding:.7em;display:flex;flex-direction:column;gap:.5em;font-size:.85em"><div class="bb in">Oi! Vi o anúncio da turma de março. Ainda tem vaga?<small>22:14</small></div></div>
<div style="width:9.6em;background:#fff;border-left:1px solid var(--ln);padding:.7em;font-size:.85em"><b>Camila Duarte</b><div class="m2">+55 11 9XXXX-0000</div><span class="lbl" style="margin-top:.8em">Funil Vendas</span><span class="chip v">Novo lead</span><span class="chip" style="margin-top:.4em">Veio do anúncio</span></div>
</div><div class="an" style="right:1em;top:15em;flex-direction:row-reverse">Card criado automaticamente</div>`,
  );
  const trig = (col, when, then) => `<div class="col" style="align-self:stretch"><h4>${col}</h4><div class="pn" style="padding:.6em;font-size:.85em"><span class="lbl">Gatilho</span>${when}<div style="color:var(--v);font-weight:700;margin-top:.3em">→ ${then}</div></div></div>`;
  const m04c = mk(
    'Quadro de gatilhos por etapa do funil',
    SMALL,
    `${bar}<div class="ui"><div class="kb" style="padding:.7em;gap:.5em">
${trig('Novo lead', 'Criado nesta etapa', 'webhook de saída')}
${trig('Proposta', 'Movido para esta etapa', 'adicionar tag "Lead quente"')}
${trig('Call agendada', 'Está há mais de 24 h', 'iniciar automação')}
</div></div>`,
  );
  const d4 = `
<section class="s" id="como-funciona">
<div class="w">
<div class="sh rv"><span class="kk">Como funciona</span><h2>Do clique no anúncio ao card ganho, em três movimentos</h2></div>
<div class="steps">
<div class="st rv"><span class="n">1</span><h3>Conecte seu número oficial.</h3><p>Pelo botão da Meta, você conecta o número que já usa no aplicativo WhatsApp Business do celular, ou um número novo. O app continua funcionando no seu celular, e as conversas recentes e os contatos do aplicativo podem vir junto.</p>${m04a}</div>
<div class="st rv" style="--i:2"><span class="n">2</span><h3>A conversa vira card.</h3><p>Chegou mensagem de quem ainda não está no funil? O Luma cria o contato, abre a conversa e coloca o card na primeira etapa. Se a pessoa veio de um anúncio que leva ao WhatsApp, a origem fica salva no contato.</p>${m04b}</div>
<div class="st rv" style="--i:4"><span class="n">3</span><h3>O funil trabalha com você.</h3><p>Mova o card de etapa e o Luma pode marcar uma tag, avisar outro sistema ou iniciar um fluxo de mensagens. Card parado na etapa por mais de 24 horas? Dá para disparar o próximo passo sozinho.</p>${m04c}</div>
</div>
${ctaBlock('d4', { cls: 'c' })}
</div>
</section>`;

  /* ---------- Dobra 5 ---------- */
  const m05 = mk(
    'Caixa de entrada do Luma Chat com conversa aberta, nota interna e botões de assumir e resolver',
    '--cx:14;--cy:0;',
    `${bar}<div class="ui">
<div style="width:15em;background:#fff;border-right:1px solid var(--ln);padding:.7em"><div style="display:flex;gap:.3em;margin-bottom:.6em;font-size:.9em"><span class="chip v">Abertas</span><span class="chip">Pendentes</span><span class="chip">Resolvidas</span></div>${convs.map((c, i) => ci(c, i === 0)).join('')}</div>
<div style="width:36em;display:flex;flex-direction:column;background:#f3efe8;position:relative">
<div class="rw" style="background:#fff;padding:.7em 1em;border-bottom:1px solid var(--ln)"><div style="display:flex;gap:.6em;align-items:center"><span class="av">C</span><div><b>Camila Duarte</b><div class="m2">Atendente: Paula</div></div></div><div style="display:flex;gap:.3em;font-size:.9em"><span class="bt">Assumir</span><span class="bt lt">Pendente</span><span class="bt lt">Resolver</span></div></div>
<div style="padding:1em;display:flex;flex-direction:column;gap:.6em;flex:1">
<div class="bb in">Oi! Vi o anúncio da turma de março. Ainda tem vaga?<small>22:14</small></div>
<div class="bb in au"><i></i><u></u><span class="m2">0:14</span></div>
<div class="bb out">Oi, Camila! Tem sim. Posso te explicar como funciona?<small>22:16</small></div>
<div class="bb note"><b>Nota interna · só a equipe vê</b>Ligar quando abrir a turma de março</div>
</div>
<div style="padding:.7em 1em;background:#fff;border-top:1px solid var(--ln)" class="rw"><div class="inp" style="flex:1;color:#9a9aab">Escreva uma mensagem…</div><span class="bt">Enviar</span></div>
</div>
<div style="width:13em;background:#fff;border-left:1px solid var(--ln);padding:.9em"><b>Camila Duarte</b><div class="m2">+55 11 9XXXX-0000</div><span class="lbl" style="margin-top:1em">Tags</span><span class="chip v">Lead quente</span> <span class="chip">Veio do anúncio</span><span class="lbl" style="margin-top:1em">Funil Vendas</span><span class="chip o">Novo lead</span></div>
</div>
${an(36,23.1,'Nota interna: só a equipe vê')}
${an(36,0.3,'Assumir pausa a automação')}
<div class="ins" style="left:34.44em;top:30.56em;width:17em;font-size:.9em"><div class="m2" style="color:#b35a10;font-weight:700">Janela de 24 h fechada</div><div class="m2" style="margin:.3em 0 .6em">Fora da janela, envie um template aprovado.</div><span class="bt">Enviar template</span></div>
${an(17.4,30.6,'Janela de 24 h')}`,
  );
  const d5a = `
<div class="fb">
<div class="rv"><h3>Todas as conversas num lugar só</h3>
<p>Sua equipe inteira atende no mesmo lugar. Abertas, pendentes e resolvidas. Texto, áudio, imagem e documento. Nota interna que o cliente não vê. Ao assumir uma conversa, a automação pausa para você falar sem atropelo. E, fora da janela de 24 horas da Meta, o Luma bloqueia o texto livre e oferece o template aprovado, para você não esbarrar na regra.</p>
<ul><li>${ck}Assuma, marque como pendente ou resolva com um clique</li><li>${ck}Responda com template quando a janela fechou</li><li>${ck}Grave áudio direto na conversa</li><li>${ck}Vários atendentes na mesma conta, cada um com as suas conversas</li></ul></div>
<div class="rv" style="--i:2">${m05}</div>
</div>`;

  const d5b = `
<div class="fb rev">
<div class="rv"><h3>Seu número continua no celular</h3>
<p>Você segue respondendo pelo aplicativo WhatsApp Business. O que for enviado pelo celular aparece no Luma, identificado como "pelo celular". Quem está na rua usa o celular. Quem está no computador usa o Luma. A mesma conversa, a mesma linha do tempo.</p>
<p class="fn">* Regras da Meta para coexistência: aplicativo atualizado e aberto ao menos a cada 14 dias; sem grupos.</p></div>
<div class="rv" style="--i:2"><div class="duo" role="img" aria-label="A mesma mensagem aparecendo no WhatsApp Business do celular e na caixa de entrada do Luma Chat">
<div><span class="cap">No celular</span><div class="ph"><div class="ph-s"><div class="ph-h"><span class="av">C</span>Camila Duarte</div><div class="ph-b"><div class="bb out">Oi, Camila! Segue o link da turma de março.<small>22:31 ✓✓</small></div></div><div class="ph-i"></div></div></div></div>
<span class="sy">${ic('sync')}</span>
<div class="lc"><span class="cap" style="margin:10px 0 0">No Luma</span><div class="hh"><span class="av" style="width:34px;height:34px;display:grid;place-items:center;border-radius:50%;background:var(--vs);color:var(--v);font-size:14px">C</span>Camila Duarte</div><div class="bd2"><div class="bb out" style="max-width:92%;font-size:15px">Oi, Camila! Segue o link da turma de março.<small>22:31 · <b style="color:var(--v)">pelo celular</b></small></div></div></div>
</div></div>
</div>`;

  const m07 = mk(
    'Funil kanban do Luma Chat com cartão sendo arrastado entre etapas',
    '--cx:20;--cy:0;',
    `${bar}<div class="ui" style="flex-direction:column"><div class="rw" style="padding:.7em .9em;border-bottom:1px solid var(--ln);background:#fff"><div style="display:flex;gap:.5em"><span class="bt">Novo card</span><span class="bt lt">Configurar Etapas</span><span class="bt lt">Gatilhos</span></div><span class="bt lt">Opções</span></div>
<div class="kb" style="flex:1;height:auto">
${kcol('Novo lead', [[497], [890], [297]])}${kcol('Em conversa', [[1500], [990], [1800], [497]])}${kcol('Proposta', [[2400, 'Marcos Lemos', 'ghost'], [1200], [890]])}${kcol('Call agendada', [[1800], [990]])}${kcol('Ganho', [[1500], [1200]])}${kcol('Perdido', [[297], [497]])}
</div></div>
<div class="drag" style="left:22.7em;top:10.45em;width:8.2em"><b>Marcos Lemos</b><span>R$ 2.400</span></div>
${an(33.2,19.6,'Cada movimento grava o histórico')}
<div class="ins" style="left:39em;top:23em;width:20em"><div class="lbl">Mover para Ganho</div><b>Valor final</b><div class="inp" style="margin:.5em 0">R$ 2.400,00</div><span class="bt">Confirmar</span></div>`,
  );
  const d5c = `
<div class="fb">
<div class="rv"><h3>Um funil por processo, com o valor de cada etapa à vista</h3>
<p>Kanban com quantidade e soma em R$ por etapa. Crie quantos funis precisar e distribua os leads novos entre os atendentes por porcentagem ou por tag. As etapas de agendamento, ganho e perda pedem o dado certo na hora: a data da call, o valor final, o motivo da perda. No fim do mês você sabe por que perdeu, não só quanto.</p></div>
<div class="rv" style="--i:2">${m07}</div>
</div>`;

  const m08 = mk(
    'Ficha de contato com tags, campos personalizados e histórico de ações',
    '--ar:16/9;',
    `${bar}<div class="ui" style="padding:1.1em;gap:1em;background:#fafafc">
<div style="flex:1;display:flex;flex-direction:column;gap:.9em;min-width:0">
<div class="pn rw" style="justify-content:flex-start;gap:1em"><span class="av" style="width:3.4em;height:3.4em;font-size:1.1em">C</span><div><b style="font-size:1.2em">Camila Duarte</b><div class="m2">+55 11 9XXXX-0000</div><div style="margin-top:.4em"><span class="chip v">Lead quente</span> <span class="chip v">Veio do anúncio</span></div></div></div>
<div class="pn"><span class="lbl">Formulário Turma Março</span><div class="fld"><b>Já fotografa?</b><span>Sim, iniciante</span></div><div class="fld"><b>Cidade</b><span>Recife</span></div><div class="fld"><b>Melhor horário</b><span>Noite</span></div></div>
<div class="pn"><span class="lbl">Origem do lead</span><div class="fld"><b>utm_source</b><span>meta</span></div><div class="fld"><b>utm_campaign</b><span>turma-marco</span></div></div>
</div>
<div class="pn hp"><span class="lbl">Histórico de ações</span>
<div class="hist">Contato criado<span>12/03 · 22:14</span></div><div class="hist">Virou lead no funil<span>12/03 · 22:14</span></div><div class="hist">Tag aplicada: Lead quente<span>12/03 · 22:20</span></div><div class="hist">Etapa movida: Novo lead → Em conversa<span>13/03 · 09:02</span></div><div class="hist">Webhook enviado<span>13/03 · 09:02</span></div><div class="an" style="left:1em;bottom:1em;top:auto">Histórico de tudo, com data e hora</div></div>
</div>`,
    'lv c08',
  );
  const d5d = `
<div class="fb rev">
<div class="rv"><h3>Cada contato com histórico, tags e os campos que você criar</h3>
<p>Tags que guardam o histórico (remover não apaga). Listas para separar. Campos personalizados agrupados, como as respostas de um formulário. E uma ficha que mostra tudo o que aconteceu com a pessoa, com data e hora.</p></div>
<div class="rv" style="--i:2">${m08}</div>
</div>`;

  const d5 = `
<section class="s alt" id="dentro">
<div class="w">
<div class="sh rv"><span class="kk">O que tem dentro (1 de 2)</span><h2>Atenda, organize e não perca o fio da conversa</h2></div>
${d5a}${d5b}${d5c}${d5d}
${ctaBlock('d5', { cls: 'c' })}
</div>
</section>`;

  /* ---------- Dobra 6 ---------- */
  const d6a = `
<div class="fb" style="grid-template-columns:1fr;gap:28px">
<div class="rv" style="max-width:820px"><h3>De qual anúncio veio esta conversa?</h3>
<p>Quando a pessoa chama por um anúncio que leva ao WhatsApp, o Luma guarda no contato o anúncio de origem, o ID do clique e os parâmetros de rastreio (UTMs, fbc, fbp e outros). Leads de formulário entram por um endereço seu, e você escolhe onde cada campo vai.</p>
<p>Quando o card muda de etapa, o Luma avisa o sistema que você quiser (n8n, Make, Zapier ou o seu) com os dados do contato e do rastreio, assinados para você conferir que vieram dele. Prontos para alimentar a sua API de Conversões ou o seu BI.</p></div>
<div class="pnls rv" role="img" aria-label="Origem do lead na ficha do contato e o mesmo dado enviado por webhook para outro sistema">
<div class="opn"><h4>${ic('mega')}Origem do lead</h4>
<div class="kv"><span>utm_source</span><b>meta</b></div><div class="kv"><span>utm_medium</span><b>cpc</b></div><div class="kv"><span>utm_campaign</span><b>turma-marco</b></div><div class="kv"><span>utm_content</span><b>video-01</b></div><div class="kv"><span>utm_term</span><b>publico-frio</b></div><div class="kv"><span>utm_id</span><b>120210000000</b></div>
<div class="adv"><b>Campos Avançados de Trackeamento</b><div class="kv" style="border:0;padding:3px 0"><span>ctwa_clid</span><b>ARAx••••••••</b></div><div class="kv" style="border:0;padding:3px 0"><span>fbc</span><b>fb.1.1700000000.1234567890</b></div><div class="kv" style="border:0;padding:3px 0"><span>fbp</span><b>fb.1.1700000000.9876543210</b></div><div class="kv" style="border:0;padding:3px 0"><span>external_id</span><b>c_8f3a••••</b></div></div></div>
<div class="arr"><svg viewBox="0 0 150 24" aria-hidden="true"><path class="flow" d="M2 12h138M130 4l10 8-10 8"/></svg>n8n · Make · Zapier · seu sistema</div>
<div class="code"><span class="mh">{&#10;  "contact": {&#10;    "tracking": {&#10;</span>      <span class="k1">"external_id"</span>: <span class="k2">"c_8f3a…"</span>,&#10;      <span class="k1">"utm_source"</span>: <span class="k2">"meta"</span>,&#10;      <span class="k1">"ctwa_clid"</span>: <span class="k2">"ARAx…"</span>,&#10;      <span class="k1">"fbc"</span>: <span class="k2">"fb.1.1700000000.1234567890"</span>,&#10;      <span class="k1">"fbp"</span>: <span class="k2">"fb.1.1700000000.9876543210"</span>&#10;<span class="mh">    }&#10;  }&#10;}</span></div>&#10;</div></div>`;

  const m10 = mk(
    'Editor visual de automação com mensagem de dois botões e dois caminhos',
    '--cx:9;--cy:4;',
    `${bar}<div style="position:absolute;inset:2.6em 0 0 0;background:#fafafc;background-image:radial-gradient(#dcdde6 1px,transparent 1px);background-size:1.6em 1.6em">
<svg class="cv" viewBox="0 0 640 374" preserveAspectRatio="none" aria-hidden="true">
<path class="flow" d="M90 170H120M320 180C355 180 345 83 380 83M320 220C355 220 345 223 380 223M490 83H520M490 223H520"/></svg>
<div class="blk" style="left:2em;top:15.5em;width:7em;height:3em;border-radius:99px;text-align:center;font-weight:700;padding-top:.55em"><span style="font-size:.95em">Início</span></div>
<div class="blk g" style="left:12em;top:8em;width:20em;height:21em"><h5>Enviar mensagem</h5><div class="bb in" style="max-width:100%;font-size:.95em">Oi {{primeiro_nome}}, ainda quer garantir sua vaga?</div></div>
<div style="position:absolute;left:14em;top:17em;width:16em"><span class="bt lt" style="display:block;text-align:center">Quero</span></div>
<div style="position:absolute;left:14em;top:21em;width:16em"><span class="bt lt" style="display:block;text-align:center">Depois</span></div>
<div class="blk o" style="left:38em;top:6em;width:11em;height:4.6em"><h5>Etiqueta</h5>Lead quente</div>
<div class="blk o" style="left:52em;top:6em;width:11em;height:4.6em"><h5>Ação</h5>Chamar atendente</div>
<div class="blk o" style="left:38em;top:20em;width:11em;height:4.6em"><h5>Esperar</h5>24 h</div>
<div class="blk g" style="left:52em;top:18.7em;width:11em;height:7.2em"><h5>Enviar mensagem</h5><span style="font-size:.9em">Passando para lembrar da turma de março</span></div>
<div class="ins dm" style="left:2.35em;top:36.5em;width:17.6em;padding:.6em .8em;font-size:.85em"><b>Para revisar</b><div class="m2" style="color:#1a7f3c;font-weight:600">Nenhum problema encontrado</div></div>
${an(14,4.4,'Cada botão leva a um caminho')}
</div>`,
  );
  const d6b = `
<div class="fb rev">
<div class="rv"><h3>Follow-up que não depende de lembrar</h3>
<p>Monte o fluxo arrastando blocos: mensagem com botões, pergunta que espera a resposta, espera até um horário, condição por tag, lista ou etapa do funil, mover o card, chamar atendente e sorteio de caminhos para testar duas versões. Uma palavra-chave pode iniciar o fluxo, e uma etapa do funil também. Quando você assume a conversa, a automação pausa.</p></div>
<div class="rv" style="--i:2">${m10}</div>
</div>`;

  const m11 = mk(
    'Editor de template de WhatsApp com prévia e status aprovado',
    '--cx:0;--cy:3;--ch:40em;--ar:16/10;',
    `${bar}<div class="ui" style="flex-direction:column"><div class="rw" style="padding:.7em 1em;background:#fff;border-bottom:1px solid var(--ln)"><b>Novo template</b><span class="bt">Enviar para aprovação</span></div>
<div style="display:flex;gap:.9em;padding:1em;flex:1">
<div style="width:17em"><span class="lbl">Nome</span><div class="inp">turma_marco_abertura</div><span class="lbl" style="margin-top:.8em">Categoria</span><div class="inp"><span class="chip o">Marketing</span></div><span class="lbl" style="margin-top:.8em">Idioma</span><div class="inp">Português (BR)</div></div>
<div style="width:22em"><span class="lbl">Corpo da mensagem</span><div class="inp" style="min-height:8em">Oi {{primeiro_nome}}, abriu a turma de março. Quer receber os detalhes?</div><span class="lbl" style="margin-top:.8em">Botão de resposta</span><div class="inp">Quero saber mais</div></div>
<div style="flex:1;background:#ece5dd;border-radius:.8em;padding:1em;display:flex;flex-direction:column;gap:.5em"><span class="lbl">Prévia</span><div class="bb in" style="max-width:100%">Oi Camila, abriu a turma de março. Quer receber os detalhes?<div style="margin-top:.5em;padding:.4em;text-align:center;border-top:1px solid #eee;color:var(--v);font-weight:700">Quero saber mais</div></div></div>
</div></div>
<div class="ins" style="left:2em;top:30.4em;width:24em"><span class="lbl">Seus templates</span><div class="rw"><span>turma_marco_abertura</span><span class="chip g">Aprovado</span></div></div>
${an(27.5,31.7,'Aprovado pela Meta')}`,
  );
  const m12 = mk(
    'Montagem de transmissão por tags e relatório de entrega',
    '--cx:0;--cy:3;--ch:40em;--ar:16/10;',
    `${bar}<div class="ui" style="flex-direction:column"><div class="rw" style="padding:.7em 1em;background:#fff;border-bottom:1px solid var(--ln)"><b>Nova transmissão</b><span class="bt">Agendar</span></div>
<div style="padding:1em;display:grid;gap:.8em">
<div class="pn"><span class="lbl">Público</span>
<div class="fld"><b>Com TODAS estas tags</b><span><span class="chip v">Lead quente</span></span></div>
<div class="fld"><b>Sem NENHUMA destas tags</b><span><span class="chip o">Comprou</span></span></div>
<div style="margin-top:.7em;font-weight:700;color:var(--v)">1.284 contatos receberão</div></div>
<div class="pn"><span class="lbl">Mensagem</span><div class="inp">Template: turma_marco_abertura</div></div>
</div></div>
<div class="ins" style="left:2em;top:26em;width:34em"><span class="lbl">Relatório</span><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:.6em"><div class="stat"><b>1.284</b><span>Enviadas</span></div><div class="stat"><b>1.251</b><span>Entregues</span></div><div class="stat"><b>702</b><span>Lidas</span></div><div class="stat"><b>33</b><span>Falhas</span></div></div></div>
${an(36,14.2,'Quem comprou fica de fora')}`,
  );
  const d6c = `
<div class="fb" style="grid-template-columns:1fr;gap:28px">
<div class="rv" style="max-width:820px"><h3>Dispare para quem importa, não para a base inteira</h3>
<p>Crie o template, envie para aprovação da Meta e acompanhe o status sem sair do Luma. Monte o público por lista e por tag: inclua "Lead quente", exclua "Comprou". Agende, e veja depois quantas foram enviadas, entregues, lidas e quantas falharam. Cada botão do template pode levar a um caminho diferente. Quem pediu para sair não recebe.</p></div>
<div class="rv" style="display:grid;gap:18px;grid-template-columns:repeat(auto-fit,minmax(min(100%,380px),1fr))">${m11}${m12}</div>
</div>`;
  const d6 = `
<section class="s" id="dentro-2">
<div class="w">
<div class="sh rv"><span class="kk">O que tem dentro (2 de 2)</span><h2>Saiba de onde veio, automatize o follow-up e dispare para quem importa</h2></div>
${d6a}${d6b}${d6c}
${ctaBlock('d6', { cls: 'c' })}
</div>
</section>`;

  /* ---------- Dobra 7 (escura) + IMG-13 ---------- */
  const tangle = '<svg class="tg" viewBox="0 0 300 290" preserveAspectRatio="none" aria-hidden="true"><path d="M60 50C140 120 40 160 100 150S250 60 240 110 120 200 90 150C70 120 230 240 250 190"/><path d="M80 60C20 140 160 100 130 180S60 240 220 170"/><path d="M240 80C200 30 60 120 130 200S260 150 250 230"/></svg>';
  const d7 = `
<section class="s dk" id="diferencial">
<div class="w">
<div class="sh rv"><span class="kk">Por que o Luma não é só mais um CRM de WhatsApp</span><h2>Menos ferramentas, dados seus e nenhuma gambiarra</h2></div>
<div class="pls">
<div class="pl rv"><h3>Só a API oficial.</h3><p>Sem QR Code, sem extensão de navegador, sem sessão que cai. Você usa o canal que a Meta oferece para empresas, com as regras dela: janela de 24 horas, templates aprovados e permissão de marketing.</p></div>
<div class="pl rv" style="--i:2"><h3>O app da Meta é seu. Os dados também.</h3><p>Você conecta com o seu próprio app da Meta. Tokens e chaves ficam criptografados no servidor, e cada conta é isolada no banco: uma conta nunca enxerga os dados de outra.</p></div>
<div class="pl rv" style="--i:4"><h3>Rastreio de origem desde o primeiro dia.</h3><p>Feito por quem opera tráfego pago. A origem do anúncio, as UTMs e o ID do clique ficam no contato, e saem por webhook quando você precisar.</p></div>
</div>
<div class="ba rv">
<div class="b1"><b>Antes</b>Uma ferramenta para atender, outra para disparar, outra para o funil e uma planilha para guardar a origem. Tudo colado na mão.</div>
<div class="b2"><b>Depois</b>O Luma Chat: atendimento, funil, disparo, automação e origem do lead no mesmo lugar.</div>
</div>
<div class="dg rv" role="img" aria-label="Quatro ferramentas separadas substituídas por um único painel do Luma Chat">
<div class="bf" data-par>${tangle}
<div class="x" data-d="9">${ic('chat')}Atendimento</div><div class="x" data-d="9">${ic('mega')}Disparo</div><div class="x" data-d="9">${ic('kan')}Funil</div><div class="x" data-d="9">${ic('grid')}Planilha</div><em>copia e cola</em></div>
<div class="mid"><svg viewBox="0 0 56 56" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 28h38M32 14l14 14-14 14"/></svg></div>
<div class="af"><img src="${AS}/logo-on-dark.webp" width="520" height="122" alt="" loading="lazy" decoding="async"><ul><li>Atendimento</li><li>Funil</li><li>Disparo</li><li>Origem do lead</li></ul></div>
</div>
${ctaBlock('d7', { cls: 'c' })}
</div>
</section>`;

  /* ---------- Dobra 8 ---------- */
  const d8 = `
<section class="s" id="quem">
<div class="w au">
<div class="rv"><span class="kk">Quem construiu</span><h2>Feito por quem vive de tráfego pago e de WhatsApp</h2>
<div style="margin-top:22px"><p>Sou o Eduardo Mezzavilla, engenheiro químico formado pela UFPE. Trabalho com tráfego pago, rastreamento e automação desde 2020 e já gerenciei mais de R$ 20 milhões em mídia.</p>
<p>O Luma Chat nasceu como ferramenta de uso interno: atendimento no WhatsApp e funil de vendas no mesmo lugar, com a origem do anúncio junto de cada contato.</p></div>
${ctaBlock('d8')}</div>
<div class="nums rv" style="--i:2"><div class="num"><b>Desde 2020</b><span>tráfego pago e rastreamento</span></div><div class="num"><b>+ R$ <i data-to="20">20</i> mi</b><span>em mídia gerenciada</span></div><div class="num"><b>UFPE</b><span>Engenharia Química</span></div></div>
</div>
</section>`;

  /* ---------- Dobra 9 ---------- */
  const yes = [
    'Você recebe lead no WhatsApp, de anúncio, formulário ou indicação, e quer processo no lugar de improviso.',
    'Precisa de um CRM ligado ao WhatsApp oficial, qualquer que seja o seu segmento.',
    'Tem uma equipe atendendo e quer todo mundo no mesmo lugar.',
    'Quer saber qual anúncio traz venda, não só conversa.',
    'Aceita as regras do WhatsApp oficial: templates aprovados, permissão de marketing e janela de 24 horas.',
  ];
  const no = [
    'Quer disparar para lista comprada ou sem autorização.',
    'Quer usar WhatsApp não oficial, por QR Code.',
    'Precisa de Instagram, Messenger ou Telegram na mesma caixa. Hoje o Luma é só WhatsApp.',
  ];
  const d9 = `
<section class="s alt" id="para-quem">
<div class="w">
<div class="sh rv"><h2>O Luma é para você se... e não é se...</h2></div>
<div class="fit">
<div class="fy rv"><h3>É para você se</h3><ul>${yes.map((t) => `<li>${ck}<span>${t}</span></li>`).join('')}</ul></div>
<div class="fno rv" style="--i:2"><details id="nao" open><summary><h3>Não é para você se</h3></summary><ul>${no.map((t) => `<li>${ic('x')}<span>${t}</span></li>`).join('')}</ul></details></div>
</div>
${ctaBlock('d9', { cls: 'c' })}
</div>
</section>`;

  /* ---------- Dobra 10 + IMG-15 ---------- */
  const leva = [
    'Caixa de entrada com texto, áudio, imagem e documento',
    'Equipe atendendo no mesmo lugar, com distribuição de leads',
    'Funil kanban, com quantos funis precisar',
    'Contatos com tags, listas e campos personalizados',
    'Origem do anúncio guardada no contato',
    'Templates com aprovação da Meta, sem sair da ferramenta',
    'Transmissões por lista e por tag, com agendamento e relatório',
    'Automações em fluxo e gatilhos por etapa do funil',
    'Webhooks de entrada e de saída, assinados',
    'Guia clique a clique para conectar o número à Meta',
  ];
  const d10 = `
<section class="s" id="entrar">
<div class="w">
<div class="ec rv">
<div>
<span class="kk">Como entrar</span>
<h2>Entre na lista de espera e receba o acesso ao Luma Chat</h2>
<ol class="ps" style="list-style:none">
<li><span class="n">1</span><span><b>Deixe seus dados.</b> Leva um minuto.</span></li>
<li><span class="n">2</span><span><b>Avisamos quando o seu acesso for liberado.</b></span></li>
<li><span class="n">3</span><span><b>Você conecta o número com o guia passo a passo</b>, dentro do próprio Luma.</span></li>
</ol>
<h4>Ao entrar, você leva</h4>
<ul class="yl">${leva.map((t) => `<li>${ck}<span>${t}</span></li>`).join('')}</ul>
<ul class="rk"><li>${ck}Entrar na lista não obriga a nada.</li><li>${ck}Seu número continua no aplicativo do celular.</li><li>${ck}Cada conta é isolada, e seus dados não aparecem para outras contas.</li></ul>
${ctaBlock('d10-entrada', { micro: true, c: 'lg' })}
</div>
<figure class="gd" role="img" aria-label="Guia passo a passo para conectar o número do WhatsApp dentro do Luma Chat"><div class="t">Criar o app na Meta e conectar o número<small>Central de ajuda do Luma</small></div>
<div class="stp"><div class="rw2"><b>Usuário do sistema</b><span class="tgl"></span></div><div class="rw2"><b>Acesso total</b><span class="tgl"></span></div><i class="sk m"></i><i class="sk s"></i></div>
<figcaption>Guia dentro do Luma, clique a clique</figcaption></figure>
</div>
</div>
</section>`;

  /* ---------- Dobra 11 ---------- */
  const d11 = `
<section class="s alt" id="perguntas">
<div class="w">
<div class="sh c rv"><h2>Perguntas que costumam aparecer</h2></div>
<div class="fq rv">${faq.map(([q, a], i) => `<details name="faq"${i === 0 ? ' open' : ''}><summary>${q}</summary><div class="ans">${a}</div></details>`).join('')}</div>
${ctaBlock('d11', { cls: 'c' })}
</div>
</section>`;

  /* ---------- Dobra 12 ---------- */
  const d12 = `
<section class="fin" data-par>
<div class="glow"></div><div class="bub" data-d="-18"></div>
<div class="w">
<a class="logo" href="#top" aria-label="Luma Chat"><img src="${AS}/logo-white.webp" width="520" height="122" alt="Luma Chat" loading="lazy" decoding="async"></a>
<h2 class="rv">Dois caminhos a partir daqui</h2>
<div class="wy rv">
<div class="wa"><b>Continuar como está.</b><p>Conversas espalhadas, follow-up de memória e anúncio gastando sem você saber o que virou venda.</p></div>
<div class="wb"><b>Colocar cada conversa num funil.</b><p>Com origem, etapa e próximo passo, a partir de hoje.</p></div>
</div>
${ctaBlock('d12-final', { micro: true, c: 'inv lg', cls: 'c' })}
</div>
</section>`;

  const footer = `
<footer class="ft"><div class="w">
<a class="logo" href="#top" aria-label="Luma Chat"><img src="${AS}/logo-on-dark.webp" width="520" height="122" alt="Luma Chat" loading="lazy" decoding="async"></a>
<nav aria-label="Links legais"><a href="${APP}/termos">Termos</a><a href="${APP}/privacidade">Privacidade</a><a href="${APP}/exclusao-de-dados">Exclusão de dados</a></nav>
<p>O Luma Chat é uma ferramenta de atendimento e CRM. Não garante vendas nem resultados: o resultado depende da oferta, do atendimento e do investimento de cada negócio. WhatsApp é marca da Meta Platforms, Inc. O Luma Chat usa a API oficial do WhatsApp Business e não é afiliado, patrocinado nem endossado pela Meta. Os dados exibidos nas imagens desta página são fictícios.</p>
</div></footer>`;

  const header = `
<div id="pg" aria-hidden="true"></div>
<header class="hd"><div class="w">
<a class="logo" href="#top" aria-label="Luma Chat, início"><img class="lm" src="${AS}/mark.webp" width="160" height="182" alt="" fetchpriority="high"><img class="lf" src="${AS}/logo.webp" width="520" height="122" alt="Luma Chat" fetchpriority="high"></a>
<nav class="nav" aria-label="Seções"><a href="#como-funciona">Como funciona</a><a href="#dentro">O que tem dentro</a><a href="#perguntas">Perguntas</a></nav>
${cta('header', 'sm')}
</div></header>`;

  const bottomBar = `<div class="mb" role="complementary">${cta('bar-mobile')}</div>`;

  return `${header}<main>${hero}${d2}${d3}${d4}${d5}${d6}${d7}${d8}${d9}${d10}${d11}${d12}</main>${footer}${bottomBar}`;
}
