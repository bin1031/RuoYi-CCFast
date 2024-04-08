var d=Object.defineProperty;var E=(o,r,t)=>r in o?d(o,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[r]=t;var s=(o,r,t)=>(E(o,typeof r!="symbol"?r+"":r,t),t);var a=(o,r,t)=>new Promise((n,m)=>{var l=p=>{try{e(t.next(p))}catch(i){m(i)}},u=p=>{try{e(t.throw(p))}catch(i){m(i)}},e=p=>p.done?n(p.value):Promise.resolve(p.value).then(l,u);e((t=t.apply(o,r)).next())});import{UAC as c}from"./UAC-BKWMK1_Q.js";import{Map as y}from"./Map-CxAiKTAd.js";import{EntityMyPK as M,EntitiesMyPK as X}from"./EntityMyPK-DjObvKaj.js";import{b as f}from"./MapExt-B0932w4C.js";import"./entry/index-C7Nxf_nc-1712545174056.js";import"./vue-D_JyjWda.js";import"./antd-DOCjsV4W.js";import"./Attrs-DwYWfaos.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DLHOqlKk.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-CB2hVmIm.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-C9c3Ls-H.js";import"./RefMethod-DV_grMzs.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-fotiapvE.js";import"./EnMapExt-_2iDRNkm.js";import"./Entities-CWTuYybL.js";import"./MapAttr-By9RhnnK.js";import"./Events-D9tOL1Ad.js";import"./SFTable-5u9VD-RD.js";import"./EntityNoName-BQlRc5nK.js";import"./SFDBSrc-CDcY4riA.js";import"./BSEntity-CrY6xuqO.js";class Q extends M{constructor(t){super("TS.MapExt.FullBodySFTable");s(this,"DescSrc",`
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
  `);t&&(this.MyPK=t)}get HisUAC(){const t=new c;return t.IsDelete=!1,t.IsUpdate=!0,t.IsInsert=!1,t}get EnMap(){const t=new y("Sys_MapExt","填充主表");return t.AddGroupAttr("填充主表"),t.AddMyPK(),f.AddAttrSFSearch(t,"Tag6","查询",1),this._enMap=t,this._enMap}beforeInsert(){return a(this,null,function*(){return Promise.resolve(!0)})}}class V extends X{get GetNewEntity(){return new FullData}constructor(){super()}}export{Q as FullBodySFTable,V as FullDatas};
