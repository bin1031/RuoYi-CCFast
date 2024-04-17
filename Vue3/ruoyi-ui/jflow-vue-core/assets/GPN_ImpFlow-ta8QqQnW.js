var h=Object.defineProperty;var f=(s,e,t)=>e in s?h(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var l=(s,e,t)=>(f(s,typeof e!="symbol"?e+"":e,t),t);var c=(s,e,t)=>new Promise((i,n)=>{var a=o=>{try{r(t.next(o))}catch(m){n(m)}},p=o=>{try{r(t.throw(o))}catch(m){n(m)}},r=o=>o.done?i(o.value):Promise.resolve(o.value).then(a,p);r((t=t.apply(s,e)).next())});import{G as y}from"./DataType-D4WUbkqR.js";import{PageBaseGroupNew as F,GPNReturnObj as d,GPNReturnType as P}from"./PageBaseGroupNew-DfUdnV5x.js";import{H as N}from"./entry/index-CQmH7rRW-1713343369009.js";import{f as u}from"./antd-CCCkxUT9.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-Dz9IKQHU.js";import"./vue-D_JyjWda.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-CewCwZkY.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";class D extends F{constructor(){super("GPN_ImpFlow");l(this,"Imp",`
  #### 帮助
   - 上传模板、选择模式进行导入流程操作.
  ##### 选择模式说明
   - 作为新流程导入1：由ccbpm自动生成新的流程编号
   - 作为新流程导入2：使用流程模版里面的流程编号，如果该编号已经存在系统则会提示错误
   - 作为新流程导入3：使用流程模版里面的流程编号，如果该编号已经存在系统则会覆盖此流程
  `);l(this,"BPMN2",`
  #### 帮助
  - 导入符合bpmn2.0格式的文件.
  `);this.PageTitle="流程导入"}Init(){this.AddGroup("A","流程导入"),this.FileUpload("Local","导入本机模板","请上传符合ccform表单格式的模式",this.Imp),this.FileUpload("BPMN2","导入BPM2格式模板","请上传文件",this.BPMN2),this.FileUpload("DingDing","导入钉钉格式模板","请上传文件",this.BPMN2);const i=y.AtParaStringToJson("@0=作为新流程导入1@1=作为新流程导入2@2=作为新流程导入3"),n=Object.keys(i),a=[];for(const p of n)a.push({No:p,Name:i[p]});this.SelectItemsByList("Local.Way","选择模式","说明",!1,JSON.stringify(a))}GenerSorts(){return c(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,i,n,a,p){return c(this,null,function*(){if(t=="Local.Way")try{const r=new N("BP.WF.HttpHandler.WF_Admin_AttrFlow");r.AddFile(this.UploadFile),r.AddPara("FK_Sort",i),r.AddPara("ImpWay",n);const o=yield r.DoMethodReturnString("Imp_Done");return new d(P.Message,(o==null?void 0:o.Msg)||"创建成功")}catch(r){u.error(r)}if(t=="BPMN2"){const r="已经取消了支持.";return new d(P.Error,r)}})}}export{D as GPN_ImpFlow};
