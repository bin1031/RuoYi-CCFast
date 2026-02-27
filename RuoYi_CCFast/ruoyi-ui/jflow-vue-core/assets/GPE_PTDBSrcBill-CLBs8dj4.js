var p=Object.defineProperty;var D=(r,e,t)=>e in r?p(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var d=(r,e,t)=>D(r,typeof e!="symbol"?e+"":e,t);var o=(r,e,t)=>new Promise((s,l)=>{var m=a=>{try{n(t.next(a))}catch(i){l(i)}},u=a=>{try{n(t.throw(a))}catch(i){l(i)}},n=a=>a.done?s(a.value):Promise.resolve(a.value).then(m,u);n((t=t.apply(r,e)).next())});import{o as A,U as B,h as P,D as S,n as T,y}from"./entry/index-D1KiW6Ye-1772173619516.js";import{MapAttrGeners as I}from"./MapAttrGener-CWbVUpua.js";import{MapDtlExts as M}from"./MapDtlExt-BU21jZbY.js";import{FrmAttachmentExts as g}from"./FrmAttachmentExt-DRpZulpd.js";import{PageBaseGroupEdit as F}from"./PageBaseGroupEdit-XA5NiGIs.js";class c extends A{get HisUAC(){const e=new B;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}constructor(e){super("TS.Sys.Printer.PTDBSrcBill"),e&&(this.MyPK=e)}get EnMap(){const e=new P("Sys_FrmPrintTemplateDBSrc","单据数据源");return e.AddMyPK(),e.AddTBString("FrmID",null,"表单ID",!1,!1,0,60,60),e.AddTBString("FrmName",null,"表单名称",!1,!1,0,60,60),e.AddTBString("FrmPrintTemplateID",null,"模板ID",!1,!1,0,60,60),e.AddTBString("DBTypeID",null,"数据源类型ID",!1,!1,0,60,60),e.AddTBString("DBTypeName",null,"类型名称",!1,!1,0,60,60),e.AddTBInt("FrmRefPKModel",0,"关联主键",!1,!0),e.AddTBString("FrmRefPKAttrKey",null,"主键(宿主表的字段)",!0,!0,0,60,60),e.AddTBString("FrmRefPKAttrName",null,"主键名称",!0,!0,0,60,60),e.AddTBString("RefFrmID",null,"单据ID",!0,!0,0,60,60),e.AddTBString("RefFrmName",null,"单据名称",!0,!0,0,60,60),e.AddTBInt("Idx",0,"Idx",!1,!1),e.AddTBAtParas(4e3),e.AddGroupAttr("关系设置"),e.AddRM_GPE(new f,"icon-drop"),e.AddGroupAttr("数据源结构"),e.AddRM_DtlSearch("字段",new I,"","","","KeyOfEn,Name,MyDataType,UIBindKey,Enable,Visable,AtPara","icon-list",!1,"&UIVisible=1&FK_MapData=@RefFrmID"),e.AddRM_DtlSearch("从表",new M,"","","","Name,PTable","icon-list",!1,"&FK_MapData=@RefFrmID"),e.AddRM_DtlSearch("附件",new g,"","","","Name,NoOfObj","icon-drop",!1,"&FK_MapData=@RefFrmID"),this._enMap=e,this._enMap}beforeInsert(){return o(this,null,function*(){return this.MyPK=S.GenerGUID(),Promise.resolve(!0)})}}class _ extends T{get GetNewEntity(){return new c}constructor(){super()}}const N=Object.freeze(Object.defineProperty({__proto__:null,PTDBSrcBill:c,PTDBSrcBills:_},Symbol.toStringTag,{value:"Module"}));class f extends F{constructor(){super("GPE_PTDBSrcBill");d(this,"Desc0",`
  #### 不需要关联
  - **定义**：打印模板直接使用数据源的数据，不关联宿主表
  - **适用场景**：
    - 数据源是单据或实体，但不需要关联宿主表
    - 打印模板只需要使用数据源本身的数据
    - 数据源已经包含了所有需要打印的信息
  - **注意事项**：
    - 选择此模式后，打印模板只使用数据源的数据
    - 不会从宿主表中获取额外信息
    - 适用于数据源数据完整的场景
  `);d(this,"Desc1",`
  #### 需要关联
  - **定义**：打印模板需要关联宿主表，通过指定字段关联到宿主表获取额外数据
  - **配置方式**：
    1. 选择"需要关联"选项
    2. 从字段列表中选择关联字段（该字段用于关联到宿主表）
    3. 打印时系统会根据关联字段关联到宿主表获取数据
  - **适用场景**：
    - 打印单据时需要关联到主单据获取主单据信息
    - 打印实体时需要关联到宿主表获取宿主表信息
    - 需要从关联表中获取额外的打印数据
  - **注意事项**：
    - 关联字段必须是数据源中的字段
    - 关联字段的值必须与宿主表的主键匹配
    - 如果关联字段为空或找不到匹配记录，关联会失败
  - **示例**：
    - 打印子单据时，通过主单据编号字段关联到主单据，获取主单据的客户信息、订单信息等
    - 打印实体数据时，通过实体编号字段关联到宿主表，获取宿主表的详细信息
  `);this.PageTitle="单据/实体:关联宿主表"}Init(){return o(this,null,function*(){this.entity=new c,this.KeyOfEn="FrmRefPKModel",this.AddGroup("A","关联关系"),this.Blank("0","不需要关联",this.Desc0),this.SelectItemsByList("1","需要关联",this.Desc1,!1,y.SQLOfToFieldKey(),"FrmRefPKAttrKey","FrmRefPKAttrName")})}AfterSave(t,s){}BtnClick(t,s,l){}}const w=Object.freeze(Object.defineProperty({__proto__:null,GPE_PTDBSrcBill:f},Symbol.toStringTag,{value:"Module"}));export{w as G,N as P};
