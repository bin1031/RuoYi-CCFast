var w=Object.defineProperty;var T=(a,r,e)=>r in a?w(a,r,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[r]=e;var P=(a,r,e)=>T(a,typeof r!="symbol"?r+"":r,e);var l=(a,r,e)=>new Promise((_,c)=>{var h=t=>{try{n(e.next(t))}catch(i){c(i)}},m=t=>{try{n(e.throw(t))}catch(i){c(i)}},n=t=>t.done?_(t.value):Promise.resolve(t.value).then(h,m);n((e=e.apply(a,r)).next())});import{X as E,H as u,G as d,k as p,v as G}from"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class x extends E{constructor(){super("GPN_PrintRTF");P(this,"ImpLocal",`
  #### 帮助 
  - 用于导入（上传）当前打印模板文件。
  - 请选择正确的模板文件（与当前模板类型匹配）。
  `);P(this,"ExpLocal",`
  #### 帮助
  - 下载（导出）当前打印模板文件。
  - 下载后可离线备份或在其它环境中导入。
  `);this.PageTitle="打印模版管理"}Init(){return l(this,null,function*(){this.AddGroup("A","模板文件","icon-doc"),this.FileUpload("Imp","导入模板",this.ImpLocal,this.ImpLocal),this.AddBlank("Exp","下载模板",this.ExpLocal,"icon-cloud-download")})}GenerSorts(){return l(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,_,c,h,m){return l(this,null,function*(){if(e==="Imp"){const n=new u("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_PrintTemplate");n.AddFile(this.UploadFile),n.AddPara("MyPK",this.PKVal);const t=yield n.DoMethodReturnString("PrintTemplate_Save");return t.includes("err@")?new d(p.Error,t):new d(p.Message,t)}if(e==="Exp"){const n=new u("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_PrintTemplate");n.AddPara("MyPK",this.PKVal);const t=yield n.DoMethodReturnString("PrintTemplate_Download");if(t.includes("err@"))return new d(p.Error,t);const{VITE_GLOB_PREVIEW_URL:i}=G();let s=i||"",o=t||"";s.endsWith("/")&&o.startsWith("/")&&(o=o.substring(1)),!s.endsWith("/")&&!o.startsWith("/")&&(s+="/");const F=s+o;return new d(p.GoToUrl,F)}})}}export{x as GPN_PrintRTF};
