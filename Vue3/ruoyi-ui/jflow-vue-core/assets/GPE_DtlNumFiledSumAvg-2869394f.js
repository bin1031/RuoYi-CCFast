var a=Object.defineProperty;var c=(e,i,t)=>i in e?a(e,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[i]=t;var n=(e,i,t)=>(c(e,typeof i!="symbol"?i+"":i,t),t);var u=(e,i,t)=>new Promise((l,r)=>{var p=m=>{try{o(t.next(m))}catch(s){r(s)}},g=m=>{try{o(t.throw(m))}catch(s){r(s)}},o=m=>m.done?l(m.value):Promise.resolve(m.value).then(p,g);o((t=t.apply(e,i)).next())});import{a as F,M as A}from"./MapExt-1de51b77.js";import{PageBaseGroupEdit as D}from"./PageBaseGroupEdit-287607fe.js";import"./index-68beeb37.js";import"./MapAttr-b9cf931d.js";import"./Events-141c34ea.js";import"./SFTable-39daafd0.js";import"./SFDBSrc-b5a81cac.js";import"./BSEntity-04e1e554.js";class I extends D{constructor(){super("GPE_DtlNumFiledSumAvg");n(this,"Desc1",`
  #### 帮助
   - 对从表的列，进行求和，求平均、求最大、求最小计算显示。
   - 求出来的数据呈现在从表的底部。
   - 对当前字段是从表有效。
   - 配置图例1
   - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/DtlNumFiledSumAvg/Img/AutoFullDtl1.png "屏幕截图.png") 

   - 配置图例2
   - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/DtlNumFiledSumAvg/Img/AutoFullDtl.png "屏幕截图.png") 
 
   - 配置图例3
   - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/DtlNumFiledSumAvg/Img/AutoFullDtl2.png "屏幕截图.png") 
  
   - 运行图例
   - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/DtlNumFiledSumAvg/Img/AutoFullDtlXianShi.png "屏幕截图.png") 

  .`);n(this,"Desc0",`
  #### 帮助
  - 禁用：不对从表列进行计算。
  - 对当前字段是从表有效。
  - 对从表的列，进行求和，求平均、求最大、求最小计算显示。
  - 求出来的数据呈现在从表的底部。
  #### 效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/DtlNumFiledSumAvg/Img/AutoFullDtlXianShi.png "屏幕截图.png") 


  `);this.PageTitle="求合,平均显示"}Init(){this.entity=new F,this.KeyOfEn=A.DoWay,this.AddGroup("A","扫码录入"),this.Blank("0","禁用",this.Desc0),this.Blank("1","显示合计",this.Desc1),this.Blank("2","显示平均数",this.Desc1),this.Blank("3","显示最大",this.Desc1),this.Blank("4","显示最小",this.Desc1)}BtnClick(t,l,r){}AfterSave(t,l){return u(this,null,function*(){if(t==l)throw new Error("Method not implemented.")})}}export{I as GPE_DtlNumFiledSumAvg};
