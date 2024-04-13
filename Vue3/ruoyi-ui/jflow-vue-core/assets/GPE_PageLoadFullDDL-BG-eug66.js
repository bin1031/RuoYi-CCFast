var h=Object.defineProperty;var E=(i,o,t)=>o in i?h(i,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[o]=t;var s=(i,o,t)=>(E(i,typeof o!="symbol"?o+"":o,t),t);var l=(i,o,t)=>new Promise((n,e)=>{var m=r=>{try{p(t.next(r))}catch(a){e(a)}},N=r=>{try{p(t.throw(r))}catch(a){e(a)}},p=r=>r.done?n(r.value):Promise.resolve(r.value).then(m,N);p((t=t.apply(i,o)).next())});import{f as c,e as D}from"./Map-CV7g1c7m.js";import{MENoNameP0 as P}from"./MENoNameP0-D66n6ev_.js";import{GloComm as S}from"./GloComm-Bf03pjTs.js";import{PageBaseGroupEdit as u}from"./PageBaseGroupEdit-DMFJHAQk.js";import{GPNReturnObj as A,GPNReturnType as g}from"./PageBaseGroupNew-C_RT4dOi.js";import"./Attrs-BJGdUTzy.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-Co6YmCWq.js";import"./entry/index-DYiKYbb9-1712995621163.js";import"./vue-D_JyjWda.js";import"./antd-BpIQzwDt.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-D34y_6Wk.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-BTQWhsy5.js";import"./Attr-DcpvuTNZ.js";import"./Config-DX-PNn_l.js";import"./UAC-VFI77870.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D_U-k6Wz.js";import"./EnMapExt-CZrMjlo3.js";import"./EntityMyPK-CRo-VxAb.js";import"./Entities-Cvq59Y9g.js";import"./EntityNoName-BwMautX2.js";import"./BSEntity-DPXERJ0s.js";import"./Events-D9tOL1Ad.js";import"./FrmTrack-Crc_RKAG.js";import"./DBAccess-CKvFHTuI.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";class it extends u{constructor(){super("GPE_PageLoadFullDDL");s(this,"Desc0",`
 
  #### 帮助
   - 不设置(默认)：不对主表数据进行填充。
   - 设置下拉框填充：返回一个数据源用来填充下拉框，该行里必须有No,Name两个字段 No就是下拉框的值，Name就是下拉框的标签。
  
  `);s(this,"Desc1",`
  #### 帮助
   - 填充下拉框的SQL。
   - 返回一个数据源用来填充下拉框，该行里必须有No,Name两个字段 No就是下拉框的值，Name就是下拉框的标签。
   - 实例(选择的人员的角色下拉框)： SELECT B.FK_Station AS No, A.Name FROM Port_Station A, Port_DeptEmpStation B WHERE B.FK_Emp='@Key' AND B.Station=A.No
   - @Key 系统约定的选择的编号。
  `);this.PageTitle="装载填充"}Init(){return l(this,null,function*(){this.entity=new c,this.KeyOfEn=D.DoWay,this.Btns=[{pageNo:"2",list:["字典维护"]}],yield this.entity.InitDataForMapAttr("PageLoadFullDDL",this.GetRequestVal("PKVal"),"0"),this.AddGroup("A","装载填充"),this.Blank("0","不设置(默认)",this.Desc0),this.SingleTBSQL("1","自定义填充",D.Doc,this.Desc1),this.AddEntity("2","绑定字典填充",new P,this.Desc1)})}BtnClick(t,n,e){if(e=="字典维护"){const m=S.UrlSearch("TS.FrmUI.SFTable");return new A(g.OpenUrlByDrawer75,m)}}AfterSave(t){}}export{it as GPE_PageLoadFullDDL};
