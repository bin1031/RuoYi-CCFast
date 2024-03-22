var w=Object.defineProperty;var u=(o,n,t)=>n in o?w(o,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[n]=t;var g=(o,n,t)=>(u(o,typeof n!="symbol"?n+"":n,t),t);var s=(o,n,t)=>new Promise((D,d)=>{var F=i=>{try{r(t.next(i))}catch(e){d(e)}},c=i=>{try{r(t.throw(i))}catch(e){d(e)}},r=i=>i.done?D(i.value):Promise.resolve(i.value).then(F,c);r((t=t.apply(o,n)).next())});import{H as m}from"./entry/index-B8LV66Yq-1711106914228.js";import{PageBaseGroupNew as P,GPNReturnObj as A,GPNReturnType as h}from"./PageBaseGroupNew-BOCbk3bG.js";import"./vue-DQhlw3Fp.js";import"./antd-bxgYqXvL.js";import"./Group-D-E0jV6Y.js";import"./Page-VNcEBa-D.js";import"./EnumLab-mdeofZu2.js";class I extends P{constructor(){super("GPN_ImpFlowData");g(this,"DingDing",`
  #### 帮助
  - 选择从钉钉系统中导出的流程实例Excel格式的流程数据.
  - 上传执行导入.
  #### 说明
  - 系统读取excel以后，根据当前的流程节点设置，导入数据。
  - 能够解析出来审批意见，审核路径，流程轨迹图。
  - 能够设置当初的执行时间。
  - 适用于钉钉系统转ccbpm系统，流程实例数据的溯源。
  - ![导入钉钉格式模板](/resource/WF/Admin/AttrFlow/ImpFlowData_DingDing.png "导入钉钉格式模板")  

  `);g(this,"WeiXin",`
  #### 帮助
  - 选择从微信系统中导出的流程实例Excel格式的流程数据.
  - 上传执行导入.
  #### 说明
  - 系统读取excel以后，根据当前的流程节点设置，导入数据。
  - 能够解析出来审批意见，审核路径，流程轨迹图。
  - 能够设置当初的执行时间。
  - 适用于微信系统转ccbpm系统，流程实例数据的溯源。
  - ![导入微信格式模板](/resource/WF/Admin/AttrFlow/ImpFlowData_WeiXin.png "导入微信格式模板")  

  `);this.PageTitle="流程数据导入"}Init(){return s(this,null,function*(){this.AddGroup("A","系统支持"),this.FileUpload("DingDing","钉钉数据导入","请上传符合格式的Excel文件.",this.DingDing),this.FileUpload("WeiXin","微信数据导入","请上传符合格式的Excel文件.",this.WeiXin),this.FolderUpload("DingDingDtl","钉钉附件数据导入","请上传符合格式的Excel文件.",this.DingDing)})}GenerSorts(){return s(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,D,d,F,c){return s(this,null,function*(){const r=this.PKVal;if(t=="DingDing"){const i=new m("BP.WF.HttpHandler.WF_Admin_AttrFlow");i.AddFile(this.UploadFile),i.AddPara("FlowNo",r);let e=yield i.DoMethodReturnString("DingDing_ImpDataFile");return typeof e=="string"&&e.includes("@")&&(e=e.split("@").join(`
`)),new A(h.Message,e)}if(t=="DingDingDtl"){const i=this.UploadFilArr,e=this.FolderName,a=new m("BP.WF.HttpHandler.WF_Admin_AttrFlow");for(const p of i)a.AddFile(p==null?void 0:p.originFileObj);a.AddPara("FlowNo",r),a.AddPara("AthName",e||"");let l=yield a.DoMethodReturnString("DingDing_ImpAths");return typeof l=="string"&&l.includes("@")&&(l=l.split("@").join(`
`)),new A(h.Message,l)}})}}export{I as GPN_ImpFlowData};
