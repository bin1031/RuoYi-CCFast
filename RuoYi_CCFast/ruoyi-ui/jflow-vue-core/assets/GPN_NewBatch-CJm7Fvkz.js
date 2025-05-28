var h=Object.defineProperty;var u=(i,r,t)=>r in i?h(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var n=(i,r,t)=>u(i,typeof r!="symbol"?r+"":r,t);var p=(i,r,t)=>new Promise((c,m)=>{var a=e=>{try{o(t.next(e))}catch(s){m(s)}},N=e=>{try{o(t.throw(e))}catch(s){m(s)}},o=e=>e.done?c(e.value):Promise.resolve(e.value).then(a,N);o((t=t.apply(i,r)).next())});import{P as B,W as l,G as x,o as G}from"./entry/index-CpK4w3HG-1748052766720.js";import{Y as I}from"./YSBatch-DhUjO874.js";import{GloComm as S}from"./GloComm-u6E2PC7W.js";import f from"./Dev2InterfaceCCBill-Bp7n_f7t.js";import{b as P}from"./antd-KleDYVtK.js";import"./vue-DEq9IAYv.js";import"./Task-BHRXTD5X.js";import"./GenerBill-DLcx8kN-.js";import"./EntityWorkID-d3x5KpXC.js";import"./YSOrg-BSW4nJvc.js";import"./DeptFrm-8LVszlkn.js";import"./PageBaseTreeEns-wDsTG9mm.js";import"./FrmSort-Myfkv17y.js";import"./FrmAdm-DidzBsV5.js";import"./MapData-CceTFOZX.js";import"./EnumLab-CsLi93T0.js";import"./FrmTrack-CYIIKw3o.js";import"./DBAccess-Cs8UGi0v.js";import"./SFTable-DVSQaRAf.js";import"./SFDBSrc-EvtW794K.js";import"./SFPara-fUTotpHn.js";import"./SFColumn-D5l2erI3.js";import"./DataBankBase-edXZJy_D.js";import"./MapAttr-CPZ-uFgb.js";import"./Events-D9tOL1Ad.js";import"./form-pA-UwV0J.js";import"./GloDBSrcHelper-By3LKfe3.js";class Q extends B{constructor(){super("GPN_NewBatch");n(this,"Imp",`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `);n(this,"ImpExcel",`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 . 完善测试该方法.

  `);this.PageTitle="新建批次号",this.ForEntityClassID="TS.YS.YSBatch"}Init(){return p(this,null,function*(){if(l.IsAdmin==!1){P.error("err@您好:"+l.Name+",非管理员用户不能查看.");return}this.AddGroup("A","创建申报任务"),this.TextBox2_NameNo("BatchNoName","输入批次ID与名称",this.HelpUn,"","任务编号","任务名称","")})}GenerSorts(){return p(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,c,m,a,N){return p(this,null,function*(){const o=new I;if(o.No=a,o.Name=m,(yield o.IsExits())==!0){alert("批次号已经存在.");return}yield o.Insert(),f.WriteTrack("YS_Batch",o.No,"创建批次任务.");const e=S.UrlEn("TS.YS.YSBatch",o.No);return new x(G.GoToUrl,e)})}}export{Q as GPN_NewBatch};
