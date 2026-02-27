var D=Object.defineProperty;var L=(a,e,t)=>e in a?D(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var r=(a,e,t)=>L(a,typeof e!="symbol"?e+"":e,t);var p=(a,e,t)=>new Promise((n,i)=>{var s=o=>{try{m(t.next(o))}catch(N){i(N)}},l=o=>{try{m(t.throw(o))}catch(N){i(N)}},m=o=>o.done?n(o.value):Promise.resolve(o.value).then(s,l);m((t=t.apply(a,e)).next())});import{M as c,a as S}from"./MapExt-BqYiDMSK.js";import{MENoNameP0 as h}from"./MENoNameP0-obOnYzcw.js";import{r as y,G as E,k as P}from"./entry/index-D1KiW6Ye-1772173619516.js";import{PageBaseGroupEdit as u}from"./PageBaseGroupEdit-XA5NiGIs.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class f extends u{constructor(){super("GPE_PageLoadFullDDL");r(this,"Desc0",`
  #### 不设置(默认)
  - 不对下拉框进行填充，下拉框选项需要手动配置。
  - **特点**：不自动填充，需要手动配置选项。
  - **适用场景**：不需要自动填充的场景。
  #### 装载填充说明
  - **设置下拉框填充**：返回一个数据源用来填充下拉框，该行里必须有No、Name两个字段。
  - **No**：就是下拉框的值
  - **Name**：就是下拉框的标签
  - **填充时机**：表单加载时自动填充
  `);r(this,"Desc1",`
  #### 自定义填充
  - 填充下拉框的SQL，返回一个数据源用来填充下拉框，该行里必须有No、Name两个字段。
  - **特点**：使用SQL查询数据源，灵活强大。
  - **适用场景**：需要从SQL数据源填充下拉框选项的场景。
  #### SQL要求
  - 必须返回No和Name两个字段
  - No就是下拉框的值，Name就是下拉框的标签
  - 可以使用@Key作为参数，@Key是系统约定的选择的编号
  #### SQL示例
  - **选择的人员的角色下拉框**：
    \`SELECT B.FK_Station AS No, A.Name FROM Port_Station A, Port_DeptEmpStation B WHERE B.FK_Emp='@Key' AND B.Station=A.No\`
  - **说明**：@Key 是系统约定的选择的编号，会根据当前选择的值动态替换
  #### 使用说明
  - SQL必须返回No和Name两个字段
  - 可以使用@Key作为参数
  - 表单加载时自动执行SQL并填充下拉框选项
  #### 注意事项
  - SQL必须返回有效的数据
  - 必须包含No和Name两个字段
  - @Key会根据当前选择的值动态替换
  `);r(this,"Desc2",`
  #### 绑定字典填充
  - 使用字典表填充下拉框选项。
  - **特点**：使用已配置的字典表，无需编写SQL。
  - **适用场景**：需要从字典表填充下拉框选项的场景。
  #### 使用说明
  - 选择已配置的字典表
  - 字典表必须包含No和Name字段
  - 表单加载时自动从字典表填充下拉框选项
  #### 注意事项
  - 需要先配置字典表
  - 字典表必须包含No和Name字段
  - 可以通过"字典维护"按钮管理字典表
  `);this.PageTitle="装载填充"}Init(){return p(this,null,function*(){this.entity=new c,this.KeyOfEn=S.DoWay,this.Btns=[{pageNo:"2",list:["字典维护"]}],yield this.entity.InitDataForMapAttr("PageLoadFullDDL",this.GetRequestVal("PKVal"),"0"),this.AddGroup("A","装载填充"),this.Blank("0","不设置(默认)",this.Desc0),this.SingleTBSQL("1","自定义填充",S.Doc,this.Desc1),this.AddEntity("2","绑定字典填充",new h,this.Desc2)})}BtnClick(t,n,i){if(i=="字典维护"){const s=y.UrlSearch("TS.FrmUI.SFTable");return new E(P.OpenUrlByDrawer75,s)}}AfterSave(t){}}export{f as GPE_PageLoadFullDDL};
