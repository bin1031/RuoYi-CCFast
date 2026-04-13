import{ai as e}from"./wf-app-CAdl_I1Q.js";import{$m as t,XM as n,ZP as r,bF as i,cP as a,db as o,iP as s,rP as c}from"./mobile-app-CtoiDAbU.js";import{n as l}from"./MapAttrGener-DaGze3sH.js";var u=class extends s{get HisUAC(){let e=new i;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}constructor(e){super(`TS.Sys.Printer.PTDBSrcBill`),e&&(this.MyPK=e)}get EnMap(){let n=new a(`Sys_FrmPrintTemplateDBSrc`,`单据数据源`);return n.AddMyPK(),n.AddTBString(`FrmID`,null,`表单ID`,!1,!1,0,60,60),n.AddTBString(`FrmName`,null,`表单名称`,!1,!1,0,60,60),n.AddTBString(`FrmPrintTemplateID`,null,`模板ID`,!1,!1,0,60,60),n.AddTBString(`DBTypeID`,null,`数据源类型ID`,!1,!1,0,60,60),n.AddTBString(`DBTypeName`,null,`类型名称`,!1,!1,0,60,60),n.AddTBInt(`FrmRefPKModel`,0,`关联主键`,!1,!0),n.AddTBString(`FrmRefPKAttrKey`,null,`主键(宿主表的字段)`,!0,!0,0,60,60),n.AddTBString(`FrmRefPKAttrName`,null,`主键名称`,!0,!0,0,60,60),n.AddTBString(`RefFrmID`,null,`单据ID`,!0,!0,0,60,60),n.AddTBString(`RefFrmName`,null,`单据名称`,!0,!0,0,60,60),n.AddTBInt(`Idx`,0,`Idx`,!1,!1),n.AddTBAtParas(4e3),n.AddGroupAttr(`关系设置`),n.AddRM_GPE(new f,`icon-drop`),n.AddGroupAttr(`数据源结构`),n.AddRM_DtlSearch(`字段`,new l,``,``,``,`KeyOfEn,Name,MyDataType,UIBindKey,Enable,Visable,AtPara`,`icon-list`,!1,`&UIVisible=1&FK_MapData=@RefFrmID`),n.AddRM_DtlSearch(`从表`,new e,``,``,``,`Name,PTable`,`icon-list`,!1,`&FK_MapData=@RefFrmID`),n.AddRM_DtlSearch(`附件`,new t,``,``,``,`Name,NoOfObj`,`icon-drop`,!1,`&FK_MapData=@RefFrmID`),this._enMap=n,this._enMap}async beforeInsert(){return this.MyPK=n.GenerGUID(),Promise.resolve(!0)}},d=class extends c{get GetNewEntity(){return new u}constructor(){super()}},f=class extends o{constructor(){super(`GPE_PTDBSrcBill`),this.PageTitle=`单据/实体:关联宿主表`}async Init(){this.entity=new u,this.KeyOfEn=`FrmRefPKModel`,this.AddGroup(`A`,`关联关系`),this.Blank(`0`,`不需要关联`,this.Desc0),this.SelectItemsByList(`1`,`需要关联`,this.Desc1,!1,r.SQLOfToFieldKey(),`FrmRefPKAttrKey`,`FrmRefPKAttrName`)}AfterSave(e,t){}BtnClick(e,t,n){}Desc0=`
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