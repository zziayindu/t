import fs from'node:fs';
const p=process.env,I=p.MAKEFUN_INPUT_DIR??'/input',O=p.MAKEFUN_OUTPUT_DIR??'/output';
const[V,D,R,M,A,U,Q]='VALUE! DIV/0! REF! NAME? N/A NUM! CIRC!'.split(' ').map(e=>({e:'#'+e}));
const E=v=>v&&v.e,EB=-25569*864e5;
const NR=/^\s*([+-]?[\d.]+(?:e[+-]?\d+)?)\s*(%?)\s*$/i;
const TG=/([\d.]+)|("[^"]*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z]+)|(<>|<=|>=|[-+*/^&=<>%(),])/g;
function ps(s){const t=[...s.matchAll(TG)];let i=0,f;
const o=v=>t[i]?.[5]===v,et=v=>{if(!o(v))throw 0;i++};
const pr=()=>{const x=t[i++];if(!x)throw 0;
if(x[1]!==undefined)return['v',+x[1]];
if(x[2]!==undefined)return['v',x[2].slice(1,-1)];
if(x[3]!==undefined){const a=x[3].replaceAll('$','').split(':').map(m=>[m.charCodeAt(0)-64,+m.slice(1)]),b=a[1]||a[0];return['g',a[0][0],a[0][1],b[0],b[1]];}
if(x[4]!==undefined){const w=x[4].toUpperCase();
if(o('(')){i++;const a=[];while(!o(')')){a.push(f());if(!o(','))break;i++;}et(')');return['f',w,a];}
if(w=='TRUE'||w=='FALSE')return['v',w=='TRUE'];return['d',w];}
if(x[5]=='('){const e=f();et(')');return e;}throw 0;};
const un=()=>{let a=o('-')||o('+')?['u',t[i++][5],un()]:pr();while(o('%')){i++;a=['u','%',a];}return a;};
f=un;for(const q of['^','*/','+-','&','<><=>=']){const n=f;f=()=>{let a=n();while(q.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a;}}return f();}
function rb(x){const C={},fm=[];
for(const l of x.split('\n')){if(!l)continue;const[r,s]=l.split('\t'),c=r.charCodeAt(0)-64,w=+r.slice(1);
const z={c,r:w,k:r};
if(s[0]=='=')z.a=ps(s.slice(1));
else z.v=s[0]=="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?[\d.]+$/.test(s)?+s:s);
C[w*32+c]=z;if(z.a)fm.push(z);}
const nm2=(n,y)=>n[0]=='g'?y.c>=n[1]&&y.c<=n[3]&&y.r>=n[2]&&y.r<=n[4]:n[0]=='b'?nm2(n[2],y)||nm2(n[3],y):n[0]=='u'?nm2(n[2],y):n[0]=='f'?n[2].some(a=>nm2(a,y)):false;
const Dp=new Map();
for(const z of fm)Dp.set(z,new Set(fm.filter(y=>nm2(z.a,y))));
const cq=new Set();
for(const z of fm){const sn=new Set([z]),st=[...Dp.get(z)];
while(st.length){const y=st.pop();if(y==z){cq.add(z);break;}if(!sn.has(y)){sn.add(y);st.push(...Dp.get(y));}}}
const vl=(c,r)=>{const x=C[r*32+c];return!x?null:!x.a?x.v:cq.has(x)?Q:x.v===undefined?x.v=ev(x.a)??0:x.v;};
const N=v=>{if(typeof v!='string')return typeof v=='number'?v:v===null?0:E(v)?v:v?1:0;
const m=NR.exec(v);return m?m[2]?+m[1]/100:+m[1]:V;};
const T2=v=>typeof v=='string'?v:v===null?'':E(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const B=v=>{if(typeof v!='string')return typeof v=='boolean'?v:E(v)?v:v===null?false:v!==0;
return{TRUE:true,FALSE:false}[v.toUpperCase()]??V;};
const Rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bd=(x,y)=>x??(typeof y=='number'?0:typeof y=='string'?'':false);
const Or=(a,b)=>{a=bd(a,b);b=bd(b,a);
const x=Rk(a),y=Rk(b);if(x!=y)return x<y?-1:1;
if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b);};
const rc=n=>n[0]=='g'?n:null;
const co=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(vl(c,r));return o;};
const nm=a=>{const o=[];for(const x of a){const q=rc(x);
if(q){for(const v of co(q)){if(E(v))return v;typeof v=='number'&&o.push(v);}}
else{const v=N(ev(x));if(E(v))return v;o.push(v);}}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];
if(x===null||E(x)||typeof x!=typeof v)continue;const o=Or(x,v);
if(t==0){if(!o)return k;}else if(t==1?o<=0:o>=0)f=k;else break;}return f;};
const W=v=>E(v)?v:Math.trunc(v),G=x=>Number.isFinite(x)?x:U;
function ag(a,k){const s=nm(a);if(E(s))return s;let t=k>1?s[0]||0:0;
for(const x of s)t=k<2?t+x:k==2?(x<t?x:t):(x>t?x:t);
if(k==1)return s.length?G(t/s.length):D;return k<2?G(t):t;}
const FN={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of co(q))n+=typeof v=='number';continue;}
const v=ev(x);n+=typeof v=='number'||typeof v=='boolean'||(typeof v=='string'&&!E(N(v)));}return n;},
IF:a=>{const c=B(ev(a[0]));if(E(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false;},
VLOOKUP:a=>{const v=ev(a[0]);if(E(v))return v;if(v===null)return A;
const q=rc(a[1]);if(!q)return V;const c=W(N(ev(a[2])));if(E(c))return c;
const p=a.length==4?B(ev(a[3])):true;if(E(p))return p;
if(c<1)return V;if(c>q[3]-q[1]+1)return R;
const k=lk(v,co(['g',q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return A;return vl(q[1]+c-1,q[2]+k);},
INDEX:a=>{const q=rc(a[0]);if(!q)return V;
let r=W(N(ev(a[1])));if(E(r))return r;let c=1;
if(a.length==3){c=W(N(ev(a[2])));if(E(c))return c;}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1;}
if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R;return vl(q[1]+c-1,q[2]+r-1);},
MATCH:a=>{const v=ev(a[0]);if(E(v))return v;if(v===null)return A;
const q=rc(a[1]);if(!q)return V;let t=1;
if(a.length==3){t=W(N(ev(a[2])));if(E(t))return t;t=Math.sign(t);}
if(q[2]!=q[4]&&q[1]!=q[3])return A;const k=lk(v,co(q),t);return k<0?A:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?co(q):[ev(x)]){const t=T2(v);if(E(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{const t=T2(ev(a[0]));return E(t)?t:t.length;},
DATE:a=>{const p=[];for(const x of a){const n=W(N(ev(x)));if(E(n))return n;p.push(n);}
if(p[0]<1900||p[0]>9999)return U;const s=(Date.UTC(p[0],p[1]-1,1)+(p[2]-1)*864e5-EB)/864e5;
return s<61||s>2958465?U:s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function sd(a,l){const t=T2(ev(a[0]));if(E(t))return t;
const n=a.length==2?W(N(ev(a[1]))):1;if(E(n))return n;if(n<0)return V;
return l?t.slice(0,n):n==0?'':t.slice(-n);}
function pt(a,k){let n=N(ev(a[0]));if(E(n))return n;n=Math.floor(n);
if(n<61||n>2958465)return U;const t=new Date(EB+n*864e5);return+t.toJSON().slice(0,10).split('-')[k];}
function ev(n){switch(n[0]){
case'v':return n[1];
case'g':return n[1]==n[3]&&n[2]==n[4]?vl(n[1],n[2]):V;
case'd':return M;
case'u':{const v=ev(n[2]);if(n[1]=='+')return v;const x=N(v);return E(x)?x:n[1]=='%'?x/100:x==0?0:-x;}
case'f':{const f=FN[n[1]];return f?f(n[2]):M;}
case'b':{const op=n[1],a=ev(n[2]);
if(op=='&'){const s=T2(a);if(E(s))return s;const t=T2(ev(n[3]));return E(t)?t:s+t;}
if('<=>'.includes(op[0])){if(E(a))return a;const b=ev(n[3]);if(E(b))return b;
const o=Or(a,b);return o==0?op[0]=='='||op[1]=='=':o<0?op[0]=='<'||op=='<>' :op[0]=='>'||op=='<>';}
const x=N(a);if(E(x))return x;const y=N(ev(n[3]));if(E(y))return y;
if(op!='^')return op=='+'?G(x+y):op=='-'?G(x-y):op=='*'?G(x*y):y==0?D:G(x/y);
if(x==0&&y==0)return U;if(x==0&&y<0)return D;const p=Math.pow(x,y);return Number.isNaN(p)?U:G(p);}}}
const fv=v=>E(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+(v||0);
return fm.map(z=>z.k+'\t'+fv(vl(z.c,z.r))+'\n').join('');
}
for(const id of fs.readdirSync(I).sort()){fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',rb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}