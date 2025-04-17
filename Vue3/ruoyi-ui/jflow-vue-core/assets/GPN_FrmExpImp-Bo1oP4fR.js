var b=Object.defineProperty;var B=(y,I,e)=>I in y?b(y,I,{enumerable:!0,configurable:!0,writable:!0,value:e}):y[I]=e;var D=(y,I,e)=>B(y,typeof I!="symbol"?I+"":I,e);var f=(y,I,e)=>new Promise((a,s)=>{var m=t=>{try{i(e.next(t))}catch(r){s(r)}},N=t=>{try{i(e.throw(t))}catch(r){s(r)}},i=t=>t.done?a(t.value):Promise.resolve(t.value).then(m,N);i((e=e.apply(y,I)).next())});import g from"./Entity-BdGSpyl9.js";import{P as W,F as M,H as T,G as p,l as F,D as R}from"./entry/index-UPvV1eud-1744855712139.js";import{GroupField as O}from"./GroupField-D0KU8ulA.js";import{SFDBSrc as P}from"./SFDBSrc-BXTNwHWr.js";import{SFColumns as q,SFColumn as L}from"./SFColumn-BQ49BbaL.js";import w from"./Events-D9tOL1Ad.js";import{downloadByData as G}from"./download-WakCkM30.js";import H from"./BSEntities-D9ea5GkS.js";import{Node as K}from"./Node-lxDFnwzE.js";import"./Request-BRD9zhIr.js";import"./form-B9PcnH0C.js";import"./vue-DEq9IAYv.js";import"./antd-CuKVyN6-.js";import"./MapAttr-CqupD4Td.js";import"./EntityOID-Cl1gh9_h.js";import"./MapData-B1KZs4To.js";import"./EnumLab-CsLi93T0.js";import"./base64Conver-t-3tszFb.js";import"./EntityNodeID-BP3E72PY.js";class oe extends W{constructor(){super("GPN_FrmExpImp");D(this,"Imp",`
  #### 帮助
   - 选择的模版文件必须是驰骋表单引擎导出的格式为 .xml 的文件.
   - **导入后会清空当前设计的元素.**
  `);D(this,"ImpNodeFrm",`
  #### 帮助
   - 选择下列节点所绑定的表单进行导入.
   
  `);D(this,"ImpIsReadOnly",`
  #### 帮助
   - 选择从表单库导入的表单是否可编辑.
   
  `);D(this,"TableSrc",`
  #### 帮助
  - 从数据表结构导入字段然后生成表单.
  - 选择表结构.
  `);D(this,"TableSrc_Tables",`
  #### 帮助
  - 选择表.
  `);D(this,"TableSrc_Tables_Fields",`
  #### 帮助
  - 选择字段.
  `);D(this,"ImpEnsFrm",`
  #### 帮助
  - 根据实体类的属性进行导入.
  `);D(this,"Exp",`
  #### 帮助
   - 表单导出.
   - 请点击下一步进行下载.  
  `);D(this,"WordImpHelpUn",`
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
      ![输入图片说明](./resource/WF/Admin/FrmLogic/ImpExp/xy1.png "屏幕截图.png") 
      ![输入图片说明](./resource/WF/Admin/FrmLogic/ImpExp/xy2.png "屏幕截图.png") 
      ![输入图片说明](./resource/WF/Admin/FrmLogic/ImpExp/xy3.png "屏幕截图.png") 
   - .X  （表格标志）
      第一行第一列单元格内容以.X结尾(行标题组成主表字段，数据以表单的形式逐个录入)
     ![输入图片说明](./resource/WF/Admin/FrmLogic/ImpExp/x1.png "屏幕截图.png") 
   - .T  （表格标志）
      第一行第一列单元格内容以.T结尾 (行标题组成主表字段，数据以表单的形式逐个录入) 
     ![输入图片说明](./resource/WF/Admin/FrmLogic/ImpExp/t1.png "屏幕截图.png") 
   - .DTL （表格标志）  
      第一行第一列单元格内容以.DTL结尾(行标题组成主表字段，数据以表格形式插入多行数据)
      ![输入图片说明](./resource/WF/Admin/FrmLogic/ImpExp/dtl.png "屏幕截图.png") 
   - .* (表格标志)
      以此开头的单元格内容会保留原数据不会处理  
   - #PIC# （图片标志）
      在word文档需要插入图片的地方录入此标志(支持多图片上传)
      ![输入图片说明](./resource/WF/Admin/FrmLogic/ImpExp/pic.png "屏幕截图.png") 
  `);this.PageTitle="模板导入导出"}Init(){return f(this,null,function*(){this.AddGroup("A","模板导入");const e=[{No:"0",Name:"只读"},{No:"1",Name:"可编辑"}],a=this.RequestVal("FlowNo");if(a){const S=`SELECT NodeID as No, Name FROM WF_Node WHERE FK_Flow='${a}'`;this.SelectItemsByList("ImpNodeFrm","从节点上导入",this.ImpNodeFrm,!1,S),this.SelectItemsByList("ImpNodeFrm.IsReadOnly","导入是否只读",this.ImpIsReadOnly,!1,JSON.stringify(e))}this.SelectItemsByGroupList("ImpFlowFrom","从其它流程导入",this.ImpNodeFrm,!1,"SELECT No,Name FROM WF_FlowSort ","SELECT No,Name,FK_FlowSort FROM WF_Flow "),this.SelectItemsByGroupList("ImpFrmID","从表单库导入",this.ImpNodeFrm,!1,M.srcFrmTree,M.srcFrmList),this.SelectItemsByList("ImpFrmID.IsReadOnly","导入是否只读",this.ImpIsReadOnly,!1,JSON.stringify(e)),this.TextBox1_Name("ImpFrmIDInput","按表单ID导入","请输入表单ID","表单ID","","如：Frm_XXX"),this.SelectItemsByList("ImpFrmIDInput.IsReadOnly","导入是否只读",this.ImpIsReadOnly,!1,JSON.stringify(e)),this.FileUpload("Imp","导入表单模板","请上传文件",this.Imp),this.AddIcon("icon-magic-wand","Imp"),this.TextBox1_Name("ImpEnsFrm","从实体类导入",this.ImpEnsFrm,"className","","如：BP.Port.Emps"),this.SelectItemsByList("TableSrc","导入表结构",this.TableSrc,!1,"SELECT No, Name FROM Sys_SFDBSrc WHERE 1=1 AND DBSrcType!='WebApi' "),this.AddIcon("icon-calendar","TableSrc"),this.Table("TableSrc.Tables","选择表",this.TableSrc_Tables,!1,this.GenerTables),this.SelectItemsByList("TableSrc.Tables.Fields","选择字段",this.TableSrc_Tables,!0,this.GenerTableFields),this.SelectItemsByGroupList("SFSearch","导入查询",this.TableSrc,!0,"SELECT No, Name FROM Sys_SFDBSrc WHERE 1=1 ","SELECT No, Name,FK_SFDBSrc FROM Sys_SFSearch WHERE 1=1 ",!0),this.AddIcon("icon-magnifier-add","SFSearch"),this.SelectItemsByList("SFSearch.Fields","选择字段",this.TableSrc_Tables,!0,this.GenerSFSearchFields,!0,!1),this.AddGroup("B","Office导入"),this.FileUpload("Excel","Excel表单模板","请上传Excel格式的表单模板","对excel内容作为表单的字段生成"),this.SelectItemsByList("Excel.FieldModel","选择模式",this.ImpNodeFrm,!1,"SELECT 0 AS No, '把列作为字段' AS Name FROM WF_Emp WHERE No='admin' UNION SELECT 1 AS No, '把内容作为字段' as Name FROM WF_Emp WHERE No='admin' "),this.SelectItemsByList("Excel.FieldModel.SelectField","选择字段",this.ImpNodeFrm,!0,this.GenerExcelFields),this.FileUpload("Word","Word表单模板","请上传Word格式的表单模板",this.WordImpHelpUn),this.SelectItemsByList("Word.FrmModel","表单模式",this.ImpNodeFrm,!1,"SELECT 0 AS No, '经典表单' AS Name FROM WF_Emp WHERE No='admin' "),this.AddGroup("C","表单模板导出","icon-layers"),this.AddBlank("ExpXml","导出xml模板",this.Exp),this.AddBlank("ExpExcel","导出Excel模板",this.Exp),this.AddGroup("D","表单数据导出","icon-directions"),this.AddBlank("ExpDataXml","导出xml格式",this.Exp),this.AddBlank("ExpDataExcel","导出Excel格式数据",this.Exp)})}GenerExcelFields(){return f(this,null,function*(){const e=this.RequestVal("FrmID")||this.RequestVal("PKVal"),a=new T("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");a.AddFile(this.UploadFile),a.AddPara("FrmID",e),a.AddPara("Model",this.RequestVal("tb1","Excel.FieldModel"));const s=yield a.DoMethodReturnString("Imp_ExcelFileds");return JSON.stringify(s)})}GenerTables(){return f(this,null,function*(){const e=this.RequestVal("tb1","TableSrc"),a=new P(e);yield a.RetrieveFromDBSources();const s=yield a.GenerTables();return JSON.stringify(s)})}GenerTableFields(){return f(this,null,function*(){const e=this.RequestVal("tb1","TableSrc"),a=this.RequestVal("tb1","TableSrc.Tables"),s=new P(e);yield s.RetrieveFromDBSources();const m=yield s.GenerTableFields(a);return JSON.stringify(m)})}GenerSFSearchFields(){return f(this,null,function*(){const e=this.RequestVal("tb1","SFSearch"),a=new q;yield a.Retrieve("RefPKVal",e);for(let s=0;s<a.length;s++){const m=a[s];m.No=m.AttrKey,m.Name=m.AttrName}return JSON.stringify(a)})}GenerSorts(){return f(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,a,s,m,N){return f(this,null,function*(){const i=this.RequestVal("FrmID")||this.RequestVal("PKVal");if(e=="Word.FrmModel"){const t=new T("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");t.AddFile(this.UploadFile),t.AddPara("FrmID",i),t.AddPara("FrmModel",s);const r=yield t.DoMethodReturnString("Imp_WordFileSaveIt");return w.emit("reloadForm"),r.includes("err@")?new p(F.Error,r):new p(F.Message,r)}if(e=="Excel.FieldModel.SelectField"){const t=new T("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");t.AddFile(this.UploadFile),t.AddPara("FrmID",i),t.AddPara("Fields",s);const r=yield t.DoMethodReturnString("Imp_ExcelFileSaveIt");return w.emit("reloadForm"),r.includes("err@")?new p(F.Error,r):new p(F.Message,r)}if(e==="Imp"){const t=new T("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");t.AddFile(this.UploadFile),t.AddPara("FrmID",i);const r=yield t.DoMethodReturnString("Imp_LoadFrmTempleteFromLocalFile");return w.emit("reloadForm"),r.includes("err@")?new p(F.Error,r):new p(F.Message,r)}if(e==="ImpNodeFrm.IsReadOnly"||e==="ImpFrmIDInput.IsReadOnly"||e==="ImpFrmID.IsReadOnly"||e==="ImpFlowFrom"){let t,r;if(e==="ImpFrmID.IsReadOnly"&&(t=this.RequestVal("tb1","ImpFrmID"),r=this.RequestVal("tb1","ImpFrmID.IsReadOnly")),e==="ImpFrmIDInput.IsReadOnly"&&(t=this.RequestVal("tb1","ImpFrmIDInput"),r=this.RequestVal("tb1","ImpFrmIDInput.IsReadOnly")),e==="ImpNodeFrm.IsReadOnly"&&(t="ND"+this.RequestVal("tb1","ImpNodeFrm"),r=this.RequestVal("tb1","ImpNodeFrm.IsReadOnly")),e==="ImpFlowFrom"){const o=parseInt(parseInt(s)+"01"),E=new K(o);yield E.Retrieve(),t=E.NodeFrmID?E.NodeFrmID:"ND"+o}const n=new T("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");n.AddPara("FK_MapData",i),n.AddPara("FromFrmID",t),n.AddPara("IsClear",0),n.AddPara("IsSetReadonly",r==="1"?0:1);const S=yield n.DoMethodReturnString("Imp_FromsCopyFrm");return w.emit("reloadForm"),new p(F.Reload,S)}if(e=="ImpEnsFrm"){const t=s,r=new T("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");r.AddPara("FrmID",i),r.AddPara("EnsName",t);const n=yield r.DoMethodReturnString("Imp_FrmEnsName");return w.emit("reloadForm"),new p(F.Message,n)}if(e=="TableSrc.Tables.Fields"){const t=s,r=m,n=new H("BP.Sys.GroupFields");yield n.Retrieve("FrmID",i);const S=n.getData();let o=0;if(S.length==0){const l=new O;l.Lab="基本信息",l.FrmID=i,l.Idx=1,yield l.DirectInsert(),o=l.OID}else o=S[0].OID;const E=t.split(","),x=r.split(",");for(let l=0;l<E.length;l++){const c=E[l].split("="),_=x[l],u=new g("BP.Sys.MapAttr"),A=`${i}_${c[0]}`;if(u.setPK(A),!(yield u.RetrieveFromDBSources())){const h=u.getData();h.KeyOfEn=c[0],c[1]==="varchar"&&(h.MyDataType=1),c[1]==="int"&&(h.MyDataType=2),h.GroupID=o,h.Idx=l,h.MyPK=A,h.FrmID=i,h.FK_MapData=i,h.Name=_,yield u.Insert()}w.emit("reloadForm")}return new p(F.Message,"导入成功.")}if(e=="SFSearch.Fields"){const t=s,r=m,n=t.split(","),S=r.split(","),o=new L,E=this.RequestVal("tb1","SFSearch");let x="";for(let l=0;l<n.length;l++){const c=n[l],_=S[l];o.MyPK=E+"_"+c,yield o.RetrieveFromDBSources();const u=new g("BP.Sys.MapAttr"),A=`${i}_${c}`;if(u.setPK(A),(yield u.RetrieveFromDBSources())==1){x+="字段:"+c+"已经存在.";continue}o.MyPK=c,yield o.RetrieveFromDBSources();const d=u.getData();d.KeyOfEn=c,o.DataType=="String"&&(d.MyDataType=R.AppString),o.DataType=="Int"&&(d.MyDataType=R.AppInt),o.DataType=="Float"&&(d.MyDataType=R.AppFloat),o.DataType=="DateTime"&&(d.MyDataType=R.AppDateTime),o.DataType=="Date"&&(d.MyDataType=R.AppDate),o.DataType=="Double"&&(d.MyDataType=R.AppDouble),d.Idx=l,d.MyPK=A,d.FrmID=i,d.FK_MapData=i,d.Name=_,yield u.Insert(),x+="字段:"+c+"导入成功."}return w.emit("reloadForm"),new p(F.Message,"导入信息如下:"+x)}if(e==="ExpExcel"){alert("尚未实现.");return}if(e==="ExpXml"){const t=new g("BP.Sys.MapData",i);yield t.Init();const r=new T("BP.WF.HttpHandler.WF_Admin_CCBPMDesigner");r.AddPara("FK_MapData",i);const n=yield r.DoMethodReturnString("DownFormTemplete");if(n.includes("url@")){const S=n.replace("url@","");return new p(F.GoToUrl,S)}return G(n,t.getData().Name+".xml","xml"),w.emit("reloadForm"),new p(F.DoNothing,"")}})}}export{oe as GPN_FrmExpImp};
