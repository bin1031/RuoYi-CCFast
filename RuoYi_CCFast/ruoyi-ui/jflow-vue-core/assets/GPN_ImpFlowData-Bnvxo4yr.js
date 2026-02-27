var u=Object.defineProperty;var _=(r,i,t)=>i in r?u(r,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[i]=t;var F=(r,i,t)=>_(r,typeof i!="symbol"?i+"":i,t);var p=(r,i,t)=>new Promise((h,c)=>{var w=n=>{try{l(t.next(n))}catch(e){c(e)}},A=n=>{try{l(t.throw(n))}catch(e){c(e)}},l=n=>n.done?h(n.value):Promise.resolve(n.value).then(w,A);l((t=t.apply(r,i)).next())});import{X as f,G as s,k as d,H as m}from"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class W extends f{constructor(){super("GPN_ImpFlowData");F(this,"DingDing",`
#### 钉钉数据导入
- **功能说明**: 导入钉钉系统导出的流程实例 Excel 数据。
- **操作步骤**:
  1. 选择从钉钉导出的 Excel 文件。
  2. 上传并执行导入。
- **说明**:
  - 系统读取 Excel 后，根据当前流程节点设置导入数据。
  - 可解析审批意见、审核路径、流程轨迹图。
  - 可还原历史执行时间。
- **适用场景**: 钉钉系统迁移到 ccbpm，流程实例数据溯源与分析。
- ![导入钉钉格式模板](./resource/WF/Admin/AttrFlow/ImpFlowData_DingDing.png "导入钉钉格式模板")

  `);F(this,"WeiXin",`
#### 微信数据导入
- **功能说明**: 导入微信系统导出的流程实例 Excel 数据。
- **操作步骤**:
  1. 选择从微信导出的 Excel 文件。
  2. 上传并执行导入。
- **说明**:
  - 系统读取 Excel 后，根据当前流程节点设置导入数据。
  - 可解析审批意见、审核路径、流程轨迹图。
  - 可还原历史执行时间。
- **适用场景**: 微信系统迁移到 ccbpm，流程实例数据溯源与分析。
- ![导入微信格式模板](./resource/WF/Admin/AttrFlow/ImpFlowData_WeiXin.png "导入微信格式模板")

  `);this.PageTitle="流程数据导入"}Init(){return p(this,null,function*(){this.AddGroup("A","系统支持"),this.FileUpload("DingDing","钉钉数据导入","请上传符合格式的Excel文件.",this.DingDing),this.FileUpload("WeiXin","微信数据导入","请上传符合格式的Excel文件.",this.WeiXin),this.FolderUpload("DingDingDtl","钉钉附件数据导入","请上传符合格式的Excel文件.",this.DingDing)})}GenerSorts(){return p(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,h,c,w,A){return p(this,null,function*(){const l=t||"",n=this.PKVal;if(l==="DingDing"){if(!this.UploadFile)return new s(d.Error,"请先选择要上传的 Excel 文件。");const e=new m("BP.WF.HttpHandler.WF_Admin_AttrFlow");e.AddFile(this.UploadFile),e.AddPara("FlowNo",n);let o=yield e.DoMethodReturnString("DingDing_ImpDataFile");return typeof o=="string"&&o.includes("@")&&(o=o.split("@").join(`
`)),new s(d.Message,o)}if(l==="DingDingDtl"){const e=this.UploadFilArr,o=this.FolderName;if(!Array.isArray(e)||e.length===0)return new s(d.Error,"请先选择要上传的附件文件夹。");const g=new m("BP.WF.HttpHandler.WF_Admin_AttrFlow");for(const D of e)g.AddFile(D==null?void 0:D.originFileObj);g.AddPara("FlowNo",n),g.AddPara("AthName",o||"");let a=yield g.DoMethodReturnString("DingDing_ImpAths");return typeof a=="string"&&a.includes("@")&&(a=a.split("@").join(`
`)),new s(d.Message,a)}return new s(d.DoNothing,"")})}}export{W as GPN_ImpFlowData};
