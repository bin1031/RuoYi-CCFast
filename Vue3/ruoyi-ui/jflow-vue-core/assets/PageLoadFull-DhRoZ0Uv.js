var i=Object.defineProperty;var p=(r,e,t)=>e in r?i(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var o=(r,e,t)=>(p(r,typeof e!="symbol"?e+"":e,t),t);import{UAC as a}from"./UAC-BLq0l7mQ.js";import{e as s,S as n,M as m}from"./Map-DaJJGl-W.js";import{EntityMyPK as l}from"./EntityMyPK-CjrjYcEL.js";import"./entry/index-BSHCvnYS-1715227668914.js";import"./vue-BELWaG5H.js";import"./antd-CNeq-Lum.js";import"./Attrs-B3EJItRE.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-5-n6SgZE.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-BCt6vpgE.js";import"./EnMapExt-DiN_7kQJ.js";import"./EntityNoName-0NWMTgM7.js";import"./Entities-CcpKESzn.js";import"./BSEntity-BjZ0MsOq.js";import"./Events-D9tOL1Ad.js";class I extends l{constructor(t){super("TS.MapExt.PageLoadFull");o(this,"Desc0",`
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
