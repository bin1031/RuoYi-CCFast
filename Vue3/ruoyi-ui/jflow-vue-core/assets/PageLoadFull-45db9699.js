var n=Object.defineProperty;var o=(r,t,e)=>t in r?n(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var s=(r,t,e)=>(o(r,typeof t!="symbol"?t+"":t,e),e);import{d3 as i,as as l,cL as p}from"./index-68beeb37.js";import{M as a}from"./MapExt-1de51b77.js";import{SFDBSrc as u}from"./SFDBSrc-b5a81cac.js";import"./MapAttr-b9cf931d.js";import"./Events-141c34ea.js";import"./SFTable-39daafd0.js";import"./BSEntity-04e1e554.js";class A extends i{constructor(e){super("TS.MapExt.PageLoadFull");s(this,"Desc0",`
  #### 执行内容
   - 首先要选择数据源,根据数据源填写执行内容.
   - 执行内容后返回的是数据源，对数据源要要求是一行一列数据.
  #### SQL格式
   - SQL填写帮助.
   - 必须返回一行数据的 SQL或者数据源.
   - 返回的列名要与字段名进行对应，如果匹配的不管控件类型系统就会自动赋值。
   - 实例： SELECT Name as MingCheng, Tel as DianHua, Email FROM WF_EMP WHERE No='@Key'
   - @Key 就是指选择的主键. 是系统约定的标记。
  #### URL格式
   - 必须返回一行数据的的json格式的数据源。
   - 返回的列名要与字段名进行对应，如果匹配的不管控件类型系统就会自动赋值。
   - 实例： /App/Handler.ashx?DoType=EmpFull&Key=@Key
   - @Key 就是指选择的主键. 是系统约定的标记。
  `);s(this,"Desc1",`
  #### 帮助
   - 该选项可以为空,弹出框确定后执行的JS，可以直接写方法名或者方法()。
   - 用户数据返回填充后，对数据的处理。
   `);e&&(this.MyPK=e)}get HisUAC(){const e=new l;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new p("Sys_MapExt","装载填充主表");return e.AddGroupAttr("填充主表"),e.AddMyPK(),e.AddDDLEntities(a.FK_DBSrc,"local","数据源",new u,!0,null,!1),e.AddTBStringDoc(a.Doc,null,"执行内容",!0,!1,!0,this.Desc0),e.AddTBStringDoc(a.Tag2,null,"确定后执行的JS",!0,!1,!0,this.Desc1),this._enMap=e,this._enMap}}export{A as PageLoadFull};
