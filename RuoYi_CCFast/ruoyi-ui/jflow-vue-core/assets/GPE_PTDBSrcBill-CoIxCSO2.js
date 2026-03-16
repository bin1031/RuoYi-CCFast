import{ai as e}from"./wf-app-BffwM3uj.js";import{SM as t,Wv as n,Zp as r,_j as i,bA as a,gj as o,nM as s,yj as c}from"./mobile-app-B7PGQM-Z.js";import{n as l}from"./MapAttrGener-Buxrwtxe.js";var u=class extends i{get HisUAC(){let e=new t;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}constructor(e){super(`TS.Sys.Printer.PTDBSrcBill`),e&&(this.MyPK=e)}get EnMap(){let t=new c(`Sys_FrmPrintTemplateDBSrc`,`单据数据源`);return t.AddMyPK(),t.AddTBString(`FrmID`,null,`表单ID`,!1,!1,0,60,60),t.AddTBString(`FrmName`,null,`表单名称`,!1,!1,0,60,60),t.AddTBString(`FrmPrintTemplateID`,null,`模板ID`,!1,!1,0,60,60),t.AddTBString(`DBTypeID`,null,`数据源类型ID`,!1,!1,0,60,60),t.AddTBString(`DBTypeName`,null,`类型名称`,!1,!1,0,60,60),t.AddTBInt(`FrmRefPKModel`,0,`关联主键`,!1,!0),t.AddTBString(`FrmRefPKAttrKey`,null,`主键(宿主表的字段)`,!0,!0,0,60,60),t.AddTBString(`FrmRefPKAttrName`,null,`主键名称`,!0,!0,0,60,60),t.AddTBString(`RefFrmID`,null,`单据ID`,!0,!0,0,60,60),t.AddTBString(`RefFrmName`,null,`单据名称`,!0,!0,0,60,60),t.AddTBInt(`Idx`,0,`Idx`,!1,!1),t.AddTBAtParas(4e3),t.AddGroupAttr(`关系设置`),t.AddRM_GPE(new f,`icon-drop`),t.AddGroupAttr(`数据源结构`),t.AddRM_DtlSearch(`字段`,new l,``,``,``,`KeyOfEn,Name,MyDataType,UIBindKey,Enable,Visable,AtPara`,`icon-list`,!1,`&UIVisible=1&FK_MapData=@RefFrmID`),t.AddRM_DtlSearch(`从表`,new e,``,``,``,`Name,PTable`,`icon-list`,!1,`&FK_MapData=@RefFrmID`),t.AddRM_DtlSearch(`附件`,new r,``,``,``,`Name,NoOfObj`,`icon-drop`,!1,`&FK_MapData=@RefFrmID`),this._enMap=t,this._enMap}async beforeInsert(){return this.MyPK=a.GenerGUID(),Promise.resolve(!0)}},d=class extends o{get GetNewEntity(){return new u}constructor(){super()}},f=class extends n{constructor(){super(`GPE_PTDBSrcBill`),this.PageTitle=`单据/实体:关联宿主表`}async Init(){this.entity=new u,this.KeyOfEn=`FrmRefPKModel`,this.AddGroup(`A`,`关联关系`),this.Blank(`0`,`不需要关联`,this.Desc0),this.SelectItemsByList(`1`,`需要关联`,this.Desc1,!1,s.SQLOfToFieldKey(),`FrmRefPKAttrKey`,`FrmRefPKAttrName`)}AfterSave(e,t){}BtnClick(e,t,n){}Desc0=`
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
  `;Desc1=`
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
  `};export{f as GPE_PTDBSrcBill,d as n,u as t};