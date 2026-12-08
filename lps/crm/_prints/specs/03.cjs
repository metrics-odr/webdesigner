const G='#6c6b7a', K='#16161c', P='rgb(111,79,245)', GR='rgb(87,160,85)', LP='rgb(226,220,253)', ML='rgb(212,202,251)';
const meta=(x,y,t,al,cv)=>['meta',x,y,t,{fit:['Teste Meta ·',74.7],mark:'dot',markColor:GR,align:al,off:al==='left'?9:9,color:al==='left'?G:ML,cover:cv}];
module.exports={ src:'conversa-janela-24h-template.png', name:'03-janela-24h',
ops:[
 // cabeçalho
 ['rect',36,41,26,20,[49,36]], ['text',49.5,51.5,'CD',{size:19,weight:500,color:P,align:'center'}],
 ['text',87.4,32.6,'Camila Duarte',{weight:500,color:K,fit:['Eduardo Mezzavilla Pessoal',259],bg:[85,18,330,28,'#fff']}],
 ['text',87.4,56.8,'+5511987654321 · Atendente · com você',{color:G,fit:['+558194880092 · Atendente · com você',273],bg:[85,46,340,22,'#fff']}],
 ['chip',95,77.9,'Comercial',{size:14.5,weight:500,color:GR,bg:'rgb(235,243,234)',h:19,dot:true,cover:[92,66,120,24,'#fff']}],
 // divisor
 ['text',383,154,'CONVERSA PELO CANAL COMERCIAL · 03/12, 21:06',{color:GR,align:'center',fit:['CONVERSA PELO CANAL TESTE META · 03/12, 21:06',350.5],bg:[204,144,360,20,[300,175]]}],
 // balões
 meta(48,233.7,'Comercial · 03/12','left',[41,224,150,19,'#fff']),
 ['text',502.6,283,'Marina Souza',{weight:600,color:LP,fit:['Eduardo Mezzavilla',128],bg:[499,273,150,20,[700,290]]}],
 meta(704,336,'Comercial · 03/12 Na fila','right',[522,326,186,20,[700,345]]),
 ['text',399,409,'Marina Souza',{weight:600,color:'rgb(166,83,15)',fit:['Eduardo Mezzavilla',127],bg:[396,399,150,20,'rgb(254,251,236)']}],
 ['meta',703,461,'Comercial · 03/12',{fit:['Teste Meta ·',74.7],mark:'dot',markColor:GR,align:'right',off:9,color:G,cover:[570,452,136,18,'rgb(254,251,236)']}],
 ['text',527,512,'Marina Souza',{weight:600,color:LP,fit:['Eduardo Mezzavilla',127.4],bg:[524,503,150,18,[700,520]]}],
 ['text',527.4,538,'Quer saber os valores?',{color:'#fff',fit:['Olá, como posso ajudá-lo',201],bg:[524,526,185,24,[700,570]]}],
 meta(704,564.7,'Comercial · 03/12 Entregue','right',[526,555,182,19,[700,575]]),
 ['text',512,614.2,'Marina Souza',{weight:600,color:LP,fit:['Eduardo Mezzavilla',127],bg:[509,604,150,18,[700,625]]}],
 ['text',512.7,640,'Te envio os valores?',{color:'#fff',fit:['Olá, como posso ajudá-lo',201],bg:[509,628,205,24,[700,625]]}],
 ['rect',506,654,216,12,[700,625]],
 // canal na caixa de resposta
 ['chip',203,688,'Comercial',{size:14.5,weight:500,color:GR,bg:'rgb(232,243,232)',h:23,dot:true,arrow:true,cover:[200,675,135,26,'#fff']}],
 // painel do contato
 ['rect',796,37,24,20,[808,29]], ['text',808,47.5,'CD',{size:19,weight:500,color:P,align:'center'}],
 ['text',848.7,37.3,'Camila Duarte',{weight:500,color:K,fit:['Eduardo Mezzavilla Pessoal',259.3],bg:[845,22,330,30,'#fff']}],
 ['text',848.7,62,'+5511987654321',{color:G,fit:['+558194880092',115],bg:[845,52,150,20,'#fff']}],
 ['text',936.7,328,'Vendas',{color:K,fit:['ESM - Vendas',96.7],bg:[932,317,110,22,'#fff']}],
 ['text',936.7,488,'Marina Souza',{color:K,fit:['Eduardo Mezzavilla',132],bg:[932,477,146,22,'#fff']}],
 ['text',940,587.3,'Camila Duarte',{color:K,fit:['Eduardo Mezzavilla Pessoal',212],bg:[935,574,225,26,'#fff']}],
 ['text',940,696,'@camiladuarte',{color:K,fit:['@eduardosmrm',124.7],bg:[935,683,150,26,'#fff']}],
 ['text',923.3,741.3,'+5511987654321',{color:K,fit:['+558194880092',134.7],bg:[920,730,170,22,'#fff']}],
 ['text',965.5,434,'1.800,00',{color:K,size:17.4,bg:[960,420,100,28,'#fff']}],
 ['text',940,641,'camila.duarte@gmail.com',{color:K,fit:['Camila Duarte',107],bg:[936,626,215,30,'#fff']}],
],
crops:{ desktop:[0,0,1188,904,1], ficha:[763,0,425,904,1] },
mobile:{ conversa:(()=>{const it=[
 {s:[24,8,380,86],d:[5,0],k:1,r:0,m:0},
 {s:[783,87,384,34],d:[3,104],k:1,r:9,m:0},
 {s:[27,184,168,70],d:[10,150],k:1,r:14,m:0},
 {s:[485,264,237,93],d:[143,232],k:1,r:14,m:0},
 {s:[380,367,342,112],d:[40,337],k:1,r:14,m:0},
 {s:[509,493,213,91],d:[170,462],k:1,r:14,m:0},
 {s:[20,672,330,32],d:[0,566],k:1,r:0,m:0},
 {s:[14,725,340,34],d:[0,606],k:1,r:0,m:0},
 {s:[17,766,440,134],d:[0,650],k:.88,r:12,m:0},
 {s:[599,840,134,44],d:[268,715],k:.88,r:8,m:0},
 ];return {bands:[[0,0,390,100,'#fff'],[0,560,390,240,'#fff']],w:390,h:772,scale:2,bg:'rgb(246,246,249)',items:it,links:[]}})() } };
