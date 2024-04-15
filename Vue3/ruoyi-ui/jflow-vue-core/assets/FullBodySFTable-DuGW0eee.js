var d=Object.defineProperty;var E=(e,r,t)=>r in e?d(e,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[r]=t;var m=(e,r,t)=>(E(e,typeof r!="symbol"?r+"":r,t),t);var a=(e,r,t)=>new Promise((n,s)=>{var l=o=>{try{p(t.next(o))}catch(i){s(i)}},u=o=>{try{p(t.throw(o))}catch(i){s(i)}},p=o=>o.done?n(o.value):Promise.resolve(o.value).then(l,u);p((t=t.apply(e,r)).next())});import{UAC as c}from"./UAC-BR8jbjer.js";import{f as y,M}from"./Map-CexQFNKc.js";import{EntityMyPK as X,EntitiesMyPK as f}from"./EntityMyPK-0N56e8Vg.js";import"./entry/index-BvUlg1FH-1713174065496.js";import"./vue-D_JyjWda.js";import"./antd-7b27jOKk.js";import"./Attrs-CvPMgDdJ.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-QDvYkfRq.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-BBjqhsU8.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-DvATCnSZ.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-CrU9U6J3.js";import"./EnMapExt-CVSC0tuD.js";import"./EntityNoName-ClodctWX.js";import"./Entities-DkC7Cymy.js";import"./BSEntity-R1GjI7o5.js";import"./Events-D9tOL1Ad.js";class W extends X{constructor(t){super("TS.MapExt.FullBodySFTable");m(this,"DescSrc",`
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
  `);t&&(this.MyPK=t)}get HisUAC(){const t=new c;return t.IsDelete=!1,t.IsUpdate=!0,t.IsInsert=!1,t}get EnMap(){const t=new M("Sys_MapExt","填充主表");return t.AddGroupAttr("填充主表"),t.AddMyPK(),y.AddAttrSFSearch(t,"Tag6","查询",1),this._enMap=t,this._enMap}beforeInsert(){return a(this,null,function*(){return Promise.resolve(!0)})}}class j extends f{get GetNewEntity(){return new FullData}constructor(){super()}}export{W as FullBodySFTable,j as FullDatas};
