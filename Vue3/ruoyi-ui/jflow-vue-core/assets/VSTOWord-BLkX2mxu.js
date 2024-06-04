var a=Object.defineProperty;var x=(r,t,e)=>t in r?a(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var s=(r,t,e)=>(x(r,typeof t!="symbol"?t+"":t,e),e);import{o as n,aA as d,U as l,q as p,B as u}from"./entry/index-DWGGoYRS-1717460562400.js";import"./vue-BELWaG5H.js";import"./antd-CAq2h-hM.js";class f extends n{constructor(e){super("TS.Frm.VSTOWord");s(this,"HelpVSTOIsEnableSave",`
  #### 帮助
  - 是否允许保存？
  - 把vsto的表单作为打印模板的时候，用户打开文件，该文件是数据+模板文件.
  - 如果允许保存：用户修改后，就可以保存.
  `);e&&this.setPKVal(e)}get HisUAC(){const e=new l;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new p("Sys_MapData","VSTOWord表单模板");e.GroupBarShowModel=1,e.AddGroupAttr("基本属性"),e.AddTBStringPK("No",null,"表单编号",!0,!0,1,190,20),e.AddTBString("Name",null,"名称",!0,!1,0,500,20,!0),e.AddBoolean("VSTOWordIsEnableSave",!1,"是否允许保存生成的单据?",!0,!0,!0,this.HelpVSTOIsEnableSave);const o=new u;return o.Title="VSTOWord设计器",o.RefMethodType=d.FuncToolbar,o.ClassMethod="DoOpenIt",e.AddRefMethod(o),this._enMap=e,this._enMap}DoOpenIt(){return"检查结果如下..xxxxxxxxxxxxxx@xxxxxxx  @xxxxxxxxxx"}}export{f as VSTOWord};
