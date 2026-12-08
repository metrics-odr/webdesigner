const G='#6c6b7a', K='#16161c', P='rgb(111,79,245)', W='#fff';
module.exports={ src:'gatilhos-por-etapa.png', name:'07-gatilhos-por-etapa',
ops:[
 ['text',27,37,'Gatilhos: Vendas',{weight:500,color:K,fit:['Gatilhos: ESM - Vendas',265],bg:[24,20,330,34,W]}],
 ['pill',1211,51,'Vendas',{size:17,color:'rgb(109,74,255)',bg:'rgb(238,234,253)',h:40,pad:13,cover:[1138,27,150,48,W]}],
],
crops:{ desktop:[0,0,1595,891,1] },
mobile:{ mobile:(()=>{const it=[];
 it.push({s:[24,20,330,36],d:[14,14],k:1,r:0,m:0});
 it.push({txt:{lines:['O que acontece sozinho quando um card é criado','ou chega em cada etapa.'],x:14,y:72,size:13.3,color:'rgb(108,107,122)',lh:19}});
 it.push({s:[1138,27,262,48],d:[10,104],k:.95,r:0,m:0});
 it.push({s:[1415,28,152,47],d:[14,156],k:.9,r:10,m:0});
 const cols=[18,393,768,1143];
 cols.forEach((x,i)=>it.push({s:[x,124,362,136],d:[15,222+i*146],k:.97,r:14,m:0}));
 return {bands:[[0,0,390,206,'#fff']],w:390,h:222+4*146,scale:2,bg:'rgb(246,246,249)',items:it,links:[]}})() } };
