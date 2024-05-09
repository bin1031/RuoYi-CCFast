var P=Object.defineProperty;var y=(c,m,t)=>m in c?P(c,m,{enumerable:!0,configurable:!0,writable:!0,value:t}):c[m]=t;var F=(c,m,t)=>(y(c,typeof m!="symbol"?m+"":m,t),t);var h=(c,m,t)=>new Promise((i,o)=>{var S=e=>{try{s(t.next(e))}catch(r){o(r)}},x=e=>{try{s(t.throw(e))}catch(r){o(r)}},s=e=>e.done?i(e.value):Promise.resolve(e.value).then(S,x);s((t=t.apply(c,m)).next())});import _ from"./Entity-njoJtyZf.js";import{G as T,H as u}from"./entry/index-BSHCvnYS-1715227668914.js";import{GroupField as R}from"./GroupField-BVFleH73.js";import{S as N}from"./Map-DaJJGl-W.js";import{PageBaseGroupNew as B,GPNReturnObj as n,GPNReturnType as l}from"./PageBaseGroupNew-C1f2Dqas.js";import{downloadByData as M}from"./download-C-0_OQ1q.js";import b from"./BSEntities-CwDP69ae.js";import{Node as L}from"./Node-Bhlxd_Co.js";import"./Request-CUBTxlaS.js";import"./Events-D9tOL1Ad.js";import"./form-W8AqVxcG.js";import"./vue-BELWaG5H.js";import"./antd-CNeq-Lum.js";import"./UAC-BLq0l7mQ.js";import"./BSEntity-BjZ0MsOq.js";import"./EntityOID-CHIkRc-b.js";import"./Entities-CcpKESzn.js";import"./MapData-69kiXywB.js";import"./EntityNoName-0NWMTgM7.js";import"./EnumLab-s73159Ri.js";import"./GloComm-DbmZApo7.js";import"./FrmTrack-BN2ze9dg.js";import"./DBAccess-Doz6vvk5.js";import"./EntityMyPK-CjrjYcEL.js";import"./Attrs-B3EJItRE.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-5-n6SgZE.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-BCt6vpgE.js";import"./EnMapExt-DiN_7kQJ.js";import"./Group-D-E0jV6Y.js";import"./Page-BJaEdL3h.js";import"./EnumLab-mdeofZu2.js";import"./base64Conver-t-3tszFb.js";import"./EntityNodeID-DygLI5Aj.js";class we extends B{constructor(){super("GPN_FrmExpImp");F(this,"Imp",`
  #### 帮助
   - 选择的模版文件必须是驰骋表单引擎导出的格式为 .xml 的文件.
   - **导入后会清空当前设计的元素.**
  `);F(this,"ImpNodeFrm",`
  #### 帮助
   - 选择下列节点所绑定的表单进行导入.
   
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
  `);this.PageTitle="模板导入导出"}Init(){return h(this,null,function*(){this.AddGroup("A","模板导入");const t=this.RequestVal("FlowNo");if(t){const e=`SELECT NodeID as No, Name FROM WF_Node WHERE FK_Flow='${t}'`;this.SelectItemsByList("ImpNodeFrm","从节点上导入",this.ImpNodeFrm,!1,e)}this.SelectItemsByGroupList("ImpFlowFrom","从其它流程导入",this.ImpNodeFrm,!1,"SELECT No,Name FROM WF_FlowSort ","SELECT No,Name,FK_FlowSort FROM WF_Flow "),this.SelectItemsByGroupList("ImpFrmID","从表单库导入",this.ImpNodeFrm,!1,T.srcFrmTree,T.srcFrmList),this.FileUpload("Imp","导入表单模板","请上传文件",this.Imp),this.TextBox1_Name("ImpEnsFrm","从实体类导入",this.ImpEnsFrm,"className","","如：BP.Port.Emps"),this.SelectItemsByList("TableSrc","导入表结构",this.TableSrc,!1,"SELECT No, Name FROM Sys_SFDBSrc WHERE 1=1 "),this.SelectItemsByList("TableSrc.Tables","选择表",this.TableSrc_Tables,!1,this.GenerTables),this.SelectItemsByList("TableSrc.Tables.Fields","选择字段",this.TableSrc_Tables,!0,this.GenerTableFields),this.AddGroup("B","Office导入导出"),this.FileUpload("Excel","Excel表单模板","请上传Excel格式的表单模板",this.HelpUn),this.SelectItemsByList("Excel.FieldModel","选择模式",this.ImpNodeFrm,!1,"SELECT 0 AS No, '把列作为字段' AS Name FROM WF_Emp WHERE No='admin' UNION SELECT 1 AS No, '把内容作为字段' as Name FROM WF_Emp WHERE No='admin' "),this.SelectItemsByList("Excel.FieldModel.SelectField","选择字段",this.ImpNodeFrm,!0,this.GenerExcelFields),this.FileUpload("Word","Word表单模板","请上传Word格式的表单模板",this.WordImpHelpUn),this.SelectItemsByList("Word.FrmModel","表单模式",this.ImpNodeFrm,!1,"SELECT 0 AS No, '经典表单' AS Name FROM WF_Emp WHERE No='admin' "),this.AddGroup("C","表单模板导出","icon-layers"),this.AddBlank("ExpXml","导出xml模板",this.Exp),this.AddBlank("ExpExcel","导出Excel模板",this.Exp),this.AddGroup("D","表单数据导出","icon-directions"),this.AddBlank("ExpDataXml","导出xml格式",this.Exp),this.AddBlank("ExpDataExcel","导出Excel格式数据",this.Exp)})}GenerExcelFields(){return h(this,null,function*(){const t=this.RequestVal("FrmID")||this.RequestVal("PKVal"),i=new u("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");i.AddFile(this.UploadFile),i.AddPara("FrmID",t),i.AddPara("Model",this.RequestVal("tb1","Excel.FieldModel"));const o=yield i.DoMethodReturnString("Imp_ExcelFileds");return JSON.stringify(o)})}GenerTables(){return h(this,null,function*(){const t=this.RequestVal("tb1","TableSrc"),i=new N(t);yield i.RetrieveFromDBSources();const o=yield i.GenerTables();return JSON.stringify(o)})}GenerTableFields(){return h(this,null,function*(){const t=this.RequestVal("tb1","TableSrc"),i=this.RequestVal("tb1","TableSrc.Tables"),o=new N(t);yield o.RetrieveFromDBSources();const S=yield o.GenerTableFields(i);return JSON.stringify(S)})}GenerSorts(){return h(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,i,o,S,x){return h(this,null,function*(){const s=this.RequestVal("FrmID")||this.RequestVal("PKVal");if(t=="Word.FrmModel"){const e=new u("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");e.AddFile(this.UploadFile),e.AddPara("FrmID",s),e.AddPara("FrmModel",o);const r=yield e.DoMethodReturnString("Imp_WordFileSaveIt");return r.includes("err@")?new n(l.Error,r):new n(l.Message,r)}if(t=="Excel.FieldModel.SelectField"){const e=new u("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");e.AddFile(this.UploadFile),e.AddPara("FrmID",s),e.AddPara("Fields",o);const r=yield e.DoMethodReturnString("Imp_ExcelFileSaveIt");return r.includes("err@")?new n(l.Error,r):new n(l.Message,r)}if(t==="Imp"){const e=new u("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");e.AddFile(this.UploadFile),e.AddPara("FrmID",s);const r=yield e.DoMethodReturnString("Imp_LoadFrmTempleteFromLocalFile");return r.includes("err@")?new n(l.Error,r):new n(l.Message,r)}if(t==="ImpNodeFrm"||t==="ImpFrmID"||t==="ImpFlowFrom"){let e=o;if(t==="ImpNodeFrm"&&(e="ND"+o),t==="ImpFlowFrom"){const I=parseInt(parseInt(o)+"01"),E=new L(I);yield E.Retrieve(),e=E.NodeFrmID?E.NodeFrmID:"ND"+I}const r=new u("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");r.AddPara("FK_MapData",s),r.AddPara("FromFrmID",e),r.AddPara("IsClear",0),s.startsWith("ND")==!0&&s.endsWith("01")?r.AddPara("IsSetReadonly",0):r.AddPara("IsSetReadonly",1);const d=yield r.DoMethodReturnString("Imp_FromsCopyFrm");return new n(l.Reload,d)}if(t=="ImpEnsFrm"){const e=o,r=new u("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");r.AddPara("FrmID",s),r.AddPara("EnsName",e);const d=yield r.DoMethodReturnString("Imp_FrmEnsName");return new n(l.Message,d)}if(t=="TableSrc.Tables.Fields"){const e=o,r=S,d=new b("BP.Sys.GroupFields");yield d.Retrieve("FrmID",s);const I=d.getData();let E=0;if(I.length==0){const a=new R;a.Lab="基本信息",a.FrmID=s,a.Idx=1,yield a.DirectInsert(),E=a.OID}else E=I[0].OID;const f=e.split(","),g=r.split(",");for(let a=0;a<f.length;a++){const D=f[a].split("="),W=g[a],w=new _("BP.Sys.MapAttr"),A=`${s}_${D[0]}`;if(w.setPK(A),!(yield w.RetrieveFromDBSources())){const p=w.getData();p.KeyOfEn=D[0],D[1]==="varchar"&&(p.MyDataType=1),D[1]==="int"&&(p.MyDataType=2),p.GroupID=E,p.Idx=a,p.MyPK=A,p.FrmID=s,p.FK_MapData=s,p.Name=W,yield w.Insert()}}return new n(l.Message,"导入成功.")}if(t==="ExpExcel"){alert("尚未实现.");return}if(t==="ExpXml"){const e=new _("BP.Sys.MapData",s);yield e.Init();const r=new u("BP.WF.HttpHandler.WF_Admin_CCBPMDesigner");r.AddPara("FK_MapData",s);const d=yield r.DoMethodReturnString("DownFormTemplete");if(d.includes("url@")){const I=d.replace("url@","");return new n(l.GoToUrl,I)}return M(d,e.getData().Name+".xml","xml"),new n(l.DoNothing,"")}})}}export{we as GPN_FrmExpImp};
