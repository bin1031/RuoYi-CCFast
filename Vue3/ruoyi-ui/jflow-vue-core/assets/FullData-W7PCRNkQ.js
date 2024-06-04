var A=Object.defineProperty;var f=(e,r,t)=>r in e?A(e,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[r]=t;var n=(e,r,t)=>(f(e,typeof r!="symbol"?r+"":r,t),t);var u=(e,r,t)=>new Promise((i,s)=>{var d=l=>{try{o(t.next(l))}catch(p){s(p)}},m=l=>{try{o(t.throw(l))}catch(p){s(p)}},o=l=>l.done?i(l.value):Promise.resolve(l.value).then(d,m);o((t=t.apply(e,r)).next())});import{r as E,aT as a,v as D,U as c,q as M}from"./entry/index-DWGGoYRS-1717460562400.js";import{FullDataDDLs as y}from"./FullDataDDL-TXPlGUkQ.js";import{GPE_FullDataBody as T}from"./GPE_FullDataBody-BmRDBpBA.js";import{FullDtls as x}from"./FullDtl-DVP3qcfP.js";import{FullAths as F}from"./FullAth-D8Quzo9W.js";import"./vue-BELWaG5H.js";import"./antd-CAq2h-hM.js";import"./SFSearch-B61JCtkI.js";import"./SFPara-KV530Lr7.js";import"./SFColumn-qej-JGt9.js";import"./SFColumnSln-BXJZ7QEE.js";import"./DBAccess-Ddd0_14Y.js";import"./FullBodySFTable-CGhgDYTr.js";import"./FullBodySelf-672Pb5Ie.js";import"./GloComm-B8Kshjnl.js";import"./FrmTrack-mZPJJXjQ.js";import"./PageBaseGroupEdit-CpQYhv2v.js";import"./Help-B-ydULcp.js";class P extends E{constructor(t){super("TS.MapExt.FullData");n(this,"DescSrc",`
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
  `);t&&(this.MyPK=t)}get HisUAC(){const t=new c;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new M("Sys_MapExt","数据填充");return t.AddGroupAttr("填充主表"),t.AddMyPK(),t.AddTBString(a.FK_MapData,null,"表单ID",!0,!0,0,10,50,!1),t.AddTBString(a.ExtModel,null,"ExtModel",!0,!0,0,10,50,!1),t.AddTBString(a.ExtType,null,"ExtType",!0,!0,0,10,50,!1),t.AddTBString(a.AttrOfOper,null,"AttrOfOper",!0,!0,0,10,50,!1),t.AddTBString(a.AttrOfOper,null,"AttrOfOper",!0,!0,0,10,50,!1),t.AddGroupAttr("填充其他控件"),t.AddRM_GPE(new T,"icon-drop"),t.AddRM_DtlSearch("填充从表",new x,a.RefPKVal,"","","","icon-drop",!1,"&ExtType=FullDataDtl"),t.AddRM_DtlSearch("填充下拉框",new y,a.RefPKVal,"","","","icon-drop",!1,"&ExtType=FullDataDDL"),t.AddRM_DtlSearch("填充附件",new F,a.RefPKVal,"","","","icon-drop",!1,"&ExtType=FullDataAth"),this._enMap=t,this._enMap}beforeInsert(){return u(this,null,function*(){return Promise.resolve(!0)})}}class q extends D{get GetNewEntity(){return new P}constructor(){super()}}export{P as FullData,q as FullDatas};
