const T='#16161c', BG=[630,385];
const ln=(x,y,s,orig,w,cv)=>['text',x,y,s,{color:T,fit:[orig,w],bg:cv}];
module.exports={ src:'transmissao-fluxo-depois-do-template.png', name:'09-transmissao-fluxo',
ops:[
 ['text',249,29,'Disparo de boas-vindas',{weight:600,color:T,fit:['Cópia de Disparo 001 - Teste',240],bg:[245,14,300,30,'#fff']}],
 // template da transmissão
 ['rect',426,383,205,114,[630,385]],
 ln(432.4,391.9,'Boas-vindas','Olá, Dr(a)! Aqui é o Eduardo, da Luma.',187.4),
 ln(432.4,423.3,'Olá! Aqui é a Marina, da Atelier Demo.','Olá, Dr(a)! Aqui é o Eduardo, da Luma.',187.4),
 ln(432.4,454.4,'Organizamos o seu atendimento do','Olá, Dr(a)! Aqui é o Eduardo, da Luma.',187.4),
 ln(432.4,469.3,'WhatsApp com funil, follow-up e','Olá, Dr(a)! Aqui é o Eduardo, da Luma.',187.4),
 ln(432.4,484.4,'automações em um só lugar.','Olá, Dr(a)! Aqui é o Eduardo, da Luma.',187.4),
 // pergunta com Sim/Não
 ['rect',703,392,203,46,[905,440]],
 ln(706.5,401.1,'Boa! Me conta como está seu','agenda hoje? Você consegue lotar ela',191),
 ln(706.5,416.3,'atendimento hoje? Você consegue','agenda hoje? Você consegue lotar ela',191),
 ln(706.5,431.1,'responder todo mundo no dia?','agenda hoje? Você consegue lotar ela',191),
 // resposta "Sim" (mantém o emoji do original)
 ['rect',988,340,204,63,[1190,350]],['rect',988,402,98,14,[1190,350]],
 ln(991.7,348,'Massa! Atendimento organizado é','sinônimo de faturamento recorrente!',175),
 ln(991.7,363.3,'sinônimo de venda recorrente!','sinônimo de faturamento recorrente!',175),
 ln(991.7,394.1,'Agora sabia que dá pra vender mais','sinônimo de faturamento recorrente!',175),
 ln(991.7,409.3,'com menos esforço?','sinônimo de faturamento recorrente!',175),
 // resposta "Não"
 ['rect',989,545,203,98,[1190,555]],
 ln(994,554.1,'Eita, entendi! Se o atendimento não','então provavelmente está te faltando',186),
 ln(994,569.8,'está organizado, então provavelmente','então provavelmente está te faltando',186),
 ln(994,585,'está te faltando um processo.','então provavelmente está te faltando',186),
 ln(994,615.9,'Sabia que com funil e automações','então provavelmente está te faltando',186),
 ln(994,631.1,'iguais a esta você con…','então provavelmente está te faltando',186),
 // convite final
 ['rect',1263,439,204,47,[1465,430]],
 ln(1267.8,447.2,'agendar uma demonstração do','agendar seu diagnóstico de Tráfego,',176),
 ln(1267.8,462,'atendimento, funil e automações!','agendar seu diagnóstico de Tráfego,',176),
],
crops:{ desktop:[0,0,1630,905,1], canvas:[380,215,1210,640,1] },
mobile:{ mobile:(()=>{const K=1.3,W=390,src=[[411,334,238,287],[685,344,236,196],[970,291,237,193],[1247,375,236,182],[1326,593,237,67]];let y=16;const items=[],links=[];src.forEach((s,i)=>{const w=s[2]*K,h=s[3]*K;items.push({s,d:[(W-w)/2,y],k:K,r:12,m:i?5:5});if(i)links.push([W/2,y-26,W/2,y]);y+=h+26});
 return {clean:[[649,430,16,200],[1207,380,25,130],[921,420,20,120],[1483,500,25,90],[1563,630,20,40],[1310,600,16,40]],w:W,h:Math.ceil(y-10),scale:2,dots:true,items,links}})() } };
