var h=Object.defineProperty;var u=(i,r,t)=>r in i?h(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var n=(i,r,t)=>u(i,typeof r!="symbol"?r+"":r,t);var a=(i,r,t)=>new Promise((c,m)=>{var p=e=>{try{o(t.next(e))}catch(s){m(s)}},l=e=>{try{o(t.throw(e))}catch(s){m(s)}},o=e=>e.done?c(e.value):Promise.resolve(e.value).then(p,l);o((t=t.apply(i,r)).next())});import{bb as B,W as N,G as x,l as G}from"./entry/index-C_RM7np7-1736749489674.js";import{Y as I}from"./YSBatch-q_OQMkem.js";import{GloComm as S}from"./GloComm-CLviCZho.js";import f from"./Dev2InterfaceCCBill-CY-H8-v_.js";import{b as T}from"./antd-Bx0gJLvA.js";import"./vue-CFLg8W-6.js";import"./Task-BUpWtFEE.js";import"./GenerBill-UdoKdGIn.js";import"./EntityWorkID-CVB4Ztw1.js";import"./YSOrg-fkxdHilg.js";import"./DeptFrm-MKRBKIsP.js";import"./PageBaseTreeEns-BuZGjlzV.js";import"./DBAccess-09yUeO86.js";import"./SFTable-CVRf2lVj.js";import"./SFDBSrc-EUpGZjhG.js";import"./SFPara-BpQKt-U1.js";import"./SFColumn-379yQWjj.js";import"./MapAttr-DpxWWG8_.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-BTToeB0W.js";import"./FrmSort-j4BXcyuL.js";import"./FrmAdm-BdDJAyjX.js";import"./MapData-BbxVr6fM.js";import"./EnumLab-CsLi93T0.js";import"./FrmTrack-Drld-fOL.js";class L extends B{constructor(){super("GPN_NewBatch");n(this,"Imp",`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `);n(this,"ImpExcel",`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 . 完善测试该方法.

  `);this.PageTitle="新建批次号",this.ForEntityClassID="TS.YS.YSBatch"}Init(){return a(this,null,function*(){if(N.IsAdmin==!1){T.error("err@您好:"+N.Name+",非管理员用户不能查看.");return}this.AddGroup("A","创建申报任务"),this.TextBox2_NameNo("BatchNoName","输入批次ID与名称",this.HelpUn,"","任务编号","任务名称","")})}GenerSorts(){return a(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,c,m,p,l){return a(this,null,function*(){const o=new I;if(o.No=p,o.Name=m,(yield o.IsExits())==!0){alert("批次号已经存在.");return}yield o.Insert(),f.WriteTrack("YS_Batch",o.No,"创建批次任务.");const e=S.UrlEn("TS.YS.YSBatch",o.No);return new x(G.GoToUrl,e)})}}export{L as GPN_NewBatch};
