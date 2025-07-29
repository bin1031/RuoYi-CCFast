var h=Object.defineProperty;var u=(a,r,t)=>r in a?h(a,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[r]=t;var n=(a,r,t)=>u(a,typeof r!="symbol"?r+"":r,t);var i=(a,r,t)=>new Promise((c,s)=>{var m=o=>{try{e(t.next(o))}catch(p){s(p)}},N=o=>{try{e(t.throw(o))}catch(p){s(p)}},e=o=>o.done?c(o.value):Promise.resolve(o.value).then(m,N);e((t=t.apply(a,r)).next())});import{P as B,W as l,p as x,G,k as I}from"./entry/index-UGeOqSxJ-1753747838344.js";import{Y as S}from"./YSBatch-ByygDBrv.js";import f from"./Dev2InterfaceCCBill-sD1drkfb.js";import{b as P}from"./antd-BDYKjsnJ.js";import"./vue-Csu46N3s.js";import"./Task-iHmMjahW.js";import"./GenerBill-CHw2ydBk.js";import"./EntityWorkID-PkyF88iK.js";import"./YSOrg-Pg6Vk2F0.js";import"./DeptFrm-BCLHElYC.js";import"./PageBaseTreeEns-CRcSSPFt.js";import"./FrmSort-Bqi0CfKZ.js";import"./FrmAdm-BhEm5ONX.js";import"./MapData-DRahbwgw.js";import"./EnumLab-CsLi93T0.js";class R extends B{constructor(){super("GPN_NewBatch");n(this,"Imp",`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `);n(this,"ImpExcel",`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 . 完善测试该方法.

  `);this.PageTitle="新建批次号",this.ForEntityClassID="TS.YS.YSBatch"}Init(){return i(this,null,function*(){if(l.IsAdmin==!1){P.error("err@您好:"+l.Name+",非管理员用户不能查看.");return}this.AddGroup("A","创建申报任务"),this.TextBox2_NameNo("BatchNoName","输入批次ID与名称",this.HelpUn,"","任务编号","任务名称","")})}GenerSorts(){return i(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,c,s,m,N){return i(this,null,function*(){const e=new S;if(e.No=m,e.Name=s,(yield e.IsExits())==!0){alert("批次号已经存在.");return}yield e.Insert(),f.WriteTrack("YS_Batch",e.No,"创建批次任务.");const o=x.UrlEn("TS.YS.YSBatch",e.No);return new G(I.GoToUrl,o)})}}export{R as GPN_NewBatch};
