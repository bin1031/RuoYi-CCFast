var i=Object.defineProperty;var p=(r,e,t)=>e in r?i(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var o=(r,e,t)=>(p(r,typeof e!="symbol"?e+"":e,t),t);import{UAC as a}from"./UAC-CtO-Z2jb.js";import{e as s,h as n,M as m}from"./Map-C1mETfYf.js";import{EntityMyPK as l}from"./EntityMyPK-CJBtjYGl.js";import"./entry/index-Dg1RUsML-1713602805609.js";import"./vue-D_JyjWda.js";import"./antd-CCCkxUT9.js";import"./Attrs-CcdPU7qp.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-FvxxhqPB.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-DLF_axCP.js";import"./EnMapExt-D6goHrh-.js";import"./EntityNoName-B1jB5WXN.js";import"./Entities-Cernt-Oe.js";import"./BSEntity-BTaLRCNS.js";import"./Events-D9tOL1Ad.js";class I extends l{constructor(t){super("TS.MapExt.PageLoadFull");o(this,"Desc0",`
  #### 执行内容
   - 首先要选择数据源,根据数据源填写执行内容.
   - 执行内容后返回的是数据源，对数据源要要求是一行一列数据.
  #### SQL格式
   - SQL填写帮助.
   - 必须返回一行数据的 SQL或者数据源.
   - 返回的列名要与字段名进行对应，如果匹配的不管控件类型系统就会自动赋值。
   - 实例： SELECT Name as MingCheng, Tel as DianHua, Email FROM WF_EMP WHERE No='@WebUser.No'
   - @WebUser.No 系统约定的标记。
   - @WorkID 替换流程中的数据
  #### URL格式
   - 必须返回一行数据的的json格式的数据源。
   - 返回的列名要与字段名进行对应，如果匹配的不管控件类型系统就会自动赋值。
   - 实例： /App/Handler.ashx?DoType=EmpFull&Key=@Key
   - @Key 就是指选择的主键. 是系统约定的标记。
  `);o(this,"Desc1",`
  #### 帮助
   - 该选项可以为空,弹出框确定后执行的JS，可以直接写方法名或者方法()。
   - 用户数据返回填充后，对数据的处理。
   `);t&&(this.MyPK=t)}get HisUAC(){const t=new a;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new m("Sys_MapExt","装载填充主表");return t.AddGroupAttr("填充主表"),t.AddMyPK(),t.AddDDLEntities(s.FK_DBSrc,"local","数据源",new n,!0,null,!1),t.AddTBStringDoc(s.Doc,null,"执行内容",!0,!1,!0,this.Desc0),t.AddTBStringDoc(s.Tag2,null,"确定后执行的JS",!0,!1,!0,this.Desc1),this._enMap=t,this._enMap}}export{I as PageLoadFull};
