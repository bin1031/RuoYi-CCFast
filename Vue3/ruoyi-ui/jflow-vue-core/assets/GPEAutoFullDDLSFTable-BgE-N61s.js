var T=Object.defineProperty;var S=(r,t,e)=>t in r?T(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var s=(r,t,e)=>(S(r,typeof t!="symbol"?t+"":t,e),e);var p=(r,t,e)=>new Promise((n,u)=>{var m=a=>{try{i(e.next(a))}catch(l){u(l)}},E=a=>{try{i(e.throw(a))}catch(l){u(l)}},i=a=>a.done?n(a.value):Promise.resolve(a.value).then(m,E);i((e=e.apply(r,t)).next())});import{UAC as c}from"./UAC-BR8jbjer.js";import{e as o,S as d,M as D}from"./Map-CexQFNKc.js";import{EntityMyPK as g}from"./EntityMyPK-0N56e8Vg.js";import{D as y}from"./DataType-QDvYkfRq.js";import"./entry/index-BvUlg1FH-1713174065496.js";import"./vue-D_JyjWda.js";import"./antd-7b27jOKk.js";import"./Attrs-CvPMgDdJ.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-DvATCnSZ.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-BBjqhsU8.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-CrU9U6J3.js";import"./EnMapExt-CVSC0tuD.js";import"./EntityNoName-ClodctWX.js";import"./Entities-DkC7Cymy.js";import"./BSEntity-R1GjI7o5.js";import"./Events-D9tOL1Ad.js";class Q extends g{constructor(e){super("TS.MapExt.GPEAutoFullDDLSFTable");s(this,"HelpTag",` 
  #### resufull数据源说明
  - 点击保存按钮系统自动出现【数据源表达式】.
  - 比如数据源表达式:/get_BU_PDT/{accesstoken}/{BU}
  - 标识他需要二个参数,{accesstoken} 与  {BU} ， 这个{BU}就是我们的联动的 @Key, 就是当前下拉框的选中的值.
  - 在【参数格式】里我们输入:{BU}=@Key;{accesstoken}=@WebUser.Token
  - 说明: @WebUser.Token 是系统参数, @Key 是ccform约定的参数.
  #### SQL数据源说明
  - 点击保存按钮系统自动出现【数据源表达式】.
  - 比如数据源表达式:SELECT No,Name FROM Port_Emp WHERE Name='@Key'
  - 参数格式:就可以为空,必须要输入.
  - 比如数据源表达式:SELECT No,Name FROM Port_Emp WHERE Name='@BU'
  - 参数格式: @BU=@Key;
   `);s(this,"HelpTag1",` 
   #### 说明
   - 该字段只读
   - 当您选择一个字典的时候，点击保存该字典要获得数据的表达就会自动填充上来.
    `);s(this,"DescSearchtip",` 
  #### 说明
  - 显示在搜索文本框的背景文字.
  - 输入城市名称,比如:beijing,bj,进行搜索.
  - 人员的编号,名称,拼音,进行模糊搜索.
   `);s(this,"DescTag1",` 
   #### 说明
   - zhoupeng 补充
    `);s(this,"DescDoc",` 
  #### 说明
  - SQL格式为:
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL格式为:
  - /DataUser/Handler.ashx?xxx=sss 
  - 方法的格式为:
  - MyFunName
   `);e&&(this.MyPK=e)}get HisUAC(){const e=new c;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new D("Sys_MapExt","填充过滤");return e.GroupBarShowModel=1,e.AddGroupAttr("基本设置"),e.AddMyPK(),e.AddTBString(o.FK_MapData,null,"表单ID",!0,!0,0,50,200),e.AddTBString(o.ExtModel,null,"AutoFull",!1,!1,0,50,200),e.AddTBString(o.ExtType,null,"AutoFull",!1,!1,0,50,200),e.AddTBString(o.AttrOfOper,null,"当前字段",!0,!0,0,50,200),e.AddDDLSQL(o.Doc,null,"字典表","SELECT No,Name FROM Sys_SFTable WHERE No!='Blank' AND IsPara=0 ",!0),e.AddTBString(o.Tag1,null,"数据源表达式",!0,!0,0,50,200,!0,this.HelpTag1),e.AddTBString(o.Tag2,null,"WebApi主机",!0,!0,0,50,200,!0),e.AddTBStringDoc(o.Tag3,null,"设置信息",!0,!0,!0),this._enMap=e,this._enMap}beforeUpdate(){return p(this,null,function*(){if(y.IsNullOrEmpty(this.Doc)==!0)return Promise.resolve(!0);const e=new d;return e.No=this.Doc,(yield e.RetrieveFromDBSources())==0||(this.Tag1=e.SelectStatement,this.Tag2=e.ConnString),Promise.resolve(!0)})}}export{Q as GPEAutoFullDDLSFTable};
