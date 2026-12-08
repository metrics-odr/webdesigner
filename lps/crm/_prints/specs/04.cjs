const G='#6c6b7a', K='#16161c', P='rgb(111,79,245)', W='#fff';
module.exports={ src:'canais-whatsapp.png', name:'04-canais-whatsapp',
ops:[
 // menu lateral
 ['text',131.3,77.3,'Atelier Demo',{weight:500,color:'rgb(128,84,245)',align:'center',size:14.5,bg:[40,64,190,26,[20,77]]}],
 ['text',54,211,'Vendas',{size:14.2,color:'#4b5563',bg:[52,200,110,22,W]}],
 ['avatar',33,823,19.5,'#eeeafd','AL',P,14.5],
 ['rect',50,811,200,14,W],['rect',50,826,215,18,W],
 ['text',66,814.7,'Ana Lima',{weight:500,color:K,fit:['Eduardo Mezzavilla',139],bg:[64,804,190,22,W]}],
 ['text',66,834.7,'ana@atelierdemo.com.br',{color:G,fit:['eduardomezzavilla@gmail.co…',184],bg:[64,825,200,19,W]}],
 // canal 1 (recolhido)
 ['rect',360,143,26,17,[372,136]], ['text',372.7,152,'AT',{size:14.5,weight:500,color:P,align:'center'}],
 ['text',406,143.3,'Atendimento',{weight:500,color:K,fit:['Teste Meta',90],bg:[404,131,140,24,W]}],
 ['text',406,164,'+55 21 3000-5678',{color:G,fit:['+1 555 153-9921',98.7],bg:[404,155,130,18,W]}],
 // canal 2 (aberto)
 ['rect',350,206,46,46,W], ['avatar',372.7,228,19.5,'#eeeafd','CM',P,14.5],
 ['text',406,218.7,'Comercial',{weight:500,color:K,fit:['Eduardo - Comercial',166],bg:[404,206,200,24,W]}],
 ['text',406,240,'+55 11 3000-1234',{color:G,fit:['+55 81 7904-1165',104.7],bg:[404,231,150,18,W]}],
 ['text',322,292,'ID do número 1049275836401728 · WABA 1182746503928174',{color:G,fit:['ID do número 1497026076825162 · WABA 1718010873667836',368.7],bg:[320,283,420,18,[900,292]]}],
 ['text',337,384,'Comercial',{color:K,fit:['Eduardo - Comercial',142],bg:[333,372,200,24,W]}],
 // dados da Meta
 ['rect',340,505,44,44,W], ['avatar',358.7,524,17.5,'#eeeafd','AD',P,13],
 ['text',384.7,524,'Atelier Demo',{weight:500,color:K,fit:['Eduardo Mezzavilla',139],bg:[382,512,170,24,W]}],
 ['text',734,517.3,'+55 11 3000-1234',{weight:500,color:K,fit:['+55 81 7904-1165',125],bg:[732,506,170,22,W]}],
 ['text',1110.5,518,'10.000 contatos / 24 horas',{weight:500,color:K,fit:['250 contatos / 24 horas',175],bg:[1108,506,230,24,W]}],
 ['text',340.7,636.7,'1182746503928174',{weight:500,color:K,fit:['1718010873667836',138],bg:[338,625,170,22,W]}],
],
crops:{ desktop:[0,0,1910,876,1], card:[300,100,1590,740,1] },
mobile:{ canal:(()=>{const it=[],cell=(sx,sy,w,h,dx,dy)=>it.push({s:[sx,sy,w,h],d:[dx,dy],k:1,r:0,m:0});
 cell(340,200,280,58,12,10);
 cell(1657,216,106,24,12,78); cell(1770,216,92,24,126,78);
 cell(322,284,375,17,12,118);
 it.push({txt:{lines:['Coexistência: também funciona no app WhatsApp Business','do celular. O que você enviar por lá aparece aqui.'],x:12,y:151,size:12.4,color:'rgb(34,120,45)',lh:19}});
 cell(340,436,200,18,12,196); cell(1735,436,110,18,268,196);
 const c=[340,734,1109,1485];
 cell(c[0],482,190,66,8,220); cell(c[1],482,190,66,202,220);
 cell(c[2],482,190,66,8,296); cell(c[3],482,190,66,202,296);
 cell(c[0],600,194,52,8,372); cell(c[1],600,190,52,202,372);
 cell(c[2],600,190,52,8,436); cell(c[3],600,190,52,202,436);
 return {w:390,h:500,scale:2,bg:'#fff',items:it,links:[]}})() } };
