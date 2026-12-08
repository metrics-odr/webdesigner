const SB='#fff';
module.exports={ src:'automacao-medicos-boas-vindas.png', name:'01-editor-automacao',
ops:[
 // marca do espaço de trabalho
 ['text',125.5,72,'Atelier Demo',{size:13.5,weight:500,color:'rgb(128,84,245)',align:'center',bg:[40,60,170,24,[30,72]]}],
 ['text',55,194,'Vendas',{size:13.5,color:'#4b5563',bg:[52,184,100,20,SB]}],
 // usuário
 ['avatar',36,833,19,'#ece9fe','AL','#6d4aff',15],
 ['text',66,825,'Ana Lima',{size:15,weight:500,color:'#111',bg:[64,814,176,22,SB]}],
 ['text',66,843,'ana@atelierdemo.com.br',{size:12.5,color:'#6b7280',bg:[64,834,176,18,SB]}],
 // nome da automação
 ['text',278,28,'Boas-vindas ao lead',{size:20,weight:600,color:'#111',bg:[276,12,300,34,[600,30]]}],
 ['text',283,263,'Boas-vindas ao lead',{size:14.5,color:'#111',bg:[278,248,270,30,[540,263]]}],
 // texto de bloco com especialidade
 ['text',1203,504,'Me conta o que você procura?',{size:11,color:'#111',bg:[1199,496,190,16,[1385,505]]}],
 // aviso "para revisar" (painel esquerdo)
 ['rect',262,528,300,100,'#fff'],
 // bloco Aguardar Resposta: tira "Revisar" e a borda de alerta
 ['rect',1620,396,52,18,[1600,412]],
 ['recolor',1448,396,10,206,'if(r>190&&g<200&&b<200&&r-g>25)return [229,231,235]'],
 ['recolor',1670,396,12,206,'if(r>190&&g<200&&b<200&&r-g>25)return [229,231,235]'],
 ['recolor',1448,597,240,9,'if(r>190&&g<200&&b<200&&r-g>25)return [229,231,235]'],
 // mancha no canto do canvas: repete o quadriculado limpo (período 125 px)
 ['copy',1210,744,300,60,1710,744],
],
mobile:(()=>{const K=1.35,W=360,src=[[638,455,78,32],[777,435,228,105],[1026,277,224,90],[1182,450,224,103],[1452,385,230,218]];let y=18;const items=[],links=[];src.forEach((s,i)=>{const w=s[2]*K,h=s[3]*K,x=(W-w)/2;items.push({s,d:[x,y],k:K,r:i?9:16,m:i?5:0});if(i)links.push([W/2,y-26,W/2,y]);y+=h+26;});return {mobile:{clean:[[718,460,24,22],[1008,322,16,213],[1160,440,16,66],[1253,340,22,32],[1408,480,17,66],[1430,480,19,40],[1684,380,16,90]],w:W,h:Math.ceil(y-8),scale:2,dots:true,items,links}}})(),
crops:{ desktop:[0,0,1917,911,1], canvas:[575,134,1342,730,1] } };
