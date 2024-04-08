var f=Object.defineProperty;var E=(o,r,t)=>r in o?f(o,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[r]=t;var l=(o,r,t)=>(E(o,typeof r!="symbol"?r+"":r,t),t);var n=(o,r,t)=>new Promise((s,a)=>{var u=p=>{try{i(t.next(p))}catch(m){a(m)}},d=p=>{try{i(t.throw(p))}catch(m){a(m)}},i=p=>p.done?s(p.value):Promise.resolve(p.value).then(u,d);i((t=t.apply(o,r)).next())});import{UAC as A}from"./UAC-BKWMK1_Q.js";import{Map as D}from"./Map-CxAiKTAd.js";import{EntityMyPK as M,EntitiesMyPK as c}from"./EntityMyPK-DjObvKaj.js";import{a as e}from"./MapExt-B0932w4C.js";import{FullDataDDLs as y}from"./FullDataDDL-BE-ACABF.js";import{GPE_FullDataBody as x}from"./GPE_FullDataBody-oav7BLpX.js";import{FullDtls as T}from"./FullDtl-BkXinM0o.js";import"./entry/index-C7Nxf_nc-1712545174056.js";import"./vue-D_JyjWda.js";import"./antd-DOCjsV4W.js";import"./Attrs-DwYWfaos.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DLHOqlKk.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-CB2hVmIm.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-C9c3Ls-H.js";import"./RefMethod-DV_grMzs.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-fotiapvE.js";import"./EnMapExt-_2iDRNkm.js";import"./Entities-CWTuYybL.js";import"./MapAttr-By9RhnnK.js";import"./Events-D9tOL1Ad.js";import"./SFTable-5u9VD-RD.js";import"./EntityNoName-BQlRc5nK.js";import"./SFDBSrc-CDcY4riA.js";import"./BSEntity-CrY6xuqO.js";import"./SFSearch-BvtQKBUt.js";import"./SFPara-CzwUGR3B.js";import"./SFColumn-DbKf-gyl.js";import"./SFColumnSln-BywGLc8o.js";import"./DBAccess-D6RZ6YH6.js";import"./FullBodySFTable-CjfDrLH7.js";import"./FullBodySelf-DVhh0WA5.js";import"./GloComm-goSrg7W5.js";import"./FrmTrack-C_wTi0jE.js";import"./PageBaseGroupEdit-DgcXJ_Ar.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";import"./PageBaseGroupNew-rA65ZHaj.js";class P extends M{constructor(t){super("TS.MapExt.FullData");l(this,"DescSrc",`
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
  `);t&&(this.MyPK=t)}get HisUAC(){const t=new A;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new D("Sys_MapExt","数据填充");return t.AddGroupAttr("填充主表"),t.AddMyPK(),t.AddTBString(e.FK_MapData,null,"表单ID",!0,!0,0,10,50,!1),t.AddTBString(e.ExtModel,null,"ExtModel",!0,!0,0,10,50,!1),t.AddTBString(e.ExtType,null,"ExtType",!0,!0,0,10,50,!1),t.AddTBString(e.AttrOfOper,null,"AttrOfOper",!0,!0,0,10,50,!1),t.AddTBString(e.AttrOfOper,null,"AttrOfOper",!0,!0,0,10,50,!1),t.AddGroupAttr("填充其他控件"),t.AddRM_GPE(new x,"icon-drop"),t.AddRM_DtlSearch("填充从表",new T,e.RefPKVal,"","","","icon-drop",!1,"&ExtType=FullDataDtl"),t.AddRM_DtlSearch("填充下拉框",new y,e.RefPKVal,"","","","icon-drop",!1,"&ExtType=FullDataDDL"),this._enMap=t,this._enMap}beforeInsert(){return n(this,null,function*(){return Promise.resolve(!0)})}}class Dt extends c{get GetNewEntity(){return new P}constructor(){super()}}export{P as FullData,Dt as FullDatas};
