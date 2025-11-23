var h=Object.defineProperty;var u=(a,t,r)=>t in a?h(a,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):a[t]=r;var n=(a,t,r)=>u(a,typeof t!="symbol"?t+"":t,r);var i=(a,t,r)=>new Promise((c,s)=>{var m=o=>{try{e(r.next(o))}catch(p){s(p)}},N=o=>{try{e(r.throw(o))}catch(p){s(p)}},e=o=>o.done?c(o.value):Promise.resolve(o.value).then(m,N);e((r=r.apply(a,t)).next())});import{V as B,W as l,t as x,G,k as I}from"./entry/index-B6rqEUac-1763899207088.js";import{Y as S}from"./YSBatch-b4Jswo6n.js";import f from"./Dev2InterfaceCCBill-z3GOQjhx.js";import{b as T}from"./antd-BlWSGu0I.js";import"./vue-D0O2LKXO.js";import"./Task-rSAwOsZa.js";import"./GenerBill-jIg28VdX.js";import"./EntityWorkID-Cp6RS0Y7.js";import"./YSOrg-B2VA-jj2.js";import"./DeptFrm-BwKM0r1H.js";import"./PageBaseTreeEns-BiehWBbb.js";import"./FrmSort-DrZabc-n.js";import"./FrmAdm-9wxS94f6.js";import"./MapData-CRLhMbE-.js";import"./EnumLab-CsLi93T0.js";class R extends B{constructor(){super("GPN_NewBatch");n(this,"Imp",`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `);n(this,"ImpExcel",`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 . 完善测试该方法.

  `);this.PageTitle="新建批次号",this.ForEntityClassID="TS.YS.YSBatch"}Init(){return i(this,null,function*(){if(l.IsAdmin==!1){T.error("err@您好:"+l.Name+",非管理员用户不能查看.");return}this.AddGroup("A","创建申报任务"),this.TextBox2_NameNo("BatchNoName","输入批次ID与名称",this.HelpUn,"","任务编号","任务名称","")})}GenerSorts(){return i(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(r,c,s,m,N){return i(this,null,function*(){const e=new S;if(e.No=m,e.Name=s,(yield e.IsExits())==!0){alert("批次号已经存在.");return}yield e.Insert(),f.WriteTrack("YS_Batch",e.No,"创建批次任务.");const o=x.UrlEn("TS.YS.YSBatch",e.No);return new G(I.GoToUrl,o)})}}export{R as GPN_NewBatch};
