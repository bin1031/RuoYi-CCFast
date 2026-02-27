var D=Object.defineProperty;var L=(a,e,t)=>e in a?D(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var i=(a,e,t)=>L(a,typeof e!="symbol"?e+"":e,t);var n=(a,e,t)=>new Promise((S,r)=>{var p=s=>{try{o(t.next(s))}catch(l){r(l)}},h=s=>{try{o(t.throw(s))}catch(l){r(l)}},o=s=>s.done?S(s.value):Promise.resolve(s.value).then(p,h);o((t=t.apply(a,e)).next())});import{y as c}from"./entry/index-D1KiW6Ye-1772173619516.js";import{M as m,a as g}from"./MapExt-BqYiDMSK.js";import{PageBaseGroupEdit as F}from"./PageBaseGroupEdit-XA5NiGIs.js";import{PageLoadFull as u}from"./PageLoadFull-5gl0xPt1.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class G extends F{constructor(){super("GPE_PageLoadFullDtl");i(this,"Desc0",`
  #### 不设置(默认)
  - 不对从表数据进行填充，从表数据需要手动录入。
  - **特点**：不自动填充，需要手动录入数据。
  - **适用场景**：不需要自动填充的场景。
  #### 装载填充说明
  - **设置从表填充**：返回一个数据源，该数据源的列需要与从表的列匹配，对于匹配上的数据自动填充。
  - **填充时机**：表单加载时自动填充
  - **填充方式**：数据源会以清空的方式复制到从表里面去
  `);i(this,"Desc1",`
  #### 按SQL填充
  - 填充从表的SQL，返回一个数据源，该数据源的列需要与从表的列匹配，对于匹配上的数据自动填充。
  - **特点**：使用SQL查询数据源，灵活强大。
  - **适用场景**：需要从SQL数据源填充从表数据的场景。
  #### SQL示例
  - \`SELECT Name as MingCheng, Tel as DianHua, Email FROM WF_EMP\`
  - **说明**：MingCheng 是表单的字段名，系统会自动匹配字段名并填充数据
  #### 使用说明
  - SQL返回的列名需要与从表的字段名匹配（可以使用AS别名）
  - 数据源会以清空的方式复制到从表里面去
  - 表单加载时自动执行SQL并填充数据
  #### 注意事项
  - SQL必须返回有效的数据
  - 列名必须与从表字段名匹配
  - 数据会清空原有从表数据后填充
  `);i(this,"Desc2",`
  #### 按照查询填充
  - 使用已配置的查询填充从表数据。
  - **特点**：使用已配置的查询，无需编写SQL。
  - **适用场景**：需要从已配置的查询填充从表数据的场景。
  #### 使用说明
  - 选择已配置的查询（SFSearch）
  - 查询返回的列需要与从表的列匹配
  - 数据源会以清空的方式复制到从表里面去
  #### 注意事项
  - 需要先配置查询（SFSearch）
  - 查询返回的列名必须与从表字段名匹配
  - 数据会清空原有从表数据后填充
  `);this.PageTitle="装载填充从表"}Init(){return n(this,null,function*(){this.entity=new m,this.KeyOfEn=g.DoWay,yield this.entity.InitDataForMapAttr("PageLoadFullDtl",this.GetRequestVal("PKVal")),this.AddGroup("A","装载填充"),this.Blank("None","不设置(默认)",this.Desc0),this.AddEntity("Self","按SQL填充",new u,this.Desc1),this.SelectItemsByGroupList("SFTable","按照查询填充",this.Desc2,!1,c.srcDBSrc,c.srcDBSFSearch,"Doc")})}BtnClick(t,S,r){}AfterSave(t){}}export{G as GPE_PageLoadFullDtl};
