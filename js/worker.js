/* Open World: tile worker. Runs off the main thread, started from its own source text so
   that the page also works when opened straight from disk.
   Jobs in:  ground (texture + terrain mesh), city (buildings + trees), pois
   Everything visual on the ground, however many layers are on, ends up in ONE texture per tile. */
window.OW = window.OW || {};
OW.workerMain = function () {
  'use strict';
  const R = 6371008.8, D2R = Math.PI / 180, PI = Math.PI;
  /* earcut 3.3, ISC licence, https://github.com/mapbox/earcut */
  var __ec=(()=>{var W=Object.defineProperty;var at=Object.getOwnPropertyDescriptor;var Ft=Object.getOwnPropertyNames;var Zt=Object.prototype.hasOwnProperty;var kt=(t,n)=>{for(var e in n)W(t,e,{get:n[e],enumerable:!0})},bt=(t,n,e,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let x of Ft(n))!Zt.call(t,x)&&x!==e&&W(t,x,{get:()=>n[x],enumerable:!(r=at(n,x))||r.enumerable});return t};var zt=t=>bt(W({},"__esModule",{value:!0}),t);var $t={};kt($t,{default:()=>vt,deviation:()=>Vt,flatten:()=>Jt,lastDeviation:()=>Gt,refine:()=>Qt});var P=new Set,$=[],q=!1,E=0,X=0;function vt(t,n,e=2){let r=n&&n.length,x=r?n[0]*e:t.length;P.size&&P.clear(),E=X=0;let o=gt(t,0,x,e,!0),l=[];if(!o||o.next===o.prev)return l;let i=0,f=0,c=0;if(r&&(o=Yt(t,n,o,e)),t.length>80*e){i=t[0],f=t[1];let s=i,h=f;for(let u=e;u<x;u+=e){let y=t[u],p=t[u+1];y<i&&(i=y),p<f&&(f=p),y>s&&(s=y),p>h&&(h=p)}c=Math.max(s-i,h-f),c=c!==0?32767/c:0}for(st(o,l,i,f,c);$.length;)st($.pop(),l,i,f,c);return l}function gt(t,n,e,r,x){let o=null,l=it(t,n,e,r);if(E+=x?Math.abs(l):-Math.abs(l),x===l>0)for(let i=n;i<e;i+=r)o=ht(i/r|0,t[i],t[i+1],o);else for(let i=e-r;i>=n;i-=r)o=ht(i/r|0,t[i],t[i+1],o);return o&&C(o,o.next)&&(j(o),o=o.next),o}function B(t,n=t){let e=n===t,r=t,x;do x=!1,r!==r.next&&(P.size===0||!P.has(r))&&(C(r,r.next)||g(r.prev,r,r.next)===0)?((e||r===n)&&(n=r.prev),q=!0,j(r),r=r.prev,x=!0):(e||r!==n)&&(r=r.next,x=!e);while(x||r!==n);return n}function st(t,n,e,r,x){x&&Dt(t,e,r,x);let o=t,l=!1,i=x?Bt(t):!1,f=0;for(;t.prev!==t.next;){let c=t.prev,s=t.next,h=g(c,t,s);if(h<0&&(i||(x?Lt(t,e,r,x):Ht(t)))){n.push(c.i,t.i,s.i),f-=h,j(t),t=s,o=s;continue}if(i=!1,t=s,t===o){if(q=!1,t=B(t),q){o=t;continue}if(!l){t=St(t,n),o=t,l=!0;continue}Ut(t);break}}X+=f}function Bt(t){let n=t;do{if(g(n.prev,n,n.next)>=0)return!1;n=n.next}while(n!==t);return!0}function Ht(t){let n=t.prev,e=t,r=t.next,x=n.x,o=e.x,l=r.x,i=n.y,f=e.y,c=r.y,s=Math.min(x,o,l),h=Math.min(i,f,c),u=Math.max(x,o,l),y=Math.max(i,f,c),p=r.next;for(;p!==n;){if(p.x>=s&&p.x<=u&&p.y>=h&&p.y<=y&&!(x===p.x&&i===p.y)&&G(x,i,o,f,l,c,p.x,p.y)&&g(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Lt(t,n,e,r){let x=t.prev,o=t,l=t.next,i=x.x,f=o.x,c=l.x,s=x.y,h=o.y,u=l.y,y=Math.min(i,f,c),p=Math.min(s,h,u),v=Math.max(i,f,c),Z=Math.max(s,h,u),b=et(y,p,n,e,r),S=et(v,Z,n,e,r),M=t.prevZ;for(;M&&M.z>=b;){if(M.x>=y&&M.x<=v&&M.y>=p&&M.y<=Z&&M!==l&&!(i===M.x&&s===M.y)&&G(i,s,f,h,c,u,M.x,M.y)&&g(M.prev,M,M.next)>=0)return!1;M=M.prevZ}let A=t.nextZ;for(;A&&A.z<=S;){if(A.x>=y&&A.x<=v&&A.y>=p&&A.y<=Z&&A!==l&&!(i===A.x&&s===A.y)&&G(i,s,f,h,c,u,A.x,A.y)&&g(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function St(t,n){let e=t,r=!1;do{let x=e.prev,o=e.next.next;At(x,e,e.next,o,!1)&&O(x,o)&&O(o,x)&&(n.push(x.i,e.i,o.i),X+=Math.abs(g(x,e,o)),j(e),j(e.next),e=t=o,r=!0),e=e.next}while(e!==t);return r?B(e):e}function Ut(t){let n=t;do{let e=n.next.next;for(;e!==n.prev;){if(n.i!==e.i&&It(n,e)){let r=mt(n,e);n=B(n,n.next),r=B(r,r.next),$.push(r,n);return}e=e.next}n=n.next}while(n!==t)}var d=!1;function Yt(t,n,e,r){let x=[];for(let o=0,l=n.length;o<l;o++){let i=n[o]*r,f=o<l-1?n[o+1]*r:t.length,c=gt(t,i,f,r,!1);c===c.next&&P.add(c),x.push(Tt(c))}x.sort(Et),Xt(t.length/r,n.length),Mt(e,e),d=!0;for(let o=0;o<x.length;o++)e=Pt(x[o],e);return d=!1,B(e)}function Et(t,n){return t.x-n.x||t.y-n.y||(t.next.y-t.y)/(t.next.x-t.x)-(n.next.y-n.y)/(n.next.x-n.x)}function Pt(t,n){let e=Ot(t,n);if(!e)return n;let r=mt(e,t),x=r.next;Mt(e,x.next),B(r.prev,r);let o=e.prev;return g(o,e,t)===0&&(o.x-e.x)*(t.x-e.x)+(o.y-e.y)*(t.y-e.y)<0?e:B(e,e.next)}var wt=16,w=new Float64Array(0),V=0,tt=[],nt=[];function Xt(t,n){let e=Math.ceil((t+2*n)/wt)+n+2;w.length<e*4&&(w=new Float64Array(e*4)),V=0}function Mt(t,n){let e=t;do{let r=V++;tt[r]=e;let x=e.x,o=e.y,l=e.x,i=e.y,f=0;do{let s=e.next;e.z=r,s.x<x&&(x=s.x),s.x>l&&(l=s.x),s.y<o&&(o=s.y),s.y>i&&(i=s.y),e=s}while(++f<wt&&e!==n);nt[r]=e;let c=r*4;w[c]=x,w[c+1]=o,w[c+2]=l,w[c+3]=i}while(e!==n)}function Ct(t,n){let e=t.z*4;n.x<w[e]&&(w[e]=n.x),n.y<w[e+1]&&(w[e+1]=n.y),n.x>w[e+2]&&(w[e+2]=n.x),n.y>w[e+3]&&(w[e+3]=n.y)}function ut(t){let n=nt[t];for(;n.prev.next!==n;)n=n.next;return nt[t]=n,n}function yt(t){let n=tt[t];for(;n.prev.next!==n;)n=n.next;return tt[t]=n,n}function Ot(t,n){let e=n,r=t.x,x=t.y,o=-1/0,l;if(C(t,e))return e;for(let u=0,y=0;u<V;u++,y+=4){if(x<w[y+1]||x>w[y+3]||w[y]>r||w[y+2]<=o)continue;let p=ut(u);e=yt(u);do{if(C(t,e.next))return e.next;if(x<=e.y&&x>=e.next.y&&e.next.y!==e.y){let v=e.x+(x-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(v<=r&&v>o&&(o=v,l=e.x<e.next.x?e:e.next,v===r))return l}e=e.next}while(e!==p)}if(!l)return null;let i=l.x,f=l.y,c=Math.min(x,f),s=Math.max(x,f),h=1/0;for(let u=0,y=0;u<V;u++,y+=4){if(w[y+2]<i||w[y]>r||w[y+3]<c||w[y+1]>s)continue;let p=ut(u);e=yt(u);do{if(r>=e.x&&e.x>=i&&r!==e.x&&G(x<f?r:o,x,i,f,x<f?o:r,x,e.x,e.y)){let v=Math.abs(x-e.y)/(r-e.x);(O(e,t)||e.y===x&&e.next.y===x&&e.next.x>r)&&(v<h||v===h&&(e.x>l.x||e.x===l.x&&jt(l,e)))&&(l=e,h=v)}e=e.next}while(e!==p)}return l}function jt(t,n){return g(t.prev,t,n.prev)<0&&g(n.next,t,t.next)<0}var a=[],H=[],z=new Uint32Array(0),U=new Uint32Array(0),Y=new Uint32Array(256);function Dt(t,n,e,r){let x=t,o=0;do x.z=et(x.x,x.y,n,e,r),a[o++]=x,x=x.next;while(x!==t);Nt(o);let l=null;for(let i=0;i<o;i++){let f=a[i];f.prevZ=l,l&&(l.nextZ=f),l=f}l.nextZ=null,a.fill(null,0,o),H.fill(null,0,o)}function Nt(t){if(t<=32){for(let n=1;n<t;n++){let e=a[n],r=e.z,x=n-1;for(;x>=0&&a[x].z>r;)a[x+1]=a[x],x--;a[x+1]=e}return}z.length<t&&(z=new Uint32Array(t),U=new Uint32Array(t),H=new Array(t));for(let n=0;n<t;n++)z[n]=a[n].z;T(t,a,z,H,U,0),T(t,H,U,a,z,8),T(t,a,z,H,U,16),T(t,H,U,a,z,24)}function T(t,n,e,r,x,o){Y.fill(0);for(let i=0;i<t;i++)Y[e[i]>>>o&255]++;let l=0;for(let i=0;i<256;i++){let f=Y[i];Y[i]=l,l+=f}for(let i=0;i<t;i++){let f=e[i],c=Y[f>>>o&255]++;r[c]=n[i],x[c]=f}}function et(t,n,e,r,x){return t=(t-e)*x|0,n=(n-r)*x|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t|n<<1}function Tt(t){let n=t,e=t;do(n.x<e.x||n.x===e.x&&n.y<e.y)&&(e=n),n=n.next;while(n!==t);return e}function G(t,n,e,r,x,o,l,i){return(x-l)*(n-i)>=(t-l)*(o-i)&&(t-l)*(r-i)>=(e-l)*(n-i)&&(e-l)*(o-i)>=(x-l)*(r-i)}function It(t,n){let e=C(t,n)&&g(t.prev,t,t.next)>0&&g(n.prev,n,n.next)>0;return t.next.i!==n.i&&(e||O(t,n)&&O(n,t)&&(g(t.prev,t,n.prev)!==0||g(t,n.prev,n)!==0))&&!Kt(t,n)&&(e||Rt(t,n))}function g(t,n,e){return(n.y-t.y)*(e.x-n.x)-(n.x-t.x)*(e.y-n.y)}function C(t,n){return t.x===n.x&&t.y===n.y}function At(t,n,e,r,x=!0){let o=g(t,n,e),l=g(t,n,r),i=g(e,r,t),f=g(e,r,n);return(o>0&&l<0||o<0&&l>0)&&(i>0&&f<0||i<0&&f>0)?!0:x?!!(o===0&&I(t,e,n)||l===0&&I(t,r,n)||i===0&&I(e,t,r)||f===0&&I(e,n,r)):!1}function I(t,n,e){return n.x<=Math.max(t.x,e.x)&&n.x>=Math.min(t.x,e.x)&&n.y<=Math.max(t.y,e.y)&&n.y>=Math.min(t.y,e.y)}function Kt(t,n){let e=Math.min(t.x,n.x),r=Math.max(t.x,n.x),x=Math.min(t.y,n.y),o=Math.max(t.y,n.y),l=t;do{let i=l.next;if(l.x>r&&i.x>r||l.x<e&&i.x<e||l.y>o&&i.y>o||l.y<x&&i.y<x){l=i;continue}if(l.i!==t.i&&i.i!==t.i&&l.i!==n.i&&i.i!==n.i&&At(l,i,t,n))return!0;l=i}while(l!==t);return!1}function O(t,n){return g(t.prev,t,t.next)<0?g(t,n,t.next)>=0&&g(t,t.prev,n)>=0:g(t,n,t.prev)<0||g(t,t.next,n)<0}function Rt(t,n){let e=t,r=!1,x=(t.x+n.x)/2,o=(t.y+n.y)/2;do{let l=e.next;e.y>o!=l.y>o&&x<(l.x-e.x)*(o-e.y)/(l.y-e.y)+e.x&&(r=!r),e=l}while(e!==t);return r}function mt(t,n){let e=rt(t.i,t.x,t.y),r=rt(n.i,n.x,n.y),x=t.next,o=n.prev;return t.next=n,n.prev=t,e.next=x,x.prev=e,r.next=e,e.prev=r,o.next=r,r.prev=o,r}function ht(t,n,e,r){let x=rt(t,n,e);return r?(x.next=r.next,x.prev=r,r.next.prev=x,r.next=x):(x.prev=x,x.next=x),x}function j(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ),d&&Ct(t.prev,t.next)}function rt(t,n,e){return{i:t,x:n,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function Vt(t,n,e,r){let x=n&&n.length,o=x?n[0]*e:t.length,l=Math.abs(it(t,0,o,e));if(x)for(let f=0,c=n.length;f<c;f++){let s=n[f]*e,h=f<c-1?n[f+1]*e:t.length;l-=Math.abs(it(t,s,h,e))}let i=0;for(let f=0;f<r.length;f+=3){let c=r[f]*e,s=r[f+1]*e,h=r[f+2]*e;i+=Math.abs((t[c]-t[h])*(t[s+1]-t[c+1])-(t[c]-t[s])*(t[h+1]-t[c+1]))}if(i===0){let f=0;for(let c=0;c<t.length;c+=e)f=Math.max(f,Math.abs(t[c]),Math.abs(t[c+1]));return Math.abs(l)<=t.length*f*f*Number.EPSILON?0:1}return Math.abs((i-l)/l)}function Gt(){return X===E?0:Math.abs((X-E)/E)}function it(t,n,e,r){let x=t[n+1],o=0;for(let l=n,i=e-r;l<e;l+=r)o+=(t[i]-t[l])*(t[l+1]-x+(t[i+1]-x)),i=l;return o}function Jt(t){let n=[],e=[],r=t[0][0].length,x=0;for(let o of t){for(let l of o)for(let i=0;i<r;i++)n.push(l[i]);x&&o.length&&e.push(x),x+=o.length}return{vertices:n,holes:e,dimensions:r}}var k,m,L,R,F,xt=0,K=0;function Qt(t,n,e=2){let r=t,x=r.length;if(x<6)return;let o=!1;for(let i=0,f=0;f===0&&i<x;i+=3){let c=r[i]*e,s=r[i+1]*e,h=r[i+2]*e;f=_(n[c],n[c+1],n[s],n[s+1],n[h],n[h+1]),o=f<0}_t(x),K++,m.fill(-1,0,x);let l=0;for(let i=0;i<x;i++){let f=r[i],c=r[pt(i)],s=f<c?f:c,h=f<c?c:f,u=(Math.imul(s,2654435761)^Math.imul(h,2246822507))&xt;for(;R[u]===K;){let y=L[u];if(y!==-1){let p=r[y],v=r[pt(y)];if(p===s&&v===h||p===h&&v===s){m[i]=y,m[y]=i,L[u]=-1,F[y]=1,k[l++]=y;break}}u=u+1&xt}R[u]!==K&&(L[u]=i,R[u]=K)}for(;l>0;){let i=k[--l];F[i]=0;let f=m[i];if(f===-1)continue;let c=i-i%3,s=f-f%3,h=c+(i+2)%3,u=c+(i+1)%3,y=s+(f+2)%3,p=s+(f+1)%3,v=r[h],Z=r[o?u:i],b=r[o?i:u],S=r[y],M=n[v*e],A=n[v*e+1],ot=n[Z*e],lt=n[Z*e+1],ft=n[b*e],ct=n[b*e+1],J=n[S*e],Q=n[S*e+1];if(!Wt(M,A,ot,lt,ft,ct,J,Q)&&_(M,A,ot,lt,J,Q)>0&&_(M,A,J,Q,ft,ct)>0){r[i]=S,r[f]=v;let D=m[y],N=m[h];m[i]=D,D!==-1&&(m[D]=i),m[f]=N,N!==-1&&(m[N]=f),m[h]=y,m[y]=h,D!==-1&&F[i]===0&&(F[i]=1,k[l++]=i),N!==-1&&F[f]===0&&(F[f]=1,k[l++]=f),m[u]!==-1&&F[u]===0&&(F[u]=1,k[l++]=u),m[p]!==-1&&F[p]===0&&(F[p]=1,k[l++]=p)}}}function _(t,n,e,r,x,o){return(e-t)*(o-n)-(r-n)*(x-t)}function Wt(t,n,e,r,x,o,l,i){let f=t-l,c=n-i,s=e-l,h=r-i,u=x-l,y=o-i,p=f*f+c*c,v=s*s+h*h,Z=u*u+y*y,b=p+v+Z;return f*(h*Z-v*y)-c*(s*Z-v*u)+p*(s*y-h*u)<=1e-13*b*b}function pt(t){return t-t%3+(t+1)%3}function _t(t){(!k||k.length<t)&&(k=new Int32Array(t)),(!m||m.length<t)&&(m=new Int32Array(t)),(!F||F.length<t)&&(F=new Uint8Array(t));let n=1;for(;n<t*4;)n<<=1;(!L||L.length<n)&&(L=new Int32Array(n),R=new Uint32Array(n)),xt=n-1}return zt($t);})();
  const triangulate = (flat, holes) => (__ec.default || __ec)(flat, holes && holes.length ? holes : null, 2);

  let cfg = { vector: null, winter: 0 };
  let overlays = [], overlayData = new Map();
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const CPU = { willReadFrequently: true }; // paint here, not on the graphics card, which is busy with the 3D view

  class LRU {
    constructor(n) { this.n = n; this.m = new Map(); }
    get(k) { const v = this.m.get(k); if (v !== undefined) { this.m.delete(k); this.m.set(k, v); } return v; }
    set(k, v) { this.m.set(k, v); while (this.m.size > this.n) this.m.delete(this.m.keys().next().value); return v; }
    del(k) { this.m.delete(k); }
  }
  const memo = (cache, key, make) => {
    let p = cache.get(key);
    if (p === undefined) { p = make(); cache.set(key, p); p.catch(() => cache.del(key)); }
    return p;
  };

  /* A phone that sleeps, or a browser that is put away, can leave a request hanging: the line it was asked over is dead, and
     nobody is told. So when the page is looked at again it says so (wake), and whatever is still under way is asked for anew at once.
     The whole answer is read in here, under the same limit of time. Until 30 December 2026 only its beginning was: an answer that broke
     off half way was waited for for ever, five of them kept a worker busy for good, and the page stood still at Unfolding the map */
  const flying = new Set(), wake = () => { for (const f of flying) { f.woken = true; f.ac.abort(); } };
  async function get(url, tries = 3, ms = 25000, headers) {
    for (let a = 0, again = 0; ; a++) {
      const f = { ac: new AbortController(), woken: false, host: url.split('/')[2] }, to = setTimeout(() => f.ac.abort(), ms); flying.add(f);
      try {
        const r = await fetch(url, { signal: f.ac.signal, ...(cfg.page ? { referrer: cfg.page } : {}), ...(headers ? { headers } : {}) });
        if (r.ok && headers && r.status !== 206) { f.ac.abort(); return { status: r.status }; } /* a part was asked for and the whole is on its way, which may be a hundred gigabytes */
        if (r.ok) { const ab = await r.arrayBuffer(), type = r.headers.get('content-type') || ''; return { status: r.status, arrayBuffer: async () => ab, blob: async () => new Blob([ab], { type }) }; }
        if (r.status !== 429 && r.status < 500) return null;
        throw new Error('HTTP ' + r.status);
      } catch (e) {
        if (f.woken && again++ < 5) { a--; continue; }
        if (a >= tries - 1) throw e;
        await sleep(500 * (a + 1) * (a + 1));
      } finally { clearTimeout(to); flying.delete(f); }
    }
  }

  /* ------------------------------------------------------------------ vector tiles */
  const td = new TextDecoder();
  function readTile(ab) {
    const b = new Uint8Array(ab), dv = new DataView(ab);
    let p = 0;
    const vi = () => {
      let r = 0, s = 0, c;
      do { c = b[p++]; r |= (c & 127) << s; s += 7; } while (c & 128 && s < 28);
      if (c & 128) { r >>>= 0; let m = 268435456; do { c = b[p++]; r += (c & 127) * m; m *= 128; } while (c & 128); return r; }
      return r;
    };
    const skip = w => { if (w === 0) vi(); else if (w === 1) p += 8; else if (w === 2) { const n = vi(); p += n; } else if (w === 5) p += 4; };
    const str = () => { const n = vi(), s = td.decode(b.subarray(p, p + n)); p += n; return s; };
    const value = end => {
      let v = null;
      while (p < end) {
        const k = vi(), f = k >> 3;
        if (f === 1) v = str(); else if (f === 2) { v = dv.getFloat32(p, true); p += 4; } else if (f === 3) { v = dv.getFloat64(p, true); p += 8; }
        else if (f === 4 || f === 5) v = vi(); else if (f === 6) { const z = vi(); v = z % 2 ? -(z + 1) / 2 : z / 2; } else if (f === 7) v = !!vi(); else skip(k & 7);
      }
      return v;
    };
    const geom = f => {
      if (f.g) return f.g;
      p = f.s;
      let x = 0, y = 0, cmd = 0, n = 0, r = null;
      const rings = [];
      while (p < f.e) {
        if (n === 0) { const c = vi(); cmd = c & 7; n = c >> 3; if (n === 0) continue; }
        n--;
        if (cmd === 7) { if (r) r.push(r[0], r[1]); continue; }
        let v = vi(); x += (v >> 1) ^ -(v & 1);
        v = vi(); y += (v >> 1) ^ -(v & 1);
        if (cmd === 1) { r = []; rings.push(r); }
        r.push(x, y);
      }
      // map tiles merge many shapes into one feature: split them, each with its own box, so far ones are skipped cheaply
      const parts = f.type === 3 ? polygons(rings) : f.type === 2 ? rings.map(q => [q]) : [rings];
      for (const q of parts) { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const a of f.type === 3 ? [q[0]] : q) for (let i = 0; i < a.length; i += 2) { const u = a[i], v = a[i + 1]; if (u < x0) x0 = u; if (u > x1) x1 = u; if (v < y0) y0 = v; if (v > y1) y1 = v; } q.box = [x0, y0, x1, y1]; }
      return (f.g = parts);
    };
    /* A tile has some fifteen layers: house numbers, shops, borders and so on. Each is unpacked when it is asked for the first time, and most never are */
    const layers = {}, unpack = (from, end) => {
      const keys = [], vals = [], raw = []; let extent = 4096; p = from;
      while (p < end) {
        const k = vi(), f = k >> 3;
        if (f === 2) { const n = vi(); raw.push(p, p + n); p += n; } else if (f === 3) keys.push(str());
        else if (f === 4) { const n = vi(); vals.push(value(p + n)); } else if (f === 5) extent = vi(); else skip(k & 7);
      }
      const feats = [];
      for (let i = 0; i < raw.length; i += 2) {
        p = raw[i];
        const f = { type: 0, p: {}, s: 0, e: 0, g: null };
        while (p < raw[i + 1]) {
          const k = vi(), n = k >> 3;
          if (n === 2) { const e = vi() + p; while (p < e) { const a = vi(), c = vi(); f.p[keys[a]] = vals[c]; } }
          else if (n === 3) f.type = vi(); else if (n === 4) { const m = vi(); f.s = p; f.e = p + m; p += m; } else skip(k & 7);
        }
        feats.push(f);
      }
      return { extent, feats };
    };
    while (p < b.length) {
      const t = vi(); if (t >> 3 !== 3) { skip(t & 7); continue; }
      const end = vi() + p, from = p; let name = ''; while (p < end) { const k = vi(); if (k >> 3 === 1) { name = str(); break; } skip(k & 7); } p = end;
      Object.defineProperty(layers, name, { configurable: true, enumerable: true, get() { const value = unpack(from, end); Object.defineProperty(layers, name, { value, enumerable: true }); return value; } });
    }
    return { layers, geom };
  }
  const EMPTY = { layers: {}, geom: () => [] }, SEA = { layers: {}, geom: () => [], sea: true };

  const vecCache = new LRU(36), xvecCache = new LRU(30);
  const vector = (z, x, y) => memo(vecCache, z + '/' + x + '/' + y, async () => {
    const r = await get(cfg.vector.replace('{z}', z).replace('{x}', x).replace('{y}', y));
    return r ? readTile(await r.arrayBuffer()) : SEA; // no tile at all means open water
  });

  /* ------------------------------------------------------------------ terrain heights
     Heights are packed in image colours. Some browsers (Brave, Firefox) add noise when a page
     reads pixels back from a canvas, which turns into 256 m spikes, so read the decoded frame
     directly. Where a browser refuses that or hands out something else, the file is unpacked by hand.
     Never trust a canvas here. */
  async function pixels(bmp) {
    const f = new VideoFrame(bmp, { timestamp: 0 });
    try {
      const fmt = f.format;
      if (!/^(RGB|BGR)/.test(fmt || '')) throw new Error('format');
      const out = new Uint8Array(f.allocationSize()), lay = await f.copyTo(out);
      return { d: out, stride: lay[0].stride, off: lay[0].offset, r: fmt[0] === 'R' ? 0 : 2, w: f.codedWidth, h: f.codedHeight };
    } finally { f.close(); }
  }
  /* A WebP without loss (RFC 9649, section 3), unpacked by hand: the same dots in every browser. It is slower than the
     browser's own way (some 15 thousandths of a second for a picture), so it is asked only where that one fails. Safari on
     the Macs that GitHub lends was such a case in December 2026 (on an iPhone it was not): the land then came from the older
     source below, in which a river lies as high as its quays. */
  const PLANE = '1807171928062729161a262a38053739151b363a252b48044749141c353b464a242c58454b343c035759131d565a232d444c555b333d68026769121e666a222e545c434d656b323e78017779535d111f646c424e767a212f757b313f636d525e00747c414f1020626e30737d515f40727e616f50717f6070'.match(/../g).map(h => parseInt(h, 16)), ORDER = [17, 18, 0, 1, 2, 3, 4, 5, 16, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
  function unpackWebp(ab) {
    const b = new Uint8Array(ab), long = q => (b[q] | (b[q + 1] << 8) | (b[q + 2] << 16)) + b[q + 3] * 16777216, up = (n, k) => (n + (1 << k) - 1) >> k, BAD = 'not a WebP without loss'; let p = 12;
    while (p + 8 < b.length && !(b[p] === 86 && b[p + 1] === 80 && b[p + 2] === 56 && b[p + 3] === 76)) { const n = long(p + 4); p += 8 + n + (n & 1); }
    if (b[p + 8] !== 0x2f) throw new Error(BAD); p += 9;
    let hold = 0, have = 0; const fill = () => { while (have <= 24) { hold |= b[p++] << have; have += 8; } }, bits = n => { if (have < n) fill(); const v = hold & ((1 << n) - 1); hold = (hold >>> n) | 0; have -= n; return v; };
    /* A code: symbol and length for the next eight bits, or, where a code is longer, where its second table lies */
    const table = len => { const count = new Uint16Array(16), next = new Uint16Array(17), sub = new Uint8Array(256), rev = new Uint16Array(len.length); let n = 0, only = 0; for (let i = 0; i < len.length; i++) if (len[i]) { count[len[i]]++; n++; only = i; }
      if (n < 2) return new Int32Array(256).fill(only << 4); /* the only symbol there is takes no bits */
      for (let l = 1; l < 16; l++) next[l + 1] = (next[l] + count[l]) << 1;
      for (let i = 0; i < len.length; i++) { const l = len[i]; if (!l) continue; let c = next[l]++, r = 0; for (let k = 0; k < l; k++) { r = (r << 1) | (c & 1); c >>= 1; } rev[i] = r; if (l > 8 && l - 8 > sub[r & 255]) sub[r & 255] = l - 8; }
      let size = 256; const from = new Uint32Array(256); for (let k = 0; k < 256; k++) if (sub[k]) { from[k] = size; size += 1 << sub[k]; } const t = new Int32Array(size); for (let k = 0; k < 256; k++) if (sub[k]) t[k] = -(from[k] * 16 + sub[k]);
      for (let i = 0; i < len.length; i++) { const l = len[i], r = rev[i], e = (i << 4) | l; if (!l) continue; if (l <= 8) for (let k = r; k < 256; k += 1 << l) t[k] = e; else for (let q = from[r & 255], k = r >> 8, m = 1 << sub[r & 255]; k < m; k += 1 << (l - 8)) t[q + k] = e; }
      return t; };
    const read = t => { if (have < 15) fill(); let e = t[hold & 255]; if (e < 0) { e = -e; e = t[(e >> 4) + ((hold >> 8) & ((1 << (e & 15)) - 1))]; } const l = e & 15; hold = (hold >>> l) | 0; have -= l; return e >> 4; };
    const prefix = size => { const len = new Uint8Array(size); if (bits(1)) { const two = bits(1), a = bits(bits(1) ? 8 : 1); len[a] = 1; if (two) len[bits(8)] = 1; return table(len); }
      const l = new Uint8Array(19), n = 4 + bits(4); for (let i = 0; i < n; i++) l[ORDER[i]] = bits(3); const t = table(l); let left = bits(1) ? 2 + bits(2 + 2 * bits(3)) : size, last = 8;
      for (let i = 0; i < size && left-- > 0; ) { const c = read(t); if (c < 16) { len[i++] = c; if (c) last = c; } else if (c === 16) { for (let r = 3 + bits(2); r-- && i < size; ) len[i++] = last; } else i += c === 17 ? 3 + bits(3) : 11 + bits(7); } return table(len); };
    const span = c => { if (c < 4) return c + 1; const e = (c - 2) >> 1; return ((2 + (c & 1)) << e) + bits(e) + 1; };
    const image = (w, h, main) => { const all = w * h, px = new Uint32Array(all), cb = bits(1) ? bits(4) : 0, cache = new Uint32Array(1 << cb), sh = 32 - cb; let map = null, gb = 0, gw = 0, groups = 1; if (cb > 11) throw new Error(BAD);
      if (main && bits(1)) { gb = bits(3) + 2; gw = up(w, gb); map = image(gw, up(h, gb), false); for (let i = 0; i < map.length; i++) { map[i] = (map[i] >>> 8) & 0xffff; if (map[i] >= groups) groups = map[i] + 1; } }
      const codes = []; for (let i = 0; i < groups; i++) { const a = [280 + (cb ? 1 << cb : 0), 256, 256, 256, 40].map(prefix); codes.push(a); } if (p > b.length + 8) throw new Error(BAD);
      let i = 0, x = 0, y = 0, look = true, g = codes[0]; const mask = (1 << gb) - 1;
      while (i < all) { if (map && (look || !(x & mask))) { g = codes[map[(y >> gb) * gw + (x >> gb)]]; look = false; } const v = read(g[0]);
        if (v < 256 || v >= 280) { let c; if (v < 256) { const r = read(g[1]), bl = read(g[2]); c = ((read(g[3]) << 24) | (r << 16) | (v << 8) | bl) >>> 0; if (cb) cache[Math.imul(0x1e35a7bd, c) >>> sh] = c; } else c = cache[v - 280]; px[i++] = c; if (++x === w) { x = 0; y++; } }
        else { const n = Math.min(all - i, span(v - 256)), q = span(read(g[4])), t = PLANE[q - 1], d = q > 120 ? q - 120 : Math.max(1, (t >> 4) * w + 8 - (t & 15)); if (d > i) throw new Error(BAD); for (const e = i + n; i < e; i++) { const c = (px[i] = px[i - d]); if (cb) cache[Math.imul(0x1e35a7bd, c) >>> sh] = c; } x += n; while (x >= w) { x -= w; y++; } look = true; if (p > b.length + 8) throw new Error(BAD); } }
      if (p > b.length + 8) throw new Error(BAD); /* it went on reading where the file had ended */ return px; };
    const W = bits(14) + 1, H = bits(14) + 1; bits(1); if (bits(3) || W * H > 4194304) throw new Error(BAD); const undo = []; let w = W;
    const add = (a, c) => ((((a & 0xff00ff00) + (c & 0xff00ff00)) & 0xff00ff00) | (((a & 0xff00ff) + (c & 0xff00ff)) & 0xff00ff)) >>> 0, half = (a, c) => ((((a ^ c) & 0xfefefefe) >>> 1) + (a & c)) | 0, byte = v => (v < 0 ? 0 : v > 255 ? 255 : v), s8 = v => (v << 24) >> 24;
    const far = (a, c) => Math.abs((a >>> 24) - (c >>> 24)) + Math.abs(((a >> 16) & 255) - ((c >> 16) & 255)) + Math.abs(((a >> 8) & 255) - ((c >> 8) & 255)) + Math.abs((a & 255) - (c & 255));
    const full = (a, c, d) => (byte((a >>> 24) + (c >>> 24) - (d >>> 24)) << 24) | (byte(((a >> 16) & 255) + ((c >> 16) & 255) - ((d >> 16) & 255)) << 16) | (byte(((a >> 8) & 255) + ((c >> 8) & 255) - ((d >> 8) & 255)) << 8) | byte((a & 255) + (c & 255) - (d & 255));
    const on = (a, c) => byte(a + (((a - c) / 2) | 0)), more = (a, c) => (on(a >>> 24, c >>> 24) << 24) | (on((a >> 16) & 255, (c >> 16) & 255) << 16) | (on((a >> 8) & 255, (c >> 8) & 255) << 8) | on(a & 255, c & 255);
    while (bits(1)) { const t = bits(2); if (t === 2) undo.push([t]); else if (t === 3) { const n = bits(8) + 1, c = image(n, 1, false), k = n <= 2 ? 3 : n <= 4 ? 2 : n <= 16 ? 1 : 0; for (let i = 1; i < n; i++) c[i] = add(c[i], c[i - 1]); undo.push([t, k, c, w]); w = up(w, k); } else { const s = bits(3) + 2; undo.push([t, s, image(up(w, s), up(H, s), false), w]); } if (undo.length > 4) throw new Error(BAD); }
    let px = image(w, H, true);
    for (const [t, s, d, wide] of undo.reverse()) {
      if (t === 0) { const dw = up(wide, s); px[0] = add(px[0], 0xff000000); for (let x = 1; x < wide; x++) px[x] = add(px[x], px[x - 1]);
        for (let y = 1, i = wide; y < H; y++) { px[i] = add(px[i], px[i - wide]); i++; for (let x = 1, mode = (d[(y >> s) * dw] >>> 8) & 15; x < wide; x++, i++) { if (!(x & ((1 << s) - 1))) mode = (d[(y >> s) * dw + (x >> s)] >>> 8) & 15; const L = px[i - 1], T = px[i - wide]; let v;
          switch (mode) { case 1: v = L; break; case 2: v = T; break; case 3: v = px[i - wide + 1]; break; case 4: v = px[i - wide - 1]; break; case 5: v = half(half(L, px[i - wide + 1]), T); break; case 6: v = half(L, px[i - wide - 1]); break; case 7: v = half(L, T); break; case 8: v = half(px[i - wide - 1], T); break; case 9: v = half(T, px[i - wide + 1]); break; case 10: v = half(half(L, px[i - wide - 1]), half(T, px[i - wide + 1])); break;
            case 11: { const q = px[i - wide - 1]; v = far(T, q) < far(L, q) ? L : T; break; } case 12: v = full(L, T, px[i - wide - 1]); break; case 13: v = more(half(L, T), px[i - wide - 1]); break; default: v = 0xff000000; } px[i] = add(px[i], v); } } }
      else if (t === 1) { const dw = up(wide, s); for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < wide; x++, i++) { const m = d[(y >> s) * dw + (x >> s)], c = px[i], g = s8(c >> 8), r = (((c >> 16) & 255) + ((s8(m) * g) >> 5)) & 255, bl = ((c & 255) + ((s8(m >> 8) * g) >> 5) + ((s8(m >> 16) * s8(r)) >> 5)) & 255; px[i] = ((c & 0xff00ff00) | (r << 16) | bl) >>> 0; } }
      else if (t === 2) for (let i = 0; i < px.length; i++) { const c = px[i], g = (c >> 8) & 255; px[i] = ((c & 0xff00ff00) | (((c & 0xff00ff) + ((g << 16) | g)) & 0xff00ff)) >>> 0; }
      else { const n = 8 >> s, m = (1 << n) - 1, dw = up(wide, s), out = s ? new Uint32Array(wide * H) : px; for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < wide; x++, i++) out[i] = d[(((px[y * dw + (x >> s)] >>> 8) & 255) >> ((x & ((1 << s) - 1)) * n)) & m] || 0; px = out; }
    }
    return { d: new Uint8Array(px.buffer), stride: W * 4, off: 0, r: 2, w: W, h: H };
  }
  async function unpackPng(ab) {
    const b = new Uint8Array(ab), dv = new DataView(ab);
    let p = 8, w = 0, h = 0, ct = 2; const parts = [];
    while (p < b.length) {
      const n = dv.getUint32(p), t = td.decode(b.subarray(p + 4, p + 8));
      if (t === 'IHDR') { w = dv.getUint32(p + 8); h = dv.getUint32(p + 12); ct = b[p + 17]; } else if (t === 'IDAT') parts.push(b.subarray(p + 8, p + 8 + n)); else if (t === 'IEND') break;
      p += 12 + n;
    }
    const raw = new Uint8Array(await new Response(new Blob(parts).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer());
    const bpp = ct === 6 ? 4 : 3, st = w * bpp, out = new Uint8Array(st * h);
    for (let y = 0, i = 0; y < h; y++) {
      const ft = raw[i++], o = y * st;
      for (let x = 0; x < st; x++, i++) {
        const a = x >= bpp ? out[o + x - bpp] : 0, u = y ? out[o + x - st] : 0, c = x >= bpp && y ? out[o + x - st - bpp] : 0;
        let v = raw[i];
        if (ft === 1) v += a; else if (ft === 2) v += u; else if (ft === 3) v += (a + u) >> 1;
        else if (ft === 4) { const q = a + u - c, pa = Math.abs(q - a), pb = Math.abs(q - u), pc = Math.abs(q - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? u : c; }
        out[o + x] = v;
      }
    }
    return { d: out, stride: st, off: 0, r: 0, w, h, bpp };
  }
  /* what each dot says in metres: red * 256 + green + blue / 256 - 32768. Four bytes at a time where they lie that way */
  function metres(px) {
    const n = px.w, h = new Float32Array(n * n), d = px.d, bpp = px.bpp || 4, ri = px.r, bi = 2 - px.r, st = px.stride, o0 = px.off;
    if (bpp === 4 && !((d.byteOffset + o0) & 3) && !(st & 3)) {
      const q = new Uint32Array(d.buffer, d.byteOffset + o0, (st >> 2) * (n - 1) + n), sr = ri * 8, sb = bi * 8;
      for (let j = 0, k = 0; j < n; j++) for (let i = j * (st >> 2), e = i + n; i < e; i++, k++) { const c = q[i], v = ((c >>> sr) & 255) * 256 + ((c >>> 8) & 255) + ((c >>> sb) & 255) / 256 - 32768; h[k] = v < -430 ? -430 : v; }
    } else for (let j = 0, k = 0; j < n; j++) for (let i = 0, q = o0 + j * st; i < n; i++, q += bpp, k++) { const v = d[q + ri] * 256 + d[q + 1] + d[q + bi] / 256 - 32768; h[k] = v < -430 ? -430 : v; }
    return h;
  }
  const demCache = new LRU(48);
  /* canFrame: this browser hands out the dots of a picture as they are. The first picture shows whether it does: it is unpacked
     by hand as well, and the two must be the same */
  let canFrame = typeof VideoFrame === 'function', proven = false, missed = 0;
  const alike = (p, q) => { if (p.w !== q.w || p.h !== q.h) return false; for (let j = 0; j < p.h; j++) for (let i = 0, a = p.off + j * p.stride, b = q.off + j * q.stride; i < p.w; i++, a += p.bpp || 4, b += q.bpp || 4) if (p.d[a + p.r] !== q.d[b + q.r] || p.d[a + 1] !== q.d[b + 1] || p.d[a + 2 - p.r] !== q.d[b + 2 - q.r]) return false; return true; };
  const demTile = (z, x, y) => memo(demCache, z + '/' + x + '/' + y, async () => {
    let px = null;
    const r = await get(`https://tiles.mapterhorn.com/${z}/${x}/${y}.webp`).catch(() => null);
    const ab = r && (await r.arrayBuffer().catch(() => null));
    if (ab) { if (canFrame) { try { px = await pixels(await createImageBitmap(new Blob([ab], { type: 'image/webp' }), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' })); } catch (e) { px = null; } } if (!px || !proven) { try { const own = unpackWebp(ab); if (px) { proven = true; if (!alike(px, own)) { px = own; canFrame = false; } } else { px = own; if (canFrame && ++missed > 1) canFrame = false; } } catch (e) { proven = true; /* a file that cannot be read by hand proves nothing */ } } }
    else if (!r && z > 12) return null; // finer heights exist only for some countries
    if (!px) {
      const r = await get(`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${x}/${y}.png`).catch(() => null);
      if (!r) return null;
      px = await unpackPng(await r.arrayBuffer());
    }
    return { z, x, y, n: px.w, h: metres(px) };
  });
  const FLAT = { z: 0, x: 0, y: 0, n: 2, h: new Float32Array(4) };
  /* rough: for the first picture of a page that is just opening. A quarter as fine each way will do for ground some way off, and one file then serves many pieces */
  async function dem(z, x, y, rough) {
    let dz = Math.min(14, Math.max(0, z - (rough && z < 14 ? 3 : 1)));
    for (; dz >= 0; dz = dz > 12 ? dz - 1 : dz - 2) {
      const k = 2 ** (z - dz), t = await demTile(dz, Math.floor(x / k), Math.floor(y / k));
      if (t) return t;
    }
    return FLAT;
  }
  /* bilinear height at fractional tile position (in units of whole tiles at the height tile's zoom) */
  function hAt(D, mx, my) {
    const n = D.n, s = 2 ** D.z;
    let fx = (mx * s - D.x) * n - 0.5, fy = (my * s - D.y) * n - 0.5;
    fx = fx < 0 ? 0 : fx > n - 1.001 ? n - 1.001 : fx; fy = fy < 0 ? 0 : fy > n - 1.001 ? n - 1.001 : fy;
    const x = fx | 0, y = fy | 0, u = fx - x, v = fy - y, i = y * n + x, h = D.h;
    return (h[i] * (1 - u) + h[i + 1] * u) * (1 - v) + (h[i + n] * (1 - u) + h[i + n + 1] * u) * v;
  }

  /* The height under each of the 256 * 256 dots of a tile, and for st dots beyond its edge, as far as the slope at the edge looks. Where a row or a column lies among the
     known heights is worked out once and not for every dot, and each dot is read once and not by each of its neighbours (as hAt did until 30 December 2026: on a slow
     laptop the slopes of one tile then took seventy thousandths of a second, more than everything else) */
  function heights(D, z, x, y) {
    const n = D.n, h = D.h, st = Math.max(1, (256 * 2 ** (z - D.z)) / n), w = 256 + 2 * st, f = 2 ** (D.z - z), ax = new Int32Array(w), ay = new Int32Array(w), au = new Float64Array(w), av = new Float64Array(w), g = new Float32Array(w * w);
    for (let i = 0; i < w; i++) { const o = (i - st + 0.5) / 256; let t = ((x + o) * f - D.x) * n - 0.5; t = t < 0 ? 0 : t > n - 1.001 ? n - 1.001 : t; ax[i] = t | 0; au[i] = t - ax[i]; t = ((y + o) * f - D.y) * n - 0.5; t = t < 0 ? 0 : t > n - 1.001 ? n - 1.001 : t; ay[i] = t | 0; av[i] = t - ay[i]; }
    for (let j = 0, k = 0; j < w; j++) { const a = ay[j] * n, b = a + n, v = av[j], v1 = 1 - v; for (let i = 0; i < w; i++, k++) { const q = ax[i], u = au[i], u1 = 1 - u; g[k] = (h[a + q] * u1 + h[a + q + 1] * u) * v1 + (h[b + q] * u1 + h[b + q + 1] * u) * v; } }
    return { g, w, st };
  }

  /* ------------------------------------------------------------------ small geometry helpers */
  const latOf = my => Math.atan(Math.sinh(PI * (1 - 2 * my)));
  /* local metres (x east, y up, z south) around a tile centre, from mercator position + height */
  function local(z, x, y) {
    const s = 2 ** z, lon0 = ((x + 0.5) / s) * 2 * PI, lat0 = latOf((y + 0.5) / s), s0 = Math.sin(lat0), c0 = Math.cos(lat0);
    return (mx, my, h, out, o) => {
      const la = latOf(my), dl = mx * 2 * PI - lon0, sl = Math.sin(la), cl = Math.cos(la), cd = Math.cos(dl), r = R + h;
      out[o] = r * cl * Math.sin(dl);
      out[o + 1] = r * (sl * s0 + cl * c0 * cd) - R;
      out[o + 2] = -r * (sl * c0 - cl * s0 * cd);
    };
  }
  const area2 = r => { let a = 0; for (let i = 0, n = r.length - 2; i < n; i += 2) a += r[i] * r[i + 3] - r[i + 2] * r[i + 1]; return a; };
  /* group rings into [outer, hole, hole...] */
  function polygons(rings) {
    const out = [];
    for (const r of rings) { if (r.length < 8) continue; const a = area2(r); if (a > 0) out.push([r]); else if (a < 0 && out.length) out[out.length - 1].push(r); }
    return out;
  }
  const hash = (a, b) => { let h = Math.imul(a | 0, 374761393) ^ Math.imul(b | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  function rng(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return (s >>> 0) / 4294967296; }; }

  /* ------------------------------------------------------------------ painting the ground */
  const mix = (a, b, t) => { const p = c => [1, 3, 5].map(i => parseInt(c.substr(i, 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  const season = (summer, winter) => mix(summer, winter, cfg.winter);
  const COVER = () => ({
    land: season('#8f9566', '#8d8a6c'), urban: season('#98967f', '#959082'), grass: season('#6f8f45', '#84894f'), wood: season('#47663a', '#5d5a43'), farmland: season('#a5a462', '#918661'),
    wetland: '#6f8560', sand: '#d3c18f', ice: '#e9f1f3', rock: '#948b80', scrub: season('#68824a', '#7a7752'), garden: season('#76934d', '#858a56'),
  });
  const LANDUSE = {
    residential: '#99957f', commercial: '#a19c90', retail: '#a39c8f', industrial: '#97938a', railway: '#8b8276', school: '#a9a184', kindergarten: '#aba285', university: '#a49d86', college: '#a49d86', hospital: '#aba394',
    cemetery: '#74875a', military: '#8c8b6a', pitch: '#6d9650', track: '#b0664a', playground: '#b9a476', stadium: '#8fa06b', quarry: '#a3968a', garages: '#96928a', dam: '#a5a29b', theme_park: '#93a067', zoo: '#7f9658', library: '#a49d86', bus_station: '#8f8d88',
  };
  /* class: [width in metres, colour, painted centre line, lit at night 0-1, first zoom] */
  const ROAD = {
    motorway: [12, '#7d7c7b', 1, 0.45, 5], trunk: [10.5, '#7f7e7c', 1, 0.8, 7], primary: [10, '#817f7d', 1, 1, 8], secondary: [8.8, '#83817e', 1, 0.95, 9], tertiary: [7.6, '#858380', 1, 0.85, 11],
    minor: [6.4, '#888681', 0, 0.62, 12], busway: [6.5, '#827f7c', 0, 0.8, 13], service: [3.8, '#918e87', 0, 0.22, 13], raceway: [9, '#7d7c7b', 0, 0, 13], track: [2.4, '#a8966f', 0, 0, 13], path: [1.7, '#beb092', 0, 0.1, 13],
  };

  const pathOf = (ctx, rings, close) => {
    for (const r of rings) { ctx.moveTo(r[0], r[1]); for (let i = 2; i < r.length; i += 2) ctx.lineTo(r[i], r[i + 1]); if (close) ctx.closePath(); }
  };
  /* map one parent vector tile onto a canvas showing tile z/x/y */
  function aim(ctx, C, z, x, y, sz, extent) {
    const k = 2 ** (z - sz), px = Math.floor(x / k), py = Math.floor(y / k), s = (C * k) / extent;
    ctx.setTransform(s, 0, 0, s, -(x - px * k) * C, -(y - py * k) * C);
    const u = extent / k, x0 = (x - px * k) * u, y0 = (y - py * k) * u;
    return { view: [x0 - u * 0.06, y0 - u * 0.06, x0 + u * 1.06, y0 + u * 1.06], px: 1 / s, m: extent / ((2 * PI * R * Math.cos(latOf((py + 0.5) / 2 ** sz))) / 2 ** sz) };
  }
  const hit = (a, b) => a[0] <= b[2] && a[2] >= b[0] && a[1] <= b[3] && a[3] >= b[1];

  /* which 1/32ths of a z14 tile are built up: decides pavements and street lighting */
  function urbanGrid(T) {
    if (T.urban) return T.urban;
    const g = new Float32Array(1024), L = T.layers.building;
    if (L) for (const f of L.feats) for (const [r] of T.geom(f)) { const i = Math.floor((r[0] / L.extent) * 32), j = Math.floor((r[1] / L.extent) * 32); if (i >= 0 && j >= 0 && i < 32 && j < 32) g[j * 32 + i]++; }
    const s = new Float32Array(1024);
    for (let j = 0; j < 32; j++) for (let i = 0; i < 32; i++) { let t = 0; for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) { const q = i + a, w = j + b; if (q >= 0 && w >= 0 && q < 32 && w < 32) t += g[w * 32 + q]; } s[j * 32 + i] = Math.min(1, t / 7); }
    return (T.urban = s);
  }
  function urbanWash(T, hex) { // soft version of the same grid, for the ground colour
    if (T.wash) return T.wash;
    const g = urbanGrid(T), c = new OffscreenCanvas(32, 32), x = c.getContext('2d', CPU), d = x.createImageData(32, 32), v = [1, 3, 5].map(i => parseInt(hex.substr(i, 2), 16));
    for (let i = 0; i < 1024; i++) { d.data[i * 4] = v[0]; d.data[i * 4 + 1] = v[1]; d.data[i * 4 + 2] = v[2]; d.data[i * 4 + 3] = g[i] * 195; }
    x.putImageData(d, 0, 0); return (T.wash = c);
  }
  const urbanAt = (T, r, ext) => { if (!T.layers.building) return 0.6; const g = urbanGrid(T), m = (r.length >> 2) * 2; const i = Math.min(31, Math.max(0, Math.floor((r[m] / ext) * 32))), j = Math.min(31, Math.max(0, Math.floor((r[m + 1] / ext) * 32))); return g[j * 32 + i]; };

  function paintGround(ctx, C, z, x, y, sz, T, under) {
    const c = COVER(), L = T.layers;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = T.sea ? '#27434e' : c.land; ctx.fillRect(0, 0, C, C);
    if (under && !T.sea) { ctx.globalAlpha = under.a; ctx.drawImage(under.c, 0, 0, C, C); ctx.globalAlpha = 1; } // bare land takes the colours a satellite saw: sand, rock, red earth. Whatever the map knows of is drawn over it
    ctx.lineJoin = ctx.lineCap = 'round';
    /* Neighbours of one look are painted in one go: a city has thousands of streets and houses in a tile, and what costs time is how often one begins, not how much one
       paints. The colour, how much shows through, the width and the ends make up the look; when one of them changes, what was gathered is painted, so the order stays */
    let look = '', put = null; const flush = () => { if (put) { const p = put; put = null; look = ''; p(); } }, gather = (k, p) => { if (k !== look) { flush(); look = k; put = p; ctx.beginPath(); } };
    const each = (name, fn) => { const l = L[name]; if (!l) return; const a = aim(ctx, C, z, x, y, sz, l.extent); for (const f of l.feats) for (const g of T.geom(f)) if (hit(g.box, a.view)) fn(f, g, a, l); flush(); };
    const fill = (g, col, al = 1) => { gather('f' + col + al, () => { ctx.globalAlpha = al; ctx.fillStyle = col; ctx.fill(); ctx.globalAlpha = 1; }); pathOf(ctx, g, true); };
    const line = (g, w, col, cap = 'round', dash) => { gather(cap + w + col + dash, () => { ctx.lineCap = cap; ctx.strokeStyle = col; ctx.lineWidth = w; if (dash) ctx.setLineDash(dash); ctx.stroke(); if (dash) ctx.setLineDash([]); ctx.lineCap = 'round'; }); pathOf(ctx, g); };

    if (sz === 14 && L.building) { // warmer ground between houses
      aim(ctx, C, z, x, y, sz, 32); ctx.imageSmoothingEnabled = true; ctx.drawImage(urbanWash(T, c.urban), 0, 0, 32, 32);
    }
    each('landcover', (f, g) => { const k = f.p.class, s = f.p.subclass; // the map only knows that it is rock or sand; the satellite knows which colour
      fill(g, s === 'garden' || s === 'park' || s === 'village_green' || s === 'flowerbed' ? c.garden : s === 'scrub' || s === 'heath' || s === 'shrubbery' ? c.scrub : c[k] || c.grass, under && (k === 'rock' || k === 'sand') ? 0.3 : 1); });
    each('landuse', (f, g) => { const col = LANDUSE[f.p.class]; if (col && f.type === 3) fill(g, col, /residential|commercial|retail|industrial|military|railway/.test(f.p.class) ? 0.55 : 0.92); });
    if (z >= 15) { // soft contact shadow under buildings
      const s = C / (((2 * PI * R * Math.cos(latOf((y + 0.5) / 2 ** z))) / 2 ** z));
      ctx.beginPath(); each('building', (f, g) => { if (!f.p.hide_3d) pathOf(ctx, g, true); });
      ctx.shadowColor = 'rgba(20,18,14,.6)'; ctx.shadowBlur = 5 * s; ctx.fillStyle = '#6b665d'; ctx.fill(); ctx.shadowBlur = 0; ctx.shadowColor = 'transparent';
    } else if (z >= 13) each('building', (f, g) => fill(g, '#a08f7f', 0.8));
    each('water', (f, g) => { if (f.p.brunnel !== 'tunnel') fill(g, '#27434e'); });
    each('waterway', (f, g, a) => { if (f.p.brunnel !== 'tunnel') line(g, Math.max(({ river: 14, canal: 8, stream: 2.2, drain: 1.5, ditch: 1.2 }[f.p.class] || 2) * a.m, 0.9 * a.px), '#2f4f59'); });
    each('aeroway', (f, g, a) => { if (f.type === 3) fill(g, '#8b8a86'); else if (f.type === 2) line(g, (f.p.class === 'runway' ? 45 : 18) * a.m, '#6f6e6c', 'butt'); });

    const roads = [];
    each('transportation', (f, g, a, l) => {
      if (f.p.brunnel === 'tunnel') return;
      const k = String(f.p.class).replace('_construction', '');
      if (f.type === 3) { if (/pedestrian|path|platform|pier/.test(k + f.p.subclass)) fill(g, '#ada596'); return; }
      if (f.type !== 2) return;
      if (/rail|transit/.test(k)) { roads.push([90 + (f.p.brunnel === 'bridge' ? 20 : 0), f, g, a, k, null, l]); return; }
      const r = ROAD[k]; if (!r || z < r[4]) return;
      roads.push([(f.p.brunnel === 'bridge' ? 50 : 0) + (f.p.layer || 0) * 12 + 14 + r[0] / 2, f, g, a, k, r, l]);
    });
    const wide = (k, sub, r) => k === 'path' ? (sub === 'pedestrian' ? 4.6 : sub === 'cycleway' ? 2.4 : sub === 'platform' ? 3 : r[0]) : r[0];
    /* what is painted of a street or a track, one stroke after the other: width, colour, ends, dashes */
    const strokes = (f, a, k, r) => {
      if (!r) return k === 'rail' ? [[Math.max(3.4 * a.m, 0.9 * a.px), '#7c7368'], ...(z >= 16 ? [[2.5 * a.m, '#564e45', 'butt', [0.28 * a.m, 0.42 * a.m]], [1.62 * a.m, '#a7a49d', 'butt'], [1.44 * a.m, '#6b6257', 'butt']] : [])] : z >= 15 && f.p.subclass !== 'subway' ? [[1.62 * a.m, '#4f4c49'], [1.4 * a.m, '#85827d']] : [];
      if (f.p.subclass === 'steps' && z >= 16) return [[2.4 * a.m, '#a49c8d', 'butt'], [2.4 * a.m, '#77716a', 'butt', [0.12 * a.m, 0.34 * a.m]]];
      return [[Math.max(wide(k, f.p.subclass, r) * (f.p.ramp ? 0.62 : 1) * a.m, (r[0] > 7 ? 1.3 : 0.8) * a.px), k === 'path' && /pedestrian|footway|steps|platform/.test(f.p.subclass) ? '#b0a897' : f.p.subclass === 'cycleway' ? '#a3705c' : r[1]]];
    };
    /* those that lie at one height and look alike go together, stroke by stroke: so the rails of two tracks that part are not cut by each other's ballast */
    const kinds = new Map(); for (const [h, f, g, a, k, r, l] of roads) { const st = strokes(f, a, k, r), id = h + '|' + st.join('|'); let q = kinds.get(id); if (!q) kinds.set(id, (q = { h, st, list: [] })); q.list.push([f, g, a, r, l]); }
    const order = [...kinds.values()].sort((p, q) => p.h - q.h);
    if (z >= 14) for (const q of order) for (const [f, g, a, r, l] of q.list) { // pavements
      if (!r || r[0] < 5) continue;
      const u = urbanAt(T, g[0] || [0, 0], l.extent), bridge = f.p.brunnel === 'bridge';
      if (u > 0.25 || bridge) line(g, (r[0] * (f.p.ramp ? 0.6 : 1) + 4.2) * a.m, bridge ? '#aaa296' : '#a9a296');
    }
    for (const q of order) for (const [w, col, cap, dash] of q.st) for (const [, g] of q.list) line(g, w, col, cap, dash);
    if (z >= 16) for (const q of order) for (const [f, g, a, r] of q.list) if (r && r[2] && !f.p.oneway && !f.p.ramp) line(g, 0.22 * a.m, 'rgba(236,233,224,.8)', 'butt', [3 * a.m, 5.5 * a.m]);
    flush();
  }

  function paintNames(ctx, C, z, x, y, sz, T) {
    const l = T.layers.transportation_name; if (!l) return;
    const a = aim(ctx, C, z, x, y, sz, l.extent);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (const f of l.feats) {
      const n = f.p.name; if (!n || f.type !== 2) continue;
      const g = T.geom(f), big = /primary|secondary|trunk|tertiary/.test(f.p.class), size = (big ? 5.2 : 3.9) * a.m, v = a.view, pad = 90 * a.m;
      ctx.font = `600 ${size}px "Sofia Sans", "Segoe UI", sans-serif`;
      const tw = ctx.measureText(n).width, step = Math.max(tw * 2.2, 170 * a.m);
      for (const part of g) {
        if (!hit(part.box, [v[0] - pad, v[1] - pad, v[2] + pad, v[3] + pad])) continue;
        const r = part[0]; let len = 0; for (let i = 2; i < r.length; i += 2) len += Math.hypot(r[i] - r[i - 2], r[i + 1] - r[i - 1]);
        if (len < tw * 1.05) continue;
        const count = Math.max(1, Math.floor(len / step)); let want = len / count / 2, acc = 0;
        for (let i = 2; i < r.length; i += 2) {
          const dx = r[i] - r[i - 2], dy = r[i + 1] - r[i - 1], d = Math.hypot(dx, dy); if (!d) continue;
          while (want <= acc + d) {
            const t = (want - acc) / d; let an = Math.atan2(dy, dx); if (an > PI / 2) an -= PI; if (an < -PI / 2) an += PI;
            ctx.save(); ctx.translate(r[i - 2] + dx * t, r[i - 1] + dy * t); ctx.rotate(an);
            ctx.lineWidth = size * 0.2; ctx.strokeStyle = 'rgba(30,28,26,.55)'; ctx.strokeText(n, 0, 0); ctx.fillStyle = '#fffdf4'; ctx.fillText(n, 0, 0);
            ctx.restore(); want += len / count;
          }
          acc += d;
        }
      }
    }
  }

  /* red: light spilling from streets after dark, green: water */
  function paintMask(ctx, C, z, x, y, sz, T) {
    const L = T.layers;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = T.sea ? '#0f0' : '#000'; ctx.fillRect(0, 0, C, C);
    ctx.lineJoin = ctx.lineCap = 'round';
    /* those of one look in one go, as in paintGround. Here every stroke adds light or is the same green, so the order does not matter and all of a tile go together. The streets are
       dealt out to three heaps, one after the other: where streets of different heaps meet their light adds up, and the crossings shine as they always did */
    const looks = new Map(), of = (k, how) => { let q = looks.get(k); if (!q) looks.set(k, (q = { how, list: [] })); return q.list; }, paint = shut => { for (const { how, list } of looks.values()) { ctx.beginPath(); for (const g of list) pathOf(ctx, g, shut); how(); } looks.clear(); };
    let nth = 0; const each = (name, fn, shut) => { const l = L[name]; if (!l) return; const a = aim(ctx, C, z, x, y, sz, l.extent); for (const f of l.feats) for (const g of T.geom(f)) if (hit(g.box, a.view)) fn(f, g, a, l); paint(shut); };
    const fills = col => () => { ctx.fillStyle = col; ctx.fill(); }, strokes = l => () => { for (const [w, col] of l) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke(); } };
    ctx.globalCompositeOperation = 'lighter';
    if (z < 13) each('landuse', (f, g) => { if (f.p.class === 'residential') of('r', fills(z < 11 ? 'rgb(80,0,0)' : 'rgb(46,0,0)')).push(g); }, true);
    each('transportation', (f, g, a, l) => {
      if (f.type !== 2 || f.p.brunnel === 'tunnel') return;
      const r = ROAD[f.p.class]; if (!r || !r[3] || z < r[4]) return;
      const u = sz === 14 ? urbanAt(T, g[0] || [0, 0], l.extent) : 0.7, v = Math.round(r[3] * Math.min(1, u * 1.5 + (r[0] > 10 ? 0.12 : 0)) * 16) / 16; if (v < 0.06) return; /* how bright, in sixteen steps */
      of(f.p.class + v + '/' + (nth++ % 3), strokes((z >= 14 ? [[3.6, 0.16], [2, 0.26], [1, 0.42]] : [[2.4, 0.3], [1, 0.6]]).map(([w, k]) => [Math.max(r[0] * w * a.m, w * 0.55 * a.px), `rgb(${Math.round(255 * v * k)},0,0)`]))).push(g);
    });
    ctx.globalCompositeOperation = 'source-over';
    each('water', (f, g) => { if (f.p.brunnel !== 'tunnel' && f.p.class !== 'swimming_pool') of('w', fills('#0f0')).push(g); }, true);
    each('waterway', (f, g, a) => { if (f.p.brunnel !== 'tunnel' && /river|canal/.test(f.p.class)) of(f.p.class, strokes([[(f.p.class === 'river' ? 12 : 7) * a.m, '#0f0']])).push(g); });
    if (z >= 14) each('transportation', (f, g, a) => { if (f.type !== 2 || f.p.brunnel !== 'bridge') return; const r = ROAD[f.p.class]; if (r) of(f.p.class, strokes([[(r[0] + 4) * a.m, `rgb(${Math.round(190 * r[3])},0,0)`]])).push(g); });
  }

  /* ------------------------------------------------------------------ layers draped on the ground */
  const imgCache = new LRU(170), HALF = 20037508.342789244;
  const inflight = new Map(); // per host, so slow public servers are not flooded
  async function gate(url, max, fn) {
    const h = url.split('/')[2]; let q = inflight.get(h); if (!q) inflight.set(h, (q = { n: 0, w: [] }));
    if (q.n >= max) await new Promise(r => q.w.push(r)); else q.n++;
    try { return await fn(); } finally { const nx = q.w.shift(); if (nx) nx(); else q.n--; }
  }
  /* Some archives keep their pictures in the grid of their own country: Czechia's from the air in the 1950s, two hundred
     years of Dutch maps, Nottingham as the Royal Air Force saw it, Canterbury in New Zealand in every fifth year. Where a spot lies in such a grid, in metres east and north, is reckoned with two short sums that
     were worked out beforehand (tests/tools/grids.py); within that country they are true to a few centimetres, in Britain to a few metres. */
  const GRIDS = {
    jtsk: { at: [49.8, 15.45, 1.4, 3.55], e: [-673737.393, 19110.311, 253618.847, 0.364, -7292.644, 747.444, -4.464, -10.242, 29.486, -86.002, -0.439, 0.08, 3.781, -0.064, -1.53, -0.036, -0.043, 0.527, 0.391, -0.565, -0.113], n: [-1084277.851, 154523.929, -31365.595, 24.882, 910.797, 5984.685, 13.503, 31.207, -157.201, -16.132, 0.203, 2.209, -2.382, -3.697, 0.006, 0.002, 0.212, 0.17, -0.741, -0.33, 0.186] },
    rd: { at: [52.15, 5.25, 1.55, 2.15], e: [145609.507, 325.71, 147150.36, 1.757, -5110.063, 2.869, 0.02, -27.51, 0.03, -15.012, 0.0, -0.315, -0.004, -0.157, 0.001], n: [462433.386, 172453.187, -277.921, 22.647, 6.725, 2180.15, 10.388, 0.153, -52.813, -0.009, -0.003, 0.001, -1.2, 0.003, 0.034] },
    bng: { at: [52.85, -2.3, 3.05, 4.2], e: [379893.785, 1417.226, 282846.756, 28.941, -19823.991, 14.657, -0.663, -404.91, 4.555, -68.318, -0.007, 9.311, -0.497, -21.179, 0.076, 0.0, 0.101, -0.012, 2.316, -0.009, -0.212], n: [328097.762, 339287.51, -1181.469, 87.477, 35.162, 8263.105, -0.866, 6.705, -245.851, -1.266, -0.068, -0.067, -46.836, 0.364, 4.432, 0.0, -0.006, 0.464, -0.008, -1.274, 0.001] },
    nztm: { at: [-43.9, 170.35, 3.6, 4.15], e: [1387179.058, -12832.794, 333295.03, 422.125, 20127.231, -21.849, 8.299, -659.338, -71.723, 10.791, -0.14, -13.242, -4.077, 37.37, 0.715, -0.002, 0.217, 0.333, 2.15, -0.031, -0.226], n: [5135819.936, 399854.014, 10696.67, -99.477, -52.429, -8388.43, 0.198, -84.451, 38.843, 19.928, 0.101, 0.121, 66.225, 3.459, -7.786, 0.0, 0.111, -0.076, -0.179, -1.364, 0.005] },
    lest: { at: [58.65, 24.9, 1.25, 3.5], e: [552246.645, -1868.002, 203169.202, -0.176, -7264.016, -71.124, -0.146, -0.689, 2.543, -92.177, -0.001, -0.57, 0.0, 3.296, 0.016], n: [6501481.364, 139214.371, 2726.159, 13.12, -97.47, 5300.546, 10.915, -0.009, -189.484, -1.237, 0.099, -0.008, -0.018, 0.044, -1.202] }
  };
  const sums = (a, b, u, v) => { let p = 0, q = 0, i = 0; for (let d = 0; i < a.length; d++) for (let k = d; k >= 0; k--, i++) { const t = u ** k * v ** (d - k); p += a[i] * t; q += b[i] * t; } return [p, q]; };
  const inGrid = (name, lat, lon) => { const g = GRIDS[name]; return sums(g.e, g.n, (lat - g.at[0]) / g.at[2], (lon - g.at[1]) / g.at[3]); };
  const dot = (o, l) => (typeof o.grid[3] === 'number' ? o.grid[3] / 2 ** l : o.grid[3][l]); // metres to a dot at a level: half as many at each, or as the list says
  function urlFor(o, z, x, y) {
    if (o.grid) { const [, gx, gy, , size] = o.grid, m = dot(o, z) * size; return o.url.replace('{z}', z).replace('{x}', x).replace('{y}', y).replace('{bbox}', [gx + x * m, gy - (y + 1) * m, gx + (x + 1) * m, gy - y * m].join(',')); }
    const s = (2 * HALF) / 2 ** z, x0 = -HALF + x * s, y1 = HALF - y * s;
    return o.url.replace('{z}', z).replace('{x}', x).replace('{y}', y).replace('{-y}', 2 ** z - 1 - y).replace('{s}', o.subs ? o.subs[(x + y) % o.subs.length] : '').replace('{bbox}', [x0, y1 - s, x0 + s, y1].join(','));
  }
  /* Some photos end in plain white where others end in nothing: a WMS that knows no transparency but in files five times as
     large. Such a picture says so (ends: 'white'). A photo from a drone ends in black, and the black is not quite black along
     the edge (ends: 'black'). Where a corner of a piece has that colour, or nothing at all, it is what lies beyond the edge,
     and it is taken out; a white roof or a dark pool in the middle of a photo stays. A flight that comes with holes of its own
     (ends: 'clear') is left as it is, and a piece of it that is nothing but hole counts as nothing. */
  const trimmed = async (im, white) => {
    const s = new OffscreenCanvas(32, 32), h = s.getContext('2d', CPU); h.drawImage(im, 0, 0, 32, 32); const q = h.getImageData(0, 0, 32, 32).data, plain = i => q[i * 4 + 3] < 200 || (white ? Math.min(q[i * 4], q[i * 4 + 1], q[i * 4 + 2]) > 252 : Math.max(q[i * 4], q[i * 4 + 1], q[i * 4 + 2]) < 9); if (![0, 31, 992, 1023].some(plain)) return im;
    let n = 0; for (let i = 0; i < 1024; i++) if (plain(i)) n++; if (n > 1016) { im.close(); return null; }
    const c = new OffscreenCanvas(im.width, im.height), g = c.getContext('2d', CPU); g.drawImage(im, 0, 0); im.close(); const d = g.getImageData(0, 0, c.width, c.height), a = d.data; for (let i = 0; i < a.length; i += 4) if (white ? Math.min(a[i], a[i + 1], a[i + 2]) > 246 : Math.max(a[i], a[i + 1], a[i + 2]) < 20) a[i + 3] = 0; g.putImageData(d, 0, 0); return createImageBitmap(c);
  };
  /* Some servers let nobody in from abroad, and do not say so: each question hangs for twenty seconds, and what lies underneath is asked for only after that (the photos of Napa, Lake Tahoe and Lakeland, seen from
     Prague on 1 January 2027). So a server that has not answered once since the page was opened, and has let questions hang, is passed over. Every half minute one question goes out to it all the same, for it may
     only have been asleep. A refusal that comes at once costs nothing and is not counted, and our own limit of time only when it has run out twice: some servers take half a minute to wake up. Once a server
     counts as one of these, whatever else still hangs there is let go: a browser keeps six lines to a server, and the rest would wait behind them, twenty seconds for each six. The page is told (js/net.js) */
  const doors = new Map(), HANG = 8000, LATER = 30000, door = u => { const h = u.split('/')[2]; let d = doors.get(h); if (!d) doors.set(h, (d = { open: false, hung: 0, next: 0 })); return d; };
  const passed = d => { if (d.open || d.hung < 3) return false; const now = performance.now(); if (now < d.next) return true; d.next = now + LATER; return false; };
  const fetched = async (u, ms) => { const d = door(u); if (passed(d)) throw new Error('passed over'); for (let a = 0; ; a++) { const t0 = performance.now(); try { const r = await get(u, 1, ms); if (!d.open) { d.open = true; if (d.hung) self.postMessage({ door: u.split('/')[2], open: true }); } return r; } catch (e) { const t = performance.now() - t0, ours = e.name === 'AbortError'; if (!d.open && t > HANG && (a || !ours)) { const was = d.hung; d.hung += ours ? 1 : t > 2 * HANG ? 3 : 1; d.next = performance.now() + LATER; if (d.hung > 2 && was < 3) { const h = u.split('/')[2]; self.postMessage({ door: h, open: false }); for (const f of flying) if (f.host === h) f.ac.abort(); } } if (a || (!d.open && d.hung > 2)) throw e; await sleep(500); } } };
  let lost = 0; // pictures that did not come, for whatever reason
  const image = (o, z, x, y, u = urlFor(o, z, x, y)) => {
    return memo(imgCache, u, () => gate(u, o.parallel || 6, async () => {
      const r = await fetched(u, o.timeout || 25000); if (!r) return null;
      const b = await r.blob(); if (b.size < 60 || !/image|octet-stream/.test(b.type || 'image')) return null;
      const im = await createImageBitmap(b).catch(() => null); if (!im) return null; if (o.solid && !o.paper) { const q = new Uint8Array(await r.arrayBuffer(), 0, 2); im.whole = (q[0] === 0xff && q[1] === 0xd8) || dense(im); } if (o.ends === 'clear') { if (!blank(im)) return im; im.close(); return null; } return o.ends ? trimmed(im, o.ends === 'white') : im;
    })).catch(() => { lost++; return null; });
  };
  /* nothing shows through anywhere: true of every JPEG, and looked up dot by dot for a picture of another kind */
  const dense = im => { const c = new OffscreenCanvas(im.width, im.height), g = c.getContext('2d', CPU); g.drawImage(im, 0, 0); const d = new Uint32Array(g.getImageData(0, 0, c.width, c.height).data.buffer); for (let i = 0; i < d.length; i++) if (d[i] >>> 24 !== 255) return false; return true; };
  /* a map of black lines on nothing (many scans come like that) gets its paper back, wherever anything of the sheet is there */
  const blank = im => { const c = new OffscreenCanvas(24, 24), g = c.getContext('2d', CPU); g.drawImage(im, 0, 0, 24, 24); const d = g.getImageData(0, 0, 24, 24).data; for (let i = 3; i < d.length; i += 4) if (d[i] > 12) return false; return true; };
  const papered = (ctx, C, o, got) => { if (!o.paper || !got.some(im => im && !blank(im))) return; ctx.globalCompositeOperation = 'destination-over'; ctx.fillStyle = o.paper; ctx.fillRect(0, 0, C, C); ctx.globalCompositeOperation = 'source-over'; };
  /* pictures cut along a country's own grid: grid is [its name, its western edge, its northern edge, metres to a dot at level 0 (or the list of them for all levels), dots to a side].
     Over one tile of ours that grid is as good as straight, only turned and stretched a little */
  async function drawGrid(ctx, C, o, z, x, y) {
    if (z < (o.from || 0)) return 0; const [name, gx, gy, res, size] = o.grid, n = 2 ** z, at = (u, v) => inGrid(name, (latOf((y + v) / n) * 180) / PI, ((x + u) / n) * 360 - 180), P = at(0, 0), Q = at(1, 0), S = at(0, 1), T = at(1, 1), M = at(0.5, 0.5);
    const ax = (Q[0] - P[0] + T[0] - S[0]) / 2 / C, ay = (Q[1] - P[1] + T[1] - S[1]) / 2 / C, bx = (S[0] - P[0] + T[0] - Q[0]) / 2 / C, by = (S[1] - P[1] + T[1] - Q[1]) / 2 / C, det = ax * by - bx * ay, per = Math.hypot(ax, ay); if (!(Math.abs(det) > 0)) return 0;
    const fine = typeof res === 'number' ? Math.ceil(Math.log2(res / per) - 0.35) : (res.findIndex(r => r <= per * 1.275) + 1 || res.length) - 1, l = Math.min(o.max, Math.max(o.min || 0, fine)), m = dot(o, l) * size, E = [P, Q, S, T].map(p => p[0]), N = [P, Q, S, T].map(p => p[1]);
    const c0 = Math.floor((Math.min(...E) - gx) / m), c1 = Math.floor((Math.max(...E) - gx) / m), r0 = Math.floor((gy - Math.max(...N)) / m), r1 = Math.floor((gy - Math.min(...N)) / m); if ((c1 - c0 + 1) * (r1 - r0 + 1) > 42) return 0;
    const jobs = []; for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) jobs.push(image(o, l, c, r).then(im => { if (im) { const k = m / im.width, e = gx + c * m - M[0], f = gy - r * m - M[1]; ctx.setTransform((by * k) / det, (-ay * k) / det, (bx * k) / det, (-ax * k) / det, C / 2 + (by * e - bx * f) / det, C / 2 + (ax * f - ay * e) / det); ctx.drawImage(im, -0.35, -0.35, im.width + 0.7, im.height + 0.7); ctx.setTransform(1, 0, 0, 1, 0, 0); } return im; }));
    const got = await Promise.all(jobs); papered(ctx, C, o, got); return got.some(Boolean) ? 1 : 0;
  }
  /* A sheet of an old map as its library has scanned it: one large picture, of which any part may be asked for in several sizes (IIIF). sheet: { at: its address, v: 2 or 3, which way that address is written, w, h: its dots,
     tile: dots to a side of the pieces the library keeps ready, most: how many times smaller it hands them out at most, c, x, y: where a spot on the ground lies on it, two sums about a middle (Mercator, the whole world is 1),
     edge: the corners of the map itself, beyond which there is only paper, wood or the glove of who scanned it }. The sums come from the points that people have pinned in Allmaps (data/sheets.js). An old map is never
     quite true, so a tile of ours is cut into squares, each small enough to be straight */
  async function drawSheet(ctx, C, o, z, x, y) {
    if (z < (o.from || 0)) return 0; const S = o.sheet, n = 2 ** z, on = (u, v) => sums(S.x, S.y, ((x + u) / n - S.c[0]) * S.c[2], ((y + v) / n - S.c[1]) * S.c[2]), A = on(0, 0), B = on(1, 0), D = on(0, 1), E = on(1, 1), M = on(0.5, 0.5);
    const per = Math.sqrt(Math.abs((B[0] - A[0]) * (D[1] - A[1]) - (B[1] - A[1]) * (D[0] - A[0]))) / C; if (!(per > 0)) return 0; const mid = i => M[i] - (A[i] + B[i] + D[i] + E[i]) / 4, twist = i => (A[i] + E[i] - B[i] - D[i]) / 4, bend = (Math.hypot(mid(0), mid(1)) + Math.hypot(twist(0), twist(1))) / per, k = bend < 0.6 ? 1 : bend < 2.4 ? 2 : bend < 10 ? 4 : 8;
    const f = 2 ** Math.max(0, Math.min(Math.round(Math.log2(S.most)), Math.floor(Math.log2(per) + 0.4))), T = S.tile * f, out = bend * per, X = [A, B, D, E].map(p => p[0]), Y = [A, B, D, E].map(p => p[1]), ex = S.edge.filter((_, i) => !(i % 2)), ey = S.edge.filter((_, i) => i % 2);
    const x0 = Math.max(0, Math.min(...ex), Math.min(...X) - out), x1 = Math.min(S.w, Math.max(...ex), Math.max(...X) + out), y0 = Math.max(0, Math.min(...ey), Math.min(...Y) - out), y1 = Math.min(S.h, Math.max(...ey), Math.max(...Y) + out); if (x1 - x0 < 1 || y1 - y0 < 1) return 0;
    const jobs = []; for (let r = Math.floor(y0 / T); r * T < y1; r++) for (let c = Math.floor(x0 / T); c * T < x1; c++) { const px = c * T, py = r * T, w = Math.min(T, S.w - px), h = Math.min(T, S.h - py); jobs.push(image(o, 0, 0, 0, `${S.at}/${px},${py},${w},${h}/${Math.ceil(w / f)},${S.v === 3 ? Math.ceil(h / f) : ''}/0/default.jpg`).then(im => im && [im, px, py, w, h])); } if (jobs.length > 64) return 0;
    const got = (await Promise.all(jobs)).filter(Boolean); if (!got.length) return 0; const path = new Path2D(); for (let i = 0; i < ex.length; i++) path[i ? 'lineTo' : 'moveTo'](ex[i], ey[i]); path.closePath(); const q = C / k;
    for (let j = 0; j < k; j++) for (let i = 0; i < k; i++) {
      const a = on(i / k, j / k), b = on((i + 1) / k, j / k), d = on(i / k, (j + 1) / k), e = on((i + 1) / k, (j + 1) / k), ax = (b[0] - a[0] + e[0] - d[0]) / 2 / q, ay = (b[1] - a[1] + e[1] - d[1]) / 2 / q, bx = (d[0] - a[0] + e[0] - b[0]) / 2 / q, by = (d[1] - a[1] + e[1] - b[1]) / 2 / q, det = ax * by - bx * ay; if (!(Math.abs(det) > 0)) continue;
      const mx = (a[0] + b[0] + d[0] + e[0]) / 4, my = (a[1] + b[1] + d[1] + e[1]) / 4, ox = (i + 0.5) * q - (by * mx - bx * my) / det, oy = (j + 0.5) * q - (ax * my - ay * mx) / det;
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(i * q - (i ? 0.3 : 0), j * q - (j ? 0.3 : 0), q + 0.6, q + 0.6); ctx.clip(); ctx.setTransform(by / det, -ay / det, -bx / det, ax / det, ox, oy); ctx.clip(path); for (const [im, px, py, w, h] of got) ctx.drawImage(im, px - 0.35 * f, py - 0.35 * f, w + 0.7 * f, h + 0.7 * f); ctx.restore();
    }
    return 1;
  }
  /* Does a sheet show anything at a spot? Most are asked by the page itself (covers in layers/time.js); these are the ones that only a worker can read. true, false, or null if nothing came that could tell */
  async function shows({ o, lat, lon }) { const z = 15, n = 2 ** z, sl = Math.sin(lat * D2R), X = (lon / 360 + 0.5) * n, Y = (0.5 - Math.log((1 + sl) / (1 - sl)) / (4 * PI)) * n, c = new OffscreenCanvas(64, 64), g = c.getContext('2d', CPU), was = lost, got = await drawRaster(g, 64, { ...o, from: 0 }, z, Math.floor(X), Math.floor(Y)); if (!got) return [lost > was ? null : false, []];
    const px = Math.round((X % 1) * 63), py = Math.round((Y % 1) * 63), x0 = Math.max(0, px - 8), y0 = Math.max(0, py - 8), w = Math.min(64, px + 9) - x0, h = Math.min(64, py + 9) - y0, d = g.getImageData(x0, y0, w, h).data; let on = 0; for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 40 && Math.min(d[i], d[i + 1], d[i + 2]) < 253 && d[i] + d[i + 1] + d[i + 2] > 8) on++; return [on > w * h * 0.5, []]; }
  async function drawRaster(ctx, C, o, z, x, y, rough) { /* rough: one picture for the piece instead of four */
    if (o.grid) return drawGrid(ctx, C, o, z, x, y); if (o.sheet) return drawSheet(ctx, C, o, z, x, y);
    const s = o.size || 256, want = z + Math.round(Math.log2(512 / s)) - (rough && s < 512 ? 1 : 0), oz = Math.min(o.max, Math.max(o.min || 0, want));
    if (oz - z > 2 || z < (o.from || 0)) return 0;
    if (oz <= z) {
      const k = 2 ** (z - oz), px = Math.floor(x / k), py = Math.floor(y / k), im = await image(o, oz, px, py); if (!im) return 0;
      const w = im.width / k; ctx.drawImage(im, (x - px * k) * w, (y - py * k) * w, w, w, 0, 0, C, C); papered(ctx, C, o, [im]); return im.whole ? 2 : 1;
    }
    const k = 2 ** (oz - z), d = C / k, jobs = [];
    for (let j = 0; j < k; j++) for (let i = 0; i < k; i++) jobs.push(image(o, oz, x * k + i, y * k + j).then(im => { if (im) ctx.drawImage(im, i * d, j * d, d, d); return im; }));
    const got = await Promise.all(jobs); papered(ctx, C, o, got); return got.every(im => im && im.whole) ? 2 : got.some(Boolean) ? 1 : 0; /* 2: from edge to edge, and nothing shows through */
  }
  const passes = (p, w) => !w || w.every(([k, op, v]) => { const a = p[k]; return op === '=' ? a === v : op === '!=' ? a !== v : op === 'in' ? v.includes(a) : op === '>=' ? a >= v : op === '<' ? a < v : op === 'has' ? a !== undefined : op === 'from<=' ? a === undefined || a <= v : op === 'to>' ? a === undefined || a > v : true; });
  async function drawVector(ctx, C, o, z, x, y) {
    const sz = Math.min(o.max, z), k = 2 ** (z - sz); if (z < (o.from || 0)) return 0;
    const u = urlFor(o, sz, Math.floor(x / k), Math.floor(y / k));
    const T = await memo(xvecCache, u, () => gate(u, 6, async () => { const r = await get(u, 2).catch(() => null); return r ? readTile(await r.arrayBuffer()) : EMPTY; }));
    for (const s of o.style) {
      const l = T.layers[s.layer]; if (!l || z < (s.from || 0)) continue;
      const a = aim(ctx, C, z, x, y, sz, l.extent);
      for (const f of l.feats) {
        if (!passes(f.p, s.when)) continue;
        for (const g of T.geom(f)) {
        if (!hit(g.box, a.view)) continue;
        ctx.beginPath(); ctx.globalAlpha = s.alpha || 1;
        if (s.dot) { ctx.fillStyle = s.fill; for (const r of g) for (let i = 0; i < r.length; i += 2) { ctx.moveTo(r[i] + s.dot * a.px, r[i + 1]); ctx.arc(r[i], r[i + 1], s.dot * a.px, 0, 7); } ctx.fill(); continue; }
        pathOf(ctx, g, s.fill);
        if (s.fill) { ctx.fillStyle = s.fill; ctx.fill(); }
        if (s.line) { ctx.setLineDash(s.dash ? s.dash.map(d => d * a.px) : []); if (s.halo) { ctx.strokeStyle = s.halo; ctx.lineWidth = Math.max((s.m || 0) * a.m, (s.px || 1.5) * a.px) + 2.4 * a.px; ctx.stroke(); } ctx.strokeStyle = s.line; ctx.lineWidth = Math.max((s.m || 0) * a.m, (s.px || 1.5) * a.px); ctx.stroke(); }
        }
      }
    }
    ctx.setLineDash([]); ctx.globalAlpha = 1; ctx.setTransform(1, 0, 0, 1, 0, 0);
    return 1;
  }
  /* shapes sent from the page: rings and lines in whole-world mercator units (0..1) */
  function drawShapes(ctx, C, o, z, x, y) {
    const D = overlayData.get(o.id); if (!D) return 0;
    const s = 2 ** z, v = [(x - 0.05) / s, (y - 0.05) / s, (x + 1.05) / s, (y + 1.05) / s], k = C * s, m = 1 / (2 * PI * R * Math.cos(latOf((y + 0.5) / s)));
    ctx.setTransform(k, 0, 0, k, -x * C, -y * C); ctx.lineJoin = ctx.lineCap = 'round'; let any = 0;
    for (const f of D) {
      if (!hit(f.box, v)) continue; any = 1;
      ctx.beginPath(); pathOf(ctx, f.rings, !!f.fill);
      if (f.fill) { ctx.globalAlpha = f.alpha ?? 0.6; ctx.fillStyle = f.fill; ctx.fill('evenodd'); }
      if (f.line) { ctx.globalAlpha = f.lineAlpha ?? 1; if (f.dash) ctx.setLineDash(f.dash.map(d => d / k)); const w = Math.max((f.m || 0) * m, (f.px || 1.5) / k); if (f.halo) { ctx.strokeStyle = f.halo; ctx.lineWidth = w + 2.6 / k; ctx.stroke(); } ctx.strokeStyle = f.line; ctx.lineWidth = w; ctx.stroke(); ctx.setLineDash([]); }
    }
    ctx.globalAlpha = 1; ctx.setTransform(1, 0, 0, 1, 0, 0); return any;
  }

  /* shaded relief straight from the height data, so it works anywhere on Earth: light from the north-west, flat land pale */
  function drawRelief(ctx, C, z, x, y, D) {
    const n = 256, im = new ImageData(n, n), d = im.data, mpp = (2 * PI * R * Math.cos(latOf((y + 0.5) / 2 ** z))) / 2 ** z / n, { g: H, w, st } = heights(D === FLAT ? { ...FLAT, z, x, y } : D, z, x, y), inv = (z < 10 ? 1 + (10 - z) * 0.9 : 1) / (2 * st * mpp), up = st * w; // seen from far away the land is exaggerated a little
    for (let b = 0, i = 0; b < n; b++) for (let a = 0, c = (b + st) * w + st; a < n; a++, c++, i += 4) {
      const dx = (H[c + st] - H[c - st]) * inv, dy = (H[c + up] - H[c - up]) * inv, l = 1 / Math.sqrt(1 + dx * dx + dy * dy), v = Math.min(1.12, Math.max(0.16, (0.5 * (dx + dy) + 0.7071) * l * 1.2)) * (0.72 + 0.28 * l), sea = H[c] <= 0.05 && Math.abs(dx) + Math.abs(dy) < 1e-4;
      d[i] = (sea ? 196 : 240) * v; d[i + 1] = (sea ? 208 : 236) * v; d[i + 2] = (sea ? 218 : 226) * v; d[i + 3] = 255;
    }
    const c = canvas(n, 'rel'); c.x.putImageData(im, 0, 0); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(c.c, 0, 0, C, C); return 2;
  }

  const canvas = (() => { const pool = {}; return (n, tag) => (pool[tag + n] ||= (() => { const c = new OffscreenCanvas(n, n); return { c, x: c.getContext('2d', { ...CPU, alpha: tag !== 'col' }) }; })()); })();
  const BLUE = { url: 'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/BlueMarble_ShadedRelief_Bathymetry/default/GoogleMapsCompatible_Level8/{z}/{y}/{x}.jpeg', max: 8, min: 0, size: 256 };

  /* ------------------------------------------------------------------ job: ground */
  const N = 32; // terrain squares per tile side
  /* Street names are painted here, and a worker does not get the fonts of the page: it has to fetch its own copy.
     The first street names wait a moment for it; if it does not come (a page opened from disk), they are set in a font of the computer. */
  let lettered = Promise.resolve();
  function letters(list) {
    if (!list || !self.FontFace || !self.fonts) return;
    lettered = Promise.race([Promise.all(list.map(([u, range]) => { const face = from => new FontFace('Sofia Sans', from, { weight: '300 800', unicodeRange: range }).load(); return fetch(u).then(r => (r.ok ? r.arrayBuffer() : Promise.reject(new Error('no font')))).then(face).catch(() => face(`url(${u}) format("woff2")`)).then(f => self.fonts.add(f)); } /* fetched first and then handed over: Safari counts a font that a worker asks for by its address among the workers, and the safety line refuses it */)).catch(() => {}), new Promise(r => setTimeout(r, 1500))]);
  }
  /* a layer may fade out towards the ground (fade: [last level in full, first level without]): a satellite picture is fine from high up and a blur at your feet */
  const part = (o, z) => (!o.fade ? 1 : z <= o.fade[0] ? 1 : z >= o.fade[1] ? 0 : (o.fade[1] - z) / (o.fade[1] - o.fade[0]));
  /* While the ground shows another year, whatever no old map covers is of today and must not look like it: it turns to paper, with a faint trace of the land. js/gfx.js does the same with a piece that has not been painted anew yet (uPale) */
  const bleach = (g, C) => { g.globalCompositeOperation = 'saturation'; g.fillStyle = '#808080'; g.fillRect(0, 0, C, C); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 0.84; g.fillStyle = '#cfc8b8'; g.fillRect(0, 0, C, C); g.globalAlpha = 1; };
  const owed = new Map(); /* what slow servers still owe: a layer and a piece, and the sheet to come. It is kept for when the piece is asked for again */
  /* How long somebody is waited for. Only the time counts in which this worker was free to listen: what came in while it was busy painting lies there already and is not
     late, but a plain timer that ran out meanwhile would be heard first. So one clock beats twenty times a second for all who wait, and a beat that could not be heard
     is not made up for */
  const waits = new Set(); let clock = 0; const tick = () => { for (const w of waits) if (--w.left <= 0) { waits.delete(w); w.end(); } if (!waits.size) { clearInterval(clock); clock = 0; } };
  const patience = (ms, fn) => { const w = { left: Math.ceil(ms / 50), end: fn }; waits.add(w); if (!clock) clock = setInterval(tick, 50); return () => waits.delete(w); }; /* gives back what calls it off */
  /* what work brings, or end if it has not come in so long */
  const soon = (work, ms, end) => { let off; return Promise.race([work, new Promise(r => { off = patience(ms, () => r(end)); })]).finally(off); };
  /* does this layer hide everything under it, wherever it has a picture? An aerial photo does; an old map with its paper left out does not */
  const hides = (o, z) => !!o.solid && !o.emit && !o.blend && !o.grid && !o.paper && (!o.kind || o.kind === 'relief') && (o.alpha ?? 1) >= 1 && part(o, z) >= 1;
  /* The page says when it knows which country it is over, and with it which photo there is (laid). The first pieces wait for that: painted without, each of them would be painted twice */
  let version = 0, laidNow; const laid = new Promise(r => (laidNow = r));
  async function ground(j) {
    const { z, x, y, paintOnly, hurry, must } = j, C = j.size || 512, sz = Math.min(z, 14), k = 2 ** (z - sz), s = 2 ** z; /* hurry: the page is just opening. The piece comes rough first, and the page asks for it once more when the ground stands */
    let T = null; const map = () => T || (T = vector(sz, Math.floor(x / k), Math.floor(y / k)).catch(() => EMPTY));
    /* Layers that need the network load into their own canvases first, so painting itself never waits. Nor does the ground wait
       for a slow server: lines laid over it (parcels, power lines) may come a second later, and a photo or an old map has a few
       seconds, longer if there is a picture here already that it takes the place of. Whatever is late goes on loading; the page
       is told (-1) and asks for this piece again. */
    const cover = async () => {
      const v = version, active = overlays.filter(o => z >= (o.from || 0) && z <= (o.to ?? 99) && (part(o, z) > 0 || o.tint) && (!o.box || hit(o.box, [x / s, y / s, (x + 1) / s, (y + 1) / s]))), late = new Set(), work = new Array(active.length).fill(undefined), names = z >= 15 && active.some(o => o.kind === 'names');
      const sheet = o => {
        if (o.kind === 'names') return null;
        const name = `${o.id} ${o.url || ''} ${z}/${x}/${y}${hurry ? ' rough' : ''}`, job = owed.get(name) || (async () => {
          const c = new OffscreenCanvas(C, C), g = c.getContext('2d', CPU); g.imageSmoothingQuality = 'high';
          const ok = o.kind === 'vector' ? await drawVector(g, C, o, z, x, y) : o.kind === 'shapes' ? drawShapes(g, C, o, z, x, y) : o.kind === 'relief' ? drawRelief(g, C, z, x, y, await dem(z, x, y, hurry)) : await drawRaster(g, C, o, z, x, y, hurry);
          if (!ok) return null; c.full = ok > 1; return c;
        })(); if (o.kind === 'shapes' || o.kind === 'relief') return job;
        return soon(job, hurry ? (hides(o, z) ? 1500 : 250) : o.past ? 3000 : o.solid ? (paintOnly ? 15000 : 4000) : 1500, late).then(c => { owed.delete(name); if (c !== late) return c; late.add(o.id); owed.set(name, job); if (owed.size > (cfg.small ? 16 : 48)) owed.delete(owed.keys().next().value); return null; }).catch(() => null);
      };
      /* Under a photo that covers the piece from edge to edge nothing can be seen: neither the drawn map, which takes the most time of all to read and to paint, nor another
         photo. So the topmost photo is asked for first, and what lies under it only if it has a hole here, or lets one wait. Until 30 December 2026 everything was painted
         each time, one layer over the other, and most of the time a page took to open went into streets and houses that nobody ever saw */
      let top = active.length - 1; while (top >= 0 && !hides(active[top], z)) top--; const under = () => { map(); for (let i = 0; i < top; i++) if (work[i] === undefined) work[i] = sheet(active[i]); }; const off = top < 0 || (active[top].past && !must) ? () => {} : patience(hurry ? 700 : 1200, under);
      if (top < 0 || names) map(); for (let i = Math.max(0, top); i < active.length; i++) work[i] = sheet(active[i]);
      const own = (await Promise.all(work.slice(Math.max(0, top)))), sheets = [...new Array(Math.max(0, top)).fill(undefined), ...own]; off(); if (!hurry && !must && active.some(o => o.past && late.has(o.id))) return { v, wait: true };
      let base = top; if (top >= 0 && !(sheets[top] && sheets[top].full)) { under(); (await Promise.all(work.slice(0, top))).forEach((c, i) => { sheets[i] = c; }); for (base = top - 1; base >= 0 && !(hides(active[base], z) && sheets[base] && sheets[base].full); ) base--; }
      return { v, active, sheets, late, base, names };
    };
    const high = dem(z, x, y, hurry); if (hurry) await laid; let got = await cover(); if (got.v !== version) got = await cover(); /* the layers have changed meanwhile: painted as they are now, and not once more in a moment */
    /* A map or a photo of another year (past, layers/time.js) is on its way still. What there is of today must not stand in for it: the piece keeps the picture it has, or the coarser one its
       place, and the page asks again, until it has asked so often (must) that nothing more is to be hoped for */
    if (got.wait) return [got, []];
    const { v, active, sheets, late, base, names } = got, D = await high, L = base < 0 || names ? await map() : null; if (names) await lettered;
    /* the Earth as NASA's satellites see it, for the pieces that are looked at from high up. Until 30 December 2026 every such piece waited for it as
       long as it took, up to six seconds each, and with them the opening of the page: they are the roots all other ground hangs on */
    let blue = null;
    if (z <= 11 && base < 0) { const c = new OffscreenCanvas(C, C), g = c.getContext('2d', CPU); g.imageSmoothingQuality = 'high'; const ok = await soon(drawRaster(g, C, BLUE, z, x, y, hurry), hurry ? 200 : paintOnly ? 15000 : 1200); if (ok) blue = c; else if (ok === undefined) late.add('blue'); }

    const clock = performance.now(), over = active.map((o, i) => (i > base && sheets[i] ? i : -1)).filter(i => i >= 0); let image, M = null;
    const then = overlays.some(o => o.past); if (base >= 0 && !over.length && !names && !cfg.raw && (!then || active[base].past)) image = sheets[base].transferToImageBitmap(); /* a photo and nothing on it: it is the picture */
    else {
      const col = canvas(C, 'col'), g = col.x; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
      if (base >= 0) g.drawImage(sheets[base], 0, 0);
      else {
        const ti = active.findIndex(o => o.tint), tk = ti < 0 ? 1 : part(active[ti], z), below = ti >= 0 && sheets[ti] && tk < 1 ? { c: sheets[ti], a: active[ti].tint * (1 - tk) } : null; // a picture too coarse to stand on (see part) still knows the colours of the land
        if (z >= 8 || !blue) paintGround(g, C, z, x, y, sz, L, below);
        if (blue) { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = z <= 7 ? 1 : [0.8, 0.55, 0.3, 0.14][z - 8]; g.drawImage(blue, 0, 0); g.globalAlpha = 1; }
        g.setTransform(1, 0, 0, 1, 0, 0);
      }
      if (then && !(base >= 0 && active[base].past)) bleach(g, C);
      for (const i of over) { const o = active[i], a = part(o, z); if (o.emit) continue; g.globalAlpha = (o.alpha ?? 1) * a; g.globalCompositeOperation = o.blend || 'source-over'; if (a > 0) g.drawImage(sheets[i], 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; }
      if (names) { paintNames(g, C, z, x, y, sz, L); g.setTransform(1, 0, 0, 1, 0, 0); } // street names go on last, so they can be read on a photo or an old map as well
      image = cfg.raw ? { width: C, height: C, data: g.getImageData(0, 0, C, C).data } : col.c.transferToImageBitmap(); // plain pixels for Safari on a Mac: see raw in js/gfx.js
    }
    /* the mask: light from the streets after dark, and water. Under a photo there is neither */
    if (base < 0 || over.some(i => active[i].emit)) {
      const aux = canvas(256, 'aux'), a = aux.x; if (base < 0) paintMask(a, 256, z, x, y, sz, L); a.setTransform(1, 0, 0, 1, 0, 0); a.globalAlpha = 1; a.globalCompositeOperation = 'source-over'; if (base >= 0) { a.fillStyle = '#000'; a.fillRect(0, 0, 256, 256); }
      for (const i of over) {
        const o = active[i];
        if (o.emit) { // adds light after dark instead of paint
          const e = canvas(256, 'emit'); e.x.globalCompositeOperation = 'source-over'; e.x.fillStyle = '#000'; e.x.fillRect(0, 0, 256, 256); e.x.drawImage(sheets[i], 0, 0, 256, 256); e.x.globalCompositeOperation = 'multiply'; e.x.fillStyle = '#f00'; e.x.fillRect(0, 0, 256, 256);
          a.globalCompositeOperation = 'lighter'; a.drawImage(e.c, 0, 0); a.globalCompositeOperation = 'source-over';
        } else if (o.solid) { const e = canvas(256, 'cut'); e.x.globalCompositeOperation = 'source-over'; e.x.clearRect(0, 0, 256, 256); e.x.drawImage(sheets[i], 0, 0, 256, 256); e.x.globalCompositeOperation = 'source-in'; e.x.fillStyle = '#000'; e.x.fillRect(0, 0, 256, 256); a.globalAlpha = part(o, z); a.drawImage(e.c, 0, 0); a.globalAlpha = 1; }
      }
      M = a.getImageData(0, 0, 256, 256).data;
    }
    // slope of the ground, for sunlight on hills
    const mpp = (2 * PI * R * Math.cos(latOf((y + 0.5) / s))) / s / 256, mask = new Uint8Array(256 * 256 * 4);
    { const { g: H, w, st } = D === FLAT ? { g: null } : heights(D, z, x, y), inv = H ? 1 / (2 * st * mpp) : 0, up = H ? st * w : 0;
      for (let b = 0, i = 0; b < 256; b++) for (let a = 0, c = H ? (b + st) * w + st : 0; a < 256; a++, c++, i += 4) {
        const dx = H ? (H[c - st] - H[c + st]) * inv : 0, dz = H ? (H[c - up] - H[c + up]) * inv : 0, l = 127 / Math.sqrt(1 + dx * dx + dz * dz);
        mask[i + 2] = 127.5 + dx * l; mask[i + 3] = 127.5 + dz * l;
      }
      if (M) for (let i = 0; i < mask.length; i += 4) { mask[i] = M[i]; mask[i + 1] = M[i + 1]; } }
    /* what became of each layer: 1 it has something here, 0 it has nothing, -1 it is late, 2 it was not asked for, because another one hides it */
    const out = { v, rough: !!hurry, past: then, sheets: [...active.map((o, i) => [o.id, late.has(o.id) ? -1 : i < base && sheets[i] === undefined ? 2 : o.kind === 'names' || sheets[i] ? 1 : 0]), ...(late.has('blue') ? [['blue', -1]] : [])], image, mask, ms: performance.now() - clock };
    const move = [image.data ? image.data.buffer : image, mask.buffer];
    if (!paintOnly) {
      const V = N + 1, n = V * V + V * 4, pos = new Float32Array(n * 3), hgt = new Float32Array(n), put = local(z, x, y);
      let lo = 1e9, hi = -1e9; const S = (2 * PI * R * Math.cos(latOf((y + 0.5) / s))) / s, skirt = S * 0.05 + 3;
      /* Web maps stop at 85 degrees. What lies beyond is not a tile's business: js/poles.js closes the two caps */
      for (let b = 0, i = 0; b < V; b++) for (let a = 0; a < V; a++, i++) { const mx = (x + a / N) / s, my = (y + b / N) / s, h = hAt(D, mx, my); hgt[i] = h; if (h < lo) lo = h; if (h > hi) hi = h; put(mx, my, h, pos, i * 3); }
      const edge = (e, i) => (e === 0 ? i : e === 1 ? N * V + i : e === 2 ? i * V : i * V + N);
      for (let e = 0, i = V * V; e < 4; e++) for (let a = 0; a < V; a++, i++) { const f = edge(e, a); pos[i * 3] = pos[f * 3]; pos[i * 3 + 1] = pos[f * 3 + 1] - skirt; pos[i * 3 + 2] = pos[f * 3 + 2]; hgt[i] = hgt[f]; }
      Object.assign(out, { pos, hgt, lo, hi }); move.push(pos.buffer, hgt.buffer);
    }
    return [out, move];
  }

  /* ------------------------------------------------------------------ job: city
     Outlines, heights, building parts and wall colours come from the map tile. Roof shapes, roof heights and materials
     come from OpenStreetMap wherever somebody has written them down (the page fetches those and hands them in as `tags`).
     Where nobody has, the roof is a guess that fits the outline and the part of the world. */
  class Grow { // typed array that grows
    constructor(T, n) { this.T = T; this.a = new T(n); this.n = 0; }
    need(k) { if (this.n + k > this.a.length) { const b = new this.T(Math.max(this.a.length * 2, this.n + k)); b.set(this.a); this.a = b; } }
    done() { return this.a.slice(0, this.n); }
  }
  const FACADE = [[222, 205, 170], [214, 190, 150], [226, 214, 190], [205, 196, 178], [196, 180, 160], [219, 199, 176], [186, 178, 164], [208, 184, 160], [231, 222, 203], [200, 205, 186], [214, 176, 142], [190, 168, 150], [224, 196, 188]];
  const OLD = [[186, 174, 152], [172, 160, 138], [200, 190, 170], [164, 152, 132], [180, 166, 150]]; /* the stone of old churches */
  const MODERN = [[188, 188, 184], [203, 201, 195], [170, 173, 174], [214, 211, 204], [178, 170, 158], [156, 160, 163]];
  const TILE = [[150, 78, 54], [138, 70, 50], [160, 90, 62], [128, 66, 50], [143, 84, 64]], DARK = [[104, 98, 92], [118, 112, 105], [92, 88, 84], [128, 121, 112]];
  const NAMED = { white: [235, 233, 228], black: [52, 50, 48], grey: [150, 149, 146], gray: [150, 149, 146], red: [160, 78, 62], brown: [128, 96, 72], beige: [214, 200, 170], yellow: [222, 196, 128], tan: [205, 176, 136], sand: [214, 194, 150], blue: [104, 128, 160], green: [120, 146, 110], orange: [204, 136, 84], cream: [230, 218, 190], pink: [214, 170, 164], silver: [180, 182, 184], maroon: [120, 62, 56], darkgrey: [98, 98, 98], darkgray: [98, 98, 98], lightgrey: [196, 196, 194], lightgray: [196, 196, 194], darkred: [128, 56, 48], darkbrown: [92, 68, 52], lightbrown: [176, 140, 108], darkgreen: [72, 100, 76], lightblue: [164, 190, 208], darkblue: [58, 74, 110], gold: [198, 164, 84], ivory: [236, 230, 212], khaki: [190, 178, 132], olive: [128, 128, 84], salmon: [222, 150, 128], turquoise: [96, 170, 168], purple: [124, 96, 140], violet: [140, 110, 160] };
  const colour = c => { if (!c) return null; c = String(c).toLowerCase().replace(/[\s_-]/g, ''); if (NAMED[c]) return NAMED[c]; if (/^#[0-9a-f]{6}$/.test(c)) return [1, 3, 5].map(i => parseInt(c.substr(i, 2), 16)); if (/^#[0-9a-f]{3}$/.test(c)) return [1, 2, 3].map(i => parseInt(c[i] + c[i], 16)); return null; };
  /* what roofs and walls are made of, as a colour */
  const ROOFMAT = { roof_tiles: [150, 82, 58], tile: [150, 82, 58], tiles: [150, 82, 58], clay: [156, 90, 62], slate: [78, 82, 90], metal: [150, 154, 158], metal_sheet: [150, 154, 158], zinc: [158, 163, 168], tin: [160, 162, 165], copper: [102, 150, 128], concrete: [158, 156, 150], tar_paper: [70, 68, 66], bitumen: [70, 68, 66], asphalt: [84, 82, 80], asphalt_shingle: [92, 86, 80], gravel: [150, 146, 138], eternit: [124, 126, 128], fibre_cement: [124, 126, 128], thatch: [176, 150, 98], reed: [176, 150, 98], glass: [150, 176, 190], acrylic_glass: [150, 176, 190], grass: [112, 140, 84], wood: [128, 100, 72], shingle: [110, 96, 80], shingles: [110, 96, 80], stone: [140, 136, 128], plastic: [200, 200, 196], solar_panels: [40, 48, 70] };
  const WALLMAT = { brick: [158, 96, 76], bricks: [158, 96, 76], concrete: [172, 170, 164], glass: [140, 168, 184], mirror: [140, 168, 184], wood: [150, 118, 86], timber_framing: [222, 210, 186], stone: [176, 168, 152], masonry: [176, 168, 152], sandstone: [204, 180, 136], limestone: [214, 204, 180], cement_block: [168, 166, 160], metal: [168, 172, 176], steel: [160, 164, 168], marble: [226, 222, 214], clay: [190, 150, 110], adobe: [190, 150, 110], mud: [178, 140, 104], reed: [180, 154, 104], plastic: [210, 210, 206], vinyl: [214, 212, 204] };
  /* How roofs usually look in a part of the world: the share of small houses with a pitched roof, how steep it is, and
     the colours of roofs and walls. This is invented, and only used where nobody has mapped the roof. */
  function region(lat, lon) {
    const WARM = [[226, 214, 190], [214, 200, 172], [236, 228, 210], [200, 186, 160], [222, 206, 176]], PALE = [[190, 180, 164], [176, 168, 154], [150, 144, 134], [206, 198, 182]];
    if (lat > 34 && lat < 72 && lon > -12 && lon < 45) {
      if ((lat > 50.5 && lon < 8) || lat > 54.5) return { pitch: 0.9, steep: 0.84, roof: [[92, 90, 94], [110, 104, 100], [128, 84, 66], [84, 86, 92], [140, 86, 62]], flat: DARK, wall: FACADE.concat([[158, 100, 80], [170, 112, 88], [146, 92, 76]]) }; // the north-west and north: slate, dark tile, brick
      if (lat < 44.5) return { pitch: 0.84, steep: 0.46, roof: [[186, 116, 80], [176, 104, 72], [196, 128, 92], [168, 98, 70]], flat: PALE, wall: FACADE.concat(WARM) }; // the south: pale terracotta at a low pitch
      return { pitch: 0.93, steep: 0.8, roof: TILE, flat: DARK, wall: FACADE }; // the middle: red and brown tile
    }
    if (lat > 24 && lat < 72 && lon > -170 && lon < -50) return { pitch: 0.9, steep: 0.56, roof: [[88, 84, 80], [104, 96, 88], [74, 74, 76], [120, 104, 90], [96, 84, 76]], flat: [[120, 118, 114], [150, 146, 140], [92, 90, 88], [180, 178, 172]], wall: [[214, 208, 196], [186, 176, 160], [160, 104, 84], [200, 200, 196], [176, 170, 158], [150, 150, 146], [222, 214, 196], [146, 96, 80]] }; // North America: shingles, siding and brick
    if (lat > 30 && lat < 46 && lon > 124 && lon < 146) return { pitch: 0.86, steep: 0.56, roof: [[84, 90, 100], [70, 74, 82], [104, 108, 114], [120, 92, 76], [60, 76, 96]], flat: [[150, 150, 148], [126, 126, 124], [176, 176, 172]], wall: [[214, 210, 200], [196, 190, 178], [180, 176, 168], [226, 222, 212], [168, 158, 142]] }; // Japan and Korea: grey and blue tile
    if (lat > 10 && lat < 40 && lon > -18 && lon < 78) return { pitch: 0.06, steep: 0.4, roof: [[176, 110, 80], [150, 146, 138]], flat: [[214, 204, 184], [200, 190, 170], [224, 216, 198], [186, 178, 162]], wall: WARM }; // from Morocco to Pakistan: flat and pale
    if (Math.abs(lat) < 24) return { pitch: 0.72, steep: 0.38, roof: [[150, 96, 76], [132, 134, 136], [164, 120, 92], [110, 112, 116], [170, 166, 158]], flat: PALE, wall: WARM.concat([[236, 234, 226], [206, 220, 214], [230, 206, 190]]) }; // the tropics: sheet metal and tile at a low pitch
    if (lat < -24) return { pitch: 0.88, steep: 0.48, roof: [[150, 92, 70], [110, 110, 112], [132, 132, 130], [96, 92, 90], [170, 100, 76]], flat: DARK, wall: FACADE.concat([[158, 100, 80]]) }; // the far south
    return { pitch: 0.6, steep: 0.6, roof: [[120, 110, 100], [96, 98, 102], [140, 96, 76], [108, 120, 104], [130, 60, 52]], flat: DARK, wall: FACADE };
  }
  /* the many ways people write a roof shape, and what is drawn for each */
  const SHAPE = { flat: 'flat', gabled: 'gabled', pitched: 'gabled', gable: 'gabled', double_gabled: 'gabled', gabled_row: 'gabled', hipped: 'hipped', hip: 'hipped', side_hipped: 'hipped', crosspitched: 'hipped', quadruple_saltbox: 'hipped', 'half-hipped': 'halfhip', half_hipped: 'halfhip', side_half_hipped: 'halfhip', 'hipped-and-gabled': 'halfhip', pyramidal: 'pyramidal', pyramid: 'pyramidal', cone: 'pyramidal', conical: 'pyramidal', skillion: 'skillion', lean_to: 'skillion', 'lean-to': 'skillion', monopitch: 'skillion', gambrel: 'gambrel', mansard: 'mansard', dome: 'dome', onion: 'onion', round: 'round', barrel: 'round', saltbox: 'saltbox', double_saltbox: 'gabled', sawtooth: 'flat', many: 'inset', complex: 'inset' };
  const COMPASS = { n: 0, nne: 22.5, ne: 45, ene: 67.5, e: 90, ese: 112.5, se: 135, sse: 157.5, s: 180, ssw: 202.5, sw: 225, wsw: 247.5, w: 270, wnw: 292.5, nw: 315, nnw: 337.5 };
  const num = s => { const v = parseFloat(String(s || '').replace(',', '.')); return isFinite(v) ? v : 0; };
  /* the answer of OpenStreetMap, one building per line: lat|lon|building|building:part|roof:shape|roof:height|roof:levels|roof:orientation|roof:direction|roof:colour|roof:material|building:material|building:levels|height|min_height */
  function readTags(text, x, y, s, ext) {
    const rows = [];
    for (const line of String(text).split('\n')) {
      const f = line.split('|'); if (f.length < 5) continue; const lat = +f[0], lon = +f[1]; if (!isFinite(lat) || !isFinite(lon) || (!lat && !lon)) continue;
      const sn = Math.sin((Math.max(-85, Math.min(85, lat)) * PI) / 180), tx = ((lon / 360 + 0.5) * s - x) * ext, ty = ((0.5 - Math.log((1 + sn) / (1 - sn)) / (4 * PI)) * s - y) * ext; if (tx < -ext * 0.1 || ty < -ext * 0.1 || tx > ext * 1.1 || ty > ext * 1.1) continue;
      const d = String(f[8] || '').trim().toLowerCase();
      rows.push({ tx, ty, b: (f[2] || '').trim(), shape: SHAPE[String(f[4] || '').trim().toLowerCase()], rh: num(f[5]), rl: num(f[6]), across: /across/.test(f[7] || ''), dir: d === '' ? null : COMPASS[d] !== undefined ? COMPASS[d] : isFinite(parseFloat(d)) ? parseFloat(d) : null, rcol: colour(f[9]) || ROOFMAT[String(f[10] || '').trim().toLowerCase()] || null, glassy: /glass/.test(f[10] || ''), bmat: String(f[11] || '').trim().toLowerCase(), levels: num(f[12]), h: num(f[13]), minh: num(f[14]) });
    }
    return rows;
  }
  const ringHas = (r, x, y) => { let hit = false; for (let i = 0, n = r.length - 2, j = n - 2; i < n; j = i, i += 2) { const xi = r[i], yi = r[i + 1], xj = r[j], yj = r[j + 1]; if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit; } return hit; };

  /* move every corner inwards by d; null if the shape would fold over */
  function inset(X, Z, n, d, sign) {
    const ox = new Float64Array(n), oz = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      const p = (i + n - 1) % n, q = (i + 1) % n;
      let ax = X[i] - X[p], az = Z[i] - Z[p], bx = X[q] - X[i], bz = Z[q] - Z[i]; const al = Math.hypot(ax, az) || 1, bl = Math.hypot(bx, bz) || 1; ax /= al; az /= al; bx /= bl; bz /= bl;
      // inward normals of the two edges
      const nx = -az * sign, nz = ax * sign, mx = -bz * sign, mz = bx * sign, k = 1 + nx * mx + nz * mz; if (k < 0.15) return null;
      ox[i] = X[i] + ((nx + mx) / k) * d; oz[i] = Z[i] + ((nz + mz) / k) * d;
    }
    for (let i = 0; i < n; i++) { const q = (i + 1) % n; if ((ox[q] - ox[i]) * (X[q] - X[i]) + (oz[q] - oz[i]) * (Z[q] - Z[i]) <= 0) return null; }
    return [ox, oz];
  }
  /* the tightest upright box round an outline: its middle, its long direction (u), half its length (L) and half its width (Wd) */
  function boxOf(X, Z) {
    const n = X.length, E = []; let best = null;
    for (let i = 0; i < n; i++) { const e = (i + 1) % n, dx = X[e] - X[i], dz = Z[e] - Z[i], l = Math.hypot(dx, dz); if (l > 0.3) E.push([l, dx / l, dz / l]); }
    E.sort((p, q) => q[0] - p[0]); if (!E.length) E.push([1, 1, 0]);
    for (const [, ux, uz] of E.slice(0, 10)) { let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9; for (let i = 0; i < n; i++) { const a = X[i] * ux + Z[i] * uz, b = Z[i] * ux - X[i] * uz; if (a < a0) a0 = a; if (a > a1) a1 = a; if (b < b0) b0 = b; if (b > b1) b1 = b; } const ar = (a1 - a0) * (b1 - b0); if (!best || ar < best.ar - 1e-6) best = { ar, ux, uz, a0, a1, b0, b1 }; }
    let { ux, uz, a0, a1, b0, b1 } = best, L = (a1 - a0) / 2, Wd = (b1 - b0) / 2, vx = -uz, vz = ux; const ca = (a0 + a1) / 2, cb = (b0 + b1) / 2, cx = ca * ux + cb * vx, cz = ca * uz + cb * vz;
    if (Wd > L) { const t = [ux, uz]; ux = vx; uz = vz; vx = -t[0]; vz = -t[1]; const q = L; L = Wd; Wd = q; }
    return { cx, cz, ux, uz, vx, vz, L: Math.max(L, 0.2), Wd: Math.max(Wd, 0.2), ar: Math.max(best.ar, 0.01) };
  }
  /* a roof face as height = a*x + b*z + c, written along (su) and across (sv) the box: h0 over the middle */
  const face = (B, su, sv, h0) => { const a = su * B.ux + sv * B.vx, b = su * B.uz + sv * B.vz; return [a, b, h0 - a * B.cx - b * B.cz]; };
  /* The faces of a roof of flat planes over a box. The roof is everywhere the lowest of them. e: height of the eaves, r: rise. */
  function facesOf(shape, B, e, r, seed) {
    const { L, Wd } = B, s = r / Wd;
    if (shape === 'gabled') return [face(B, 0, s, e + r), face(B, 0, -s, e + r)];
    if (shape === 'hipped') { const s2 = Math.max(s, r / L); return [face(B, 0, s, e + r), face(B, 0, -s, e + r), face(B, s2, 0, e + s2 * L), face(B, -s2, 0, e + s2 * L)]; }
    if (shape === 'halfhip') return [face(B, 0, s, e + r), face(B, 0, -s, e + r), face(B, s, 0, e + r * 0.5 + s * L), face(B, -s, 0, e + r * 0.5 + s * L)];
    if (shape === 'gambrel') { const b = Wd * 0.3, s2 = r / (Wd + 1.5 * b), s1 = 2.5 * s2, top = e + s1 * b + s2 * (Wd - b); return [face(B, 0, s1, e + s1 * Wd), face(B, 0, -s1, e + s1 * Wd), face(B, 0, s2, top), face(B, 0, -s2, top)]; }
    if (shape === 'saltbox') { const o = Wd * 0.33 * (seed < 0.5 ? 1 : -1), sa = r / (Wd + o), sb = r / (Wd - o); return [face(B, 0, sa, e + sa * Wd), face(B, 0, -sb, e + sb * Wd)]; }
    if (shape === 'round') { const out = []; for (let k = 0; k < 6; k++) { const f = (PI * (k + 0.5)) / 6, c = Math.cos(f), sn = Math.sin(f); out.push(face(B, 0, (-r * c) / (Wd * sn), e + r / sn)); } return out; }
    return null;
  }
  /* cut an outline along a line, keeping the side where a*x + b*z + c >= 0. Each point is [x, z, flag]; the flag says
     whether the edge that starts there runs along the house's own outline (and so needs a piece of wall under it) */
  function cut(P, a, b, c) {
    const n = P.length, out = [];
    for (let i = 0; i < n; i++) {
      const A = P[i], B = P[(i + 1) % n], da = a * A[0] + b * A[1] + c, db = a * B[0] + b * B[1] + c;
      if (da >= -1e-9) { out.push(A); if (db < -1e-9) { const t = da / (da - db); out.push([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, 0]); } }
      else if (db >= -1e-9) { const t = da / (da - db); out.push([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2]]); }
    }
    return out;
  }
  const tidy = P => { const out = []; for (let i = 0; i < P.length; i++) { const q = P[(i + 1) % P.length]; if (Math.hypot(P[i][0] - q[0], P[i][1] - q[1]) > 1e-4) out.push(P[i]); } return out.length >= 3 ? out : null; }; // drops corners that fell onto the next one

  /* ------------------------------------------------------------------ houses nobody has drawn yet
     In much of the world, India above all, OpenStreetMap knows the streets and hardly any houses. The Overture Maps
     Foundation publishes every outline that is open, OpenStreetMap's and beside them the ones Google and Microsoft had
     traced from the air by machine. They lie in one very large file (PMTiles), of which only the few pieces round a block
     of houses are read: a first list, usually one more list, and the block itself. What is in OpenStreetMap already is
     passed over; a traced outline that stands where a drawn house stands is passed over too. */
  const files = new Map(); // one entry for each such file. pieces: a block is often wanted twice, for its roofs and for its traced houses
  const piece = async (url, from, n) => { const r = await get(url, 1, 30000, { Range: `bytes=${from}-${from + n - 1}` }); if (!r || r.status !== 206) throw new Error('HTTP ' + (r ? r.status : 404)); return new Uint8Array(await r.arrayBuffer()); };
  const wide = async u => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  function listOf(b) { let p = 0; const v = () => { let r = 0, m = 1, c; do { c = b[p++]; r += (c & 127) * m; m *= 128; } while (c & 128); return r; }, n = v(), id = new Float64Array(n), run = new Float64Array(n), len = new Float64Array(n), off = new Float64Array(n); let q = 0; for (let i = 0; i < n; i++) id[i] = q += v(); for (let i = 0; i < n; i++) run[i] = v(); for (let i = 0; i < n; i++) len[i] = v(); for (let i = 0; i < n; i++) { const o = v(); off[i] = o === 0 && i ? off[i - 1] + len[i - 1] : o - 1; } return { n, id, run, len, off }; }
  const lookup = (l, k) => { let a = 0, b = l.n - 1; if (b < 0 || l.id[0] > k) return -1; while (a < b) { const m = (a + b + 1) >> 1; if (l.id[m] <= k) a = m; else b = m - 1; } return a; };
  /* the number of a tile along the winding line (Hilbert's) on which the file is sorted */
  const along = (z, x, y) => { let d = (4 ** z - 1) / 3; for (let s = 2 ** (z - 1); s >= 1; s /= 2) { const rx = x & s ? 1 : 0, ry = y & s ? 1 : 0; d += s * s * ((3 * rx) ^ ry); x &= s - 1; y &= s - 1; if (!ry) { if (rx) { x = s - 1 - x; y = s - 1 - y; } const t = x; x = y; y = t; } } return d; };
  async function traced(url, z, x, y) {
    let more = files.get(url); if (!more) { files.set(url, (more = { lists: new LRU(24), pieces: new LRU(3) })); if (files.size > 3) files.delete(files.keys().next().value); more.head = piece(url, 0, 16384).then(async h => { const d = new DataView(h.buffer), L = o => Number(d.getBigUint64(o, true)); if (td.decode(h.subarray(0, 7)) !== 'PMTiles' || h[7] !== 3 || h[97] !== 2 || h[98] !== 2) throw new Error('not that kind of file'); const at = L(8), n = L(16), root = at + n <= h.length ? h.subarray(at, at + n) : await piece(url, at, n); return { root: listOf(await wide(root)), leaf: L(40), data: L(56) }; }); more.head.catch(() => files.delete(url)); }
    const H = await more.head, k = along(z, x, y); let l = H.root; for (let hop = 0; hop < 4; hop++) { const i = lookup(l, k); if (i < 0) return null; if (l.run[i] > 0) { if (k >= l.id[i] + l.run[i] || l.len[i] > 6e6) return null; return readTile((await memo(more.pieces, H.data + l.off[i], async () => wide(await piece(url, H.data + l.off[i], l.len[i])))).buffer); } const from = H.leaf + l.off[i], n = l.len[i]; l = await memo(more.lists, from, async () => listOf(await wide(await piece(url, from, n)))); } return null;
  }

  /* for the registers of layers/time.js: the outlines of one square of such a file, as [longitude, latitude], with what it says of each in the columns want. Whatever says nothing in the first of them is left out */
  async function held({ url, z, x, y, layer, want }) {
    const T = await traced(url, z, x, y), l = T && T.layers[layer], out = [], s = 2 ** z; if (!l) return [out, []];
    for (const f of l.feats) { const first = f.p[want[0]]; if (f.type !== 3 || first === undefined || first === null) continue; const p = {}; for (const k of want) p[k] = f.p[k];
      for (const poly of T.geom(f)) { const o = poly[0], c = []; for (let i = 0; i < o.length; i += 2) c.push([((x + o[i] / l.extent) / s) * 360 - 180, (latOf((y + o[i + 1] / l.extent) / s) * 180) / PI]); out.push({ geometry: { type: 'Polygon', coordinates: [c] }, properties: p }); } }
    return [out, []];
  }

  /* What the same file says about the houses of a block that somebody described: the shape of a roof, its colour and
     material, how high a house is, what it is built of and what it is. It becomes one line of text for each house or part of
     a house, in the columns that readTags reads, with a spot that surely lies inside its outline; the page keeps these lines
     (js/osm.js) and sends them along whenever the block is built. The parts of a house come before the house as a whole. */
  const spotIn = poly => { const o = poly[0], n = o.length / 2 - 1; let a = 0, b = 0; for (let i = 0; i < n; i++) { a += o[i * 2]; b += o[i * 2 + 1]; } a /= n; b /= n; if (ringHas(o, a, b) && !poly.slice(1).some(r => ringHas(r, a, b))) return [a, b];
    let y0 = 1e9, y1 = -1e9; for (let i = 1; i < o.length; i += 2) { y0 = Math.min(y0, o[i]); y1 = Math.max(y1, o[i]); } let best = null, w = 0; for (const f of [0.5, 0.31, 0.72]) { const y = y0 + (y1 - y0) * f + 0.013, xs = []; for (const r of poly) for (let i = 0; i + 3 < r.length; i += 2) if (r[i + 1] > y !== r[i + 3] > y) xs.push(r[i] + ((y - r[i + 1]) * (r[i + 2] - r[i])) / (r[i + 3] - r[i + 1])); xs.sort((p, q) => p - q); for (let i = 0; i + 1 < xs.length; i += 2) if (xs[i + 1] - xs[i] > w) { w = xs[i + 1] - xs[i]; best = [(xs[i] + xs[i + 1]) / 2, y]; } } return best; };
  const CHURCH = /^(?:of )?(?:church|cathedral|chapel|monastery|basilica)$/, SHRINE = /^(?:of )?(?:mosque|temple|shrine|synagogue|mausoleum)$/, STONY = /stone|brick|marble|granite|masonry|plaster|adobe|timber|wood/;
  async function roofs({ url, x, y }) {
    const T2 = await traced(url, 14, x, y); if (!T2) return [{ text: '' }, []]; const s = 2 ** 14, out = [[], [], []], word = v => String(v === undefined || v === null ? '' : v).replace(/[|\n\r]/g, ' ').slice(0, 40), n1 = v => (+v > 0 ? String(+(+v).toFixed(1)) : '');
    /* A cathedral is told part by part, and none of the parts says what they are parts of. It is noted beside them: 'of church'. Of the Taj Mahal nobody says it at all: a house of many domes and without storeys is taken for a place of that kind */
    const wholes = []; { const L = T2.layers.building; if (L) for (const f of L.feats) if (f.type === 3 && f.p.has_parts) for (const poly of T2.geom(f)) wholes.push({ poly, b: poly.box, kind: word(f.p.class || f.p.subtype), n: 0, domes: 0, floors: 0 }); }
    for (const [name, part] of [['building_part', 1], ['building', 0]]) { const L = T2.layers[name]; if (!L) continue; for (const f of L.feats) { const p = f.p; if (f.type !== 3 || p.is_underground) continue; const kind = word(p.class || p.subtype), told = p.roof_shape || p.roof_height || p.roof_color || p.roof_material || p.facade_material, plain = p.height > 0 || p.num_floors > 0 || /^(church|cathedral|chapel|mosque|synagogue|temple|shrine|greenhouse|glasshouse|hangar|garage|garages|carport|shed|hut|roof|stadium|train_station|industrial|warehouse)$/.test(kind); if (!told && (!plain || !/openstreetmap/i.test(p['@geometry_source'] || p.sources || 'openstreetmap'))) continue; /* a traced outline brings its height along itself */
      for (const poly of T2.geom(f)) { const q = spotIn(poly); if (!q) continue; const lon = ((x + q[0] / L.extent) / s) * 360 - 180, lat = (latOf((y + q[1] / L.extent) / s) * 180) / PI; if (q[0] < 0 || q[1] < 0 || q[0] > L.extent || q[1] > L.extent) continue; /* it stands in the next block and is told there */
        const of = part ? wholes.find(w => q[0] >= w.b[0] && q[0] <= w.b[2] && q[1] >= w.b[1] && q[1] <= w.b[3] && ringHas(w.poly[0], q[0], q[1])) : null; if (of) { of.n++; if (/^(dome|onion)$/.test(p.roof_shape)) of.domes++; if (p.num_floors > 0) of.floors++; }
        out[part ? 0 : p.has_parts ? 2 : 1].push([lat.toFixed(6), lon.toFixed(6), part ? of || '' : kind === 'glasshouse' ? 'greenhouse' : kind, part ? 'yes' : '', word(p.roof_shape), n1(p.roof_height), '', word(p.roof_orientation), p.roof_direction >= 0 ? String(Math.round(p.roof_direction)) : '', word(p.roof_color), word(p.roof_material), word(p.facade_material), n1(p.num_floors), n1(p.height), n1(p.min_height)]); } } }
    for (const r of out[0]) { const w = r[2]; if (w) r[2] = CHURCH.test(w.kind) ? 'of church' : SHRINE.test(w.kind) || (w.domes > 3 && w.floors < w.n * 0.2) ? 'of shrine' : ''; }
    return [{ text: out.flat().slice(0, 20000).map(r => r.join('|')).join('\n') }, []];
  }

  /* Where a house has been mapped in parts, its outline is marked as not to be drawn, for the parts stand in its place. But
     of many a palace only the towers and pavilions are mapped as parts: of the Louvre nothing else was left. So an outline
     is drawn all the same where its parts leave a third of it or more open. How high such a house stands is not known well:
     the height given for it is often that of its tower. It is taken to stand as high as most of its parts, and 20 m at most. */
  function bare(outlines, T, parts, mpu) {
    const out = [], has = (poly, x, y) => ringHas(poly[0], x, y) && !poly.slice(1).some(r => ringHas(r, x, y)), size = poly => poly.reduce((s, r, i) => s + (i ? -1 : 1) * Math.abs(area2(r) / 2), 0) * mpu * mpu;
    for (const f of outlines) for (const poly of T.geom(f)) {
      const ar = size(poly), b = poly.box; if (ar < 150) continue; let sum = 0; const mine = [], tops = [];
      for (const j of parts) { const c = j[1].box; if (j[4] > 3 || c[0] > b[2] || c[2] < b[0] || c[1] > b[3] || c[3] < b[1]) continue; mine.push(j[1]); if (has(poly, (c[0] + c[2]) / 2, (c[1] + c[3]) / 2)) { sum += j[7]; tops.push(j[3]); } }
      if (sum > ar * 0.8) continue; let all = 0, open = 0; const n = 18; for (let q = 0; q < n; q++) for (let p = 0; p < n; p++) { const x = b[0] + ((b[2] - b[0]) * (p + 0.5)) / n, y = b[1] + ((b[3] - b[1]) * (q + 0.5)) / n; if (!has(poly, x, y)) continue; all++; if (!mine.some(m => has(m, x, y))) open++; }
      if (!all || open < all * 0.33) continue; const H = f.p.render_height > 0 ? f.p.render_height : 5; tops.sort((p, q) => p - q); out.push([poly, Math.min(20, tops.length ? Math.max(H, Math.min(tops[tops.length >> 1], H * 1.6)) : H), colour(f.p.colour)]);
    }
    return out;
  }

  async function city({ x, y, tags, extra }) {
    const z = 14, T2 = extra ? await traced(extra, z, x, y).catch(() => null) : null, [T, D] = await Promise.all([vector(z, x, y), dem(15, x * 2, y * 2)]);
    const s = 2 ** z, put = local(z, x, y), L = T.layers.building, ext = L ? L.extent : 4096, mpu = (2 * PI * R * Math.cos(latOf((y + 0.5) / s))) / s / ext;
    const lat = (latOf((y + 0.5) / s) * 180) / PI, lon = ((x + 0.5) / s) * 360 - 180, RG = region(lat, lon);
    const high = (mx, my) => hAt(D, mx, my);
    let y0 = 1e9; for (let j = 0; j <= 16; j++) for (let i = 0; i <= 16; i++) y0 = Math.min(y0, high((x + i / 16) / s, (y + j / 16) / s)); y0 = Math.floor(y0) - 12;

    const U = 20; // stored as steps of 5 cm
    const pos = new Grow(Int16Array, 400000), nrm = new Grow(Int8Array, 400000), uvs = new Grow(Int16Array, 200000), col = new Grow(Uint8Array, 400000), idx = new Grow(Uint32Array, 300000);
    const ring = new Grow(Float32Array, 60000), info = new Grow(Float32Array, 24000), start = [0];
    const hole = new Grow(Float32Array, 8000), hstart = [0], hown = [0], solid = new Grow(Float32Array, 16000), roofp = new Grow(Float32Array, 8000);
    let vtx = 0; const tmp = [0, 0, 0];
    const V = (px, py, pz, base, nx, ny, nz, st, u, v, c, seed) => {
      pos.need(4); nrm.need(4); uvs.need(2); col.need(4);
      let a = pos.a, i = pos.n; a[i] = px * U; a[i + 1] = py * U; a[i + 2] = pz * U; a[i + 3] = base * U; pos.n += 4;
      a = nrm.a; i = nrm.n; a[i] = nx * 127; a[i + 1] = ny * 127; a[i + 2] = nz * 127; a[i + 3] = st; nrm.n += 4;
      a = uvs.a; i = uvs.n; a[i] = u * 64; a[i + 1] = v * 64; uvs.n += 2;
      a = col.a; i = col.n; a[i] = c[0]; a[i + 1] = c[1]; a[i + 2] = c[2]; a[i + 3] = seed * 255; col.n += 4;
      return vtx++;
    };
    const tri = (a, b, c) => { idx.need(3); const i = idx.n; idx.a[i] = a; idx.a[i + 1] = b; idx.a[i + 2] = c; idx.n += 3; };

    const jobs = [], hidden = [], lay = (poly, tag, H, lift, guess) => { const o = poly[0], cell = v => (v < 0 ? 0 : v > 3 ? 3 : v), ar = Math.abs(area2(o) / 2) * mpu * mpu; jobs.push([ar * H, poly, tag, H, lift, cell(Math.floor((o[0] / ext) * 4)) + 4 * cell(Math.floor((o[1] / ext) * 4)), null, ar, guess]); }; // guess: nobody has mapped how high it is (the tiles then say 5 m)
    if (L) for (const f of L.feats) {
      if (f.p.hide_3d) { hidden.push(f); continue; }
      const H = f.p.render_height > 0 ? f.p.render_height : 5, lift = f.p.render_min_height > 0 ? f.p.render_min_height : 0;
      if (lift < H) for (const poly of T.geom(f)) lay(poly, colour(f.p.colour), H, lift, !(f.p.render_height > 0) || f.p.render_height === 5);
    }
    if (hidden.length) bare(hidden, T, jobs, mpu).forEach(([poly, H, tag]) => lay(poly, tag, H, 0, false));
    /* the traced ones: no more than fill the gaps, the largest first where there are very many */
    const drawn = jobs.length; let filled = 0;
    if (T2 && T2.layers.building) { const B2 = T2.layers.building, k = ext / B2.extent, GR = 40, grid = new Map(), cells2 = b => { const l = []; for (let q = Math.max(0, Math.floor((b[1] / ext) * GR)); q <= Math.min(GR - 1, Math.floor((b[3] / ext) * GR)); q++) for (let p = Math.max(0, Math.floor((b[0] / ext) * GR)); p <= Math.min(GR - 1, Math.floor((b[2] / ext) * GR)); p++) l.push(q * GR + p); return l; }, mid = o => { let a = 0, b = 0; const n = o.length / 2 - 1; for (let i = 0; i < n; i++) { a += o[i * 2]; b += o[i * 2 + 1]; } return [a / n, b / n]; };
      for (const j of jobs) for (const c of cells2(j[1].box)) { let l = grid.get(c); if (!l) grid.set(c, (l = [])); l.push(j[1]); }
      const cand = []; for (const f of B2.feats) { if (f.type !== 3 || /openstreetmap/i.test(f.p['@geometry_source'] || f.p.sources || 'openstreetmap') || f.p.is_underground) continue; for (const poly of T2.geom(f)) { if (k !== 1) for (const r of poly) for (let i = 0; i < r.length; i++) r[i] *= k; if (k !== 1) poly.box = poly.box.map(v => v * k); const ar = Math.abs(area2(poly[0]) / 2) * mpu * mpu; if (ar >= 9) cand.push([ar, poly, f.p]); } }
      cand.sort((a, b) => b[0] - a[0]); const cell = v => (v < 0 ? 0 : v > 3 ? 3 : v);
      for (const [ar, poly, p] of cand.slice(0, 7000)) { const o = poly[0], m = mid(o); let clash = false; for (const c of cells2(poly.box)) { for (const q of grid.get(c) || []) { if (q.box[0] > poly.box[2] || q.box[2] < poly.box[0] || q.box[1] > poly.box[3] || q.box[3] < poly.box[1]) continue; const n = mid(q[0]); if (ringHas(q[0], m[0], m[1]) || ringHas(o, n[0], n[1])) { clash = true; break; } } if (clash) break; } if (clash) continue;
        /* nobody has measured these: a small one stands low, a larger one a storey or two higher, each a little different */
        const v = hash(Math.round(x * 4096 + o[0]), Math.round(y * 4096 + o[1])), H = p.height > 1 ? Math.min(400, p.height) : p.num_floors > 0 ? p.num_floors * 3.1 + 0.6 : ar < 30 ? 2.9 + v * 0.5 : ar < 70 ? (v < 0.6 ? 3.4 : 6.4) + v * 0.4 : ar < 260 ? (v < 0.35 ? 3.6 : v < 0.8 ? 6.8 : 9.9) + v * 0.4 : ar < 1500 ? 6.8 + v * 5 : 8 + v * 3; filled++;
        jobs.push([ar * H, poly, null, H, 0, cell(Math.floor((o[0] / ext) * 4)) + 4 * cell(Math.floor((o[1] / ext) * 4)), null, ar, false]); } }
    // what OpenStreetMap says about roofs: each line goes to the outline its point falls in, and of stacked parts to the one whose height fits
    if (tags && jobs.length) {
      const rows = readTags(tags, x, y, s, ext), G = 48, cells = new Map(), key = (i, j) => j * G + i;
      jobs.forEach((j, n) => { const b = j[1].box; for (let q = Math.max(0, Math.floor((b[1] / ext) * G)); q <= Math.min(G - 1, Math.floor((b[3] / ext) * G)); q++) for (let p = Math.max(0, Math.floor((b[0] / ext) * G)); p <= Math.min(G - 1, Math.floor((b[2] / ext) * G)); p++) { const k = key(p, q); let l = cells.get(k); if (!l) cells.set(k, (l = [])); l.push(n); } });
      for (const r of rows) {
        const l = cells.get(key(Math.floor((r.tx / ext) * G), Math.floor((r.ty / ext) * G))); if (!l) continue; let best = -1, bs = 1e9;
        for (const n of l) { const j = jobs[n], poly = j[1], b = poly.box; if (r.tx < b[0] || r.tx > b[2] || r.ty < b[1] || r.ty > b[3] || !ringHas(poly[0], r.tx, r.ty)) continue; let inHole = false; for (let q = 1; q < poly.length; q++) if (ringHas(poly[q], r.tx, r.ty)) inHole = true; if (inHole) continue; const sc = (r.h ? Math.abs(j[3] - r.h) : 0) + (r.minh ? Math.abs(j[4] - r.minh) : j[4] ? 4 : 0) + Math.abs(area2(poly[0])) * 1e-9; if (sc < bs) { bs = sc; best = n; } }
        if (best >= 0 && (!jobs[best][6] || (r.shape && !jobs[best][6].shape))) jobs[best][6] = r;
      }
      /* a part of a church that nobody described still belongs to the church it stands on */
      const holy = jobs.filter(j => j[6] && (CHURCH.test(j[6].b) || SHRINE.test(j[6].b))); if (holy.length) for (const j of jobs) { if (j[6] && j[6].b) continue; const q = spotIn(j[1]), h = q && holy.find(k => { const p = k[1], b = p.box; return k !== j && q[0] >= b[0] && q[0] <= b[2] && q[1] >= b[1] && q[1] <= b[3] && ringHas(p[0], q[0], q[1]) && !p.slice(1).some(c => ringHas(c, q[0], q[1])); }); if (h) j[6] = { across: false, dir: null, rcol: null, glassy: false, bmat: '', ...j[6], b: CHURCH.test(h[6].b) ? 'of church' : 'of shrine' }; }
    }
    /* Heights nobody has mapped. Left at 5 m, a block of flats would stand as low as a garage. What OpenStreetMap itself says
       comes first (a height, or a number of storeys). Otherwise a house takes the usual height of the mapped houses round it
       (in its sixteenth of the tile, else in the whole tile), a little less if it is small; and where nothing at all is mapped,
       closely built streets are taken to be town houses. The order of the houses does not depend on any of this. */
    if (jobs.length) {
      const plot = ((2 * PI * R * Math.cos((lat * PI) / 180)) / s / 4) ** 2, first = jobs.map(j => j[3]);
      const settle = told => {
        const seen = Array.from({ length: 17 }, () => []), cover = new Float32Array(16);
        for (const j of jobs) { const r = told ? j[6] : null; if (j[8] && r && (r.h > 0 || r.levels > 0)) { j[3] = Math.max(j[4] + 2.5, r.h > 0 ? r.h : r.levels * 3.1 + 1.2); j[8] = false; } if (!j[4]) cover[j[5]] += j[7]; if (!j[8] && !j[4] && j[7] > 60) { seen[j[5]].push(j[3]); seen[16].push(j[3]); } }
        const usual = seen.map((a, i) => (a.length >= (i < 16 ? 5 : 12) ? a.sort((p, q) => p - q)[a.length >> 1] : 0));
        for (const j of jobs) {
          if (!j[8] || j[4] || j[7] < 45 || (j[6] && /^(garage|garages|carport|shed|hut|roof|greenhouse|kiosk|cabin|hangar|stadium)$/.test(j[6].b))) continue;
          const o = j[1][0], k = cover[j[5]] / plot, near = usual[j[5]] || usual[16] || (k > 0.3 ? 13.5 : k > 0.17 ? 8.5 : 0); if (!near) continue;
          j[3] = Math.min(42, Math.max(4.2, near * (j[7] < 90 ? 0.62 : j[7] < 200 ? 0.86 : 1) * (0.86 + 0.28 * hash(Math.round(x * 4096 + o[0]), Math.round(y * 4096 + o[1])))));
        }
      };
      settle(false); for (const j of jobs) j[0] = j[7] * j[3]; // the order of the houses, and which are left out first in the distance, go by what the tiles alone say, so neither changes when the roofs arrive
      if (tags) { jobs.forEach((j, i) => { j[3] = first[i]; }); settle(true); }
    }
    jobs.sort((a, b) => a[5] - b[5] || b[0] - a[0]);
    // per cell: where its triangles start, and where the big, the middle and all buildings end; then its box
    const cells = new Uint32Array(64), boxes = new Float32Array(96); for (let i = 0; i < 16; i++) { boxes.set([1e9, 1e9, 1e9, -1e9, -1e9, -1e9], i * 6); }
    let at = -1;
    {
      for (const [size, poly, tag, H, lift, cell, row] of jobs) {
        while (at < cell) { at++; cells.fill(idx.n, at * 4, at * 4 + 4); }
        const o = poly[0]; let cx = 0, cy = 0, per = 0; const cnt = o.length / 2 - 1;
        for (let i = 0; i < cnt; i++) { cx += o[i * 2]; cy += o[i * 2 + 1]; }
        cx /= cnt; cy /= cnt; if (cx < 0 || cy < 0 || cx >= ext || cy >= ext) continue;
        let ar = 0; for (const r of poly) { ar += area2(r) / 2; for (let i = 2; i < r.length; i += 2) per += Math.hypot(r[i] - r[i - 2], r[i + 1] - r[i - 1]); }
        ar *= mpu * mpu; per *= mpu; if (ar < 6) continue;
        const gx = Math.round((x + cx / ext) * 65536), gy = Math.round((y + cy / ext) * 65536), seed = hash(gx, gy), seed2 = hash(gy, gx + 7), seed3 = hash(gx + 3, gy + 11);
        // corners in metres, and the ground under them
        const RX = [], RZ = []; let lo = 1e9, sum = 0, m = 0;
        for (const r of poly) {
          const n = r.length / 2 - 1, X = new Float64Array(n), Z = new Float64Array(n);
          for (let i = 0; i < n; i++) { const mx = (x + r[i * 2] / ext) / s, my = (y + r[i * 2 + 1] / ext) / s, h = high(mx, my); put(mx, my, 0, tmp, 0); X[i] = tmp[0]; Z[i] = tmp[2]; if (h < lo) lo = h; sum += h; m++; }
          RX.push(X); RZ.push(Z);
        }
        const mean = sum / m, drop = (RX[0][0] ** 2 + RZ[0][0] ** 2) / (2 * R), base = lo - drop - y0, top = mean - drop - y0 + H, foot = lift ? mean - drop - y0 + lift : base - 1.5;
        const small = H < 27 && ar < 3200, tower = H >= 30, hall = ar > 2600 && H < 13, bmat = row ? row.bmat : '';
        const faith = row ? (CHURCH.test(row.b) ? 4 : SHRINE.test(row.b) ? 5 : 0) : 0, kind = faith || (/glass|mirror/.test(bmat) || (tower && !STONY.test(bmat)) ? 2 : hall ? 3 : H <= 9 && ar < 320 ? 0 : 1); // 4: a church, with tall arched windows; 5: a mosque, a temple or a tomb, with blind arches. Neither has storeys
        const wall = tag || WALLMAT[bmat] || (faith && H >= 22 ? OLD[(seed * OLD.length) | 0] : !faith && (kind >= 2 || (!small && seed2 > 0.4)) ? MODERN[(seed * MODERN.length) | 0] : RG.wall[(seed * RG.wall.length) | 0]);

        /* ---- which roof ---- */
        const B = boxOf(RX[0], RZ[0]), fill = ar / (B.ar || 1), kindOf = row ? row.b : '', room = Math.max(0.4, top - foot - 1.2); // room: the most a roof may take of the height
        let shape = row && row.shape, rise = 0, known = !!shape, rcol = row && row.rcol, box = B;
        if (!shape) { // nobody has written it down: guess from what kind of building it is, its outline and where it stands
          if (/^(church|cathedral|chapel)$/.test(kindOf) && !lift) { shape = fill > 0.6 ? 'gabled' : 'inset'; rise = Math.min(B.Wd * 1.05, room * 0.45); }
          else if (kindOf === 'greenhouse') { shape = 'gabled'; rise = Math.min(B.Wd * 0.4, room * 0.5); rcol = rcol || ROOFMAT.glass; }
          else if (kindOf === 'hangar') { shape = 'round'; rise = Math.min(B.Wd * 0.5, room * 0.6); rcol = rcol || ROOFMAT.metal; }
          else if (/^(garage|garages|carport|shed|hut|roof|industrial|warehouse|stadium|train_station|mosque|synagogue|temple|shrine)$/.test(kindOf) || lift || !small || ar < 25 || H <= 3.2 || seed2 >= RG.pitch) shape = 'flat';
          else if (fill > 0.8 && RX.length === 1 && RX[0].length <= 8 && B.Wd < 8.5) { shape = B.L > B.Wd * 1.25 && seed3 < 0.72 ? 'gabled' : 'hipped'; rise = Math.min(B.Wd * RG.steep, 6.5, room); }
          else shape = 'inset';
        } else {
          if (row.across) box = { ...B, ux: B.vx, uz: B.vz, vx: -B.ux, vz: -B.uz, L: B.Wd, Wd: B.L };
          if ((shape === 'hipped' || shape === 'gabled' || shape === 'halfhip') && (fill < 0.62 || RX.length > 1)) shape = 'inset'; // an L or a ring: the roof follows the outline
          const w = box.Wd, guess = shape === 'pyramidal' ? Math.min(Math.max(w, 1.5), H * 0.6) : shape === 'dome' ? Math.min(w, H * 0.7) : shape === 'onion' ? Math.min(w * 2.2, H * 0.75) : shape === 'skillion' ? Math.min(w * 0.45, 3.2, H * 0.4) : shape === 'round' ? Math.min(w * 0.6, H * 0.45) : shape === 'mansard' ? Math.min(3.4, H * 0.4) : shape === 'flat' ? 0 : Math.min(w * 0.78, H * 0.45 + 0.8, 9);
          rise = Math.min(row.rh > 0 ? row.rh : row.rl > 0 ? row.rl * 2.9 : guess, room);
        }
        const pitched = shape !== 'flat', roof = rcol || (pitched ? RG.roof[(seed2 * RG.roof.length * 0.999) | 0] : RG.flat[(seed2 * RG.flat.length * 0.999) | 0]);
        // roof that slopes in from the eaves all round (the old way, and still the best for outlines that are not boxes)
        let din = 0, tops = null, eave = top, ridge = top, planes = null, rad = null;
        if (shape === 'inset' || shape === 'mansard') {
          let d = shape === 'mansard' ? Math.min(1.6, B.Wd * 0.35) : Math.min(0.46 * ((2 * ar) / per), 6.2);
          for (let t = 0; t < 3 && !tops; t++, d *= 0.55) { const rs = []; let ok = true; for (let q = 0; q < RX.length && ok; q++) { const r = inset(RX[q], RZ[q], RX[q].length, d, 1); if (r) rs.push(r); else ok = false; } if (ok) { tops = rs; din = d; } }
          if (tops) { if (!rise) rise = Math.min(din * (0.36 + 0.58 * RG.steep), room); if (known) { eave = Math.max(foot + 1.2, top - rise); ridge = eave + rise; } else { eave = Math.max(foot + 2.4, top - rise * 0.55); ridge = eave + rise; } } else shape = 'flat';
        } else if (pitched) {
          if (known) { eave = Math.max(foot + 0.6, top - rise); ridge = eave + rise; } else { eave = Math.max(foot + 2.4, top - rise * 0.55); ridge = eave + rise; }
          if (shape === 'pyramidal' || shape === 'dome' || shape === 'onion') { let ax = 0, az = 0, aa = 0; const X = RX[0], Z = RZ[0], n = X.length; for (let i = 0; i < n; i++) { const e = (i + 1) % n, w = X[i] * Z[e] - X[e] * Z[i]; aa += w; ax += (X[i] + X[e]) * w; az += (Z[i] + Z[e]) * w; } rad = Math.abs(aa) > 1e-6 ? [ax / (3 * aa), az / (3 * aa)] : [B.cx, B.cz]; }
          else if (shape === 'skillion') { let qx = box.vx * (seed3 < 0.5 ? 1 : -1), qz = box.vz * (seed3 < 0.5 ? 1 : -1); if (row && row.dir !== null) { qx = Math.sin((row.dir * PI) / 180); qz = -Math.cos((row.dir * PI) / 180); } let q0 = 1e9, q1 = -1e9; for (let i = 0; i < RX[0].length; i++) { const v = RX[0][i] * qx + RZ[0][i] * qz; if (v < q0) q0 = v; if (v > q1) q1 = v; } const k = rise / Math.max(0.5, q1 - q0); planes = [[-k * qx, -k * qz, eave + rise + k * q0]]; }
          else planes = facesOf(shape, box, eave, rise, seed3);
        }
        if (!tops && !planes && !rad) eave = ridge = top; // no roof came of it: a flat top at the full height
        const floors = Math.max(1, !faith && row && row.levels > 0 && row.levels < 200 ? Math.round(row.levels) : Math.round((eave - base) / (faith ? 12 : kind === 3 ? 5 : 3.15))), wide = faith ? Math.min(6.5, Math.max(2.6, ((eave - base) / floors) * 0.5)) : kind === 3 ? 5.5 : kind === 2 ? 3 : 2.75, blank = faith && (eave - foot < 3.5 || ar < 60) /* a ledge, a turret, a minaret */, first = vtx, bx = cell * 6;
        for (let i = 0; i < RX[0].length; i++) { const px = RX[0][i], pz = RZ[0][i]; if (px < boxes[bx]) boxes[bx] = px; if (px > boxes[bx + 3]) boxes[bx + 3] = px; if (pz < boxes[bx + 2]) boxes[bx + 2] = pz; if (pz > boxes[bx + 5]) boxes[bx + 5] = pz; } if (foot < boxes[bx + 1]) boxes[bx + 1] = foot; if (ridge > boxes[bx + 4]) boxes[bx + 4] = ridge;

        /* ---- walls, up to the eaves ---- */
        const vFoot = -((base - foot) / ((eave - base) / floors));
        for (let q = 0; q < RX.length; q++) {
          const X = RX[q], Z = RZ[q], n = X.length;
          for (let i = 0; i < n; i++) {
            const e = (i + 1) % n, dx = X[e] - X[i], dz = Z[e] - Z[i], l = Math.hypot(dx, dz); if (l < 0.05) continue;
            const nx = dz / l, nz = -dx / l, cols = l < 1.6 || blank ? 0 : Math.max(1, Math.round(l / wide));
            const a = V(X[i], foot, Z[i], base, nx, 0, nz, kind, 0, vFoot, wall, seed), b = V(X[e], foot, Z[e], base, nx, 0, nz, kind, cols, vFoot, wall, seed), c = V(X[e], eave, Z[e], base, nx, 0, nz, kind, cols, floors, wall, seed), d = V(X[i], eave, Z[i], base, nx, 0, nz, kind, 0, floors, wall, seed);
            tri(a, c, b); tri(a, d, c);
            if (tops) {
              const [tx, tz] = tops[q], sl = Math.hypot(ridge - eave, din), ny = din / sl, nh = (ridge - eave) / sl;
              const g = V(X[i], eave, Z[i], base, nx * nh, ny, nz * nh, 8, 0, 0, roof, seed), h = V(X[e], eave, Z[e], base, nx * nh, ny, nz * nh, 8, 0, 0, roof, seed), k = V(tx[e], ridge, tz[e], base, nx * nh, ny, nz * nh, 8, 0, 0, roof, seed), w = V(tx[i], ridge, tz[i], base, nx * nh, ny, nz * nh, 8, 0, 0, roof, seed);
              tri(g, k, h); tri(g, w, k);
            }
          }
        }
        /* a flat piece of roof: an outline with holes, every corner lifted to yOf(x, z) */
        const lid = (rings, yOf, nx, ny, nz, st) => {
          const flat = [], holes = [], vs = []; rings.forEach((P, q) => { if (q) holes.push(flat.length / 2); for (const p of P) { flat.push(p[0], p[1]); vs.push(V(p[0], yOf(p[0], p[1]), p[1], base, nx, ny, nz, st, 0, 0, roof, seed)); } });
          const t = triangulate(flat, holes); for (let i = 0; i < t.length; i += 3) { const a = t[i], b = t[i + 1], c = t[i + 2], up = (flat[b * 2] - flat[a * 2]) * (flat[c * 2 + 1] - flat[a * 2 + 1]) - (flat[c * 2] - flat[a * 2]) * (flat[b * 2 + 1] - flat[a * 2 + 1]); if (up < 0) tri(vs[a], vs[b], vs[c]); else tri(vs[a], vs[c], vs[b]); }
        };
        if (planes) { // each face is the part of the outline where it is the lowest; under its outer edges the wall goes up to meet it
          for (let i = 0; i < planes.length; i++) {
            const [a, b, c] = planes[i], rings = [];
            for (let q = 0; q < RX.length; q++) { let P = []; for (let k = 0; k < RX[q].length; k++) P.push([RX[q][k], RZ[q][k], 1]); for (let j = 0; j < planes.length && P.length; j++) if (j !== i) P = cut(P, planes[j][0] - a, planes[j][1] - b, planes[j][2] - c); P = tidy(P); if (!P) { if (!q) break; continue; } rings.push(P); }
            if (!rings.length) continue; const l = Math.hypot(a, b, 1), yOf = (px, pz) => Math.max(eave, a * px + b * pz + c);
            lid(rings, yOf, -a / l, 1 / l, -b / l, Math.abs(a) + Math.abs(b) > 0.03 ? 8 : 9);
            for (const P of rings) for (let k = 0; k < P.length; k++) { if (!P[k][2]) continue; const A = P[k], E = P[(k + 1) % P.length], ha = yOf(A[0], A[1]), he = yOf(E[0], E[1]); if (Math.max(ha, he) < eave + 0.04) continue; const dx = E[0] - A[0], dz = E[1] - A[1], l2 = Math.hypot(dx, dz); if (l2 < 0.02) continue; const nx = dz / l2, nz = -dx / l2;
              const p = V(A[0], eave, A[1], base, nx, 0, nz, 7, 0, 0, wall, seed), q2 = V(E[0], eave, E[1], base, nx, 0, nz, 7, 0, 0, wall, seed), r2 = V(E[0], he, E[1], base, nx, 0, nz, 7, 0, 0, wall, seed), s2 = V(A[0], ha, A[1], base, nx, 0, nz, 7, 0, 0, wall, seed); tri(p, r2, q2); tri(p, s2, r2); }
          }
        } else if (rad) { // rings of the outline, shrinking towards the middle as they rise: a point, a dome, an onion
          const prof = shape === 'dome' ? [0, 1, 2, 3, 4, 5].map(k => [Math.cos((k / 5) * PI * 0.5), Math.sin((k / 5) * PI * 0.5)]) : shape === 'onion' ? [[1, 0], [1.16, 0.1], [1.24, 0.24], [1.12, 0.42], [0.72, 0.6], [0.34, 0.74], [0.12, 0.86], [0, 1]] : [[1, 0], [0, 1]];
          const X = RX[0], Z = RZ[0], n = X.length, at2 = (i, k) => [rad[0] + (X[i] - rad[0]) * prof[k][0], eave + rise * prof[k][1], rad[1] + (Z[i] - rad[1]) * prof[k][0]];
          for (let k = 0; k + 1 < prof.length; k++) for (let i = 0; i < n; i++) {
            const e = (i + 1) % n, A = at2(i, k), E = at2(e, k), F = at2(e, k + 1), Dn = at2(i, k + 1), ux = Dn[0] - A[0], uy = Dn[1] - A[1], uz = Dn[2] - A[2], wx = E[0] - A[0], wy = E[1] - A[1], wz = E[2] - A[2]; let nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx; const l = Math.hypot(nx, ny, nz); if (l < 1e-6) continue; nx /= l; ny /= l; nz /= l;
            const p = V(A[0], A[1], A[2], base, nx, ny, nz, 8, 0, 0, roof, seed), q2 = V(E[0], E[1], E[2], base, nx, ny, nz, 8, 0, 0, roof, seed), s2 = V(Dn[0], Dn[1], Dn[2], base, nx, ny, nz, 8, 0, 0, roof, seed);
            if (prof[k + 1][0] > 0.001) { const r2 = V(F[0], F[1], F[2], base, nx, ny, nz, 8, 0, 0, roof, seed); tri(p, r2, q2); tri(p, s2, r2); } else tri(p, s2, q2);
          }
        } else { // the flat part: the whole top, or what is left in the middle of a roof that slopes in
          const rings = []; for (let q = 0; q < RX.length; q++) { const X = tops ? tops[q][0] : RX[q], Z = tops ? tops[q][1] : RZ[q], P = []; for (let i = 0; i < X.length; i++) P.push([X[i], Z[i]]); rings.push(P); }
          lid(rings, () => ridge, 0, 1, 0, tops ? 8 : 9);
        }
        // outline kept for walking into walls, clicking and matching with other data; courtyards too
        const X = RX[0], Z = RZ[0]; ring.need(X.length * 2); for (let i = 0; i < X.length; i++) { ring.a[ring.n++] = X[i]; ring.a[ring.n++] = Z[i]; } start.push(ring.n / 2);
        for (let q = 1; q < RX.length; q++) { hole.need(RX[q].length * 2); for (let i = 0; i < RX[q].length; i++) { hole.a[hole.n++] = RX[q][i]; hole.a[hole.n++] = RZ[q][i]; } hstart.push(hole.n / 2); } hown.push(hstart.length - 1);
        // how solid it is: underside, eaves, top, and the shape of the roof, for standing on it
        solid.need(5); const sk = solid.n; solid.a[sk] = foot + y0; solid.a[sk + 1] = eave + y0; solid.a[sk + 2] = ridge + y0; solid.a[sk + 3] = 0; solid.a[sk + 4] = roofp.n; solid.n += 5;
        if (tops) { solid.a[sk + 3] = 1; roofp.need(1); roofp.a[roofp.n++] = din; }
        else if (planes) { solid.a[sk + 3] = 2; roofp.need(1 + planes.length * 3); roofp.a[roofp.n++] = planes.length; for (const f of planes) { roofp.a[roofp.n++] = f[0]; roofp.a[roofp.n++] = f[1]; roofp.a[roofp.n++] = f[2] + y0; } }
        else if (rad) { solid.a[sk + 3] = 3; let rm = 0; for (let i = 0; i < X.length; i++) rm = Math.max(rm, Math.hypot(X[i] - rad[0], Z[i] - rad[1])); roofp.need(4); roofp.a[roofp.n++] = rad[0]; roofp.a[roofp.n++] = rad[1]; roofp.a[roofp.n++] = rm; roofp.a[roofp.n++] = shape === 'pyramidal' ? 0 : 1; }
        info.need(8); const k = info.n; info.a[k] = base + y0; info.a[k + 1] = ridge + y0; info.a[k + 2] = first; info.a[k + 3] = vtx - first; put((x + cx / ext) / s, (y + cy / ext) / s, 0, tmp, 0); info.a[k + 4] = tmp[0]; info.a[k + 5] = tmp[2]; info.a[k + 6] = ar; info.a[k + 7] = H; info.n += 8;
        const e = cell * 4; if (size > 3400) cells[e + 1] = idx.n; if (size > 1100) cells[e + 2] = idx.n; cells[e + 3] = idx.n;
      }
    }
    while (at < 15) { at++; cells.fill(idx.n, at * 4, at * 4 + 4); }
    const out = { y0, cells, boxes, pos: pos.done(), nrm: nrm.done(), uvs: uvs.done(), col: col.done(), idx: idx.done(), ring: ring.done(), start: new Uint32Array(start), hole: hole.done(), hstart: new Uint32Array(hstart), hown: new Uint32Array(hown), solid: solid.done(), roofp: roofp.done(), info: info.done(), trees: plant(T, x, y, z, high, put, y0, lat), drawn, filled, looked: !extra || !!T2 };
    return [out, [out.pos.buffer, out.nrm.buffer, out.uvs.buffer, out.col.buffer, out.idx.buffer, out.ring.buffer, out.start.buffer, out.hole.buffer, out.hstart.buffer, out.hown.buffer, out.solid.buffer, out.roofp.buffer, out.info.buffer, out.trees.at.buffer, out.trees.look.buffer, cells.buffer, boxes.buffer]];
  }
  /* flat shapes cut into triangles for the page: [{ ring: [x, z, ...], holes: [[x, z, ...]] }] */
  function tri(j) { const out = j.polys.map(p => { const flat = Array.from(p.ring), holes = []; for (const h of p.holes || []) { holes.push(flat.length / 2); for (const v of h) flat.push(v); } return new Uint32Array(triangulate(flat, holes)); }); return [out, out.map(a => a.buffer)]; }

  /* Trees stand where the map says there is wood, park or garden, never on roads or roofs. */
  function plant(T, x, y, z, high, put, y0, lat) {
    const n = 512, { x: g } = canvas(n, 'tree'), L = T.layers, s = 2 ** z;
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, n, n);
    const each = (name, fn) => { const l = L[name]; if (!l) return; const a = aim(g, n, z, x, y, z, l.extent); for (const f of l.feats) for (const r of T.geom(f)) fn(f, r, a); };
    const fill = (r, v) => { g.fillStyle = `rgb(${v},0,0)`; g.beginPath(); pathOf(g, r, true); g.fill(); };
    each('landcover', (f, r) => { const c = f.p.class, u = f.p.subclass; const v = c === 'wood' ? 235 : u === 'park' || u === 'garden' ? 46 : u === 'scrub' ? 60 : u === 'village_green' || u === 'grass' ? 20 : c === 'wetland' ? 30 : u === 'orchard' ? 90 : 0; if (v) fill(r, v); });
    each('landuse', (f, r) => { const v = { cemetery: 95, zoo: 80, pitch: 0, track: 0, playground: 25, railway: 0, industrial: 0 }[f.p.class]; if (v !== undefined && f.type === 3) fill(r, v); });
    g.strokeStyle = g.fillStyle = '#000'; g.lineCap = 'round';
    each('water', (f, r) => fill(r, 0));
    each('transportation', (f, r, a) => { if (f.p.brunnel === 'tunnel' || f.type !== 2) return; g.lineWidth = ((ROAD[f.p.class] || [4])[0] + 4.5) * a.m; g.beginPath(); pathOf(g, r); g.stroke(); });
    each('building', (f, r, a) => { g.lineWidth = 5 * a.m; g.beginPath(); pathOf(g, r, true); g.fill(); g.stroke(); });
    const M = g.getImageData(0, 0, n, n).data, S = (2 * PI * R * Math.cos(latOf((y + 0.5) / s))) / s, cell = 8.5, k = Math.floor(S / cell), rnd = rng(x * 73856093 ^ y * 19349663);
    const cold = Math.min(1, Math.max(0, (Math.abs(lat) - 38) / 26)), warm = Math.abs(lat) < 25;
    const bins = Array.from({ length: 16 }, () => []), t = [0, 0, 0];
    for (let j = 0; j < k; j++) for (let i = 0; i < k; i++) {
      const a = (i + rnd()) / k, b = (j + rnd()) / k, r1 = rnd(), r2 = rnd(), r3 = rnd(), d = M[(Math.floor(b * n) * n + Math.floor(a * n)) * 4];
      if (d < 6 || r1 * 255 > d) continue;
      const mx = (x + a) / s, my = (y + b) / s, h = high(mx, my), wood = d > 180, kind = warm ? 2 : r2 < cold * (wood ? 0.6 : 0.2) + (h > 900 ? 0.4 : 0) ? 1 : 0;
      put(mx, my, h, t, 0);
      bins[Math.min(3, (b * 4) | 0) * 4 + Math.min(3, (a * 4) | 0)].push([t[0], t[1] - y0, t[2], (wood ? 11 : 8) * (0.62 + r3 * 0.75), kind, r3, r2, rnd()]);
    }
    let total = 0; for (const b of bins) { b.sort((p, q) => p[7] - q[7]); total += b.length; }
    const at = new Float32Array(total * 4), look = new Uint8Array(total * 4), from = [0]; let o = 0;
    for (const b of bins) { for (const q of b) { at.set(q.slice(0, 4), o * 4); look[o * 4] = q[4]; look[o * 4 + 1] = q[5] * 255; look[o * 4 + 2] = q[6] * 255; look[o * 4 + 3] = q[7] * 255; o++; } from.push(o); }
    return { at, look, from };
  }

  /* ------------------------------------------------------------------ job: points of interest already in the map tiles */
  async function pois({ x, y }) {
    const T = await vector(14, x, y), l = T.layers.poi, out = [], s = 2 ** 14;
    if (l) for (const f of l.feats) { const g = T.geom(f)[0] || []; for (const r of g) { const a = r[0] / l.extent, b = r[1] / l.extent; if (a < 0 || b < 0 || a >= 1 || b >= 1) continue; out.push({ c: f.p.class, s: f.p.subclass, n: f.p.name || f.p['name:latin'] || '', lat: (latOf((y + b) / s) * 180) / PI, lon: ((x + a) / s) * 360 - 180 }); } }
    return [out, []];
  }

  /* named points out of any vector tile */
  async function features(j) {
    const T = await memo(xvecCache, j.url, () => gate(j.url, 4, async () => { const r = await get(j.url, 2, 60000); return r ? readTile(await r.arrayBuffer()) : EMPTY; })), l = T.layers[j.layer], out = [], s = 2 ** j.z;
    if (l) for (const f of l.feats) { if (!passes(f.p, j.when)) continue; const g = (T.geom(f)[0] || [])[0]; if (!g) continue; const a = g[0] / l.extent, b = g[1] / l.extent; if (a < 0 || b < 0 || a >= 1 || b >= 1) continue; out.push({ lat: (latOf((j.y + b) / s) * 180) / PI, lon: ((j.x + a) / s) * 360 - 180, p: f.p }); }
    return [out, []];
  }

  /* for js/runoff.js: the rivers of one map tile, each the way it runs, with the outlines of the sea; and the heights of one terrain tile */
  async function waters({ z, x, y }) {
    const T = await vector(z, x, y); if (T.sea) return [null, []]; const s = 2 ** z, W = T.layers.waterway, S = T.layers.water, lines = [], sea = [], out = (a, e, to) => { for (let i = 0; i < a.length; i += 2) { to[i] = (x + a[i] / e) / s; to[i + 1] = (y + a[i + 1] / e) / s; } return to; };
    if (W) for (const f of W.feats) if (f.type === 2) for (const g of T.geom(f)) for (const a of g) if (a.length > 3) lines.push({ c: f.p.class || '', n: f.p['name:latin'] || f.p.name || '', p: out(a, W.extent, new Float64Array(a.length)) });
    if (S) for (const f of S.feats) if (f.p.class === 'ocean' && f.type === 3) for (const g of T.geom(f)) sea.push(g.map(a => out(a, S.extent, new Float64Array(a.length))));
    return [{ lines, sea }, []];
  }
  async function relief({ z, x, y }) { const t = await demTile(z, x, y); if (!t) return [null, []]; const h = t.h.slice(); return [{ n: t.n, h }, [h.buffer]]; }

  /* for js/sim.js: what the map has on each cell of a square of land. 0 nothing it knows of, 1 water, 2 wood, 3 meadow, field
     or park, 4 street, 5 house, 6 sand, rock or ice. Each of them is drawn by itself on a small sheet, a dot to a cell;
     what is drawn later counts more. A street is drawn at least a cell and a half wide, so that it does not fall apart */
  async function sheet({ lat, lon, side, n }) {
    const z = side > 5200 ? 13 : 14, s = 2 ** z, sl = Math.sin((lat * PI) / 180), w = (side / (2 * PI * R * Math.cos((lat * PI) / 180))) * s, x0 = (lon / 360 + 0.5) * s - w / 2, y0 = (0.5 - Math.log((1 + sl) / (1 - sl)) / (4 * PI)) * s - w / 2, k = n / w, out = new Uint8Array(n * n), tiles = [];
    if (!(w > 0) || w > 8 || Math.abs(lat) > 84.9) return { out, pass() {}, x0, y0, k, s };
    for (let y = Math.floor(y0); y <= Math.floor(y0 + w); y++) for (let x = Math.floor(x0); x <= Math.floor(x0 + w); x++) if (y >= 0 && y < s) tiles.push(vector(z, ((x % s) + s) % s, y).then(T => [x, y, T])); const got = await Promise.all(tiles), { x: g } = canvas(n, 'plot'); /* the sheet is shared: it is asked for only when everything to draw is there */
    const pass = (code, draw) => { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, n, n); g.fillStyle = g.strokeStyle = '#fff'; g.lineCap = g.lineJoin = 'round';
      for (const [x, y, T] of got) { if (code === 1 && T.sea) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillRect((x - x0) * k, (y - y0) * k, k, k); continue; } g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.beginPath(); g.rect((x - x0) * k, (y - y0) * k, k, k); g.clip(); /* a tile knows a little more than its own square: only that square counts */
        const each = (name, test, line) => { const l = T.layers[name]; if (!l) return; const q = k / l.extent, m = n / side / q; g.setTransform(q, 0, 0, q, (x - x0) * k, (y - y0) * k); for (const f of l.feats) { const wide = test(f.p, f); if (!wide) continue; for (const r of T.geom(f)) { g.beginPath(); if (line) { if (f.type !== 2) continue; g.lineWidth = Math.max(wide * m, 1.5 / q); pathOf(g, r); g.stroke(); } else if (f.type === 3) { pathOf(g, r, true); g.fill(); } } } }; draw(each); g.restore(); }
      const D = g.getImageData(0, 0, n, n).data; for (let i = 0; i < n * n; i++) if (D[i * 4 + 3] > 127) out[i] = code; };
    return { out, pass, x0, y0, k, s };
  }
  async function plot(j) {
    const { out, pass } = await sheet(j), { side, n } = j;
    pass(3, e => { e('landcover', p => /^(grass|farmland|wetland)$/.test(p.class)); e('landuse', p => /^(cemetery|pitch|zoo|theme_park|playground)$/.test(p.class)); }); pass(2, e => e('landcover', p => p.class === 'wood')); pass(6, e => e('landcover', p => /^(sand|rock|ice)$/.test(p.class)));
    pass(1, e => { e('water', p => p.brunnel !== 'tunnel' && p.class !== 'swimming_pool'); e('waterway', p => (p.brunnel === 'tunnel' ? 0 : { river: 14, canal: 8 }[p.class] || (side / n < 5 && p.class === 'stream' ? 2.5 : 0)), true); });
    pass(4, e => e('transportation', p => (p.brunnel === 'tunnel' || (/^(path|track)$/.test(p.class) && side / n > 4) ? 0 : (ROAD[p.class] || [0])[0]), true)); pass(5, e => e('building', p => !p.hide_3d)); return [out, [out.buffer]];
  }

  /* for js/atlas.js: a small drawn map in the colours of the page, w by h dots, side metres wide: water, woods, streets and houses, and the names of the larger streets and
     of the parts of a town. dot: how many of these dots make one on the screen */
  const INK = { land: '#25221e', green: '#2a2d24', wood: '#283026', sand: '#38332a', ice: '#474c51', water: '#1b2a36', house: '#3a342d', rail: '#443f39', path: '#4a433a', small: '#575046', large: '#736a5c', word: '#b8ad9c', town: '#e6ddce' };
  const GROWS = { wood: INK.wood, grass: INK.green, wetland: INK.green, sand: INK.sand, rock: INK.sand, ice: INK.ice };
  async function chart({ lat, lon, side, w, h, dot = 1 }) {
    const round = 2 * PI * R * Math.cos((lat * PI) / 180), mpp = side / w, z = Math.max(1, Math.min(14, Math.floor(Math.log2(round / (mpp * 380 * dot))))), s = 2 ** z, k = round / s / mpp, sl = Math.sin((lat * PI) / 180), x0 = (lon / 360 + 0.5) * s - w / 2 / k, y0 = (0.5 - Math.log((1 + sl) / (1 - sl)) / (4 * PI)) * s - h / 2 / k, tiles = [];
    for (let y = Math.floor(y0); y <= Math.floor(y0 + h / k); y++) for (let x = Math.floor(x0); x <= Math.floor(x0 + w / k); x++) if (y >= 0 && y < s && tiles.length < 40) tiles.push(vector(z, ((x % s) + s) % s, y).then(T => [x, y, T], () => null)); const got = (await Promise.all(tiles)).filter(Boolean); if (!got.length) throw new Error('no map');
    const c = new OffscreenCanvas(w, h), g = c.getContext('2d', cfg.raw ? CPU : undefined), words = [], m = 1 / mpp, near = f => mpp * dot < f; g.fillStyle = INK.land; g.fillRect(0, 0, w, h); g.lineJoin = 'round';
    for (const step of [0, 1]) for (const [x, y, T] of got) { const px = (x - x0) * k, py = (y - y0) * k; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.beginPath(); g.rect(Math.floor(px), Math.floor(py), Math.ceil(px + k) - Math.floor(px), Math.ceil(py + k) - Math.floor(py)); g.clip(); if (T.sea) { if (!step) { g.fillStyle = INK.water; g.fillRect(px, py, k + 1, k + 1); } g.restore(); continue; }
      const each = (name, ink) => { const l = T.layers[name]; if (!l) return; const q = k / l.extent; g.setTransform(q, 0, 0, q, px, py); for (const f of l.feats) { const a = ink(f.p, f); if (!a) continue; g.beginPath(); for (const r of T.geom(f)) pathOf(g, r, f.type === 3); if (f.type === 3) { g.fillStyle = a[0]; g.fill(); } else if (f.type === 2 && a[1]) { g.strokeStyle = a[0]; g.lineWidth = a[1] / q; g.lineCap = 'round'; g.stroke(); } } };
      if (!step) { each('landcover', p => (GROWS[p.class] ? [GROWS[p.class]] : null)); each('park', (p, f) => (f.type === 3 && near(40) ? [INK.green] : null)); each('landuse', p => (/^(cemetery|pitch|zoo|theme_park|playground)$/.test(p.class) ? [INK.green] : null)); each('water', p => (p.brunnel === 'tunnel' ? null : [INK.water])); each('waterway', p => (p.brunnel === 'tunnel' ? null : [INK.water, Math.max(0.8 * dot, ({ river: 14, canal: 8, stream: 2.5 }[p.class] || 2) * m)])); if (near(9)) each('building', p => (p.hide_3d ? null : [INK.house])); }
      else { const line = (test, ink, least) => each('transportation', (p, f) => (f.type === 2 && p.brunnel !== 'tunnel' && test(p.class) ? [ink, Math.max(least * dot, (ROAD[p.class] || [4])[0] * m)] : null)); if (near(30)) line(v => v === 'rail' || v === 'transit', INK.rail, 0.7); if (near(5)) line(v => v === 'path' || v === 'track', INK.path, 0.7); if (near(8)) line(v => v === 'service', INK.path, 0.8); if (near(22)) line(v => v === 'minor' || v === 'busway', INK.small, 0.8); if (near(60)) line(v => v === 'tertiary', INK.small, 1); if (near(160)) line(v => v === 'secondary', INK.large, 1); line(v => v === 'primary' || v === 'trunk' || v === 'motorway', INK.large, 1.2);
        const l = T.layers.transportation_name, q = k / (l ? l.extent : 1), rank = ['motorway', 'trunk', 'primary', 'secondary', 'tertiary', 'minor']; if (l && near(14)) for (const f of l.feats) { const t = f.p['name:latin'] || f.p.name, r = rank.indexOf(f.p.class); if (f.type !== 2 || !t || t.length > 34 || r < 0 || (r > 4 && !near(3.5))) continue; let best = null; for (const rs of T.geom(f)) for (const a of rs) for (let i = 0; i + 3 < a.length; i += 2) { const d = Math.hypot(a[i + 2] - a[i], a[i + 3] - a[i + 1]) * q; if (!best || d > best.d) best = { d, x: px + ((a[i] + a[i + 2]) / 2) * q, y: py + ((a[i + 1] + a[i + 3]) / 2) * q, a: Math.atan2(a[i + 3] - a[i + 1], a[i + 2] - a[i]) }; } if (best) words.push({ ...best, t, r: 10 + r }); }
        const P = T.layers.place, q2 = k / (P ? P.extent : 1); if (P) for (const f of P.feats) { const t = f.p['name:latin'] || f.p.name, r = ['country', 'state', 'city', 'town', 'village', 'suburb', 'quarter', 'neighbourhood'].indexOf(f.p.class); if (f.type !== 1 || !t || r < 0 || (r > 5 && !near(12)) || (r > 3 && !near(60)) || (r < 2 && near(400))) continue; const a = T.geom(f)[0]; const v = a && (typeof a[0] === 'number' ? a : Array.isArray(a[0]) || ArrayBuffer.isView(a[0]) ? a[0] : null); if (v) words.push({ x: px + v[0] * q2, y: py + v[1] * q2, a: 0, d: 1e9, t, r }); } }
      g.restore(); }
    /* the names: the greater ones first, none across another */
    g.setTransform(1, 0, 0, 1, 0, 0); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; const had = [], said = new Set(); for (const o of words.sort((p, q) => p.r - q.r || q.d - p.d)) { if (had.length > 34) break; const road = o.r > 9, px = (road ? 10.5 : o.r < 4 ? 14 : 12) * dot; g.font = `${road ? 500 : 600} ${px}px "Segoe UI", system-ui, sans-serif`; const wide = g.measureText(o.t).width; if (said.has(o.t) || o.d < wide * 1.12) continue; let a = o.a; if (a > PI / 2) a -= PI; if (a < -PI / 2) a += PI; const hw = (Math.abs(Math.cos(a)) * wide + Math.abs(Math.sin(a)) * px) / 2 + 5 * dot, hh = (Math.abs(Math.sin(a)) * wide + Math.abs(Math.cos(a)) * px) / 2 + 3 * dot; if (o.x - hw < 0 || o.x + hw > w || o.y - hh < 0 || o.y + hh > h || had.some(b => Math.abs(b.x - o.x) < b.hw + hw && Math.abs(b.y - o.y) < b.hh + hh)) continue; had.push({ x: o.x, y: o.y, hw, hh }); said.add(o.t); g.save(); g.translate(o.x, o.y); g.rotate(a); g.strokeStyle = INK.land; g.lineWidth = 3 * dot; g.strokeText(o.t, 0, 0); g.fillStyle = road ? INK.word : INK.town; g.fillText(o.t, 0, 0); g.restore(); }
    if (cfg.raw) { const d = g.getImageData(0, 0, w, h).data; return [{ w, h, data: d }, [d.buffer]]; } const image = c.transferToImageBitmap(); return [{ w, h, image }, [image]];
  }

  /* for js/folk.js: the way somebody walks from one spot to another, as [lat, lon, lat, lon ...]; null if none is found.
     Whoever walks keeps to paths and to the pavement beside a street, crosses the carriageway where it saves a way, goes
     over open ground if there is nothing better, and through no house and no water except over a bridge. Only at the two
     ends may the way begin or end in a house, and that part of it is left off: there somebody has gone in */
  async function walk({ a, b }) {
    const lat = (a[0] + b[0]) / 2, lon = (a[1] + b[1]) / 2, m = (PI * R) / 180, across = Math.abs(a[1] - b[1]) * m * Math.cos(lat * D2R), up = Math.abs(a[0] - b[0]) * m, long = Math.hypot(across, up), side = Math.max(across, up) * 1.2 + 260; if (!(side < 4200)) return [null, []];
    const n = side < 640 ? 320 : side < 1600 ? 640 : 768, cell = side / n, /* three sizes only: a sheet once made is kept */ { out: g, pass, x0, y0, k, s } = await sheet({ lat, lon, side, n }); const heavy = /^(motorway|trunk|raceway)$/, soft = /^(path|service|track)$/;
    pass(3, e => { e('landcover', p => /^(grass|farmland|wetland)$/.test(p.class)); e('landuse', p => /^(cemetery|pitch|zoo|theme_park|playground)$/.test(p.class)); e('park', () => true); }); pass(2, e => e('landcover', p => p.class === 'wood')); pass(6, e => e('landcover', p => /^(sand|rock|ice)$/.test(p.class)));
    pass(1, e => { e('water', p => p.brunnel !== 'tunnel'); e('waterway', p => (p.brunnel === 'tunnel' ? 0 : { river: 14, canal: 8 }[p.class] || (p.class === 'stream' ? 1.5 : 0)), true); }); pass(5, e => e('building', p => !p.hide_3d));
    pass(8, e => e('transportation', p => (p.brunnel === 'tunnel' ? 0 : heavy.test(p.class) ? ROAD[p.class][0] : /^(rail|transit)$/.test(p.class) ? 3 : 0), true)); pass(4, e => e('transportation', p => (p.brunnel === 'tunnel' || heavy.test(p.class) || soft.test(p.class) || !ROAD[p.class] ? 0 : ROAD[p.class][0]), true)); pass(7, e => { e('transportation', p => soft.test(p.class) && p.brunnel !== 'tunnel'); e('transportation', p => (soft.test(p.class) && p.brunnel !== 'tunnel' ? Math.max(cell * 1.3, ROAD[p.class][0]) : 0), true); });
    /* the pavement: open ground within three metres of a carriageway. Close to a wall one walks only if one must */
    const N = n * n, r = Math.max(1, Math.round(3 / cell)), cost = new Float32Array(N), BASE = [1.7, 0, 2.4, 1.6, 2.6, 0, 2, 1, 14], side1 = new Uint8Array(N), kerb = new Uint8Array(N);
    const spread = (is, to, step, row) => { for (let q = 0; q < n; q++) { let last = -1e9; for (let p = 0; p < n; p++) { const i = q * row + p * step; if (is(i)) last = p; if (p - last <= r) to[i] = 1; } last = 1e9; for (let p = n - 1; p >= 0; p--) { const i = q * row + p * step; if (is(i)) last = p; if (last - p <= r) to[i] = 1; } } }; spread(i => g[i] === 4, side1, 1, n); spread(i => side1[i], kerb, n, 1);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = y * n + x, c = g[i]; let v = BASE[c], wall = false; if (kerb[i] && (c === 0 || c === 3 || c === 6)) v = 1; if (v) { if ((x && g[i - 1] === 5) || (x < n - 1 && g[i + 1] === 5) || (y && g[i - n] === 5) || (y < n - 1 && g[i + n] === 5)) wall = true; } cost[i] = wall ? v + 0.45 : v; }
    const cellOf = p => { const sl = Math.sin(p[0] * D2R), X = ((p[1] / 360 + 0.5) * s - x0) * k, Y = ((0.5 - Math.log((1 + sl) / (1 - sl)) / (4 * PI)) * s - y0) * k; return [Math.max(0, Math.min(n - 1, Math.floor(X))), Math.max(0, Math.min(n - 1, Math.floor(Y)))]; }, A = cellOf(a), B = cellOf(b), near = 70 / cell;
    const price = i => { const v = cost[i]; if (v) return v; if (g[i] !== 5) return 0; const x = i % n, y = (i / n) | 0; return Math.hypot(x - A[0], y - A[1]) < near || Math.hypot(x - B[0], y - B[1]) < near ? 16 : 0; };
    const best = new Float32Array(N).fill(1e9), from = new Int32Array(N).fill(-1), done = new Uint8Array(N), heap = [], key = [], goal = B[1] * n + B[0], guess = i => { const dx = Math.abs((i % n) - B[0]), dy = Math.abs(((i / n) | 0) - B[1]); return 1.12 * (Math.max(dx, dy) + 0.414 * Math.min(dx, dy)); };
    const put = (i, f) => { let q = heap.length; heap.push(i); key.push(f); while (q) { const p = (q - 1) >> 1; if (key[p] <= f) break; heap[q] = heap[p]; key[q] = key[p]; q = p; } heap[q] = i; key[q] = f; }, take = () => { const top = heap[0], i = heap.pop(), f = key.pop(), l = heap.length; if (l) { let q = 0; for (;;) { let c = q * 2 + 1; if (c >= l) break; if (c + 1 < l && key[c + 1] < key[c]) c++; if (key[c] >= f) break; heap[q] = heap[c]; key[q] = key[c]; q = c; } heap[q] = i; key[q] = f; } return top; };
    const start = A[1] * n + A[0]; best[start] = 0; put(start, guess(start)); let found = start === goal;
    while (heap.length && !found) { const i = take(); if (done[i]) continue; done[i] = 1; if (i === goal) { found = true; break; } const x = i % n, y = (i / n) | 0, v0 = price(i) || 1.7;
      for (let q = -1; q <= 1; q++) for (let p = -1; p <= 1; p++) { if (!p && !q) continue; const u = x + p, w = y + q; if (u < 0 || w < 0 || u >= n || w >= n) continue; const j = w * n + u; if (done[j]) continue; const v = price(j); if (!v) continue; if (p && q && (!price(y * n + u) || !price(w * n + x))) continue; /* not between two corners */ const d = best[i] + (v0 + v) * 0.5 * (p && q ? 1.414 : 1); if (d < best[j] - 1e-6) { best[j] = d; from[j] = i; put(j, d + guess(j)); } } }
    if (!found) return [null, []]; let line = []; for (let i = goal; i >= 0; i = from[i]) line.push([i % n, (i / n) | 0]); line.reverse(); while (line.length > 1 && g[line[0][1] * n + line[0][0]] === 5) line.shift(); while (line.length > 1 && g[line[line.length - 1][1] * n + line[line.length - 1][0]] === 5) line.pop();
    /* the steps from cell to cell become a line: what lies within a cell of it goes, and no shortcut leads through a wall */
    const shut = (p, q) => { const l = Math.max(Math.abs(q[0] - p[0]), Math.abs(q[1] - p[1])) * 2; for (let e = 1; e < l; e++) { const x = Math.round(p[0] + ((q[0] - p[0]) * e) / l), y = Math.round(p[1] + ((q[1] - p[1]) * e) / l); if (!cost[y * n + x]) return true; } return false; };
    const thin = (i, j, keep) => { if (j - i < 2) return; const p = line[i], q = line[j], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; let far = -1, at = 0; for (let e = i + 1; e < j; e++) { const d = Math.abs((q[0] - p[0]) * (p[1] - line[e][1]) - (p[0] - line[e][0]) * (q[1] - p[1])) / l; if (d > far) { far = d; at = e; } } if (far > 1.05 || shut(p, q)) { thin(i, at, keep); keep.add(at); thin(at, j, keep); } };
    const keep = new Set([0, line.length - 1]); thin(0, line.length - 1, keep); let pts = [...keep].sort((p, q) => p - q).map(i => [line[i][0] + 0.5, line[i][1] + 0.5]);
    if (pts.length > 2) { const soft1 = [pts[0]]; for (let i = 1; i + 1 < pts.length; i++) { const p = pts[i - 1], c = pts[i], q = pts[i + 1], cut = (u, w) => { const l = Math.hypot(u[0] - w[0], u[1] - w[1]), t = Math.min(0.4, 1.4 / Math.max(l, 0.1)); return [w[0] + (u[0] - w[0]) * t, w[1] + (u[1] - w[1]) * t]; }; soft1.push(cut(p, c), cut(q, c)); } soft1.push(pts[pts.length - 1]); pts = soft1; } /* round the corners */
    const ll = new Float64Array(pts.length * 2); pts.forEach(([x, y], i) => { ll[i * 2] = (latOf((y0 + y / k) / s) * 180) / PI; ll[i * 2 + 1] = ((x0 + x / k) / s) * 360 - 180; }); return [{ p: ll, straight: long }, [ll.buffer]];
  }

  /* for js/bridges.js: the pieces of road, path and rail that the map marks as bridges, in one square of level 14, each with
     the width it is drawn in; and the ways that lead through a house (way: 1; no longer than 160 m; those that the map puts below the ground are not among them). Where the outline of the bridge itself is mapped, it is as wide as that leaves room on both
     sides. A piece is cut where the square ends; cut then says which neighbour it goes on in */
  async function spans({ x, y }) {
    const z = 14, s = 2 ** z, T = await vector(z, x, y), L = T.layers && T.layers.transportation, out = []; if (!L) return [out, []]; const E = L.extent, mpu = (2 * PI * R * Math.cos(latOf((y + 0.5) / s))) / s / E, areas = [], lines = [];
    for (const f of L.feats) if (f.type === 3 && f.p.class === 'bridge') areas.push(...T.geom(f)); else if (f.type === 2 && (f.p.brunnel === 'bridge' || (f.p.brunnel === 'tunnel' && !(f.p.layer < 0) && !/rail|transit|motorway|trunk/.test(f.p.class)))) lines.push(f);
    const room = p => { /* half the way from the middle line to the edges of the outline it lies in, in metres */ const got = []; for (let i = 0; i + 3 < p.length; i += 2) { const ax = p[i], ay = p[i + 1], dx = p[i + 2] - ax, dy = p[i + 3] - ay, l = Math.hypot(dx, dy); if (l < 1e-6) continue; const mx = ax + dx / 2, my = ay + dy / 2, nx = -dy / l, ny = dx / l; for (const a of areas) { if (!ringHas(a[0], mx, my)) continue; let r = 1e9, q = 1e9; for (const g of a) for (let k = 0; k + 3 < g.length; k += 2) { const ex = g[k + 2] - g[k], ey = g[k + 3] - g[k + 1], den = nx * ey - ny * ex; if (Math.abs(den) < 1e-9) continue; const t = ((g[k] - mx) * ey - (g[k + 1] - my) * ex) / den, u = ((g[k] - mx) * ny - (g[k + 1] - my) * nx) / den; if (u < 0 || u > 1) continue; if (t > 0) r = Math.min(r, t); else q = Math.min(q, -t); } if (r < 1e9 && q < 1e9) got.push([Math.min(r, q) * mpu, l]); break; } } if (!got.length) return 0; got.sort((a, b) => a[0] - b[0]); return got[got.length >> 1][0]; };
    for (const f of lines) { const k = String(f.p.class || ''), rail = /rail|transit/.test(k), r = ROAD[k]; if (!r && !rail) continue;
      const way1 = f.p.brunnel === 'tunnel'; for (const g of T.geom(f)) for (const a of g) { if (way1) { let l = 0; for (let i = 0; i + 3 < a.length; i += 2) l += Math.hypot(a[i + 2] - a[i], a[i + 3] - a[i + 1]); if (l * mpu > 160) continue; } const w0 = rail ? 5 : Math.max(2.6, r[0] * (f.p.ramp ? 0.7 : 1) + (/^(path|track|service)$/.test(k) ? 0.8 : 2.4)), w = Math.min(34, Math.max(w0, Math.min(room(a) * 2, w0 * 2 + 9)));
        let run = null; const put = () => { if (run && run.p.length > 3) out.push(run); run = null; }, way = (px, py) => (px <= 0 ? [-1, 0] : px >= E ? [1, 0] : py <= 0 ? [0, -1] : py >= E ? [0, 1] : null), at = (px, py) => [(x + px / E) / s, (y + py / E) / s];
        for (let i = 0; i + 3 < a.length; i += 2) { const ax = a[i], ay = a[i + 1], dx = a[i + 2] - ax, dy = a[i + 3] - ay; let t0 = 0, t1 = 1; for (const [p, q] of [[-dx, ax], [dx, E - ax], [-dy, ay], [dy, E - ay]]) { if (p === 0) { if (q < 0) t0 = 2; } else if (p < 0) t0 = Math.max(t0, q / p); else t1 = Math.min(t1, q / p); } if (t0 >= t1) { put(); continue; }
          const bx = ax + dx * t0, by = ay + dy * t0, cx = ax + dx * t1, cy = ay + dy * t1; if (!run) run = { w: way1 ? Math.max(3.2, w0) : w, rail, ...(way1 ? { way: 1 } : {}), p: at(bx, by), cut: [way(bx, by), null] }; run.p.push(...at(cx, cy)); if (t1 < 1 || way(cx, cy)) { run.cut[1] = way(cx, cy); put(); } }
        put(); } }
    return [out, []];
  }

  const JOBS = { ground, city, roofs, spans, pois, features, tri, waters, relief, plot, walk, chart, shows, held };
  self.onmessage = async e => {
    const m = e.data;
    if (m.type === 'config') { Object.assign(cfg, m.cfg); if (m.cfg.fonts) letters(m.cfg.fonts); if (m.cfg.small) { vecCache.n = 16; xvecCache.n = 10; demCache.n = 18; imgCache.n = 64; } return; }
    if (m.type === 'wake') return wake();
    if (m.type === 'rest') { for (const c of [vecCache, xvecCache, demCache, imgCache]) c.m.clear(); owed.clear(); return; } /* the page is out of sight: what is only kept at hand is let go. A phone throws the pages away first that take the most memory */
    if (m.v) version = m.v; if (m.type === 'laid') return laidNow();
    if (m.type === 'overlays') { overlays = m.list; return; }
    if (m.type === 'shapes') { if (m.data) overlayData.set(m.id, m.data); else overlayData.delete(m.id); return; }
    try { const [out, move] = await JOBS[m.type](m); self.postMessage({ id: m.id, ok: true, out }, move); }
    catch (err) { self.postMessage({ id: m.id, ok: false, error: String((err && err.message) || err) }); }
  };
};
