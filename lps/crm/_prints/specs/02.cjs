const G='#6c6b7a', K='#16161c', P='rgb(111,79,245)';
module.exports={ src:'caixa-de-entrada-conversa.png', name:'02-caixa-de-entrada',
ops:[
 // lista de conversas
 ['rect',20,176,26,18,[32,170]], ['text',32,186,'CD',{size:14,weight:500,color:P,align:'center'}],
 ['text',62,178,'Camila Duarte',{weight:500,color:K,fit:['Eduardo Mezzavilla Corporati…',199.5],bg:[60,168,208,22,[300,170]]}],
 ['text',62,195.5,'Me conta o que você procura?',{color:G,fit:['Me confirma sua especialidade?',175],bg:[60,187,208,18,[300,170]]}],
 ['rect',20,238,24,17,[32,236]], ['text',32,247,'MP',{size:14,weight:500,color:P,align:'center'}],
 ['text',62,239,'Marcos Pereira',{weight:500,color:K,fit:['Eduardo Mezzavilla Pessoal',181.5],bg:[60,229,200,22,[300,250]]}],
 ['text',62,257,'Oi, tudo bem?',{size:11.9,color:G,bg:[60,248,120,18,[300,250]]}],
 ['rect',26,299,12,17,[32,296]], ['text',32,308,'J',{size:14,weight:500,color:P,align:'center'}],
 ['text',62,300,'Juliana Rocha',{size:13.9,weight:500,color:K,bg:[60,290,200,22,[300,310]]}],
 ['text',62,318,'Pode me passar os valores?',{size:11.9,color:G,bg:[60,309,245,18,[300,310]]}],
 // cabeçalho da conversa
 ['rect',344,24,24,16,[356,15]], ['text',356,32,'CD',{size:14,weight:500,color:P,align:'center'}],
 ['text',386,22.5,'Camila Duarte',{weight:500,color:K,fit:['Eduardo Mezzavilla Corporativo',236],bg:[384,10,300,24,[900,20]]}],
 ['text',386,43.5,'+5511987654321 · Atendente · com você',{color:G,fit:['+558197492719 · Atendente · com você',208],bg:[384,35,218,17,[900,20]]}],
 ['chip',614,43.5,'Comercial',{size:11,weight:500,color:'rgb(74,100,226)',bg:'rgb(233,236,251)',h:14.5,dot:true,cover:[600,34,160,18,[900,20]]}],
 // divisor do canal
 ['rect',338,95,938,19,[700,130]],
 ['rect',338,104,308,1,'rgb(189,197,241)'],['rect',956,104,320,1,'rgb(189,197,241)'],['avatar',659.5,104.5,3.6,'rgb(74,100,226)','',P,1],
 ['text',806,104,'CONVERSA PELO CANAL COMERCIAL · 07/12, 22:14',{size:11.6,color:'rgb(74,100,226)',align:'center',weight:400,ls:0}],
 
 // balões
 ['meta',355,168.5,'Comercial · 07/12',{size:11.5,mark:'dot',align:'left',off:7,cover:[349,160,160,17,'#fff']}],
 ['meta',1261,250.5,'Comercial · 07/12 Entregue',{size:11.5,mark:'ring',markColor:'rgb(195,181,251)',align:'right',color:'rgb(212,202,251)',cover:[1052,242,212,17,[1100,262]]}],
 ['text',1055.5,310,'Me conta o que você procura?',{color:'#fff',fit:['Me confirma sua especialidade?',204.5],bg:[1052,298,216,24,[1100,330]]}],
 ['meta',1261,331.5,'Comercial · 07/12 Entregue',{size:11.5,mark:'ring',markColor:'rgb(195,181,251)',align:'right',color:'rgb(212,202,251)',cover:[1052,323,212,17,[1100,340]]}],
 ['pill',806.5,368,'07/12 · Contato virou lead no funil “Vendas”, etapa “Novo contato”',{size:11.5,color:G,bg:'#fff',h:19,pad:10,cover:[612,356,390,24,[700,380]]}],
 ['meta',355,428.5,'Comercial · 07/12',{size:11.5,mark:'dot',align:'left',off:7,cover:[349,420,160,17,[480,440]]}],
 ['text',800,586,'Você já trabalha com automações de WhatsApp e API Oficial?',{color:'#fff',fit:['Seu consultório já trabalha com automações de WhatsApp e API Oficial?',461],bg:[796,574,470,24,[1000,556]]}],
 ['meta',1261,607,'Comercial · 07/12 Entregue',{size:11.5,mark:'ring',markColor:'rgb(195,181,251)',align:'right',color:'rgb(212,202,251)',cover:[1052,598,212,17,[1000,556]]}],
 ['meta',1261,688,'Comercial · 07/12 Entregue',{size:11.5,mark:'ring',markColor:'rgb(195,181,251)',align:'right',color:'rgb(212,202,251)',cover:[1052,680,212,17,[1100,700]]}],
 ['text',1055.5,749,'Me conta o que você procura?',{color:'#fff',fit:['Me confirma sua especialidade?',204.5],bg:[1052,738,216,21,[1100,725]]}],
 // canal na caixa de resposta
 ['chip',479,777.5,'Comercial',{size:12,weight:500,color:'rgb(74,100,226)',bg:'rgb(233,236,251)',h:19,dot:true,arrow:true,cover:[476,766,170,23,'#fff']}],
 // painel do contato
 ['avatar',1347,34,19.5,'#eeeafd','CD',P,18],
 ['text',1379.5,26,'Camila Duarte',{weight:500,color:K,fit:['Eduardo Mezzavilla Corporativo',235.5],bg:[1376,13,272,26,'#fff']}],
 ['text',1379.5,47,'+5511987654321',{color:G,fit:['+558197492719',84],bg:[1376,39,150,16,'#fff']}],
 ['text',1450,261,'Vendas',{color:K,fit:['ESM - Vendas',77.5],bg:[1446,251,90,20,'#fff']}],
 ['text',1450,388.5,'Marina Souza',{color:K,fit:['Eduardo Mezzavilla',106],bg:[1446,378,112,20,'#fff']}],
 ['text',1452.5,468,'Camila Duarte',{color:K,fit:['Eduardo Mezzavilla Corporat',180.5],bg:[1448,456,194,24,'#fff']}],
 ['text',1452,556,'@camiladuarte',{color:K,fit:['@eduardosmrm',100],bg:[1448,545,140,22,'#fff']}],
 ['text',1439,593,'+5511987654321',{color:K,fit:['+558197492719',99.5],bg:[1436,583,150,20,'#fff']}],
 ['text',1473.5,346,'1.800,00',{color:K,size:15.2,bg:[1470,335,80,22,'#fff']}],
 ['text',1452.5,512,'camila.duarte@gmail.com',{color:K,fit:['Camila Duarte',100],bg:[1448,500,186,24,'#fff']}],
],
crops:{ desktop:[0,0,1650,902,1], ficha:[1310,0,340,780,1] },
mobile:{ conversa:(()=>{const W=390,it=[],K=.975;let y=0;
 it.push({s:[330,0,400,62],d:[0,0],k:K,r:0,m:0});
 it.push({s:[338,129,180,58],d:[10,78],k:1,r:14,m:0});
 it.push({s:[1042,193,234,156],d:[146,150],k:1,r:14,m:0});
 it.push({s:[616,358,382,22],d:[4,318],k:.99,r:11,m:0});
 it.push({s:[338,388,180,58],d:[10,350],k:1,r:14,m:0});
 it.push({s:[786,452,490,172],d:[4,420],k:.78,r:14,m:0});
 it.push({s:[330,764,310,26],d:[8,568],k:1,r:0,m:0});
 it.push({s:[330,806,270,28],d:[8,604],k:1,r:0,m:0});
 return {bands:[[0,560,390,100,'#fff']],w:W,h:648,scale:2,bg:'rgb(246,246,249)',items:it,links:[]}})() } };
