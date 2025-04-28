var h=Object.defineProperty;var u=(i,r,t)=>r in i?h(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var n=(i,r,t)=>u(i,typeof r!="symbol"?r+"":r,t);var p=(i,r,t)=>new Promise((c,m)=>{var a=e=>{try{o(t.next(e))}catch(s){m(s)}},l=e=>{try{o(t.throw(e))}catch(s){m(s)}},o=e=>e.done?c(e.value):Promise.resolve(e.value).then(a,l);o((t=t.apply(i,r)).next())});import{P as B,W as N,G as x,l as G}from"./entry/index-B5LEtuKi-1745719132088.js";import{Y as I}from"./YSBatch-8FP49YlA.js";import{GloComm as S}from"./GloComm-BKiGzs2a.js";import f from"./Dev2InterfaceCCBill-CL3gss4J.js";import{b as P}from"./antd-Dk_xkhQn.js";import"./vue-DLQVkvFQ.js";import"./Task-B_CvRG9v.js";import"./GenerBill-C27icOaB.js";import"./EntityWorkID-Uez_kMqU.js";import"./YSOrg-DKKnsoTu.js";import"./DeptFrm-aBcH8LKD.js";import"./PageBaseTreeEns-BwwDUyO5.js";import"./FrmSort-B2SC-lSM.js";import"./FrmAdm-Ccdw0vx8.js";import"./MapData-C4XmYpUI.js";import"./EnumLab-CsLi93T0.js";import"./FrmTrack-DvGWnOCG.js";import"./DBAccess-BagjaTXw.js";import"./SFTable-B9Lk_N0D.js";import"./SFDBSrc-CkRKe1Gx.js";import"./SFPara-Dfy--2d4.js";import"./SFColumn-DWxwR2iL.js";import"./DataBankBase-DAXNOg-7.js";import"./MapAttr-Cd0iXwPe.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-CD3_17zK.js";class M extends B{constructor(){super("GPN_NewBatch");n(this,"Imp",`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `);n(this,"ImpExcel",`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 . 完善测试该方法.

  `);this.PageTitle="新建批次号",this.ForEntityClassID="TS.YS.YSBatch"}Init(){return p(this,null,function*(){if(N.IsAdmin==!1){P.error("err@您好:"+N.Name+",非管理员用户不能查看.");return}this.AddGroup("A","创建申报任务"),this.TextBox2_NameNo("BatchNoName","输入批次ID与名称",this.HelpUn,"","任务编号","任务名称","")})}GenerSorts(){return p(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,c,m,a,l){return p(this,null,function*(){const o=new I;if(o.No=a,o.Name=m,(yield o.IsExits())==!0){alert("批次号已经存在.");return}yield o.Insert(),f.WriteTrack("YS_Batch",o.No,"创建批次任务.");const e=S.UrlEn("TS.YS.YSBatch",o.No);return new x(G.GoToUrl,e)})}}export{M as GPN_NewBatch};
