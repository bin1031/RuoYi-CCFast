var h=Object.defineProperty;var E=(i,o,t)=>o in i?h(i,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[o]=t;var s=(i,o,t)=>(E(i,typeof o!="symbol"?o+"":o,t),t);var l=(i,o,t)=>new Promise((n,e)=>{var m=r=>{try{p(t.next(r))}catch(a){e(a)}},N=r=>{try{p(t.throw(r))}catch(a){e(a)}},p=r=>r.done?n(r.value):Promise.resolve(r.value).then(m,N);p((t=t.apply(i,o)).next())});import{f as c,e as D}from"./Map-DaJJGl-W.js";import{MENoNameP0 as P}from"./MENoNameP0-B9roAwvC.js";import{GloComm as S}from"./GloComm-DbmZApo7.js";import{PageBaseGroupEdit as u}from"./PageBaseGroupEdit-Bitqs7Cb.js";import{GPNReturnObj as A,GPNReturnType as g}from"./PageBaseGroupNew-C1f2Dqas.js";import"./Attrs-B3EJItRE.js";import"./EnumLab-ouq2Z18k.js";import"./entry/index-BSHCvnYS-1715227668914.js";import"./vue-BELWaG5H.js";import"./antd-CNeq-Lum.js";import"./Attr-5-n6SgZE.js";import"./Config-DX-PNn_l.js";import"./UAC-BLq0l7mQ.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-BCt6vpgE.js";import"./EnMapExt-DiN_7kQJ.js";import"./EntityMyPK-CjrjYcEL.js";import"./Entities-CcpKESzn.js";import"./EntityNoName-0NWMTgM7.js";import"./BSEntity-BjZ0MsOq.js";import"./Events-D9tOL1Ad.js";import"./FrmTrack-BN2ze9dg.js";import"./DBAccess-Doz6vvk5.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-BJaEdL3h.js";import"./Help-B-ydULcp.js";class X extends u{constructor(){super("GPE_PageLoadFullDDL");s(this,"Desc0",`
 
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
