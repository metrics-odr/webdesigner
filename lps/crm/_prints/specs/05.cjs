// Sem dado pessoal: só recorte do modal (sem o fundo desfocado) e a versão mobile em coluna.
module.exports={ src:'configurar-etapas-funil.png', name:'05-configurar-etapas', ops:[
 ...[[241,'3 cards'],[309,'2 cards'],[377,'3 cards'],[445,'2 cards'],[513,'1 card'],[581,'2 cards'],[649,'4 cards']].map(([y,s])=>['text',638.8,y,s,{color:'rgb(108,107,122)',align:'right',fit:['2 cards',45],bg:[585,y-10,56,20,'#fff']}]),
],
mobile:{
 desktop:{w:610,h:722,scale:2,bg:'transparent',items:[{s:[101,43,610,722],d:[0,0],k:1,r:12,m:0}]},
 mobile:(()=>{const it=[],sh=[],K=.86;
  it.push({s:[121,59,200,36],d:[14,14],k:1,r:0,m:0});
  it.push({s:[672,66,20,22],d:[356,20],k:1,r:0,m:0});
  it.push({txt:{lines:['Arraste para mudar a ordem, clique no nome para','renomear. O tipo define o que é pedido ao mover um','lead para a etapa.'],x:14,y:62,size:12.6,color:'rgb(108,107,122)',lh:18.5}});
  it.push({s:[121,157,300,46],d:[14,122],k:1,r:0,m:0});
  const sel=[[420,516],[420,516],[431,527],[419,557],[420,516],[420,516],[420,512],[430,518]], cnt=[1,1,1,1,1,1,1,1];
  for(let k=0;k<8;k++){const y=213+68*k, dy=184+k*56;
   sh.push({x:6,y:dy,w:378,h:47,r:10,fill:'#fff',stroke:'rgb(230,230,237)'});
   it.push({s:[133,y+4,205,50],d:[12,dy+1],k:K,r:0,m:0,m0:0});
   const [a,b]=sel[k]; it.push({s:[a,y+4,b-a,50],d:[194,dy+1],k:K,r:0,m:0});
   it.push({s:[592,y+4,50,50],d:[316,dy+1],k:K,r:0,m:0});
   it.push({s:[660,y+4,18,50],d:[361,dy+1],k:K,r:0,m:0});}
  return {w:390,h:642,scale:2,bg:'#fff',shapes:sh,items:it,links:[]}})() } };
