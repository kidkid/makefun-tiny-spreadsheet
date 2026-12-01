import fs from'node:fs';
const E=process.env,I=E.MAKEFUN_INPUT_DIR||'/input',O=E.MAKEFUN_OUTPUT_DIR||'/output';
const N='#NAME?',V='#VALUE!',U='#NUM!',A='#N/A',D='#DIV/0!';
const T=c=>{throw{e:c}},isE=v=>v?.e!==undefined,fin=x=>Number.isFinite(x)?x:{e:U};
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const lx=s=>{const o=[];TR.lastIndex=0;while(TR.lastIndex<s.length){const m=TR.exec(s);if(m===null)T(N);o.push(m[1]!==undefined?[0,+m[1]]:m[2]!==undefined?[0,m[2].slice(1,-1).replaceAll('""','"')]:m[3]!==undefined?[1,m[3].replaceAll('$','')]:m[4]!==undefined?[2,m[4].toUpperCase()]:[3,m[5]])}return o};
const rc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const ps=s=>{const ts=lx(s.trim());let i=0;const op=v=>ts[i]?.[0]===3&&ts[i][1]===v;
const bn=(n,o)=>()=>{let a=n();while(ts[i]?.[0]===3&&o.includes(ts[i][1][0])){const p=ts[i++][1];a=[7,p,a,n()]}return a};
const pr=()=>{const t=ts[i++]||T(N);if(t[0]===0)return t;
if(t[0]===1){const[p,q]=t[1].split(':');const a=rc(p),b=rc(q||p);return q===undefined?[1,a[0],a[1]]:[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
if(t[0]===2){if(op('(')){i++;const a=[];if(!op(')'))for(;;){a.push(cm());if(!op(','))break;i++}if(!op(')'))T(N);i++;return[6,t[1],a]}return t[1]==='TRUE'?[0,true]:t[1]==='FALSE'?[0,false]:[3,t[1]]}
if(t[0]===3&&t[1]==='('){const e=cm();if(!op(')'))T(N);i++;return e}T(N)};
const un=()=>op('-')||op('+')?[4,ts[i++][1],un()]:pr();
const pc=()=>{let a=un();while(op('%')){i++;a=[5,a]}return a};
const pw=bn(pc,'^'),pd=bn(pw,'*/'),sm=bn(pd,'+-'),cc=bn(sm,'&'),cm=bn(cc,'=<>');
const t=cm();if(i<ts.length)T(N);return t};
const NT=/^\s*([+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const wh=v=>Math.trunc(v);
const toN=v=>{if(v===null)return 0;if(isE(v))T(v.e);if(typeof v==='number')return v;if(typeof v==='boolean')return+v;const m=NT.exec(v);if(m===null)T(V);return m[5]?+m[1]/100:+m[1]};
const toT=v=>{if(typeof v==='string')return v;if(v===null)return'';if(isE(v))T(v.e);return typeof v==='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15)};
const toB=v=>{if(typeof v==='boolean')return v;if(isE(v))T(v.e);if(v===null)return false;if(typeof v==='number')return v!==0;return{TRUE:true,FALSE:false}[v.toUpperCase()]??T(V)};
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const bv=t=>t==='number'?0:t==='string'?'':false;
const ord=(a,b)=>{if(a===null)a=b===null?0:bv(typeof b);if(b===null)b=bv(typeof a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const ck=(a,l,h)=>{if(a.length<l||a.length>h)T(V)};
const wb=t=>{const C=new Map();for(const l of t.split('\n')){if(!l)continue;const i=l.indexOf('\t'),f=l.slice(0,i),s=l.slice(i+1),c=f.charCodeAt(0)-64,r=+f.slice(1),x={c,r,k:f};
if(s[0]==='='){try{x.a=ps(s.slice(1))}catch{x.a=[3]}x.f=1}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(r*32+c,x)}
const fs=[...C.values()].filter(x=>x.f);
const wk=(n,o)=>{if(!Array.isArray(n))return;const t=n[0];if(t===1){const g=C.get(n[2]*32+n[1]);if(g&&g.f)o.add(g)}else if(t===2){for(const g of fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.add(g)}else{const k=t===6?n[2]:t===7?[n[2],n[3]]:t===4?[n[2]]:[n[1]];for(const a of k)wk(a,o)}};
for(const f of fs){const o=new Set();wk(f.a,o);f.d=o}
for(const f of fs){const s=new Set(),st=[...f.d];while(st.length){const w=st.pop();if(w===f){f.v={e:'#CIRC!'};break}if(!s.has(w)){s.add(w);st.push(...w.d)}}}
const get=(c,r)=>{const x=C.get(r*32+c);if(x===undefined)return null;if(x.v!==undefined)return x.v;try{x.v=ev(x.a)??0}catch(e){x.v=e}return x.v};
const rc2=n=>n[0]===2?n:n[0]===1?[2,n[1],n[2],n[1],n[2]]:null;
const cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(get(c,r));return o};
const ns=a=>{const o=[];for(const x of a){const q=rc2(x);if(q!==null){for(const v of cs(q)){if(isE(v))T(v.e);if(typeof v==='number')o.push(v)}}else o.push(toN(ev(x)))}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const sd=(a,L)=>{ck(a,1,2);const t=toT(ev(a[0]));const n=a.length===2?wh(toN(ev(a[1]))):1;if(n<0)T(V);return L?t.slice(0,n):n===0?'':t.slice(-n)};
const pt=(a,k)=>{ck(a,1,1);const n=Math.floor(toN(ev(a[0])));if(n<61||n>2958465)T(U);return+new Date((n-25569)*864e5).toISOString().slice(0,10).split('-')[k]};
const F={SUM:a=>fin(ns(a).reduce((p,v)=>p+v,0)),AVERAGE:a=>{const x=ns(a);return x.length?fin(x.reduce((p,v)=>p+v,0)/x.length):T(D)},MIN:a=>{const x=ns(a);return x.length?x.reduce((m,v)=>v<m?v:m):0},MAX:a=>{const x=ns(a);return x.length?x.reduce((m,v)=>v>m?v:m):0},COUNT:a=>{let n=0;for(const x of a){const q=rc2(x);if(q!==null){for(const v of cs(q))if(typeof v==='number')n++;continue}try{const v=ev(x);n+=v===+v||typeof v==='boolean'?1:typeof v==='string'?(toN(v),1):0}catch{}}return n},IF:a=>{ck(a,2,3);return toB(ev(a[0]))?ev(a[1]):a.length===3?ev(a[2]):false},VLOOKUP:a=>{ck(a,3,4);const v=ev(a[0]);if(isE(v))T(v.e);if(v===null)T(A);const q=rc2(a[1]);if(q===null)T(V);const c=wh(toN(ev(a[2])));const p=a.length===4?toB(ev(a[3])):true;if(c<1)T(V);if(c>q[3]-q[1]+1)T('#REF!');const k=lk(v,cs([2,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)T(A);return get(q[1]+c-1,q[2]+k)},INDEX:a=>{ck(a,2,3);const q=rc2(a[0]);if(q===null)T(V);let r=wh(toN(ev(a[1])));let c=1;if(a.length===3)c=wh(toN(ev(a[2])));else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)T(V);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)T('#REF!');return get(q[1]+c-1,q[2]+r-1)},MATCH:a=>{ck(a,2,3);const v=ev(a[0]);if(isE(v))T(v.e);if(v===null)T(A);const q=rc2(a[1]);if(q===null)T(V);let t=1;if(a.length===3)t=Math.sign(wh(toN(ev(a[2]))));if(q[2]!==q[4]&&q[1]!==q[3])T(A);const k=lk(v,cs(q),t);if(k<0)T(A);return k+1},CONCAT:a=>{let s='';for(const x of a){const q=rc2(x);for(const v of q!==null?cs(q):[ev(x)])s+=toT(v)}return s},LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>{ck(a,1,1);return toT(ev(a[0])).length},DATE:a=>{ck(a,3,3);const p=a.map(x=>wh(toN(ev(x))));if(p[0]<1900||p[0]>9999)T(U);const s=Date.UTC(2000,p[0]*12+p[1]-24001,p[2])/864e5+25569;if(s<61||s>2958465)T(U);return s},YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const ev=n=>{switch(n[0]){case 0:return n[1];case 1:return get(n[1],n[2]);case 2:T(V);case 3:T(N);case 4:return n[1]==='+'?ev(n[2]):-toN(ev(n[2]))||0;case 5:return toN(ev(n[1]))/100;case 6:return Object.hasOwn(F,n[1])?F[n[1]](n[2]):T(N);case 7:{const l=ev(n[2]);if(isE(l))return l;return bn(n[1],l,ev(n[3]))}}};
const bn=(o,a,b)=>{if(o==='&')return toT(a)+toT(b);if(o[0]==='='||o[0]==='<'||o[0]==='>'){if(isE(a))return a;if(isE(b))return b;const r=ord(a,b);return{'=':r===0,'<>':r!==0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]}
const x=toN(a),y=toN(b);if(o==='/')return y===0?T(D):fin(x/y);if(o==='^'){if(x===0&&y===0)T(U);if(x===0&&y<0)T(D);const p=x**y;if(Number.isNaN(p))T(U);return fin(p)}return fin({'+':x+y,'-':x-y,'*':x*y}[o])};
const fm=v=>isE(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):''+v;
return fs.map(x=>x.k+'\t'+fm(get(x.c,x.r))+'\n').join('')};
for(const d of fs.readdirSync(I).sort()){fs.mkdirSync(O+'/'+d,{recursive:true});fs.writeFileSync(O+'/'+d+'/values.txt',wb(fs.readFileSync(I+'/'+d+'/workbook.txt','utf8')))}
