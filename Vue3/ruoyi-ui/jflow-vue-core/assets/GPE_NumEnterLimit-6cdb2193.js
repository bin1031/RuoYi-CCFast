var c=Object.defineProperty;var l=(e,i,t)=>i in e?c(e,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[i]=t;var h=(e,i,t)=>(l(e,typeof i!="symbol"?i+"":i,t),t);var u=(e,i,t)=>new Promise((s,n)=>{var o=r=>{try{m(t.next(r))}catch(p){n(p)}},a=r=>{try{m(t.throw(r))}catch(p){n(p)}},m=r=>r.done?s(r.value):Promise.resolve(r.value).then(o,a);m((t=t.apply(e,i)).next())});import{MapAttr as E}from"./MapAttr-b9cf931d.js";import{a as f,M as y}from"./MapExt-1de51b77.js";import{PageBaseGroupEdit as A}from"./PageBaseGroupEdit-287607fe.js";import"./index-68beeb37.js";import"./Events-141c34ea.js";import"./SFTable-39daafd0.js";import"./SFDBSrc-b5a81cac.js";import"./BSEntity-04e1e554.js";class N extends A{constructor(){super("GPE_NumEnterLimit");h(this,"Desc1",` 
  #### 帮助
   - 禁用：不对格式有限制。
   - 启用限制：请按照格式输入值, 比如:您的输入在18岁到40岁,请输入18-40。
  `);h(this,"Desc2",` 
  1. 请按照格式输入值, 比如:您的输入在18岁到40岁,请输入18-40。
  2. 中间不要有空格区分大小写,不能用全角的减号。
  3. 如果您会写正则表达式，您也可以使用绑定函数正则来实现。
....`);this.PageTitle="输入值限制"}Init(){this.entity=new f,this.KeyOfEn=y.DoWay,this.AddGroup("A","数值输入值限制"),this.Blank("0","禁用",this.Desc1),this.SingleTB("1","启用限制","",this.Desc2,"格式:0-18")}AfterSave(t,s){return u(this,null,function*(){var a;if(this.entity==null)return;const n=(a=this.entity)==null?void 0:a.AttrOfOper,o=new E(n);yield o.Retrieve(),t==="0"?o.SetPara("NumEnterLimit",""):o.SetPara("NumEnterLimit",this.entity.Tag),s!=null})}BtnClick(t,s,n){if(t==s||t===n)throw new Error("Method not implemented.")}}export{N as GPE_NumEnterLimit};
