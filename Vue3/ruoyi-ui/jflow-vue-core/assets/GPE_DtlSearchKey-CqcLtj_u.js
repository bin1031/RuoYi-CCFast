var i=Object.defineProperty;var n=(a,t,e)=>t in a?i(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var r=(a,t,e)=>n(a,typeof t!="symbol"?t+"":t,e);import{PageBaseGroupEdit as p}from"./PageBaseGroupEdit-QiUnm-Al.js";import{MapDtl as A}from"./MapDtl-OcV1pvnp.js";import"./entry/index-BCWrzsVG-1735294999673.js";import"./vue-Gs2A-FTJ.js";import"./antd-CYjn0DaE.js";import"./Help-D0bDMZWg.js";class h extends p{constructor(){super("GPE_DtlSearchKey");r(this,"Desc0",`
  #### 帮助
  - 关键字查询是接受用户输入一个关键字，在整个报表的显示列中使用like查询(外键、枚举、数值类型的除外)
  - 关键字搜索提示, 默认为:请输入关键字...
  #### 效果图
  -  ![输入图片说明](/src/resource/CCBill/SearchCond/SearchKey.png "屏幕截图.png")  
 `);r(this,"Desc1",`
  #### 帮助
  - 选择特定字段，在报表中根据 like 模糊查询
  #### 配置图
  ![输入图片说明](/src/resource/CCBill/SearchCond/StringSearchKeysetting.png "屏幕截图.png")  
  #### 效果图
  ![输入图片说明](/src/resource/CCBill/SearchCond/StringSearchKey.png "屏幕截图.png")  
  `);this.PageTitle="关键字查询"}AfterSave(e,s){if(e==s)return null}BtnClick(e,s,c){}Init(){this.entity=new A,this.KeyOfEn="IsSearchKey",this.AddGroup("A","关键字查询"),this.Blank("1","关键字查询",this.Desc0);const e=`SELECT KeyOfEn as No,Name FROM Sys_MapAttr WHERE FK_MapData='${this.PKVal}' AND UIVisible=1 AND MyDataType=1 AND UIContralType=0
      AND KeyOfEn NoT IN (SELECT B.KeyOfEn FROM Sys_MapAttr A, Sys_MapAttr B WHERE A.FK_MapData=B.FK_MapData AND A.FK_MapData = '${this.PKVal}' AND A.KeyOfEn = CONCAT(B.KeyOfEn, 'T'))
      UNION SELECT A.KeyOfEn as No, B.Name AS Name FROM Sys_MapAttr A, Sys_MapAttr B WHERE A.FK_MapData=B.FK_MapData AND A.FK_MapData = '${this.PKVal}' AND A.KeyOfEn = CONCAT(B.KeyOfEn , 'T')`;this.SelectItemsByList("2","特定关键字查询",this.Desc1,!0,e,"StringSearchKeys","StringSearchKeysT")}}export{h as GPE_DtlSearchKey};
