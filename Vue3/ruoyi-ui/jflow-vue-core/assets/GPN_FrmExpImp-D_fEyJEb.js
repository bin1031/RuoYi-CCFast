var W=Object.defineProperty;var P=(I,d,t)=>d in I?W(I,d,{enumerable:!0,configurable:!0,writable:!0,value:t}):I[d]=t;var F=(I,d,t)=>P(I,typeof d!="symbol"?d+"":d,t);var h=(I,d,t)=>new Promise((o,i)=>{var c=e=>{try{s(t.next(e))}catch(r){i(r)}},y=e=>{try{s(t.throw(e))}catch(r){i(r)}},s=e=>e.done?o(e.value):Promise.resolve(e.value).then(c,y);s((t=t.apply(I,d)).next())});import A from"./Entity-D3D5sk8d.js";import{b8 as B,aQ as _,G as n,l as m,H as E}from"./entry/index-Co02YvdY-1732759190516.js";import{GroupField as b}from"./GroupField-BPZdp8W1.js";import{SFDBSrc as N}from"./SFDBSrc-Chf6tTk4.js";import u from"./Events-D9tOL1Ad.js";import{downloadByData as M}from"./download-CF6rfZTw.js";import O from"./BSEntities-CACMqhy7.js";import{Node as L}from"./Node-zOLDwC6Z.js";import"./Request-CRuEh_5z.js";import"./form-spZBi50h.js";import"./vue-Gs2A-FTJ.js";import"./antd-CjGRpSY6.js";import"./MapAttr-CxEclb1D.js";import"./EntityOID-g0aX7NkE.js";import"./MapData-DTvUmpn2.js";import"./EnumLab-CsLi93T0.js";import"./base64Conver-t-3tszFb.js";import"./EntityNodeID-DqaVHZ6O.js";class re extends B{constructor(){super("GPN_FrmExpImp");F(this,"Imp",`
  #### 帮助
   - 选择的模版文件必须是驰骋表单引擎导出的格式为 .xml 的文件.
   - **导入后会清空当前设计的元素.**
  `);F(this,"ImpNodeFrm",`
  #### 帮助
   - 选择下列节点所绑定的表单进行导入.
   
  `);F(this,"ImpIsReadOnly",`
  #### 帮助
   - 选择从表单库导入的表单是否可编辑.
   
  `);F(this,"TableSrc",`
  #### 帮助
  - 从数据表结构导入字段然后生成表单.
  - 选择表结构.
  `);F(this,"TableSrc_Tables",`
  #### 帮助
  - 选择表.
  `);F(this,"TableSrc_Tables_Fields",`
  #### 帮助
  - 选择字段.
  `);F(this,"ImpEnsFrm",`
  #### 帮助
  - 根据实体类的属性进行导入.
  `);F(this,"Exp",`
  #### 帮助
   - 表单导出.
   - 请点击下一步进行下载.  
  `);F(this,"WordImpHelpUn",`
   #### 帮助
   - 视频教程：https://drive.weixin.qq.com/s?k=AOsAZQczAAY4qqF3E1
   - 此功能使用到了OFFICE API,后台只能发布在安装office或wps的windows系统中
   - 此功能只支持docx操作
   - 通过识别定义的标志对word进行解析操作
       1.自动生成表单
       2.自动生成rtf模版，在运行=》列表 ，双击已生成的数据时 可以在左侧看到“rtf生成文档”打印按钮
   #### 标志介绍
   - .XY （表格标志）
       第一行第一列单元格内容以.XY结尾 (行标题和列标题共同组成主表字段，数据以表单的形式逐个录入)
      ![输入图片说明](/resource/WF/Admin/FrmLogic/ImpExp/xy1.png "屏幕截图.png") 
      ![输入图片说明](/resource/WF/Admin/FrmLogic/ImpExp/xy2.png "屏幕截图.png") 
      ![输入图片说明](/resource/WF/Admin/FrmLogic/ImpExp/xy3.png "屏幕截图.png") 
   - .X  （表格标志）
      第一行第一列单元格内容以.X结尾(行标题组成主表字段，数据以表单的形式逐个录入)
     ![输入图片说明](/resource/WF/Admin/FrmLogic/ImpExp/x1.png "屏幕截图.png") 
   - .T  （表格标志）
      第一行第一列单元格内容以.T结尾 (行标题组成主表字段，数据以表单的形式逐个录入) 
     ![输入图片说明](/resource/WF/Admin/FrmLogic/ImpExp/t1.png "屏幕截图.png") 
   - .DTL （表格标志）  
      第一行第一列单元格内容以.DTL结尾(行标题组成主表字段，数据以表格形式插入多行数据)
      ![输入图片说明](/resource/WF/Admin/FrmLogic/ImpExp/dtl.png "屏幕截图.png") 
   - .* (表格标志)
      以此开头的单元格内容会保留原数据不会处理  
   - #PIC# （图片标志）
      在word文档需要插入图片的地方录入此标志(支持多图片上传)
      ![输入图片说明](/resource/WF/Admin/FrmLogic/ImpExp/pic.png "屏幕截图.png") 
  `);this.PageTitle="模板导入导出"}Init(){return h(this,null,function*(){this.AddGroup("A","模板导入");const t=this.RequestVal("FlowNo");if(t){const r=`SELECT NodeID as No, Name FROM WF_Node WHERE FK_Flow='${t}'`;this.SelectItemsByList("ImpNodeFrm","从节点上导入",this.ImpNodeFrm,!1,r)}this.SelectItemsByGroupList("ImpFlowFrom","从其它流程导入",this.ImpNodeFrm,!1,"SELECT No,Name FROM WF_FlowSort ","SELECT No,Name,FK_FlowSort FROM WF_Flow ");const c=[{No:"0",Name:"只读"},{No:"1",Name:"可编辑"}];this.SelectItemsByGroupList("ImpFrmID","从表单库导入",this.ImpNodeFrm,!1,_.srcFrmTree,_.srcFrmList),this.SelectItemsByList("ImpFrmID.IsReadOnly","导入是否只读",this.ImpIsReadOnly,!1,JSON.stringify(c)),this.TextBox1_Name("ImpFrmIDInput","按表单ID导入","请输入表单ID","表单ID","","如：Frm_XXX"),this.SelectItemsByList("ImpFrmIDInput.IsReadOnly","导入是否只读",this.ImpIsReadOnly,!1,JSON.stringify(c)),this.FileUpload("Imp","导入表单模板","请上传文件",this.Imp),this.TextBox1_Name("ImpEnsFrm","从实体类导入",this.ImpEnsFrm,"className","","如：BP.Port.Emps"),this.SelectItemsByList("TableSrc","导入表结构",this.TableSrc,!1,"SELECT No, Name FROM Sys_SFDBSrc WHERE 1=1 "),this.SelectItemsByList("TableSrc.Tables","选择表",this.TableSrc_Tables,!1,this.GenerTables),this.SelectItemsByList("TableSrc.Tables.Fields","选择字段",this.TableSrc_Tables,!0,this.GenerTableFields),this.AddGroup("B","Office导入"),this.FileUpload("Excel","Excel表单模板","请上传Excel格式的表单模板","对excel内容作为表单的字段生成"),this.SelectItemsByList("Excel.FieldModel","选择模式",this.ImpNodeFrm,!1,"SELECT 0 AS No, '把列作为字段' AS Name FROM WF_Emp WHERE No='admin' UNION SELECT 1 AS No, '把内容作为字段' as Name FROM WF_Emp WHERE No='admin' "),this.SelectItemsByList("Excel.FieldModel.SelectField","选择字段",this.ImpNodeFrm,!0,this.GenerExcelFields),this.FileUpload("Word","Word表单模板","请上传Word格式的表单模板",this.WordImpHelpUn),this.SelectItemsByList("Word.FrmModel","表单模式",this.ImpNodeFrm,!1,"SELECT 0 AS No, '经典表单' AS Name FROM WF_Emp WHERE No='admin' "),this.AddGroup("C","表单模板导出","icon-layers"),this.AddBlank("ExpXml","导出xml模板",this.Exp),this.AddBlank("ExpExcel","导出Excel模板",this.Exp),this.AddGroup("D","表单数据导出","icon-directions"),this.AddBlank("ExpDataXml","导出xml格式",this.Exp),this.AddBlank("ExpDataExcel","导出Excel格式数据",this.Exp)})}GenerExcelFields(){return h(this,null,function*(){const t=this.RequestVal("FrmID")||this.RequestVal("PKVal"),o=new E("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");o.AddFile(this.UploadFile),o.AddPara("FrmID",t),o.AddPara("Model",this.RequestVal("tb1","Excel.FieldModel"));const i=yield o.DoMethodReturnString("Imp_ExcelFileds");return JSON.stringify(i)})}GenerTables(){return h(this,null,function*(){const t=this.RequestVal("tb1","TableSrc"),o=new N(t);yield o.RetrieveFromDBSources();const i=yield o.GenerTables();return JSON.stringify(i)})}GenerTableFields(){return h(this,null,function*(){const t=this.RequestVal("tb1","TableSrc"),o=this.RequestVal("tb1","TableSrc.Tables"),i=new N(t);yield i.RetrieveFromDBSources();const c=yield i.GenerTableFields(o);return JSON.stringify(c)})}GenerSorts(){return h(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,o,i,c,y){return h(this,null,function*(){const s=this.RequestVal("FrmID")||this.RequestVal("PKVal");if(t=="Word.FrmModel"){const e=new E("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");e.AddFile(this.UploadFile),e.AddPara("FrmID",s),e.AddPara("FrmModel",i);const r=yield e.DoMethodReturnString("Imp_WordFileSaveIt");return u.emit("reloadForm"),r.includes("err@")?new n(m.Error,r):new n(m.Message,r)}if(t=="Excel.FieldModel.SelectField"){const e=new E("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");e.AddFile(this.UploadFile),e.AddPara("FrmID",s),e.AddPara("Fields",i);const r=yield e.DoMethodReturnString("Imp_ExcelFileSaveIt");return u.emit("reloadForm"),r.includes("err@")?new n(m.Error,r):new n(m.Message,r)}if(t==="Imp"){const e=new E("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");e.AddFile(this.UploadFile),e.AddPara("FrmID",s);const r=yield e.DoMethodReturnString("Imp_LoadFrmTempleteFromLocalFile");return u.emit("reloadForm"),r.includes("err@")?new n(m.Error,r):new n(m.Message,r)}if(t==="ImpNodeFrm"||t==="ImpFrmIDInput.IsReadOnly"||t==="ImpFrmID.IsReadOnly"||t==="ImpFlowFrom"){let e,r;if(t==="ImpFrmID.IsReadOnly"&&(e=this.RequestVal("tb1","ImpFrmID"),r=this.RequestVal("tb1","ImpFrmID.IsReadOnly")),t==="ImpFrmIDInput.IsReadOnly"&&(e=this.RequestVal("tb1","ImpFrmIDInput"),r=this.RequestVal("tb1","ImpFrmIDInput.IsReadOnly")),t==="ImpNodeFrm"&&(e="ND"+i),t==="ImpFlowFrom"){const S=parseInt(parseInt(i)+"01"),x=new L(S);yield x.Retrieve(),e=x.NodeFrmID?x.NodeFrmID:"ND"+S}const a=new E("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");a.AddPara("FK_MapData",s),a.AddPara("FromFrmID",e),a.AddPara("IsClear",0),s.startsWith("ND")==!0&&s.endsWith("01")||parseInt(r)?a.AddPara("IsSetReadonly",0):a.AddPara("IsSetReadonly",1);const D=yield a.DoMethodReturnString("Imp_FromsCopyFrm");return u.emit("reloadForm"),new n(m.Reload,D)}if(t=="ImpEnsFrm"){const e=i,r=new E("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");r.AddPara("FrmID",s),r.AddPara("EnsName",e);const a=yield r.DoMethodReturnString("Imp_FrmEnsName");return u.emit("reloadForm"),new n(m.Message,a)}if(t=="TableSrc.Tables.Fields"){const e=i,r=c,a=new O("BP.Sys.GroupFields");yield a.Retrieve("FrmID",s);const D=a.getData();let S=0;if(D.length==0){const l=new b;l.Lab="基本信息",l.FrmID=s,l.Idx=1,yield l.DirectInsert(),S=l.OID}else S=D[0].OID;const x=e.split(","),T=r.split(",");for(let l=0;l<x.length;l++){const f=x[l].split("="),g=T[l],w=new A("BP.Sys.MapAttr"),R=`${s}_${f[0]}`;if(w.setPK(R),!(yield w.RetrieveFromDBSources())){const p=w.getData();p.KeyOfEn=f[0],f[1]==="varchar"&&(p.MyDataType=1),f[1]==="int"&&(p.MyDataType=2),p.GroupID=S,p.Idx=l,p.MyPK=R,p.FrmID=s,p.FK_MapData=s,p.Name=g,yield w.Insert()}u.emit("reloadForm")}return new n(m.Message,"导入成功.")}if(t==="ExpExcel"){alert("尚未实现.");return}if(t==="ExpXml"){const e=new A("BP.Sys.MapData",s);yield e.Init();const r=new E("BP.WF.HttpHandler.WF_Admin_CCBPMDesigner");r.AddPara("FK_MapData",s);const a=yield r.DoMethodReturnString("DownFormTemplete");if(a.includes("url@")){const D=a.replace("url@","");return new n(m.GoToUrl,D)}return M(a,e.getData().Name+".xml","xml"),u.emit("reloadForm"),new n(m.DoNothing,"")}})}}export{re as GPN_FrmExpImp};
