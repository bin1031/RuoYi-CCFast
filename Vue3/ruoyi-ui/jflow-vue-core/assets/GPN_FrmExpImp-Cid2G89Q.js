var B=Object.defineProperty;var b=(E,I,e)=>I in E?B(E,I,{enumerable:!0,configurable:!0,writable:!0,value:e}):E[I]=e;var D=(E,I,e)=>b(E,typeof I!="symbol"?I+"":I,e);var f=(E,I,e)=>new Promise((n,s)=>{var m=t=>{try{a(e.next(t))}catch(r){s(r)}},N=t=>{try{a(e.throw(t))}catch(r){s(r)}},a=t=>t.done?n(t.value):Promise.resolve(t.value).then(m,N);a((e=e.apply(E,I)).next())});import g from"./Entity-BYFo9vtq.js";import{ba as W,aR as M,G as p,l as F,D as x,H as T}from"./entry/index-CPYS8kCF-1740047470353.js";import{GroupField as O}from"./GroupField-iZ7WkNNr.js";import{SFDBSrc as P}from"./SFDBSrc-D02VIm5o.js";import{SFColumns as q,SFColumn as L}from"./SFColumn-BIr7aLKc.js";import w from"./Events-D9tOL1Ad.js";import{downloadByData as G}from"./download-DBzo-ZJb.js";import H from"./BSEntities-BLB--Y3l.js";import{Node as K}from"./Node-BGJHNRPH.js";import"./Request-2-br4gmx.js";import"./form-FzuIwKqV.js";import"./vue-Gs2A-FTJ.js";import"./antd-BjVZPC8d.js";import"./MapAttr-B7ZYeCFv.js";import"./EntityOID-BWlTlG2N.js";import"./MapData-DyQ9_fTS.js";import"./EnumLab-CsLi93T0.js";import"./base64Conver-t-3tszFb.js";import"./EntityNodeID-CNr_09LA.js";class oe extends W{constructor(){super("GPN_FrmExpImp");D(this,"Imp",`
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
  `);this.PageTitle="模板导入导出"}Init(){return f(this,null,function*(){this.AddGroup("A","模板导入");const e=this.RequestVal("FlowNo");if(e){const S=`SELECT NodeID as No, Name FROM WF_Node WHERE FK_Flow='${e}'`;this.SelectItemsByList("ImpNodeFrm","从节点上导入",this.ImpNodeFrm,!1,S)}this.SelectItemsByGroupList("ImpFlowFrom","从其它流程导入",this.ImpNodeFrm,!1,"SELECT No,Name FROM WF_FlowSort ","SELECT No,Name,FK_FlowSort FROM WF_Flow ");const m=[{No:"0",Name:"只读"},{No:"1",Name:"可编辑"}];this.SelectItemsByGroupList("ImpFrmID","从表单库导入",this.ImpNodeFrm,!1,M.srcFrmTree,M.srcFrmList),this.SelectItemsByList("ImpFrmID.IsReadOnly","导入是否只读",this.ImpIsReadOnly,!1,JSON.stringify(m)),this.TextBox1_Name("ImpFrmIDInput","按表单ID导入","请输入表单ID","表单ID","","如：Frm_XXX"),this.SelectItemsByList("ImpFrmIDInput.IsReadOnly","导入是否只读",this.ImpIsReadOnly,!1,JSON.stringify(m)),this.FileUpload("Imp","导入表单模板","请上传文件",this.Imp),this.AddIcon("icon-magic-wand","Imp"),this.TextBox1_Name("ImpEnsFrm","从实体类导入",this.ImpEnsFrm,"className","","如：BP.Port.Emps"),this.SelectItemsByList("TableSrc","导入表结构",this.TableSrc,!1,"SELECT No, Name FROM Sys_SFDBSrc WHERE 1=1 AND DBSrcType!='WebApi' "),this.AddIcon("icon-calendar","TableSrc"),this.Table("TableSrc.Tables","选择表",this.TableSrc_Tables,!1,this.GenerTables),this.SelectItemsByList("TableSrc.Tables.Fields","选择字段",this.TableSrc_Tables,!0,this.GenerTableFields),this.SelectItemsByGroupList("SFSearch","导入查询",this.TableSrc,!0,"SELECT No, Name FROM Sys_SFDBSrc WHERE 1=1 ","SELECT No, Name,FK_SFDBSrc FROM Sys_SFSearch WHERE 1=1 ",!0),this.AddIcon("icon-magnifier-add","SFSearch"),this.SelectItemsByList("SFSearch.Fields","选择字段",this.TableSrc_Tables,!0,this.GenerSFSearchFields,!0,!1),this.AddGroup("B","Office导入"),this.FileUpload("Excel","Excel表单模板","请上传Excel格式的表单模板","对excel内容作为表单的字段生成"),this.SelectItemsByList("Excel.FieldModel","选择模式",this.ImpNodeFrm,!1,"SELECT 0 AS No, '把列作为字段' AS Name FROM WF_Emp WHERE No='admin' UNION SELECT 1 AS No, '把内容作为字段' as Name FROM WF_Emp WHERE No='admin' "),this.SelectItemsByList("Excel.FieldModel.SelectField","选择字段",this.ImpNodeFrm,!0,this.GenerExcelFields),this.FileUpload("Word","Word表单模板","请上传Word格式的表单模板",this.WordImpHelpUn),this.SelectItemsByList("Word.FrmModel","表单模式",this.ImpNodeFrm,!1,"SELECT 0 AS No, '经典表单' AS Name FROM WF_Emp WHERE No='admin' "),this.AddGroup("C","表单模板导出","icon-layers"),this.AddBlank("ExpXml","导出xml模板",this.Exp),this.AddBlank("ExpExcel","导出Excel模板",this.Exp),this.AddGroup("D","表单数据导出","icon-directions"),this.AddBlank("ExpDataXml","导出xml格式",this.Exp),this.AddBlank("ExpDataExcel","导出Excel格式数据",this.Exp)})}GenerExcelFields(){return f(this,null,function*(){const e=this.RequestVal("FrmID")||this.RequestVal("PKVal"),n=new T("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");n.AddFile(this.UploadFile),n.AddPara("FrmID",e),n.AddPara("Model",this.RequestVal("tb1","Excel.FieldModel"));const s=yield n.DoMethodReturnString("Imp_ExcelFileds");return JSON.stringify(s)})}GenerTables(){return f(this,null,function*(){const e=this.RequestVal("tb1","TableSrc"),n=new P(e);yield n.RetrieveFromDBSources();const s=yield n.GenerTables();return JSON.stringify(s)})}GenerTableFields(){return f(this,null,function*(){const e=this.RequestVal("tb1","TableSrc"),n=this.RequestVal("tb1","TableSrc.Tables"),s=new P(e);yield s.RetrieveFromDBSources();const m=yield s.GenerTableFields(n);return JSON.stringify(m)})}GenerSFSearchFields(){return f(this,null,function*(){const e=this.RequestVal("tb1","SFSearch"),n=new q;yield n.Retrieve("RefPKVal",e);for(let s=0;s<n.length;s++){const m=n[s];m.No=m.AttrKey,m.Name=m.AttrName}return JSON.stringify(n)})}GenerSorts(){return f(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,n,s,m,N){return f(this,null,function*(){const a=this.RequestVal("FrmID")||this.RequestVal("PKVal");if(e=="Word.FrmModel"){const t=new T("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");t.AddFile(this.UploadFile),t.AddPara("FrmID",a),t.AddPara("FrmModel",s);const r=yield t.DoMethodReturnString("Imp_WordFileSaveIt");return w.emit("reloadForm"),r.includes("err@")?new p(F.Error,r):new p(F.Message,r)}if(e=="Excel.FieldModel.SelectField"){const t=new T("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");t.AddFile(this.UploadFile),t.AddPara("FrmID",a),t.AddPara("Fields",s);const r=yield t.DoMethodReturnString("Imp_ExcelFileSaveIt");return w.emit("reloadForm"),r.includes("err@")?new p(F.Error,r):new p(F.Message,r)}if(e==="Imp"){const t=new T("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");t.AddFile(this.UploadFile),t.AddPara("FrmID",a);const r=yield t.DoMethodReturnString("Imp_LoadFrmTempleteFromLocalFile");return w.emit("reloadForm"),r.includes("err@")?new p(F.Error,r):new p(F.Message,r)}if(e==="ImpNodeFrm"||e==="ImpFrmIDInput.IsReadOnly"||e==="ImpFrmID.IsReadOnly"||e==="ImpFlowFrom"){let t,r;if(e==="ImpFrmID.IsReadOnly"&&(t=this.RequestVal("tb1","ImpFrmID"),r=this.RequestVal("tb1","ImpFrmID.IsReadOnly")),e==="ImpFrmIDInput.IsReadOnly"&&(t=this.RequestVal("tb1","ImpFrmIDInput"),r=this.RequestVal("tb1","ImpFrmIDInput.IsReadOnly")),e==="ImpNodeFrm"&&(t="ND"+s),e==="ImpFlowFrom"){const o=parseInt(parseInt(s)+"01"),y=new K(o);yield y.Retrieve(),t=y.NodeFrmID?y.NodeFrmID:"ND"+o}const i=new T("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");i.AddPara("FK_MapData",a),i.AddPara("FromFrmID",t),i.AddPara("IsClear",0),a.startsWith("ND")==!0&&a.endsWith("01")||parseInt(r)?i.AddPara("IsSetReadonly",0):i.AddPara("IsSetReadonly",1);const S=yield i.DoMethodReturnString("Imp_FromsCopyFrm");return w.emit("reloadForm"),new p(F.Reload,S)}if(e=="ImpEnsFrm"){const t=s,r=new T("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");r.AddPara("FrmID",a),r.AddPara("EnsName",t);const i=yield r.DoMethodReturnString("Imp_FrmEnsName");return w.emit("reloadForm"),new p(F.Message,i)}if(e=="TableSrc.Tables.Fields"){const t=s,r=m,i=new H("BP.Sys.GroupFields");yield i.Retrieve("FrmID",a);const S=i.getData();let o=0;if(S.length==0){const l=new O;l.Lab="基本信息",l.FrmID=a,l.Idx=1,yield l.DirectInsert(),o=l.OID}else o=S[0].OID;const y=t.split(","),A=r.split(",");for(let l=0;l<y.length;l++){const c=y[l].split("="),_=A[l],u=new g("BP.Sys.MapAttr"),R=`${a}_${c[0]}`;if(u.setPK(R),!(yield u.RetrieveFromDBSources())){const h=u.getData();h.KeyOfEn=c[0],c[1]==="varchar"&&(h.MyDataType=1),c[1]==="int"&&(h.MyDataType=2),h.GroupID=o,h.Idx=l,h.MyPK=R,h.FrmID=a,h.FK_MapData=a,h.Name=_,yield u.Insert()}w.emit("reloadForm")}return new p(F.Message,"导入成功.")}if(e=="SFSearch.Fields"){const t=s,r=m,i=t.split(","),S=r.split(","),o=new L,y=this.RequestVal("tb1","SFSearch");let A="";for(let l=0;l<i.length;l++){const c=i[l],_=S[l];o.MyPK=y+"_"+c,yield o.RetrieveFromDBSources();const u=new g("BP.Sys.MapAttr"),R=`${a}_${c}`;if(u.setPK(R),(yield u.RetrieveFromDBSources())==1){A+="字段:"+c+"已经存在.";continue}o.MyPK=c,yield o.RetrieveFromDBSources();const d=u.getData();d.KeyOfEn=c,o.DataType=="String"&&(d.MyDataType=x.AppString),o.DataType=="Int"&&(d.MyDataType=x.AppInt),o.DataType=="Float"&&(d.MyDataType=x.AppFloat),o.DataType=="DateTime"&&(d.MyDataType=x.AppDateTime),o.DataType=="Date"&&(d.MyDataType=x.AppDate),o.DataType=="Double"&&(d.MyDataType=x.AppDouble),d.Idx=l,d.MyPK=R,d.FrmID=a,d.FK_MapData=a,d.Name=_,yield u.Insert(),A+="字段:"+c+"导入成功."}return w.emit("reloadForm"),new p(F.Message,"导入信息如下:"+A)}if(e==="ExpExcel"){alert("尚未实现.");return}if(e==="ExpXml"){const t=new g("BP.Sys.MapData",a);yield t.Init();const r=new T("BP.WF.HttpHandler.WF_Admin_CCBPMDesigner");r.AddPara("FK_MapData",a);const i=yield r.DoMethodReturnString("DownFormTemplete");if(i.includes("url@")){const S=i.replace("url@","");return new p(F.GoToUrl,S)}return G(i,t.getData().Name+".xml","xml"),w.emit("reloadForm"),new p(F.DoNothing,"")}})}}export{oe as GPN_FrmExpImp};
