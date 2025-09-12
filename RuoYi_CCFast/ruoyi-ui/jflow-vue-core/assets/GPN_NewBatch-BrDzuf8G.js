var h=Object.defineProperty;var u=(a,r,t)=>r in a?h(a,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[r]=t;var n=(a,r,t)=>u(a,typeof r!="symbol"?r+"":r,t);var i=(a,r,t)=>new Promise((c,s)=>{var m=o=>{try{e(t.next(o))}catch(p){s(p)}},N=o=>{try{e(t.throw(o))}catch(p){s(p)}},e=o=>o.done?c(o.value):Promise.resolve(o.value).then(m,N);e((t=t.apply(a,r)).next())});import{P as B,W as l,q as x,G,k as I}from"./entry/index-Buhqu8bR-1757646854002.js";import{Y as S}from"./YSBatch-CmwqDwY8.js";import f from"./Dev2InterfaceCCBill-DvrAKUkU.js";import{b as P}from"./antd-CT8yTubd.js";import"./vue-DIUZ-5Ar.js";import"./Task-DIJz2bYW.js";import"./GenerBill-lsg8K0JG.js";import"./EntityWorkID-BG43Q9ek.js";import"./YSOrg-9YnIl_JK.js";import"./DeptFrm-D-J5-Td2.js";import"./PageBaseTreeEns-BvVYgpac.js";import"./FrmSort-Dm_vcXXW.js";import"./FrmAdm-5DmvgjqD.js";import"./MapData-DHDGJX43.js";import"./EnumLab-CsLi93T0.js";class R extends B{constructor(){super("GPN_NewBatch");n(this,"Imp",`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `);n(this,"ImpExcel",`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 . 完善测试该方法.

  `);this.PageTitle="新建批次号",this.ForEntityClassID="TS.YS.YSBatch"}Init(){return i(this,null,function*(){if(l.IsAdmin==!1){P.error("err@您好:"+l.Name+",非管理员用户不能查看.");return}this.AddGroup("A","创建申报任务"),this.TextBox2_NameNo("BatchNoName","输入批次ID与名称",this.HelpUn,"","任务编号","任务名称","")})}GenerSorts(){return i(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,c,s,m,N){return i(this,null,function*(){const e=new S;if(e.No=m,e.Name=s,(yield e.IsExits())==!0){alert("批次号已经存在.");return}yield e.Insert(),f.WriteTrack("YS_Batch",e.No,"创建批次任务.");const o=x.UrlEn("TS.YS.YSBatch",e.No);return new G(I.GoToUrl,o)})}}export{R as GPN_NewBatch};
