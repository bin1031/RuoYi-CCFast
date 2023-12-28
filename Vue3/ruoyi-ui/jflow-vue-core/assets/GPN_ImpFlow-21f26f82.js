var h=Object.defineProperty;var u=(a,e,t)=>e in a?h(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var d=(a,e,t)=>(u(a,typeof e!="symbol"?e+"":e,t),t);var p=(a,e,t)=>new Promise((r,n)=>{var i=o=>{try{s(t.next(o))}catch(l){n(l)}},c=o=>{try{s(t.throw(o))}catch(l){n(l)}},s=o=>o.done?r(o.value):Promise.resolve(o.value).then(i,c);s((t=t.apply(a,e)).next())});import{fc as y,eX as F,eZ as m,ad as P,H as N}from"./index-68beeb37.js";class B extends y{constructor(){super("GPN_ImpFlow");d(this,"Imp",`
  #### 帮助
   - 上传模板、选择模式进行导入流程操作.
  ##### 选择模式说明
   - 作为新流程导入1：由ccbpm自动生成新的流程编号
   - 作为新流程导入2：使用流程模版里面的流程编号，如果该编号已经存在系统则会提示错误
   - 作为新流程导入3：使用流程模版里面的流程编号，如果该编号已经存在系统则会覆盖此流程
  `);d(this,"BPMN2",`
  #### 帮助
  - 导入符合bpmn2.0格式的文件.
  `);this.PageTitle="流程导入"}Init(){this.AddGroup("A","流程导入"),this.FileUpload("Local","导入本机模板","请上传符合ccform表单格式的模式",this.Imp),this.FileUpload("BPMN2","导入BPM2格式模板","请上传符合ccform表单格式的模式",this.BPMN2);const t="@0=作为新流程导入1@1=作为新流程导入2@2=作为新流程导入3",r=F.AtParaStringToJson(t),n=Object.keys(r),i=[];for(const c of n)i.push({No:c,Name:r[c]});this.SelectItemsByList("Local.Way","选择模式","说明",!1,JSON.stringify(i))}GenerSorts(){return p(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,r,n,i,c){return p(this,null,function*(){if(t=="Local.Way"){const s=new N("BP.WF.HttpHandler.WF_Admin_AttrFlow");s.AddFile(this.UploadFile),s.AddPara("FK_Sort",r),s.AddPara("ImpWay",n);const o=yield s.DoMethodReturnString("Imp_Done");return new m(P.Message,o)}if(t=="BPMN2"){const s="已经取消了支持.";return new m(P.Error,s)}})}}export{B as GPN_ImpFlow};
