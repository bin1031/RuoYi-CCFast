var g=Object.defineProperty;var F=(m,i,t)=>i in m?g(m,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):m[i]=t;var s=(m,i,t)=>(F(m,typeof i!="symbol"?i+"":i,t),t);var n=(m,i,t)=>new Promise((o,p)=>{var a=r=>{try{e(t.next(r))}catch(l){p(l)}},u=r=>{try{e(t.throw(r))}catch(l){p(l)}},e=r=>r.done?o(r.value):Promise.resolve(r.value).then(a,u);e((t=t.apply(m,i)).next())});import{b as c,a as A}from"./MapExt-lF73L-GZ.js";import{PageBaseGroupEdit as D}from"./PageBaseGroupEdit-BS6iQcqG.js";import"./UAC-CQQW0w-B.js";import"./entry/index-B8LV66Yq-1711106914228.js";import"./vue-DQhlw3Fp.js";import"./antd-bxgYqXvL.js";import"./Map-B3DQZdLL.js";import"./Attrs-BA5LgYJz.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DAH1XG6G.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-BIkSBShB.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-DeGrIgTa.js";import"./RefMethod-pkK99_Sa.js";import"./Config-B_WBn3-T.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Cc8NRwXN.js";import"./EnMapExt-25wET449.js";import"./EntityMyPK-mZ7_lwI_.js";import"./Entities-B_wY8bsy.js";import"./MapAttr-D95kUl-i.js";import"./Events-BFY56zvK.js";import"./SFTable-C-uGSGg9.js";import"./EntityNoName-BfU375Wb.js";import"./SFDBSrc-DogFmeGs.js";import"./BSEntity-NhA5yziU.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-VNcEBa-D.js";import"./Help-B-ydULcp.js";class Y extends D{constructor(){super("GPE_DtlNumFiledSumAvg");s(this,"Desc1",`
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


  `);this.PageTitle="求合,平均显示"}Init(){return n(this,null,function*(){this.entity=new c,this.KeyOfEn=A.DoWay,yield this.entity.InitDataForMapAttr("NumFiledSumAvg",this.GetRequestVal("PKVal")),this.AddGroup("A","扫码录入"),this.Blank("0","禁用",this.Desc0),this.Blank("1","显示合计",this.Desc1),this.Blank("2","显示平均数",this.Desc1),this.Blank("3","显示最大",this.Desc1),this.Blank("4","显示最小",this.Desc1)})}BtnClick(t,o,p){}AfterSave(t,o){return n(this,null,function*(){if(t==o)throw new Error("Method not implemented.")})}}export{Y as GPE_DtlNumFiledSumAvg};
