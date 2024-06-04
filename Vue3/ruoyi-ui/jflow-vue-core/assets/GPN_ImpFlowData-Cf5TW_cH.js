var w=Object.defineProperty;var u=(r,n,t)=>n in r?w(r,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[n]=t;var p=(r,n,t)=>(u(r,typeof n!="symbol"?n+"":n,t),t);var s=(r,n,t)=>new Promise((D,d)=>{var F=i=>{try{o(t.next(i))}catch(e){d(e)}},c=i=>{try{o(t.throw(i))}catch(e){d(e)}},o=i=>i.done?D(i.value):Promise.resolve(i.value).then(F,c);o((t=t.apply(r,n)).next())});import{aX as P,aq as m,ar as A,H as h}from"./entry/index-DWGGoYRS-1717460562400.js";import"./vue-BELWaG5H.js";import"./antd-CAq2h-hM.js";class W extends P{constructor(){super("GPN_ImpFlowData");p(this,"DingDing",`
  #### 帮助
  - 选择从钉钉系统中导出的流程实例Excel格式的流程数据.
  - 上传执行导入.
  #### 说明
  - 系统读取excel以后，根据当前的流程节点设置，导入数据。
  - 能够解析出来审批意见，审核路径，流程轨迹图。
  - 能够设置当初的执行时间。
  - 适用于钉钉系统转ccbpm系统，流程实例数据的溯源。
  - ![导入钉钉格式模板](/resource/WF/Admin/AttrFlow/ImpFlowData_DingDing.png "导入钉钉格式模板")  

  `);p(this,"WeiXin",`
  #### 帮助
  - 选择从微信系统中导出的流程实例Excel格式的流程数据.
  - 上传执行导入.
  #### 说明
  - 系统读取excel以后，根据当前的流程节点设置，导入数据。
  - 能够解析出来审批意见，审核路径，流程轨迹图。
  - 能够设置当初的执行时间。
  - 适用于微信系统转ccbpm系统，流程实例数据的溯源。
  - ![导入微信格式模板](/resource/WF/Admin/AttrFlow/ImpFlowData_WeiXin.png "导入微信格式模板")  

  `);this.PageTitle="流程数据导入"}Init(){return s(this,null,function*(){this.AddGroup("A","系统支持"),this.FileUpload("DingDing","钉钉数据导入","请上传符合格式的Excel文件.",this.DingDing),this.FileUpload("WeiXin","微信数据导入","请上传符合格式的Excel文件.",this.WeiXin),this.FolderUpload("DingDingDtl","钉钉附件数据导入","请上传符合格式的Excel文件.",this.DingDing)})}GenerSorts(){return s(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,D,d,F,c){return s(this,null,function*(){const o=this.PKVal;if(t=="DingDing"){const i=new h("BP.WF.HttpHandler.WF_Admin_AttrFlow");i.AddFile(this.UploadFile),i.AddPara("FlowNo",o);let e=yield i.DoMethodReturnString("DingDing_ImpDataFile");return typeof e=="string"&&e.includes("@")&&(e=e.split("@").join(`
`)),new m(A.Message,e)}if(t=="DingDingDtl"){const i=this.UploadFilArr,e=this.FolderName,l=new h("BP.WF.HttpHandler.WF_Admin_AttrFlow");for(const g of i)l.AddFile(g==null?void 0:g.originFileObj);l.AddPara("FlowNo",o),l.AddPara("AthName",e||"");let a=yield l.DoMethodReturnString("DingDing_ImpAths");return typeof a=="string"&&a.includes("@")&&(a=a.split("@").join(`
`)),new m(A.Message,a)}})}}export{W as GPN_ImpFlowData};
