var f=Object.defineProperty;var E=(o,r,t)=>r in o?f(o,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[r]=t;var l=(o,r,t)=>(E(o,typeof r!="symbol"?r+"":r,t),t);var n=(o,r,t)=>new Promise((s,a)=>{var u=e=>{try{i(t.next(e))}catch(m){a(m)}},d=e=>{try{i(t.throw(e))}catch(m){a(m)}},i=e=>e.done?s(e.value):Promise.resolve(e.value).then(u,d);i((t=t.apply(o,r)).next())});import{UAC as A}from"./UAC-CJnUDkUl.js";import{Map as D}from"./Map-CLwG4W0y.js";import{EntityMyPK as M,EntitiesMyPK as c}from"./EntityMyPK-BnqUziEV.js";import{a as p}from"./MapExt-DHy7bX1T.js";import{FullDataDDLs as y}from"./FullDataDDL-AWFQ1CdT.js";import{GPE_FullDataBody as x}from"./GPE_FullDataBody-B-zon41-.js";import{FullDtls as T}from"./FullDtl-B7wFlLN6.js";import"./entry/index-BPOj_xeY-1710129341684.js";import"./vue-B0MSvQD-.js";import"./antd-VpienqVS.js";import"./Attrs-dcm49MEw.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-C5GXGwio.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-8n-EjYlj.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-pupUsr-v.js";import"./RefMethod-CMdZNb9i.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-CR_tcwpR.js";import"./EnMapExt-MUEw1q_z.js";import"./Entities-DavnJT3l.js";import"./MapAttr-BjRgq8GX.js";import"./Events-BFY56zvK.js";import"./SFTable-CcWQpMtW.js";import"./EntityNoName-EBlid65I.js";import"./SFDBSrc-iKD5cDmp.js";import"./BSEntity-BTZV6UXd.js";import"./SFSearch-CavArlbt.js";import"./SFPara-xlGi15uT.js";import"./SFColumn-BUl4MrBH.js";import"./SFColumnSln-D1cO317c.js";import"./DBAccess--t_dwML8.js";import"./FullBodySFTable-CJoXKGRE.js";import"./FullBodySelf-BocKS1sB.js";import"./GloComm-DfQApfOM.js";import"./FrmTrack-Dr9CQKlX.js";import"./PageBaseGroupEdit-B6J7GWKq.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-VNcEBa-D.js";import"./Help-B-ydULcp.js";import"./PageBaseGroupNew-CKe3hy1Y.js";class P extends M{constructor(t){super("TS.MapExt.FullData");l(this,"DescSrc",`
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
  `);t&&(this.MyPK=t)}get HisUAC(){const t=new A;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new D("Sys_MapExt","数据填充");return t.AddGroupAttr("填充主表"),t.AddMyPK(),t.AddTBString(p.FK_MapData,null,"表单ID",!0,!0,0,10,50,!1),t.AddTBString(p.ExtModel,null,"ExtModel",!0,!0,0,10,50,!1),t.AddTBString(p.ExtType,null,"ExtType",!0,!0,0,10,50,!1),t.AddTBString(p.AttrOfOper,null,"AttrOfOper",!0,!0,0,10,50,!1),t.AddTBString(p.AttrOfOper,null,"AttrOfOper",!0,!0,0,10,50,!1),t.AddGroupAttr("填充其他控件"),t.AddRM_GPE(new x,"icon-drop"),t.AddRM_DtlSearch("填充从表",new T,p.RefPKVal,"","","","icon-drop",!1,"&ExtType=FullDataDtl"),t.AddRM_DtlSearch("填充下拉框",new y,p.RefPKVal,"","","","icon-drop",!1,"&ExtType=FullDataDDL"),this._enMap=t,this._enMap}beforeInsert(){return n(this,null,function*(){return Promise.resolve(!0)})}}class At extends c{get GetNewEntity(){return new P}constructor(){super()}}export{P as FullData,At as FullDatas};
