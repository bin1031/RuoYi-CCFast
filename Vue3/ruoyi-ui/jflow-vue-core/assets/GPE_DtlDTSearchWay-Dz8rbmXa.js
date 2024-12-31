var i=Object.defineProperty;var D=(a,t,e)=>t in a?i(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var r=(a,t,e)=>D(a,typeof t!="symbol"?t+"":t,e);import{PageBaseGroupEdit as c}from"./PageBaseGroupEdit-abv3gsoj.js";import{MapDtl as h}from"./MapDtl-BCcMS-jt.js";import"./entry/index-ETNacvIp-1735630793213.js";import"./vue-Gs2A-FTJ.js";import"./antd-CYjn0DaE.js";import"./Help-D0bDMZWg.js";class u extends c{constructor(){super("GPE_DtlDTSearchWay");r(this,"Desc0",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期字段值 进行查询。
  
  #### 效果图
  ![输入图片说明](./resource/CCBill/SearchCond/SearchKeyData.png "屏幕截图.png")  
 `);r(this,"Desc1",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期时间值 进行查询。
  `);this.PageTitle="日期查询"}AfterSave(e,s){if(e==s)return null}BtnClick(e,s,l){}Init(){this.entity=new h,this.KeyOfEn="DTSearchWay",this.AddGroup("A","日期查询"),this.Blank("0","不启用",this.Desc0);const e=`SELECT KeyOfEn as No,Name FROM Sys_MapAttr 
    WHERE FK_MapData='${this.PKVal}' AND UIVisible=1 
     AND (MyDataType=6 or MyDataType=7)  AND UIContralType=0 `;this.SelectItemsByList("1","按日期查询",this.Desc0,!0,e,"DTSearchKey","DTSearchKeyT"),this.SelectItemsByList("2","按日期时间查询",this.Desc1,!0,e,"DTSearchKey","DTSearchKeyT")}}export{u as GPE_DtlDTSearchWay};
