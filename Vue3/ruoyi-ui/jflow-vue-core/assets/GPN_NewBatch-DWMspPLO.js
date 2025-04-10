var h=Object.defineProperty;var u=(i,r,t)=>r in i?h(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var n=(i,r,t)=>u(i,typeof r!="symbol"?r+"":r,t);var a=(i,r,t)=>new Promise((c,m)=>{var p=e=>{try{o(t.next(e))}catch(s){m(s)}},l=e=>{try{o(t.throw(e))}catch(s){m(s)}},o=e=>e.done?c(e.value):Promise.resolve(e.value).then(p,l);o((t=t.apply(i,r)).next())});import{P as B,W as N,G as x,l as G}from"./entry/index-niFhzabF-1744277898813.js";import{Y as I}from"./YSBatch-BCg4Ilb9.js";import{GloComm as S}from"./GloComm-3NvcMt8l.js";import f from"./Dev2InterfaceCCBill-CzLoch8h.js";import{b as P}from"./antd-HF0yLngh.js";import"./vue-B6GVRDGm.js";import"./Task-zdwzR8Aj.js";import"./GenerBill-DifOSvyU.js";import"./EntityWorkID-B0-ZKSk2.js";import"./YSOrg-C-COhZ0G.js";import"./DeptFrm-1X0UHtl9.js";import"./PageBaseTreeEns-CFotILei.js";import"./FrmSort-D-fZpplK.js";import"./FrmAdm-GZQpRUwg.js";import"./MapData-C_6m8Afq.js";import"./EnumLab-CsLi93T0.js";import"./FrmTrack--F-vegK8.js";import"./DBAccess-Dv5z3UlO.js";import"./SFTable-BA9xCvjQ.js";import"./SFDBSrc-rCl9rT39.js";import"./SFPara-CmRN4ALl.js";import"./SFColumn-DemJ3GQj.js";import"./MapAttr-FqAuWpwa.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-CD3_17zK.js";class L extends B{constructor(){super("GPN_NewBatch");n(this,"Imp",`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `);n(this,"ImpExcel",`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 . 完善测试该方法.

  `);this.PageTitle="新建批次号",this.ForEntityClassID="TS.YS.YSBatch"}Init(){return a(this,null,function*(){if(N.IsAdmin==!1){P.error("err@您好:"+N.Name+",非管理员用户不能查看.");return}this.AddGroup("A","创建申报任务"),this.TextBox2_NameNo("BatchNoName","输入批次ID与名称",this.HelpUn,"","任务编号","任务名称","")})}GenerSorts(){return a(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,c,m,p,l){return a(this,null,function*(){const o=new I;if(o.No=p,o.Name=m,(yield o.IsExits())==!0){alert("批次号已经存在.");return}yield o.Insert(),f.WriteTrack("YS_Batch",o.No,"创建批次任务.");const e=S.UrlEn("TS.YS.YSBatch",o.No);return new x(G.GoToUrl,e)})}}export{L as GPN_NewBatch};
