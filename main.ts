import{mkdirSync as C,readdirSync as P,readFileSync as W,writeFileSync as Y}from"node:fs";
const{MAKEFUN_INPUT_DIR:I,MAKEFUN_OUTPUT_DIR:O}=process.env,B=-22091616e5;
const VE="\0#VALUE!",DE="\0#DIV/0!",NE="\0#NUM!",RE="\0#REF!",NA="\0#N/A";
const E=v=>v&&v[0]==="\0";
const $=v=>{if(E(v))throw v;return v};
const N=v=>{if(E(v)||typeof v=="number")return v;if(typeof v=="boolean")return+v;if(v===null)return 0;let m=/^([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)(%)?$/i.exec(v.trim());if(!m)return VE;return m[2]?m[1]/100:+m[1]};
const S=v=>E(v)?v:v===null?"":typeof v=="boolean"?v?"TRUE":"FALSE":typeof v=="number"?+v.toPrecision(15)+"":v;
const U=v=>{if(E(v))return v;if(v===true||v===false)return v;if(typeof v=="number")return v!==0;if(v===null)return false;let s=v.toLowerCase();return s==="true"?true:s==="false"?false:VE};
const G=v=>v===null?-1:v===+v?0:typeof v==="string"?1:2;
const M=(v,w)=>v===null?(typeof w=="number"?0:typeof w=="string"?"":false):v;
const K=(a,b)=>{a=M(a,b);b=M(b,a);let x=G(a)-G(b);return x||(typeof a=="string"?(a=a.toLowerCase(),b=b.toLowerCase(),(a<b)-(a>b)):a-b)};
const D=(y,m,d)=>(Date.UTC(y,m-1,d)-B)/864e5;
const ks=x=>{let p=k=>[k.charCodeAt(0)-64,+k.slice(1)],[c0,r0]=p(x[1]),[c1,r1]=x[0]==="r"?[c0,r0]:p(x[2]),a=[];if(c0>c1)[c0,c1]=[c1,c0];if(r0>r1)[r0,r1]=[r1,r0];for(let r=r0;r<=r1;r++)for(let q=c0;q<=c1;q++)a.push(String.fromCharCode(64+q)+r);return[c1-c0+1,r1-r0+1,a]};
const L=(v,a,t)=>{let f=-1;for(let i=0;i<a.length;i++){let c=a[i];if(E(c)||G(c)!==G(v))continue;let d=K(c,v);if(t===0){if(d===0)return i}else if(d*t<=0)f=i;else break}return f};
const X=s=>{let t=[];s.replace(/"(?:[^"]|"")*"|\$?[A-Z]\$?\d+|[A-Z]+|\d+\.?\d*|<=|>=|<>|[=<>&+*/^%(),:-]|\s+/gi,m=>{if(/^\s/.test(m))return;if(m[0]==='"')t.push(["s",m.slice(1,-1).replace(/""/g,'"')]);else{let k=m[0];if(/\d/.test(k))t.push(["n",+m]);else if(/\d/.test(m))t.push(["r",m.replaceAll("$","").toUpperCase()]);else if(/[A-Z]/i.test(k))t.push(["w",m.toUpperCase()]);else t.push(["o",m])}});return t};
let T,j;
const O2=o=>T[j]&&T[j][0]==="o"&&T[j][1]===o;
const A=m=>{let l,o=T[j];if(o&&o[0]==="o"&&"+-".includes(o[1])){j++;l=["u",o[1],A(6)]}else{let t=T[j++];if(!t)l=["e","#NAME?"];else if(t[0]==="n"||t[0]==="s")l=[t[0],t[1]];else if(t[0]==="w"){let w=t[1],b2=w==="TRUE";if(b2||w==="FALSE")l=["b",b2];else if(O2("(")){j++;let a=[];while(T[j]&&!O2(")"))a.push(A(1)),O2(",")&&j++;j++;l=["c",w,a]}else l=["e","#NAME?"]}else if(t[0]==="r"){if(O2(":")){j++;l=["g",t[1],T[j++][1]]}else l=["r",t[1]]}else if(t[0]==="o"&&t[1]==="("){l=A(1);j++}else l=["e","#NAME?"];while(O2("%")){j++;l=["u","%",l]}}for(;;){o=T[j];if(!o||o[0]!=="o")break;let q=+"544332111"["^*/+-&<>=".indexOf(o[1][0])];if(!q||q<m)break;j++;let r=A(q+1);l=["o",o[1],l,r]}return l};
const R=(n,o)=>{if(!n)return;let k=n[0];if(k==="r")o.push(n[1]);else if(k==="g")o.push(...ks(n)[2]);else for(let x of k==="c"?n[2]:k==="o"?[n[2],n[3]]:[n[2]])R(x,o)};
const F=v=>E(v)?v.slice(1):v==null?"0":v===true?"TRUE":v===false?"FALSE":JSON.stringify(v);
const V=txt=>{let c={},o=[];txt.replace(/(\w+)\t(.*)/g,(m,k,x)=>{if(x[0]==="="){T=X(x.slice(1));j=0;c[k]={a:A(1)};o.push(k)}else c[k]={v:x[0]==="'"?x.slice(1):{TRUE:true,FALSE:false}[x]??(/^-?\d+(\.\d+)?$/.test(x)?+x:x)}});
let g={};for(let k of o){let t=[];R(c[k].a,t);g[k]=t.filter(z=>c[z]?.a)}
let y={};for(let k of o){let s={},q=g[k].slice();while(q.length){let z=q.pop();if(z===k){y[k]=1;break}s[z]||(s[z]=1,q.push(...g[z]))}}
const H=k=>{let z=c[k];if(!z)return null;if(z.v!==undefined)return z.v;let v=y[k]?"\0#CIRC!":0;if(!v)try{v=h(z.a)}catch(x){v=x}return z.v=v};
const h=n=>{let k=n[0];if(k==="r")return H(n[1]);if(k==="g")return VE;if(k==="e")return"\0"+n[1];if(k==="u"){let v=h(n[2]);if(n[1]==="+")return v;let x=$(N(v));return n[1]==="-"?-x:x/100}if(k==="o"){let q=n[1],l=$(h(n[2])),r=$(h(n[3]));if(q==="&")return S(l)+S(r);if("=<>".includes(q[0])){let d=K(l,r);return{"=":d===0,"<>":d!==0,"<":d<0,">":d>0,"<=":d<=0,">=":d>=0}[q]}let a=$(N(l)),z=$(N(r));if(q==="/"&&z===0)return DE;if(q==="^"&&a===0)return z===0?NE:z<0?DE:0;let v=q==="+"?a+z:q==="-"?a-z:q==="*"?a*z:q==="/"?a/z:a**z;return isFinite(v)?v:NE}if(k==="c")return J[n[1]]?.(n[2],n[1])??"\0#NAME?";return n[1]};
const rg=x=>{if(x[0]!=="r"&&x[0]!=="g")return null;let[w2,h2,a]=ks(x);return{w:w2,h:h2,a:a.map(H)}};
const na=a=>Math.trunc($(N(h(a))));
const lp=(a,fn)=>{for(let x of a){let r=rg(x);for(let v of r?r.a:[h(x)])fn(v,!r)}};
const ag=(a,F2)=>{if(!a[0])return VE;let s=[];lp(a,(v,q)=>{$(v);if(q)s.push($(N(v)));else if(v===+v)s.push(v)});let t=0;for(let v of s)t+=v;if(!isFinite(t))return NE;if(F2[0]==="S")return t;if(F2[0]==="A"){if(!s.length)return DE;return t/s.length}return s.length?Math[F2[1]==="I"?"min":"max"](...s):0};
const cn=a=>{if(!a[0])return VE;let d=0;lp(a,(v,q)=>{if(E(v))return;if(q){if(v===+v||v===true||v===false)d++;else if(v&&!E(N(v)))d++}else if(v===+v)d++});return d};
const cc=a=>{if(!a[0])return VE;let s="";lp(a,v=>{$(v);s+=S(v)});return s};
const lr=(a,F2)=>{if(!a[0]||a[2])return VE;let v=$(h(a[0])),t=S(v),n=a.length>1?na(a[1]):1;if(n<0)return VE;return F2[0]==="R"?(n?t.slice(-n):""):t.slice(0,n)};
const vm=(a,F2)=>{let md="VIM".indexOf(F2[0]);if(a.length<(md?2:3)||a.length>(md===0?4:3))return VE;if(md===1){let r=rg(a[0]);if(!r)return VE;let n=na(a[1]),row=n,col;if(a.length===2){row=1;col=n;if(r.h!==1||r.w<2){row=n;col=1}}else col=na(a[2]);if(row<1||col<1)return VE;if(row>r.h||col>r.w)return RE;return r.a[(row-1)*r.w+col-1]}let v=$(h(a[0]));if(v===null)return NA;let r=rg(a[1]);if(!r)return VE;if(md===2){let t=a.length===3?Math.sign(na(a[2])):1;if(r.h>1&&r.w>1)return NA;let i=L(v,r.a,t);return i<0?NA:i+1}let cn3=na(a[2]);let ap=a.length<4||$(U(h(a[3])));if(cn3<1)return VE;if(cn3>r.w)return RE;let i=L(v,r.a.filter((_,j)=>!(j%r.w)),ap?1:0);if(i<0)return NA;return r.a[i*r.w+cn3-1]};
const dt=a=>{if(a.length-3)return VE;let[y2,m2,d]=a.map(na);let s=D(y2,m2,d);return y2<1900||y2>9999||s<61||s>2958465?NE:s};
const yd=(a,F2)=>{if(a.length-1)return VE;let n=$(N(h(a[0])));let f2=Math.floor(n);let k="YMD".indexOf(F2[0]);return f2<61||f2>2958465?NE:+new Date(B+f2*864e5).toISOString().slice(0,10).split("-")[k]};
const J={SUM:ag,AVERAGE:ag,MIN:ag,MAX:ag,COUNT:cn,CONCAT:cc,VLOOKUP:vm,INDEX:vm,MATCH:vm,DATE:dt,YEAR:yd,MONTH:yd,DAY:yd,LEFT:lr,RIGHT:lr,LEN:a=>{if(a.length-1)return VE;return S($(h(a[0]))).length},IF:a=>{if(a.length<2||a[3])return VE;let b2=$(U(h(a[0])));return b2?h(a[1]):a[2]?h(a[2]):false}};
return o.map(k=>k+"\t"+F(H(k))+"\n").join("")};
for(let id of P(I)){C(O+"/"+id);Y(O+"/"+id+"/values.txt",V(W(I+"/"+id+"/workbook.txt","utf8")))}
