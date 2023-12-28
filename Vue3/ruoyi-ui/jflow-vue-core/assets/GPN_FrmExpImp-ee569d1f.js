var D=Object.defineProperty;var N=(m,a,e)=>a in m?D(m,a,{enumerable:!0,configurable:!0,writable:!0,value:e}):m[a]=e;var n=(m,a,e)=>(N(m,typeof a!="symbol"?a+"":a,e),e);var _=(m,a,e)=>new Promise((F,o)=>{var p=t=>{try{s(e.next(t))}catch(r){o(r)}},w=t=>{try{s(e.throw(t))}catch(r){o(r)}},s=t=>t.done?F(t.value):Promise.resolve(t.value).then(p,w);s((e=e.apply(m,a)).next())});import E from"./Entity-68176705.js";import{fc as S,eX as u,eZ as d,ad as i,H as c}from"./index-68beeb37.js";import{downloadByData as T}from"./download-ef16cc4e.js";import{Node as P}from"./Node-f6973868.js";import"./Request-e02da893.js";import"./Events-141c34ea.js";import"./form-26e4e9a0.js";import"./base64Conver-f3be3d44.js";import"./EntityNodeID-63d9a7e3.js";class H extends S{constructor(){super("GPN_FrmExpImp");n(this,"Imp",`
  #### 帮助
   - 选择的模版文件必须是驰骋表单引擎导出的格式为 .xml 的文件.
   - **导入后会清空当前设计的元素.**
  `);n(this,"ImpNodeFrm",`
  #### 帮助
   - 选择下列节点所绑定的表单进行导入.
   
  `);n(this,"TableSrc",`
  #### 帮助
  - 从数据表结构导入字段然后生成表单.
  - 选择表结构.
  `);n(this,"TableSrc_Tables",`
  #### 帮助
  - 选择表.
  `);n(this,"TableSrc_Tables_Fields",`
  #### 帮助
  - 选择字段.
  `);n(this,"ImpEnsFrm",`
  #### 帮助
  - 根据实体类的属性进行导入.
  `);n(this,"Exp",`
  #### 帮助
   - 表单导出.
   - 请点击下一步进行下载.  
  `);this.PageTitle="模板导入导出"}Init(){this.AddGroup("A","模板导入");const e=this.RequestVal("FlowNo");if(e){const p=`SELECT NodeID as No, Name FROM WF_Node WHERE FK_Flow='${e}'`;this.SelectItemsByList("ImpNodeFrm","从节点上导入",this.ImpNodeFrm,!1,p)}const F="SELECT No,Name FROM WF_FlowSort ",o="SELECT No,Name,FK_FlowSort FROM WF_Flow ";this.SelectItemsByGroupList("ImpFlowFrom","从其它流程导入",this.ImpNodeFrm,!1,F,o),this.SelectItemsByGroupList("ImpFrmID","从表单库导入",this.ImpNodeFrm,!1,u.srcFrmTree,u.srcFrmList),this.FileUpload("Imp","导入表单模板","请上传文件",this.Imp),this.TextBox1_Name("ImpEnsFrm","从实体类导入",this.ImpEnsFrm,"","","如：BP.Prot.Emps"),this.AddBlank("TableSrc","导入表结构",this.TableSrc),this.AddBlank("TableSrc.Tables","选择表",this.TableSrc_Tables),this.AddBlank("TableSrc.Tables.Fields","选择字段",this.TableSrc_Tables_Fields),this.AddGroup("B","表单导出"),this.AddBlank("Exp","导出",this.Exp)}GenerSorts(){return _(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,F,o,p,w){return _(this,null,function*(){const s=this.RequestVal("FrmID");if(e==="Imp"){const t=new c("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");t.AddFile(this.UploadFile),t.AddPara("FrmID",s);const r=yield t.DoMethodReturnString("Imp_LoadFrmTempleteFromLocalFile");return r.includes("err@")?new d(i.Error,r):new d(i.Message,r)}if(e==="ImpNodeFrm"||e==="ImpFrmID"||e==="ImpFlowFrom"){let t=o;if(e==="ImpNodeFrm"&&(t="ND"+o),e==="ImpFlowFrom"){const I=parseInt(parseInt(o)+"01"),h=new P(I);yield h.Retrieve(),t=h.NodeFrmID?h.NodeFrmID:"ND"+I}const r=new c("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");r.AddPara("FK_MapData",s),r.AddPara("FromFrmID",t),r.AddPara("IsClear",0),s.startsWith("ND")==!0&&s.endsWith("01")?r.AddPara("IsSetReadonly",1):r.AddPara("IsSetReadonly",0);const l=yield r.DoMethodReturnString("Imp_FromsCopyFrm");return new d(i.Reload,l)}if(e=="ImpEnsFrm"){const t=o,r=new c("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");r.AddPara("FrmID",s),r.AddPara("EnsName",t);const l=yield r.DoMethodReturnString("Imp_FrmEnsName");return new d(i.Message,l)}if(e==="Exp"){const t=new E("BP.Sys.MapData",s);yield t.Init();const r=new c("BP.WF.HttpHandler.WF_Admin_CCBPMDesigner");r.AddPara("FK_MapData",s);const l=yield r.DoMethodReturnString("DownFormTemplete");if(l.includes("url@")){const I=l.replace("url@","");return new d(i.GoToUrl,I)}return T(l,t.getData().Name+".xml","xml"),new d(i.DoNothing,"")}})}}export{H as GPN_FrmExpImp};
