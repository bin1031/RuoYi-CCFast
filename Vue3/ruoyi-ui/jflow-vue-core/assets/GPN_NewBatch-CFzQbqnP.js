var h=Object.defineProperty;var u=(i,r,t)=>r in i?h(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var n=(i,r,t)=>u(i,typeof r!="symbol"?r+"":r,t);var a=(i,r,t)=>new Promise((c,m)=>{var p=e=>{try{o(t.next(e))}catch(s){m(s)}},l=e=>{try{o(t.throw(e))}catch(s){m(s)}},o=e=>e.done?c(e.value):Promise.resolve(e.value).then(p,l);o((t=t.apply(i,r)).next())});import{ba as B,W as N,G as x,l as G}from"./entry/index-BCWrzsVG-1735294999673.js";import{Y as I}from"./YSBatch-BkGG1PSL.js";import{GloComm as S}from"./GloComm-CYGeF-j2.js";import f from"./Dev2InterfaceCCBill-DNc9W-qF.js";import{b as T}from"./antd-CYjn0DaE.js";import"./vue-Gs2A-FTJ.js";import"./Task-BrE_O7xP.js";import"./GenerBill-CclbW8h_.js";import"./EntityWorkID-CiJZhpRC.js";import"./YSOrg-C5C7MB7O.js";import"./DeptFrm-DMb0l7YY.js";import"./PageBaseTreeEns-BjYRraGx.js";import"./DBAccess-DTad-DLH.js";import"./SFTable-C_2SOo-I.js";import"./SFDBSrc-wqbIWIuu.js";import"./SFPara-Bf_eR331.js";import"./SFColumn-zpgHf3pY.js";import"./MapAttr-Ct-effyk.js";import"./Events-D9tOL1Ad.js";import"./GloDBSrcHelper-BTToeB0W.js";import"./FrmSort-CqqnOUxx.js";import"./FrmAdm-Cfdg4HSu.js";import"./MapData-ByTZUO92.js";import"./EnumLab-CsLi93T0.js";import"./FrmTrack-C_2K7i1Y.js";class L extends B{constructor(){super("GPN_NewBatch");n(this,"Imp",`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `);n(this,"ImpExcel",`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 . 完善测试该方法.

  `);this.PageTitle="新建批次号",this.ForEntityClassID="TS.YS.YSBatch"}Init(){return a(this,null,function*(){if(N.IsAdmin==!1){T.error("err@您好:"+N.Name+",非管理员用户不能查看.");return}this.AddGroup("A","创建申报任务"),this.TextBox2_NameNo("BatchNoName","输入批次ID与名称",this.HelpUn,"","任务编号","任务名称","")})}GenerSorts(){return a(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,c,m,p,l){return a(this,null,function*(){const o=new I;if(o.No=p,o.Name=m,(yield o.IsExits())==!0){alert("批次号已经存在.");return}yield o.Insert(),f.WriteTrack("YS_Batch",o.No,"创建批次任务.");const e=S.UrlEn("TS.YS.YSBatch",o.No);return new x(G.GoToUrl,e)})}}export{L as GPN_NewBatch};
