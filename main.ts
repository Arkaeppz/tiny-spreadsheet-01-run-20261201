import fs from'node:fs';
const[V,D,F,A,U,C,Z]=['#VALUE!','#DIV/0!','#REF!','#N/A','#NUM!','#CIRC!','#NAME?'].map(s=>({e:s}));
const Q=v=>v&&v.e,K=x=>isFinite(x)?x:U;
const R=/^\s*([+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(Q(v))throw v;if(typeof v==='boolean')return v?1:0;const m=R.exec(v);if(m===null)throw V;return+m[1]/(m[5]?100:1)};
const T=v=>{if(typeof v==='string')return v;if(v===null)return '';if(Q(v))throw v;if(typeof v==='boolean')return v?'TRUE':'FALSE';return''+ +v.toPrecision(15)};
const B=v=>{if(typeof v==='boolean')return v;if(Q(v))throw v;if(v===null)return false;if(typeof v==='number')return v!==0;if(/^true$/i.test(v))return true;if(/^false$/i.test(v))return false;throw V};
const Y=v=>Q(v)?v.e:typeof v==='boolean'?v?'TRUE':'FALSE':typeof v==='string'?JSON.stringify(v):v+'';
const X=/\s*(?:(\d+(\.\d+)?)|("([^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(:\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][A-Za-z0-9_]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const tk=s=>{const o=[];let i=0;while(i<s.length){X.lastIndex=i;const m=X.exec(s);if(!m)throw 0;i=X.lastIndex;const g=m[1]?0:m[3]?1:m[5]?2:m[7]?3:4;o.push([g,g===0?+m[1]:g===1?m[3].slice(1,-1).replaceAll('""','"'):g===2?m[5].replaceAll('$',''):g===3?m[7].toUpperCase():m[8]])}return o};
const P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const ps=s=>{const t=tk(s.trim());let i=0;const o=v=>i<t.length&&t[i][0]===4&&t[i][1]===v;const e=v=>{if(!o(v))throw 0;i++};
const ex=p=>{let a=un();for(;;){const k=t[i];if((k&&k[0]===4?P[k[1]]||0:0)<p)break;i++;a=[7,k[1],a,ex(P[k[1]]+1)]}return a};
const pr=()=>{const k=t[i++];if(!k)throw 0;if(k[0]<2)return[0,k[1]];if(k[0]===2)return k[1].includes(':')?[2,...rr(k[1])]:[1,...cc(k[1])];if(k[0]===3){if(o('(')){i++;const a=[];if(!o(')'))for(;;){a.push(ex(1));if(!o(','))break;i++}e(')');return[6,k[1],a]}const u=k[1];return u==='TRUE'||u==='FALSE'?[0,u==='TRUE']:[3,u]}if(k[1]==='('){const x=ex(1);e(')');return x}throw 0};
const un=()=>{let a=o('-')||o('+')?[4,t[i++][1],un()]:pr();while(o('%')){i++;a=[5,a]}return a};
const y=ex(1);if(i<t.length)throw 0;y.r=t.filter(k=>k[0]===2).map(k=>k[1]);return y};
const cf=s=>s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const EP=Date.UTC(1899,11,30);
const rr=s=>{const[a,b]=s.split(':').map(cc),c=b||a;return[Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[0],c[0]),Math.max(a[1],c[1])]};
function sv(t){const at={};for(const l of t.split('\n')){if(!l)continue;const p=l.split('\t'),d=p[0],a=d.charCodeAt(0)-64,r=+d.slice(1),s=p[1];const f=s[0]==='=';let q=null;if(f)try{q=ps(s.slice(1))}catch{}at[r*32+a]={d,a,r,f,t:q||[2],v:f?undefined:cf(s)}}
const fs=Object.values(at).filter(x=>x.f);
for(const f of fs){const o=new Set();for(const s of f.t.r||[]){const r=rr(s);for(const g of fs)if(g.a>=r[0]&&g.a<=r[2]&&g.r>=r[1]&&g.r<=r[3])o.add(g)}f.dp=o}
const ci=new Set(),sn=new Set();
for(const f of fs){sn.clear();const st=[...f.dp];while(st.length){const x=st.pop();if(x===f){ci.add(f);break}if(sn.has(x))continue;sn.add(x);for(const w of x.dp)st.push(w)}}
const L=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x.f)return x.v;if(ci.has(x))return C;return x.v??=E(x.t)??0};
const rk=v=>({number:0,string:1}[typeof v]??2);
const bd={number:0,string:'',boolean:!1};
const cp=(a,b)=>a<b?-1:a>b?1:0;
const od=(a,b)=>{a=a??bd[typeof b];b=b??bd[typeof a];const p=rk(a),q=rk(b);if(p!==q)return cp(p,q);if(p===1)return cp(a.toLowerCase(),b.toLowerCase());return cp(a,b)};
const J=x=>x[0]===2?x:x[0]===1?[2,x[1],x[2],x[1],x[2]]:null;
const H=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(L(c,r));return o};
const wk=(a,f)=>{for(const x of a){const q=J(x);for(const v of q?H(q):[E(x)])f(v,q)}};
const M=a=>{const o=[];wk(a,(v,r)=>{if(Q(v))throw v;if(!r||typeof v==='number')o.push(r?v:N(v))});return o};
const lk=(v,l,t)=>{let f=-1;const r=rk(v);for(let k=0;k<l.length;k++){const x=l[k];if(x===null||Q(x)||rk(x)!==r)continue;const o=od(x,v);if(o*t>0)break;if(t===0){if(o===0)return k}else f=k}return f};
const S=x=>Math.trunc(N(E(x)));
const wr=(f,l,h)=>a=>a.length<l|a.length>h?V:f(a);
function sd(a,l){const t=T(E(a[0]));const n=S(a[1]??[0,1]);if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n)}
function pt(a,k){const n=S(a[0]);if(n<61||n>2958465)return U;const d=new Date(EP+n*864e5);return d['getUTC'+['FullYear','Month','Date'][k]]()+(k===1?1:0)}
const ag=(a,k)=>{const x=M(a);let s=0,m=x.length?x[0]:0;for(const v of x){s+=v;if(k===2&&v<m)m=v;if(k===3&&v>m)m=v}return k===0?K(s):k===1?x.length?K(s/x.length):D:m};
const G={
COUNT:a=>{let n=0;wk(a,(v,r)=>{if(typeof v==='number'||!r&&(typeof v==='boolean'||(typeof v==='string'&&R.test(v))))n++});return n},
IF:wr(a=>{const c=B(E(a[0]));return c?E(a[1]):a.length===3?E(a[2]):false},2,3),
VLOOKUP:wr(a=>{const v=E(a[0]);if(Q(v))throw v;if(v===null)return A;const q=J(a[1]);if(!q)return V;const c=S(a[2]);const p=B(a.length===4?E(a[3]):true);if(c<1||c>q[3]-q[1]+1)return c<1?V:F;const k=lk(v,H([2,q[1],q[2],q[1],q[4]]),+p);if(k<0)return A;return L(q[1]+c-1,q[2]+k)},3,4),
INDEX:wr(a=>{const q=J(a[0]);if(!q)return V;let r=S(a[1]),c=a.length===3?S(a[2]):1;if(a.length<3&&q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return F;return L(q[1]+c-1,q[2]+r-1)},2,3),
MATCH:wr(a=>{const v=E(a[0]);if(Q(v))throw v;if(v===null)return A;const q=J(a[1]);if(!q)return V;const t=a.length===3?Math.sign(S(a[2])):1;if(q[2]!==q[4]&&q[1]!==q[3])return A;const k=lk(v,H(q),t);return k<0?A:k+1},2,3),
CONCAT:a=>{let s='';wk(a,v=>{s+=T(v)});return s},
LEFT:wr(a=>sd(a,1),1,2),RIGHT:wr(a=>sd(a,0),1,2),
LEN:wr(a=>T(E(a[0])).length,1,1),
DATE:wr(a=>{const[y,m,d]=a.map(S);if(y<1900||y>9999)return U;const s=(Date.UTC(y,m-1,d)-EP)/864e5;return s>=61&&s<=2958465?s:U},3,3)};
['SUM','AVERAGE','MIN','MAX'].forEach((n,k)=>G[n]=a=>ag(a,k));
['YEAR','MONTH','DAY'].forEach((n,k)=>G[n]=wr(a=>pt(a,k),1,1));
const EV=[n=>n[1],n=>L(n[1],n[2]),()=>V,()=>Z,n=>n[1]==='+'?E(n[2]):-N(E(n[2]))||0,n=>N(E(n[1]))/100,n=>(G[n[1]]||(()=>Z))(n[2]),n=>{const op=n[1],a=E(n[2]),b=E(n[3]);
if(op==='&')return T(a)+T(b);
if('<><=>='.includes(op)){if(Q(a))throw a;if(Q(b))throw b;const o=od(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}
const x=N(a),y=N(b);
if(op==='/')return y===0?D:K(x/y);
if(op==='^')return x===0?(y===0?U:y<0?D:0):K(x**y);
return K(op==='+'?x+y:op==='-'?x-y:x*y)}];
function E(n){try{return EV[n[0]](n)}catch(e){if(e?.e)return e;throw e}}
return fs.map(c=>{let v;try{v=Y(L(c.a,c.r))}catch{v=V.e}return c.d+'\t'+v+'\n'}).join('')}
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(const id of fs.readdirSync(I)){let o='',w='';try{w=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8');o=sv(w)}catch{o=[...w.matchAll(/^([A-Z][1-9]\d{0,2})\t=/gm)].map(m=>m[1]+'\t0\n').join('')}fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',o)}
