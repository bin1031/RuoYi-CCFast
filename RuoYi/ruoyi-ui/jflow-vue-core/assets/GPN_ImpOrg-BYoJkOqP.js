var c=Object.defineProperty;var h=(s,o,e)=>o in s?c(s,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[o]=e;var n=(s,o,e)=>h(s,typeof o!="symbol"?o+"":o,e);var m=(s,o,e)=>new Promise((p,a)=>{var l=t=>{try{r(e.next(t))}catch(i){a(i)}},d=t=>{try{r(e.throw(t))}catch(i){a(i)}},r=t=>t.done?p(t.value):Promise.resolve(t.value).then(l,d);r((e=e.apply(s,o)).next())});import{P as N,H as P,G as g,o as x}from"./entry/index-pT62r08q-1747883269758.js";import{e as y}from"./antd-CBKdbJw_.js";import"./vue-Cq3Pb0-u.js";class G extends N{constructor(){super("GPN_ImpOrg");n(this,"Imp",`
  #### 帮助
   - 上传模板、选择模式进行导入流程操作.
  ##### 选择模式说明
   - 作为新流程导入1：由ccbpm自动生成新的流程编号
   - 作为新流程导入2：使用流程模版里面的流程编号，如果该编号已经存在系统则会提示错误
   - 作为新流程导入3：使用流程模版里面的流程编号，如果该编号已经存在系统则会覆盖此流程
  `);n(this,"BPMN2",`
  #### 帮助
  - 导入符合bpmn2.0格式的文件.
  `);this.PageTitle="导入组织数据"}Init(){this.AddGroup("A","导入"),this.FileUpload("ImpOrgExcel","导入本机Excel模板","请上传符合ccbpm组织结构格式的模板数据",this.Imp),this.TextBox3_NameNoNote("ImpDingDing","钉钉组织",this.HelpTodo,"","规划中","Key2","Key3",""),this.TextBox3_NameNoNote("ImpWeiXin","企业组织",this.HelpTodo,"","规划中","Key2","Key3",""),this.TextBox3_NameNoNote("ImpHongShu","小红书",this.HelpTodo,"","规划中","Key2","Key3","")}GenerSorts(){return m(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,p,a,l,d){return m(this,null,function*(){if(e=="ImpOrgExcel")try{const r=new P("BP.WF.HttpHandler.GPMPage");r.AddFile(this.UploadFile),r.AddPara("FK_Sort",p),r.AddPara("ImpWay",a);const t=yield r.DoMethodReturnString("Template_Save");return new g(x.Message,(t==null?void 0:t.Msg)||"导入成功")}catch(r){y.error(r)}})}}export{G as GPN_ImpOrg};
