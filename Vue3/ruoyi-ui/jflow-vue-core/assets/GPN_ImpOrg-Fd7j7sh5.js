var c=Object.defineProperty;var h=(p,o,e)=>o in p?c(p,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):p[o]=e;var n=(p,o,e)=>(h(p,typeof o!="symbol"?o+"":o,e),e);var a=(p,o,e)=>new Promise((m,i)=>{var d=t=>{try{r(e.next(t))}catch(s){i(s)}},l=t=>{try{r(e.throw(t))}catch(s){i(s)}},r=t=>t.done?m(t.value):Promise.resolve(t.value).then(d,l);r((e=e.apply(p,o)).next())});import{PageBaseGroupNew as N,GPNReturnObj as x,GPNReturnType as _}from"./PageBaseGroupNew-C98cbsB7.js";import{H as g}from"./entry/index-Cd3mirsX-1713775451301.js";import{f as I}from"./antd-C_yzycpo.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";import"./vue-D_JyjWda.js";class G extends N{constructor(){super("GPN_ImpOrg");n(this,"Imp",`
  #### 帮助
   - 上传模板、选择模式进行导入流程操作.
  ##### 选择模式说明
   - 作为新流程导入1：由ccbpm自动生成新的流程编号
   - 作为新流程导入2：使用流程模版里面的流程编号，如果该编号已经存在系统则会提示错误
   - 作为新流程导入3：使用流程模版里面的流程编号，如果该编号已经存在系统则会覆盖此流程
  `);n(this,"BPMN2",`
  #### 帮助
  - 导入符合bpmn2.0格式的文件.
  `);this.PageTitle="导入组织数据"}Init(){this.AddGroup("A","导入"),this.FileUpload("ImpOrgExcel","导入本机Excel模板","请上传符合ccbpm组织结构格式的模板数据",this.Imp),this.TextBox3_NameNoNote("ImpDingDing","钉钉组织",this.HelpTodo,"","规划中","Key2","Key3",""),this.TextBox3_NameNoNote("ImpWeiXin","企业组织",this.HelpTodo,"","规划中","Key2","Key3",""),this.TextBox3_NameNoNote("ImpHongShu","小红书",this.HelpTodo,"","规划中","Key2","Key3","")}GenerSorts(){return a(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,m,i,d,l){return a(this,null,function*(){if(e=="ImpOrgExcel")try{const r=new g("BP.WF.HttpHandler.WF_Admin_AttrFlow");r.AddFile(this.UploadFile),r.AddPara("FK_Sort",m),r.AddPara("ImpWay",i);const t=yield r.DoMethodReturnString("Imp_Done");return new x(_.Message,(t==null?void 0:t.Msg)||"导入成功")}catch(r){I.error(r)}})}}export{G as GPN_ImpOrg};
