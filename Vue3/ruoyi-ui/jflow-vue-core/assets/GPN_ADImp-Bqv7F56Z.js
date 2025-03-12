var w=Object.defineProperty;var P=(i,e,r)=>e in i?w(i,e,{enumerable:!0,configurable:!0,writable:!0,value:r}):i[e]=r;var n=(i,e,r)=>P(i,typeof e!="symbol"?e+"":e,r);var a=(i,e,r)=>new Promise((m,s)=>{var l=t=>{try{o(r.next(t))}catch(p){s(p)}},c=t=>{try{o(r.throw(t))}catch(p){s(p)}},o=t=>t.done?m(t.value):Promise.resolve(t.value).then(l,c);o((r=r.apply(i,e)).next())});import{ba as G,H as d,G as x,l as h}from"./entry/index-CPYS8kCF-1740047470353.js";import{XS as A}from"./XS-B45Vaj9I.js";import{b as u}from"./antd-BjVZPC8d.js";import"./vue-Gs2A-FTJ.js";import"./Events-D9tOL1Ad.js";import"./SPLX-CZ-xNhmm.js";import"./XiangZhen-CGAr33S8.js";import"./QuXian-BmDOSA2a.js";import"./DiQu-DBrFi9l8.js";import"./MeiTi-ChiwIGa4.js";import"./Dev2InterfaceCCBill-CHdA3lty.js";import"./FrmTrack-BYvTfa2u.js";import"./DBAccess-CykQDYP9.js";import"./SFTable-D6lfkwkL.js";import"./SFDBSrc-D02VIm5o.js";import"./SFPara-DZT-WFaQ.js";import"./SFColumn-BIr7aLKc.js";import"./MapAttr-B7ZYeCFv.js";import"./GloDBSrcHelper-DVlEo8rl.js";class j extends G{constructor(){super("GPN_ADImp");n(this,"Imp",`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `);n(this,"ImpExcel",`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 .  完善测试该方法.

  `);this.PageTitle="导入广告"}Init(){return a(this,null,function*(){this.AddGroup("A","导入广告"),this.FileUpload("Excel","导入Excel文件","请上传约定格式的文件","上传文件然后执行导入"),this.FileUpload("Zip","导入zip文件","请上传约定格式的文件","上传文件然后执行导入"),this.AddBlank("xx","从接口导入",this.HelpTodo)})}GenerSorts(){return a(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(r,m,s,l,c){return a(this,null,function*(){if(r=="Excel")try{yield new A().Init();const t=new d("BP.App.Handler_AD");t.AddFile(this.UploadFile);const p=yield t.DoMethodReturnString("ImpAD");return new x(h.Message,p)}catch(o){u.error(o)}if(r=="Zip")try{yield new A().Init();const t=new d("BP.App.Handler_AD");t.AddFile(this.UploadFile);const p=yield t.DoMethodReturnString("ImpZipAD");return new x(h.Message,p)}catch(o){u.error(o)}})}}export{j as GPN_ADImp};
