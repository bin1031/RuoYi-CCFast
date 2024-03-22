var w=Object.defineProperty;var A=(p,n,t)=>n in p?w(p,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):p[n]=t;var d=(p,n,t)=>(A(p,typeof n!="symbol"?n+"":n,t),t);var c=(p,n,t)=>new Promise((i,s)=>{var h=e=>{try{o(t.next(e))}catch(r){s(r)}},S=e=>{try{o(t.throw(e))}catch(r){s(r)}},o=e=>e.done?i(e.value):Promise.resolve(e.value).then(h,S);o((t=t.apply(p,n)).next())});import f from"./Entity-D_3gYAX1.js";import{G as u}from"./DataType-DAH1XG6G.js";import{SFDBSrc as x}from"./SFDBSrc-DogFmeGs.js";import{PageBaseGroupNew as _,GPNReturnObj as l,GPNReturnType as m}from"./PageBaseGroupNew-BOCbk3bG.js";import{downloadByData as D}from"./download-CvVdZx25.js";import{H as I}from"./entry/index-B8LV66Yq-1711106914228.js";import{Node as T}from"./Node-CAUAMIBI.js";import"./Request-B3TA5hFG.js";import"./Events-BFY56zvK.js";import"./form-B0XwWOlG.js";import"./vue-DQhlw3Fp.js";import"./antd-bxgYqXvL.js";import"./ParamsUtils-BD2HO9t6.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-BIkSBShB.js";import"./bignumber-Di2xnmyd.js";import"./UAC-CQQW0w-B.js";import"./Map-B3DQZdLL.js";import"./Attrs-BA5LgYJz.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-DeGrIgTa.js";import"./RefMethod-pkK99_Sa.js";import"./Config-B_WBn3-T.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Cc8NRwXN.js";import"./EnMapExt-25wET449.js";import"./EntityNoName-BfU375Wb.js";import"./Entities-B_wY8bsy.js";import"./BSEntity-NhA5yziU.js";import"./Group-D-E0jV6Y.js";import"./Page-VNcEBa-D.js";import"./EnumLab-mdeofZu2.js";import"./base64Conver-t-3tszFb.js";import"./EntityNodeID-DXloSGM-.js";class ae extends _{constructor(){super("GPN_FrmExpImp");d(this,"Imp",`
  #### 帮助
   - 选择的模版文件必须是驰骋表单引擎导出的格式为 .xml 的文件.
   - **导入后会清空当前设计的元素.**
  `);d(this,"ImpNodeFrm",`
  #### 帮助
   - 选择下列节点所绑定的表单进行导入.
   
  `);d(this,"TableSrc",`
  #### 帮助
  - 从数据表结构导入字段然后生成表单.
  - 选择表结构.
  `);d(this,"TableSrc_Tables",`
  #### 帮助
  - 选择表.
  `);d(this,"TableSrc_Tables_Fields",`
  #### 帮助
  - 选择字段.
  `);d(this,"ImpEnsFrm",`
  #### 帮助
  - 根据实体类的属性进行导入.
  `);d(this,"Exp",`
  #### 帮助
   - 表单导出.
   - 请点击下一步进行下载.  
  `);d(this,"WordImpHelpUn",`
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
  `);this.PageTitle="模板导入导出"}Init(){return c(this,null,function*(){this.AddGroup("A","模板导入");const t=this.RequestVal("FlowNo");if(t){const e=`SELECT NodeID as No, Name FROM WF_Node WHERE FK_Flow='${t}'`;this.SelectItemsByList("ImpNodeFrm","从节点上导入",this.ImpNodeFrm,!1,e)}this.SelectItemsByGroupList("ImpFlowFrom","从其它流程导入",this.ImpNodeFrm,!1,"SELECT No,Name FROM WF_FlowSort ","SELECT No,Name,FK_FlowSort FROM WF_Flow "),this.SelectItemsByGroupList("ImpFrmID","从表单库导入",this.ImpNodeFrm,!1,u.srcFrmTree,u.srcFrmList),this.FileUpload("Imp","导入表单模板","请上传文件",this.Imp),this.TextBox1_Name("ImpEnsFrm","从实体类导入",this.ImpEnsFrm,"","","如：BP.Prot.Emps"),this.SelectItemsByList("TableSrc","导入表结构",this.TableSrc,!1,"SELECT No, Name FROM Sys_SFDBSrc WHERE 1=1 "),this.SelectItemsByList("TableSrc.Tables","选择表",this.TableSrc_Tables,!1,this.GenerTables),this.SelectItemsByList("TableSrc.Tables.Fields","选择字段",this.TableSrc_Tables,!0,this.GenerTableFields),this.AddGroup("B","Office导入导出"),this.FileUpload("Excel","Excel表单模板","请上传Excel格式的表单模板",this.HelpUn),this.SelectItemsByList("Excel.FieldModel","选择模式",this.ImpNodeFrm,!1,"SELECT 0 AS No, '把列作为字段' AS Name FROM WF_Emp WHERE No='admin' UNION SELECT 1 AS No, '把内容作为字段' as Name FROM WF_Emp WHERE No='admin' "),this.SelectItemsByList("Excel.FieldModel.SelectField","选择字段",this.ImpNodeFrm,!0,this.GenerExcelFields),this.FileUpload("Word","Word表单模板","请上传Word格式的表单模板",this.WordImpHelpUn),this.SelectItemsByList("Word.FrmModel","表单模式",this.ImpNodeFrm,!1,"SELECT 0 AS No, '经典表单' AS Name FROM WF_Emp WHERE No='admin' "),this.AddGroup("C","表单模板导出","icon-layers"),this.AddBlank("ExpXml","导出xml模板",this.Exp),this.AddBlank("ExpExcel","导出Excel模板",this.Exp),this.AddGroup("D","表单数据导出","icon-directions"),this.AddBlank("ExpDataXml","导出xml格式",this.Exp),this.AddBlank("ExpDataExcel","导出Excel格式数据",this.Exp)})}GenerExcelFields(){return c(this,null,function*(){const t=this.RequestVal("FrmID")||this.RequestVal("PKVal"),i=new I("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");i.AddFile(this.UploadFile),i.AddPara("FrmID",t),i.AddPara("Model",this.RequestVal("tb1","Excel.FieldModel"));const s=yield i.DoMethodReturnString("Imp_ExcelFileds");return JSON.stringify(s)})}GenerTables(){return c(this,null,function*(){const t=this.RequestVal("tb1","TableSrc"),i=new x(t);yield i.RetrieveFromDBSources();const s=yield i.GenerTables();return JSON.stringify(s)})}GenerTableFields(){return c(this,null,function*(){const t=this.RequestVal("tb1","TableSrc"),i=this.RequestVal("tb1","TableSrc.Tables"),s=new x(t);yield s.RetrieveFromDBSources();const h=yield s.GenerTableFields(i);return JSON.stringify(h)})}GenerSorts(){return c(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,i,s,h,S){return c(this,null,function*(){const o=this.RequestVal("FrmID")||this.RequestVal("PKVal");if(t=="Word.FrmModel"){const e=new I("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");e.AddFile(this.UploadFile),e.AddPara("FrmID",o),e.AddPara("FrmModel",s);const r=yield e.DoMethodReturnString("Imp_WordFileSaveIt");return r.includes("err@")?new l(m.Error,r):new l(m.Message,r)}if(t=="Excel.FieldModel.SelectField"){const e=new I("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");e.AddFile(this.UploadFile),e.AddPara("FrmID",o),e.AddPara("Fields",s);const r=yield e.DoMethodReturnString("Imp_ExcelFileSaveIt");return r.includes("err@")?new l(m.Error,r):new l(m.Message,r)}if(t==="Imp"){const e=new I("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");e.AddFile(this.UploadFile),e.AddPara("FrmID",o);const r=yield e.DoMethodReturnString("Imp_LoadFrmTempleteFromLocalFile");return r.includes("err@")?new l(m.Error,r):new l(m.Message,r)}if(t==="ImpNodeFrm"||t==="ImpFrmID"||t==="ImpFlowFrom"){let e=s;if(t==="ImpNodeFrm"&&(e="ND"+s),t==="ImpFlowFrom"){const E=parseInt(parseInt(s)+"01"),F=new T(E);yield F.Retrieve(),e=F.NodeFrmID?F.NodeFrmID:"ND"+E}const r=new I("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");r.AddPara("FK_MapData",o),r.AddPara("FromFrmID",e),r.AddPara("IsClear",0),o.startsWith("ND")==!0&&o.endsWith("01")?r.AddPara("IsSetReadonly",0):r.AddPara("IsSetReadonly",1);const a=yield r.DoMethodReturnString("Imp_FromsCopyFrm");return new l(m.Reload,a)}if(t=="ImpEnsFrm"){const e=s,r=new I("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");r.AddPara("FrmID",o),r.AddPara("EnsName",e);const a=yield r.DoMethodReturnString("Imp_FrmEnsName");return new l(m.Message,a)}if(t=="TableSrc.Tables.Fields"){const e=s,r=tb2,a=e.split(","),E=r.split(",");for(let F=0;F<a.length;F++)a[F],E[F].split(",");return new l(m.Message,"导入成功.")}if(t==="ExpExcel"){alert("尚未实现.");return}if(t==="ExpXml"){const e=new f("BP.Sys.MapData",o);yield e.Init();const r=new I("BP.WF.HttpHandler.WF_Admin_CCBPMDesigner");r.AddPara("FK_MapData",o);const a=yield r.DoMethodReturnString("DownFormTemplete");if(a.includes("url@")){const E=a.replace("url@","");return new l(m.GoToUrl,E)}return D(a,e.getData().Name+".xml","xml"),new l(m.DoNothing,"")}})}}export{ae as GPN_FrmExpImp};
