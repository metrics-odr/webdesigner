const CHIP='rgb(240,252,245)', CT='rgb(56,120,88)';
const PEOPLE={ };
// card novo: copia o cartão real da etapa Qualificado e troca só os textos
const card=(cx,cy,n,ini,tag,tm,resp)=>[
 ['copy',975,322,284,142,cx-4,cy-4],
 ['rect',cx+14,cy+24,34,29,'rgb(238,234,253)'], ['text',cx+31,cy+38.5,ini,{size:17,weight:500,color:'rgb(111,79,245)',align:'center'}],
 ['text',cx+70.3,cy+22.7,n,{weight:600,color:'#16161c',size:16.2,bg:[cx+68,cy+11,205,24,'#fff']}],
 ['chip',cx+70,cy+50.5,tag,{size:12.8,weight:600,color:'rgb(78,54,176)',bg:'rgb(235,230,253)',h:19,padL:10.5,padR:10.5,cover:[cx+68,cy+39,100,24,'#fff']}],
 ['rect',cx+236,cy+43,18,17,CHIP], ['text',cx+239,cy+51,tm,{size:13,weight:600,color:CT}],
 ['rect',cx+11,cy+84,38,38,'#fff'], ['avatar',cx+29,cy+102.6,16,'#eeeafd',resp,'rgb(111,79,245)',12.5],
];
const cnt=(col,n)=>['text',609+315*col,271,String(n),{size:13,color:'#6c6b7a',align:'center',bg:[601+315*col,263,16,16,[603,266]]}];
const tot=(col,v)=>['text',353+315*col,292.5,v,{size:14.2,color:'#6c6b7a',fit:['R$ 0,00',55.7],bg:[351+315*col,283,110,19,'#fff']}];
const G='#6c6b7a', K='#16161c', P='rgb(111,79,245)', W='#fff', LP='#eeeafd', TG='rgb(78,54,176)';
const POP=[
 // limpa os "Sem negócios" das colunas que passam a ter cartões
 ['rect',654,340,296,40,[700,500]],['rect',1284,340,296,40,[700,500]],['rect',1599,340,296,40,[700,500]],
 ['text',337,202.5,'11',{weight:700,color:'#16161c',size:14.2,bg:[335,192,224,20,'#fff']}],
 ['text',358,202.5,'oportunidades de negócios',{color:'#6c6b7a',size:14.2}],
 cnt(0,3),cnt(1,2),cnt(2,3),cnt(3,2),cnt(4,1),
 tot(0,'R$ 4.350,00'),tot(1,'R$ 2.980,00'),tot(2,'R$ 5.670,00'),tot(3,'R$ 4.200,00'),tot(4,'R$ 890,00'),
 ...card(349,614,'Rafael Souza','RS','Anúncio','2h','AP'),
 ...card(664,326,'Marcos Pereira','MP','Indicação','5h','MS'),
 ...card(664,470,'Larissa Costa','LC','Anúncio','1d','RL'),
 ...card(979,470,'Paulo Henrique','PH','Anúncio','2d','AP'),
 ...card(979,614,'Fernanda Lima','FL','Site','3d','MS'),
 ...card(1294,326,'Thiago Alves','TA','Anúncio','1d','RL'),
 ...card(1294,470,'Patrícia Gomes','PG','Indicação','2d','AP'),
 ...card(1609,326,'Diego Martins','DM','Anúncio','4d','MS'),
];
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
 ['text',1049.3,348.6,'Eduarda Matos',{weight:600,color:K,fit:['Eduardo Mezzavilla Cor…',192.7],bg:[1047,337,200,24,W]}],
 ['text',1063,376.4,'Indicação',{weight:600,color:TG,fit:['Testes API',64],bg:[1055,367,75,19,[1053,376]]}],
 ['rect',990,412,36,36,W], ['avatar',1008,428.6,16,LP,'MS',P,12.5],

 ...POP,
],
crops:{ desktop:[0,0,1911,897,1] },
mobile:{ mobile:(()=>{const it=[],K=1.2,x=16;let y=112;
 it.push({s:[347,14,250,34],d:[14,14],k:1,r:0,m:0});
 it.push({s:[344,88,270,44],d:[10,56],k:.95,r:0,m:0});
 for(const s of [[338,246,298,360],[653,246,298,370],[968,246,298,360],[1283,246,298,370],[1598,246,298,226]]){it.push({s,d:[x,y],k:K,r:14,m:0});y+=s[3]*K+14;}
 return {bands:[[0,0,390,104,'#fff']],w:390,h:Math.ceil(y),scale:2,bg:'rgb(246,246,249)',items:it,links:[]}})() } };
