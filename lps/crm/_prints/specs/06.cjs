const G='#6c6b7a', K='#16161c', P='rgb(111,79,245)', W='#fff';
module.exports={ src:'lista-de-automacoes.png', name:'06-lista-automacoes',
ops:[
 ['text',184.4,103.8,'Atelier Demo',{weight:500,color:'rgb(128,84,245)',align:'center',size:18.5,bg:[60,90,250,28,[40,104]]}],
 ['text',78.8,286,'Vendas',{size:18,color:'#4b5563',bg:[76,274,160,24,W]}],
 ['rect',80,775,270,14,W],
 ['avatar',50,791,27,'#eeeafd','AL',P,20],
 ['text',95,779,'Ana Lima',{weight:500,color:K,fit:['Eduardo Mezzavilla',190],bg:[93,766,260,26,W]}],
 ['text',95,806,'ana@atelierdemo.com.br',{color:G,fit:['eduardomezzavilla@gmail.co…',250],bg:[93,794,265,24,W]}],
 ['text',966,313,'Boas-vindas ao lead',{color:K,fit:['Médicos | Boas Vindas',221],bg:[962,298,245,30,W]}],
],
crops:{ desktop:[0,0,1895,852,1] },
mobile:{ mobile:(()=>{const it=[],sh=[];
 it.push({s:[413,20,180,40],d:[14,12],k:1,r:0,m:0});
 it.push({txt:{lines:['Gatilho + passos: responder, esperar, marcar','tag, mover no funil, chamar atendente.'],x:14,y:70,size:13.3,color:'rgb(108,107,122)',lh:19}});
 it.push({s:[1620,17,257,54],d:[14,102],k:.8,r:10,m:0});
 it.push({s:[413,153,432,320],d:[10,160],k:.86,r:14,m:0});
 it.push({s:[894,170,350,28],d:[22,452],k:1,r:0,m:0});
 sh.push({x:8,y:440,w:374,h:196,r:12,fill:'#fff',stroke:'rgb(230,230,237)'},{x:9,y:540,w:372,h:30,r:0,fill:'rgb(248,248,250)'});
 it.push({s:[894,296,320,38],d:[22,498],k:1,r:0,m:0});
 const lab=[[1249,232,70,22,22],[1533,232,60,22,212],[1655,232,50,22,292]], val=[[1248,298,235,30,22,24],[1532,298,100,30,212],[1655,298,125,30,292]];
 for(const l of lab) it.push({s:[l[0],l[1],l[2],l[3]],d:[l[4],545],k:.78,r:0,m:0});
 val.forEach((v,i)=>it.push({s:[v[0],v[1],v[2],v[3]],d:[v[4],578],k:.78,r:0,m:0}));
 it.push({txt:{lines:['A execução automática começa quando o WhatsApp','estiver conectado.'],x:14,y:660,size:12.8,color:'rgb(108,107,122)',lh:18.5}});
 return {bands:[[0,0,390,150,'#fff']],w:390,h:700,scale:2,bg:'rgb(246,246,249)',shapes:sh,items:it,links:[]}})() } };
