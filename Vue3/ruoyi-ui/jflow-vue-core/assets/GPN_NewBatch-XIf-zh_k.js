var u=Object.defineProperty;var h=(i,r,t)=>r in i?u(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var n=(i,r,t)=>h(i,typeof r!="symbol"?r+"":r,t);var p=(i,r,t)=>new Promise((c,m)=>{var s=e=>{try{o(t.next(e))}catch(a){m(a)}},N=e=>{try{o(t.throw(e))}catch(a){m(a)}},o=e=>e.done?c(e.value):Promise.resolve(e.value).then(s,N);o((t=t.apply(i,r)).next())});import{b3 as x,W as l,G,l as B}from"./entry/index-DP0_HBWS-1729348513419.js";import{YSBatch as I}from"./YSBatch-DfbbssPi.js";import{GloComm as S}from"./GloComm-LubVU4Tp.js";import{b as f}from"./antd-DTUppLOT.js";import"./vue-DGeTOT5N.js";import"./YSBatchFrm-BOOsOni7.js";import"./Task-oqi7xvkF.js";import"./Dev2InterfaceCCBill-BsCOgjp5.js";import"./FrmTrack-Dg_p8-L8.js";import"./DBAccess-BN6KXAxF.js";import"./SFTable-CDCitgij.js";import"./SFDBSrc-BKUggsgR.js";import"./SFPara-BGM5mU4P.js";import"./SFColumn-DF3Ii5m3.js";import"./MapAttr-D0muQFTf.js";import"./Events-D9tOL1Ad.js";import"./GenerBill-CgWDGvIb.js";import"./EntityWorkID-CQIs-QjQ.js";import"./TreeEns_BatchFrms-Cg4CpWDT.js";import"./PageBaseTreeEns-DyoDll0m.js";import"./FrmSort-iDLVGubv.js";import"./FrmAdm-Cuiy6ICI.js";import"./MapData-DBfbwNFO.js";import"./EnumLab-CzismWql.js";class J extends x{constructor(){super("GPN_NewBatch");n(this,"Imp",`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `);n(this,"ImpExcel",`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 . 完善测试该方法.

  `);this.PageTitle="新建批次号",this.ForEntityClassID="TS.YS.YSBatch"}Init(){return p(this,null,function*(){if(l.IsAdmin==!1){f.error("err@您好:"+l.Name+",非管理员用户不能查看.");return}this.AddGroup("A","创建申报任务"),this.TextBox2_NameNo("BatchNoName","输入批次ID与名称",this.HelpUn,"","任务编号","任务名称","")})}GenerSorts(){return p(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,c,m,s,N){return p(this,null,function*(){const o=new I;if(o.No=s,o.Name=m,(yield o.IsExits())==!0){alert("批次号已经存在.");return}yield o.Insert();const e=S.UrlEn("TS.YS.YSBatch",o.No);return new G(B.GoToUrl,e)})}}export{J as GPN_NewBatch};
