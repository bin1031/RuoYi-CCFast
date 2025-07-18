var p=Object.defineProperty;var F=(e,i,t)=>i in e?p(e,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[i]=t;var a=(e,i,t)=>F(e,typeof i!="symbol"?i+"":i,t);var u=(e,i,t)=>new Promise((m,s)=>{var o=l=>{try{n(t.next(l))}catch(r){s(r)}},g=l=>{try{n(t.throw(l))}catch(r){s(r)}},n=l=>l.done?m(l.value):Promise.resolve(l.value).then(o,g);n((t=t.apply(e,i)).next())});import{M as c,a as A}from"./MapExt-BmpJs54t.js";import{PageBaseGroupEdit as D}from"./PageBaseGroupEdit-D0kIewRS.js";import"./entry/index-Bji4p783-1752833097746.js";import"./vue-Csu46N3s.js";import"./antd-B3yMtpc6.js";import"./Help-D0bDMZWg.js";class S extends D{constructor(){super("GPE_DtlNumFiledSumAvg");a(this,"Desc1",`
  #### 帮助
   - 对从表的列，进行求和，求平均、求最大、求最小计算显示。
   - 求出来的数据呈现在从表的底部。
   - 对当前字段是从表有效。
   - 配置图例1
   - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DtlNumFiledSumAvg/Img/AutoFullDtl1.png "屏幕截图.png") 

   - 配置图例2
   - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DtlNumFiledSumAvg/Img/AutoFullDtl.png "屏幕截图.png") 
 
   - 配置图例3
   - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DtlNumFiledSumAvg/Img/AutoFullDtl2.png "屏幕截图.png") 
  
   - 运行图例
   - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DtlNumFiledSumAvg/Img/AutoFullDtlXianshi.png "屏幕截图.png") 
   
  .`);a(this,"Desc0",`
  #### 帮助
  - 禁用：不对从表列进行计算。
  - 对当前字段是从表有效。
  - 对从表的列，进行求和，求平均、求最大、求最小计算显示。
  - 求出来的数据呈现在从表的底部。
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DtlNumFiledSumAvg/Img/AutoFullDtlXianshi.png "屏幕截图.png") 


  `);this.PageTitle="求合,平均显示"}Init(){return u(this,null,function*(){this.entity=new c,this.KeyOfEn=A.DoWay,yield this.entity.InitDataForMapAttr("NumFiledSumAvg",this.GetRequestVal("PKVal")),this.AddGroup("A","扫码录入"),this.Blank("0","禁用",this.Desc0),this.Blank("1","显示合计",this.Desc1),this.Blank("2","显示平均数",this.Desc1),this.Blank("3","显示最大",this.Desc1),this.Blank("4","显示最小",this.Desc1)})}BtnClick(t,m,s){}AfterSave(t,m){return u(this,null,function*(){if(t==m)throw new Error("Method not implemented.")})}}export{S as GPE_DtlNumFiledSumAvg};
