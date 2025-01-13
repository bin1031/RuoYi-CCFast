var h=Object.defineProperty;var E=(e,o,t)=>o in e?h(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var s=(e,o,t)=>E(e,typeof o!="symbol"?o+"":o,t);var l=(e,o,t)=>new Promise((n,i)=>{var r=a=>{try{m(t.next(a))}catch(p){i(p)}},N=a=>{try{m(t.throw(a))}catch(p){i(p)}},m=a=>a.done?n(a.value):Promise.resolve(a.value).then(r,N);m((t=t.apply(e,o)).next())});import{b as c,a as D}from"./MapExt-CWPuAlLF.js";import{MENoNameP0 as P}from"./MENoNameP0-DmHzywiL.js";import{GloComm as S}from"./GloComm-CLviCZho.js";import{PageBaseGroupEdit as u}from"./PageBaseGroupEdit-CL6NnNHz.js";import{G as A,l as g}from"./entry/index-C_RM7np7-1736749489674.js";import"./MapAttr-DpxWWG8_.js";import"./Events-D9tOL1Ad.js";import"./vue-CFLg8W-6.js";import"./antd-Bx0gJLvA.js";import"./SFTable-CVRf2lVj.js";import"./SFDBSrc-EUpGZjhG.js";import"./FrmTrack-Drld-fOL.js";import"./DBAccess-09yUeO86.js";import"./SFPara-BpQKt-U1.js";import"./SFColumn-379yQWjj.js";import"./GloDBSrcHelper-BTToeB0W.js";import"./Help-D0bDMZWg.js";class U extends u{constructor(){super("GPE_PageLoadFullDDL");s(this,"Desc0",`
 
  #### 帮助
   - 不设置(默认)：不对主表数据进行填充。
   - 设置下拉框填充：返回一个数据源用来填充下拉框，该行里必须有No,Name两个字段 No就是下拉框的值，Name就是下拉框的标签。
  
  `);s(this,"Desc1",`
  #### 帮助
   - 填充下拉框的SQL。
   - 返回一个数据源用来填充下拉框，该行里必须有No,Name两个字段 No就是下拉框的值，Name就是下拉框的标签。
   - 实例(选择的人员的角色下拉框)： SELECT B.FK_Station AS No, A.Name FROM Port_Station A, Port_DeptEmpStation B WHERE B.FK_Emp='@Key' AND B.Station=A.No
   - @Key 系统约定的选择的编号。
  `);this.PageTitle="装载填充"}Init(){return l(this,null,function*(){this.entity=new c,this.KeyOfEn=D.DoWay,this.Btns=[{pageNo:"2",list:["字典维护"]}],yield this.entity.InitDataForMapAttr("PageLoadFullDDL",this.GetRequestVal("PKVal"),"0"),this.AddGroup("A","装载填充"),this.Blank("0","不设置(默认)",this.Desc0),this.SingleTBSQL("1","自定义填充",D.Doc,this.Desc1),this.AddEntity("2","绑定字典填充",new P,this.Desc1)})}BtnClick(t,n,i){if(i=="字典维护"){const r=S.UrlSearch("TS.FrmUI.SFTable");return new A(g.OpenUrlByDrawer75,r)}}AfterSave(t){}}export{U as GPE_PageLoadFullDDL};
