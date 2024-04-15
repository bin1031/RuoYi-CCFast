var d=Object.defineProperty;var l=Object.getOwnPropertySymbols;var p=Object.prototype.hasOwnProperty,y=Object.prototype.propertyIsEnumerable;var _=(e,r,t)=>r in e?d(e,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[r]=t,c=(e,r)=>{for(var t in r||(r={}))p.call(r,t)&&_(e,t,r[t]);if(l)for(var t of l(r))y.call(r,t)&&_(e,t,r[t]);return e};var f=(e,r,t)=>new Promise((n,u)=>{var m=o=>{try{a(t.next(o))}catch(i){u(i)}},s=o=>{try{a(t.throw(o))}catch(i){u(i)}},a=o=>o.done?n(o.value):Promise.resolve(o.value).then(m,s);a((t=t.apply(e,r)).next())});import{_ as b}from"./entry/index-BvUlg1FH-1713174065496.js";import{y as S,u as O}from"./vue-D_JyjWda.js";import"./antd-7b27jOKk.js";function P(e,r){function t(){S(()=>f(this,null,function*(){if(!e)return;(yield b(()=>import("./sortable.esm-J7kVwVk7.js"),__vite__mapDeps([]))).default.create(O(e),c({animation:500,delay:400,delayOnTouchOnly:!0},r))}))}return{initSortable:t}}export{P as useSortable};
function __vite__mapDeps(indexes) {
  if (!__vite__mapDeps.viteFileDeps) {
    __vite__mapDeps.viteFileDeps = []
  }
  return indexes.map((i) => __vite__mapDeps.viteFileDeps[i])
}
