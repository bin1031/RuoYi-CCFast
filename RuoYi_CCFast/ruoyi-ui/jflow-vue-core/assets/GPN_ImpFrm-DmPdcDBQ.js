var L=Object.defineProperty;var w=(o,e,t)=>e in o?L(o,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[e]=t;var u=(o,e,t)=>w(o,typeof e!="symbol"?e+"":e,t);var c=(o,e,t)=>new Promise((n,a)=>{var l=s=>{try{i(t.next(s))}catch(r){a(r)}},p=s=>{try{i(t.throw(s))}catch(r){a(r)}},i=s=>s.done?n(s.value):Promise.resolve(s.value).then(l,p);i((t=t.apply(o,e)).next())});import{FrmSorts as N}from"./FrmSort-CJt-GZy0.js";import{X as f,y as P,G as y,k as I,H as S}from"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class g extends f{constructor(){super("GPN_ImpFrm");u(this,"ImpLocal",`
#### 从本机导入表单
- **功能说明**: 从本机文件导入表单模板
- **操作步骤**:
  1. 点击上传按钮，选择表单模板文件
  2. 选择导入模式
  3. 系统会自动导入表单配置

##### 上传模板
- **支持格式**: 仅支持 **XML** 或 **JSON** 格式的表单模板文件
- 请上传您的表单模板文件
- 模板文件格式：.xml或.json
- 模板文件可以从其他表单导出获得

##### 选择导入模式
- **按照模版的表单编号导入1**: 
  - 如果该编号已经存在就提示错误
  - 适用于确保不覆盖现有表单的场景
- **按照模版的表单编号导入2**: 
  - 如果该编号已经存在就直接覆盖
  - 适用于更新现有表单的场景
- **按照模版的表单编号导入3**: 
  - 如果该编号已经存在就增加@WebUser.OrgNo(组织编号)导入
  - 适用于多组织场景，避免编号冲突
- **注意事项**: 
  - 导入前建议先备份现有表单
  - 覆盖模式会替换现有表单的所有配置
  - 导入后需要检查表单配置是否正确
`);u(this,"ImpFrmID",`
#### 从表单库导入
- **功能说明**: 从系统的表单库中选择并导入表单
- **操作步骤**:
  1. 从表单分类树中选择表单分类
  2. 从表单列表中选择要导入的表单
  3. 系统会自动导入表单配置
- **注意事项**: 
  - 只能导入已存在的表单
  - 导入后会创建新的表单副本
  - 可以修改导入后的表单配置
`);this.PageTitle="导入表单"}Init(){return c(this,null,function*(){this.AddGroup("A","导入表单","icon-cloud-upload"),this.FileUpload("ImpLocal","从本机导入","请选择导入的表单模板文件",this.ImpLocal);const n=P.AtParaStringToJson("@0=按照模版的表单编号导入1@1=按照模版的表单编号导入2@2=按照模版的表单编号导入3"),a=Object.keys(n),l=[];for(const p of a)l.push({No:p,Name:n[p]});this.SelectItemsByList("ImpLocal.Way","选择模式",this.ImpLocal,!1,JSON.stringify(l))})}GenerSorts(){return c(this,null,function*(){const t=new N;return yield t.Init(),yield t.RetrieveAll(),t})}Save_TextBox_X(t,n,a,l,p){return c(this,null,function*(){if(t==="ImpLocal.Way"){const i=this.UploadFile,s=(i.name||"").toLowerCase(),r=(i.type||"").toLowerCase(),h=s.endsWith(".xml")||r==="application/xml"||r==="text/xml",F=s.endsWith(".json")||r==="application/json";if(!h&&!F)return new y(I.Error,"仅支持导入 XML 或 JSON 格式的表单模板文件，请重新选择。");const m=new S("BP.WF.HttpHandler.WF_Admin_Template");m.AddFile(this.UploadFile),m.AddPara("RB_ImpType",a),m.AddPara("FrmSort",n);const d=yield m.DoMethodReturnString("ImpFrmLocal_Done");return d.includes("err@")?new y(I.Error,d):new y(I.Message,d)}})}}export{g as GPN_ImpFrm};
