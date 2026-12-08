const G='#6c6b7a', K='#16161c', P='rgb(111,79,245)', W='#fff';
module.exports={ src:'lista-de-automacoes.png', name:'06-lista-automacoes',
ops:[
 ['text',184.4,103.8,'Atelier Demo',{weight:500,color:'rgb(128,84,245)',align:'center',size:18.5,bg:[60,90,250,28,[40,104]]}],
 ['text',78.8,286,'Vendas',{size:18,color:'#4b5563',bg:[76,274,160,24,W]}],
 ['rect',80,775,270,14,W],
 ['avatar',50,791,27,'#eeeafd','AL',P,20],
 ['text',95,779,'Ana Lima',{weight:500,color:K,fit:['Eduardo Mezzavilla',190],bg:[93,766,260,26,W]}],
 ['text',95,806,'ana@atelierdemo.com.br',{color:G,fit:['eduardomezzavilla@gmail.co…',250],bg:[93,794,265,24,W]}],

 // lista com mais automações: copia a linha real e empurra o rodapé da tabela
 ['copy',869,355,1010,60,869,699],
 ...[1,2,3,4].map(k=>['copy',869,270,1010,85,869,270+86*k]),
 ...[0,1,2,3].map(k=>['rect',870,355+86*k,1007,1,'rgb(238,238,243)']),
 ...[['Boas-vindas ao lead','Boas-vindas'],['Orçamento rápido','Boas-vindas'],['Follow-up 24 horas','Follow up'],['Follow-up 3 dias','Follow up'],['Recuperar lead frio','Recuperação']].flatMap(([n,p],k)=>[
   ['text',966,313+86*k,n,{color:K,fit:['Médicos | Boas Vindas',221],bg:[962,298+86*k,245,30,W]}],
   ['text',1655,313+86*k,p,{color:'#6c6b7a',fit:['Boas-vindas',120],bg:[1650,299+86*k,125,28,W]}]]),
 ['text',1118,184,'5 automações',{color:G,fit:['1 automação',103],bg:[1116,172,135,24,W]}],
 ['text',816,232,'5',{size:17.5,color:G,align:'center',bg:[806,220,22,24,[780,232]]}],
 ['text',816,283,'2',{size:17.5,color:G,align:'center',bg:[806,271,22,24,W]}],
 ['text',816,334,'2',{size:17.5,color:G,align:'center',bg:[806,322,22,24,W]}],
 ['text',816,385,'1',{size:17.5,color:G,align:'center',bg:[806,373,22,24,W]}],
],
crops:{ desktop:[0,0,1895,852,1] },
mobile:{ mobile:(()=>{const it=[],sh=[];
 it.push({s:[413,20,180,40],d:[14,12],k:1,r:0,m:0});
 it.push({txt:{lines:['Gatilho + passos: responder, esperar, marcar','tag, mover no funil, chamar atendente.'],x:14,y:70,size:13.3,color:'rgb(108,107,122)',lh:19}});
 it.push({s:[1620,17,257,54],d:[14,102],k:.8,r:10,m:0});
 it.push({s:[413,153,432,320],d:[10,160],k:.86,r:14,m:0});
 sh.push({x:8,y:440,w:374,h:440,r:12,fill:'#fff',stroke:'rgb(230,230,237)'},{x:9,y:482,w:372,h:28,r:0,fill:'rgb(248,248,250)'});
 it.push({s:[894,170,350,28],d:[22,452],k:1,r:0,m:0});
 for(const l of [[1249,232,70,22,22],[1533,232,60,22,212],[1655,232,50,22,292]]) it.push({s:[l[0],l[1],l[2],l[3]],d:[l[4],485],k:.78,r:0,m:0});
 for(let k=0;k<5;k++){const y=516+k*72, sy=86*k;
  it.push({s:[894,296+sy,320,38],d:[22,y],k:1,r:0,m:0});
  it.push({s:[1248,298+sy,235,30],d:[22,y+40],k:.78,r:0,m:0});
  it.push({s:[1532,298+sy,100,30],d:[212,y+40],k:.78,r:0,m:0});
  it.push({s:[1655,298+sy,125,30],d:[292,y+40],k:.78,r:0,m:0});
  if(k<4) sh.push({x:16,y:y+68,w:358,h:1,r:0,fill:'rgb(238,238,243)'});}
 it.push({txt:{lines:['A execução automática começa quando o WhatsApp','estiver conectado.'],x:14,y:904,size:12.8,color:'rgb(108,107,122)',lh:18.5}});
 return {bands:[[0,0,390,150,'#fff']],w:390,h:950,scale:2,bg:'rgb(246,246,249)',shapes:sh,items:it,links:[]}})() } };
