var w=Object.defineProperty;var P=(i,r,e)=>r in i?w(i,r,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[r]=e;var p=(i,r,e)=>P(i,typeof r!="symbol"?r+"":r,e);var a=(i,r,e)=>new Promise((l,n)=>{var c=t=>{try{o(e.next(t))}catch(s){n(s)}},d=t=>{try{o(e.throw(t))}catch(s){n(s)}},o=t=>t.done?l(t.value):Promise.resolve(t.value).then(c,d);o((e=e.apply(i,r)).next())});import{P as G,H as m,G as x,k as h}from"./entry/index-CrOumEr0-1756890935465.js";import{XS as A}from"./XS-TgpMaNbI.js";import{b as u}from"./antd-MhMRpmW_.js";import"./vue-DIUZ-5Ar.js";import"./SPLX-BfRkD6tL.js";import"./XiangZhen-C0yhonuj.js";import"./QuXian-B_IxnwaU.js";import"./DiQu-Ck6UzlvH.js";import"./MeiTi-CsuPoTNo.js";import"./Dev2InterfaceCCBill-DX7RHaVc.js";class S extends G{constructor(){super("GPN_ADImp");p(this,"Imp",`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中
   - 一个人拥有多个部门
  `);p(this,"ImpExcel",`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 .  完善测试该方法.
  `);this.PageTitle="导入广告"}Init(){return a(this,null,function*(){this.AddGroup("A","导入广告"),this.FileUpload("Excel","导入Excel文件","请上传约定格式的文件","上传文件然后执行导入"),this.FileUpload("Zip","导入zip文件","请上传约定格式的文件","上传文件然后执行导入"),this.AddBlank("xx","从接口导入",this.HelpTodo)})}GenerSorts(){return a(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,l,n,c,d){return a(this,null,function*(){if(e=="Excel")try{yield new A().Init();const t=new m("BP.App.Handler_AD");t.AddFile(this.UploadFile);const s=yield t.DoMethodReturnString("ImpAD");return new x(h.Message,s)}catch(o){u.error(o)}if(e=="Zip")try{yield new A().Init();const t=new m("BP.App.Handler_AD");t.AddFile(this.UploadFile);const s=yield t.DoMethodReturnString("ImpZipAD");return new x(h.Message,s)}catch(o){u.error(o)}})}}export{S as GPN_ADImp};
