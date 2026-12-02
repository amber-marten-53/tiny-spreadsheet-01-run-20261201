import{readFileSync as R,mkdirSync as D,writeFileSync as W,readdirSync as L}from'node:fs';import{join as J}from'node:path';
const [d,v,r,a,q,n,c]=['#DIV/0!','#VALUE!','#REF!','#N/A','#NAME?','#NUM!','#CIRC!'].map(e=>({e})),b=x=>x?.e,K=(x,y)=>y*32+x,M=Math,F=isFinite;
function P(s){let t=s.match(/\s*(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?|"(?:[^"]|"")*"|\d+(?:\.\d+)?|[A-Za-z_]\w*|<>|<=|>=|[+\-*/^&=<>%(),])/g).map(x=>x.trim()),i=0,e;const p={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};function atom(){let x=t[i++];if(x[0]==='"')return['v',x.slice(1,-1).replaceAll('""','"')];if(/^\d/.test(x))return['v',+x];if(x[0]==='$'||/^[A-Z]\$?[1-9]/.test(x)){let z=x.replaceAll('$','').split(':').map(y=>[y.charCodeAt(0)-64,+y.slice(1)]);return z.length===1?['r',...z[0]]:['q',M.min(z[0][0],z[1][0]),M.min(z[0][1],z[1][1]),M.max(z[0][0],z[1][0]),M.max(z[0][1],z[1][1])]}if(/^[A-Za-z_]/.test(x)){x=x.toUpperCase();if(t[i]==='('){i++;let z=[];if(t[i]!==')'){z.push(e());while(t[i]===','){i++;z.push(e())}}i++;return['f',x,z]}return x==='TRUE'||x==='FALSE'?['v',x==='TRUE']:['n',x]}if(x==='('){let z=e();i++;return z}}e=(h=1)=>{let x;if(t[i]==='+'||t[i]==='-'){let o=t[i++];x=['u',o,e(7)]}else x=atom();for(;;){if(t[i]==='%'&&h<8){i++;x=['%',x];continue}let o=t[i],z=p[o]||0;if(z<h)break;i++;x=['b',o,x,e(z+1)]}return x};return e()}
const nr=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const Y=(x,y)=>x!==null&&y!==null&&typeof x===typeof y;
const date=(y,m,d)=>(Date.UTC(y,m-1,d)/864e5|0)+25569,U=x=>{let z=new Date((x-25569)*864e5);return[z.getUTCFullYear(),z.getUTCMonth()+1,z.getUTCDate()]};
function S(src){let C=[],m=[];for(const line of src.split('\n')){if(!line)continue;let[s,t]=line.split('\t'),x=s.charCodeAt(0)-64,y=+s.slice(1),f=t[0]==='=',z=f?{c:x,r:y,s,a:P(t.slice(1))}:{v:t[0]==="'"?t.slice(1):t==='TRUE'?true:t==='FALSE'?false:/^-?\d+(?:\.\d+)?$/.test(t)?+t:t};C[K(x,y)]=z;if(f)m.push(z)}
 let g=new Map;function X(x,h){if(x[0]==='r')h(x[1],x[2],x[1],x[2]);else if(x[0]==='q')h(...x.slice(1));else for(let y of x.slice(1))if(Array.isArray(y))X(y,h)}for(const x of m){let z=new Set;X(x.a,(a,b,c,d)=>{for(const y of m)if(y.c>=a&&y.c<=c&&y.r>=b&&y.r<=d)z.add(y)});g.set(x,z)}
 let cyc=new Set,st=[];function path(x){let i=st.indexOf(x);if(i>=0){for(let y of st.slice(i))cyc.add(y);return}if(!g.has(x))return;st.push(x);for(let y of g.G(x))path(y);st.pop();g.delete(x)}for(let x of m)path(x)
 const w=M.trunc,A=(x,y)=>{let z=C[K(x,y)];if(!z)return null;if(!z.a)return z.v;if(cyc.has(z))return c;if(z.v===undefined)try{z.v=E(z.a)}catch(e){if(!b(e))throw e;z.v=e}return z.v},G=x=>{let z=E(x);if(b(z))throw z;return z};
 function N(x){if(x==null)return 0;if(b(x))throw x;if(typeof x==='number'||typeof x==='boolean')return+x;let z=nr.exec(x);if(!z)throw v;return z[2]?+z[1]/100:+z[1]}
 function T(x){if(b(x))throw x;if(typeof x==='string')return x;if(x===null)return'';if(typeof x==='boolean')return x?'TRUE':'FALSE';return x===0?'0':String(+x.toPrecision(15))}
 function B(x){if(b(x))throw x;if(typeof x==='boolean')return x;if(x===null)return false;if(typeof x==='number')return x!==0;return/^(true|false)$/i.test(x)?x.toLowerCase()==='true':(()=>{throw v})();}
 function Q(x,y){let a=typeof x,z=typeof y;if(x===null)x=y===null?0:z==='string'?'':z==='boolean'?false:0;if(y===null)y=a==='string'?'':a==='boolean'?false:0;a=typeof x;z=typeof y;if(a!==z)return a==='number'?-1:z==='number'?1:a==='string'?-1:1;if(a==='string'){x=x.toLowerCase();y=y.toLowerCase()}return x<y?-1:x>y?1:0}
 const R=x=>x[0]==='r'?[x[1],x[2],x[1],x[2]]:x[0]==='q'?x.slice(1):null;
 function V(x){let o=[];for(let y=x[1];y<=x[3];y++)for(let z=x[0];z<=x[2];z++)o.push(A(z,y));return o}
 function nums(x){let o=[];for(let y of x){let z=R(y);if(z){for(let t of V(z)){if(b(t))throw t;if(typeof t==='number')o.push(t)}}else{z=N(G(y));o.push(z)}}return o}
 function H(x,y,z){let k=-1;for(let i=0;i<y.length;i++){let t=y[i];if(!Y(t,x))continue;let a=Q(t,x);if(z===0){if(!a)return i}else if(z===1?a<=0:a>=0)k=i;else break}return k}
 function J(x,y){let z,t,u,k,o,s;
 if(x==='IF'){z=B(G(y[0]));return z?E(y[1]):y.length===3?E(y[2]):false}
 if(/^(SUM|AVERAGE|MIN|MAX)$/.test(x)){o=nums(y);if(x==='SUM'||x==='AVERAGE'){z=o.reduce((a,b)=>a+b,0);return x==='SUM'?F(z)?z:n:o.length?F(z/o.length)?z/o.length:n:d}return o.length?o.reduce((a,b)=>M[x.toLowerCase()](a,b)):0}
 if(x==='COUNT'){z=0;for(let a of y){t=R(a);if(t){for(u of V(t))if(typeof u==='number')z++}else{u=E(a);if(typeof u==='number'||typeof u==='boolean'||typeof u==='string'&&nr.test(u))z++}}return z}
 if(x==='VLOOKUP'){z=G(y[0]);if(z===null)return a;t=R(y[1]);if(!t)return v;u=w(N(G(y[2])));k=y.length===4?B(G(y[3])):true;if(u<1)return v;if(u>t[2]-t[0]+1)return r;o=H(z,V([t[0],t[1],t[0],t[3]]),k?1:0);return o<0?a:A(t[0]+u-1,t[1]+o)}
 if(x==='INDEX'){t=R(y[0]);if(!t)return v;u=w(N(G(y[1])));k=1;if(y.length===3)k=w(N(G(y[2])));else if(t[1]===t[3]&&t[0]<t[2]){k=u;u=1}if(u<1||k<1)return v;if(u>t[3]-t[1]+1||k>t[2]-t[0]+1)return r;return A(t[0]+k-1,t[1]+u-1)}
 if(x==='MATCH'){z=G(y[0]);if(z===null)return a;t=R(y[1]);if(!t)return v;u=y.length===3?w(N(G(y[2]))):1;u=M.sign(u);if(t[1]!==t[3]&&t[0]!==t[2])return a;k=H(z,V(t),u);return k<0?a:k+1}
 if(x==='CONCAT'){s='';for(let a of y){t=R(a);for(z of t?V(t):[G(a)]){u=T(z);s+=u}}return s}
 if(x==='LEFT'||x==='RIGHT'){z=T(G(y[0]));t=y.length===2?w(N(G(y[1]))):1;if(t<0)return v;return x==='LEFT'?z.slice(0,t):t?z.slice(-t):''}
 if(x==='LEN'){z=T(G(y[0]));return z.length}
 if(x==='DATE'){o=[];for(let a of y)o.push(w(N(G(a))));let[Y,m,D]=o;if(Y<1900||Y>9999)return n;k=date(Y,m,D);return k>=61&&k<=2958465?k:n}
 if(x==='YEAR'||x==='MONTH'||x==='DAY'){z=M.floor(N(G(y[0])));if(z<61||z>2958465)return n;return U(z)[x==='YEAR'?0:x==='MONTH'?1:2]}
 return q}
 function E(x){let y,z,k;switch(x[0]){case'v':return x[1];case'r':return A(x[1],x[2]);case'q':return v;case'n':return q;case'u':y=E(x[2]);if(x[1]==='+')return y;y=N(y);return y===0?0:-y;case'%':y=N(G(x[1]));return y/100;case'f':return J(x[1],x[2]);case'b':y=G(x[2]);z=G(x[3]);if(x[1]==='&')return T(y)+T(z);if(/[=<>]/.test(x[1])){k=Q(y,z);return({'=':k===0,'<>':k!==0,'<':k<0,'>':k>0,'<=':k<=0,'>=':k>=0})[x[1]]}y=N(y);z=N(z);if(x[1]==='/'&&!z)return d;if(x[1]==='^'&&!y)return z<0?d:n;k=({'+':y+z,'-':y-z,'*':y*z,'/':y/z,'^':M.pow(y,z)})[x[1]];return F(k)?k:n}}
 return m.map(x=>{let y=A(x.c,x.r);return x.s+'\t'+(b(y)?y.e:y===null?'0':typeof y==='string'?JSON.stringify(y):typeof y==='boolean'?y?'TRUE':'FALSE':String(y||0))+'\n'}).join('')}
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';for(const x of L(I)){let y=S(R(J(I,x,'workbook.txt'),'utf8'));D(J(O,x),{recursive:true});W(J(O,x,'values.txt'),y)}
