var f=Object.defineProperty;var E=(o,r,t)=>r in o?f(o,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[r]=t;var l=(o,r,t)=>(E(o,typeof r!="symbol"?r+"":r,t),t);var n=(o,r,t)=>new Promise((s,a)=>{var u=p=>{try{i(t.next(p))}catch(m){a(m)}},d=p=>{try{i(t.throw(p))}catch(m){a(m)}},i=p=>p.done?s(p.value):Promise.resolve(p.value).then(u,d);i((t=t.apply(o,r)).next())});import{UAC as A}from"./UAC-CQQW0w-B.js";import{Map as D}from"./Map-B3DQZdLL.js";import{EntityMyPK as M,EntitiesMyPK as c}from"./EntityMyPK-mZ7_lwI_.js";import{a as e}from"./MapExt-lF73L-GZ.js";import{FullDataDDLs as y}from"./FullDataDDL-BQM9a-iI.js";import{GPE_FullDataBody as x}from"./GPE_FullDataBody-CthtfBZb.js";import{FullDtls as T}from"./FullDtl-BKRUIH4M.js";import"./entry/index-B8LV66Yq-1711106914228.js";import"./vue-DQhlw3Fp.js";import"./antd-bxgYqXvL.js";import"./Attrs-BA5LgYJz.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DAH1XG6G.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-BIkSBShB.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-DeGrIgTa.js";import"./RefMethod-pkK99_Sa.js";import"./Config-B_WBn3-T.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Cc8NRwXN.js";import"./EnMapExt-25wET449.js";import"./Entities-B_wY8bsy.js";import"./MapAttr-D95kUl-i.js";import"./Events-BFY56zvK.js";import"./SFTable-C-uGSGg9.js";import"./EntityNoName-BfU375Wb.js";import"./SFDBSrc-DogFmeGs.js";import"./BSEntity-NhA5yziU.js";import"./SFSearch-coAAFBhO.js";import"./SFPara-dxJ3dDc-.js";import"./SFColumn-CcV8L2Ii.js";import"./SFColumnSln-Bpwh2Vtj.js";import"./DBAccess-5fTp1u51.js";import"./FullBodySFTable-4g07g9D6.js";import"./FullBodySelf-EyccmYgW.js";import"./GloComm-W7B2VZs4.js";import"./FrmTrack-FrdbTF7t.js";import"./PageBaseGroupEdit-BS6iQcqG.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-VNcEBa-D.js";import"./Help-B-ydULcp.js";import"./PageBaseGroupNew-BOCbk3bG.js";class P extends M{constructor(t){super("TS.MapExt.FullData");l(this,"DescSrc",`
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
