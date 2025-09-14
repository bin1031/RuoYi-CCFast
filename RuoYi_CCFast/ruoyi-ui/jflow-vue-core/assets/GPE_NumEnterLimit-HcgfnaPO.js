var c=Object.defineProperty;var l=(e,i,t)=>i in e?c(e,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[i]=t;var h=(e,i,t)=>l(e,typeof i!="symbol"?i+"":i,t);var u=(e,i,t)=>new Promise((n,s)=>{var a=r=>{try{m(t.next(r))}catch(p){s(p)}},o=r=>{try{m(t.throw(r))}catch(p){s(p)}},m=r=>r.done?n(r.value):Promise.resolve(r.value).then(a,o);m((t=t.apply(e,i)).next())});import{b2 as E}from"./entry/index-D6-ypoeZ-1757859415989.js";import{M as f,a as y}from"./MapExt-DWBaimOb.js";import{PageBaseGroupEdit as A}from"./PageBaseGroupEdit-Cvrb-_w3.js";import"./vue-Csu46N3s.js";import"./antd-Bb2oDYpU.js";import"./Help-D0bDMZWg.js";class G extends A{constructor(){super("GPE_NumEnterLimit");h(this,"Desc1",` 
  #### 帮助
   - 禁用：不对格式有限制。
   - 启用限制：请按照格式输入值, 比如:您的输入在18岁到40岁,请输入18-40。
  `);h(this,"Desc2",` 
  1. 请按照格式输入值, 比如:您的输入在18岁到40岁,请输入18-40。
  2. 中间不要有空格区分大小写,不能用全角的减号。
  3. 如果您会写正则表达式，您也可以使用绑定函数正则来实现。
....`);this.PageTitle="输入值限制"}Init(){this.entity=new f,this.KeyOfEn=y.DoWay,this.AddGroup("A","数值输入值限制"),this.Blank("0","禁用",this.Desc1),this.SingleTB("1","启用限制","",this.Desc2,"格式:0-18")}AfterSave(t,n){return u(this,null,function*(){var o;if(this.entity==null)return;const s=(o=this.entity)==null?void 0:o.AttrOfOper,a=new E(s);yield a.Retrieve(),t==="0"?a.SetPara("NumEnterLimit",""):a.SetPara("NumEnterLimit",this.entity.Tag),n!=null})}BtnClick(t,n,s){if(t==n||t===s)throw new Error("Method not implemented.")}}export{G as GPE_NumEnterLimit};
