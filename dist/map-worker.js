var jo=Object.create;var es=Object.defineProperty;var Qo=Object.getOwnPropertyDescriptor;var ta=Object.getOwnPropertyNames;var ea=Object.getPrototypeOf,na=Object.prototype.hasOwnProperty;var ia=(s,t)=>()=>(t||s((t={exports:{}}).exports,t),t.exports),sa=(s,t)=>{for(var e in t)es(s,e,{get:t[e],enumerable:!0})},ra=(s,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of ta(t))!na.call(s,i)&&i!==e&&es(s,i,{get:()=>t[i],enumerable:!(n=Qo(t,i))||n.enumerable});return s};var Qn=(s,t,e)=>(e=s!=null?jo(ea(s)):{},ra(t||!s||!s.__esModule?es(e,"default",{value:s,enumerable:!0}):e,s));var Mn=ia((ss,rs)=>{(function(s,t){typeof ss=="object"&&typeof rs<"u"?rs.exports=t():typeof define=="function"&&define.amd?define(t):(s=typeof globalThis<"u"?globalThis:s||self,s.polygonClipping=t())})(ss,(function(){"use strict";function s(D,p){var u={label:0,sent:function(){if(y[0]&1)throw y[1];return y[1]},trys:[],ops:[]},d,m,y,E;return E={next:M(0),throw:M(1),return:M(2)},typeof Symbol=="function"&&(E[Symbol.iterator]=function(){return this}),E;function M(v){return function(R){return C([v,R])}}function C(v){if(d)throw new TypeError("Generator is already executing.");for(;u;)try{if(d=1,m&&(y=v[0]&2?m.return:v[0]?m.throw||((y=m.return)&&y.call(m),0):m.next)&&!(y=y.call(m,v[1])).done)return y;switch(m=0,y&&(v=[v[0]&2,y.value]),v[0]){case 0:case 1:y=v;break;case 4:return u.label++,{value:v[1],done:!1};case 5:u.label++,m=v[1],v=[0];continue;case 7:v=u.ops.pop(),u.trys.pop();continue;default:if(y=u.trys,!(y=y.length>0&&y[y.length-1])&&(v[0]===6||v[0]===2)){u=0;continue}if(v[0]===3&&(!y||v[1]>y[0]&&v[1]<y[3])){u.label=v[1];break}if(v[0]===6&&u.label<y[1]){u.label=y[1],y=v;break}if(y&&u.label<y[2]){u.label=y[2],u.ops.push(v);break}y[2]&&u.ops.pop(),u.trys.pop();continue}v=p.call(D,u)}catch(R){v=[6,R],m=0}finally{d=y=0}if(v[0]&5)throw v[1];return{value:v[0]?v[1]:void 0,done:!0}}}var t=(function(){function D(p,u){this.next=null,this.key=p,this.data=u,this.left=null,this.right=null}return D})();function e(D,p){return D>p?1:D<p?-1:0}function n(D,p,u){for(var d=new t(null,null),m=d,y=d;;){var E=u(D,p.key);if(E<0){if(p.left===null)break;if(u(D,p.left.key)<0){var M=p.left;if(p.left=M.right,M.right=p,p=M,p.left===null)break}y.left=p,y=p,p=p.left}else if(E>0){if(p.right===null)break;if(u(D,p.right.key)>0){var M=p.right;if(p.right=M.left,M.left=p,p=M,p.right===null)break}m.right=p,m=p,p=p.right}else break}return m.right=p.left,y.left=p.right,p.left=d.right,p.right=d.left,p}function i(D,p,u,d){var m=new t(D,p);if(u===null)return m.left=m.right=null,m;u=n(D,u,d);var y=d(D,u.key);return y<0?(m.left=u.left,m.right=u,u.left=null):y>=0&&(m.right=u.right,m.left=u,u.right=null),m}function r(D,p,u){var d=null,m=null;if(p){p=n(D,p,u);var y=u(p.key,D);y===0?(d=p.left,m=p.right):y<0?(m=p.right,p.right=null,d=p):(d=p.left,p.left=null,m=p)}return{left:d,right:m}}function o(D,p,u){return p===null?D:(D===null||(p=n(D.key,p,u),p.left=D),p)}function c(D,p,u,d,m){if(D){d(""+p+(u?"\u2514\u2500\u2500 ":"\u251C\u2500\u2500 ")+m(D)+`
`);var y=p+(u?"    ":"\u2502   ");D.left&&c(D.left,y,!1,d,m),D.right&&c(D.right,y,!0,d,m)}}var l=(function(){function D(p){p===void 0&&(p=e),this._root=null,this._size=0,this._comparator=p}return D.prototype.insert=function(p,u){return this._size++,this._root=i(p,u,this._root,this._comparator)},D.prototype.add=function(p,u){var d=new t(p,u);this._root===null&&(d.left=d.right=null,this._size++,this._root=d);var m=this._comparator,y=n(p,this._root,m),E=m(p,y.key);return E===0?this._root=y:(E<0?(d.left=y.left,d.right=y,y.left=null):E>0&&(d.right=y.right,d.left=y,y.right=null),this._size++,this._root=d),this._root},D.prototype.remove=function(p){this._root=this._remove(p,this._root,this._comparator)},D.prototype._remove=function(p,u,d){var m;if(u===null)return null;u=n(p,u,d);var y=d(p,u.key);return y===0?(u.left===null?m=u.right:(m=n(p,u.left,d),m.right=u.right),this._size--,m):u},D.prototype.pop=function(){var p=this._root;if(p){for(;p.left;)p=p.left;return this._root=n(p.key,this._root,this._comparator),this._root=this._remove(p.key,this._root,this._comparator),{key:p.key,data:p.data}}return null},D.prototype.findStatic=function(p){for(var u=this._root,d=this._comparator;u;){var m=d(p,u.key);if(m===0)return u;m<0?u=u.left:u=u.right}return null},D.prototype.find=function(p){return this._root&&(this._root=n(p,this._root,this._comparator),this._comparator(p,this._root.key)!==0)?null:this._root},D.prototype.contains=function(p){for(var u=this._root,d=this._comparator;u;){var m=d(p,u.key);if(m===0)return!0;m<0?u=u.left:u=u.right}return!1},D.prototype.forEach=function(p,u){for(var d=this._root,m=[],y=!1;!y;)d!==null?(m.push(d),d=d.left):m.length!==0?(d=m.pop(),p.call(u,d),d=d.right):y=!0;return this},D.prototype.range=function(p,u,d,m){for(var y=[],E=this._comparator,M=this._root,C;y.length!==0||M;)if(M)y.push(M),M=M.left;else{if(M=y.pop(),C=E(M.key,u),C>0)break;if(E(M.key,p)>=0&&d.call(m,M))return this;M=M.right}return this},D.prototype.keys=function(){var p=[];return this.forEach(function(u){var d=u.key;return p.push(d)}),p},D.prototype.values=function(){var p=[];return this.forEach(function(u){var d=u.data;return p.push(d)}),p},D.prototype.min=function(){return this._root?this.minNode(this._root).key:null},D.prototype.max=function(){return this._root?this.maxNode(this._root).key:null},D.prototype.minNode=function(p){if(p===void 0&&(p=this._root),p)for(;p.left;)p=p.left;return p},D.prototype.maxNode=function(p){if(p===void 0&&(p=this._root),p)for(;p.right;)p=p.right;return p},D.prototype.at=function(p){for(var u=this._root,d=!1,m=0,y=[];!d;)if(u)y.push(u),u=u.left;else if(y.length>0){if(u=y.pop(),m===p)return u;m++,u=u.right}else d=!0;return null},D.prototype.next=function(p){var u=this._root,d=null;if(p.right){for(d=p.right;d.left;)d=d.left;return d}for(var m=this._comparator;u;){var y=m(p.key,u.key);if(y===0)break;y<0?(d=u,u=u.left):u=u.right}return d},D.prototype.prev=function(p){var u=this._root,d=null;if(p.left!==null){for(d=p.left;d.right;)d=d.right;return d}for(var m=this._comparator;u;){var y=m(p.key,u.key);if(y===0)break;y<0?u=u.left:(d=u,u=u.right)}return d},D.prototype.clear=function(){return this._root=null,this._size=0,this},D.prototype.toList=function(){return f(this._root)},D.prototype.load=function(p,u,d){u===void 0&&(u=[]),d===void 0&&(d=!1);var m=p.length,y=this._comparator;if(d&&_(p,u,0,m-1,y),this._root===null)this._root=a(p,u,0,m),this._size=m;else{var E=x(this.toList(),h(p,u),y);m=this._size+m,this._root=g({head:E},0,m)}return this},D.prototype.isEmpty=function(){return this._root===null},Object.defineProperty(D.prototype,"size",{get:function(){return this._size},enumerable:!0,configurable:!0}),Object.defineProperty(D.prototype,"root",{get:function(){return this._root},enumerable:!0,configurable:!0}),D.prototype.toString=function(p){p===void 0&&(p=function(d){return String(d.key)});var u=[];return c(this._root,"",!0,function(d){return u.push(d)},p),u.join("")},D.prototype.update=function(p,u,d){var m=this._comparator,y=r(p,this._root,m),E=y.left,M=y.right;m(p,u)<0?M=i(u,d,M,m):E=i(u,d,E,m),this._root=o(E,M,m)},D.prototype.split=function(p){return r(p,this._root,this._comparator)},D.prototype[Symbol.iterator]=function(){var p,u,d;return s(this,function(m){switch(m.label){case 0:p=this._root,u=[],d=!1,m.label=1;case 1:return d?[3,6]:p===null?[3,2]:(u.push(p),p=p.left,[3,5]);case 2:return u.length===0?[3,4]:(p=u.pop(),[4,p]);case 3:return m.sent(),p=p.right,[3,5];case 4:d=!0,m.label=5;case 5:return[3,1];case 6:return[2]}})},D})();function a(D,p,u,d){var m=d-u;if(m>0){var y=u+Math.floor(m/2),E=D[y],M=p[y],C=new t(E,M);return C.left=a(D,p,u,y),C.right=a(D,p,y+1,d),C}return null}function h(D,p){for(var u=new t(null,null),d=u,m=0;m<D.length;m++)d=d.next=new t(D[m],p[m]);return d.next=null,u.next}function f(D){for(var p=D,u=[],d=!1,m=new t(null,null),y=m;!d;)p?(u.push(p),p=p.left):u.length>0?(p=y=y.next=u.pop(),p=p.right):d=!0;return y.next=null,m.next}function g(D,p,u){var d=u-p;if(d>0){var m=p+Math.floor(d/2),y=g(D,p,m),E=D.head;return E.left=y,D.head=D.head.next,E.right=g(D,m+1,u),E}return null}function x(D,p,u){for(var d=new t(null,null),m=d,y=D,E=p;y!==null&&E!==null;)u(y.key,E.key)<0?(m.next=y,y=y.next):(m.next=E,E=E.next),m=m.next;return y!==null?m.next=y:E!==null&&(m.next=E),d.next}function _(D,p,u,d,m){if(!(u>=d)){for(var y=D[u+d>>1],E=u-1,M=d+1;;){do E++;while(m(D[E],y)<0);do M--;while(m(D[M],y)>0);if(E>=M)break;var C=D[E];D[E]=D[M],D[M]=C,C=p[E],p[E]=p[M],p[M]=C}_(D,p,u,M,m),_(D,p,M+1,d,m)}}let S=(D,p)=>D.ll.x<=p.x&&p.x<=D.ur.x&&D.ll.y<=p.y&&p.y<=D.ur.y,T=(D,p)=>{if(p.ur.x<D.ll.x||D.ur.x<p.ll.x||p.ur.y<D.ll.y||D.ur.y<p.ll.y)return null;let u=D.ll.x<p.ll.x?p.ll.x:D.ll.x,d=D.ur.x<p.ur.x?D.ur.x:p.ur.x,m=D.ll.y<p.ll.y?p.ll.y:D.ll.y,y=D.ur.y<p.ur.y?D.ur.y:p.ur.y;return{ll:{x:u,y:m},ur:{x:d,y}}},A=Number.EPSILON;A===void 0&&(A=Math.pow(2,-52));let w=A*A,P=(D,p)=>{if(-A<D&&D<A&&-A<p&&p<A)return 0;let u=D-p;return u*u<w*D*p?0:D<p?-1:1};class I{constructor(){this.reset()}reset(){this.xRounder=new F,this.yRounder=new F}round(p,u){return{x:this.xRounder.round(p),y:this.yRounder.round(u)}}}class F{constructor(){this.tree=new l,this.round(0)}round(p){let u=this.tree.add(p),d=this.tree.prev(u);if(d!==null&&P(u.key,d.key)===0)return this.tree.remove(p),d.key;let m=this.tree.next(u);return m!==null&&P(u.key,m.key)===0?(this.tree.remove(p),m.key):p}}let U=new I,B=11102230246251565e-32,O=134217729,H=(3+8*B)*B;function Y(D,p,u,d,m){let y,E,M,C,v=p[0],R=d[0],b=0,L=0;R>v==R>-v?(y=v,v=p[++b]):(y=R,R=d[++L]);let N=0;if(b<D&&L<u)for(R>v==R>-v?(E=v+y,M=y-(E-v),v=p[++b]):(E=R+y,M=y-(E-R),R=d[++L]),y=E,M!==0&&(m[N++]=M);b<D&&L<u;)R>v==R>-v?(E=y+v,C=E-y,M=y-(E-C)+(v-C),v=p[++b]):(E=y+R,C=E-y,M=y-(E-C)+(R-C),R=d[++L]),y=E,M!==0&&(m[N++]=M);for(;b<D;)E=y+v,C=E-y,M=y-(E-C)+(v-C),v=p[++b],y=E,M!==0&&(m[N++]=M);for(;L<u;)E=y+R,C=E-y,M=y-(E-C)+(R-C),R=d[++L],y=E,M!==0&&(m[N++]=M);return(y!==0||N===0)&&(m[N++]=y),N}function K(D,p){let u=p[0];for(let d=1;d<D;d++)u+=p[d];return u}function et(D){return new Float64Array(D)}let st=(3+16*B)*B,ot=(2+12*B)*B,ut=(9+64*B)*B*B,xt=et(4),Rt=et(8),Mt=et(12),pt=et(16),ht=et(4);function Tt(D,p,u,d,m,y,E){let M,C,v,R,b,L,N,k,q,X,G,$,Q,j,it,J,nt,rt,ft=D-m,mt=u-m,vt=p-y,yt=d-y;j=ft*yt,L=O*ft,N=L-(L-ft),k=ft-N,L=O*yt,q=L-(L-yt),X=yt-q,it=k*X-(j-N*q-k*q-N*X),J=vt*mt,L=O*vt,N=L-(L-vt),k=vt-N,L=O*mt,q=L-(L-mt),X=mt-q,nt=k*X-(J-N*q-k*q-N*X),G=it-nt,b=it-G,xt[0]=it-(G+b)+(b-nt),$=j+G,b=$-j,Q=j-($-b)+(G-b),G=Q-J,b=Q-G,xt[1]=Q-(G+b)+(b-J),rt=$+G,b=rt-$,xt[2]=$-(rt-b)+(G-b),xt[3]=rt;let At=K(4,xt),kt=ot*E;if(At>=kt||-At>=kt||(b=D-ft,M=D-(ft+b)+(b-m),b=u-mt,v=u-(mt+b)+(b-m),b=p-vt,C=p-(vt+b)+(b-y),b=d-yt,R=d-(yt+b)+(b-y),M===0&&C===0&&v===0&&R===0)||(kt=ut*E+H*Math.abs(At),At+=ft*R+yt*M-(vt*v+mt*C),At>=kt||-At>=kt))return At;j=M*yt,L=O*M,N=L-(L-M),k=M-N,L=O*yt,q=L-(L-yt),X=yt-q,it=k*X-(j-N*q-k*q-N*X),J=C*mt,L=O*C,N=L-(L-C),k=C-N,L=O*mt,q=L-(L-mt),X=mt-q,nt=k*X-(J-N*q-k*q-N*X),G=it-nt,b=it-G,ht[0]=it-(G+b)+(b-nt),$=j+G,b=$-j,Q=j-($-b)+(G-b),G=Q-J,b=Q-G,ht[1]=Q-(G+b)+(b-J),rt=$+G,b=rt-$,ht[2]=$-(rt-b)+(G-b),ht[3]=rt;let Kt=Y(4,xt,4,ht,Rt);j=ft*R,L=O*ft,N=L-(L-ft),k=ft-N,L=O*R,q=L-(L-R),X=R-q,it=k*X-(j-N*q-k*q-N*X),J=vt*v,L=O*vt,N=L-(L-vt),k=vt-N,L=O*v,q=L-(L-v),X=v-q,nt=k*X-(J-N*q-k*q-N*X),G=it-nt,b=it-G,ht[0]=it-(G+b)+(b-nt),$=j+G,b=$-j,Q=j-($-b)+(G-b),G=Q-J,b=Q-G,ht[1]=Q-(G+b)+(b-J),rt=$+G,b=rt-$,ht[2]=$-(rt-b)+(G-b),ht[3]=rt;let _e=Y(Kt,Rt,4,ht,Mt);j=M*R,L=O*M,N=L-(L-M),k=M-N,L=O*R,q=L-(L-R),X=R-q,it=k*X-(j-N*q-k*q-N*X),J=C*v,L=O*C,N=L-(L-C),k=C-N,L=O*v,q=L-(L-v),X=v-q,nt=k*X-(J-N*q-k*q-N*X),G=it-nt,b=it-G,ht[0]=it-(G+b)+(b-nt),$=j+G,b=$-j,Q=j-($-b)+(G-b),G=Q-J,b=Q-G,ht[1]=Q-(G+b)+(b-J),rt=$+G,b=rt-$,ht[2]=$-(rt-b)+(G-b),ht[3]=rt;let $e=Y(_e,Mt,4,ht,pt);return pt[$e-1]}function gt(D,p,u,d,m,y){let E=(p-y)*(u-m),M=(D-m)*(d-y),C=E-M,v=Math.abs(E+M);return Math.abs(C)>=st*v?C:-Tt(D,p,u,d,m,y,v)}let Pt=(D,p)=>D.x*p.y-D.y*p.x,re=(D,p)=>D.x*p.x+D.y*p.y,$t=(D,p,u)=>{let d=gt(D.x,D.y,p.x,p.y,u.x,u.y);return d>0?-1:d<0?1:0},Ht=D=>Math.sqrt(re(D,D)),de=(D,p,u)=>{let d={x:p.x-D.x,y:p.y-D.y},m={x:u.x-D.x,y:u.y-D.y};return Pt(m,d)/Ht(m)/Ht(d)},ye=(D,p,u)=>{let d={x:p.x-D.x,y:p.y-D.y},m={x:u.x-D.x,y:u.y-D.y};return re(m,d)/Ht(m)/Ht(d)},Ae=(D,p,u)=>p.y===0?null:{x:D.x+p.x/p.y*(u-D.y),y:u},Xn=(D,p,u)=>p.x===0?null:{x:u,y:D.y+p.y/p.x*(u-D.x)},Ki=(D,p,u,d)=>{if(p.x===0)return Xn(u,d,D.x);if(d.x===0)return Xn(D,p,u.x);if(p.y===0)return Ae(u,d,D.y);if(d.y===0)return Ae(D,p,u.y);let m=Pt(p,d);if(m==0)return null;let y={x:u.x-D.x,y:u.y-D.y},E=Pt(y,p)/m,M=Pt(y,d)/m,C=D.x+M*p.x,v=u.x+E*d.x,R=D.y+M*p.y,b=u.y+E*d.y,L=(C+v)/2,N=(R+b)/2;return{x:L,y:N}};class qt{static compare(p,u){let d=qt.comparePoints(p.point,u.point);return d!==0?d:(p.point!==u.point&&p.link(u),p.isLeft!==u.isLeft?p.isLeft?1:-1:oe.compare(p.segment,u.segment))}static comparePoints(p,u){return p.x<u.x?-1:p.x>u.x?1:p.y<u.y?-1:p.y>u.y?1:0}constructor(p,u){p.events===void 0?p.events=[this]:p.events.push(this),this.point=p,this.isLeft=u}link(p){if(p.point===this.point)throw new Error("Tried to link already linked events");let u=p.point.events;for(let d=0,m=u.length;d<m;d++){let y=u[d];this.point.events.push(y),y.point=this.point}this.checkForConsuming()}checkForConsuming(){let p=this.point.events.length;for(let u=0;u<p;u++){let d=this.point.events[u];if(d.segment.consumedBy===void 0)for(let m=u+1;m<p;m++){let y=this.point.events[m];y.consumedBy===void 0&&d.otherSE.point.events===y.otherSE.point.events&&d.segment.consume(y.segment)}}}getAvailableLinkedEvents(){let p=[];for(let u=0,d=this.point.events.length;u<d;u++){let m=this.point.events[u];m!==this&&!m.segment.ringOut&&m.segment.isInResult()&&p.push(m)}return p}getLeftmostComparator(p){let u=new Map,d=m=>{let y=m.otherSE;u.set(m,{sine:de(this.point,p.point,y.point),cosine:ye(this.point,p.point,y.point)})};return(m,y)=>{u.has(m)||d(m),u.has(y)||d(y);let{sine:E,cosine:M}=u.get(m),{sine:C,cosine:v}=u.get(y);return E>=0&&C>=0?M<v?1:M>v?-1:0:E<0&&C<0?M<v?-1:M>v?1:0:C<E?-1:C>E?1:0}}}let ji=0;class oe{static compare(p,u){let d=p.leftSE.point.x,m=u.leftSE.point.x,y=p.rightSE.point.x,E=u.rightSE.point.x;if(E<d)return 1;if(y<m)return-1;let M=p.leftSE.point.y,C=u.leftSE.point.y,v=p.rightSE.point.y,R=u.rightSE.point.y;if(d<m){if(C<M&&C<v)return 1;if(C>M&&C>v)return-1;let b=p.comparePoint(u.leftSE.point);if(b<0)return 1;if(b>0)return-1;let L=u.comparePoint(p.rightSE.point);return L!==0?L:-1}if(d>m){if(M<C&&M<R)return-1;if(M>C&&M>R)return 1;let b=u.comparePoint(p.leftSE.point);if(b!==0)return b;let L=p.comparePoint(u.rightSE.point);return L<0?1:L>0?-1:1}if(M<C)return-1;if(M>C)return 1;if(y<E){let b=u.comparePoint(p.rightSE.point);if(b!==0)return b}if(y>E){let b=p.comparePoint(u.rightSE.point);if(b<0)return 1;if(b>0)return-1}if(y!==E){let b=v-M,L=y-d,N=R-C,k=E-m;if(b>L&&N<k)return 1;if(b<L&&N>k)return-1}return y>E?1:y<E||v<R?-1:v>R?1:p.id<u.id?-1:p.id>u.id?1:0}constructor(p,u,d,m){this.id=++ji,this.leftSE=p,p.segment=this,p.otherSE=u,this.rightSE=u,u.segment=this,u.otherSE=p,this.rings=d,this.windings=m}static fromRing(p,u,d){let m,y,E,M=qt.comparePoints(p,u);if(M<0)m=p,y=u,E=1;else if(M>0)m=u,y=p,E=-1;else throw new Error(`Tried to create degenerate segment at [${p.x}, ${p.y}]`);let C=new qt(m,!0),v=new qt(y,!1);return new oe(C,v,[d],[E])}replaceRightSE(p){this.rightSE=p,this.rightSE.segment=this,this.rightSE.otherSE=this.leftSE,this.leftSE.otherSE=this.rightSE}bbox(){let p=this.leftSE.point.y,u=this.rightSE.point.y;return{ll:{x:this.leftSE.point.x,y:p<u?p:u},ur:{x:this.rightSE.point.x,y:p>u?p:u}}}vector(){return{x:this.rightSE.point.x-this.leftSE.point.x,y:this.rightSE.point.y-this.leftSE.point.y}}isAnEndpoint(p){return p.x===this.leftSE.point.x&&p.y===this.leftSE.point.y||p.x===this.rightSE.point.x&&p.y===this.rightSE.point.y}comparePoint(p){if(this.isAnEndpoint(p))return 0;let u=this.leftSE.point,d=this.rightSE.point,m=this.vector();if(u.x===d.x)return p.x===u.x?0:p.x<u.x?1:-1;let y=(p.y-u.y)/m.y,E=u.x+y*m.x;if(p.x===E)return 0;let M=(p.x-u.x)/m.x,C=u.y+M*m.y;return p.y===C?0:p.y<C?-1:1}getIntersection(p){let u=this.bbox(),d=p.bbox(),m=T(u,d);if(m===null)return null;let y=this.leftSE.point,E=this.rightSE.point,M=p.leftSE.point,C=p.rightSE.point,v=S(u,M)&&this.comparePoint(M)===0,R=S(d,y)&&p.comparePoint(y)===0,b=S(u,C)&&this.comparePoint(C)===0,L=S(d,E)&&p.comparePoint(E)===0;if(R&&v)return L&&!b?E:!L&&b?C:null;if(R)return b&&y.x===C.x&&y.y===C.y?null:y;if(v)return L&&E.x===M.x&&E.y===M.y?null:M;if(L&&b)return null;if(L)return E;if(b)return C;let N=Ki(y,this.vector(),M,p.vector());return N===null||!S(m,N)?null:U.round(N.x,N.y)}split(p){let u=[],d=p.events!==void 0,m=new qt(p,!0),y=new qt(p,!1),E=this.rightSE;this.replaceRightSE(y),u.push(y),u.push(m);let M=new oe(m,E,this.rings.slice(),this.windings.slice());return qt.comparePoints(M.leftSE.point,M.rightSE.point)>0&&M.swapEvents(),qt.comparePoints(this.leftSE.point,this.rightSE.point)>0&&this.swapEvents(),d&&(m.checkForConsuming(),y.checkForConsuming()),u}swapEvents(){let p=this.rightSE;this.rightSE=this.leftSE,this.leftSE=p,this.leftSE.isLeft=!0,this.rightSE.isLeft=!1;for(let u=0,d=this.windings.length;u<d;u++)this.windings[u]*=-1}consume(p){let u=this,d=p;for(;u.consumedBy;)u=u.consumedBy;for(;d.consumedBy;)d=d.consumedBy;let m=oe.compare(u,d);if(m!==0){if(m>0){let y=u;u=d,d=y}if(u.prev===d){let y=u;u=d,d=y}for(let y=0,E=d.rings.length;y<E;y++){let M=d.rings[y],C=d.windings[y],v=u.rings.indexOf(M);v===-1?(u.rings.push(M),u.windings.push(C)):u.windings[v]+=C}d.rings=null,d.windings=null,d.consumedBy=u,d.leftSE.consumedBy=u.leftSE,d.rightSE.consumedBy=u.rightSE}}prevInResult(){return this._prevInResult!==void 0?this._prevInResult:(this.prev?this.prev.isInResult()?this._prevInResult=this.prev:this._prevInResult=this.prev.prevInResult():this._prevInResult=null,this._prevInResult)}beforeState(){if(this._beforeState!==void 0)return this._beforeState;if(!this.prev)this._beforeState={rings:[],windings:[],multiPolys:[]};else{let p=this.prev.consumedBy||this.prev;this._beforeState=p.afterState()}return this._beforeState}afterState(){if(this._afterState!==void 0)return this._afterState;let p=this.beforeState();this._afterState={rings:p.rings.slice(0),windings:p.windings.slice(0),multiPolys:[]};let u=this._afterState.rings,d=this._afterState.windings,m=this._afterState.multiPolys;for(let M=0,C=this.rings.length;M<C;M++){let v=this.rings[M],R=this.windings[M],b=u.indexOf(v);b===-1?(u.push(v),d.push(R)):d[b]+=R}let y=[],E=[];for(let M=0,C=u.length;M<C;M++){if(d[M]===0)continue;let v=u[M],R=v.poly;if(E.indexOf(R)===-1)if(v.isExterior)y.push(R);else{E.indexOf(R)===-1&&E.push(R);let b=y.indexOf(v.poly);b!==-1&&y.splice(b,1)}}for(let M=0,C=y.length;M<C;M++){let v=y[M].multiPoly;m.indexOf(v)===-1&&m.push(v)}return this._afterState}isInResult(){if(this.consumedBy)return!1;if(this._isInResult!==void 0)return this._isInResult;let p=this.beforeState().multiPolys,u=this.afterState().multiPolys;switch(Jt.type){case"union":{let d=p.length===0,m=u.length===0;this._isInResult=d!==m;break}case"intersection":{let d,m;p.length<u.length?(d=p.length,m=u.length):(d=u.length,m=p.length),this._isInResult=m===Jt.numMultiPolys&&d<m;break}case"xor":{let d=Math.abs(p.length-u.length);this._isInResult=d%2===1;break}case"difference":{let d=m=>m.length===1&&m[0].isSubject;this._isInResult=d(p)!==d(u);break}default:throw new Error(`Unrecognized operation type found ${Jt.type}`)}return this._isInResult}}class qn{constructor(p,u,d){if(!Array.isArray(p)||p.length===0)throw new Error("Input geometry is not a valid Polygon or MultiPolygon");if(this.poly=u,this.isExterior=d,this.segments=[],typeof p[0][0]!="number"||typeof p[0][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let m=U.round(p[0][0],p[0][1]);this.bbox={ll:{x:m.x,y:m.y},ur:{x:m.x,y:m.y}};let y=m;for(let E=1,M=p.length;E<M;E++){if(typeof p[E][0]!="number"||typeof p[E][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let C=U.round(p[E][0],p[E][1]);C.x===y.x&&C.y===y.y||(this.segments.push(oe.fromRing(y,C,this)),C.x<this.bbox.ll.x&&(this.bbox.ll.x=C.x),C.y<this.bbox.ll.y&&(this.bbox.ll.y=C.y),C.x>this.bbox.ur.x&&(this.bbox.ur.x=C.x),C.y>this.bbox.ur.y&&(this.bbox.ur.y=C.y),y=C)}(m.x!==y.x||m.y!==y.y)&&this.segments.push(oe.fromRing(y,m,this))}getSweepEvents(){let p=[];for(let u=0,d=this.segments.length;u<d;u++){let m=this.segments[u];p.push(m.leftSE),p.push(m.rightSE)}return p}}class Qi{constructor(p,u){if(!Array.isArray(p))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");this.exteriorRing=new qn(p[0],this,!0),this.bbox={ll:{x:this.exteriorRing.bbox.ll.x,y:this.exteriorRing.bbox.ll.y},ur:{x:this.exteriorRing.bbox.ur.x,y:this.exteriorRing.bbox.ur.y}},this.interiorRings=[];for(let d=1,m=p.length;d<m;d++){let y=new qn(p[d],this,!1);y.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=y.bbox.ll.x),y.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=y.bbox.ll.y),y.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=y.bbox.ur.x),y.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=y.bbox.ur.y),this.interiorRings.push(y)}this.multiPoly=u}getSweepEvents(){let p=this.exteriorRing.getSweepEvents();for(let u=0,d=this.interiorRings.length;u<d;u++){let m=this.interiorRings[u].getSweepEvents();for(let y=0,E=m.length;y<E;y++)p.push(m[y])}return p}}class Yn{constructor(p,u){if(!Array.isArray(p))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");try{typeof p[0][0][0]=="number"&&(p=[p])}catch{}this.polys=[],this.bbox={ll:{x:Number.POSITIVE_INFINITY,y:Number.POSITIVE_INFINITY},ur:{x:Number.NEGATIVE_INFINITY,y:Number.NEGATIVE_INFINITY}};for(let d=0,m=p.length;d<m;d++){let y=new Qi(p[d],this);y.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=y.bbox.ll.x),y.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=y.bbox.ll.y),y.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=y.bbox.ur.x),y.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=y.bbox.ur.y),this.polys.push(y)}this.isSubject=u}getSweepEvents(){let p=[];for(let u=0,d=this.polys.length;u<d;u++){let m=this.polys[u].getSweepEvents();for(let y=0,E=m.length;y<E;y++)p.push(m[y])}return p}}class Ze{static factory(p){let u=[];for(let d=0,m=p.length;d<m;d++){let y=p[d];if(!y.isInResult()||y.ringOut)continue;let E=null,M=y.leftSE,C=y.rightSE,v=[M],R=M.point,b=[];for(;E=M,M=C,v.push(M),M.point!==R;)for(;;){let L=M.getAvailableLinkedEvents();if(L.length===0){let q=v[0].point,X=v[v.length-1].point;throw new Error(`Unable to complete output ring starting at [${q.x}, ${q.y}]. Last matching segment found ends at [${X.x}, ${X.y}].`)}if(L.length===1){C=L[0].otherSE;break}let N=null;for(let q=0,X=b.length;q<X;q++)if(b[q].point===M.point){N=q;break}if(N!==null){let q=b.splice(N)[0],X=v.splice(q.index);X.unshift(X[0].otherSE),u.push(new Ze(X.reverse()));continue}b.push({index:v.length,point:M.point});let k=M.getLeftmostComparator(E);C=L.sort(k)[0].otherSE;break}u.push(new Ze(v))}return u}constructor(p){this.events=p;for(let u=0,d=p.length;u<d;u++)p[u].segment.ringOut=this;this.poly=null}getGeom(){let p=this.events[0].point,u=[p];for(let v=1,R=this.events.length-1;v<R;v++){let b=this.events[v].point,L=this.events[v+1].point;$t(b,p,L)!==0&&(u.push(b),p=b)}if(u.length===1)return null;let d=u[0],m=u[1];$t(d,p,m)===0&&u.shift(),u.push(u[0]);let y=this.isExteriorRing()?1:-1,E=this.isExteriorRing()?0:u.length-1,M=this.isExteriorRing()?u.length:-1,C=[];for(let v=E;v!=M;v+=y)C.push([u[v].x,u[v].y]);return C}isExteriorRing(){if(this._isExteriorRing===void 0){let p=this.enclosingRing();this._isExteriorRing=p?!p.isExteriorRing():!0}return this._isExteriorRing}enclosingRing(){return this._enclosingRing===void 0&&(this._enclosingRing=this._calcEnclosingRing()),this._enclosingRing}_calcEnclosingRing(){let p=this.events[0];for(let m=1,y=this.events.length;m<y;m++){let E=this.events[m];qt.compare(p,E)>0&&(p=E)}let u=p.segment.prevInResult(),d=u?u.prevInResult():null;for(;;){if(!u)return null;if(!d)return u.ringOut;if(d.ringOut!==u.ringOut)return d.ringOut.enclosingRing()!==u.ringOut?u.ringOut:u.ringOut.enclosingRing();u=d.prevInResult(),d=u?u.prevInResult():null}}}class yn{constructor(p){this.exteriorRing=p,p.poly=this,this.interiorRings=[]}addInterior(p){this.interiorRings.push(p),p.poly=this}getGeom(){let p=[this.exteriorRing.getGeom()];if(p[0]===null)return null;for(let u=0,d=this.interiorRings.length;u<d;u++){let m=this.interiorRings[u].getGeom();m!==null&&p.push(m)}return p}}class _n{constructor(p){this.rings=p,this.polys=this._composePolys(p)}getGeom(){let p=[];for(let u=0,d=this.polys.length;u<d;u++){let m=this.polys[u].getGeom();m!==null&&p.push(m)}return p}_composePolys(p){let u=[];for(let d=0,m=p.length;d<m;d++){let y=p[d];if(!y.poly)if(y.isExteriorRing())u.push(new yn(y));else{let E=y.enclosingRing();E.poly||u.push(new yn(E)),E.poly.addInterior(y)}}return u}}class vn{constructor(p){let u=arguments.length>1&&arguments[1]!==void 0?arguments[1]:oe.compare;this.queue=p,this.tree=new l(u),this.segments=[]}process(p){let u=p.segment,d=[];if(p.consumedBy)return p.isLeft?this.queue.remove(p.otherSE):this.tree.remove(u),d;let m=p.isLeft?this.tree.add(u):this.tree.find(u);if(!m)throw new Error(`Unable to find segment #${u.id} [${u.leftSE.point.x}, ${u.leftSE.point.y}] -> [${u.rightSE.point.x}, ${u.rightSE.point.y}] in SweepLine tree.`);let y=m,E=m,M,C;for(;M===void 0;)y=this.tree.prev(y),y===null?M=null:y.key.consumedBy===void 0&&(M=y.key);for(;C===void 0;)E=this.tree.next(E),E===null?C=null:E.key.consumedBy===void 0&&(C=E.key);if(p.isLeft){let v=null;if(M){let b=M.getIntersection(u);if(b!==null&&(u.isAnEndpoint(b)||(v=b),!M.isAnEndpoint(b))){let L=this._splitSafely(M,b);for(let N=0,k=L.length;N<k;N++)d.push(L[N])}}let R=null;if(C){let b=C.getIntersection(u);if(b!==null&&(u.isAnEndpoint(b)||(R=b),!C.isAnEndpoint(b))){let L=this._splitSafely(C,b);for(let N=0,k=L.length;N<k;N++)d.push(L[N])}}if(v!==null||R!==null){let b=null;v===null?b=R:R===null?b=v:b=qt.comparePoints(v,R)<=0?v:R,this.queue.remove(u.rightSE),d.push(u.rightSE);let L=u.split(b);for(let N=0,k=L.length;N<k;N++)d.push(L[N])}d.length>0?(this.tree.remove(u),d.push(p)):(this.segments.push(u),u.prev=M)}else{if(M&&C){let v=M.getIntersection(C);if(v!==null){if(!M.isAnEndpoint(v)){let R=this._splitSafely(M,v);for(let b=0,L=R.length;b<L;b++)d.push(R[b])}if(!C.isAnEndpoint(v)){let R=this._splitSafely(C,v);for(let b=0,L=R.length;b<L;b++)d.push(R[b])}}}this.tree.remove(u)}return d}_splitSafely(p,u){this.tree.remove(p);let d=p.rightSE;this.queue.remove(d);let m=p.split(u);return m.push(d),p.consumedBy===void 0&&this.tree.add(p),m}}let Zn=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE||1e6,$n=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS||1e6;class Jn{run(p,u,d){Jt.type=p,U.reset();let m=[new Yn(u,!0)];for(let b=0,L=d.length;b<L;b++)m.push(new Yn(d[b],!1));if(Jt.numMultiPolys=m.length,Jt.type==="difference"){let b=m[0],L=1;for(;L<m.length;)T(m[L].bbox,b.bbox)!==null?L++:m.splice(L,1)}if(Jt.type==="intersection")for(let b=0,L=m.length;b<L;b++){let N=m[b];for(let k=b+1,q=m.length;k<q;k++)if(T(N.bbox,m[k].bbox)===null)return[]}let y=new l(qt.compare);for(let b=0,L=m.length;b<L;b++){let N=m[b].getSweepEvents();for(let k=0,q=N.length;k<q;k++)if(y.insert(N[k]),y.size>Zn)throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).")}let E=new vn(y),M=y.size,C=y.pop();for(;C;){let b=C.key;if(y.size===M){let N=b.segment;throw new Error(`Unable to pop() ${b.isLeft?"left":"right"} SweepEvent [${b.point.x}, ${b.point.y}] from segment #${N.id} [${N.leftSE.point.x}, ${N.leftSE.point.y}] -> [${N.rightSE.point.x}, ${N.rightSE.point.y}] from queue.`)}if(y.size>Zn)throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");if(E.segments.length>$n)throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");let L=E.process(b);for(let N=0,k=L.length;N<k;N++){let q=L[N];q.consumedBy===void 0&&y.insert(q)}M=y.size,C=y.pop()}U.reset();let v=Ze.factory(E.segments);return new _n(v).getGeom()}}let Jt=new Jn;var ts={union:function(D){for(var p=arguments.length,u=new Array(p>1?p-1:0),d=1;d<p;d++)u[d-1]=arguments[d];return Jt.run("union",D,u)},intersection:function(D){for(var p=arguments.length,u=new Array(p>1?p-1:0),d=1;d<p;d++)u[d-1]=arguments[d];return Jt.run("intersection",D,u)},xor:function(D){for(var p=arguments.length,u=new Array(p>1?p-1:0),d=1;d<p;d++)u[d-1]=arguments[d];return Jt.run("xor",D,u)},difference:function(D){for(var p=arguments.length,u=new Array(p>1?p-1:0),d=1;d<p;d++)u[d-1]=arguments[d];return Jt.run("difference",D,u)}};return ts}))});function ae(s,t){this.x=s,this.y=t}ae.prototype={clone(){return new ae(this.x,this.y)},add(s){return this.clone()._add(s)},sub(s){return this.clone()._sub(s)},multByPoint(s){return this.clone()._multByPoint(s)},divByPoint(s){return this.clone()._divByPoint(s)},mult(s){return this.clone()._mult(s)},div(s){return this.clone()._div(s)},rotate(s){return this.clone()._rotate(s)},rotateAround(s,t){return this.clone()._rotateAround(s,t)},matMult(s){return this.clone()._matMult(s)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(s){return this.x===s.x&&this.y===s.y},dist(s){return Math.sqrt(this.distSqr(s))},distSqr(s){let t=s.x-this.x,e=s.y-this.y;return t*t+e*e},angle(){return Math.atan2(this.y,this.x)},angleTo(s){return Math.atan2(this.y-s.y,this.x-s.x)},angleWith(s){return this.angleWithSep(s.x,s.y)},angleWithSep(s,t){return Math.atan2(this.x*t-this.y*s,this.x*s+this.y*t)},_matMult(s){let t=s[0]*this.x+s[1]*this.y,e=s[2]*this.x+s[3]*this.y;return this.x=t,this.y=e,this},_add(s){return this.x+=s.x,this.y+=s.y,this},_sub(s){return this.x-=s.x,this.y-=s.y,this},_mult(s){return this.x*=s,this.y*=s,this},_div(s){return this.x/=s,this.y/=s,this},_multByPoint(s){return this.x*=s.x,this.y*=s.y,this},_divByPoint(s){return this.x/=s.x,this.y/=s.y,this},_unit(){return this._div(this.mag()),this},_perp(){let s=this.y;return this.y=this.x,this.x=-s,this},_rotate(s){let t=Math.cos(s),e=Math.sin(s),n=t*this.x-e*this.y,i=e*this.x+t*this.y;return this.x=n,this.y=i,this},_rotateAround(s,t){let e=Math.cos(s),n=Math.sin(s),i=t.x+e*(this.x-t.x)-n*(this.y-t.y),r=t.y+n*(this.x-t.x)+e*(this.y-t.y);return this.x=i,this.y=r,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:ae};ae.convert=function(s){if(s instanceof ae)return s;if(Array.isArray(s))return new ae(+s[0],+s[1]);if(s.x!==void 0&&s.y!==void 0)return new ae(+s.x,+s.y);throw new Error("Expected [x, y] or {x, y} point format")};var ti=class{constructor(t,e,n,i,r){for(this.properties=Object.create(null),this.extent=n,this.type=0,this.id=void 0,this._pbf=t,this._geometry=-1,this._keys=i,this._values=r;t.pos<e;){let o=t.readVarint();if(o===8)this.id=t.readVarint();else if(o===18){let c=t.readVarint()+t.pos;for(;t.pos<c;){let l=i[t.readVarint()],a=r[t.readVarint()];this.properties[l]=a}}else o===24?this.type=t.readVarint():(o===34&&(this._geometry=t.pos),t.skip(o))}}loadGeometry(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=[],i,r=1,o=0,c=0,l=0;for(;t.pos<e;){if(o<=0){let a=t.readVarint();if(r=a&7,o=a>>3,o===0)continue}if(o--,r===1)c+=t.readSVarint(),l+=t.readSVarint(),i&&n.push(i),i=[new ae(c,l)];else if(r===2)c+=t.readSVarint(),l+=t.readSVarint(),i&&i.push(new ae(c,l));else if(r===7)i&&i.push(i[0].clone());else throw new Error(`unknown command ${r}`)}return i&&n.push(i),n}bbox(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=1,i=0,r=0,o=0,c=1/0,l=-1/0,a=1/0,h=-1/0;for(;t.pos<e;){if(i<=0){let f=t.readVarint();if(n=f&7,i=f>>3,i===0)continue}if(i--,n===1||n===2)r+=t.readSVarint(),o+=t.readSVarint(),r<c&&(c=r),r>l&&(l=r),o<a&&(a=o),o>h&&(h=o);else if(n!==7)throw new Error(`unknown command ${n}`)}return[c,a,l,h]}toGeoJSON(t,e,n){let i=this.extent*Math.pow(2,n),r=this.extent*t,o=this.extent*e,c=this.loadGeometry();function l(g){return[(g.x+r)*360/i-180,360/Math.PI*Math.atan(Math.exp((1-(g.y+o)*2/i)*Math.PI))-90]}function a(g){return g.map(l)}let h;if(this.type===1){let g=[];for(let _ of c)g.push(_[0]);let x=a(g);h=g.length===1?{type:"Point",coordinates:x[0]}:{type:"MultiPoint",coordinates:x}}else if(this.type===2){let g=c.map(a);h=g.length===1?{type:"LineString",coordinates:g[0]}:{type:"MultiLineString",coordinates:g}}else if(this.type===3){let g=is(c),x=[];for(let _ of g)x.push(_.map(a));h=x.length===1?{type:"Polygon",coordinates:x[0]}:{type:"MultiPolygon",coordinates:x}}else throw new Error("unknown feature type");let f={type:"Feature",geometry:h,properties:this.properties};return this.id!=null&&(f.id=this.id),f}};ti.types=["Unknown","Point","LineString","Polygon"];function is(s){let t=s.length;if(t<=1)return[s];let e=[],n,i;for(let r=0;r<t;r++){let o=oa(s[r]);o!==0&&(i===void 0&&(i=o<0),i===o<0?(n&&e.push(n),n=[s[r]]):n&&n.push(s[r]))}return n&&e.push(n),e}function oa(s){let t=0;for(let e=0,n=s.length,i=n-1,r,o;e<n;i=e++)r=s[e],o=s[i],t+=(o.x-r.x)*(r.y+o.y);return t}var ns=class{constructor(t,e){for(this.version=1,this.name="",this.extent=4096,this.length=0,this._pbf=t,this._keys=[],this._values=[],this._features=[],e===void 0&&(e=t.length);t.pos<e;){let n=t.readVarint();n===10?this.name=t.readString():n===18?(this._features.push(t.pos),t.skip(n)):n===26?this._keys.push(t.readString()):n===34?this._values.push(aa(t)):n===40?this.extent=t.readVarint():n===120?this.version=t.readVarint():t.skip(n)}this.length=this._features.length}feature(t){if(t<0||t>=this._features.length)throw new Error("feature index out of bounds");this._pbf.pos=this._features[t];let e=this._pbf.readVarint()+this._pbf.pos;return new ti(this._pbf,e,this.extent,this._keys,this._values)}};function aa(s){let t=null,e=s.readVarint()+s.pos;for(;s.pos<e;){let n=s.readVarint();t=n===10?s.readString():n===21?s.readFloat():n===25?s.readDouble():n===32?s.readVarint(!0):n===40?s.readVarint():n===48?s.readSVarint():n===56?s.readBoolean():(s.skip(n),null)}if(t==null)throw new Error("unknown feature value");return t}var ei=class{constructor(t,e=t.length){let n=Object.create(null);for(;t.pos<e;){let i=t.readVarint();if(i===26){let r=new ns(t,t.readVarint()+t.pos);r.length&&(n[r.name]=r)}else t.skip(i)}this.layers=n}};var la=12,Pr=typeof TextDecoder>"u"?null:new TextDecoder("utf-8"),ca=0,ha=1,Lr=2,ua=5,ni=class{constructor(t){this.buf=ArrayBuffer.isView(t)?t:new Uint8Array(t),this.dataView=new DataView(this.buf.buffer,this.buf.byteOffset,this.buf.byteLength),this.pos=0,this.type=0,this._valueStart=-1,this.length=this.buf.length}readFields(t,e,n=this.length){let i;for(;i=this.nextField(n);)t(i,e,this);return e}readMessage(t,e){return this.readFields(t,e,this.readVarint()+this.pos)}readFixed32(){let t=this.dataView.getUint32(this.pos,!0);return this.pos+=4,t}readSFixed32(){let t=this.dataView.getInt32(this.pos,!0);return this.pos+=4,t}readFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getUint32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readSFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getInt32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readFloat(){let t=this.dataView.getFloat32(this.pos,!0);return this.pos+=4,t}readDouble(){let t=this.dataView.getFloat64(this.pos,!0);return this.pos+=8,t}readVarint(t){let e=this.buf,n=e[this.pos++];if(n<128)return n;let i=n&127,r;return r=e[this.pos++],i|=(r&127)<<7,r<128||(r=e[this.pos++],i|=(r&127)<<14,r<128)||(r=e[this.pos++],i|=(r&127)<<21,r<128)?i:(r=e[this.pos],i|=(r&15)<<28,fa(i,t,this))}readSVarint(){let t=this.readVarint();return t%2===1?(t+1)/-2:t/2}readBoolean(){return!!this.readVarint()}readString(){let t=this.readVarint()+this.pos,e=this.pos;return this.pos=t,t-e>=la&&Pr?Pr.decode(this.buf.subarray(e,t)):da(this.buf,e,t)}readBytes(){let t=this.readVarint()+this.pos,e=this.buf.subarray(this.pos,t);return this.pos=t,e}readPackedVarint(t=[],e){let n=this.readPackedEnd();for(;this.pos<n;)t.push(this.readVarint(e));return t}readPackedSVarint(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSVarint());return t}readPackedBoolean(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readBoolean());return t}readPackedFloat(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFloat());return t}readPackedDouble(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readDouble());return t}readPackedFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed32());return t}readPackedSFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed32());return t}readPackedFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed64());return t}readPackedSFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed64());return t}readPackedEnd(){return this.type===Lr?this.readVarint()+this.pos:this.pos+1}nextField(t=this.length){if(this.pos===this._valueStart&&this.skip(this.type),this.pos>=t)return 0;let e=this.readVarint();return this.type=e&7,this._valueStart=this.pos,e>>>3}skip(t){let e=t&7;if(e===ca)for(;this.buf[this.pos++]>127;);else if(e===Lr)this.pos=this.readVarint()+this.pos;else if(e===ua)this.pos+=4;else if(e===ha)this.pos+=8;else throw new Error(`Unimplemented type: ${e}`)}};function fa(s,t,e){let n=e.buf,i,r;if(r=n[e.pos++],i=(r&112)>>4,r<128||(r=n[e.pos++],i|=(r&127)<<3,r<128)||(r=n[e.pos++],i|=(r&127)<<10,r<128)||(r=n[e.pos++],i|=(r&127)<<17,r<128)||(r=n[e.pos++],i|=(r&127)<<24,r<128)||(r=n[e.pos++],i|=(r&1)<<31,r<128))return Je(s,i,t);throw new Error("Expected varint not more than 10 bytes")}function Je(s,t,e){return e?t*4294967296+(s>>>0):(t>>>0)*4294967296+(s>>>0)}function da(s,t,e){let n="",i=t;for(;i<e;){let r=s[i],o=null,c=r>239?4:r>223?3:r>191?2:1;if(i+c>e)break;let l,a,h;c===1?r<128&&(o=r):c===2?(l=s[i+1],(l&192)===128&&(o=(r&31)<<6|l&63,o<=127&&(o=null))):c===3?(l=s[i+1],a=s[i+2],(l&192)===128&&(a&192)===128&&(o=(r&15)<<12|(l&63)<<6|a&63,(o<=2047||o>=55296&&o<=57343)&&(o=null))):c===4&&(l=s[i+1],a=s[i+2],h=s[i+3],(l&192)===128&&(a&192)===128&&(h&192)===128&&(o=(r&15)<<18|(l&63)<<12|(a&63)<<6|h&63,(o<=65535||o>=1114112)&&(o=null))),o===null?(o=65533,c=1):o>65535&&(o-=65536,n+=String.fromCharCode(o>>>10&1023|55296),o=56320|o&1023),n+=String.fromCharCode(o),i+=c}return n}var Sn=Qn(Mn(),1),pa="https://tiles.openfreemap.org/planet",Dr=new Map;function os([s,t,e,n]){return[[[s,t],[e,t],[e,n],[s,n],[s,t]]]}function as(s,t){let[e,n,i,r]=t,o=[],c=[];for(let l=1;l<s.length;l++){let a=s[l-1],h=s[l],f=h[0]-a[0],g=h[1]-a[1],x=0,_=1,S=!0,T=[-f,f,-g,g],A=[a[0]-e,i-a[0],a[1]-n,r-a[1]];for(let I=0;I<4;I++){if(T[I]===0){A[I]<0&&(S=!1);continue}let F=A[I]/T[I];T[I]<0?x=Math.max(x,F):_=Math.min(_,F)}if(!S||x>_){c.length>1&&o.push(c),c=[];continue}let w=[a[0]+x*f,a[1]+x*g],P=[a[0]+_*f,a[1]+_*g];c.length&&Math.hypot(c.at(-1)[0]-w[0],c.at(-1)[1]-w[1])>1e-8&&(c.length>1&&o.push(c),c=[]),c.length||c.push(w),c.push(P)}return c.length>1&&o.push(c),o}var Fr=new Set(["office","bank","library","waste_basket","bollard","bicycle_parking","bus","post","drinking_water","bench","entrance","shelter","recycling","art_gallery","restaurant","cafe","fast_food","bar","ice_cream","fuel","telephone","toilets","fountain","playground","parking","information","shop","pub","bakery","supermarket","convenience","grocery","clothes","shoes","books","florist","hairdresser","beauty","pharmacy","optician","bicycle","butcher","greengrocer","deli","gift","jewelry","electronics","department_store"]),ii=new Set(["attraction","viewpoint","museum","monument","memorial","castle","historic","archaeological_site","cinema","theatre","theater","stadium","sports_centre","zoo","theme_park","park","art_gallery","library","college","university","place_of_worship","parking"]),Ur=s=>typeof(s.name||s["name:en"]||s.name_en||s.ref)=="string"?String(s.name||s["name:en"]||s.name_en||s.ref).slice(0,120):"",Nr=new Set(["grass","park","garden","flowerbed","meadow","recreation_ground","allotments","village_green","wood","forest","scrub","heath","sand","beach","rock","bare_rock","scree","wetland","ice","glacier","farmland","farm","orchard","vineyard","cemetery","pitch","playground","track","stadium","school","kindergarten","college","university","hospital","commercial","retail","industrial","railway","garages","military","zoo","theme_park","parking","residential","apron","runway","taxiway","dog_park","golf_course"]);function Or(s,t){if(s==="transportation_name"){let e=Ur(t);return e&&t.brunnel!=="tunnel"&&t.class!=="rail"?{labelType:"street",name:e,roadClass:t.class||"minor"}:null}if(s==="building"){if(t.hide_3d===!0||t.hide_3d===1||t.hide_3d==="true")return null;let e=Number(t.render_height),n=Number(t.render_min_height);return{building:"yes",...Number.isFinite(e)&&e>0?{height:String(e)}:{},min_height:String(Number.isFinite(n)&&n>0?n:0),...typeof t.colour=="string"?{colour:t.colour}:{}}}if(s==="water")return t.brunnel==="tunnel"?null:{natural:"water",...t.class?{water:t.class}:{}};if(s==="waterway")return t.brunnel==="tunnel"?null:{waterway:t.class||"stream"};if(s==="transportation"){if(t.brunnel==="tunnel"||Number(t.indoor)===1)return null;let e={...t.brunnel==="bridge"?{bridge:"yes"}:{},...Number(t.oneway)!==0&&t.oneway!=null?{oneway:"yes"}:{},...t.service?{service:t.service}:{},...t.surface?{surface:t.surface}:{}};if(t.class==="rail"||t.class==="transit")return{railway:t.subclass||"rail",...e};if(t.class==="pier")return{man_made:"pier"};if(t.class==="path")return{highway:{cycleway:"cycleway",steps:"steps",pedestrian:"pedestrian",platform:"platform",bridleway:"path",path:"path"}[t.subclass]||"footway",...e};let n={motorway:"motorway",trunk:"trunk",primary:"primary",secondary:"secondary",tertiary:"tertiary",minor:"residential",service:"service",track:"track",raceway:"service",busway:"service"}[t.class];return n?{highway:n,...e}:null}if(s==="landcover"||s==="landuse"||s==="aeroway"){let e=Nr.has(t.subclass)?t.subclass:t.class;return Nr.has(e)?{area:e}:null}if(s==="poi"){let e=t.class,n=t.subclass,i=Ur(t);return!Fr.has(e)&&!Fr.has(n)&&!(i&&(ii.has(e)||ii.has(n)))?null:{poi:e,...n?{subclass:n}:{},...i?{name:i}:{},...t.level!=null?{level:String(t.level)}:{},...i&&(ii.has(e)||ii.has(n))?{labelType:"attraction",rank:Number(t.rank)||20}:{}}}return null}function ma(s){let t=2166136261;for(let e of s)t=Math.imul(t^e.charCodeAt(0),16777619);return t>>>0}var Ft=8,ga=["water","waterway","landcover","landuse","aeroway","transportation","transportation_name","building","poi"];function ls(s,t,e,n){let i=n/Ft,r=s.x*n+t*i,o=s.y*n+e*i;return[r,o,r+i,o+i]}function cs(s){let t=1/0,e=1/0,n=-1/0,i=-1/0;for(let r of s)for(let[o,c]of r)t=Math.min(t,o),e=Math.min(e,c),n=Math.max(n,o),i=Math.max(i,c);return[t,e,n,i]}function xa(s,t){let e=new ei(new ni(s)),n=4096,i=n*2**t.z,r=[t.x*n,t.y*n,(t.x+1)*n,(t.y+1)*n],o=f=>f.map(([g,x])=>({lon:g/i*360-180,lat:Math.atan(Math.sinh(Math.PI*(1-2*x/i)))*180/Math.PI})),c=(f,g)=>{let x=n/Ft;return Math.min(Ft-1,Math.max(0,Math.floor((f-r[0])/x)))+Math.min(Ft-1,Math.max(0,Math.floor((g-r[1])/x)))*Ft},l=([f,g,x,_])=>{let S=n/Ft,T=[],A=Math.max(0,Math.floor((f-r[0])/S)),w=Math.min(Ft-1,Math.floor((x-r[0])/S)),P=Math.max(0,Math.floor((g-r[1])/S)),I=Math.min(Ft-1,Math.floor((_-r[1])/S));for(let F=P;F<=I;F++)for(let U=A;U<=w;U++)T.push([U,F]);return T},a=[],h=new Map;for(let f of ga){let g=e.layers[f];if(g)for(let x=0;x<g.length;x++){let _=g.feature(x),S=Or(f,_.properties);if(!S)continue;let T=n/_.extent,A=I=>I.map(F=>[t.x*n+F.x*T,t.y*n+F.y*T]),w=_.loadGeometry(),P=ma(f+":"+(_.id??x)+":"+JSON.stringify(S));if(_.type===1)for(let I of w)for(let F of A(I))F[0]>=r[0]&&F[0]<r[2]&&F[1]>=r[1]&&F[1]<r[3]&&a.push({id:P,tags:S,kind:2,chunk:c(F[0],F[1]),geometry:o([F])});else if(_.type===2)for(let I of w)for(let F of as(A(I),r))for(let[U,B]of l(cs([F])))for(let O of as(F,ls(t,U,B,n)))a.push({id:P,tags:S,kind:0,chunk:U+B*Ft,geometry:o(O)});else if(_.type===3){let I=Sn.default.intersection(is(w).map(U=>U.map(A)),os(r));if(!I.length)continue;let F=f+":"+(_.id??"n"+x)+":"+JSON.stringify(S);h.has(F)||h.set(F,{id:P,tags:S,polygons:[]}),h.get(F).polygons.push(...I)}}}for(let{id:f,tags:g,polygons:x}of h.values()){let _=x.length>1?Sn.default.union(...x):x;for(let S of _){let T=cs(S),A=l(T);if(g.building||A.length===1){let[w,...P]=S;a.push({id:f,tags:g,kind:1,chunk:c((T[0]+T[2])/2,(T[1]+T[3])/2),geometry:o(w),holes:P.map(o)});continue}for(let[w,P]of A)for(let[I,...F]of Sn.default.intersection([S],os(ls(t,w,P,n))))a.push({id:f,tags:g,kind:1,chunk:w+P*Ft,geometry:o(I),holes:F.map(o)})}}return a}async function hs(s,t){let e=Dr.get(s);if(!e||Date.now()-e.loadedAt>900*1e3){let n=await(await zr(s,t)).json();if(!Array.isArray(n.tiles)||!n.tiles[0]||n.maxzoom<13)throw new Error("This map source does not provide the detailed vector tiles needed for the 3D world.");e={data:n,loadedAt:Date.now()},Dr.set(s,e)}return e.data}async function Br(s,{signal:t,tileJSONUrl:e=pa}={}){let n=AbortSignal.any([...t?[t]:[],AbortSignal.timeout(3e4)]),i=await hs(e,n),o=new URL(i.tiles[0],e).href.replace(/\{z\}|%7Bz%7D/gi,String(s.z)).replace(/\{x\}|%7Bx%7D/gi,String(s.x)).replace(/\{y\}|%7By%7D/gi,String(i.scheme==="tms"?2**s.z-1-s.y:s.y)),c=new Uint8Array(await(await zr(o,n)).arrayBuffer());return n.throwIfAborted(),xa(c,s)}function ya(s={}){return s.building||s["building:part"]?{...s,building:s.building||s["building:part"],...s["building:colour"]?{colour:s["building:colour"]}:{},min_height:s.min_height||(parseFloat(s["building:min_level"])*3.4||0).toString()}:s.amenity==="fuel"?{...s,poi:"fuel"}:s.highway?Or("transportation",{class:{residential:"minor",unclassified:"minor",living_street:"minor",footway:"path",path:"path",pedestrian:"path",cycleway:"path",steps:"path"}[s.highway]||s.highway,subclass:s.highway,...s.bridge==="yes"?{brunnel:"bridge"}:{}}):s.natural==="water"||s.waterway==="riverbank"?{natural:"water"}:s.leisure==="park"?{area:"park"}:s.landuse==="grass"?{area:"grass"}:null}function kr(s,t=14){let e=new Map,n=4096,i=n*2**t,r=({lat:l,lon:a})=>[(a+180)/360*i,(1-Math.asinh(Math.tan(l*Math.PI/180))/Math.PI)/2*i],o=l=>l.map(([a,h])=>({lon:a/i*360-180,lat:Math.atan(Math.sinh(Math.PI*(1-2*h/i)))*180/Math.PI})),c=l=>(e.has(l)||e.set(l,[]),e.get(l));for(let l of s){let a=ya(l.tags);if(!a)continue;if(a.poi==="fuel"){let A=l.geometry?.[0]||l;if(Number.isFinite(A.lat)&&Number.isFinite(A.lon)){let[w,P]=r(A),I=Math.floor(w/n),F=Math.floor(P/n),U=Math.floor((w/n-I)*8)+Math.floor((P/n-F)*8)*8;c(I+"/"+F).push({id:l.id||0,tags:a,kind:2,chunk:U,geometry:[{lat:A.lat,lon:A.lon}]})}continue}if(!l.geometry?.length)continue;let h=l.geometry.map(r),f=(l.holes||[]).map(A=>A.map(r)),g=h.length>3&&h[0][0]===h.at(-1)[0]&&h[0][1]===h.at(-1)[1],[x,_,S,T]=cs([h]);if(a.building){let A=(x+S)/2,w=(_+T)/2,P=Math.floor(A/n),I=Math.floor(w/n),F=Math.min(7,Math.floor((A/n-P)*Ft))+Math.min(7,Math.floor((w/n-I)*Ft))*Ft;c(P+"/"+I).push({id:l.id||0,tags:a,kind:1,chunk:F,geometry:l.geometry,holes:l.holes||[]});continue}for(let A=Math.floor(x/n);A<=Math.floor(S/n);A++)for(let w=Math.floor(_/n);w<=Math.floor(T/n);w++){let P={x:A,y:w,z:t};for(let I=0;I<Ft;I++)for(let F=0;F<Ft;F++){let U=ls(P,F,I,n);if(S<U[0]||x>U[2]||T<U[1]||_>U[3])continue;let B=F+I*Ft;if(g&&!a.highway)for(let[O,...H]of Sn.default.intersection([[h,...f]],os(U)))c(A+"/"+w).push({id:l.id||0,tags:a,kind:1,chunk:B,geometry:o(O),holes:H.map(o)});else for(let O of as(h,U))c(A+"/"+w).push({id:l.id||0,tags:a,kind:0,chunk:B,geometry:o(O)})}}}return e}async function zr(s,t){let e=await fetch(s,{signal:t});if(!e.ok)throw new Error("OpenFreeMap is unavailable right now. Please try again shortly.");return e}function Vr(s){let t=[],e=new Map,n=0,i=0;for(let S of s)n+=1+(S.holes?.length||0),i+=S.geometry.length+(S.holes||[]).reduce((T,A)=>T+A.length,0);let r=new Float64Array(s.length),o=new Uint32Array(s.length),c=new Uint8Array(s.length),l=new Uint8Array(s.length),a=new Uint32Array(s.length+1),h=new Uint32Array(n+1),f=new Float64Array(i*2),g=0,x=0,_=S=>{for(let T of S)f[x*2]=T.lat,f[x*2+1]=T.lon,x++;h[++g]=x};return s.forEach((S,T)=>{let A=JSON.stringify(S.tags);e.has(A)||(e.set(A,t.length),t.push(S.tags)),r[T]=S.id,o[T]=e.get(A),c[T]=S.kind??(Array.isArray(S.holes)?1:0),l[T]=S.chunk??0,_(S.geometry),(S.holes||[]).forEach(_),a[T+1]=g}),{tagTable:t,ids:r,tagIndex:o,kind:c,chunk:l,elementRings:a,ringPoints:h,coords:f}}var us=class{constructor(t,e){this.packed=t,this.index=e,this.id=t.ids[e],this.tags=t.tagTable[t.tagIndex[e]],this.kind=t.kind[e],this.chunk=t.chunk[e]}ring(t){let{ringPoints:e,coords:n}=this.packed,i=[];for(let r=e[t];r<e[t+1];r++)i.push({lat:n[r*2],lon:n[r*2+1]});return i}get first(){let t=this.packed.ringPoints[this.packed.elementRings[this.index]];return{lat:this.packed.coords[t*2],lon:this.packed.coords[t*2+1]}}get geometry(){return this._geometry??=this.ring(this.packed.elementRings[this.index])}get holes(){if(this.kind!==1)return;let t=[];for(let e=this.packed.elementRings[this.index]+1;e<this.packed.elementRings[this.index+1];e++)t.push(this.ring(e));return t}};function _a(s){return Array.from({length:s.ids.length},(t,e)=>new us(s,e))}function Hr(s){let t=new Map;return _a(s).forEach(e=>{t.has(e.chunk)||t.set(e.chunk,[]),t.get(e.chunk).push(e)}),t}function bt(s,t,e){return[((t-e.lon+540)%360-180)*111320*Math.cos(e.lat*Math.PI/180),-(s-e.lat)*110540]}function ve(s={}){let t=parseFloat(s.height);if(Number.isFinite(t)&&t>0)return Math.min(1e4,/(?:ft|feet|')/i.test(String(s.height))?t*.3048:t);let e=parseFloat(s["building:levels"]);return Number.isFinite(e)&&e>0?Math.min(1e4,e*3.4):{house:8,residential:14,apartments:20,commercial:24,church:24,garage:4,industrial:9}[s.building]||15}function lt(s,t,e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){let[o,c]=e[i],[l,a]=e[r];c>t!=a>t&&s<(l-o)*(t-c)/(a-c)+o&&(n=!n)}return n}var li=Qn(Mn(),1);var fs=Qn(Mn(),1);var va="https://services2.arcgis.com/FiaPA4ga0iQKduv3/arcgis/rest/services/USA_Structures_View/FeatureServer/0/query";var ds=2e3,Ma=3,Sa=[[24.4,49.5,-125,-66.8],[51,71.6,-180,-129.9],[18.8,22.4,-160.5,-154.6],[17.6,18.6,-67.4,-64.5],[13.2,13.7,144.6,145]],Gr=(s,t)=>Sa.some(([e,n,i,r])=>s>=e&&s<=n&&t>=i&&t<=r);function ba(s,t=0){let e=new URL(va);for(let[n,i]of Object.entries({f:"geojson",where:"1=1",geometry:[s.west,s.south,s.east,s.north].map(r=>r.toFixed(6)).join(","),geometryType:"esriGeometryEnvelope",inSR:4326,outSR:4326,spatialRel:"esriSpatialRelIntersects",outFields:"OBJECTID,OCC_CLS,PRIM_OCC,HEIGHT,SOURCE",geometryPrecision:7,orderByFields:"OBJECTID",resultOffset:t,resultRecordCount:ds}))e.searchParams.set(n,i);return e.href}async function Wr(s,{signal:t}={}){let e=[];for(let n=0;n<Ma;n++){let i=await fetch(ba(s,n*ds),{signal:AbortSignal.any([...t?[t]:[],AbortSignal.timeout(12e3)])});if(!i.ok)throw new Error("Building footprints are temporarily unavailable ("+i.status+").");let r=await i.json();if(r.error)throw new Error("The building footprint lookup could not finish.");if(e.push(...r.features||[]),!r.properties?.exceededTransferLimit&&!r.exceededTransferLimit&&(r.features||[]).length<ds)break}return Ea(e)}function wa(s={}){let t=String(s.OCC_CLS||""),e=String(s.PRIM_OCC||""),n=/single family|manufactured|mobile/i.test(e)?"house":/multi/i.test(e)?"apartments":/nursing|dormitor|hotel|lodging/i.test(e)||t==="Residential"?"residential":t==="Commercial"?/retail/i.test(e)?"retail":"commercial":t==="Industrial"?"industrial":t==="Education"?/college|universit/i.test(e)?"university":"school":t==="Government"?"civic":t==="Agriculture"?"farm_auxiliary":t==="Assembly"?/relig|church|worship/i.test(e)?"church":"public":"yes",i={building:n,structure:"building",fillIn:"yes",footprintSource:"usa-structures"},r=Number(s.HEIGHT);if(Number.isFinite(r)&&r>=2.5&&r<400)i.height=String(Math.round(r*10)/10),i.heightSource="footprints";else{i.heightSource="estimated";let o={house:0,apartments:3,residential:3,university:3,school:2,industrial:0,church:0}[n]??2;o&&(i["building:levels"]=String(o))}return i}function Ea(s=[]){let t=[];for(let e of s){let n=e.geometry,i=e.id??e.properties?.OBJECTID;if(!n||i==null)continue;(n.type==="Polygon"?[n.coordinates]:n.type==="MultiPolygon"?n.coordinates:[]).forEach((o,c)=>{let[l,...a]=o.map(h=>h.filter(f=>Number.isFinite(f[0])&&Number.isFinite(f[1])).map(([f,g])=>({lat:g,lon:f})));!l||l.length<4||t.push({id:-(1e9+Number(i)*4+c),osmId:"fp"+i+(c?":"+c:""),kind:1,tags:wa(e.properties),geometry:l,holes:a.filter(h=>h.length>=4)})})}return t}var Ta=s=>{let t=111320*Math.cos(s*Math.PI/180);return e=>[e.lon*t,e.lat*110540]},si=(s,t,e)=>(t[0]-s[0])*(e[1]-s[1])-(t[1]-s[1])*(e[0]-s[0]),Aa=(s,t,e,n)=>si(s,t,e)*si(s,t,n)<0&&si(e,n,s)*si(e,n,t)<0;function Xr(s,t){let e=Ta(s.geometry[0].lat),n=s.geometry.map(e),i=(s.holes||[]).map(o=>o.map(e)),r=o=>lt(o[0],o[1],n)&&!i.some(c=>lt(o[0],o[1],c));for(let o of t){let c=o.tags||{};if(c.covered==="yes"||c.tunnel||c.indoor==="yes"||c.bridge||c.service==="drive-through"||Number(c.layer)>0||Number(c.layer)<0)continue;let l=o.geometry.map(e);for(let a=0;a<l.length;a++)if(r(l[a])||a&&n.filter((h,f)=>f&&Aa(l[a-1],l[a],n[f-1],h)).length>=2)return!0}return!1}function qr(s,t){if(!t.length)return 0;let e=i=>i.map(r=>[Math.round(r.lon*1e7),Math.round(r.lat*1e7)]),n=i=>i.reduce((r,o,c)=>r+(c?-1:1)*Math.abs(o.reduce((l,a,h)=>{let f=o[(h+1)%o.length];return l+a[0]*f[1]-f[0]*a[1]},0))/2,0);try{let i=[e(s.geometry),...(s.holes||[]).map(e)],r=n(i);return r?fs.default.intersection([i],fs.default.union(...t.map(c=>[[e(c.geometry),...(c.holes||[]).map(e)]]))).reduce((c,l)=>c+n(l),0)/r:1}catch{return 1}}function ps(s={}){return s.structure?s.structure:s.building==="carport"?"carport":s.building==="roof"||s.amenity==="shelter"||s.building==="canopy"?"canopy":s["generator:source"]==="solar"&&(!s.building||s.building==="solar_panel")?"solar":s.building==="parking"||s.parking==="multi-storey"?"garage":s.building==="greenhouse"?"greenhouse":"building"}var Gt=s=>["canopy","carport","solar"].includes(ps(s));function pe(s={}){let t=ps(s),e=Gt(s),n=t==="solar"||s.solar==="yes",i=parseFloat(s.height),r=s.min_height!=null?Ra(s.min_height):parseFloat(s["building:min_level"])*3.4,o=Number.isFinite(i)&&i>0?ve(s):e?t==="solar"&&!s.parkingCanopy&&!s.rooftop?1.4:4:s.building==="shed"?3.5:t==="greenhouse"?4:ve(s);return{kind:t,solar:n,open:e,top:o,base:e?Math.max(0,Number.isFinite(r)&&r>0?Math.min(r,o-.12):o-.22):Math.min(o-.01,Math.max(0,Number.isFinite(r)?r:0))}}function Ra(s){let t=parseFloat(s);return/(?:ft|feet|')/i.test(String(s))?t*.3048:t}function Zr(s,t,e=[]){let n=Math.min(...s.map(a=>a[0])),i=Math.max(...s.map(a=>a[0])),r=Math.min(...s.map(a=>a[1])),o=Math.max(...s.map(a=>a[1])),c=[];for(let[a,h,f,g,x,_]of e){if(!_||Math.max(a,f)+x<n||Math.min(a,f)-x>i||Math.max(h,g)+x<r||Math.min(h,g)-x>o)continue;let S=f-a,T=g-h,A=Math.hypot(S,T);if(A<.1)continue;let w=x+.35,P=-T/A*w,I=S/A*w,F=S/A*.4,U=T/A*.4;c.push([[[a-F+P,h-U+I],[f+F+P,g+U+I],[f+F-P,g+U-I],[a-F-P,h-U-I],[a-F+P,h-U+I]]])}if(!c.length)return[[s,...t]];let l=a=>a.map(h=>h.map(([f,g])=>[Math.round(f*1e3),Math.round(g*1e3)]));try{return li.default.difference([l([s,...t])],...c.map(a=>[l(a)])).map(a=>a.map(h=>h.map(([f,g])=>[f/1e3,g/1e3])))}catch{return[[s,...t]]}}var ri=s=>Math.abs(s.reduce((t,e,n)=>{let i=s[(n+1)%s.length];return t+e[0]*i[1]-i[0]*e[1]},0))/2,oi=s=>[s.geometry,...s.holes||[]].map(t=>t.map(e=>[Math.round(e.lon*1e7),Math.round(e.lat*1e7)]));function le(s,t){try{let e=oi(s),n=oi(t),i=ri(e[0])-e.slice(1).reduce((r,o)=>r+ri(o),0);return i?li.default.intersection([e],[n]).reduce((r,o)=>r+ri(o[0])-o.slice(1).reduce((c,l)=>c+ri(l),0),0)/i:0}catch{return 0}}var ai=s=>{let t=ci(s);return{lat:(t.south+t.north)/2,lon:(t.west+t.east)/2}},bn=(s,t)=>lt(t.lon,t.lat,s.geometry.map(e=>[e.lon,e.lat]))&&!(s.holes||[]).some(e=>lt(t.lon,t.lat,e.map(n=>[n.lon,n.lat])));function ci(s){return s.geometry.reduce((t,e)=>({west:Math.min(t.west,e.lon),east:Math.max(t.east,e.lon),south:Math.min(t.south,e.lat),north:Math.max(t.north,e.lat)}),{west:1/0,east:-1/0,south:1/0,north:-1/0})}function je(s){let t=new Map,e=[],n=i=>{let r=ci(i),o=[];if((r.east-r.west)*(r.north-r.south)>.004)return null;for(let c=Math.floor(r.west*1e3);c<=Math.floor(r.east*1e3);c++)for(let l=Math.floor(r.south*1e3);l<=Math.floor(r.north*1e3);l++)o.push(c+","+l);return o};for(let i of s){let r=n(i);if(!r){e.push(i);continue}for(let o of r)t.has(o)||t.set(o,[]),t.get(o).push(i)}return i=>{let r=n(i);return r?[...new Set([...e,...r.flatMap(o=>t.get(o)||[])])]:s}}var Ke=(s,t)=>s&&t&&Math.abs(s.lat-t.lat)<1e-8&&Math.abs(s.lon-t.lon)<1e-8;function Ca(s){let t=new Map((s.elements||[]).filter(n=>n.type==="node").map(n=>[n.id,{lat:n.lat,lon:n.lon}])),e=new Map((s.elements||[]).filter(n=>n.type==="way").map(n=>[n.id,{...n,geometry:n.geometry||(n.nodes?.every(i=>t.has(i))?n.nodes.map(i=>t.get(i)):void 0)}]));return{...s,elements:(s.elements||[]).map(n=>n.type==="way"?e.get(n.id):n.type==="relation"?{...n,members:(n.members||[]).map(i=>({...i,geometry:i.geometry||e.get(i.ref)?.geometry}))}:n)}}function Yr(s){let t=s.filter(n=>n.geometry?.length>1).map(n=>n.geometry.slice()),e=[];for(;t.length;){let n=t.pop(),i=!0;for(;!Ke(n[0],n.at(-1))&&i;){i=!1;for(let r=0;r<t.length;r++){let o=t[r];if(Ke(n.at(-1),o.at(-1))&&(o=o.slice().reverse()),Ke(n.at(-1),o[0])){n.push(...o.slice(1)),t.splice(r,1),i=!0;break}if(Ke(n[0],o[0])&&(o=o.slice().reverse()),Ke(n[0],o.at(-1))){n=[...o.slice(0,-1),...n],t.splice(r,1),i=!0;break}}}n.length>=4&&Ke(n[0],n.at(-1))&&e.push(n)}return e}function ms(s){s=Ca(s);let t=[],e=[],n=new Set;for(let o of s.elements||[]){if(o.type!=="relation"){e.push(o);continue}if(o.tags?.type!=="multipolygon")continue;let c=Yr((o.members||[]).filter(a=>a.role!=="inner")),l=Yr((o.members||[]).filter(a=>a.role==="inner"));if(c.length){for(let a of o.members||[])n.add(a.ref);c.forEach(a=>{let h=ci({geometry:a});e.push({...o,id:-o.id,osmId:"r"+o.id+":"+h.west.toFixed(7)+":"+h.south.toFixed(7),geometry:a,holes:l.filter(f=>bn({geometry:a},f[0]))})})}}for(let o of e){if(o.type!=="relation"&&n.has(o.id))continue;if(o.tags?.highway&&o.geometry?.length>=2){if(o.tags.tunnel==="yes"||o.tags.indoor==="yes"||Number(o.tags.layer)<0)continue;t.push({id:o.id,osmId:"w"+o.id,kind:0,tags:{...o.tags,detailRoad:"yes"},geometry:o.geometry});continue}if(!o.tags||!o.geometry||o.geometry.length<4)continue;let c=o.geometry.filter(h=>Number.isFinite(h.lat)&&Number.isFinite(h.lon));if(c.length<4||Math.hypot(c[0].lat-c.at(-1).lat,c[0].lon-c.at(-1).lon)>1e-6)continue;let l=o.tags,a={...l};if(!(l.building==="no"||l["building:part"]==="no"||l.location==="underground"||l.indoor==="yes")){if(l.amenity==="parking"&&!l.building&&!l["building:part"]&&l.parking!=="multi-storey"&&l.parking!=="underground")a.area="parking";else if(l.building||l["building:part"]||l.amenity==="shelter"||l["generator:source"]==="solar")a.building=l.building||l["building:part"]||(l["generator:source"]==="solar"?"solar_panel":"roof"),a.structure=ps(a),l["building:min_level"]&&!l.min_height&&(a.min_height=String(parseFloat(l["building:min_level"])*3.4)),a.heightSource=l.height?"measured":l["building:levels"]?"levels":"estimated";else continue;t.push({id:o.id,osmId:o.osmId||"w"+o.id,kind:1,tags:a,geometry:c,holes:o.holes||[]})}}let i=t.filter(o=>o.tags.area==="parking"),r=t.filter(o=>o.tags["generator:source"]==="solar");for(let o of t){if(o.tags.area||o.tags.detailRoad)continue;let c=ai(o),l=i.find(a=>bn(a,c));l&&Gt(o.tags)&&(o.tags.parkingCanopy="yes",o.tags.height||(o.tags.height="4")),o.tags["generator:source"]==="solar"?(o.tags.solar="yes",Gt(o.tags)&&(o.tags["generator:location"]==="roof"||o.tags.location==="roof")&&(o.tags.rooftop="yes"),["roof","carport"].includes(o.tags.building)&&(o.tags.structure=o.tags.building==="carport"?"carport":"canopy",o.tags.parkingCanopy=l?"yes":o.tags.parkingCanopy)):Gt(o.tags)&&r.some(a=>le(o,a)>.1||le(a,o)>.8)&&(o.tags.solar="yes")}return t.filter(o=>o.tags.structure!=="solar"||!t.some(c=>c!==o&&["canopy","carport"].includes(c.tags.structure)&&le(o,c)>.8))}function $r(s,t,e){let n=t.filter(w=>w.tags.fillIn);t=t.filter(w=>!w.tags.fillIn);let i=2**e.z,r=w=>{let P=(w.lon+180)/360*i,I=(1-Math.asinh(Math.tan(w.lat*Math.PI/180))/Math.PI)/2*i;return Math.floor(P)===e.x&&Math.floor(I)===e.y},o=w=>{let P=(w.lon+180)/360*i,I=(1-Math.asinh(Math.tan(w.lat*Math.PI/180))/Math.PI)/2*i;return Math.min(7,Math.floor((P-e.x)*8))+Math.min(7,Math.floor((I-e.y)*8))*8},c=t.filter(w=>w.tags.building),l=je(c),a=je(s.filter(w=>w.tags.building)),h=je(t.filter(w=>w.tags.area==="parking")),f=new Set,g=[];for(let w of t){if(w.tags.detailRoad)continue;let P=ai(w);if(!r(P))continue;let I={...w,tags:{...w.tags}},F=a(w).filter(U=>le(w,U)>.65||le(U,w)>.85).sort((U,B)=>le(w,B)-le(w,U));if(I.tags.building&&!Gt(I.tags)&&!I.tags.height&&!I.tags["building:levels"]){let U=F.find(B=>parseFloat(B.tags.height)>0&&parseFloat(B.tags.height)!==5);U&&(I.tags.height=U.tags.height,I.tags.heightSource="tiles")}if(I.tags.rooftop&&!I.tags.parkingCanopy){let U=[...l(w),...a(w)].filter(B=>B!==w&&!Gt(B.tags)&&bn(B,P)).sort((B,O)=>ve(O.tags)-ve(B.tags))[0];U&&(I.tags.height=String(ve(U.tags)+.35),I.tags.min_height=String(ve(U.tags)+.15))}I.chunk=o(P),g.push(I)}for(let w of s){if(w.tags.area==="parking"&&h(w).some(I=>le(w,I)>.72)&&f.add(w),!w.tags.building)continue;let P=ai(w);for(let I of l(w))if(!(I.tags.rooftop&&!I.tags.parkingCanopy)&&le(w,I)>.72){f.add(w);break}}let x=je(g.filter(w=>w.tags["building:part"]&&!Gt(w.tags)&&pe(w.tags).base<.1)),_=g.flatMap(w=>{if(!w.tags.building||w.tags["building:part"]||Gt(w.tags))return[w];let P=x(w).filter(I=>le(I,w)>.9);if(!P.length)return[w];try{return li.default.difference([oi(w)],...P.map(I=>[oi(I)])).map(([I,...F])=>({...w,geometry:I.map(([U,B])=>({lon:U/1e7,lat:B/1e7})),holes:F.map(U=>U.map(([B,O])=>({lon:B/1e7,lat:O/1e7})))}))}catch{return[w]}}),S=je(t.filter(w=>w.tags.detailRoad)),T=s.filter(w=>!f.has(w)).map(w=>{if(!w.tags.highway||w.kind!==0)return w;let P=S(w).map(U=>({r:U,score:Pa(w,U)})).filter(U=>U.score>.75).sort((U,B)=>B.score-U.score);if(!P.length)return w;let I=P[0].r.tags,F={...w.tags,highway:I.highway};for(let U of["width","lanes","surface","service","name"])I[U]&&(F[U]=I[U]);return I.oneway&&(F.oneway=["yes","1","-1"].includes(I.oneway)?"yes":void 0),{...w,tags:F}}),A=T.filter(w=>w.tags.building||w.tags.highway||w.tags.area==="parking");return[...T,..._,...Ia(n,[...A,..._,...t.filter(w=>w.tags.detailRoad||w.tags.area==="parking")],r,o)]}function Ia(s,t,e,n){if(!s.length)return[];let i=l=>ci(l),r=(l,a)=>l.west<=a.east&&a.west<=l.east&&l.south<=a.north&&a.south<=l.north,o=je(t),c=[];for(let l of s){let a=ai(l);if(!e(a))continue;let h=i(l),f=o(l).filter(_=>r(h,i(_))),g=f.filter(_=>_.tags.building&&_.kind===1),x=f.filter(_=>_.tags.highway&&_.kind===0&&_.geometry.length>1);g.some(_=>bn(_,a))||qr(l,g)>.2||g.some(_=>le(_,l)>.3)||Xr(l,x)||!l.tags.height&&f.some(_=>_.tags.area==="parking"&&bn(_,a))||c.push({...l,tags:{...l.tags},chunk:n(a)})}return c}function Pa(s,t){let e=Math.cos(s.geometry[0].lat*Math.PI/180),n=c=>[c.lon*111320*e,c.lat*110540],i=t.geometry.map(n),r=0,o=0;for(let c=1;c<s.geometry.length;c++){let l=n(s.geometry[c-1]),a=n(s.geometry[c]),h=a[0]-l[0],f=a[1]-l[1],g=Math.hypot(h,f);if(!g)continue;o+=g;let x=(l[0]+a[0])/2,_=(l[1]+a[1])/2;for(let S=1;S<i.length;S++){let T=i[S-1],A=i[S],w=A[0]-T[0],P=A[1]-T[1],I=Math.hypot(w,P);if(!I||Math.abs((h*w+f*P)/(g*I))<.94)continue;let F=Math.max(0,Math.min(1,((x-T[0])*w+(_-T[1])*P)/(I*I)));if(Math.hypot(x-T[0]-F*w,_-T[1]-F*P)<1.3){r+=g;break}}}return o?r/o:0}function La(s,t){let{minX:e,minZ:n,maxX:i,maxZ:r}=s,o=Math.max(4,(i-e)/96,(r-n)/96),c=Math.max(1,Math.ceil((i-e)/o)),l=Math.max(1,Math.ceil((r-n)/o)),a=new Int32Array(c*l);for(let f=0;f<l;f++)for(let g=0;g<c;g++)t.onRoad(e+(g+.5)*o,n+(f+.5)*o,.25)&&(a[g+f*c]=-1);let h=0;for(let f=0;f<a.length;f++){if(a[f])continue;let g=[f];a[f]=++h;for(let x of g)for(let _ of[x-c,x+c,x%c?x-1:-1,x%c!==c-1?x+1:-1])a[_]===0&&(a[_]=h,g.push(_))}return(f,g)=>a[Math.min(l-1,Math.max(0,Math.floor((g-n)/o)))*c+Math.min(c-1,Math.max(0,Math.floor((f-e)/o)))]}function hi(s){let t=[s.poi,s.amenity,s.shop,s.subclass,s.building,s["building:use"]];return t.some(e=>["fuel","gas_station","service_station"].includes(e))?"fuel":t.some(e=>["cafe","restaurant","fast_food","bakery","pub","bar"].includes(e))?"cafe":t.some(e=>["office","bank","government"].includes(e))||s.office&&s.office!=="no"?"office":t.some(e=>["retail","shop","supermarket","convenience","grocery","department_store","pharmacy"].includes(e))||s.shop?"market":t.some(e=>["house","residential","detached","apartments","terrace"].includes(e))?"home":t.some(e=>["school","college","university","library"].includes(e))?"library":""}function Jr({buildings:s,geo:t,roads:e,rect:n,origin:i,elements:r,cleared:o,orientedBox:c}){let l=La(n,e),a=new Map,h=[],f=[],g=[],x=r.filter(S=>S.kind===2&&hi(S.tags)).map(S=>({e:S,p:bt(S.geometry[0].lat,S.geometry[0].lon,i)}));for(let S of s){let{pts:T,holes:A}=t(S);if(T.length<3||o(T))continue;let w=pe(S.tags),P=c(T);if(!P){g.push({e:S,pts:T,holes:A,levels:w,frame:P});continue}let{cx:I,cz:F,halfLong:U,halfShort:B,ux:O,uz:H}=P,Y=l(I,F);a.has(Y)||a.set(Y,[]);let K=a.get(Y),et={e:S,pts:T,holes:A,levels:w,frame:P};K.push(et);let st=hi(S.tags);if(f.push([I,F,2*U,2*B,-Math.atan2(H,O),w.base,w.top,Y]),w.base>1||w.open||w.kind==="garage"||B<1.8||w.top<2.4)continue;let ot=x.find(({p:pt,used:ht})=>!ht&&Math.abs(pt[0]-I)<U+B&&Math.abs(pt[1]-F)<U+B&&lt(...pt,T)&&!A.some(Tt=>lt(...pt,Tt)));ot&&(ot.used=!0);let ut=st==="fuel"?"fuel":ot?hi(ot.e.tags):st;if(!ut&&!["yes","commercial","mixed_use"].includes(S.tags.building))continue;let xt=e.nearest(I,F,Math.min(115,U+45)),Rt,Mt=1/0;for(let pt=0;pt<T.length;pt++){let[ht,Tt]=T[pt],[gt,Pt]=T[(pt+1)%T.length],re=Math.hypot(ht-gt,Tt-Pt),$t=(ht+gt)*.5,Ht=(Tt+Pt)*.5,de=xt?Math.hypot($t-xt.x,Ht-xt.z)-Math.min(10,re)*.14:-re;de<Mt&&re>1.4&&(Rt=[$t,Ht],Mt=de)}Rt&&(et.venue={x:Rt[0],z:Rt[1],type:ut,name:String(ot?.e.tags.name||S.tags.name||"").slice(0,80),inferred:!ut,width:2*U,depth:2*B,seed:S.id})}let _=g;for(let S of a.values()){let T=S.some(A=>A.venue?.type==="office"||A.e.tags.building==="commercial");for(let A of S){_.push(A);let w=A.venue;w&&(w.type||(w.type=A.levels.top>=34||A.e.tags.building==="commercial"||T&&A.levels.top>=15?"office":"home"),h.push(w))}}for(let{p:[S,T],e:A,used:w}of x)w||h.push({x:S,z:T,type:hi(A.tags),name:String(A.tags.name||"").slice(0,80),seed:A.id,inferred:!1,point:!0});return{lots:_,masses:f,venues:h}}var Vs=0,Hs=1,Gs=2,Ws=3,Xs=4,qs=5,Ys=6,Zs=7;var $s=300;var Ts=1e3,Cn=1001,As=1002;var uo=1006;var fo=1008;var po=1009;var mo=1015;var go=1023;var Ln=2300,bi=2301,Mi=2302,Rs=2400,Cs=2401,Is=2402;var Js="",ie="srgb",Ps="srgb-linear",Ls="linear",Si="srgb";var Ds=35044;var In=2e3,Fs=2001;var cn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Gu=Math.PI/180,Da=180/Math.PI;function ki(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zt[s&255]+zt[s>>8&255]+zt[s>>16&255]+zt[s>>24&255]+"-"+zt[t&255]+zt[t>>8&255]+"-"+zt[t>>16&15|64]+zt[t>>24&255]+"-"+zt[e&63|128]+zt[e>>8&255]+"-"+zt[e>>16&255]+zt[e>>24&255]+zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]).toLowerCase()}function St(s,t,e){return Math.max(t,Math.min(e,s))}function Fa(s,t){return(s%t+t)%t}function gs(s,t,e){return(1-e)*s+e*t}function wn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Yt(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Lt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=St(this.x,t.x,e.x),this.y=St(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=St(this.x,t,e),this.y=St(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(St(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ue=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,c){let l=n[i+0],a=n[i+1],h=n[i+2],f=n[i+3],g=r[o+0],x=r[o+1],_=r[o+2],S=r[o+3];if(c===0){t[e+0]=l,t[e+1]=a,t[e+2]=h,t[e+3]=f;return}if(c===1){t[e+0]=g,t[e+1]=x,t[e+2]=_,t[e+3]=S;return}if(f!==S||l!==g||a!==x||h!==_){let T=1-c,A=l*g+a*x+h*_+f*S,w=A>=0?1:-1,P=1-A*A;if(P>Number.EPSILON){let F=Math.sqrt(P),U=Math.atan2(F,A*w);T=Math.sin(T*U)/F,c=Math.sin(c*U)/F}let I=c*w;if(l=l*T+g*I,a=a*T+x*I,h=h*T+_*I,f=f*T+S*I,T===1-c){let F=1/Math.sqrt(l*l+a*a+h*h+f*f);l*=F,a*=F,h*=F,f*=F}}t[e]=l,t[e+1]=a,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,o){let c=n[i],l=n[i+1],a=n[i+2],h=n[i+3],f=r[o],g=r[o+1],x=r[o+2],_=r[o+3];return t[e]=c*_+h*f+l*x-a*g,t[e+1]=l*_+h*g+a*f-c*x,t[e+2]=a*_+h*x+c*g-l*f,t[e+3]=h*_-c*f-l*g-a*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,c=Math.cos,l=Math.sin,a=c(n/2),h=c(i/2),f=c(r/2),g=l(n/2),x=l(i/2),_=l(r/2);switch(o){case"XYZ":this._x=g*h*f+a*x*_,this._y=a*x*f-g*h*_,this._z=a*h*_+g*x*f,this._w=a*h*f-g*x*_;break;case"YXZ":this._x=g*h*f+a*x*_,this._y=a*x*f-g*h*_,this._z=a*h*_-g*x*f,this._w=a*h*f+g*x*_;break;case"ZXY":this._x=g*h*f-a*x*_,this._y=a*x*f+g*h*_,this._z=a*h*_+g*x*f,this._w=a*h*f-g*x*_;break;case"ZYX":this._x=g*h*f-a*x*_,this._y=a*x*f+g*h*_,this._z=a*h*_-g*x*f,this._w=a*h*f+g*x*_;break;case"YZX":this._x=g*h*f+a*x*_,this._y=a*x*f+g*h*_,this._z=a*h*_-g*x*f,this._w=a*h*f-g*x*_;break;case"XZY":this._x=g*h*f-a*x*_,this._y=a*x*f-g*h*_,this._z=a*h*_+g*x*f,this._w=a*h*f+g*x*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],c=e[5],l=e[9],a=e[2],h=e[6],f=e[10],g=n+c+f;if(g>0){let x=.5/Math.sqrt(g+1);this._w=.25/x,this._x=(h-l)*x,this._y=(r-a)*x,this._z=(o-i)*x}else if(n>c&&n>f){let x=2*Math.sqrt(1+n-c-f);this._w=(h-l)/x,this._x=.25*x,this._y=(i+o)/x,this._z=(r+a)/x}else if(c>f){let x=2*Math.sqrt(1+c-n-f);this._w=(r-a)/x,this._x=(i+o)/x,this._y=.25*x,this._z=(l+h)/x}else{let x=2*Math.sqrt(1+f-n-c);this._w=(o-i)/x,this._x=(r+a)/x,this._y=(l+h)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(St(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,c=e._x,l=e._y,a=e._z,h=e._w;return this._x=n*h+o*c+i*a-r*l,this._y=i*h+o*l+r*c-n*a,this._z=r*h+o*a+n*l-i*c,this._w=o*h-n*c-i*l-r*a,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,c=o*t._w+n*t._x+i*t._y+r*t._z;if(c<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c):this.copy(t),c>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-c*c;if(l<=Number.EPSILON){let x=1-e;return this._w=x*o+e*this._w,this._x=x*n+e*this._x,this._y=x*i+e*this._y,this._z=x*r+e*this._z,this.normalize(),this}let a=Math.sqrt(l),h=Math.atan2(a,c),f=Math.sin((1-e)*h)/a,g=Math.sin(e*h)/a;return this._w=o*f+this._w*g,this._x=n*f+this._x*g,this._y=i*f+this._y*g,this._z=r*f+this._z*g,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kr.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kr.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,c=t.z,l=t.w,a=2*(o*i-c*n),h=2*(c*e-r*i),f=2*(r*n-o*e);return this.x=e+l*a+o*f-c*h,this.y=n+l*h+c*a-r*f,this.z=i+l*f+r*h-o*a,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=St(this.x,t.x,e.x),this.y=St(this.y,t.y,e.y),this.z=St(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=St(this.x,t,e),this.y=St(this.y,t,e),this.z=St(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,c=e.y,l=e.z;return this.x=i*l-r*c,this.y=r*o-n*l,this.z=n*c-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xs.copy(this).projectOnVector(t),this.sub(xs)}reflect(t){return this.sub(xs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(St(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xs=new W,Kr=new ue,ct=class s{constructor(t,e,n,i,r,o,c,l,a){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,c,l,a)}set(t,e,n,i,r,o,c,l,a){let h=this.elements;return h[0]=t,h[1]=i,h[2]=c,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],c=n[3],l=n[6],a=n[1],h=n[4],f=n[7],g=n[2],x=n[5],_=n[8],S=i[0],T=i[3],A=i[6],w=i[1],P=i[4],I=i[7],F=i[2],U=i[5],B=i[8];return r[0]=o*S+c*w+l*F,r[3]=o*T+c*P+l*U,r[6]=o*A+c*I+l*B,r[1]=a*S+h*w+f*F,r[4]=a*T+h*P+f*U,r[7]=a*A+h*I+f*B,r[2]=g*S+x*w+_*F,r[5]=g*T+x*P+_*U,r[8]=g*A+x*I+_*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],c=t[5],l=t[6],a=t[7],h=t[8];return e*o*h-e*c*a-n*r*h+n*c*l+i*r*a-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],c=t[5],l=t[6],a=t[7],h=t[8],f=h*o-c*a,g=c*l-h*r,x=a*r-o*l,_=e*f+n*g+i*x;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/_;return t[0]=f*S,t[1]=(i*a-h*n)*S,t[2]=(c*n-i*o)*S,t[3]=g*S,t[4]=(h*e-i*l)*S,t[5]=(i*r-c*e)*S,t[6]=x*S,t[7]=(n*l-a*e)*S,t[8]=(o*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,c){let l=Math.cos(r),a=Math.sin(r);return this.set(n*l,n*a,-n*(l*o+a*c)+o+t,-i*a,i*l,-i*(-a*o+l*c)+c+e,0,0,1),this}scale(t,e){return this.premultiply(ys.makeScale(t,e)),this}rotate(t){return this.premultiply(ys.makeRotation(-t)),this}translate(t,e){return this.premultiply(ys.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ys=new ct;function xo(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Us(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}var jr={};function Ns(s){s in jr||(jr[s]=!0,console.warn(s))}var Qr=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),to=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ua(){let s={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Si&&(i.r=be(i.r),i.g=be(i.g),i.b=be(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Si&&(i.r=ln(i.r),i.g=ln(i.g),i.b=ln(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Js?Ls:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Ns("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Ns("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ps]:{primaries:t,whitePoint:n,transfer:Ls,toXYZ:Qr,fromXYZ:to,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ie},outputColorSpaceConfig:{drawingBufferColorSpace:ie}},[ie]:{primaries:t,whitePoint:n,transfer:Si,toXYZ:Qr,fromXYZ:to,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ie}}}),s}var ne=Ua();function be(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ln(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Qe,wi=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Qe===void 0&&(Qe=Us("canvas")),Qe.width=t.width,Qe.height=t.height;let i=Qe.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Qe}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Us("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=be(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(be(e[n]/255)*255):e[n]=be(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Na=0,Ei=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Na++}),this.uuid=ki(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,c=i.length;o<c;o++)i[o].isDataTexture?r.push(_s(i[o].image)):r.push(_s(i[o]))}else r=_s(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function _s(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?wi.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Oa=0,vs=new W,hn=class s extends cn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Cn,i=Cn,r=uo,o=fo,c=go,l=po,a=s.DEFAULT_ANISOTROPY,h=Js){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Oa++}),this.uuid=ki(),this.name="",this.source=new Ei(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=a,this.format=c,this.internalFormat=null,this.type=l,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(vs).x}get height(){return this.source.getSize(vs).y}get depth(){return this.source.getSize(vs).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$s)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ts:t.x=t.x-Math.floor(t.x);break;case Cn:t.x=t.x<0?0:1;break;case As:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ts:t.y=t.y-Math.floor(t.y);break;case Cn:t.y=t.y<0?0:1;break;case As:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=$s;hn.DEFAULT_ANISOTROPY=1;var Le=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ce.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ce.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ce.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,c=r.count;o<c;o++)t.isMesh===!0?t.getVertexPosition(o,ce):ce.fromBufferAttribute(r,o),ce.applyMatrix4(t.matrixWorld),this.expandByPoint(ce);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ui.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ui.copy(n.boundingBox)),ui.applyMatrix4(t.matrixWorld),this.union(ui)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ce),ce.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(En),fi.subVectors(this.max,En),tn.subVectors(t.a,En),en.subVectors(t.b,En),nn.subVectors(t.c,En),Re.subVectors(en,tn),Ce.subVectors(nn,en),Oe.subVectors(tn,nn);let e=[0,-Re.z,Re.y,0,-Ce.z,Ce.y,0,-Oe.z,Oe.y,Re.z,0,-Re.x,Ce.z,0,-Ce.x,Oe.z,0,-Oe.x,-Re.y,Re.x,0,-Ce.y,Ce.x,0,-Oe.y,Oe.x,0];return!Ms(e,tn,en,nn,fi)||(e=[1,0,0,0,1,0,0,0,1],!Ms(e,tn,en,nn,fi))?!1:(di.crossVectors(Re,Ce),e=[di.x,di.y,di.z],Ms(e,tn,en,nn,fi))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ce).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ce).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Me[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Me[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Me[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Me[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Me[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Me[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Me[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Me[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Me),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Me=[new W,new W,new W,new W,new W,new W,new W,new W],ce=new W,ui=new Le,tn=new W,en=new W,nn=new W,Re=new W,Ce=new W,Oe=new W,En=new W,fi=new W,di=new W,Be=new W;function Ms(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Be.fromArray(s,r);let c=i.x*Math.abs(Be.x)+i.y*Math.abs(Be.y)+i.z*Math.abs(Be.z),l=t.dot(Be),a=e.dot(Be),h=n.dot(Be);if(Math.max(-Math.max(l,a,h),Math.min(l,a,h))>c)return!1}return!0}var Ba=new Le,Tn=new W,Ss=new W,Ti=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ba.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tn.subVectors(t,this.center);let e=Tn.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Tn,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ss.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tn.copy(t.center).add(Ss)),this.expandByPoint(Tn.copy(t.center).sub(Ss))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}};var Bt=class s{constructor(t,e,n,i,r,o,c,l,a,h,f,g,x,_,S,T){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,c,l,a,h,f,g,x,_,S,T)}set(t,e,n,i,r,o,c,l,a,h,f,g,x,_,S,T){let A=this.elements;return A[0]=t,A[4]=e,A[8]=n,A[12]=i,A[1]=r,A[5]=o,A[9]=c,A[13]=l,A[2]=a,A[6]=h,A[10]=f,A[14]=g,A[3]=x,A[7]=_,A[11]=S,A[15]=T,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/sn.setFromMatrixColumn(t,0).length(),r=1/sn.setFromMatrixColumn(t,1).length(),o=1/sn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),c=Math.sin(n),l=Math.cos(i),a=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let g=o*h,x=o*f,_=c*h,S=c*f;e[0]=l*h,e[4]=-l*f,e[8]=a,e[1]=x+_*a,e[5]=g-S*a,e[9]=-c*l,e[2]=S-g*a,e[6]=_+x*a,e[10]=o*l}else if(t.order==="YXZ"){let g=l*h,x=l*f,_=a*h,S=a*f;e[0]=g+S*c,e[4]=_*c-x,e[8]=o*a,e[1]=o*f,e[5]=o*h,e[9]=-c,e[2]=x*c-_,e[6]=S+g*c,e[10]=o*l}else if(t.order==="ZXY"){let g=l*h,x=l*f,_=a*h,S=a*f;e[0]=g-S*c,e[4]=-o*f,e[8]=_+x*c,e[1]=x+_*c,e[5]=o*h,e[9]=S-g*c,e[2]=-o*a,e[6]=c,e[10]=o*l}else if(t.order==="ZYX"){let g=o*h,x=o*f,_=c*h,S=c*f;e[0]=l*h,e[4]=_*a-x,e[8]=g*a+S,e[1]=l*f,e[5]=S*a+g,e[9]=x*a-_,e[2]=-a,e[6]=c*l,e[10]=o*l}else if(t.order==="YZX"){let g=o*l,x=o*a,_=c*l,S=c*a;e[0]=l*h,e[4]=S-g*f,e[8]=_*f+x,e[1]=f,e[5]=o*h,e[9]=-c*h,e[2]=-a*h,e[6]=x*f+_,e[10]=g-S*f}else if(t.order==="XZY"){let g=o*l,x=o*a,_=c*l,S=c*a;e[0]=l*h,e[4]=-f,e[8]=a*h,e[1]=g*f+S,e[5]=o*h,e[9]=x*f-_,e[2]=_*f-x,e[6]=c*h,e[10]=S*f+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ka,t,za)}lookAt(t,e,n){let i=this.elements;return jt.subVectors(t,e),jt.lengthSq()===0&&(jt.z=1),jt.normalize(),Ie.crossVectors(n,jt),Ie.lengthSq()===0&&(Math.abs(n.z)===1?jt.x+=1e-4:jt.z+=1e-4,jt.normalize(),Ie.crossVectors(n,jt)),Ie.normalize(),pi.crossVectors(jt,Ie),i[0]=Ie.x,i[4]=pi.x,i[8]=jt.x,i[1]=Ie.y,i[5]=pi.y,i[9]=jt.y,i[2]=Ie.z,i[6]=pi.z,i[10]=jt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],c=n[4],l=n[8],a=n[12],h=n[1],f=n[5],g=n[9],x=n[13],_=n[2],S=n[6],T=n[10],A=n[14],w=n[3],P=n[7],I=n[11],F=n[15],U=i[0],B=i[4],O=i[8],H=i[12],Y=i[1],K=i[5],et=i[9],st=i[13],ot=i[2],ut=i[6],xt=i[10],Rt=i[14],Mt=i[3],pt=i[7],ht=i[11],Tt=i[15];return r[0]=o*U+c*Y+l*ot+a*Mt,r[4]=o*B+c*K+l*ut+a*pt,r[8]=o*O+c*et+l*xt+a*ht,r[12]=o*H+c*st+l*Rt+a*Tt,r[1]=h*U+f*Y+g*ot+x*Mt,r[5]=h*B+f*K+g*ut+x*pt,r[9]=h*O+f*et+g*xt+x*ht,r[13]=h*H+f*st+g*Rt+x*Tt,r[2]=_*U+S*Y+T*ot+A*Mt,r[6]=_*B+S*K+T*ut+A*pt,r[10]=_*O+S*et+T*xt+A*ht,r[14]=_*H+S*st+T*Rt+A*Tt,r[3]=w*U+P*Y+I*ot+F*Mt,r[7]=w*B+P*K+I*ut+F*pt,r[11]=w*O+P*et+I*xt+F*ht,r[15]=w*H+P*st+I*Rt+F*Tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],c=t[5],l=t[9],a=t[13],h=t[2],f=t[6],g=t[10],x=t[14],_=t[3],S=t[7],T=t[11],A=t[15];return _*(+r*l*f-i*a*f-r*c*g+n*a*g+i*c*x-n*l*x)+S*(+e*l*x-e*a*g+r*o*g-i*o*x+i*a*h-r*l*h)+T*(+e*a*f-e*c*x-r*o*f+n*o*x+r*c*h-n*a*h)+A*(-i*c*h-e*l*f+e*c*g+i*o*f-n*o*g+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],c=t[5],l=t[6],a=t[7],h=t[8],f=t[9],g=t[10],x=t[11],_=t[12],S=t[13],T=t[14],A=t[15],w=f*T*a-S*g*a+S*l*x-c*T*x-f*l*A+c*g*A,P=_*g*a-h*T*a-_*l*x+o*T*x+h*l*A-o*g*A,I=h*S*a-_*f*a+_*c*x-o*S*x-h*c*A+o*f*A,F=_*f*l-h*S*l-_*c*g+o*S*g+h*c*T-o*f*T,U=e*w+n*P+i*I+r*F;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/U;return t[0]=w*B,t[1]=(S*g*r-f*T*r-S*i*x+n*T*x+f*i*A-n*g*A)*B,t[2]=(c*T*r-S*l*r+S*i*a-n*T*a-c*i*A+n*l*A)*B,t[3]=(f*l*r-c*g*r-f*i*a+n*g*a+c*i*x-n*l*x)*B,t[4]=P*B,t[5]=(h*T*r-_*g*r+_*i*x-e*T*x-h*i*A+e*g*A)*B,t[6]=(_*l*r-o*T*r-_*i*a+e*T*a+o*i*A-e*l*A)*B,t[7]=(o*g*r-h*l*r+h*i*a-e*g*a-o*i*x+e*l*x)*B,t[8]=I*B,t[9]=(_*f*r-h*S*r-_*n*x+e*S*x+h*n*A-e*f*A)*B,t[10]=(o*S*r-_*c*r+_*n*a-e*S*a-o*n*A+e*c*A)*B,t[11]=(h*c*r-o*f*r-h*n*a+e*f*a+o*n*x-e*c*x)*B,t[12]=F*B,t[13]=(h*S*i-_*f*i+_*n*g-e*S*g-h*n*T+e*f*T)*B,t[14]=(_*c*i-o*S*i-_*n*l+e*S*l+o*n*T-e*c*T)*B,t[15]=(o*f*i-h*c*i+h*n*l-e*f*l-o*n*g+e*c*g)*B,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,c=t.y,l=t.z,a=r*o,h=r*c;return this.set(a*o+n,a*c-i*l,a*l+i*c,0,a*c+i*l,h*c+n,h*l-i*o,0,a*l-i*c,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,c=e._z,l=e._w,a=r+r,h=o+o,f=c+c,g=r*a,x=r*h,_=r*f,S=o*h,T=o*f,A=c*f,w=l*a,P=l*h,I=l*f,F=n.x,U=n.y,B=n.z;return i[0]=(1-(S+A))*F,i[1]=(x+I)*F,i[2]=(_-P)*F,i[3]=0,i[4]=(x-I)*U,i[5]=(1-(g+A))*U,i[6]=(T+w)*U,i[7]=0,i[8]=(_+P)*B,i[9]=(T-w)*B,i[10]=(1-(g+S))*B,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=sn.set(i[0],i[1],i[2]).length(),o=sn.set(i[4],i[5],i[6]).length(),c=sn.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],he.copy(this);let a=1/r,h=1/o,f=1/c;return he.elements[0]*=a,he.elements[1]*=a,he.elements[2]*=a,he.elements[4]*=h,he.elements[5]*=h,he.elements[6]*=h,he.elements[8]*=f,he.elements[9]*=f,he.elements[10]*=f,e.setFromRotationMatrix(he),n.x=r,n.y=o,n.z=c,this}makePerspective(t,e,n,i,r,o,c=In,l=!1){let a=this.elements,h=2*r/(e-t),f=2*r/(n-i),g=(e+t)/(e-t),x=(n+i)/(n-i),_,S;if(l)_=r/(o-r),S=o*r/(o-r);else if(c===In)_=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(c===Fs)_=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return a[0]=h,a[4]=0,a[8]=g,a[12]=0,a[1]=0,a[5]=f,a[9]=x,a[13]=0,a[2]=0,a[6]=0,a[10]=_,a[14]=S,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,n,i,r,o,c=In,l=!1){let a=this.elements,h=2/(e-t),f=2/(n-i),g=-(e+t)/(e-t),x=-(n+i)/(n-i),_,S;if(l)_=1/(o-r),S=o/(o-r);else if(c===In)_=-2/(o-r),S=-(o+r)/(o-r);else if(c===Fs)_=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return a[0]=h,a[4]=0,a[8]=0,a[12]=g,a[1]=0,a[5]=f,a[9]=0,a[13]=x,a[2]=0,a[6]=0,a[10]=_,a[14]=S,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},sn=new W,he=new Bt,ka=new W(0,0,0),za=new W(1,1,1),Ie=new W,pi=new W,jt=new W,eo=new Bt,no=new ue,ke=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],c=i[8],l=i[1],a=i[5],h=i[9],f=i[2],g=i[6],x=i[10];switch(e){case"XYZ":this._y=Math.asin(St(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,x),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(g,a),this._z=0);break;case"YXZ":this._x=Math.asin(-St(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(c,x),this._z=Math.atan2(l,a)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(St(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-f,x),this._z=Math.atan2(-o,a)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-St(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(g,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,a));break;case"YZX":this._z=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,a),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(c,x));break;case"XZY":this._z=Math.asin(-St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(g,a),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-h,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return eo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(eo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return no.setFromEuler(this),this.setFromQuaternion(no,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ke.DEFAULT_ORDER="XYZ";var Ai=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Va=0,io=new W,rn=new ue,Se=new Bt,mi=new W,An=new W,Ha=new W,Ga=new ue,so=new W(1,0,0),ro=new W(0,1,0),oo=new W(0,0,1),ao={type:"added"},Wa={type:"removed"},on={type:"childadded",child:null},bs={type:"childremoved",child:null},ze=class s extends cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Va++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new W,e=new ke,n=new ue,i=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Bt},normalMatrix:{value:new ct}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ai,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rn.setFromAxisAngle(t,e),this.quaternion.multiply(rn),this}rotateOnWorldAxis(t,e){return rn.setFromAxisAngle(t,e),this.quaternion.premultiply(rn),this}rotateX(t){return this.rotateOnAxis(so,t)}rotateY(t){return this.rotateOnAxis(ro,t)}rotateZ(t){return this.rotateOnAxis(oo,t)}translateOnAxis(t,e){return io.copy(t).applyQuaternion(this.quaternion),this.position.add(io.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(so,t)}translateY(t){return this.translateOnAxis(ro,t)}translateZ(t){return this.translateOnAxis(oo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Se.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?mi.copy(t):mi.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),An.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Se.lookAt(An,mi,this.up):Se.lookAt(mi,An,this.up),this.quaternion.setFromRotationMatrix(Se),i&&(Se.extractRotation(i.matrixWorld),rn.setFromRotationMatrix(Se),this.quaternion.premultiply(rn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ao),on.child=t,this.dispatchEvent(on),on.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wa),bs.child=t,this.dispatchEvent(bs),bs.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Se.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Se.multiply(t.parent.matrixWorld)),t.applyMatrix4(Se),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ao),on.child=t,this.dispatchEvent(on),on.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(An,t,Ha),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(An,Ga,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(c=>({...c})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(c,l){return c[l.uuid]===void 0&&(c[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let l=c.shapes;if(Array.isArray(l))for(let a=0,h=l.length;a<h;a++){let f=l[a];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let l=0,a=this.material.length;l<a;l++)c.push(r(t.materials,this.material[l]));i.material=c}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let c=0;c<this.children.length;c++)i.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let c=0;c<this.animations.length;c++){let l=this.animations[c];i.animations.push(r(t.animations,l))}}if(e){let c=o(t.geometries),l=o(t.materials),a=o(t.textures),h=o(t.images),f=o(t.shapes),g=o(t.skeletons),x=o(t.animations),_=o(t.nodes);c.length>0&&(n.geometries=c),l.length>0&&(n.materials=l),a.length>0&&(n.textures=a),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),g.length>0&&(n.skeletons=g),x.length>0&&(n.animations=x),_.length>0&&(n.nodes=_)}return n.object=i,n;function o(c){let l=[];for(let a in c){let h=c[a];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};ze.DEFAULT_UP=new W(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yo={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pe={h:0,s:0,l:0},gi={h:0,s:0,l:0};function ws(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ne.workingColorSpace){if(t=Fa(t,1),e=St(e,0,1),n=St(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ws(o,r,t+1/3),this.g=ws(o,r,t),this.b=ws(o,r,t-1/3)}return ne.colorSpaceToWorking(this,i),this}setStyle(t,e=ie){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],c=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ie){let n=yo[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=be(t.r),this.g=be(t.g),this.b=be(t.b),this}copyLinearToSRGB(t){return this.r=ln(t.r),this.g=ln(t.g),this.b=ln(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ie){return ne.workingToColorSpace(Vt.copy(this),t),Math.round(St(Vt.r*255,0,255))*65536+Math.round(St(Vt.g*255,0,255))*256+Math.round(St(Vt.b*255,0,255))}getHexString(t=ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(Vt.copy(this),e);let n=Vt.r,i=Vt.g,r=Vt.b,o=Math.max(n,i,r),c=Math.min(n,i,r),l,a,h=(c+o)/2;if(c===o)l=0,a=0;else{let f=o-c;switch(a=h<=.5?f/(o+c):f/(2-o-c),o){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=a,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(Vt.copy(this),e),t.r=Vt.r,t.g=Vt.g,t.b=Vt.b,t}getStyle(t=ie){ne.workingToColorSpace(Vt.copy(this),t);let e=Vt.r,n=Vt.g,i=Vt.b;return t!==ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Pe),this.setHSL(Pe.h+t,Pe.s+e,Pe.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pe),t.getHSL(gi);let n=gs(Pe.h,gi.h,e),i=gs(Pe.s,gi.s,e),r=gs(Pe.l,gi.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vt=new It;It.NAMES=yo;var Ut=new W,xi=new Lt,Xa=0,Dt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xa++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ds,this.updateRanges=[],this.gpuType=mo,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xi.fromBufferAttribute(this,e),xi.applyMatrix3(t),this.setXY(e,xi.x,xi.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ut.fromBufferAttribute(this,e),Ut.applyMatrix3(t),this.setXYZ(e,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ut.fromBufferAttribute(this,e),Ut.applyMatrix4(t),this.setXYZ(e,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ut.fromBufferAttribute(this,e),Ut.applyNormalMatrix(t),this.setXYZ(e,Ut.x,Ut.y,Ut.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ut.fromBufferAttribute(this,e),Ut.transformDirection(t),this.setXYZ(e,Ut.x,Ut.y,Ut.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=wn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Yt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Yt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Yt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Yt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Yt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Yt(e,this.array),n=Yt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Yt(e,this.array),n=Yt(n,this.array),i=Yt(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Yt(e,this.array),n=Yt(n,this.array),i=Yt(i,this.array),r=Yt(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ds&&(t.usage=this.usage),t}};var Ri=class extends Dt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ci=class extends Dt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Nt=class extends Dt{constructor(t,e,n){super(new Float32Array(t),e,n)}},qa=0,ee=new Bt,Es=new ze,an=new W,Qt=new Le,Rn=new Le,Ot=new W,fe=class s extends cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qa++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xo(t)?Ci:Ri)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ct().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ee.makeRotationFromQuaternion(t),this.applyMatrix4(ee),this}rotateX(t){return ee.makeRotationX(t),this.applyMatrix4(ee),this}rotateY(t){return ee.makeRotationY(t),this.applyMatrix4(ee),this}rotateZ(t){return ee.makeRotationZ(t),this.applyMatrix4(ee),this}translate(t,e,n){return ee.makeTranslation(t,e,n),this.applyMatrix4(ee),this}scale(t,e,n){return ee.makeScale(t,e,n),this.applyMatrix4(ee),this}lookAt(t){return Es.lookAt(t),Es.updateMatrix(),this.applyMatrix4(Es.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(an).negate(),this.translate(an.x,an.y,an.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Nt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Le);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Qt.setFromBufferAttribute(r),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,Qt.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,Qt.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(Qt.min),this.boundingBox.expandByPoint(Qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(Qt.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let c=e[r];Rn.setFromBufferAttribute(c),this.morphTargetsRelative?(Ot.addVectors(Qt.min,Rn.min),Qt.expandByPoint(Ot),Ot.addVectors(Qt.max,Rn.max),Qt.expandByPoint(Ot)):(Qt.expandByPoint(Rn.min),Qt.expandByPoint(Rn.max))}Qt.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ot.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ot));if(e)for(let r=0,o=e.length;r<o;r++){let c=e[r],l=this.morphTargetsRelative;for(let a=0,h=c.count;a<h;a++)Ot.fromBufferAttribute(c,a),l&&(an.fromBufferAttribute(t,a),Ot.add(an)),i=Math.max(i,n.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),c=[],l=[];for(let O=0;O<n.count;O++)c[O]=new W,l[O]=new W;let a=new W,h=new W,f=new W,g=new Lt,x=new Lt,_=new Lt,S=new W,T=new W;function A(O,H,Y){a.fromBufferAttribute(n,O),h.fromBufferAttribute(n,H),f.fromBufferAttribute(n,Y),g.fromBufferAttribute(r,O),x.fromBufferAttribute(r,H),_.fromBufferAttribute(r,Y),h.sub(a),f.sub(a),x.sub(g),_.sub(g);let K=1/(x.x*_.y-_.x*x.y);isFinite(K)&&(S.copy(h).multiplyScalar(_.y).addScaledVector(f,-x.y).multiplyScalar(K),T.copy(f).multiplyScalar(x.x).addScaledVector(h,-_.x).multiplyScalar(K),c[O].add(S),c[H].add(S),c[Y].add(S),l[O].add(T),l[H].add(T),l[Y].add(T))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let O=0,H=w.length;O<H;++O){let Y=w[O],K=Y.start,et=Y.count;for(let st=K,ot=K+et;st<ot;st+=3)A(t.getX(st+0),t.getX(st+1),t.getX(st+2))}let P=new W,I=new W,F=new W,U=new W;function B(O){F.fromBufferAttribute(i,O),U.copy(F);let H=c[O];P.copy(H),P.sub(F.multiplyScalar(F.dot(H))).normalize(),I.crossVectors(U,H);let K=I.dot(l[O])<0?-1:1;o.setXYZW(O,P.x,P.y,P.z,K)}for(let O=0,H=w.length;O<H;++O){let Y=w[O],K=Y.start,et=Y.count;for(let st=K,ot=K+et;st<ot;st+=3)B(t.getX(st+0)),B(t.getX(st+1)),B(t.getX(st+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Dt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let g=0,x=n.count;g<x;g++)n.setXYZ(g,0,0,0);let i=new W,r=new W,o=new W,c=new W,l=new W,a=new W,h=new W,f=new W;if(t)for(let g=0,x=t.count;g<x;g+=3){let _=t.getX(g+0),S=t.getX(g+1),T=t.getX(g+2);i.fromBufferAttribute(e,_),r.fromBufferAttribute(e,S),o.fromBufferAttribute(e,T),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,S),a.fromBufferAttribute(n,T),c.add(h),l.add(h),a.add(h),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(T,a.x,a.y,a.z)}else for(let g=0,x=e.count;g<x;g+=3)i.fromBufferAttribute(e,g+0),r.fromBufferAttribute(e,g+1),o.fromBufferAttribute(e,g+2),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),n.setXYZ(g+0,h.x,h.y,h.z),n.setXYZ(g+1,h.x,h.y,h.z),n.setXYZ(g+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ot.fromBufferAttribute(t,e),Ot.normalize(),t.setXYZ(e,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function t(c,l){let a=c.array,h=c.itemSize,f=c.normalized,g=new a.constructor(l.length*h),x=0,_=0;for(let S=0,T=l.length;S<T;S++){c.isInterleavedBufferAttribute?x=l[S]*c.data.stride+c.offset:x=l[S]*h;for(let A=0;A<h;A++)g[_++]=a[x++]}return new Dt(g,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let c in i){let l=i[c],a=t(l,n);e.setAttribute(c,a)}let r=this.morphAttributes;for(let c in r){let l=[],a=r[c];for(let h=0,f=a.length;h<f;h++){let g=a[h],x=t(g,n);l.push(x)}e.morphAttributes[c]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,l=o.length;c<l;c++){let a=o[c];e.addGroup(a.start,a.count,a.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let a in l)l[a]!==void 0&&(t[a]=l[a]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let a=n[l];t.data.attributes[l]=a.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let a=this.morphAttributes[l],h=[];for(let f=0,g=a.length;f<g;f++){let x=a[f];h.push(x.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let a in i){let h=i[a];this.setAttribute(a,h.clone(e))}let r=t.morphAttributes;for(let a in r){let h=[],f=r[a];for(let g=0,x=f.length;g<x;g++)h.push(f[g].clone(e));this.morphAttributes[a]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let a=0,h=o.length;a<h;a++){let f=o[a];this.addGroup(f.start,f.count,f.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Dn=class s extends fe{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let c=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],a=[],h=[],f=[],g=0,x=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,i,o,2),_("x","z","y",1,-1,t,n,-e,i,o,3),_("x","y","z",1,-1,t,e,n,i,r,4),_("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Nt(a,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(f,2));function _(S,T,A,w,P,I,F,U,B,O,H){let Y=I/B,K=F/O,et=I/2,st=F/2,ot=U/2,ut=B+1,xt=O+1,Rt=0,Mt=0,pt=new W;for(let ht=0;ht<xt;ht++){let Tt=ht*K-st;for(let gt=0;gt<ut;gt++){let Pt=gt*Y-et;pt[S]=Pt*w,pt[T]=Tt*P,pt[A]=ot,a.push(pt.x,pt.y,pt.z),pt[S]=0,pt[T]=0,pt[A]=U>0?1:-1,h.push(pt.x,pt.y,pt.z),f.push(gt/B),f.push(1-ht/O),Rt+=1}}for(let ht=0;ht<O;ht++)for(let Tt=0;Tt<B;Tt++){let gt=g+Tt+ut*ht,Pt=g+Tt+ut*(ht+1),re=g+(Tt+1)+ut*(ht+1),$t=g+(Tt+1)+ut*ht;l.push(gt,Pt,$t),l.push(Pt,re,$t),Mt+=6}c.addGroup(x,Mt,H),x+=Mt,g+=Rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function _o(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Wt(s){let t={};for(let e=0;e<s.length;e++){let n=_o(s[e]);for(let i in n)t[i]=n[i]}return t}var Ve=class s extends fe{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,c=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:c,thetaLength:l};let a=this;i=Math.floor(i),r=Math.floor(r);let h=[],f=[],g=[],x=[],_=0,S=[],T=n/2,A=0;w(),o===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(h),this.setAttribute("position",new Nt(f,3)),this.setAttribute("normal",new Nt(g,3)),this.setAttribute("uv",new Nt(x,2));function w(){let I=new W,F=new W,U=0,B=(e-t)/n;for(let O=0;O<=r;O++){let H=[],Y=O/r,K=Y*(e-t)+t;for(let et=0;et<=i;et++){let st=et/i,ot=st*l+c,ut=Math.sin(ot),xt=Math.cos(ot);F.x=K*ut,F.y=-Y*n+T,F.z=K*xt,f.push(F.x,F.y,F.z),I.set(ut,B,xt).normalize(),g.push(I.x,I.y,I.z),x.push(st,1-Y),H.push(_++)}S.push(H)}for(let O=0;O<i;O++)for(let H=0;H<r;H++){let Y=S[H][O],K=S[H+1][O],et=S[H+1][O+1],st=S[H][O+1];(t>0||H!==0)&&(h.push(Y,K,st),U+=3),(e>0||H!==r-1)&&(h.push(K,et,st),U+=3)}a.addGroup(A,U,0),A+=U}function P(I){let F=_,U=new Lt,B=new W,O=0,H=I===!0?t:e,Y=I===!0?1:-1;for(let et=1;et<=i;et++)f.push(0,T*Y,0),g.push(0,Y,0),x.push(.5,.5),_++;let K=_;for(let et=0;et<=i;et++){let ot=et/i*l+c,ut=Math.cos(ot),xt=Math.sin(ot);B.x=H*xt,B.y=T*Y,B.z=H*ut,f.push(B.x,B.y,B.z),g.push(0,Y,0),U.x=ut*.5+.5,U.y=xt*.5*Y+.5,x.push(U.x,U.y),_++}for(let et=0;et<i;et++){let st=F+et,ot=K+et;I===!0?h.push(ot,ot+1,st):h.push(ot+1,ot,st),O+=3}a.addGroup(A,O,I===!0?1:2),A+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fn=class s extends Ve{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,c=Math.PI*2){super(0,t,e,n,i,r,o,c),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:c}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Un=class s extends fe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];c(i),a(n),h(),this.setAttribute("position",new Nt(r,3)),this.setAttribute("normal",new Nt(r.slice(),3)),this.setAttribute("uv",new Nt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function c(w){let P=new W,I=new W,F=new W;for(let U=0;U<e.length;U+=3)x(e[U+0],P),x(e[U+1],I),x(e[U+2],F),l(P,I,F,w)}function l(w,P,I,F){let U=F+1,B=[];for(let O=0;O<=U;O++){B[O]=[];let H=w.clone().lerp(I,O/U),Y=P.clone().lerp(I,O/U),K=U-O;for(let et=0;et<=K;et++)et===0&&O===U?B[O][et]=H:B[O][et]=H.clone().lerp(Y,et/K)}for(let O=0;O<U;O++)for(let H=0;H<2*(U-O)-1;H++){let Y=Math.floor(H/2);H%2===0?(g(B[O][Y+1]),g(B[O+1][Y]),g(B[O][Y])):(g(B[O][Y+1]),g(B[O+1][Y+1]),g(B[O+1][Y]))}}function a(w){let P=new W;for(let I=0;I<r.length;I+=3)P.x=r[I+0],P.y=r[I+1],P.z=r[I+2],P.normalize().multiplyScalar(w),r[I+0]=P.x,r[I+1]=P.y,r[I+2]=P.z}function h(){let w=new W;for(let P=0;P<r.length;P+=3){w.x=r[P+0],w.y=r[P+1],w.z=r[P+2];let I=T(w)/2/Math.PI+.5,F=A(w)/Math.PI+.5;o.push(I,1-F)}_(),f()}function f(){for(let w=0;w<o.length;w+=6){let P=o[w+0],I=o[w+2],F=o[w+4],U=Math.max(P,I,F),B=Math.min(P,I,F);U>.9&&B<.1&&(P<.2&&(o[w+0]+=1),I<.2&&(o[w+2]+=1),F<.2&&(o[w+4]+=1))}}function g(w){r.push(w.x,w.y,w.z)}function x(w,P){let I=w*3;P.x=t[I+0],P.y=t[I+1],P.z=t[I+2]}function _(){let w=new W,P=new W,I=new W,F=new W,U=new Lt,B=new Lt,O=new Lt;for(let H=0,Y=0;H<r.length;H+=9,Y+=6){w.set(r[H+0],r[H+1],r[H+2]),P.set(r[H+3],r[H+4],r[H+5]),I.set(r[H+6],r[H+7],r[H+8]),U.set(o[Y+0],o[Y+1]),B.set(o[Y+2],o[Y+3]),O.set(o[Y+4],o[Y+5]),F.copy(w).add(P).add(I).divideScalar(3);let K=T(F);S(U,Y+0,w,K),S(B,Y+2,P,K),S(O,Y+4,I,K)}}function S(w,P,I,F){F<0&&w.x===1&&(o[P]=w.x-1),I.x===0&&I.z===0&&(o[P]=F/2/Math.PI+.5)}function T(w){return Math.atan2(w.z,-w.x)}function A(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};function Ya(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=vo(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let c,l,a;if(n&&(r=ja(s,t,r,e)),s.length>80*e){c=1/0,l=1/0;let h=-1/0,f=-1/0;for(let g=e;g<i;g+=e){let x=s[g],_=s[g+1];x<c&&(c=x),_<l&&(l=_),x>h&&(h=x),_>f&&(f=_)}a=Math.max(h-c,f-l),a=a!==0?32767/a:0}return Nn(r,o,e,c,l,a,0),o}function vo(s,t,e,n,i){let r;if(i===cl(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=lo(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=lo(o/n|0,s[o],s[o+1],r);return r&&un(r,r.next)&&(Bn(r),r=r.next),r}function He(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(un(e,e.next)||Ct(e.prev,e,e.next)===0)){if(Bn(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Nn(s,t,e,n,i,r,o){if(!s)return;!o&&r&&il(s,n,i,r);let c=s;for(;s.prev!==s.next;){let l=s.prev,a=s.next;if(r?$a(s,n,i,r):Za(s)){t.push(l.i,s.i,a.i),Bn(s),s=a.next,c=a.next;continue}if(s=a,s===c){o?o===1?(s=Ja(He(s),t),Nn(s,t,e,n,i,r,2)):o===2&&Ka(s,t,e,n,i,r):Nn(He(s),t,e,n,i,r,1);break}}}function Za(s){let t=s.prev,e=s,n=s.next;if(Ct(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,c=t.y,l=e.y,a=n.y,h=Math.min(i,r,o),f=Math.min(c,l,a),g=Math.max(i,r,o),x=Math.max(c,l,a),_=n.next;for(;_!==t;){if(_.x>=h&&_.x<=g&&_.y>=f&&_.y<=x&&Pn(i,c,r,l,o,a,_.x,_.y)&&Ct(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function $a(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Ct(i,r,o)>=0)return!1;let c=i.x,l=r.x,a=o.x,h=i.y,f=r.y,g=o.y,x=Math.min(c,l,a),_=Math.min(h,f,g),S=Math.max(c,l,a),T=Math.max(h,f,g),A=Os(x,_,t,e,n),w=Os(S,T,t,e,n),P=s.prevZ,I=s.nextZ;for(;P&&P.z>=A&&I&&I.z<=w;){if(P.x>=x&&P.x<=S&&P.y>=_&&P.y<=T&&P!==i&&P!==o&&Pn(c,h,l,f,a,g,P.x,P.y)&&Ct(P.prev,P,P.next)>=0||(P=P.prevZ,I.x>=x&&I.x<=S&&I.y>=_&&I.y<=T&&I!==i&&I!==o&&Pn(c,h,l,f,a,g,I.x,I.y)&&Ct(I.prev,I,I.next)>=0))return!1;I=I.nextZ}for(;P&&P.z>=A;){if(P.x>=x&&P.x<=S&&P.y>=_&&P.y<=T&&P!==i&&P!==o&&Pn(c,h,l,f,a,g,P.x,P.y)&&Ct(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;I&&I.z<=w;){if(I.x>=x&&I.x<=S&&I.y>=_&&I.y<=T&&I!==i&&I!==o&&Pn(c,h,l,f,a,g,I.x,I.y)&&Ct(I.prev,I,I.next)>=0)return!1;I=I.nextZ}return!0}function Ja(s,t){let e=s;do{let n=e.prev,i=e.next.next;!un(n,i)&&So(n,e,e.next,i)&&On(n,i)&&On(i,n)&&(t.push(n.i,e.i,i.i),Bn(e),Bn(e.next),e=s=i),e=e.next}while(e!==s);return He(e)}function Ka(s,t,e,n,i,r){let o=s;do{let c=o.next.next;for(;c!==o.prev;){if(o.i!==c.i&&ol(o,c)){let l=bo(o,c);o=He(o,o.next),l=He(l,l.next),Nn(o,t,e,n,i,r,0),Nn(l,t,e,n,i,r,0);return}c=c.next}o=o.next}while(o!==s)}function ja(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let c=t[r]*n,l=r<o-1?t[r+1]*n:s.length,a=vo(s,c,l,n,!1);a===a.next&&(a.steiner=!0),i.push(rl(a))}i.sort(Qa);for(let r=0;r<i.length;r++)e=tl(i[r],e);return e}function Qa(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function tl(s,t){let e=el(s,t);if(!e)return t;let n=bo(e,s);return He(n,n.next),He(e,e.next)}function el(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(un(s,e))return e;do{if(un(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let f=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let c=o,l=o.x,a=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Mo(i<a?n:r,i,l,a,i<a?r:n,i,e.x,e.y)){let f=Math.abs(i-e.y)/(n-e.x);On(e,s)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&nl(o,e)))&&(o=e,h=f)}e=e.next}while(e!==c);return o}function nl(s,t){return Ct(s.prev,s,t.prev)<0&&Ct(t.next,s,s.next)<0}function il(s,t,e,n){let i=s;do i.z===0&&(i.z=Os(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,sl(i)}function sl(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,c=0;for(let a=0;a<e&&(c++,o=o.nextZ,!!o);a++);let l=e;for(;c>0||l>0&&o;)c!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,c--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Os(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function rl(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Mo(s,t,e,n,i,r,o,c){return(i-o)*(t-c)>=(s-o)*(r-c)&&(s-o)*(n-c)>=(e-o)*(t-c)&&(e-o)*(r-c)>=(i-o)*(n-c)}function Pn(s,t,e,n,i,r,o,c){return!(s===o&&t===c)&&Mo(s,t,e,n,i,r,o,c)}function ol(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!al(s,t)&&(On(s,t)&&On(t,s)&&ll(s,t)&&(Ct(s.prev,s,t.prev)||Ct(s,t.prev,t))||un(s,t)&&Ct(s.prev,s,s.next)>0&&Ct(t.prev,t,t.next)>0)}function Ct(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function un(s,t){return s.x===t.x&&s.y===t.y}function So(s,t,e,n){let i=_i(Ct(s,t,e)),r=_i(Ct(s,t,n)),o=_i(Ct(e,n,s)),c=_i(Ct(e,n,t));return!!(i!==r&&o!==c||i===0&&yi(s,e,t)||r===0&&yi(s,n,t)||o===0&&yi(e,s,n)||c===0&&yi(e,t,n))}function yi(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function _i(s){return s>0?1:s<0?-1:0}function al(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&So(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function On(s,t){return Ct(s.prev,s,s.next)<0?Ct(s,t,s.next)>=0&&Ct(s,s.prev,t)>=0:Ct(s,t,s.prev)<0||Ct(s,s.next,t)<0}function ll(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function bo(s,t){let e=Bs(s.i,s.x,s.y),n=Bs(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function lo(s,t,e,n){let i=Bs(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Bn(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Bs(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cl(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var ks=class{static triangulate(t,e,n=2){return Ya(t,e,n)}},kn=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];co(t),ho(n,t);let o=t.length;e.forEach(co);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,ho(n,e[l]);let c=ks.triangulate(n,i);for(let l=0;l<c.length;l+=3)r.push(c.slice(l,l+3));return r}};function co(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function ho(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var fn=class s extends Un{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var zn=class s extends Un{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var dn=class s extends fe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:c},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+c,Math.PI),a=0,h=[],f=new W,g=new W,x=[],_=[],S=[],T=[];for(let A=0;A<=n;A++){let w=[],P=A/n,I=0;A===0&&o===0?I=.5/e:A===n&&l===Math.PI&&(I=-.5/e);for(let F=0;F<=e;F++){let U=F/e;f.x=-t*Math.cos(i+U*r)*Math.sin(o+P*c),f.y=t*Math.cos(o+P*c),f.z=t*Math.sin(i+U*r)*Math.sin(o+P*c),_.push(f.x,f.y,f.z),g.copy(f).normalize(),S.push(g.x,g.y,g.z),T.push(U+I,1-P),w.push(a++)}h.push(w)}for(let A=0;A<n;A++)for(let w=0;w<e;w++){let P=h[A][w+1],I=h[A][w],F=h[A+1][w],U=h[A+1][w+1];(A!==0||o>0)&&x.push(P,I,U),(A!==n-1||l<Math.PI)&&x.push(I,F,U)}this.setIndex(x),this.setAttribute("position",new Nt(_,3)),this.setAttribute("normal",new Nt(S,3)),this.setAttribute("uv",new Nt(T,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Vn=class s extends fe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],c=[],l=[],a=[],h=new W,f=new W,g=new W;for(let x=0;x<=n;x++)for(let _=0;_<=i;_++){let S=_/i*r,T=x/n*Math.PI*2;f.x=(t+e*Math.cos(T))*Math.cos(S),f.y=(t+e*Math.cos(T))*Math.sin(S),f.z=e*Math.sin(T),c.push(f.x,f.y,f.z),h.x=t*Math.cos(S),h.y=t*Math.sin(S),g.subVectors(f,h).normalize(),l.push(g.x,g.y,g.z),a.push(_/i),a.push(x/n)}for(let x=1;x<=n;x++)for(let _=1;_<=i;_++){let S=(i+1)*x+_-1,T=(i+1)*(x-1)+_-1,A=(i+1)*(x-1)+_,w=(i+1)*x+_;o.push(S,T,w),o.push(T,A,w)}this.setIndex(o),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(l,3)),this.setAttribute("uv",new Nt(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};function vi(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function hl(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Ge=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let c=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let c=e[1];t<c&&(n=2,r=c);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let c=n+o>>>1;t<e[c]?o=c:n=c+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ii=class extends Ge{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rs,endingEnd:Rs}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,c=i[r],l=i[o];if(c===void 0)switch(this.getSettings_().endingStart){case Cs:r=t,c=2*e-n;break;case Is:r=i.length-2,c=e+i[r]-i[r+1];break;default:r=t,c=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cs:o=t,l=2*n-e;break;case Is:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let a=(n-e)*.5,h=this.valueSize;this._weightPrev=a/(e-c),this._weightNext=a/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=t*c,a=l-c,h=this._offsetPrev,f=this._offsetNext,g=this._weightPrev,x=this._weightNext,_=(n-e)/(i-e),S=_*_,T=S*_,A=-g*T+2*g*S-g*_,w=(1+g)*T+(-1.5-2*g)*S+(-.5+g)*_+1,P=(-1-x)*T+(1.5+x)*S+.5*_,I=x*T-x*S;for(let F=0;F!==c;++F)r[F]=A*o[h+F]+w*o[a+F]+P*o[l+F]+I*o[f+F];return r}},Pi=class extends Ge{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=t*c,a=l-c,h=(n-e)/(i-e),f=1-h;for(let g=0;g!==c;++g)r[g]=o[a+g]*f+o[l+g]*h;return r}},Li=class extends Ge{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},te=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vi(e,this.TimeBufferType),this.values=vi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vi(t.times,Array),values:vi(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Li(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pi(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ii(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ln:e=this.InterpolantFactoryMethodDiscrete;break;case bi:e=this.InterpolantFactoryMethodLinear;break;case Mi:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ln;case this.InterpolantFactoryMethodLinear:return bi;case this.InterpolantFactoryMethodSmooth:return Mi}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let c=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*c,o*c)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let c=0;c!==r;c++){let l=n[c];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,l,o),t=!1;break}o=l}if(i!==void 0&&hl(i))for(let c=0,l=i.length;c!==l;++c){let a=i[c];if(isNaN(a)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,a),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Mi,r=t.length-1,o=1;for(let c=1;c<r;++c){let l=!1,a=t[c],h=t[c+1];if(a!==h&&(c!==1||a!==t[0]))if(i)l=!0;else{let f=c*n,g=f-n,x=f+n;for(let _=0;_!==n;++_){let S=e[f+_];if(S!==e[g+_]||S!==e[x+_]){l=!0;break}}}if(l){if(c!==o){t[o]=t[c];let f=c*n,g=o*n;for(let x=0;x!==n;++x)e[g+x]=e[f+x]}++o}}if(r>0){t[o]=t[r];for(let c=r*n,l=o*n,a=0;a!==n;++a)e[l+a]=e[c+a];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};te.prototype.ValueTypeName="";te.prototype.TimeBufferType=Float32Array;te.prototype.ValueBufferType=Float32Array;te.prototype.DefaultInterpolation=bi;var De=class extends te{constructor(t,e,n){super(t,e,n)}};De.prototype.ValueTypeName="bool";De.prototype.ValueBufferType=Array;De.prototype.DefaultInterpolation=Ln;De.prototype.InterpolantFactoryMethodLinear=void 0;De.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends te{constructor(t,e,n,i){super(t,e,n,i)}};Di.prototype.ValueTypeName="color";var Fi=class extends te{constructor(t,e,n,i){super(t,e,n,i)}};Fi.prototype.ValueTypeName="number";var Ui=class extends Ge{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=(n-e)/(i-e),a=t*c;for(let h=a+c;a!==h;a+=4)ue.slerpFlat(r,0,o,a-c,o,a,l);return r}},Hn=class extends te{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ui(this.times,this.values,this.getValueSize(),t)}};Hn.prototype.ValueTypeName="quaternion";Hn.prototype.InterpolantFactoryMethodSmooth=void 0;var Fe=class extends te{constructor(t,e,n){super(t,e,n)}};Fe.prototype.ValueTypeName="string";Fe.prototype.ValueBufferType=Array;Fe.prototype.DefaultInterpolation=Ln;Fe.prototype.InterpolantFactoryMethodLinear=void 0;Fe.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends te{constructor(t,e,n,i){super(t,e,n,i)}};Ni.prototype.ValueTypeName="vector";var Oi=class{constructor(t,e,n){let i=this,r=!1,o=0,c=0,l,a=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){c++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,c),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,c),o===c&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return a.push(h,f),this},this.removeHandler=function(h){let f=a.indexOf(h);return f!==-1&&a.splice(f,2),this},this.getHandler=function(h){for(let f=0,g=a.length;f<g;f+=2){let x=a[f],_=a[f+1];if(x.global&&(x.lastIndex=0),x.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},wo=new Oi,Bi=class{constructor(t){this.manager=t!==void 0?t:wo,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Bi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ks="\\[\\]\\.:\\/",ul=new RegExp("["+Ks+"]","g"),js="[^"+Ks+"]",fl="[^"+Ks.replace("\\.","")+"]",dl=/((?:WC+[\/:])*)/.source.replace("WC",js),pl=/(WCOD+)?/.source.replace("WCOD",fl),ml=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",js),gl=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",js),xl=new RegExp("^"+dl+pl+ml+gl+"$"),yl=["material","materials","bones","map"],zs=class{constructor(t,e,n){let i=n||wt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},wt=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ul,"")}static parseTrackName(t){let e=xl.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);yl.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let c=r[o];if(c.name===e||c.uuid===e)return c;let l=n(c.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let a=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===a){a=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(a!==void 0){if(t[a]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[a]}}let o=t[i];if(o===void 0){let a=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+a+"."+i+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=zs;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wu=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var Ml=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sl=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,bl=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wl=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,El=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tl=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Al=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Rl=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cl=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Il=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pl=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ll=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dl=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Fl=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ul=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Nl=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ol=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kl=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zl=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gl=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Wl=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Xl=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ql=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Yl=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zl=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$l=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kl="gl_FragColor = linearToOutputTexel( gl_FragColor );",jl=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ql=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,tc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ec=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,nc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ic=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,sc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,oc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ac=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lc=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,cc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uc=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fc=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,dc=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,pc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mc=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xc=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yc=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,_c=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,vc=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Mc=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Sc=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ec=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ac=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ic=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fc=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Uc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nc=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Oc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,kc=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,zc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gc=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Wc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$c=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Jc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,th=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nh=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ih=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,sh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,rh=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,oh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ah=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,lh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ch=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,hh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dh=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ph=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,mh=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,gh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,xh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,yh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,_h=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mh=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bh=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Th=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ah=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Rh=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ch=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ih=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ph=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lh=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Dh=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Fh=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Uh=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nh=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Oh=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bh=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,kh=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zh=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Vh=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Hh=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gh=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wh=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Xh=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qh=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Yh=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zh=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,$h=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Jh=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Kh=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,jh=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Qh=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,dt={alphahash_fragment:Ml,alphahash_pars_fragment:Sl,alphamap_fragment:bl,alphamap_pars_fragment:wl,alphatest_fragment:El,alphatest_pars_fragment:Tl,aomap_fragment:Al,aomap_pars_fragment:Rl,batching_pars_vertex:Cl,batching_vertex:Il,begin_vertex:Pl,beginnormal_vertex:Ll,bsdfs:Dl,iridescence_fragment:Fl,bumpmap_pars_fragment:Ul,clipping_planes_fragment:Nl,clipping_planes_pars_fragment:Ol,clipping_planes_pars_vertex:Bl,clipping_planes_vertex:kl,color_fragment:zl,color_pars_fragment:Vl,color_pars_vertex:Hl,color_vertex:Gl,common:Wl,cube_uv_reflection_fragment:Xl,defaultnormal_vertex:ql,displacementmap_pars_vertex:Yl,displacementmap_vertex:Zl,emissivemap_fragment:$l,emissivemap_pars_fragment:Jl,colorspace_fragment:Kl,colorspace_pars_fragment:jl,envmap_fragment:Ql,envmap_common_pars_fragment:tc,envmap_pars_fragment:ec,envmap_pars_vertex:nc,envmap_physical_pars_fragment:dc,envmap_vertex:ic,fog_vertex:sc,fog_pars_vertex:rc,fog_fragment:oc,fog_pars_fragment:ac,gradientmap_pars_fragment:lc,lightmap_pars_fragment:cc,lights_lambert_fragment:hc,lights_lambert_pars_fragment:uc,lights_pars_begin:fc,lights_toon_fragment:pc,lights_toon_pars_fragment:mc,lights_phong_fragment:gc,lights_phong_pars_fragment:xc,lights_physical_fragment:yc,lights_physical_pars_fragment:_c,lights_fragment_begin:vc,lights_fragment_maps:Mc,lights_fragment_end:Sc,logdepthbuf_fragment:bc,logdepthbuf_pars_fragment:wc,logdepthbuf_pars_vertex:Ec,logdepthbuf_vertex:Tc,map_fragment:Ac,map_pars_fragment:Rc,map_particle_fragment:Cc,map_particle_pars_fragment:Ic,metalnessmap_fragment:Pc,metalnessmap_pars_fragment:Lc,morphinstance_vertex:Dc,morphcolor_vertex:Fc,morphnormal_vertex:Uc,morphtarget_pars_vertex:Nc,morphtarget_vertex:Oc,normal_fragment_begin:Bc,normal_fragment_maps:kc,normal_pars_fragment:zc,normal_pars_vertex:Vc,normal_vertex:Hc,normalmap_pars_fragment:Gc,clearcoat_normal_fragment_begin:Wc,clearcoat_normal_fragment_maps:Xc,clearcoat_pars_fragment:qc,iridescence_pars_fragment:Yc,opaque_fragment:Zc,packing:$c,premultiplied_alpha_fragment:Jc,project_vertex:Kc,dithering_fragment:jc,dithering_pars_fragment:Qc,roughnessmap_fragment:th,roughnessmap_pars_fragment:eh,shadowmap_pars_fragment:nh,shadowmap_pars_vertex:ih,shadowmap_vertex:sh,shadowmask_pars_fragment:rh,skinbase_vertex:oh,skinning_pars_vertex:ah,skinning_vertex:lh,skinnormal_vertex:ch,specularmap_fragment:hh,specularmap_pars_fragment:uh,tonemapping_fragment:fh,tonemapping_pars_fragment:dh,transmission_fragment:ph,transmission_pars_fragment:mh,uv_pars_fragment:gh,uv_pars_vertex:xh,uv_vertex:yh,worldpos_vertex:_h,background_vert:vh,background_frag:Mh,backgroundCube_vert:Sh,backgroundCube_frag:bh,cube_vert:wh,cube_frag:Eh,depth_vert:Th,depth_frag:Ah,distanceRGBA_vert:Rh,distanceRGBA_frag:Ch,equirect_vert:Ih,equirect_frag:Ph,linedashed_vert:Lh,linedashed_frag:Dh,meshbasic_vert:Fh,meshbasic_frag:Uh,meshlambert_vert:Nh,meshlambert_frag:Oh,meshmatcap_vert:Bh,meshmatcap_frag:kh,meshnormal_vert:zh,meshnormal_frag:Vh,meshphong_vert:Hh,meshphong_frag:Gh,meshphysical_vert:Wh,meshphysical_frag:Xh,meshtoon_vert:qh,meshtoon_frag:Yh,points_vert:Zh,points_frag:$h,shadow_vert:Jh,shadow_frag:Kh,sprite_vert:jh,sprite_frag:Qh},tt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},Eo={basic:{uniforms:Wt([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Wt([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,tt.lights,{emissive:{value:new It(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Wt([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,tt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Wt([tt.common,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.roughnessmap,tt.metalnessmap,tt.fog,tt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Wt([tt.common,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.gradientmap,tt.fog,tt.lights,{emissive:{value:new It(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Wt([tt.common,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Wt([tt.points,tt.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Wt([tt.common,tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Wt([tt.common,tt.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Wt([tt.common,tt.bumpmap,tt.normalmap,tt.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Wt([tt.sprite,tt.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:Wt([tt.common,tt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:Wt([tt.lights,tt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Eo.physical={uniforms:Wt([Eo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var We=(1+Math.sqrt(5))/2,pn=1/We,hx=[new W(-We,pn,0),new W(We,pn,0),new W(-pn,0,We),new W(pn,0,We),new W(0,We,-pn),new W(0,We,pn),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)];var ux=new Float32Array(16),fx=new Float32Array(9),dx=new Float32Array(4);var px={[Vs]:Hs,[Gs]:Ys,[Xs]:Zs,[Ws]:qs,[Hs]:Vs,[Ys]:Gs,[Zs]:Xs,[qs]:Ws};var eu=[[7572892,9545389,6783889,9084329,8492444],[14998471,13420733,15657435,12960699,14272166,11845060],[11957851,10576206,9598310,13010795,13345659,11501667],[15262936,14207405,13094852,14930877,12564134,14012355]];function we(s){let t=(s|0)^2654435769;return t=Math.imul(t^t>>>16,73244475),t=Math.imul(t^t>>>16,73244475),((t^t>>>16)>>>0)/4294967296}function To(s,t,e=1){return s>=55?t<.62?0:1:s>=22?t<.22?0:t<.22+.48*e?2:1:s>=11?t<.55*e?2:1:3}function Ao(s,t){let e=eu[s];return new It(e[Math.floor(t*7919)%e.length]).multiplyScalar(.9+t*13.7%1*.18)}var at={OFFICE:0,STONE:1,BRICK:2,HOUSE:3,PLAIN:9,FOLIAGE:10,LAMP:11,GLASS:12,SIGNAL:13,SOLAR:14,PAINT:19,TAIL:20};var Mr={};sa(Mr,{CAR_COLORS:()=>se,MeshBuilder:()=>zi,arrayBuffers:()=>mn,base:()=>_t,bench:()=>Wn,bikeRack:()=>sr,bollard:()=>ir,busShelter:()=>Hi,bush:()=>ge,cafeSet:()=>Gi,car:()=>Ue,carGeometry:()=>mu,drinkingFountain:()=>ar,flowers:()=>Ee,geometryFromArrays:()=>gu,goal:()=>yr,hedge:()=>fu,hydrant:()=>or,infoBoard:()=>hr,menuBoard:()=>pr,parkingSign:()=>xr,playground:()=>_r,postBox:()=>rr,pump:()=>vr,recyclingBins:()=>lr,rgb:()=>Gn,rock:()=>pu,sculpture:()=>ur,shopPlanter:()=>dr,stopSign:()=>gr,storefront:()=>fr,streetLight:()=>er,subwayEntrance:()=>cr,trafficSignal:()=>mr,tree:()=>me,wasteBasket:()=>nr});var Ro=new Map;function Gn(s){let t=Ro.get(s);if(!t){let e=new It,n=typeof s=="string"?s.trim().toLowerCase().replace(/[\s_-]/g,"").replace(/grey/g,"gray"):s;typeof n=="string"&&!/^#[0-9a-f]{3,8}$/.test(n)&&!(n in It.NAMES)?e.set(13617339):e.set(n),t=[Math.round(Math.min(1,e.r)*255),Math.round(Math.min(1,e.g)*255),Math.round(Math.min(1,e.b)*255)],Ro.set(s,t)}return t}var zi=class{constructor(t=8192){this.count=0,this.allocate(t)}allocate(t){let e=(n,i)=>{let r=new n.constructor(t*i);return r.set(n.subarray(0,this.count*i)),r};this.position?(this.position=e(this.position,3),this.normal=e(this.normal,3),this.uv=e(this.uv,2),this.info=e(this.info,2),this.color=e(this.color,3)):(this.position=new Float32Array(t*3),this.normal=new Float32Array(t*3),this.uv=new Float32Array(t*2),this.info=new Float32Array(t*2),this.color=new Uint8Array(t*3)),this.capacity=t}vertex(t,e,n,i,r,o,c,l,a,h,f){this.count>=this.capacity&&this.allocate(this.capacity*2);let g=this.count++;this.position[g*3]=t,this.position[g*3+1]=e,this.position[g*3+2]=n,this.normal[g*3]=i,this.normal[g*3+1]=r,this.normal[g*3+2]=o,this.color[g*3]=c[0],this.color[g*3+1]=c[1],this.color[g*3+2]=c[2],this.uv[g*2]=l,this.uv[g*2+1]=a,this.info[g*2]=h,this.info[g*2+1]=f}tri(t,e,n,i,r,o=at.PLAIN,c=0,l=tr,a=tr,h=tr){let f=(e[1]-t[1])*(n[2]-t[2])-(e[2]-t[2])*(n[1]-t[1]),g=(e[2]-t[2])*(n[0]-t[0])-(e[0]-t[0])*(n[2]-t[2]),x=(e[0]-t[0])*(n[1]-t[1])-(e[1]-t[1])*(n[0]-t[0]);f*i[0]+g*i[1]+x*i[2]<0&&([e,n]=[n,e],[a,h]=[h,a]);for(let[_,S]of[[t,l],[e,a],[n,h]])this.vertex(_[0],_[1],_[2],i[0],i[1],i[2],r,S[0],S[1],o,c)}quad(t,e,n,i,r,o,c,l,a,h,f,g){this.tri(t,e,n,r,o,c,l,a,h,f),this.tri(t,n,i,r,o,c,l,a,f,g)}polygon(t,e,n,i,r=at.PLAIN,o=0,c=!0){if(t.length<3)return;let l=t.map(([x,_])=>new Lt(x,_)),a=e.filter(x=>x.length>2).map(x=>x.map(([_,S])=>new Lt(_,S))),h;try{h=kn.triangulateShape(l,a)}catch{return}let f=[...l,...a.flat()],g=c?nu:iu;for(let[x,_,S]of h)this.tri([f[x].x,n,f[x].y],[f[_].x,n,f[_].y],[f[S].x,n,f[S].y],g,i,r,o,[f[x].x,f[x].y],[f[_].x,f[_].y],[f[S].x,f[S].y])}shape(t,e,n,i=at.PLAIN,r=0,o=0,c=0){let{position:l,normal:a}=Co[t]||(Co[t]=ru(t)),h=e.elements,f=su.getNormalMatrix(e).elements;for(let g=0;g<l.length;g+=3){let x=l[g],_=l[g+1],S=l[g+2],T=a[g],A=a[g+1],w=a[g+2],P=f[0]*T+f[3]*A+f[6]*w,I=f[1]*T+f[4]*A+f[7]*w,F=f[2]*T+f[5]*A+f[8]*w,U=Math.hypot(P,I,F)||1;P/=U,I/=U,F/=U,this.vertex(h[0]*x+h[4]*_+h[8]*S+h[12],h[1]*x+h[5]*_+h[9]*S+h[13],h[2]*x+h[6]*_+h[10]*S+h[14],P,I,F,n,c,o,i,r)}}arrays(){if(!this.count)return null;let t=this.count;return{position:this.position.slice(0,t*3),normal:this.normal.slice(0,t*3),color:this.color.slice(0,t*3),uv:this.uv.slice(0,t*2),info:this.info.slice(0,t*2)}}geometry(){if(!this.count)return null;let t=new fe,e=this.count;return t.setAttribute("position",new Dt(this.position.slice(0,e*3),3)),t.setAttribute("normal",new Dt(this.normal.slice(0,e*3),3)),t.setAttribute("color",new Dt(this.color.slice(0,e*3),3,!0)),t.setAttribute("facadeUv",new Dt(this.uv.slice(0,e*2),2)),t.setAttribute("facadeInfo",new Dt(this.info.slice(0,e*2),2)),t.computeBoundingSphere(),t}},tr=[0,0],nu=[0,1,0],iu=[0,-1,0],su=new ct,Co={};function ru(s){let t={box:()=>new Dn(1,1,1),cyl:()=>new Ve(.5,.5,1,10),cyl6:()=>new Ve(.5,.5,1,6),cone:()=>new Fn(.5,1,9),ico:()=>new fn(1,1),ico0:()=>new fn(1,0),sphere:()=>new dn(.5,10,7),oct:()=>new zn(1,0),dome:()=>new dn(.5,10,5,0,Math.PI*2,0,Math.PI/2),torus:()=>new Vn(.5,.045,5,12)}[s]();return t.index?Io(t.toNonIndexed()):Io(t)}function Io(s){return{position:s.attributes.position.array,normal:s.attributes.normal.array}}var ou=new Bt,Po=new Bt,au=new Bt,lu=new ue,cu=new ke,hu=new W,uu=new W,Sx=new W(0,1,0);function _t(s,t,e,n=0){return ou.makeRotationY(n).setPosition(s,t,e).clone()}function z(s,t,e,n,i,r,o,c=0,l=0,a=0){return Po.compose(hu.set(t,e,n),lu.setFromEuler(cu.set(c,l,a)),uu.set(i,r,o)),au.multiplyMatrices(s,Po)}var V=(s,t,e,n,i,r,o)=>s.shape(t,e,Gn(n),i,r,o),Vi=[5212732,6134336,4620086,6989128,4158516,7908687,5671994];function me(s,t,e,n,i,{kind:r="broadleaf",y:o=0,autumn:c=!1}={}){let l=_t(t,o,e,i()*6.28),a=i();if(r==="conifer"){V(s,"cyl6",z(l,0,n*.15,0,.28,n*.3,.28),5981235);let x=[3104054,3697468,2839858][Math.floor(i()*3)];for(let _=0;_<3;_++)V(s,"cone",z(l,0,n*(.32+_*.2),0,n*(.42-_*.1),n*.38,n*(.42-_*.1)),x,at.FOLIAGE,a,.4+_*.3);return}if(r==="palm"){let x=(i()-.5)*.25;V(s,"cyl6",z(l,Math.sin(x)*n*.5,n*.5,0,.32,n,.32,0,0,-x),9073494);let _=Math.sin(x)*n;for(let S=0;S<7;S++){let T=S/7*Math.PI*2;V(s,"box",z(l,_+Math.cos(T)*1.4,n-.3,Math.sin(T)*1.4,3,.08,.7,0,-T,-.45),5214010,at.FOLIAGE,a,1)}return}let h=.1+n*.014;V(s,"cyl6",z(l,0,n*.25,0,h*2,n*.5,h*2),6179386);let f=c?[13203247,14131258,11879982][Math.floor(i()*3)]:Vi[Math.floor(i()*Vi.length)],g=n*(.3+i()*.06);V(s,"ico",z(l,0,n*.64,0,g,g*1.05,g),f,at.FOLIAGE,a,1),V(s,"ico0",z(l,g*.45,n*.76,g*.2,g*.62,g*.58,g*.62),f,at.FOLIAGE,a,1)}function ge(s,t,e,n,i,r){let o=_t(t,0,e,i()*6.28);V(s,"ico0",z(o,0,n*.42,0,n*.62,n*.48,n*.62),r??Vi[Math.floor(i()*Vi.length)],at.FOLIAGE,i(),.35)}function fu(s,t,e,n,i){V(s,"box",z(_t(t,0,e,i),0,.55,0,.7,1.1,n),4160053,at.FOLIAGE,0,.15)}var du=[14826587,15895592,16175917,16777215,11557588,15364008,5078496,16734774];function pu(s,t,e,n,i){let r=.2+i()*.5,o=_t(t,n+r*.18,e,i()*Math.PI*2);V(s,"ico0",z(o,0,0,0,r*1.3,r*.55,r,.12,0,.15),[8948600,10065030,8160377][Math.floor(i()*3)])}function Ee(s,t,e,n,i=du){let r=_t(t,0,e,n()*6.28),o=i[Math.floor(n()*i.length)];V(s,"ico0",z(r,0,.1,0,.22,.14,.22),5016119,at.FOLIAGE,n(),.2);for(let c=0;c<5;c++){let l=c*1.26+n();V(s,"oct",z(r,Math.cos(l)*.13,.26+n()*.08,Math.sin(l)*.13,.055,.05,.055),o,at.FOLIAGE,n(),.5)}}function er(s,t,e,n,{style:i="modern"}={}){let r=_t(t,.15,e,n);if(i==="classic"){V(s,"cyl6",z(r,0,2,0,.16,4,.16),2437936),V(s,"cyl6",z(r,0,.3,0,.34,.6,.34),2437936),V(s,"sphere",z(r,0,4.25,0,.48,.55,.48),16774360,at.LAMP);return}V(s,"cyl6",z(r,0,3.6,0,.16,7.2,.16),5331804),V(s,"box",z(r,0,7.15,.8,.09,.09,1.7),5331804),V(s,"box",z(r,0,7.05,1.65,.32,.14,.62),3883844),V(s,"box",z(r,0,6.97,1.65,.26,.03,.52),16774102,at.LAMP)}function Wn(s,t,e,n){let i=_t(t,0,e,n);V(s,"box",z(i,0,.45,0,1.7,.06,.42),10512187),V(s,"box",z(i,0,.78,.2,1.7,.32,.05,-.12),10512187);for(let r of[-.72,.72])V(s,"box",z(i,r,.38,.02,.07,.76,.48),3093555)}function nr(s,t,e){let n=_t(t,0,e);V(s,"cyl",z(n,0,.45,0,.52,.9,.52),3037759),V(s,"cyl",z(n,0,.93,0,.56,.06,.56),2371880)}function ir(s,t,e){let n=_t(t,0,e);V(s,"cyl6",z(n,0,.45,0,.2,.9,.2),3817281),V(s,"cyl6",z(n,0,.78,0,.21,.06,.21),14277071)}function sr(s,t,e,n){let i=_t(t,0,e,n);for(let r of[-.8,0,.8]){for(let o of[-.3,.3])V(s,"box",z(i,r,.42,o,.05,.84,.05),9278870);V(s,"box",z(i,r,.84,0,.05,.05,.65),9278870)}for(let r of[-.7,.1]){let o=r<0?12347208:3504259;for(let c of[-.55,.55]){V(s,"torus",z(i,r,.35,c,.66,.66,.66,0,Math.PI/2),3028022),V(s,"torus",z(i,r,.35,c,.57,.57,.57,0,Math.PI/2),12042685);for(let l of[0,Math.PI/3,-Math.PI/3])V(s,"box",z(i,r,.35,c,.016,.58,.012,l),11450292)}for(let[c,l]of[[[.35,-.55],[.37,0]],[[.37,0],[.82,-.2]],[[.82,-.2],[.35,-.55]],[[.82,-.2],[.89,.39]],[[.89,.39],[.37,0]],[[.89,.39],[.35,.55]],[[.89,.39],[1.03,.36]]]){let a=l[0]-c[0],h=l[1]-c[1];V(s,"cyl6",z(i,r,(c[0]+l[0])/2,(c[1]+l[1])/2,.035,Math.hypot(a,h),.035,Math.atan2(h,a)),o)}V(s,"box",z(i,r,.86,-.23,.18,.065,.28),3421752),V(s,"box",z(i,r,1.03,.36,.46,.035,.04),3883844),V(s,"box",z(i,r,.36,0,.3,.045,.07),3883844)}}function Hi(s,t,e,n,i=3108787){let r=_t(t,.15,e,n);V(s,"box",z(r,0,2.5,0,3.6,.12,1.6),3950152),V(s,"box",z(r,0,1.3,-.72,3.4,2.2,.05),10470351,at.GLASS),V(s,"box",z(r,-1.75,1.3,-.05,.05,2.2,1.3),10470351,at.GLASS);for(let o of[-1.75,1.75])V(s,"box",z(r,o,1.25,.7,.08,2.5,.08),3950152);V(s,"box",z(r,0,.45,-.45,2.4,.06,.4),9080719),V(s,"cyl6",z(r,2.4,1.3,.6,.08,2.6,.08),7041650),V(s,"box",z(r,2.4,2.45,.6,.5,.5,.05),i)}function rr(s,t,e,n){let i=_t(t,0,e,0);if(n==="us"){V(s,"box",z(i,0,.55,0,.48,1.1,.5),2772890),V(s,"cyl",z(i,0,1.1,0,.48,.5,.5,0,0,Math.PI/2),2772890);return}let r=n==="uk"||n==="jp"?13116959:15909166;if(n==="uk"||n==="jp"){V(s,"cyl",z(i,0,.7,0,.5,1.4,.5),r),V(s,"dome",z(i,0,1.4,0,.56,.3,.56),2039583);return}V(s,"cyl6",z(i,0,.5,0,.08,1,.08),5593947),V(s,"box",z(i,0,1.15,0,.45,.55,.35),r)}function or(s,t,e){let n=_t(t,.15,e);V(s,"cyl",z(n,0,.32,0,.3,.64,.3),13119786),V(s,"dome",z(n,0,.64,0,.34,.2,.34),13119786),V(s,"cyl6",z(n,0,.42,0,.16,.16,.48,Math.PI/2),14277071)}function ar(s,t,e){let n=_t(t,0,e);V(s,"box",z(n,0,.45,0,.35,.9,.35),7240310),V(s,"cyl",z(n,0,.93,0,.5,.08,.5),9280149)}function lr(s,t,e,n){let i=_t(t,0,e,n);[2911669,3967551,14726186].forEach((r,o)=>V(s,"box",z(i,(o-1)*1.3,.7,0,1.2,1.4,1),r))}function cr(s,t,e,n){let i=_t(t,.15,e,n);for(let r of[-1,1])V(s,"box",z(i,r*1,.55,0,.06,1.1,4),2907967),V(s,"box",z(i,r,1.1,0,.1,.06,4),2907967);V(s,"box",z(i,0,.55,-2,2,1.1,.06),2907967),V(s,"box",z(i,0,-.3,.2,1.9,.6,3.6),2501162);for(let r of[-1,1])V(s,"cyl6",z(i,r,1.6,-2,.1,1,.1),2907967),V(s,"sphere",z(i,r,2.25,-2,.35,.35,.35),8376714,at.LAMP)}function hr(s,t,e,n){let i=_t(t,0,e,n);for(let r of[-.5,.5])V(s,"box",z(i,r,.9,0,.08,1.8,.08),3950152);V(s,"box",z(i,0,1.45,0,1.2,.9,.06),15328468)}function ur(s,t,e,n){let i=_t(t,0,e,n()*6.28);V(s,"box",z(i,0,.5,0,1.4,1,1.4),12104356);let r=[10251068,12597547,2977694,14267466][Math.floor(n()*4)];V(s,"sphere",z(i,0,1.9,0,1.6,1.6,1.6),r,at.PLAIN),V(s,"box",z(i,0,2.9,0,.5,1.2,.5,.4,0,.5),r)}function Gi(s,t,e,n,i){let r=_t(t,.15,e,n),o=[12597547,3046747,15787730,2903942,14852918][Math.floor(i()*5)];V(s,"cyl",z(r,0,.72,0,.7,.04,.7),15262938),V(s,"cyl6",z(r,0,.36,0,.06,.72,.06),3027763);for(let c of[0,Math.PI]){let l=Math.cos(c)*.65,a=Math.sin(c)*.65;V(s,"box",z(r,l,.45,a,.42,.05,.42),3027763),V(s,"box",z(r,l*1.3,.72,a,.05,.55,.42),3027763)}V(s,"cyl6",z(r,0,1.3,0,.05,1.2,.05),14275783),V(s,"cone",z(r,0,2.15,0,2.6,.55,2.6),o)}function fr(s,t,e){let{x:n,z:i,yaw:r,width:o}=t,c=_t(n,.15,i,r),l=3162951;V(s,"box",z(c,0,1.45,0,o,2.9,.13),15130574);let a=o*.28,h=o*.59;V(s,"box",z(c,-o*.17,1.4,.09,h,2.18,.07),3560803,at.GLASS),V(s,"box",z(c,a,1.2,.12,.96,2.35,.09),l),V(s,"box",z(c,a,1.33,.18,.79,1.94,.03),6653585,at.GLASS),V(s,"box",z(c,a+.27,1.15,.24,.035,.38,.06),14010019);for(let x of[-o*.47,-o*.17,o*.125])V(s,"box",z(c,x,1.42,.145,.07,2.28,.08),l);for(let x of[.3,2.5])V(s,"box",z(c,-o*.17,x,.15,h+.07,.075,.08),l);V(s,"box",z(c,0,.14,.12,o+.1,.23,.28),10198161),V(s,"box",z(c,0,2.94,.1,o,.52,.18),e),V(s,"box",z(c,0,3.26,.12,o+.18,.12,.3),l);let f=o*.97,g=Math.ceil(f/.42);for(let x=0;x<g;x++){let _=x%2?15985106:e,S=-f/2+(x+.5)*f/g;V(s,"box",z(c,S,2.67,.68,f/g,.07,1.3,.13),_),V(s,"box",z(c,S,2.47,1.3,f/g,.22,.07),_)}V(s,"box",z(c,-o*.17,2.4,.19,h-.15,.035,.06),16768940,at.LAMP)}function dr(s,t,e,n,i,r){let o=_t(t,.15,e,n);V(s,"box",z(o,0,.24,0,.68,.48,.68),i),V(s,"box",z(o,0,.49,0,.6,.03,.6),5260340),V(s,"ico",z(o,0,.74,0,.72,.66,.72),6456906,at.FOLIAGE,r(),.4)}function pr(s,t,e,n){let i=_t(t,.15,e,n);for(let r of[-1,1])V(s,"box",z(i,0,.55,r*.17,.55,1.04,.06,r*-.2),11766616);V(s,"box",z(i,0,.65,.2,.45,.66,.03,-.2),2506556);for(let r=0;r<4;r++)V(s,"box",z(i,-.025,.83-r*.105,.25+r*.021,.29-r%2*.08,.018,.012),15657166)}function mr(s,t,e,n,i,r){let o=_t(t,.15,e,n);V(s,"cyl6",z(o,0,2.2,0,.16,4.4,.16),3883072),V(s,"box",z(o,0,3.6,.2,.34,1,.26),3027506),[16726832,16756736,3461208].forEach((c,l)=>s.shape("sphere",z(o,0,3.92-l*.32,.34,.2,.2,.08),Gn(c),at.SIGNAL,r,i,l))}function gr(s,t,e,n){let i=_t(t,.15,e,n);V(s,"cyl6",z(i,0,1.1,0,.07,2.2,.07),10133664),V(s,"cyl",z(i,0,2.3,.05,.75,.75,.04,Math.PI/2),12856099)}function xr(s,t,e,n){let i=_t(t,.15,e,n);V(s,"cyl6",z(i,0,1.1,0,.07,2.2,.07),10133664),V(s,"box",z(i,0,2.3,.05,.55,.55,.04),2777784)}function yr(s,t,e,n,i=7.3){let r=_t(t,.03,e,n);for(let o of[-i/2,i/2])V(s,"box",z(r,o,1.22,0,.12,2.44,.12),16119280);V(s,"box",z(r,0,2.44,0,i+.12,.12,.12),16119280)}function _r(s,t,e,n,i){let r=_t(t,.03,e,n);for(let[c,l]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])V(s,"box",z(r,c,1,l,.1,2,.1),3108787);V(s,"box",z(r,0,1.5,0,1.4,.1,1.4),15250735),V(s,"box",z(r,0,2.2,0,1.5,.08,1.5),14173487),V(s,"box",z(r,0,.8,1.85,.7,.06,2.7,.58),14173487);let o=_t(0,0,0);o.multiplyMatrices(r,o.makeTranslation(4,0,0));for(let c of[-1.6,1.6])for(let l of[-.6,.6])V(s,"box",z(o,c,1.2,l*.7,.1,2.5,.1,l>0?-.25:.25),4165455);V(s,"box",z(o,0,2.4,0,3.4,.1,.1),4165455);for(let c of[-.7,.7]){V(s,"box",z(o,c,.5,0,.45,.05,.2),14173487);for(let l of[-.18,.18])V(s,"box",z(o,c+l,1.45,0,.02,1.9,.02),9278870)}i()<.7&&(V(s,"box",z(r,-3.5,.25,0,1.6,.5,1.6),12753499),V(s,"box",z(r,-3.5,.45,0,1.3,.1,1.3),14929816))}var se=[15987695,2106149,11777978,6975862,11022127,3102340,15130572,4090450,8014476,14255663];function vr(s,t,e,n){let i=_t(t,0,e,n);V(s,"box",z(i,0,.14,0,1.65,.22,.88),9868428),V(s,"box",z(i,0,.96,0,1,1.6,.52),15130831),V(s,"box",z(i,0,1.88,0,1.14,.28,.62),16012853);for(let r of[-1,1])V(s,"box",z(i,0,1.35,.27*r,.67,.36,.04),1586744),V(s,"box",z(i,0,.7,.27*r,.95,.6,.04),14045492),V(s,"box",z(i,.58*r,1,0,.06,1.3,.07),2303788),V(s,"box",z(i,.75*r,.9,0,.06,1.1,.07),2303788),V(s,"box",z(i,.67*r,.36,0,.2,.06,.07),2303788),V(s,"box",z(i,.71*r,1.41,0,.11,.26,.15),1540177)}function Ue(s,t,e){let n=(r,o,c)=>{let l;for(let[a,h,f,g,x]of r){let _=[[h-x,f],[-h+x,f],[-h,f-x],[-h,g+x],[-h+x,g],[h-x,g],[h,g+x],[h,f-x]].map(([S,T])=>new W(S,a,T).applyMatrix4(t));if(l)for(let S=0;S<8;S++){let T=(S+1)%8,A=l[S],w=_[S],P=new W().subVectors(w,A).cross(new W().subVectors(l[T],A)).normalize();s.quad(A.toArray(),w.toArray(),_[T].toArray(),l[T].toArray(),P.toArray(),Gn(o),c)}l=_}s.polygon(l.map(a=>[a.x,a.z]),[],l[0].y,Gn(o),c)};n([[.28,.81,2.1,-2.1,.25],[.42,.905,2.24,-2.23,.2],[.73,.92,2.21,-2.2,.18],[.86,.87,2.07,-2.13,.22],[.96,.82,1.26,-1.72,.12]],e,at.PAINT),n([[.956,.8,1.26,-1.72,.1],[1.405,.68,.51,-1.08,.16]],3231072,at.GLASS),n([[1.398,.704,.54,-1.1,.15],[1.475,.61,.43,-1.02,.17]],e,at.PAINT);let i=(r,o,c,l,a,h,f,g=at.PLAIN,x=0,_=0)=>V(s,"box",z(t,r,o,c,l,a,h,x,0,_),f,g);i(0,.496,2.24,1,.21,.025,1318432),i(0,.51,2.269,.39,.123,.015,15195856),i(0,.51,-2.26,.39,.123,.015,15195856);for(let r of[-1,1]){i(.746*r,1.19,-.31,.069,.484,.102,1383718,at.PLAIN,0,.26*r),i(.88*r,1.045,.91,.21,.112,.161,e,at.PAINT),i(.647*r,.682,2.226,.414,.103,.035,16774358,at.LAMP),i(.59*r,.7,-2.218,.48,.101,.042,12526874,at.TAIL);for(let o of[-1.36,1.36])V(s,"cyl",z(t,.829*r,.33,o,.676,.265,.676,0,0,Math.PI/2),1514272),V(s,"cyl",z(t,.967*r,.33,o,.417,.019,.417,0,0,Math.PI/2),10265774),V(s,"cyl6",z(t,.984*r,.33,o,.176,.021,.176,0,0,Math.PI/2),3356992)}}function mu(){let s=new zi(1024);return Ue(s,_t(0,0,0),16777215),s.geometry()}function gu(s){if(!s)return null;let t=new fe;return t.setAttribute("position",new Dt(s.position,3)),t.setAttribute("normal",new Dt(s.normal,3)),t.setAttribute("color",new Dt(s.color,3,!0)),t.setAttribute("facadeUv",new Dt(s.uv,2)),t.setAttribute("facadeInfo",new Dt(s.info,2)),t.computeBoundingSphere(),t}function mn(s){return s?[s.position.buffer,s.normal.buffer,s.color.buffer,s.uv.buffer,s.info.buffer]:[]}function Lo(s,t){return s.filter(e=>e.tags.name&&e.tags.labelType).map(e=>({name:e.tags.name,type:e.tags.labelType,kind:e.tags.poi||e.tags.roadClass,rank:e.tags.rank||20,points:e.geometry.map(n=>bt(n.lat,n.lon,t))}))}var Do=new Set(["shop","restaurant","cafe","fast_food","bar","pub","ice_cream","bakery","supermarket","convenience","grocery","clothes","shoes","books","florist","hairdresser","beauty","pharmacy","optician","bicycle","butcher","greengrocer","deli","gift","jewelry","electronics","department_store"]),Fo=new Set(["restaurant","cafe","fast_food","bar","pub","ice_cream","bakery"]),Sr=s=>Do.has(s.subclass)?s.subclass:Do.has(s.poi)?s.poi:null;function xu(s){s.length=0,s.cumulative=[0];for(let t=1;t<s.pts.length;t++)s.length+=Math.hypot(s.pts[t][0]-s.pts[t-1][0],s.pts[t][1]-s.pts[t-1][1]),s.cumulative.push(s.length);return s}function Uo(s,{key:t,kind:e,width:n,sidewalk:i,bridge:r,blocked:o,roads:c,rect:l}){let a=["footway","path","pedestrian"].includes(e);if(r||!a&&!["residential","tertiary","secondary","primary"].includes(e))return[];let h=[];for(let f of a?[0]:[-1,1]){let g=[],x=0,_=()=>{if(g.length>1){let S=xu({id:`${t}:${f}:${x++}`,pts:g,y:a?.05:.15,path:a});S.length>=9&&h.push(S)}g=[]};for(let S=1;S<s.length;S++){let[T,A]=s[S-1],[w,P]=s[S],I=Math.hypot(w-T,P-A);if(I<.01)continue;let F=(w-T)/I,U=(P-A)/I,B=f*(n/2+Math.min(.95,i/2)),O=Math.ceil(I);for(let H=0;H<=O;H++){let Y=T+(w-T)*H/O-U*B,K=A+(P-A)*H/O+F*B;if(Y<l.minX||Y>=l.maxX||K<l.minZ||K>=l.maxZ||c.onRoad(Y,K,.48)||[[0,0],[.38,0],[-.38,0],[0,.38],[0,-.38]].some(([xt,Rt])=>o(Y+xt,K+Rt))){_();continue}let ot=g.at(-1),ut=ot&&Math.hypot(Y-ot[0],K-ot[1]);ut>1.6&&_(),(!g.length||ut>.05)&&g.push([Y,K])}}_()}return h}function Wi(s,t,e){let n=s.filter(h=>h.kind===1&&h.tags.building).map(h=>{let f=pe(h.tags);return{e:h,levels:f,pts:h.geometry.map(g=>bt(g.lat,g.lon,t)),holes:(h.holes||[]).map(g=>g.map(x=>bt(x.lat,x.lon,t)))}}).filter(h=>!h.levels.open&&h.levels.kind==="building"&&h.levels.base<.3&&h.levels.top>=3.5),i=new Map,r=80;for(let h of n){let f=h.pts.map(x=>x[0]),g=h.pts.map(x=>x[1]);for(let x=Math.floor(Math.min(...f)/r);x<=Math.floor(Math.max(...f)/r);x++)for(let _=Math.floor(Math.min(...g)/r);_<=Math.floor(Math.max(...g)/r);_++){let S=x+","+_;i.has(S)||i.set(S,[]),i.get(S).push(h)}}let o=(h,f)=>i.get(Math.floor(h/r)+","+Math.floor(f/r))||[],c=(h,f)=>o(h,f).some(g=>lt(h,f,g.pts)&&!g.holes.some(x=>lt(h,f,x))),l=new Map,a=[];for(let h of s){let f=Sr(h.tags);if(h.kind!==2||!f||!h.tags.name||Number(h.tags.level||0)!==0)continue;let[g,x]=bt(h.geometry[0].lat,h.geometry[0].lon,t),_=null,S=new Set;for(let T=-1;T<=1;T++)for(let A=-1;A<=1;A++)for(let w of o(g+T*r,x+A*r))S.add(w);for(let T of S){let A=lt(g,x,T.pts)&&!T.holes.some(w=>lt(g,x,w));for(let w=0;w<T.pts.length;w++){let P=T.pts[w],I=T.pts[(w+1)%T.pts.length],F=I[0]-P[0],U=I[1]-P[1],B=Math.hypot(F,U);if(B<4.4)continue;let O=Math.min(6.4,B-1),H=(O/2+.3)/B,Y=Math.max(H,Math.min(1-H,((g-P[0])*F+(x-P[1])*U)/(B*B))),K=P[0]+F*Y,et=P[1]+U*Y,st=Math.hypot(K-g,et-x);if(st>(A?65:9))continue;let ot=-U/B,ut=F/B;lt(K+ot*.3,et+ut*.3,T.pts)&&(ot=-ot,ut=-ut);let xt=e.nearest(K+ot,et+ut,65,!1);if(!xt||(xt.x-K)*ot+(xt.z-et)*ut<1||[-O/2,0,O/2].some(Mt=>c(K+ot*.4+ut*Mt,et+ut*.4-ot*Mt))||e.onRoad(K+ot*.65,et+ut*.65,.2))continue;let Rt=st+xt.distance*.3+(A?0:20);_&&Rt>=_.score||a.some(Mt=>Math.hypot(Mt.x-K,Mt.z-et)<(Mt.width+O)/2+.6)||(_={id:h.id,name:h.tags.name,kind:f,x:K+ot*.08,z:et+ut*.08,nx:ot,nz:ut,yaw:Math.atan2(ot,ut),width:O,score:Rt})}}_&&(a.push(_),l.set(h,_))}return l}var gn={GRASS:15,EARTH:16,SAND:17,ASPHALT:18},br=new Set(["grass","park","garden","meadow","village_green","recreation_ground","golf_course","orchard","allotments","cemetery","residential","school","college","university","kindergarten"]);function No(s){return br.has(s)?gn.GRASS:["wood","forest","scrub","heath","flowerbed","farmland"].includes(s)?gn.EARTH:["sand","beach"].includes(s)?gn.SAND:9}function Xi(s,t){let e=new Map,n=60;for(let i of s){if(i.kind!==1||!(i.tags.natural==="water"||i.tags.highway||["parking","pitch","playground","track","apron","runway","taxiway","industrial","commercial","retail"].includes(i.tags.area)))continue;let r=i.geometry.map(h=>bt(h.lat,h.lon,t)),o=(i.holes||[]).map(h=>h.map(f=>bt(f.lat,f.lon,t))),c={pts:r,holes:o},l=r.map(h=>h[0]),a=r.map(h=>h[1]);for(let h=Math.floor(Math.min(...l)/n);h<=Math.floor(Math.max(...l)/n);h++)for(let f=Math.floor(Math.min(...a)/n);f<=Math.floor(Math.max(...a)/n);f++){let g=h+","+f;e.has(g)||e.set(g,[]),e.get(g).push(c)}}return(i,r)=>(e.get(Math.floor(i/n)+","+Math.floor(r/n))||[]).some(o=>lt(i,r,o.pts)&&!o.holes.some(c=>lt(i,r,c)))}var{MeshBuilder:qi,rgb:Et,base:Ye}=Mr,yu={motorway:22,trunk:18,primary:14,secondary:12,tertiary:10,residential:8,service:4.5,track:3,footway:2.2,path:1.8,cycleway:2.2,pedestrian:5,steps:2.4,platform:3},Er=new Set(["motorway","trunk","primary","secondary","tertiary"]),Zi=new Set(["footway","path","cycleway","pedestrian","steps","platform","track"]),Oo=6.5,Bo=2500,ko=[6119782,5001043,7236712,6117973,5725283,7035468],Z={base:.005,landuse:.012,campus:.015,green:.02,wood:.021,natural:.024,sport:.03,water:.03,service:.055,road:.06,path:.045,marking:.08,plaza:.12,sidewalk:.15},zo={park:[7647831,Z.green,"park"],grass:[8829793,Z.green,"lawn"],village_green:[8829793,Z.green,"lawn"],recreation_ground:[8829793,Z.green,"lawn"],garden:[8042074,Z.green+.002,"garden"],flowerbed:[6965813,Z.green+.004,"flowerbed"],meadow:[10273900,Z.green,"meadow"],allotments:[9412432,Z.green,"allotments"],dog_park:[10919788,Z.green,null],golf_course:[8373850,Z.green,"lawn"],zoo:[9813359,Z.green,"park"],theme_park:[12107686,Z.landuse,null],wood:[5208893,Z.wood,"wood"],forest:[5208893,Z.wood,"wood"],scrub:[9149017,Z.wood,"scrub"],heath:[10132066,Z.wood,"scrub"],orchard:[10272874,Z.green,"orchard"],vineyard:[9678172,Z.green,"rows"],farmland:[13353852,Z.green,"rows"],farm:[13353852,Z.green,"rows"],wetland:[7311467,Z.natural,"reeds"],sand:[15259816,Z.natural,null],beach:[15588779,Z.natural,null],rock:[10657173,Z.natural,null],bare_rock:[10657173,Z.natural,null],scree:[11644066,Z.natural,null],ice:[15660280,Z.natural,null],glacier:[15660280,Z.natural,null],cemetery:[8366181,Z.green,"cemetery"],pitch:[5217353,Z.sport,"pitch"],playground:[13206627,Z.sport,"playground"],track:[11883068,Z.sport,null],stadium:[10724250,Z.landuse,null],school:[12371365,Z.campus,null],kindergarten:[12371365,Z.campus,null],college:[12371365,Z.campus,null],university:[12371365,Z.campus,null],hospital:[13355970,Z.campus,null],commercial:[13025976,Z.landuse,null],retail:[13025976,Z.landuse,null],industrial:[11184030,Z.landuse,null],railway:[10722706,Z.landuse,null],garages:[11184030,Z.landuse,null],military:[10988182,Z.landuse,null],residential:[10334340,Z.landuse,"yard"],parking:[7369844,Z.service,"parking"],apron:[9277584,Z.landuse,null],runway:[7238258,Z.landuse,null],taxiway:[8027774,Z.landuse,null]},_u={ocean:3042444,bay:3042444,river:3833235,lake:4098208,pond:4885638,swimming_pool:5031900,reservoir:4098208,basin:4098208,dock:3501958},vu={river:14,canal:9,stream:2.4,ditch:1.2,drain:1.2,brook:1.6};function Vo(s,t){let e=t<-50&&s>15,n=s>49.8&&s<59.5&&t>-8.5&&t<2,i=t>128&&t<146&&s>30&&s<46,r=t>110&&t<155&&s<-10,o=s>35&&s<46&&t>-10&&t<30;return{us:e,uk:n,jp:i,americas:t<-30,leftDrive:n||i||r,mediterranean:o,tropical:Math.abs(s)<28,north:Math.abs(s)>52,brick:t<-30||s>49.5?1:.2,post:e?"us":n?"uk":i?"jp":"eu",roofs:e?[5001043,7032638,3950161,8011313,6117973]:o?[11884079,12871738,11029805,12546368]:i?[4082268,5595246,4869458]:[4935511,9190703,7027246,5593439],walls:e?[15855592,14275780,12372435,15194281,12108968,14074789,15328474]:o?[15786948,15321498,15986660,14464138,15258278]:[15328732,13616821,14207666,12564134,14867663]}}function Ho(s,t){let e=new Map,n=new Map,i=[],r=40,o=a=>{i.push(a);let[h,f,g,x,_]=a;for(let S=Math.floor((Math.min(h,g)-_)/r);S<=Math.floor((Math.max(h,g)+_)/r);S++)for(let T=Math.floor((Math.min(f,x)-_)/r);T<=Math.floor((Math.max(f,x)+_)/r);T++){let A=S+","+T;e.has(A)||e.set(A,[]),e.get(A).push(a)}};for(let a of s){let h=a.tags.highway;if(!h||a.kind!==0||a.tags.bridge)continue;let f=!Zi.has(h),g=a.geometry.map(_=>bt(_.lat,_.lon,t)),x=Tr(a.tags)/2;for(let _=0;_<g.length-1;_++){let[S,T]=g[_],[A,w]=g[_+1],P=Math.hypot(A-S,w-T);if(P&&(o([S,T,A,w,x,f,a.id,h]),!(!f||h==="service"||h==="track")))for(let[I,F,U,B]of[[S,T,(A-S)/P,(w-T)/P],[A,w,(S-A)/P,(T-w)/P]]){let O=Math.round(I*2)+","+Math.round(F*2);n.has(O)||n.set(O,{x:I,z:F,arms:[]});let H=n.get(O);H.arms.some(Y=>Y.ux*U+Y.uz*B>.96)||H.arms.push({ux:U,uz:B,half:x,kind:h,major:Er.has(h)})}}}let c=(a,h)=>e.get(Math.floor(a/r)+","+Math.floor(h/r))||[],l=[...n.values()].filter(a=>a.arms.length>=3);return{segments:i,intersections:l,onRoad(a,h,f=0,g=null,x=!0){for(let[_,S,T,A,w,P,I]of c(a,h)){if(x&&!P||I===g)continue;let F=T-_,U=A-S,B=Math.max(0,Math.min(1,((a-_)*F+(h-S)*U)/(F*F+U*U)));if(Math.hypot(a-_-F*B,h-S-U*B)<w+f)return!0}return!1},nearest(a,h,f=40,g=!0){let x=null;for(let _=Math.floor((a-f)/r);_<=Math.floor((a+f)/r);_++)for(let S=Math.floor((h-f)/r);S<=Math.floor((h+f)/r);S++)for(let[T,A,w,P,I,F,U,B]of e.get(_+","+S)||[]){if(g&&!F)continue;let O=w-T,H=P-A,Y=Math.max(0,Math.min(1,((a-T)*O+(h-A)*H)/(O*O+H*H))),K=T+O*Y,et=A+H*Y,st=Math.hypot(a-K,h-et);if(st<f&&(!x||st<x.distance)){let ot=Math.hypot(O,H);x={x:K,z:et,distance:st,half:I,ux:O/ot,uz:H/ot,id:U,kind:B}}}return x},nearIntersection(a,h,f){return l.some(g=>Math.hypot(g.x-a,g.z-h)<f)}}}function Tr(s){let t=parseFloat(s.width);if(t>0)return Math.min(60,/(?:ft|feet|')/i.test(s.width)?t*.3048:t);let e=parseFloat(s.lanes);if(e>0&&!Zi.has(s.highway))return Math.min(60,e*3.1+.8);let n=yu[s.highway]??8;return s.oneway&&["motorway","trunk","primary"].includes(s.highway)?n*.55:n}function Xe(s){let t=0;for(let e=0,n=s.length-1;e<s.length;n=e++)t+=(s[n][0]+s[e][0])*(s[n][1]-s[e][1]);return t/2}function Ne(s){let t=1/0,e=-1/0,n=1/0,i=-1/0;for(let[r,o]of s)t=Math.min(t,r),e=Math.max(e,r),n=Math.min(n,o),i=Math.max(i,o);return{minX:t,maxX:e,minZ:n,maxZ:i}}function Yi(s){return s.length>1&&s[0][0]===s.at(-1)[0]&&s[0][1]===s.at(-1)[1]?s.slice(0,-1):s}function qe(s){let t=null;for(let h=0;h<s.length;h++){let[f,g]=s[h],[x,_]=s[(h+1)%s.length],S=Math.hypot(x-f,_-g);if(S<.5)continue;let T=(x-f)/S,A=(_-g)/S,w=1/0,P=-1/0,I=1/0,F=-1/0;for(let[B,O]of s){let H=B*T+O*A,Y=-B*A+O*T;w=Math.min(w,H),P=Math.max(P,H),I=Math.min(I,Y),F=Math.max(F,Y)}let U=(P-w)*(F-I);(!t||U<t.area)&&(t={area:U,ux:T,uz:A,minU:w,maxU:P,minV:I,maxV:F})}if(!t)return null;let{ux:e,uz:n,minU:i,maxU:r,minV:o,maxV:c}=t;c-o>r-i&&([e,n]=[-n,e],[i,r,o,c]=[o,c,-r,-i]);let l=(i+r)/2,a=(o+c)/2;return{area:t.area,cx:l*e-a*n,cz:l*n+a*e,ux:e,uz:n,halfLong:(r-i)/2,halfShort:(c-o)/2}}function wr(s,t,e,n,i=12){for(let r=0;r<i;r++){let o=e.minX+n()*(e.maxX-e.minX),c=e.minZ+n()*(e.maxZ-e.minZ);if(lt(o,c,s)&&!t.some(l=>lt(o,c,l)))return[o,c]}return null}function Zt(s,t,e,n,i,{down:r=!1,style:o=at.PLAIN}={}){let c=e/2,l=Et(i),a=t.map((h,f)=>{let g=t[Math.max(0,f-1)],x=t[Math.min(t.length-1,f+1)],_=Math.hypot(h[0]-g[0],h[1]-g[1]),S=Math.hypot(x[0]-h[0],x[1]-h[1]),T=_?[-(h[1]-g[1])/_,(h[0]-g[0])/_]:[-(x[1]-h[1])/(S||1),(x[0]-h[0])/(S||1)],A=S?[-(x[1]-h[1])/S,(x[0]-h[0])/S]:T,w=T[0]+A[0],P=T[1]+A[1],I=Math.hypot(w,P);if(I<.01)return T.map(U=>U*c);let F=Math.min(c*2,c/Math.max(.1,(w*A[0]+P*A[1])/I));return[w/I*F,P/I*F]});for(let h=0;h<t.length-1;h++){let[f,g]=t[h],[x,_]=t[h+1];if(!Math.hypot(x-f,_-g))continue;let[T,A]=a[h],[w,P]=a[h+1],I=[[f+T,n,g+A],[x+w,n,_+P],[x-w,n,_-P],[f-T,n,g-A]];s.quad(...I,[0,1,0],l,o,0,[f,g],[x,_],[x,_],[f,g]),r&&s.quad(...I,[0,-1,0],l)}}function xe(s,t,e,n){let i=e;for(let r=0;r<s.length-1;r++){let[o,c]=s[r],[l,a]=s[r+1],h=Math.hypot(l-o,a-c);if(!h)continue;let f=(l-o)/h,g=(a-c)/h;for(let x=i;x<h;x+=t)n(o+f*x,c+g*x,f,g);i=(i-h)%t,i<0&&(i+=t)}}function Xt(s,t,e,n,i,r,o,c,l,a=at.PLAIN){let h=Ye(t,e,n,c);h.multiply(new Bt().makeScale(i,r,o)),s.shape("box",h,Et(l),a)}function*Go(s){let{elements:t,roads:e,origin:n,rect:i,region:r,landmarks:o=[]}=s,c=Math.floor(s.seed*2147483646)+1,l=()=>(c=c*16807%2147483647,(c-1)/2147483646),a=new qi(16384),h=new qi(16384),f=new qi(8192),g=new qi(1024),x=[],_=[],S=[],T=new Map,A={canopies:0,solar:0,garages:0,glass:0,parkedCars:0,storefronts:0},w=[],P=[],I=[],F=[],U={grassTufts:0,rocks:0,yardTrees:0,shrubs:0},B=u=>(T.has(u)||T.set(u,{pts:Yi(u.geometry.map(d=>bt(d.lat,d.lon,n))),holes:(u.holes||[]).map(d=>Yi(d.map(m=>bt(m.lat,m.lon,n))))}),T.get(u)),O=(u,d)=>_.some(m=>m.building&&m.minY<1.8&&u>=m.minX&&u<=m.maxX&&d>=m.minZ&&d<=m.maxZ&&lt(u,d,m.pts)&&!m.holes?.some(y=>lt(u,d,y))),H=(u,d)=>O(u,d)||(s.collides?s.collides(u,d):st.some(m=>pe(m.tags).base<1.8&&lt(u,d,B(m).pts)&&!B(m).holes.some(y=>lt(u,d,y)))),Y=new Map,K=(u,d,m=2.4)=>{let y=Math.floor(u/5),E=Math.floor(d/5);for(let C=-1;C<=1;C++)for(let v=-1;v<=1;v++)for(let[R,b]of Y.get(y+C+","+(E+v))||[])if(Math.hypot(R-u,b-d)<m)return!1;let M=y+","+E;return Y.has(M)||Y.set(M,[]),Y.get(M).push([u,d]),!0},et=u=>o.some(d=>d.clear&&u.some(([m,y])=>Math.hypot(m-d.at[0],y-d.at[1])<d.clear)),st=t.filter(u=>u.tags.building&&u.kind===1),{lots:ot,masses:ut,venues:xt}=Jr({buildings:st,geo:B,roads:e,rect:i,origin:n,elements:t,cleared:et,orientedBox:qe}),Rt=[];yield;let Mt=(u,d)=>s.coveredParking?.(u,d)||st.some(m=>(m.tags.parkingCanopy||m.tags.building==="carport")&&lt(u,d,B(m).pts)&&!B(m).holes.some(y=>lt(u,d,y))),pt=0,ht=0;for(let u of st){if(Gt(u.tags))continue;let d=Math.abs(Xe(B(u).pts));pt+=d,ht+=ve(u.tags)*d}let Tt=Math.max(1,(i.maxX-i.minX)*(i.maxZ-i.minZ)),gt=pt/Tt>.3||ht/Math.max(1,pt)>20,Pt=gt?3.2:1.8,re=s.excludesNature||Xi(t,n),$t=new Set,[Ht,de,ye,Ae]=[i.minX,i.maxX,i.minZ,i.maxZ];f.polygon([[Ht,ye],[de,ye],[de,Ae],[Ht,Ae]],[],Z.base,Et(gt?12238255:9940339),gt?9:gn.GRASS),yield;for(let u of t){if(u.kind!==1||u.tags.building)continue;let{pts:d,holes:m}=B(u);if(d.length<3)continue;if(u.tags.natural==="water"){let v=_u[u.tags.water]??4098208;g.polygon(d,m,Z.water,Et(v)),u.tags.water==="swimming_pool"&&Zt(f,[...d,d[0]],.6,Z.water+.004,15328472);continue}if(u.tags.highway&&Zi.has(u.tags.highway)){f.polygon(d,m,Z.plaza,Et(14275009)),Xn(d,m);continue}if(u.tags.man_made==="pier"){f.polygon(d,m,.35,Et(9071180));continue}let y=zo[u.tags.area];if(!y)continue;let[E,M,C]=y;f.polygon(d,m,M,Et(E),u.tags.area==="residential"&&gt?9:No(u.tags.area)),(br.has(u.tags.area)||C==="wood"||C==="scrub")&&!(gt&&u.tags.area==="residential")&&ji(u,d,m,M),C&&qt(C,d,m,M),yield}function Xn(u,d){let m=Ne(u),y=(m.maxX-m.minX)*(m.maxZ-m.minZ);for(let E=0;E<Math.min(12,y/400);E++){let M=wr(u,d,m,l);if(!M||H(...M))continue;let C=l();C<.45?Wn(h,M[0],M[1],l()*6.28):C<.75?Ki(M[0],M[1]):me(a,M[0],M[1],7+l()*4,l,{y:Z.plaza})}}function Ki(u,d){Xt(h,u,.4,d,1.6,.8,1.6,0,10261642),ge(h,u,d,1.1,l);for(let m=0;m<3;m++)Ee(h,u+(l()-.5)*1.1,d+(l()-.5)*1.1,l)}function qt(u,d,m,y){let E=Ne(d),M=Math.abs(Xe(d)),C=(R,b)=>{for(let L=0;L<R;L++){let N=wr(d,m,E,l);N&&!H(...N)&&!e.onRoad(N[0],N[1],.5,null,!1)&&b(N[0],N[1])}},v=()=>r.tropical&&l()<.5?"palm":r.north&&l()<.5||l()<.12?"conifer":"broadleaf";if(u==="park")C(Math.min(90,M/260),(R,b)=>me(a,R,b,8+l()*9,l,{kind:v()})),C(Math.min(20,M/1500),(R,b)=>Wn(h,R,b,l()*6.28)),C(Math.min(40,M/500),(R,b)=>ge(h,R,b,1+l(),l)),oe(d,.04);else if(u==="lawn")C(Math.min(40,M/900),(R,b)=>me(a,R,b,7+l()*8,l,{kind:v()}));else if(u==="garden")C(Math.min(6,M/120),(R,b)=>ge(h,R,b,.8+l()*.8,l)),C(Math.min(4,M/250),(R,b)=>me(a,R,b,5+l()*6,l,{kind:v()})),oe(d,.35);else if(u==="flowerbed")C(Math.min(300,M*2.2),(R,b)=>Ee(h,R,b,l));else if(u==="meadow")C(Math.min(120,M/40),(R,b)=>Ee(h,R,b,l,[16175917,16777215,11557588,14826587]));else if(u==="wood")C(Math.min(260,M/55),(R,b)=>me(a,R,b,10+l()*12,l,{kind:r.north||l()<.3?"conifer":"broadleaf"}));else if(u==="scrub")C(Math.min(120,M/35),(R,b)=>ge(h,R,b,.7+l()*1.2,l,7309893));else if(u==="orchard")C(Math.min(150,M/40),(R,b)=>me(a,R,b,4+l()*2,l));else if(u==="allotments"||u==="rows")C(Math.min(160,M/30),(R,b)=>ge(h,R,b,.5,l,u==="rows"?9281867:6265406));else if(u==="reeds")C(Math.min(120,M/30),(R,b)=>ge(h,R,b,.9,l,8163150));else if(u==="cemetery")C(Math.min(220,M/18),(R,b)=>Xt(h,R,.45,b,.6,.9,.15,l()*.2,[10131600,11776168,8355192][Math.floor(l()*3)]));else if(u==="playground"){let R=qe(d);R&&_r(h,R.cx,R.cz,Math.atan2(R.ux,R.uz),l)}else if(u==="pitch")qn(d,y);else if(u==="parking"){let R=qe(d);if(R){for(let b=-R.halfLong+3;b<R.halfLong-3;b+=2.6)for(let L of[-R.halfShort+2.6,R.halfShort-2.6])if(l()<.55&&R.halfShort>5){let N=R.cx+R.ux*b-R.uz*L,k=R.cz+R.uz*b+R.ux*L;lt(N,k,d)&&!m.some(q=>lt(N,k,q))&&!e.onRoad(N,k,1.5)&&!Mt(N,k)&&!H(N,k)&&K(N,k)&&Ue(h,Ye(N,Z.service,k,Math.atan2(R.ux,R.uz)+Math.PI/2),se[Math.floor(l()*se.length)])}}}}function ji(u,d,m,y){let E=Ne(d),M=Math.max(0,Math.abs(Xe(d))-m.reduce((R,b)=>R+Math.abs(Xe(b)),0)),C=Math.min(Bo-U.grassTufts,Math.ceil(M/7)),v=["meadow","wood","forest","scrub","park"].includes(u.tags.area);for(let R=0;R<C;R++){let b=wr(d,m,E,l);if(!b)continue;let[L,N]=b;if(H(L,N)||re(L,N)||e.onRoad(L,N,.35,null,!1))continue;let k=e.nearest(L,N,14);if(k&&k.distance<k.half+(k.kind==="service"?.8:Pt+.25))continue;let q=Math.floor(L*1.2)+","+Math.floor(N*1.2);$t.has(q)||($t.add(q),F.push(L,y+.012,N,(v?1.1:.6)+l()*.55,l()*Math.PI*2,l()),U.grassTufts++,v&&l()<.017&&Ee(h,L+.25,N+.2,l,[15851184,15199728,10914753]),v&&l()<.003&&(Rt.push([L,y,N,.3+l()*.55,l()*Math.PI*2]),l(),U.rocks++))}}function oe(u,d){xe([...u,u[0]],1.2,.5,(m,y,E,M)=>{if(l()<d){let C=m-M*.6,v=y+E*.6;H(C,v)||Ee(h,C,v,l)}})}function qn(u,d){let m=qe(u);if(!m||m.halfShort<4)return;let y=m.halfLong<16,E=(v,R,b,L)=>Zt(f,[[m.cx+m.ux*v-m.uz*R,m.cz+m.uz*v+m.ux*R],[m.cx+m.ux*b-m.uz*L,m.cz+m.uz*b+m.ux*L]],.12,d+.004,16053486);y&&f.polygon([[-1,-1],[1,-1],[1,1],[-1,1]].map(([v,R])=>[m.cx+m.ux*v*(m.halfLong-.5)-m.uz*R*(m.halfShort-.5),m.cz+m.uz*v*(m.halfLong-.5)+m.ux*R*(m.halfShort-.5)]),[],d+.002,Et(l()<.5?4029086:12871997));let M=m.halfLong-1,C=m.halfShort-1;if(E(-M,-C,M,-C),E(-M,C,M,C),E(-M,-C,-M,C),E(M,-C,M,C),E(0,-C,0,C),!y){for(let v=0;v<20;v++){let R=v/20*Math.PI*2,b=(v+1)/20*Math.PI*2,L=Math.min(9.15,C*.5);E(Math.cos(R)*L,Math.sin(R)*L,Math.cos(b)*L,Math.sin(b)*L)}for(let v of[-1,1])yr(h,m.cx+m.ux*M*v,m.cz+m.uz*M*v,Math.atan2(-m.ux,-m.uz),Math.min(7.3,C))}}for(let u of t){if(u.kind!==0)continue;let{pts:d}=B(u);if(d.length<2)continue;let m=u.tags;if(m.waterway){Zt(g,d,vu[m.waterway]??3,Z.water+.002,m.waterway==="stream"?4885653:3833235);continue}if(m.man_made==="pier"){Zt(f,d,4,.35,9071180);continue}if(m.railway){["subway","monorail","funicular"].includes(m.railway)||Qi(d);continue}m.highway&&(Yn(u,d,m),yield)}function Qi(u){Zt(f,u,3.4,Z.road-.01,8747887),xe(u,.65,.3,(d,m,y,E)=>Xt(h,d,Z.road+.06,m,2.6,.14,.24,Math.atan2(y,E),6968387));for(let d of[-.72,.72])Zt(a,u.map(([m,y],E)=>{let[M,C]=u[Math.min(E+1,u.length-1)],[v,R]=u[Math.max(E-1,0)],b=Math.hypot(M-v,C-R)||1;return[m-(C-R)/b*d,y+(M-v)/b*d]}),.08,Z.road+.16,10133667)}function Yn(u,d,m){let y=m.highway,E=Zi.has(y),M=m.bridge?Oo:0,C=Tr(m),v=C/2,R=m.surface&&/unpaved|dirt|gravel|ground|grass|sand|compacted/.test(m.surface);if(E){let X=R||y==="path"||y==="track"?12033914:y==="cycleway"?r.americas?6197091:10836299:13879990;Zt(f,d,C,Z.path+M,X,{down:!!M}),y==="steps"&&xe(d,.32,0,(G,$,Q,j)=>Xt(h,G,Z.path+.05+M,$,C,.1,.05,Math.atan2(Q,j),11906459)),M&&yn(d,C);return}let b=y==="service"||y==="track",L=y==="motorway"||y==="trunk";if(Zt(f,d,C,(b?Z.service:Z.road)+M,R?10324586:b?7172721:5593435,{down:!!M,style:R?at.PLAIN:gn.ASPHALT}),M){yn(d,C);return}let N=0,k=[0];for(let X=1;X<d.length;X++)N+=Math.hypot(d[X][0]-d[X-1][0],d[X][1]-d[X-1][1]),k.push(N);if(b||S.push({pts:d,cumulative:k,length:N,width:C,major:Er.has(y),oneway:!!m.oneway,y:Z.road,left:r.leftDrive}),m.service==="parking_aisle"){Ze(u,d,v);return}if(b)return;if(!m.oneway&&Er.has(y)&&!L)for(let X of[-.15,.15])Zt(f,_n(d,X),.12,Z.marking,r.americas?15120442:15789796);else xe(d,9,3,(X,G,$,Q)=>{e.nearIntersection(X,G,v+8)||Xt(f,X,Z.marking,G,.13,.01,3,Math.atan2($,Q),r.americas&&!m.oneway?15120442:15789796)});if(L){for(let X of[-v+.4,v-.4])Zt(f,_n(d,X),.15,Z.marking,15789796);return}for(let X of[-1,1])xe(d,3,1.5,(G,$,Q,j)=>{let it=v+Pt/2,J=G-j*it*X,nt=$+Q*it*X;if(e.onRoad(J,nt,.3,u.id))return;let rt=-j*X,ft=Q*X,mt=v,vt=v+Pt,yt=1.5,At=[[G+rt*mt-Q*yt,$+ft*mt-j*yt],[G+rt*mt+Q*yt,$+ft*mt+j*yt],[G+rt*vt+Q*yt,$+ft*vt+j*yt],[G+rt*vt-Q*yt,$+ft*vt-j*yt]];f.quad(...At.map(([Jo,Ko])=>[Jo,Z.sidewalk,Ko]),[0,1,0],Et(gt?13223354:12894648));let kt=Et(14605008),[Kt,_e]=At,[,,$e,jn]=At;f.quad([Kt[0],Z.road,Kt[1]],[_e[0],Z.road,_e[1]],[_e[0],Z.sidewalk,_e[1]],[Kt[0],Z.sidewalk,Kt[1]],[-rt,0,-ft],kt),f.quad([jn[0],0,jn[1]],[$e[0],0,$e[1]],[$e[0],Z.sidewalk,$e[1]],[jn[0],Z.sidewalk,jn[1]],[rt,0,ft],kt),_.push({pts:At,holes:[],...Ne(At),minY:0,maxY:Z.sidewalk,platform:!0})});let q=y!=="motorway"&&y!=="trunk";q&&xe(d,gt?30:42,10+l()*8,(X,G,$,Q)=>{let j=l()<.5?-1:1,it=v+.45,J=X-Q*it*j,nt=G+$*it*j;e.onRoad(J,nt,.2)||H(J,nt)||(er(a,J,nt,Math.atan2(Q*j,-$*j),{style:r.mediterranean&&gt?"classic":"modern"}),x.push([J+Q*j*1.65,nt-$*j*1.65]))}),q&&y!=="primary"&&xe(d,gt?9:13,4+l()*4,(X,G,$,Q)=>{for(let j of[-1,1]){if(l()<(gt?.45:.5))continue;let it=gt?v+Pt*.6:v+Pt+2.5,J=X-Q*it*j,nt=G+$*it*j;e.onRoad(J,nt,1.5)||H(J,nt)||e.nearIntersection(J,nt,v+6)||(gt&&f.polygon([[J-.7,nt-.7],[J+.7,nt-.7],[J+.7,nt+.7],[J-.7,nt+.7]],[],Z.sidewalk+.004,Et(6047285)),me(a,J,nt,(gt?7:8)+l()*5,l,{y:gt?Z.sidewalk:0,kind:r.tropical&&l()<.4?"palm":"broadleaf"}))}}),r.us&&q&&xe(d,80,20+l()*30,(X,G,$,Q)=>{let j=l()<.5?-1:1,it=v+.6,J=X-Q*it*j,nt=G+$*it*j;!e.onRoad(J,nt,.2)&&!H(J,nt)&&or(h,J,nt)}),["residential","tertiary","secondary"].includes(y)&&C>=8&&xe(d,6.3,4,(X,G,$,Q)=>{for(let j of[-1,1]){if(l()>(gt?.55:.3))continue;let it=v-1.15,J=X-Q*it*j,nt=G+$*it*j;e.nearIntersection(J,nt,v+9)||e.onRoad(J,nt,.3,u.id)||Mt(J,nt)||H(J,nt)||!K(J,nt,4)||Ue(h,Ye(J,Z.road,nt,Math.atan2($,Q)+(j>0==!r.leftDrive?0:Math.PI)),se[Math.floor(l()*se.length)])}})}function Ze(u,d,m){Zt(f,d,m*2+10,Z.service-.003,7172721),xe(d,2.6,1.3,(y,E,M,C)=>{for(let v of[-1,1]){let R=m+2.5,b=y-C*R*v,L=E+M*R*v;if(Mt(b,L)||H(b,L)||e.onRoad(b,L,.5,u.id,!1))continue;let N=b+M*1.3,k=L+C*1.3;Xt(f,N,Z.marking-.01,k,.1,.01,5,Math.atan2(-C,M)+Math.PI/2,15789796),l()<.62&&K(b,L)&&Ue(h,Ye(b,Z.service,L,Math.atan2(M,C)+Math.PI/2*v+(l()<.5?0:Math.PI)),se[Math.floor(l()*se.length)])}})}function yn(u,d){for(let m of[-1,1])Zt(a,_n(u,m*(d/2+.15)),.3,Oo+.6,9343373)}function _n(u,d){return u.map(([m,y],E)=>{let[M,C]=u[Math.min(E+1,u.length-1)],[v,R]=u[Math.max(E-1,0)],b=Math.hypot(M-v,C-R)||1;return[m-(C-R)/b*d,y+(M-v)/b*d]})}for(let u of e.intersections){if(u.x<Ht||u.x>=de||u.z<ye||u.z>=Ae)continue;let d=u.arms.some(y=>y.major&&y.kind!=="motorway")&&u.arms.length>=3,m=Math.max(...u.arms.map(y=>y.half));u.arms.forEach((y,E)=>{if(y.kind==="motorway"||y.kind==="trunk")return;let M=m+2.2,C=u.x+y.ux*M,v=u.z+y.uz*M,R=Math.atan2(y.ux,y.uz);if(gt||d)for(let q=-y.half+.5;q<y.half-.2;q+=1)Xt(f,C-y.uz*q,Z.marking,v+y.ux*q,.5,.01,3,R,15921382);let b=r.leftDrive?-1:1,L=y.half+1.1,N=u.x+y.ux*(M+2.2)+y.uz*L*b,k=u.z+y.uz*(M+2.2)-y.ux*L*b;H(N,k)||e.onRoad(N,k,.2)||(d?mr(h,N,k,R,E%2,we(Math.round(u.x)*31+Math.round(u.z))):r.us&&!gt&&gr(h,N,k,R))})}yield;let vn=0;for(let{e:u,pts:d,holes:m,levels:y,frame:E}of ot)Zn(u,d,m,y,E),vn++,vn%6===0&&(yield);function Zn(u,d,m,y,E){let M=u.tags,C=y.top,v=y.base;if(y.open){let J=E,nt=y.solar&&M.parkingCanopy&&J?.halfShort>9?Zr(d,m,e.segments):[[d,...m]];for(let[rt,...ft]of nt)Jt(u,Yi(rt),ft.map(Yi),y);return}if(y.kind==="garage"){Rr(u,d,m,y);return}let R=Math.abs(Xe(d)),b=we(u.id),L=Ne(d),N=!gt&&v===0&&R<280&&C<=12,k=N?E:null,q=N&&M["roof:shape"]==="gabled"&&k&&!m.length&&R/k.area>.97&&k.halfShort>2.2,X=y.kind==="greenhouse"||/glass|glazing|curtain_wall/i.test(M["building:material"]||M["facade:material"]||M.material||""),G=M["building:material"]||M["facade:material"]||M.material||"",$=X?at.OFFICE:/brick/i.test(G)?at.BRICK:/stone|concrete|plaster/i.test(G)?at.STONE:N?at.HOUSE:To(C,b,r.brick);X&&A.glass++;let Q;if(M["building:colour"]||M.colour)Q=Et(M["building:colour"]||M.colour);else if(X)Q=Et(7839662);else if(N)Q=Et(r.walls[Math.floor(we(u.id*7)*r.walls.length)]);else{let J=Ao($,we(u.id*31+7));Q=[Math.round(Math.min(1,J.r)*255),Math.round(Math.min(1,J.g)*255),Math.round(Math.min(1,J.b)*255)]}let j=q?Math.min(parseFloat(M["roof:height"])||k.halfShort*.6,C*.35):0,it=C-j;for(let J of[d,...m])Kn(J,v,it,Q,$,b,J!==d,u);if(q)Cr(k,it,Q,b,j);else{let J=M["roof:colour"]?Et(M["roof:colour"]):M.fillIn&&!gt&&/house|apartments|residential/.test(M.building)?Et(ko[Math.floor(b*97)%ko.length]):null;for(let[nt,...rt]of s.roofPolygons?.(u,d,m,it)||[[d,...m]])a.polygon(nt,rt,it,J||Q,J?at.PLAIN:$,b)}v>0&&a.polygon(d,m,v,Q,$,b,!1),_.push({pts:d,holes:m,...L,minY:v,maxY:it,building:!0}),N&&Ir(d,k,it,b)}function $n(u,d,m,y,E,M,C=at.PLAIN){for(let b of[d,...m])Kn(b,y,E,Et(M),at.PLAIN,we(u.id),b!==d,null);let v=a.count;a.polygon(d,m,E,Et(M),C,we(u.id));let R=qe(d);if(R)for(let b=v;b<a.count;b++){let L=a.position[b*3]-R.cx,N=a.position[b*3+2]-R.cz;a.uv[b*2]=L*R.ux+N*R.uz,a.uv[b*2+1]=-L*R.uz+N*R.ux}a.polygon(d,m,y,Et(11581884),at.PLAIN,0,!1),_.push({pts:d,holes:m,...Ne(d),minY:y,maxY:E,building:!0})}function Jn(u,d,m,y=.23){Xt(a,u,m/2,d,y,m,y,0,8886174);let E=[[u-y/2,d-y/2],[u+y/2,d-y/2],[u+y/2,d+y/2],[u-y/2,d+y/2]];_.push({pts:E,holes:[],...Ne(E),minY:0,maxY:m,building:!0})}function Jt(u,d,m,y){let E=qe(d),{top:M,base:C,solar:v}=y;if(!E||(A.canopies++,v&&A.solar++,$n(u,d,m,C,M,v?2382982:10858160,v?at.SOLAR:at.PLAIN),u.tags.rooftop))return;let R=(k,q,X=0)=>[[X,0],[-X,0],[0,X],[0,-X]].every(([G,$])=>lt(k+G,q+$,d)&&!m.some(Q=>lt(k+G,q+$,Q))),b=(k,q)=>[E.cx+E.ux*k-E.uz*q,E.cz+E.uz*k+E.ux*q],L=Math.max(1,Math.ceil(E.halfShort*2/10)),N=Math.max(1,Math.ceil(E.halfLong*2/7));for(let k=0;k<N;k++)for(let q=0;q<L;q++){let[X,G]=b(-E.halfLong+(k+.5)*E.halfLong*2/N,-E.halfShort+(q+.5)*E.halfShort*2/L);R(X,G,.3)&&!e.onRoad(X,G,.3)&&(Jn(X,G,C),K(X,G,.3))}if(u.tags.parkingCanopy||u.tags.building==="carport"){f.polygon(d,m,Z.service,Et(7502978));for(let k=-E.halfLong+1.5;k<E.halfLong-1.4;k+=2.8)for(let q=-E.halfShort+2.8;q<E.halfShort-2.3;q+=6){let[X,G]=b(k,q);if(!R(X,G,2.25)||e.onRoad(X,G,1.4)||!K(X,G,2.6))continue;let $=Math.atan2(-E.uz,E.ux);Xt(f,X+E.ux*1.35,Z.marking,G+E.uz*1.35,.08,.012,4.8,$,15263191),l()<.62&&(Ue(h,Ye(X,Z.service,G,$),se[Math.floor(l()*se.length)]),A.parkedCars++)}}}function Rr(u,d,m,y){A.garages++;let E=qe(d);if(!E)return;let M=Math.max(1,Math.min(16,parseInt(u.tags["building:levels"])||Math.round(y.top/3.2))),C=y.top/M;for(let v=1;v<=M;v++)$n(u,d,m,v*C-.24,v*C,12633538);for(let v=-E.halfLong+1;v<E.halfLong;v+=7)for(let R=-E.halfShort+1;R<E.halfShort;R+=7){let b=E.cx+E.ux*v-E.uz*R,L=E.cz+E.uz*v+E.ux*R;lt(b,L,d)&&!m.some(N=>lt(b,L,N))&&Jn(b,L,y.top,.42)}for(let v=0;v<M;v++)for(let R of[d,...m])Kn(R,v*C,v*C+.85,Et(11779e3),at.PLAIN,we(u.id),R!==d,null)}function Kn(u,d,m,y,E,M,C,v){let R=Math.sign(Xe(u))*(C?-1:1),b=0;for(let L=0;L<u.length;L++){let[N,k]=u[L],[q,X]=u[(L+1)%u.length],G=Math.hypot(q-N,X-k);if(G<.05)continue;let $=[-(X-k)/G*R,0,(q-N)/G*R],Q=s.wallPanels?.(v,[N,k],[q,X],d,m,$)||[{t0:0,t1:1,y0:d,y1:m}];for(let j of Q){let{t0:it,t1:J,y0:nt,y1:rt}=j,ft=N+(q-N)*it,mt=k+(X-k)*it,vt=N+(q-N)*J,yt=k+(X-k)*J,At=b+G*it,kt=b+G*J;a.quad([ft,nt,mt],[vt,nt,yt],[vt,rt,yt],[ft,rt,mt],$,y,E,M,[At,nt],[kt,nt],[kt,rt],[At,rt])}b+=G}}function Cr(u,d,m,y,E){let{cx:M,cz:C,ux:v,uz:R}=u,b=u.halfLong,L=u.halfShort,N=Et(r.roofs[Math.floor(y*97)%r.roofs.length]),k=(G,$,Q)=>[M+v*G-R*$,Q,C+R*G+v*$],q=d-.12,X=d+E;for(let G of[-1,1]){let $=[-R*G*E,L,v*G*E],Q=Math.hypot(...$);a.quad(k(-b,G*L,q),k(b,G*L,q),k(b,0,X),k(-b,0,X),$.map(j=>j/Q),N,at.PLAIN,y),a.quad(k(-b,G*L,q),k(b,G*L,q),k(b,0,X),k(-b,0,X),$.map(j=>-j/Q),N,at.PLAIN,y),a.tri(k(G*u.halfLong,-u.halfShort,d),k(G*u.halfLong,u.halfShort,d),k(G*u.halfLong,0,d+E*u.halfShort/L),[v*G,0,R*G],m,at.PLAIN,y)}}function Ir(u,d,m,y){let E=d?.cx??u[0][0],M=d?.cz??u[0][1],C=e.nearest(E,M,45);if(!C)return;let v=null,R=null;for(let $=0;$<u.length;$++){let[Q,j]=u[$],[it,J]=u[($+1)%u.length],nt=Math.hypot(it-Q,J-j);if(nt<2.2)continue;let rt=(J-j)/nt,ft=-(it-Q)/nt,mt=(Q+it)/2,vt=(j+J)/2;(mt+rt-E)*rt+(vt+ft-M)*ft<0&&(rt=-rt,ft=-ft);let yt=C.x-mt,At=C.z-vt,kt=Math.hypot(yt,At)||1,Kt=(rt*yt+ft*At)/kt,_e={ax:Q,az:j,bx:it,bz:J,length:nt,nx:rt,nz:ft,mx:mt,mz:vt,facing:Kt};(!v||Kt>v.facing)&&(v=_e),(!R||Kt<R.facing)&&(R=_e)}if(!v||v.facing<.3)return;let b=Math.atan2(v.nx,v.nz),L=[11024946,2968174,3104069,15921126,7031347,2040612][Math.floor(y*61)%6],N=v.mx+v.nx*.06,k=v.mz+v.nz*.06;Xt(h,N,1.05,k,1,2.1,.1,b,L),Xt(h,v.mx+v.nx*.55,.09,v.mz+v.nz*.55,1.6,.18,1,b,12170408),h.shape("sphere",Ye(N+(v.bx-v.ax)/v.length*.9,2.2,k+(v.bz-v.az)/v.length*.9).multiply(new Bt().makeScale(.18,.24,.18)),Et(16773840),at.LAMP);for(let $=.08;$<.92;$+=.09){if(Math.abs($-.5)<.14)continue;let Q=v.ax+(v.bx-v.ax)*$+v.nx*.5,j=v.az+(v.bz-v.az)*$+v.nz*.5;H(Q,j)||Ee(h,Q,j,l)}let q=v.mx+v.nx*1.05,X=v.mz+v.nz*1.05,G=e.nearest(q,X,40);if(G&&G.distance>G.half+.5){let $=(G.distance-G.half)/G.distance,Q=q+(G.x-q)*$,j=X+(G.z-X)*$;Zt(f,[[q,X],[Q,j]],1.2,Z.path+.004,13155236);let it=(v.bx-v.ax)/v.length,J=(v.bz-v.az)/v.length,nt=v.length/2+2,rt=v.mx+it*nt+v.nx*.5,ft=v.mz+J*nt+v.nz*.5;if(!H(rt,ft)){let mt=e.nearest(rt,ft,40);if(mt&&mt.distance<30){let vt=Math.max(0,(mt.distance-mt.half)/mt.distance),yt=rt+(mt.x-rt)*vt,At=ft+(mt.z-ft)*vt;if(Zt(f,[[rt-v.nx*3,ft-v.nz*3],[yt,At]],3,Z.path+.002,11973287),l()<.55&&Ue(h,Ye(rt+v.nx*1.5,Z.path,ft+v.nz*1.5,Math.atan2(v.nx,v.nz)+(l()<.5?0:Math.PI)),se[Math.floor(l()*se.length)]),r.us&&l()<.8){let kt=yt+it*2.2,Kt=At+J*2.2;Xt(h,kt,.55,Kt,.08,1.1,.08,0,7035466),Xt(h,kt,1.15,Kt,.25,.25,.5,Math.atan2(v.nx,v.nz),3093555)}}}for(let mt of[-1,1]){let vt=v.mx+it*mt*(v.length/2+.6)+v.nx*.8,yt=v.mz+J*mt*(v.length/2+.6)+v.nz*.8;H(vt,yt)||ge(h,vt,yt,1+l()*.5,l)}}if(R&&R.facing<0&&R!==v){let $=(R.bx-R.ax)/R.length,Q=(R.bz-R.az)/R.length,j=Math.min(4.5,R.length*.7),it=(nt,rt)=>[R.mx+$*nt+R.nx*rt,R.mz+Q*nt+R.nz*rt],J=[it(-j/2,.05),it(j/2,.05),it(j/2,3.4),it(-j/2,3.4)];if(!J.some(nt=>H(...nt))){f.polygon(J,[],Z.path+.006,Et([13219740,11050640,12166282][Math.floor(y*13)%3]));let[nt,rt]=it(0,1.8);l()<.7&&Gi(h,nt,rt,Math.atan2(R.nx,R.nz),l)}}}yield;let ts=s.storefronts||Wi(t,n,e);for(let u of t){let d=ts.get(u);if(!d||w.length>=32)continue;let m=[3235673,9715512,3233653,7951929,6903675],y=m[Math.floor(we(u.id)*m.length)],E={...d,color:y};fr(h,E,y),w.push(E),A.storefronts++;let M=(v,R)=>[E.x+E.nz*v+E.nx*R,E.z-E.nx*v+E.nz*R],C=(v,R,b)=>[[0,0],[b,0],[-b,0],[0,b],[0,-b]].every(([L,N])=>!H(v+L,R+N)&&!e.onRoad(v+L,R+N,.25));for(let v of[-1,1]){let[R,b]=M(v*(E.width/2-.42),.65),L=e.nearest(R,b,12);C(R,b,.45)&&(!L||L.distance-L.half>2.1)&&K(R,b,1)&&(dr(h,R,b,E.yaw,y,l),I.push([R,b,.6]))}if(Fo.has(E.kind)){let[v,R]=M(-E.width*.29,.75),b=e.nearest(v,R,15);C(v,R,.4)&&(!b||b.distance-b.half>2.1)&&K(v,R,.8)&&(pr(h,v,R,E.yaw),I.push([v,R,.5]));let[L,N]=M(-E.width*.27,2.5),k=e.nearest(L,N,20);C(L,N,1.45)&&(!k||k.distance-k.half>3.3)&&K(L,N,2.1)&&(Gi(h,L,N,E.yaw,l),I.push([L,N,1.5]))}}for(let u of t){if(u.kind!==2)continue;let[d,m]=bt(u.geometry[0].lat,u.geometry[0].lon,n),y=e.nearest(d,m,35),E=y?Math.atan2(y.x-d,y.z-m):0,M=u.tags.poi,C=u.tags.subclass,v=(R=1.3)=>{if(!y)return!1;let b=y.distance||1,L=(d-y.x)/b,N=(m-y.z)/b;return d=y.x+L*(y.half+R),m=y.z+N*(y.half+R),E=Math.atan2(-L,-N),!0};if(M==="fuel"||C==="fuel"){!H(d,m)&&!e.onRoad(d,m,.9)&&vr(h,d,m,E);continue}Sr(u.tags)||H(d,m)&&!v()||H(d,m)||e.onRoad(d,m,0)||(["bench","waste_basket","bollard","bicycle_parking","bus","shelter","post","recycling","information","fountain"].includes(M)&&I.push([d,m,["bus","shelter","fountain"].includes(M)?2:M==="bench"?1.1:.6]),M==="waste_basket"?nr(h,d,m):M==="bollard"?ir(h,d,m):M==="bicycle_parking"?sr(h,d,m,E+Math.PI/2):M==="bus"?Hi(h,d,m,E,r.uk?13116959:3108787):M==="shelter"?Hi(h,d,m,E,6978146):M==="post"?rr(h,d,m,r.post):M==="drinking_water"?ar(h,d,m):M==="bench"?Wn(h,d,m,E):M==="recycling"?lr(h,d,m,E+Math.PI/2):M==="entrance"&&C==="subway_entrance"?cr(h,d,m,E):M==="art_gallery"&&C==="artwork"?ur(h,d,m,l):M==="information"?hr(h,d,m,E):M==="parking"?xr(h,d,m,E):M==="fountain"&&(Xt(a,d,.25,m,4,.5,4,0,12235686),g.polygon([[d-1.8,m-1.8],[d+1.8,m-1.8],[d+1.8,m+1.8],[d-1.8,m+1.8]],[],.45,Et(6010316)),Xt(a,d,1,m,.4,2,.4,0,12235686)))}if(!gt){let u=t.filter(M=>M.kind===1&&!M.tags.building&&(zo[M.tags.area]||M.tags.natural==="water"||M.tags.highway)).map(M=>{let C=B(M);return{...C,...Ne(C.pts),residential:M.tags.area==="residential"}}),d=(M,C,v)=>u.some(R=>(!v||!R.residential)&&M>=R.minX&&M<=R.maxX&&C>=R.minZ&&C<=R.maxZ&&lt(M,C,R.pts)&&!R.holes.some(b=>lt(M,C,b))),m=(M,C,v,R=!1)=>{if(H(M,C)||re(M,C)||Mt(M,C)||d(M,C,R)||e.onRoad(M,C,.35,null,!1))return!1;let b=e.nearest(M,C,24);return!b||b.distance>b.half+v},y=Math.min(Bo-U.grassTufts,Math.ceil(Tt/20));for(let M=0;M<y;M++){let C=Ht+l()*(de-Ht),v=ye+l()*(Ae-ye),R=Math.floor(C*1.2)+","+Math.floor(v*1.2);$t.has(R)||!m(C,v,e.nearest(C,v,24)?.kind==="service"?.8:Pt+.3)||($t.add(R),F.push(C,Z.base+.012,v,.55+l()*.5,l()*Math.PI*2,l()),U.grassTufts++,l()<.006&&Ee(h,C+.2,v-.2,l,[16179834,16777215,13017824]))}let E=()=>r.tropical&&l()<.5?"palm":r.north&&l()<.4||l()<.15?"conifer":"broadleaf";for(let M=0;M<Math.min(40,Tt/1600);M++){let C=Ht+l()*(de-Ht),v=ye+l()*(Ae-ye);!m(C,v,Pt+3,!0)||[[3.5,0],[-3.5,0],[0,3.5],[0,-3.5]].some(([R,b])=>H(C+R,v+b))||!K(C,v,6)||(me(a,C,v,7+l()*8,l,{kind:E()}),U.yardTrees++)}for(let M of st){if(U.shrubs>=120)break;if(!/house|apartments|residential|detached|terrace|semidetached_house|dormitory/.test(M.tags.building)||Gt(M.tags)||pe(M.tags).base>.5)continue;let{pts:C}=B(M);if(!(Math.abs(Xe(C))>6e3))for(let v=0;v<C.length;v++){let[R,b]=C[v],[L,N]=C[(v+1)%C.length],k=Math.hypot(L-R,N-b);if(k<3)continue;let q=-(N-b)/k,X=(L-R)/k;for(let G=1.2;G<k-1.2;G+=2.4+l()*3){if(U.shrubs>=120||l()<.55)continue;let $=R+(L-R)*G/k,Q=b+(N-b)*G/k,j=H($+q*.9,Q+X*.9)?-1:1,it=$+q*.85*j,J=Q+X*.85*j;!m(it,J,Pt+.6,!0)||!K(it,J,1.1)||(ge(h,it,J,.7+l()*.6,l),U.shrubs++)}}}}let D=t.filter(u=>u.kind===1&&u.tags.natural==="water").map(B),p=(u,d)=>H(u,d)||I.some(([m,y,E])=>Math.hypot(u-m,d-y)<E)||D.some(m=>lt(u,d,m.pts)&&!m.holes.some(y=>lt(u,d,y)));for(let u of t)if(u.kind===0&&u.tags.highway){let d=u.geometry[0],m=`${u.id}:${d.lat.toFixed(6)},${d.lon.toFixed(6)}`;P.push(...Uo(B(u).pts,{key:m,kind:u.tags.highway,width:Tr(u.tags),sidewalk:Pt,bridge:u.tags.bridge,blocked:p,roads:e,rect:i}))}return{masses:ut,venues:xt,stones:Rt,solid:a.arrays(),detail:h.arrays(),ground:f.arrays(),water:g.arrays(),grass:new Float32Array(F),nature:U,glow:x,colliders:_,carRoads:S,pedestrianRoutes:P,shopSigns:w,buildingCount:vn,urban:gt,structures:A,mapLabels:Lo(t,n)}}var Wo=Qn(Mn(),1);function Xo(s,t){let n=new Map,i=new Map,r=function*(a){for(let h=Math.floor(a.minX/80);h<=Math.floor(a.maxX/80);h++)for(let f=Math.floor(a.minZ/80);f<=Math.floor(a.maxZ/80);f++)yield h+":"+f},o=a=>a.reduce((h,f,g)=>{let x=a[(g+1)%a.length];return h+f[0]*x[1]-x[0]*f[1]},0);for(let a of s){if(!a.tags.building||a.kind!==1||Gt(a.tags))continue;let h=[a.geometry,...a.holes||[]].map(_=>_.map(S=>bt(S.lat,S.lon,t))),{top:f,base:g}=pe(a.tags),x={e:a,rings:h,top:f,base:g,rank:i.size,minX:1/0,maxX:-1/0,minZ:1/0,maxZ:-1/0,edges:[]};h.forEach((_,S)=>{let T=Math.sign(o(_))*(S?-1:1);_.forEach((A,w)=>{let P=_[(w+1)%_.length],I=P[0]-A[0],F=P[1]-A[1],U=Math.hypot(I,F);x.minX=Math.min(x.minX,A[0]),x.maxX=Math.max(x.maxX,A[0]),x.minZ=Math.min(x.minZ,A[1]),x.maxZ=Math.max(x.maxZ,A[1]),U>.01&&x.edges.push({p:A,q:P,nx:F/U*T,nz:-I/U*T})})}),i.set(a,x);for(let _ of r(x))n.has(_)||n.set(_,[]),n.get(_).push(x)}let c=a=>{let h=new Set;for(let f of r(a))for(let g of n.get(f)||[])g.maxX>=a.minX-.02&&g.minX<=a.maxX+.02&&g.maxZ>=a.minZ-.02&&g.minZ<=a.maxZ+.02&&h.add(g);return h},l=(a,h)=>h.top>a.top||h.top===a.top&&(h.base<a.base||h.base===a.base&&h.rank<a.rank);return{wallPanels(a,h,f,g,x,_){let S=i.get(a);if(!S)return[{t0:0,t1:1,y0:g,y1:x}];let T=f[0]-h[0],A=f[1]-h[1],w=Math.hypot(T,A),P=T/w,I=A/w,F=[];for(let B of c({minX:Math.min(h[0],f[0]),maxX:Math.max(h[0],f[0]),minZ:Math.min(h[1],f[1]),maxZ:Math.max(h[1],f[1])}))if(!(B===S||B.base>=x||B.top<=g))for(let O of B.edges){let H=_[0]*O.nx+_[2]*O.nz;if(Math.abs(H)<.99999||H>0&&!l(S,B)||Math.abs((O.p[0]-h[0])*I-(O.p[1]-h[1])*P)>.02||Math.abs((O.q[0]-h[0])*I-(O.q[1]-h[1])*P)>.02)continue;let Y=(O.p[0]-h[0])*P+(O.p[1]-h[1])*I,K=(O.q[0]-h[0])*P+(O.q[1]-h[1])*I,et=Math.max(0,Math.min(Y,K)/w),st=Math.min(1,Math.max(Y,K)/w);st-et>1e-6&&F.push({t0:et,t1:st,y0:Math.max(g,B.base),y1:Math.min(x,B.top)})}let U=[{t0:0,t1:1,y0:g,y1:x}];for(let B of F)U=U.flatMap(O=>{let H=Math.max(O.t0,B.t0),Y=Math.min(O.t1,B.t1),K=Math.max(O.y0,B.y0),et=Math.min(O.y1,B.y1);if(Y<=H+1e-6||et<=K+.001)return[O];let st=[];return H>O.t0+1e-6&&st.push({...O,t1:H}),Y<O.t1-1e-6&&st.push({...O,t0:Y}),K>O.y0+.001&&st.push({t0:H,t1:Y,y0:O.y0,y1:K}),et<O.y1-.001&&st.push({t0:H,t1:Y,y0:et,y1:O.y1}),st});return U},roofPolygons(a,h,f,g){let x=i.get(a);if(!x)return[[h,...f]];let _=[...c(x)].filter(T=>T!==x&&T.base<g-.001&&T.top>=g&&(T.top>g||l(x,T)));if(!_.length)return[[h,...f]];let S=T=>T.map(A=>A.map(([w,P])=>[Math.round(w*1e3),Math.round(P*1e3)]));try{return Wo.default.difference([S([h,...f])],..._.map(T=>[S(T.rings)])).map(T=>T.map(A=>A.map(([w,P])=>[w/1e3,P/1e3])))}catch{return[[h,...f]]}}}}var qo="https://overpass-api.de/api/interpreter";function $i(s,t,e=800){let n=e/110540,i=e/(111320*Math.max(.09,Math.cos(s*Math.PI/180))),r={south:Math.max(-85,s-n),north:Math.min(85,s+n),west:Math.max(-180,t-i),east:Math.min(180,t+i)},o=[r.south,r.west,r.north,r.east].map(l=>l.toFixed(6)).join(","),c=`[out:json][timeout:12];(wr["building"](${o});wr["building:part"](${o});wr["generator:source"="solar"](${o});wr["amenity"="parking"](${o});wr["amenity"="shelter"](${o});way["highway"](${o}););out tags geom;`;return{bounds:r,query:c}}async function Mu(s,t,{url:e=qo,signal:n}={}){let{bounds:i,query:r}=$i(s,t);try{let o=await fetch(e,{method:"POST",body:new URLSearchParams({data:r}),signal:AbortSignal.any([...n?[n]:[],AbortSignal.timeout(14e3)])});if(!o.ok)throw new Error("Structure details are temporarily unavailable ("+o.status+").");let c=await o.json();if(c.remark)throw new Error("The structure lookup could not finish.");return{bounds:i,features:ms(c),source:"overpass",radius:800}}catch(o){if(n?.throwIfAborted(),e!==qo)throw o;let{bounds:c}=$i(s,t,350),l=[c.west,c.south,c.east,c.north].map(h=>h.toFixed(6)).join(","),a=await fetch("https://api.openstreetmap.org/api/0.6/map.json?bbox="+l,{signal:AbortSignal.any([...n?[n]:[],AbortSignal.timeout(1e4)])});if(!a.ok)throw o;return{bounds:c,features:ms(await a.json()),source:"osm-area",radius:350}}}async function Yo(s,t,{url:e,signal:n,footprints:i=!0}={}){let r=i&&Gr(s,t)?Wr($i(s,t).bounds,{signal:n}).catch(l=>(n?.throwIfAborted(),console.warn(l),null)):Promise.resolve(null);r.catch(()=>{});let o;try{o=await Mu(s,t,{url:e,signal:n})}catch(l){n?.throwIfAborted();let a=await r;if(!a?.length)throw l;return{bounds:$i(s,t).bounds,features:a,source:"footprints",radius:800,footprints:a.length}}let c=await r;return{...o,features:c?[...o.features,...c]:o.features,footprints:c?.length||0}}var Ar=new Map,Te=new Map,xn=new Map,Su=18,$o=[];function Ji(s,t,e){let n=Hr(Vr(e?$r(s,$o,e):s));return{groups:n,all:[...n.values()].flat(),provider:t,indexes:new Map,baseElements:s,tile:e}}async function Zo(s,t,e,n){let i=s.x+"/"+s.y;if(t==="snapshot")return xn.get(i)||(xn.set(i,Ji([],"snapshot")),xn.get(i));let r=(e||"default")+":"+i,o=Te.get(r);if(o)Te.delete(r),Te.set(r,o);else for(o={promise:Br(s,{tileJSONUrl:e}).then(c=>Object.assign(o,Ji(c,"openfreemap",s)))},Te.set(r,o),o.promise.catch(()=>Te.delete(r));Te.size>Su;)Te.delete(Te.keys().next().value);return await o.promise,o}function bu(s,t){let e=t.lat+","+t.lon;if(!s.indexes.has(e)){let n=new Map,i=[],r=40;for(let a of s.all){if((a.tags.parkingCanopy||a.tags.building==="carport")&&i.push({pts:a.geometry.map(T=>bt(T.lat,T.lon,t)),holes:(a.holes||[]).map(T=>T.map(A=>bt(A.lat,A.lon,t)))}),!a.tags.building||a.kind!==1||Gt(a.tags))continue;let h=a.geometry.map(T=>bt(T.lat,T.lon,t)),f=1/0,g=-1/0,x=1/0,_=-1/0;for(let[T,A]of h)f=Math.min(f,T),g=Math.max(g,T),x=Math.min(x,A),_=Math.max(_,A);let S={pts:h,holes:(a.holes||[]).map(T=>T.map(A=>bt(A.lat,A.lon,t))),minX:f,maxX:g,minZ:x,maxZ:_,low:(parseFloat(a.tags.min_height)||0)<2};for(let T=Math.floor(f/r);T<=Math.floor(g/r);T++)for(let A=Math.floor(x/r);A<=Math.floor(_/r);A++){let w=T+","+A;n.has(w)||n.set(w,[]),n.get(w).push(S)}}let o=(a,h)=>(n.get(Math.floor(a/r)+","+Math.floor(h/r))||[]).some(f=>f.low&&a>=f.minX&&a<=f.maxX&&h>=f.minZ&&h<=f.maxZ&&lt(a,h,f.pts)&&!f.holes.some(g=>lt(a,h,g))),c=(a,h)=>i.some(f=>lt(a,h,f.pts)&&!f.holes.some(g=>lt(a,h,g))),l=Ho(s.all,t);s.indexes.set(e,{roads:l,collides:o,coveredParking:c,excludesNature:Xi(s.all,t),storefronts:Wi(s.all,t,l),...Xo(s.all,t)}),s.indexes.size>2&&s.indexes.delete(s.indexes.keys().next().value)}return s.indexes.get(e)}function wu(s,t,e){let n=4096*2**s.z,i=4096/Ft,r=t%Ft,o=Math.floor(t/Ft),c=(g,x)=>[Math.atan(Math.sinh(Math.PI*(1-2*x/n)))*180/Math.PI,g/n*360-180],[l,a]=bt(...c(s.x*4096+r*i,s.y*4096+o*i),e),[h,f]=bt(...c(s.x*4096+(r+1)*i,s.y*4096+(o+1)*i),e);return{minX:Math.min(l,h),maxX:Math.max(l,h),minZ:Math.min(a,f),maxZ:Math.max(a,f)}}self.onmessage=async({data:s})=>{if(s.type==="cancel"){Ar.get(s.id)?.abort();return}let t=new AbortController;Ar.set(s.id,t);try{if(s.type==="details"){let e=await Yo(s.lat,s.lon,{url:s.url,signal:t.signal,footprints:s.footprints!==!1});self.postMessage({id:s.id,type:"ready",details:e})}else if(s.type==="apply-details"){$o=[...new Map(s.features.map(e=>[e.osmId,e])).values()];for(let e of Te.values())e.baseElements&&Object.assign(e,Ji(e.baseElements,e.provider,e.tile));self.postMessage({id:s.id,type:"ready"})}else if(s.type==="tilejson")await hs(s.tileJSONUrl,t.signal),self.postMessage({id:s.id,type:"ready"});else if(s.type==="snapshot"){let e=await fetch(s.url,{signal:AbortSignal.any([t.signal,AbortSignal.timeout(8e3)])});if(!e.ok)throw new Error("The offline snapshot is unavailable.");xn.clear();for(let[n,i]of kr((await e.json()).elements||[]))xn.set(n,Ji(i,"snapshot"));self.postMessage({id:s.id,type:"ready",tiles:xn.size})}else if(s.type==="tile")await Zo(s.tile,s.source,s.tileJSONUrl,t.signal),self.postMessage({id:s.id,type:"ready"});else if(s.type==="chunk"){let{tile:e,chunk:n,origin:i,source:r,tileJSONUrl:o,landmarks:c}=s,l=await Zo(e,r,o,t.signal);t.signal.throwIfAborted();let a=Go({elements:l.groups.get(n)||[],...bu(l,i),origin:i,rect:wu(e,n,i),region:Vo(i.lat,i.lon),seed:((e.x*73856093^e.y*19349663^n*83492791)>>>0)/4294967296||.5,landmarks:c}),h;for(;!(h=a.next()).done;)t.signal.throwIfAborted();let f={...h.value,provider:l.provider};self.postMessage({id:s.id,type:"ready",chunk:f},[...mn(f.solid),...mn(f.detail),...mn(f.ground),...mn(f.water),f.grass.buffer])}}catch(e){self.postMessage({id:s.id,type:"error",name:e.name,message:e.message})}finally{Ar.delete(s.id)}};
/*! Bundled license information:

polygon-clipping/dist/polygon-clipping.umd.js:
  (**
   * splaytree v3.1.2
   * Fast Splay tree for Node and browser
   *
   * @author Alexander Milevski <info@w8r.name>
   * @license MIT
   * @preserve
   *)
  (*! *****************************************************************************
      Copyright (c) Microsoft Corporation. All rights reserved.
      Licensed under the Apache License, Version 2.0 (the "License"); you may not use
      this file except in compliance with the License. You may obtain a copy of the
      License at http://www.apache.org/licenses/LICENSE-2.0
  
      THIS CODE IS PROVIDED ON AN *AS IS* BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
      KIND, EITHER EXPRESS OR IMPLIED, INCLUDING WITHOUT LIMITATION ANY IMPLIED
      WARRANTIES OR CONDITIONS OF TITLE, FITNESS FOR A PARTICULAR PURPOSE,
      MERCHANTABLITY OR NON-INFRINGEMENT.
  
      See the Apache Version 2.0 License for specific language governing permissions
      and limitations under the License.
      ***************************************************************************** *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
