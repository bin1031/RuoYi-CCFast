import{Fl as e}from"./wf-app-CAdl_I1Q.js";import{bF as t,cP as n,hD as r,iP as i,rP as a}from"./mobile-app-CtoiDAbU.js";import{FullAths as o}from"./FullAth-BzSLOfqc.js";import{FullDataDDLs as s}from"./FullDataDDL-B8W95Trc.js";import{FullDtls as c}from"./FullDtl-BZegcXNV.js";var l=class extends i{constructor(e){super(`TS.MapExt.FullData`),e&&(this.MyPK=e)}get HisUAC(){let e=new t;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){let t=new n(`Sys_MapExt`,`数据填充`);return t.AddGroupAttr(`填充主表`),t.AddMyPK(),t.AddTBString(r.FK_MapData,null,`表单ID`,!0,!0,0,10,50,!1),t.AddTBString(r.ExtModel,null,`ExtModel`,!0,!0,0,10,50,!1),t.AddTBString(r.ExtType,null,`ExtType`,!0,!0,0,10,50,!1),t.AddTBString(r.AttrOfOper,null,`AttrOfOper`,!0,!0,0,10,50,!1),t.AddTBString(r.AttrOfOper,null,`AttrOfOper`,!0,!0,0,10,50,!1),t.AddBoolean(`IsLoadFull`,!1,`加载页面时是否自动填充`,!0,!0),t.AddRM_GPE(new e,`icon-drop`,``,`填充主表`,`&MarkID=FullDataBody`),t.AddRM_DtlSearch(`填充从表`,new c,r.RefPKVal,``,``,``,`icon-drop`,!1,`&ExtType=FullDataDtl`),t.AddRM_DtlSearch(`填充下拉框`,new s,r.RefPKVal,``,``,``,`icon-drop`,!1,`&ExtType=FullDataDDL`),t.AddRM_DtlSearch(`填充附件`,new o,r.RefPKVal,``,``,``,`icon-drop`,!1,`&ExtType=FullDataAth`),t.AddTBAtParas(4e3),this._enMap=t,this._enMap}DescSrc=`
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
  `;async beforeInsert(){return Promise.resolve(!0)}},u=class extends a{get GetNewEntity(){return new l}constructor(){super()}};export{l as FullData,u as FullDatas};