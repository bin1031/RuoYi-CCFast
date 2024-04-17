var g=Object.defineProperty;var F=(m,i,t)=>i in m?g(m,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):m[i]=t;var s=(m,i,t)=>(F(m,typeof i!="symbol"?i+"":i,t),t);var n=(m,i,t)=>new Promise((o,p)=>{var u=r=>{try{e(t.next(r))}catch(l){p(l)}},a=r=>{try{e(t.throw(r))}catch(l){p(l)}},e=r=>r.done?o(r.value):Promise.resolve(r.value).then(u,a);e((t=t.apply(m,i)).next())});import{f as c,e as A}from"./Map-R7LKWN_C.js";import{PageBaseGroupEdit as D}from"./PageBaseGroupEdit-6O7bUXcT.js";import"./Attrs-BfoAXiGu.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-D4WUbkqR.js";import"./entry/index-CQmH7rRW-1713343369009.js";import"./vue-D_JyjWda.js";import"./antd-CCCkxUT9.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-Dz9IKQHU.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-CewCwZkY.js";import"./Attr-BHMeXQ49.js";import"./Config-DX-PNn_l.js";import"./UAC-CDxo8lnT.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-5S60Bf7R.js";import"./EnMapExt-CUbHpOJ7.js";import"./EntityMyPK-DhpZMrPv.js";import"./Entities-Dh922teF.js";import"./EntityNoName-Dlr8WPKc.js";import"./BSEntity-BP3vbkx3.js";import"./Events-D9tOL1Ad.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";class H extends D{constructor(){super("GPE_DtlNumFiledSumAvg");s(this,"Desc1",`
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
   - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/DtlNumFiledSumAvg/Img/AutoFullDtlXianshi.png "屏幕截图.png") 
   
  .`);s(this,"Desc0",`
  #### 帮助
  - 禁用：不对从表列进行计算。
  - 对当前字段是从表有效。
  - 对从表的列，进行求和，求平均、求最大、求最小计算显示。
  - 求出来的数据呈现在从表的底部。
  #### 效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/DtlNumFiledSumAvg/Img/AutoFullDtlXianshi.png "屏幕截图.png") 


  `);this.PageTitle="求合,平均显示"}Init(){return n(this,null,function*(){this.entity=new c,this.KeyOfEn=A.DoWay,yield this.entity.InitDataForMapAttr("NumFiledSumAvg",this.GetRequestVal("PKVal")),this.AddGroup("A","扫码录入"),this.Blank("0","禁用",this.Desc0),this.Blank("1","显示合计",this.Desc1),this.Blank("2","显示平均数",this.Desc1),this.Blank("3","显示最大",this.Desc1),this.Blank("4","显示最小",this.Desc1)})}BtnClick(t,o,p){}AfterSave(t,o){return n(this,null,function*(){if(t==o)throw new Error("Method not implemented.")})}}export{H as GPE_DtlNumFiledSumAvg};
