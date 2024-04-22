var f=Object.defineProperty;var A=(e,r,t)=>r in e?f(e,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[r]=t;var m=(e,r,t)=>(A(e,typeof r!="symbol"?r+"":r,t),t);var n=(e,r,t)=>new Promise((s,a)=>{var u=p=>{try{i(t.next(p))}catch(l){a(l)}},d=p=>{try{i(t.throw(p))}catch(l){a(l)}},i=p=>p.done?s(p.value):Promise.resolve(p.value).then(u,d);i((t=t.apply(e,r)).next())});import{UAC as E}from"./UAC-Bf0Kp6Qe.js";import{e as o,M as D}from"./Map-DTegMGFL.js";import{EntityMyPK as M,EntitiesMyPK as c}from"./EntityMyPK-CpIVflHZ.js";import{FullDataDDLs as y}from"./FullDataDDL-Zj7bPMhE.js";import{GPE_FullDataBody as x}from"./GPE_FullDataBody-CqzQVgHR.js";import{FullDtls as T}from"./FullDtl-BJI_sDZc.js";import{FullAths as F}from"./FullAth-CyTO8l6C.js";import"./entry/index-Cd3mirsX-1713775451301.js";import"./vue-D_JyjWda.js";import"./antd-C_yzycpo.js";import"./Attrs-DIeNkkQx.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-DaPlIJbU.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D18E1nqa.js";import"./EnMapExt-BqT6MgMp.js";import"./EntityNoName-VgCDnIhS.js";import"./Entities-CpXplQzw.js";import"./BSEntity-CuNDulLz.js";import"./Events-D9tOL1Ad.js";import"./SFSearch-BHcYeF2Y.js";import"./SFPara-_gCwZVTM.js";import"./SFColumn-CNrNJvG_.js";import"./SFColumnSln-jnsypIHZ.js";import"./DBAccess-DA3mfcIE.js";import"./FullBodySFTable-BPwZZoJM.js";import"./FullBodySelf-perhKMzk.js";import"./GloComm-DQKIee4q.js";import"./FrmTrack-Dgf7qntE.js";import"./PageBaseGroupEdit-CI9JuRQD.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";import"./PageBaseGroupNew-C98cbsB7.js";class P extends M{constructor(t){super("TS.MapExt.FullData");m(this,"DescSrc",`
  #### 定义
  - 用户对控件进行操作的时候，比如: pop弹窗选择一个值, 是一个单据编号，人员编号，根据这个值获取数据填充其它数据控件的行为，我们称为落值填充.
  - 数据来源: Pop弹窗返回值、文本框自动完成、下拉框联动.
  #### 应用场景
  - 我们做一个档案系统, 在文本框输入一个人员编号,这里可以使用文本框自动完成.
  - 输入完成后，根据文本框的人员编号，获取该人员的地址，电话，邮件(主表信息), 他拥有的角色(主表下拉框信息) 以及教育经历(从表数据)
  - 填充到表单中去，完成用户的操作.
  #### 可填充的数据
  - 主表数据,比如:电话，邮件，地址.
  - 从表数据,比如:教育经历.
  - 下拉框内容,比如:人员拥有的角色集合(用下拉框展现)
  #### 配置说明
   - 填一个数据源返回的数据是一行多列，列的名字与主表字段对应，就会实现数据的自动填充.
   - 数据源必须有 @Key 参数，该值是传递来的数据.
   - 比如：SELECT Tel as DianHua, Email, Addr FROM Port_Emp WHERE No='@Key'
   - 如果配置的是url, 配置内容为: http://118.11.1.1/XXX/XX.do    
   - 系统解析为:http://118.11.1.1/XXX/XX.do?Key=zhangsan
   - 如果是函数: 请输入函数名称, 比如: GetEmpInfo()
  `);t&&(this.MyPK=t)}get HisUAC(){const t=new E;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new D("Sys_MapExt","数据填充");return t.AddGroupAttr("填充主表"),t.AddMyPK(),t.AddTBString(o.FK_MapData,null,"表单ID",!0,!0,0,10,50,!1),t.AddTBString(o.ExtModel,null,"ExtModel",!0,!0,0,10,50,!1),t.AddTBString(o.ExtType,null,"ExtType",!0,!0,0,10,50,!1),t.AddTBString(o.AttrOfOper,null,"AttrOfOper",!0,!0,0,10,50,!1),t.AddTBString(o.AttrOfOper,null,"AttrOfOper",!0,!0,0,10,50,!1),t.AddGroupAttr("填充其他控件"),t.AddRM_GPE(new x,"icon-drop"),t.AddRM_DtlSearch("填充从表",new T,o.RefPKVal,"","","","icon-drop",!1,"&ExtType=FullDataDtl"),t.AddRM_DtlSearch("填充下拉框",new y,o.RefPKVal,"","","","icon-drop",!1,"&ExtType=FullDataDDL"),t.AddRM_DtlSearch("填充附件",new F,o.RefPKVal,"","","","icon-drop",!1,"&ExtType=FullDataAth"),this._enMap=t,this._enMap}beforeInsert(){return n(this,null,function*(){return Promise.resolve(!0)})}}class mt extends c{get GetNewEntity(){return new P}constructor(){super()}}export{P as FullData,mt as FullDatas};
