(()=>{
const d=document,de=d.documentElement,$=(s,r=d)=>r.querySelector(s),$$=(s,r=d)=>[...r.querySelectorAll(s)];
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
de.classList.add('js');

/* rastreio: dataLayer e Pixel da Meta, quando existirem */
const dl=window.dataLayer=window.dataLayer||[];
const ev=(n,p)=>{try{dl.push({event:n,...p});window.fbq&&fbq('trackCustom',n,p)}catch(e){}};
d.addEventListener('click',e=>{const a=e.target.closest('[data-cta]');a&&ev('cta_click',{position:a.dataset.cta})});
$$('.fq details').forEach((el,i)=>$('summary',el).addEventListener('click',()=>{el.open||ev('faq_open',{question:i+1})}));

/* revelar ao rolar (sem JS ou sem IntersectionObserver, tudo fica visível) */
const IO='IntersectionObserver' in window;
if(IO){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.08});
  $$('.rv,.steps').forEach(el=>io.observe(el));
  /* animações cíclicas só rodam enquanto visíveis */
  const lv=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('on',e.isIntersecting)),{threshold:.25});
  $$('.lv').forEach(el=>lv.observe(el));
  /* contador */
  const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);if(rm)return;const el=e.target,to=+el.dataset.to,t0=performance.now();
    const step=t=>{const p=Math.min(1,(t-t0)/1100);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));p<1&&requestAnimationFrame(step)};requestAnimationFrame(step)}),{threshold:.6});
  $$('[data-to]').forEach(el=>co.observe(el));
}else $$('.rv,.steps').forEach(el=>el.classList.add('in'));

/* cabeçalho, progresso de leitura e profundidade de rolagem */
const hd=$('.hd'),pg=$('#pg'),depth=new Set();let tick=0;
const onScroll=()=>{tick=0;const y=scrollY,h=de.scrollHeight-innerHeight,p=h>0?Math.min(1,y/h):0;
  hd.classList.toggle('sc',y>8);pg.style.transform='scaleX('+p+')';
  [25,50,75,100].forEach(m=>{if(p*100>=m-(m===100?1:0)&&!depth.has(m)){depth.add(m);ev('scroll_depth',{percent:m})}})};
addEventListener('scroll',()=>{tick||(tick=requestAnimationFrame(onScroll))},{passive:true});onScroll();

/* barra fixa de CTA (mobile): depois do hero, some perto do rodapé */
if(IO){
  const mb=$('.mb');let h=true,f=false;const set=()=>mb.classList.toggle('on',!h&&!f);
  new IntersectionObserver(([e])=>{h=e.isIntersecting;set()}).observe($('#top'));
  new IntersectionObserver(([e])=>{f=e.isIntersecting;set()},{rootMargin:'0px 0px 80px 0px'}).observe($('.ft'));
}

/* dobra 9: lista "não é para você" recolhível só no mobile */
const no=$('#nao'),mq=matchMedia('(min-width:900px)');
if(no){const sync=()=>{no.open=mq.matches};sync();mq.addEventListener('change',sync)}

/* hover com mouse: tudo decorativo, nunca sobre texto de leitura */
if(fine&&!rm){
  /* parallax suave por camadas (data-d = profundidade em px) */
  $$('[data-par]').forEach(box=>{
    const L=$$('[data-d]',box),host=box.closest('[data-host]')||box;let tx=0,ty=0,cx=0,cy=0,raf=0,vis=true;
    if(IO)new IntersectionObserver(([e])=>{vis=e.isIntersecting}).observe(box);
    const loop=()=>{cx+=(tx-cx)*.09;cy+=(ty-cy)*.09;
      L.forEach(l=>{const k=+l.dataset.d;l.style.setProperty('--px',(cx*k).toFixed(2)+'px');l.style.setProperty('--py',(cy*k).toFixed(2)+'px')});
      raf=Math.abs(tx-cx)+Math.abs(ty-cy)>.002?requestAnimationFrame(loop):0};
    const go=()=>{raf||(raf=requestAnimationFrame(loop))};
    host.addEventListener('pointermove',e=>{if(!vis)return;const r=host.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*2;ty=((e.clientY-r.top)/r.height-.5)*2;go()});
    host.addEventListener('pointerleave',()=>{tx=ty=0;go()});
  });
  /* foco de luz que segue o mouse (fundo do hero e da chamada final) */
  $$('.glow').forEach(g=>{const host=g.parentElement;let r=0,x=0,y=0;
    host.addEventListener('pointermove',e=>{const b=host.getBoundingClientRect();x=e.clientX-b.left;y=e.clientY-b.top;g.classList.add('on');r||(r=requestAnimationFrame(()=>{r=0;g.style.setProperty('--mx',x+'px');g.style.setProperty('--my',y+'px')}))});
    host.addEventListener('pointerleave',()=>g.classList.remove('on'))});
  /* spotlight nas bordas dos cartões (o texto não se move) */
  $$('.cd,.pl').forEach(c=>c.addEventListener('pointermove',e=>{const b=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-b.left+'px');c.style.setProperty('--my',e.clientY-b.top+'px')}));
  /* inclinação leve nos mockups (máx. 3°) */
  $$('.mk').forEach(m=>{let r=0;
    m.addEventListener('pointermove',e=>{const b=m.getBoundingClientRect(),px=(e.clientX-b.left)/b.width-.5,py=(e.clientY-b.top)/b.height-.5;r||(r=requestAnimationFrame(()=>{r=0;m.style.setProperty('--ry',(px*5).toFixed(2)+'deg');m.style.setProperty('--rx',(-py*4).toFixed(2)+'deg')}))});
    m.addEventListener('pointerleave',()=>{m.style.setProperty('--ry','0deg');m.style.setProperty('--rx','0deg')})});
  /* botões magnéticos (até 5 px) */
  $$('.btn').forEach(b=>{
    b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--bx',((e.clientX-r.left)/r.width-.5)*10+'px');b.style.setProperty('--by',((e.clientY-r.top)/r.height-.5)*8+'px')});
    b.addEventListener('pointerleave',()=>{b.style.setProperty('--bx','0px');b.style.setProperty('--by','0px')})});
}
})();
