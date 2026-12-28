const $=s=>document.querySelector(s);
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
function house(active){
 const ink='#282c26',paper='#f8f4e9',red='#d6562b';
 $('#house').innerHTML=`<defs>
 <pattern id="lines" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 4L4 0" stroke="${ink}" stroke-width=".85"/></pattern>
 <filter id="rough" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence baseFrequency=".38" numOctaves="3" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="2.4"/></filter></defs>
 <g filter="url(#rough)"><circle cx="324" cy="127" r="104" fill="${red}"/>
 <g stroke="${ink}" stroke-width="1.6" fill="${paper}">
 <path d="M14 486h430M41 490h338m-290 5h249M2 194Q230 310 458 145M4 197Q230 319 458 155" fill="none"/>
 <path d="M99 482V161l63-73 205 68v326Z" fill="url(#lines)"/>
 <path d="M135 93V51h31v49M131 51v-7h39v7ZM299 104V60h24v58M296 60v-6h30v6Z"/>
 <path d="M90 164l48-80h162l77 80Z" fill="${ink}"/>
 ${repeat(18,i=>`<path d="M${139+i*9} 87l${-43+i*6.5} 73" stroke="#ada99a" stroke-width=".8"/>`)}
 <path d="M97 164h271v320H97Z" fill="#e8ddc4"/>
 ${repeat(3,i=>`<g transform="translate(0 ${i*105})"><path d="M94 166h275v9H94Z" fill="url(#lines)"/><path d="M89 159h285v7H89Z"/><path d="M104 175v89m254-89v89"/>${repeat(7,j=>`<path d="M108 ${180+j*13}h10m227 0h9M221 ${182+j*13}h18" stroke-width=".7"/>`)}</g>`)}
 ${repeat(6,i=>`<g transform="translate(${135+i%2*130} ${183+105*Math.floor(i/2)})">
 <path d="M-6 69V18Q32-21 70 18v51Z" fill="url(#lines)"/>
 <path d="M0 69V19Q32-13 64 19v50Z" fill="${active===i?red:ink}"/>
 <path d="M2 22h60M32 6v63M3 27h58" stroke="${paper}" stroke-width="2"/>
 <path d="M3 29v36l13-36ZM61 29v36L50 29Z" fill="${paper}"/>
 ${active===i?'<circle cx="41" cy="43" r="7" fill="#262821"/><path d="M30 69q3-35 22-12l3 12" fill="#262821"/>':''}
 <path d="M-9 68h82v6H-9Z"/><path d="M-7 78h77M-14 54h92v14h-92Z" fill="none"/>
 ${repeat(13,j=>`<path d="M${j*7-10} 55v13"/>`)}
 </g>`)}
 <path d="M91 480h281v6H91ZM112 172v304m5-304v304M206 83V19m-24 10h50m-43 9h36m-31 9h25"/>
 <path fill="${ink}" d="M36 484V338H25l-5-29 17-11 17 11-5 29H40v146ZM18 309h38L37 296Z"/><path d="M26 313h21l-3 21H30Z"/>
 ${repeat(3,i=>`<path transform="translate(${52+i*33} ${89-[0,36,19][i]})" d="M0 0q9-2 14 6 3-10 15-11-11 4-14 15Z" fill="${ink}"/>`)}
 </g></g>`;
}
// Randomized depth-first search with backtracking finds a Hamiltonian path.
// The first edge of every later block starts at the preceding block's tail.
const names=Object.keys(story);
let tail=null, previous=[], round=0;
function plan(){
 const path=[], seen=new Set();
 function visit(from){
   if(path.length===names.length)return true;
   const options=from===null?names:Object.keys(story[from][1]);
   const choices=options.filter(x=>!seen.has(x)).map(x=>({
     x, rank:Math.random()+(path.length<4&&previous.slice(-4).includes(x)?1:0)
   })).sort((a,b)=>a.rank-b.rank);
   for(const {x} of choices){
     path.push(x);seen.add(x);
     if(visit(x))return true;
     path.pop();seen.delete(x);
   }
   return false;
 }
 if(!visit(tail))throw Error('No complete route from '+tail);
 return path;
}
function more(){
 const path=plan(), block=document.createDocumentFragment();
 const act=round%takes.length, take=takes[act];
 function paragraph(text){
   const p=document.createElement('p');
   p.textContent=text;
   block.append(p);
 }
 if(round && !act)paragraph(replay);
 paragraph(take.open);
 if(round===0)paragraph(take.cue+path[0]+'.');
 else if(act===0)paragraph(take.cue+tail+' to get things going.');
 else paragraph(take.cue);
 for(const [i,x] of path.entries()){
   const bridge=i===0&&round===0?'':story[tail][1][x]+' ';
   paragraph(bridge+story[x][0][act]);
   tail=x;
 }
 paragraph(take.close);
 const first=block.firstChild;
 $('#copy').append(block);
 if(round===0)house(names.indexOf(path[0])%6);
 else {first.tabIndex=-1;first.focus({preventScroll:true});first.scrollIntoView({block:'start'});}
 previous=path;round++;
}
$('#more').onclick=more;
$('#shuffle').onclick=()=>{
 const old=previous[0];
 $('#copy').replaceChildren();tail=null;round=0;previous=[old];
 more();window.scrollTo(0,0);
};
more();
