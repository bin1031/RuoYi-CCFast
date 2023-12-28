var E=Object.defineProperty;var f=(e,r,t)=>r in e?E(e,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[r]=t;var n=(e,r,t)=>(f(e,typeof r!="symbol"?r+"":r,t),t);var u=(e,r,t)=>new Promise((i,s)=>{var d=a=>{try{o(t.next(a))}catch(l){s(l)}},m=a=>{try{o(t.throw(a))}catch(l){s(l)}},o=a=>a.done?i(a.value):Promise.resolve(a.value).then(d,m);o((t=t.apply(e,r)).next())});import{d3 as A,d4 as D,as as M,cL as c}from"./index-68beeb37.js";import{M as p}from"./MapExt-1de51b77.js";import{FullDataDDLs as y}from"./FullDataDDL-0c8372b6.js";import{GPE_FullDataBody as x}from"./GPE_FullDataBody-0f5febc3.js";import{FullDtls as T}from"./FullDtl-50855a92.js";import"./MapAttr-b9cf931d.js";import"./Events-141c34ea.js";import"./SFTable-39daafd0.js";import"./SFDBSrc-b5a81cac.js";import"./BSEntity-04e1e554.js";import"./SFSearch-02cc407e.js";import"./SFPara-c277d3d4.js";import"./SFColumn-b1e22243.js";import"./SFColumnSln-4b9f5e1c.js";import"./FullBodySFTable-363405e4.js";import"./FullBodySelf-1699ca64.js";import"./GloComm-98065291.js";import"./FrmTrack-e5ed3376.js";import"./PageBaseGroupEdit-287607fe.js";class S extends A{constructor(t){super("TS.MapExt.FullData");n(this,"DescSrc",`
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
  `);t&&(this.MyPK=t)}get HisUAC(){const t=new M;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new c("Sys_MapExt","数据填充");return t.AddGroupAttr("填充主表"),t.AddMyPK(),t.AddTBString(p.FK_MapData,null,"表单ID",!0,!0,0,10,50,!1),t.AddTBString(p.ExtModel,null,"ExtModel",!0,!0,0,10,50,!1),t.AddTBString(p.ExtType,null,"ExtType",!0,!0,0,10,50,!1),t.AddTBString(p.AttrOfOper,null,"AttrOfOper",!0,!0,0,10,50,!1),t.AddTBString(p.AttrOfOper,null,"AttrOfOper",!0,!0,0,10,50,!1),t.AddGroupAttr("填充其他控件"),t.AddRM_GPE(new x,"icon-drop"),t.AddRM_DtlSearch("填充从表",new T,p.RefPKVal,"","","","icon-drop",!1,"&ExtType=FullDataDtl"),t.AddRM_DtlSearch("填充下拉框",new y,p.RefPKVal,"","","","icon-drop",!1,"&ExtType=FullDataDDL"),this._enMap=t,this._enMap}beforeInsert(){return u(this,null,function*(){return!0})}}class z extends D{get GetNewEntity(){return new S}constructor(){super()}}export{S as FullData,z as FullDatas};
