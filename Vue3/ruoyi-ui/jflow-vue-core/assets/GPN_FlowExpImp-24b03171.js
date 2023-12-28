var P=Object.defineProperty;var h=(n,e,t)=>e in n?P(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var m=(n,e,t)=>(h(n,typeof e!="symbol"?e+"":e,t),t);var c=(n,e,t)=>new Promise((i,a)=>{var p=o=>{try{r(t.next(o))}catch(s){a(s)}},l=o=>{try{r(t.throw(o))}catch(s){a(s)}},r=o=>o.done?i(o.value):Promise.resolve(o.value).then(p,l);r((t=t.apply(n,e)).next())});import x from"./Entity-68176705.js";import{fc as y,eX as _,eZ as d,ad as w,H as f}from"./index-68beeb37.js";import{downloadByData as u}from"./download-ef16cc4e.js";import"./Request-e02da893.js";import"./Events-141c34ea.js";import"./form-26e4e9a0.js";import"./base64Conver-f3be3d44.js";class b extends y{constructor(){super("GPN_FlowExpImp");m(this,"Imp",`
  #### 帮助
   - 上传模板、选择模式进行导入流程操作.
  ##### 选择模式说明
   - 作为新流程导入1：由ccbpm自动生成新的流程编号
   - 作为新流程导入2：使用流程模版里面的流程编号，如果该编号已经存在系统则会提示错误
   - 作为新流程导入3：使用流程模版里面的流程编号，如果该编号已经存在系统则会覆盖此流程
  `);m(this,"Exp",`
  #### 关于流程模板
   - ccbpm生成的流程模版是一个特定格式的xml文件。
   - 它是流程引擎模版与表单引擎模版的完整的组合体。
   - ccbpm的jflow与ccflow的流程引擎导出的流程模版通用。
   - 流程模版用于流程设计者的作品交换。
   - 在实施的过程中，我们可以把一个系统上的流程模版导入到另外一个系统中去。
    
  `);this.PageTitle="导入导出"}Init(){this.AddGroup("A","流程模板"),this.FileUpload("Imp","导入流程模板","请上传符合ccform表单格式的模式",this.Imp);const t="@0=作为新流程导入@1=作为新流程导入2@2=作为新流程导入3",i=_.AtParaStringToJson(t),a=Object.keys(i),p=[];for(const l of a)p.push({No:l,Name:i[l]});this.SelectItemsByList("Imp.Way","选择模式","说明",!1,JSON.stringify(p)),this.AddBlank("Exp","导出流程模板",this.Exp)}GenerSorts(){return c(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,i,a,p,l){return c(this,null,function*(){const r=this.PKVal;if(t=="Imp.Way"){const o=new f("BP.WF.HttpHandler.WF_Admin_AttrFlow");o.AddFile(this.UploadFile),o.AddPara("FlowNo",r),o.AddPara("ImpWay",a);const s=yield o.DoMethodReturnJson("Imp_Done");return new d(w.Message,(s==null?void 0:s.Msg)||"创建成功")}if(t=="Exp"){const o=new x("BP.WF.Flow",r);yield o.Init();const s=new f("BP.WF.HttpHandler.WF_Admin_CCBPMDesigner");s.AddPara("FlowNo",r);const F=yield s.DoMethodReturnString("ExpFlowTemplete");return u(F,o.getData().Name+".xml","xml"),new d(w.DoNothing,"")}})}}export{b as GPN_FlowExpImp};
