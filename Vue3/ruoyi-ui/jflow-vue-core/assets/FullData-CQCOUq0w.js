var f=Object.defineProperty;var E=(e,r,t)=>r in e?f(e,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[r]=t;var l=(e,r,t)=>(E(e,typeof r!="symbol"?r+"":r,t),t);var n=(e,r,t)=>new Promise((s,a)=>{var u=o=>{try{i(t.next(o))}catch(m){a(m)}},d=o=>{try{i(t.throw(o))}catch(m){a(m)}},i=o=>o.done?s(o.value):Promise.resolve(o.value).then(u,d);i((t=t.apply(e,r)).next())});import{UAC as A}from"./UAC-VFI77870.js";import{e as p,M as D}from"./Map-CV7g1c7m.js";import{EntityMyPK as M,EntitiesMyPK as c}from"./EntityMyPK-CRo-VxAb.js";import{FullDataDDLs as y}from"./FullDataDDL-Bzo7NjKD.js";import{GPE_FullDataBody as x}from"./GPE_FullDataBody-BNEWatVk.js";import{FullDtls as T}from"./FullDtl-CjAODN_8.js";import"./entry/index-DYiKYbb9-1712995621163.js";import"./vue-D_JyjWda.js";import"./antd-BpIQzwDt.js";import"./Attrs-BJGdUTzy.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-Co6YmCWq.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-D34y_6Wk.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-BTQWhsy5.js";import"./Attr-DcpvuTNZ.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D_U-k6Wz.js";import"./EnMapExt-CZrMjlo3.js";import"./EntityNoName-BwMautX2.js";import"./Entities-Cvq59Y9g.js";import"./BSEntity-DPXERJ0s.js";import"./Events-D9tOL1Ad.js";import"./SFSearch-5am1q5YS.js";import"./SFPara-D2DT2QbK.js";import"./SFColumn-Ca1jcycO.js";import"./SFColumnSln-DYCe4VRz.js";import"./DBAccess-CKvFHTuI.js";import"./FullBodySFTable-Cm0zjFnT.js";import"./FullBodySelf-DTnMCQbR.js";import"./GloComm-Bf03pjTs.js";import"./FrmTrack-Crc_RKAG.js";import"./PageBaseGroupEdit-DMFJHAQk.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";import"./PageBaseGroupNew-C_RT4dOi.js";class P extends M{constructor(t){super("TS.MapExt.FullData");l(this,"DescSrc",`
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
  `);t&&(this.MyPK=t)}get HisUAC(){const t=new A;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new D("Sys_MapExt","数据填充");return t.AddGroupAttr("填充主表"),t.AddMyPK(),t.AddTBString(p.FK_MapData,null,"表单ID",!0,!0,0,10,50,!1),t.AddTBString(p.ExtModel,null,"ExtModel",!0,!0,0,10,50,!1),t.AddTBString(p.ExtType,null,"ExtType",!0,!0,0,10,50,!1),t.AddTBString(p.AttrOfOper,null,"AttrOfOper",!0,!0,0,10,50,!1),t.AddTBString(p.AttrOfOper,null,"AttrOfOper",!0,!0,0,10,50,!1),t.AddGroupAttr("填充其他控件"),t.AddRM_GPE(new x,"icon-drop"),t.AddRM_DtlSearch("填充从表",new T,p.RefPKVal,"","","","icon-drop",!1,"&ExtType=FullDataDtl"),t.AddRM_DtlSearch("填充下拉框",new y,p.RefPKVal,"","","","icon-drop",!1,"&ExtType=FullDataDDL"),this._enMap=t,this._enMap}beforeInsert(){return n(this,null,function*(){return Promise.resolve(!0)})}}class dt extends c{get GetNewEntity(){return new P}constructor(){super()}}export{P as FullData,dt as FullDatas};
