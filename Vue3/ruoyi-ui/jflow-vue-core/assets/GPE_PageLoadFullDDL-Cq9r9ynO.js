var h=Object.defineProperty;var E=(i,o,t)=>o in i?h(i,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[o]=t;var s=(i,o,t)=>(E(i,typeof o!="symbol"?o+"":o,t),t);var l=(i,o,t)=>new Promise((n,e)=>{var m=r=>{try{p(t.next(r))}catch(a){e(a)}},N=r=>{try{p(t.throw(r))}catch(a){e(a)}},p=r=>r.done?n(r.value):Promise.resolve(r.value).then(m,N);p((t=t.apply(i,o)).next())});import{f as c,e as D}from"./Map-BDrNqjlo.js";import{MENoNameP0 as P}from"./MENoNameP0-DfWCCayY.js";import{GloComm as S}from"./GloComm-BXU11LA9.js";import{PageBaseGroupEdit as u}from"./PageBaseGroupEdit-vkv4zwhQ.js";import{GPNReturnObj as A,GPNReturnType as g}from"./PageBaseGroupNew-DgcZ1OfC.js";import"./Attrs-UKZio8KW.js";import"./EnumLab-DyYKi7wT.js";import"./entry/index-DAbfIRJ9-1713492720770.js";import"./vue-D_JyjWda.js";import"./antd-CCCkxUT9.js";import"./Attr-BZra1JAd.js";import"./Config-DX-PNn_l.js";import"./UAC-va2iRNfK.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-DBXeaxMM.js";import"./EnMapExt-CaGanTpk.js";import"./EntityMyPK-DUW6R2Dr.js";import"./Entities-uf4CcVER.js";import"./EntityNoName-BofygSJI.js";import"./BSEntity-PnMnp-tP.js";import"./Events-D9tOL1Ad.js";import"./FrmTrack-DAnEuqsK.js";import"./DBAccess-DZpKPA8k.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";class X extends u{constructor(){super("GPE_PageLoadFullDDL");s(this,"Desc0",`
 
  #### 帮助
   - 不设置(默认)：不对主表数据进行填充。
   - 设置下拉框填充：返回一个数据源用来填充下拉框，该行里必须有No,Name两个字段 No就是下拉框的值，Name就是下拉框的标签。
  
  `);s(this,"Desc1",`
  #### 帮助
   - 填充下拉框的SQL。
   - 返回一个数据源用来填充下拉框，该行里必须有No,Name两个字段 No就是下拉框的值，Name就是下拉框的标签。
   - 实例(选择的人员的角色下拉框)： SELECT B.FK_Station AS No, A.Name FROM Port_Station A, Port_DeptEmpStation B WHERE B.FK_Emp='@Key' AND B.Station=A.No
   - @Key 系统约定的选择的编号。
  `);this.PageTitle="装载填充"}Init(){return l(this,null,function*(){this.entity=new c,this.KeyOfEn=D.DoWay,this.Btns=[{pageNo:"2",list:["字典维护"]}],yield this.entity.InitDataForMapAttr("PageLoadFullDDL",this.GetRequestVal("PKVal"),"0"),this.AddGroup("A","装载填充"),this.Blank("0","不设置(默认)",this.Desc0),this.SingleTBSQL("1","自定义填充",D.Doc,this.Desc1),this.AddEntity("2","绑定字典填充",new P,this.Desc1)})}BtnClick(t,n,e){if(e=="字典维护"){const m=S.UrlSearch("TS.FrmUI.SFTable");return new A(g.OpenUrlByDrawer75,m)}}AfterSave(t){}}export{X as GPE_PageLoadFullDDL};
