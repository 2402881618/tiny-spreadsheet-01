import f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const TK=/\s*(?:([\d.]+)|(".*?")|([A-Z]\d+(?::\w+)?)|(\w+)|([<>=]+|[-+*/^&%(),]))/gy;
const NR=/^\s*([+-]?\d+(?:\.\d*)?)(%?)\s*$/;
const ER=e=>{throw e},er=v=>v&&v[0]=='#';
const rc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function ps(s){
 s=s.replace(/\$/g,'');
 const t=[...s.matchAll(TK)];let i=0;
 const op=v=>t[i]&&t[i][5]==v;
 const bin=(n,o)=>()=>{let a=n();while(o.includes(t[i]?.[5]))a=[5,t[i++][5],a,n()];return a};
 const pr=()=>{
  const x=t[i++];
  let a;
  if(x[5]=='-'||x[5]=='+'){a=pr();if(x[5]=='-')a=[3,'-',a]}
  else if(x[1])a=[0,+x[1]];
  else if(x[2])a=[0,x[2].slice(1,-1)];
  else if(x[3]){const p=x[3].split(':'),c=rc(p[0]),d=rc(p[1]||p[0]);a=[1,Math.min(c[0],d[0]),Math.min(c[1],d[1]),Math.max(c[0],d[0]),Math.max(c[1],d[1]),+!p[1]]}
  else if(x[4]){if(op('(')){i++;const g=[];while(!op(')'))g.push(cm()),op(',')&&i++;i++;a=[4,x[4],g]}else a=({TRUE:[0,true],FALSE:[0,false]})[x[4]]||[2,x[4]]}
  else{a=cm();i++}
  for(;op('%');i++)a=[3,'%',a];
  return a;
 };
 let cm=pr;
 for(const o of['^','*/','+-','&','=<><=>=>='])cm=bin(cm,o);
 return cm();
}
function wb(text){
 const M=[],od=[];
 for(const L of text.trim().split('\n')){
  const[f,s]=L.split('\t'),[c,r]=rc(f),k=r*32+c;
  if(s[0]=='='){M[k]={a:ps(s.slice(1))};od.push([f,c,r])}
  else M[k]={v:s[0]=="'"?s.slice(1):s=='TRUE'||s=='FALSE'?s[0]=='T':s&&!isNaN(+s)?+s:s};
 }
 const wk=(n,o)=>{if(n[0]==1){for(let r=n[2],c;r<=n[4];r++)for(c=n[1];c<=n[3];c++){const j=r*32+c;M[j]?.a&&o.add(j)}}else for(const x of n[0]==4?n[2]:[n[2],n[3]])if(x)wk(x,o)};
 const dp={};
 for(const k in M){const x=M[k];if(x.a){const s=new Set();wk(x.a,s);dp[k]=s}}
 const ci=new Set();
 for(const k in dp){const K=+k,n=new Set(),s=[...dp[k]];while(s.length){const j=s.pop();if(j==K){ci.add(K);break}if(!n.has(j)){n.add(j);s.push(...dp[j])}}}
 const fin=x=>isFinite(x)?x:ER('#NUM!');
 const N=v=>typeof v=='number'?v:typeof v=='boolean'?+v:v==null?0:(m=>m?m[1]/100**!!m[2]:ER('#VALUE!'))(NR.exec(v));
 const T=v=>typeof v=='number'?`${+v.toPrecision(15)}`:typeof v=='boolean'?v?'TRUE':'FALSE':v??'';
 const B=v=>typeof v=='boolean'?v:typeof v=='number'?v!=0:v==null?false:({TRUE:true,FALSE:false})[v]??ER('#VALUE!');
 const df=t=>({number:0,string:''})[t]??false;
 const or=(a,b)=>{
  a??=df(typeof b);b??=df(typeof a);
  if(typeof a!=typeof b)return typeof a=='number'||typeof a=='string'&&typeof b=='boolean'?-1:1;
  if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase()}
  return(a>b)-(a<b);
 };
 const vl=(c,r)=>{
  const k=r*32+c,x=M[k];
  if(!x)return null;
  if(x.a){
   if(ci.has(k))ER('#CIRC!');
   if(x.v===undefined)try{x.v=ev(x.a)??0}catch(e){x.v=e}
  }
  return er(x.v)?ER(x.v):x.v;
 };
 const sv=(c,r)=>{try{return vl(c,r)}catch(e){return e}};
 const cl=n=>{const o=[];for(let r=n[2],c;r<=n[4];r++)for(c=n[1];c<=n[3];c++)o.push(sv(c,r));return o};
 const Z=a=>N(ev(a))|0;
 const gs=(a,f)=>{const o=[];for(const n of a)for(const v of n[0]==1?cl(n):[N(ev(n))]){if(er(v))throw v;typeof v=='number'&&o.push(v)}return f(o)};
 const sm=x=>x.reduce((s,v)=>s+v,0);
 const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(er(x)||typeof x!=typeof v)continue;const o=or(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
 const vc=(a,l,h)=>{if(a.length<l||a.length>h)ER('#VALUE!')};
 const G=(a,i)=>{const q=a[i];if(q[0]-1)ER('#VALUE!');return q};
 const sd=(a,l)=>{
  vc(a,1,2);
  const t=T(ev(a[0])),n=a[1]?Z(a[1]):1;
  return n<0?ER('#VALUE!'):n?l?t.slice(0,n):t.slice(-n):'';
 };
 const pt=(a,k)=>{
  vc(a,1,1);
  const n=N(ev(a[0]))|0;
  return n<61||n>2958465?ER('#NUM!'):+new Date((n-25569)*864e5).toISOString().slice(k?k*3+2:0,k*3+4);
 };
 const F={
  SUM:a=>gs(a,x=>fin(sm(x))),
  AVERAGE:a=>gs(a,x=>x.length?fin(sm(x)/x.length):ER('#DIV/0!')),
  MIN:a=>gs(a,x=>x.length?Math.min(...x):0),
  MAX:a=>gs(a,x=>x.length?Math.max(...x):0),
  COUNT:a=>{let n=0;for(const x of a){if(x[0]==1)for(const v of cl(x))typeof v=='number'&&n++;else try{const v=ev(x);if(v!=null){N(v);n++}}catch{}}return n},
  IF:a=>{vc(a,2,3);return B(ev(a[0]))?ev(a[1]):a[2]?ev(a[2]):false},
  VLOOKUP:a=>{
   vc(a,3,4);
   const v=ev(a[0]);
   if(v==null)ER('#N/A');
   const q=G(a,1);
   const c=Z(a[2]),ap=a[3]?B(ev(a[3])):1;
   if(c<1)ER('#VALUE!');
   if(c>q[3]-q[1]+1)ER('#REF!');
   const k=lk(v,cl([1,q[1],q[2],q[1],q[4]]),ap?1:0);
   if(k<0)ER('#N/A');
   return vl(q[1]+c-1,q[2]+k);
  },
  INDEX:a=>{
   vc(a,2,3);
   const q=G(a,0);
   let r=Z(a[1]),c=1;
   if(a[2])c=Z(a[2]);
   else q[2]==q[4]&&q[3]>q[1]&&(c=r,r=1);
   if(r<1||c<1)ER('#VALUE!');
   if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)ER('#REF!');
   return vl(q[1]+c-1,q[2]+r-1);
  },
  MATCH:a=>{
   vc(a,2,3);
   const v=ev(a[0]);
   if(v==null)ER('#N/A');
   const q=G(a,1);
   const t=a[2]?Math.sign(Z(a[2])):1;
   if(q[2]!=q[4]&&q[1]!=q[3])ER('#N/A');
   const k=lk(v,cl(q),t);
   return k<0?ER('#N/A'):k+1;
  },
  CONCAT:a=>{let s='';for(const n of a)for(const v of n[0]==1?cl(n):[ev(n)]){if(er(v))throw v;s+=T(v)}return s},
  LEFT:a=>sd(a,1),
  RIGHT:a=>sd(a,0),
  LEN:a=>{vc(a,1,1);return T(ev(a[0])).length},
  DATE:a=>{
   vc(a,3,3);
   const[y,m,d]=a.map(Z),s=Date.UTC(y,m-1,d)/864e5+25569;
   return y<1900||y>9999||s<61||s>2958465?ER('#NUM!'):s;
  },
  YEAR:a=>pt(a,0),
  MONTH:a=>pt(a,1),
  DAY:a=>pt(a,2),
 };
 function bn(o,a,b){
  if(o=='&')return T(a)+T(b);
  if('=<>'.includes(o[0])){
   const d=or(a,b);
   return{'=':d==0,'<>':d!=0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o];
  }
  let x=N(a),y=N(b);
  if(o=='/')return y==0?ER('#DIV/0!'):fin(x/y);
  if(o!='^')return fin(o=='+'?x+y:o=='-'?x-y:x*y);
  if(!x&&y<=0)return ER(y==0?'#NUM!':'#DIV/0!');
  return(x=Math.pow(x,y))!=x?ER('#NUM!'):fin(x);
 }
 const ev=n=>n[0]==0?n[1]:n[0]==1?n[5]?vl(n[1],n[2]):ER('#VALUE!'):n[0]==2?ER('#NAME?'):n[0]==3?n[1]=='%'?N(ev(n[2]))/100:-N(ev(n[2])):n[0]==4?F[n[1]]?F[n[1]](n[2]):ER('#NAME?'):bn(n[1],ev(n[2]),ev(n[3]));
 const fm=v=>typeof v=='string'?v[0]=='#'?v:'"'+v+'"':typeof v=='boolean'?v?'TRUE':'FALSE':`${v||0}`;
 return od.map(([f,c,r])=>f+'\t'+fm(sv(c,r))+'\n').join('');
}
for(const id of f.readdirSync(I))f.mkdirSync(O+'/'+id,{recursive:true}),f.writeFileSync(O+'/'+id+'/values.txt',wb(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
