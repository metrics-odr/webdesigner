const G='#6c6b7a', K='#16161c', P='rgb(111,79,245)', W='#fff', LP='#eeeafd', TG='rgb(78,54,176)';
module.exports={ src:'funil-kanban-esm-vendas.png', name:'10-funil-kanban',
ops:[
 // menu lateral
 ['text',156.7,86,'Atelier Demo',{weight:500,color:'rgb(128,84,245)',align:'center',size:15.5,bg:[60,74,190,24,[40,86]]}],
 ['text',68.7,236.7,'Vendas',{weight:500,color:P,fit:['ESM - Vendas',106],bg:[66,224,140,24,[240,236]]}],
 ['avatar',44.4,809.2,22.6,LP,'AL',P,16],
 ['text',82.8,800,'Ana Lima',{weight:500,color:K,fit:['Eduardo Mezzavilla',157.6],bg:[78,788,200,24,W]}],
 ['text',82.8,822,'ana@atelierdemo.com.br',{color:G,fit:['eduardomezzavilla@gmail.co…',206],bg:[78,812,225,20,W]}],
 // título e abas
 ['text',347,30.7,'Funil: Vendas',{weight:600,color:K,fit:['Funil: ESM - Vendas',226],bg:[344,14,260,34,W]}],
 ['rect',344,90,160,40,W],
 ['text',362.7,104,'Vendas',{weight:500,color:P,fit:['ESM - Vendas',114]}],
 ['rect',346.7,126,92,2,P],
 // card 1 (Novo contato)
 ['rect',372,352,28,25,[385,346]], ['text',385.3,364.5,'J',{size:17,weight:500,color:P,align:'center'}],
 ['text',419.3,348.7,'Juliana Rocha',{weight:600,color:K,fit:['Eduardo Mezzavilla Cor…',192.7],bg:[417,338,170,22,W]}],
 ['text',430,376.7,'Anúncio',{weight:600,color:TG,fit:['Diagnó…',51],bg:[424,368,66,17,[425,376]]}],
 // card 2 (Novo contato)
 ['rect',368,497,34,25,[385,488]], ['text',385.3,509.5,'CD',{size:17,weight:500,color:P,align:'center'}],
 ['text',419.3,494,'Camila Duarte',{weight:600,color:K,fit:['Eduardo Mezzavilla Cor…',192.7],bg:[417,482,205,24,W]}],
 ['rect',360,556,36,36,W], ['avatar',378,573.3,16,LP,'MS',P,12.5],
 // card (Qualificado)
 ['rect',991,350,40,28,[1010,344]], ['text',1010,364.5,'CD',{size:17,weight:500,color:P,align:'center'}],
 ['text',1049.3,348.6,'Camila Duarte',{weight:600,color:K,fit:['Eduardo Mezzavilla Cor…',192.7],bg:[1047,337,200,24,W]}],
 ['text',1063,376.4,'Indicação',{weight:600,color:TG,fit:['Testes API',64],bg:[1055,367,75,19,[1053,376]]}],
 ['rect',990,412,36,36,W], ['avatar',1008,428.6,16,LP,'MS',P,12.5],
],
crops:{ desktop:[0,0,1911,897,1] },
mobile:{ mobile:(()=>{const it=[],K=1.2,x=16;let y=112;
 it.push({s:[347,14,250,34],d:[14,14],k:1,r:0,m:0});
 it.push({s:[344,88,270,44],d:[10,56],k:.95,r:0,m:0});
 for(const [s] of [[[338,246,298,362]],[[653,246,298,130]],[[968,246,298,215]],[[1283,246,298,130]],[[1598,246,298,130]]]){const h=s[3]*K;it.push({s,d:[x,y],k:K,r:14,m:0});y+=h+14;}
 return {bands:[[0,0,390,104,'#fff']],w:390,h:Math.ceil(y),scale:2,bg:'rgb(246,246,249)',items:it,links:[]}})() } };
