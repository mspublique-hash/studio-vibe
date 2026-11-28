/* Shared data for the home page and the booking page */
window.SV=(function(){
const SERV=[
  ["Cortes","Corte",30,60],["Cortes","Corte na máquina (degradê)",30,60],["Cortes","Corte social",30,60],["Cortes","Corte só na tesoura",30,65],
  ["Cortes","Degradê + pigmentação",45,100],["Cortes","Corte + pigmentação",45,100],["Cortes","Corte + hidratação capilar",45,95],["Cortes","Corte + depilação nasal",45,95],
  ["Cortes","Corte + sobrancelha e depilação nasal",45,110],["Cortes","Corte + sobrancelha",45,null],["Cortes","Corte só na tesoura + sobrancelha",45,null],
  ["Kids","Corte infantil",45,60],["Kids","Corte infantil só na tesoura",45,65],
  ["Barba","Barba",30,50],["Barba","Barba e pé do cabelo",30,60],["Barba","Barboterapia",45,60],["Barba","Barboterapia completa",45,70],["Barba","Pigmentação",30,40],["Barba","Pigmentação só da barba",15,30],
  ["Combos","Corte + barba",60,100],["Combos","Corte + barba e sobrancelha",60,120],["Combos","Corte + barba e depilação nasal",60,130],["Combos","Corte + barboterapia completa",60,130],["Combos","Depilação nasal e orelha",30,60],
  ["Prótese","Prótese capilar: avaliação",30,0],
  ["Cuidados","Acabamento",15,25],["Cuidados","Sobrancelha",15,20],["Cuidados","Depilação nasal",15,35],["Cuidados","Escova",15,25],["Cuidados","Hidratação capilar",15,35],["Cuidados","Limpeza de pele",30,50]
].map(([cat,name,min,price],id)=>({id,cat,name,min,price}));
const byName=n=>SERV.findIndex(s=>s.name===n);
const money=v=>v===null?"Consultar":v===0?"Grátis":"R$ "+v;
const CATS=["Cortes","Combos","Barba","Prótese","Kids","Cuidados"];
const CAT_NOTE={Cortes:"Máquina, tesoura e degradê sem marcação",Combos:"O pacote completo, com economia",Barba:"Navalha, toalha quente e desenho",Prótese:"Avaliação discreta e gratuita",Kids:"Paciência e capricho para os pequenos",Cuidados:"Acabamentos e tratamentos rápidos"};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* showcase: real work from the shop */
const SHOW=[
  {id:"degrade",name:"Degradê navalhado",cat:"Corte",img:"vit/degrade.webp",alt:"Cliente com degradê baixo sem marcação",line:"A transição que some na pele, sem uma linha marcada.",svc:"Corte na máquina (degradê)"},
  {id:"americano",name:"Americano texturizado",cat:"Corte",img:"vit/americano.webp",alt:"Cliente com topo cacheado e laterais em degradê",line:"Topo com movimento e cachos definidos, laterais limpas.",svc:"Corte na máquina (degradê)"},
  {id:"pigmentado",name:"Degradê pigmentado",cat:"Química",img:"vit/pigmentado.webp",alt:"Barbeiro finalizando um degradê pigmentado",line:"Preto no brilho que dura e deixa o desenho mais nítido.",svc:"Degradê + pigmentação"},
  {id:"social",name:"Clássico na máquina",cat:"Corte",img:"vit/atendimento.webp",alt:"Barbeiro cortando o cabelo de um cliente grisalho",line:"O corte de todo dia, feito com o cuidado de dia especial.",svc:"Corte social"},
  {id:"barba",name:"Barba desenhada",cat:"Barba",img:"vit/barba.webp",alt:"Cliente com barba cheia alinhada na navalha",line:"Contorno na navalha, toalha quente e hidratação.",svc:"Barba"},
  {id:"protese",name:"Prótese capilar",cat:"Prótese",img:"vit/protese-grisalha.webp",alt:"Cliente com prótese capilar grisalha de aspecto natural",line:"Natural até de perto, inclusive grisalha. Avaliação grátis.",svc:"Prótese capilar: avaliação"}
];
const HOURS="Todos os dias, 7h30 às 12h e 13h às 20h";
const PHONE="5577999918260";
const ADDR="Rua Paraíba, 2246, Universitário, Luís Eduardo Magalhães, BA";
const MAPS="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent("Stúdio Vibe Barbearia, Rua Paraíba 2246, Luís Eduardo Magalhães, BA");
const ROUTE="https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent("Rua Paraíba 2246, Luís Eduardo Magalhães, BA");
return{SERV,byName,money,CATS,CAT_NOTE,esc,SHOW,HOURS,PHONE,ADDR,MAPS,ROUTE};
})();
