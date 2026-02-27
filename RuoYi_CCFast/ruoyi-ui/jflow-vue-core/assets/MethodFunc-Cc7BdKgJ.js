var A=Object.defineProperty;var M=(l,e,r)=>e in l?A(l,e,{enumerable:!0,configurable:!0,writable:!0,value:r}):l[e]=r;var n=(l,e,r)=>M(l,typeof e!="symbol"?e+"":e,r);var c=(l,e,r)=>new Promise((a,o)=>{var u=s=>{try{d(r.next(s))}catch(i){o(i)}},f=s=>{try{d(r.throw(s))}catch(i){o(i)}},d=s=>s.done?a(s.value):Promise.resolve(s.value).then(u,f);d((r=r.apply(l,e)).next())});import{I as g,y as S,r as B,G as T,k as D,E as m,U as I,h as _}from"./entry/index-D1KiW6Ye-1772173619516.js";import{MethodAttr as t}from"./Method-Cy8oGRVC.js";import{PageBaseGroupEdit as P}from"./PageBaseGroupEdit-XA5NiGIs.js";import{MethodFuncParas as F}from"./MethodFuncPara-C2ydH3h0.js";class p extends P{constructor(){super("GPE_MethodFunc");n(this,"helpDocs",`
  #### SQL脚本
  - 您可以编写SQL语句在这个方法里执行。
  - **实体参数**：在SQL的表达式里，有@OID作为参数字段。
  - **单据参数**：在SQL的表达式里，有@No作为参数字段。
  - **参数设置**：可以使用参数按钮，为执行该方法增加参数。
  #### 使用场景
  - 数据查询：执行查询SQL获取数据
  - 数据更新：执行更新SQL修改数据
  - 数据删除：执行删除SQL删除数据
  #### 注意事项
  - SQL语句必须正确，否则执行会失败
  - 可以使用参数，如@OID、@No等
  - 可以通过"设置"按钮配置更多参数
  `);n(this,"HelpJS",`
  #### JS脚本
  - 编写JavaScript脚本执行自定义业务逻辑。
  - **特点**：灵活强大，可以实现复杂的业务逻辑。
  - **适用场景**：需要复杂业务逻辑的场景。
  #### 使用场景
  - 数据验证：验证数据的合法性
  - 数据计算：执行复杂的数据计算
  - 业务逻辑：实现自定义的业务逻辑
  #### 注意事项
  - JavaScript脚本必须正确，否则执行会失败
  - 可以访问表单数据和系统变量
  - 建议使用ES6+语法
  `);n(this,"HelpLink",`
  #### 超链接
  - 配置超链接，方法执行时打开指定的链接。
  - **特点**：可以跳转到外部链接或内部页面。
  - **适用场景**：需要跳转到其他页面的场景。
  #### 使用场景
  - 外部链接：跳转到外部系统
  - 内部页面：跳转到系统内部页面
  - 任何需要跳转的场景
  #### 注意事项
  - URL必须有效且可访问
  - 支持相对路径和绝对路径
  - 可以包含参数
  `);n(this,"HelpSFProc",`
  #### 数据源的过程
  - 选择数据源的存储过程执行。
  - **特点**：使用已配置的存储过程，无需编写SQL。
  - **适用场景**：需要调用存储过程的场景。
  #### 使用场景
  - 存储过程调用：调用数据库存储过程
  - 复杂业务逻辑：使用存储过程实现复杂业务逻辑
  - 任何需要调用存储过程的场景
  #### 注意事项
  - 需要先配置数据源和存储过程
  - 存储过程必须存在且可执行
  - 可以通过"设置"按钮配置参数
  `);this.PageTitle="方法内容",this.Btns=[{pageNo:"5",list:["设置"]}]}Init(){const{loadComponent:r}=g();this.entity=new h,this.KeyOfEn="MethodDocTypeOfFunc",this.AddGroup("A","执行方法"),this.SelfComponent("0","SQL脚本",r("/@/CCFast/CCBill/Method/GPN_MethodSQL.vue"),{classID:"TS.CCBill.MethodFunc",PKVal:this.PKVal,enable:!1},this.helpDocs),this.SingleCodeBlock("1","JS脚本","Docs","请输入方法内容",this.HelpJS),this.SingleTextArea("4","超链接","Docs","",this.HelpLink),this.AddGroup("B","数据源"),this.SelectItemsByGroupList("3","数据源的过程",this.HelpSFProc,!1,S.srcDBSrc,S.srcSFProc,"Docs")}AfterSave(r,a){return c(this,null,function*(){})}BtnClick(r,a,o){if(r=="5"){const u=B.UrlEn("TS.AttrNode.Sln5",this.PKVal);return new T(D.OpenUrlByModal,u,"设置")}}}const E=Object.freeze(Object.defineProperty({__proto__:null,GPE_MethodFunc:p},Symbol.toStringTag,{value:"Module"}));class h extends m{constructor(e){super("TS.CCBill.MethodFunc"),this.setPKVal(e)}get HisUAC(){const e=new I;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new _("Frm_Method","方法");return e.AddGroupAttr("基本设置"),e.AddTBStringPK(t.No,null,"编号",!0,!0,0,50,10),e.AddTBString(t.Name,null,"方法名",!0,!1,0,300,10),e.AddTBString(t.MethodID,null,"方法ID",!0,!0,0,300,10),e.AddTBString(t.GroupID,null,"分组ID",!1,!1,0,50,10),e.AddTBString(t.MethodModel,null,"方法模式",!1,!1,0,300,10),e.AddTBString(t.Tag1,null,"Tag1",!1,!1,0,300,10),e.AddTBString(t.FrmID,null,"表单ID",!1,!1,0,300,10),e.AddTBString(t.Icon,null,"图标",!0,!1,0,50,10,!0),e.AddTBString(t.Mark,null,"功能说明",!0,!1,0,900,10,!0),e.SetHelperAlert(t.Mark,"对于该功能的描述."),e.AddBoolean(t.IsList,!1,"是否显示在列表?",!0,!0),e.AddBoolean(t.IsMyBillToolBar,!1,"是否显示在单据/实体工具栏上",!0,!0,!0),e.AddGroupAttr("提示信息"),e.AddTBString("BtnDoneText","执行","执行按钮",!0,!1,0,100,10,!0),e.SetHelperAlert("BtnDoneText","执行按钮,默认为：执行"),e.AddTBString(t.WarningMsg,null,"执行警告信息",!0,!1,0,300,10,!0),e.AddTBString(t.MsgSuccess,null,"成功提示信息",!0,!1,0,300,10,!0),e.AddTBString(t.MsgErr,null,"失败提示信息",!0,!1,0,300,10,!0),e.AddTBInt(t.MethodDocTypeOfFunc,0,"内容类型?",!1,!1),e.AddTBString(t.Docs,null,"执行内容",!1,!1,0,5e3,10,!0),e.AddTBAtParas(),e.AddRM_DtlSearch("参数",new F,"FK_MapData","","","Name,KeyOfEn,DataType","icon-drop",!0,"&UIVisible=1&IsMove=true"),e.AddRM_GPE(new p,"icon-drop"),this._enMap=e,this._enMap}ZhuXiaoXueJi(){return"执行成功. ZhuXiaoXueJi "+this.Name}}const O=Object.freeze(Object.defineProperty({__proto__:null,MethodFunc:h},Symbol.toStringTag,{value:"Module"}));export{p as G,h as M,E as a,O as b};
