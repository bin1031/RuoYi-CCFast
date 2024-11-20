var h=Object.defineProperty;var F=(e,s,t)=>s in e?h(e,s,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[s]=t;var m=(e,s,t)=>F(e,typeof s!="symbol"?s+"":s,t);var c=(e,s,t)=>new Promise((i,a)=>{var n=r=>{try{o(t.next(r))}catch(l){a(l)}},p=r=>{try{o(t.throw(r))}catch(l){a(l)}},o=r=>r.done?i(r.value):Promise.resolve(r.value).then(n,p);o((t=t.apply(e,s)).next())});import{b5 as w,aM as y,H as N,G as d,l as P}from"./entry/index-ytfanBXK-1732083987494.js";import{FlowSorts as f}from"./FlowSort-De9egAHr.js";import{b as u}from"./antd-BwNFthHA.js";import"./vue-DzcqfZyh.js";import"./DBAccess-DEWvn078.js";import"./SFTable-BWyQeNc0.js";import"./SFDBSrc-BDKpuJyk.js";import"./SFPara-D50YYHlb.js";import"./SFColumn-DAhqq_ze.js";import"./MapAttr-DUPVKZz0.js";import"./Events-D9tOL1Ad.js";import"./FlowAdm-DHdw-pEN.js";import"./Sort-C3GtAdRS.js";class L extends w{constructor(){super("GPN_ImpFlow");m(this,"Imp",`
  #### 帮助
   - 上传模板、选择模式进行导入流程操作.
  ##### 选择模式说明
   - 作为新流程导入1：由ccbpm自动生成新的流程编号
   - 作为新流程导入2：使用流程模版里面的流程编号，如果该编号已经存在系统则会提示错误
   - 作为新流程导入3：使用流程模版里面的流程编号，如果该编号已经存在系统则会覆盖此流程
  `);m(this,"BPMN2",`
  #### 帮助
  - 导入符合bpmn2.0格式的文件.
  `);this.PageTitle="流程导入"}Init(){this.AddGroup("A","流程导入"),this.FileUpload("Local","导入本机模板","请上传符合ccform表单格式的模式",this.Imp);const i=y.AtParaStringToJson("@0=作为新流程导入,由ccbpm自动生成新的流程编号.@1=作为新流程导入,使用流程模版里面的流程编号,如果该编号已经存在系统则会提示错误.@2=作为新流程导入,使用流程模版里面的流程编号,如果该编号已经存在系统则会覆盖此流程."),a=Object.keys(i),n=[];for(const p of a)n.push({No:p,Name:i[p]});this.SelectItemsByList("Local.Way","选择模式","说明",!1,JSON.stringify(n)),this.FileUpload("BPMN2","导入BPM2格式模板","请上传文件",this.BPMN2),this.FileUpload("DingDing","导入钉钉格式模板","请上传文件",this.BPMN2)}GenerSorts(){return c(this,null,function*(){const t=new f;return yield t.RetrieveAll(),t})}Save_TextBox_X(t,i,a,n,p){return c(this,null,function*(){if(t=="Local.Way")try{const o=new N("BP.WF.HttpHandler.WF_Admin_AttrFlow");o.AddFile(this.UploadFile),o.AddPara("FK_Sort",i),o.AddPara("ImpWay",a);const r=yield o.DoMethodReturnString("Imp_Done");return new d(P.Message,(r==null?void 0:r.Msg)||"创建成功")}catch(o){u.error(o)}if(t=="BPMN2"){const o="已经取消了支持.";return new d(P.Error,o)}})}}export{L as GPN_ImpFlow};
