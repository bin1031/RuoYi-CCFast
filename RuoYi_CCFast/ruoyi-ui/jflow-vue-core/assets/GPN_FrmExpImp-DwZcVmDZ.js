var B=Object.defineProperty;var N=(S,h,e)=>h in S?B(S,h,{enumerable:!0,configurable:!0,writable:!0,value:e}):S[h]=e;var y=(S,h,e)=>N(S,typeof h!="symbol"?h+"":h,e);var x=(S,h,e)=>new Promise((a,i)=>{var I=t=>{try{n(e.next(t))}catch(s){i(s)}},P=t=>{try{n(e.throw(t))}catch(s){i(s)}},n=t=>t.done?a(t.value):Promise.resolve(t.value).then(I,P);n((e=e.apply(S,h)).next())});import M from"./Entity-B3g17D0i.js";import{X as O,y as D,H as E,Y as _,Z as L,e as T,G as p,k as c,$ as W,p as A}from"./entry/index-D1KiW6Ye-1772173619516.js";import{GroupField as G}from"./GroupField-CtnAntNI.js";import{downloadByData as q}from"./download-BqABmCsN.js";import V from"./BSEntities-ChBcQIFY.js";import{N as H}from"./BtnLab-B_NsLuN3.js";import"./Request-j_r_8a0J.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./EntityOID-DrWiFFKy.js";import"./MapData-LaKCjg3t.js";import"./EnumLab-CsLi93T0.js";import"./base64Conver-t-3tszFb.js";import"./EntityNodeID-BY6_fOZc.js";class re extends O{constructor(){super("GPN_FrmExpImp");y(this,"Imp",`
  #### 帮助
   - 选择的模版文件必须是驰骋表单引擎导出的格式为 .xml 的文件.
   - **导入后会清空当前设计的元素.**
  `);y(this,"ImpNodeFrm",`
  #### 帮助
   - 选择下列节点所绑定的表单进行导入.
   
  `);y(this,"ImpIsReadOnly",`
  #### 帮助
   - 选择从表单库导入的表单是否可编辑.
   
  `);y(this,"TableSrc",`
  #### 帮助
  - 从数据表结构导入字段然后生成表单.
  - 选择表结构.
  `);y(this,"TableSrc_Tables",`
  #### 帮助
  - 选择表.
  `);y(this,"TableSrc_Tables_Fields",`
  #### 帮助
  - 选择字段.
  `);y(this,"ImpEnsFrm",`
  #### 帮助
  - 根据实体类的属性进行导入.
  `);y(this,"Exp",`
  #### 帮助
   - 表单导出.
   - 请点击下一步进行下载.  
  `);y(this,"WordImpHelpUn",`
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
  `);this.PageTitle="模板导入导出"}Init(){return x(this,null,function*(){this.AddGroup("A","模板导入");const e=[{No:"0",Name:"只读"},{No:"1",Name:"可编辑"}],a=this.RequestVal("FlowNo");a&&(this.SelectItemsByList("ImpNodeFrm","从节点上导入",this.ImpNodeFrm,!1,D.SQLOfNodes(a)),this.SelectItemsByList("ImpNodeFrm.IsReadOnly","导入是否只读",this.ImpIsReadOnly,!1,JSON.stringify(e))),this.SelectItemsByGroupList("ImpFlowFrom","从其它流程导入",this.ImpNodeFrm,!1,D.srcFlowSorts,D.srcFlows),this.SelectItemsByGroupList("ImpFrmID","从表单库导入",this.ImpNodeFrm,!1,D.srcFrmTree,D.srcFrmList),this.SelectItemsByList("ImpFrmID.IsReadOnly","导入是否只读",this.ImpIsReadOnly,!1,JSON.stringify(e)),this.TextBox1_Name("ImpFrmIDInput","按表单ID导入","请输入表单ID","表单ID","","如：Frm_XXX"),this.SelectItemsByList("ImpFrmIDInput.IsReadOnly","导入是否只读",this.ImpIsReadOnly,!1,JSON.stringify(e)),this.FileUpload("Imp","导入表单模板","请上传文件",this.Imp),this.AddIcon("icon-magic-wand","Imp"),this.TextBox1_Name("ImpEnsFrm","从实体类导入",this.ImpEnsFrm,"className","","如：BP.Port.Emps"),this.SelectItemsByList("TableSrc","导入表结构",this.TableSrc,!1,D.SQLOfSelectItemsByList),this.AddIcon("icon-calendar","TableSrc"),this.Table("TableSrc.Tables","选择表",this.TableSrc_Tables,!1,this.GenerTables),this.SelectItemsByList("TableSrc.Tables.Fields","选择字段",this.TableSrc_Tables,!0,this.GenerTableFields),this.SelectItemsByGroupList("SFSearch","导入查询",this.TableSrc,!0,D.srcDBSrc,D.srcDBSFSearch,!0),this.AddIcon("icon-magnifier-add","SFSearch"),this.SelectItemsByList("SFSearch.Fields","选择字段",this.TableSrc_Tables,!0,this.GenerSFSearchFields,!0,!1),this.AddGroup("B","Office导入"),this.FileUpload("Excel","Excel表单模板","请上传Excel格式的表单模板","对excel内容作为表单的字段生成"),this.SelectItemsByList("Excel.FieldModel","选择模式",this.ImpNodeFrm,!1,D.SQLOfFieldModel),this.SelectItemsByList("Excel.FieldModel.SelectField","选择字段",this.ImpNodeFrm,!0,this.GenerExcelFields),this.FileUpload("Word","Word表单模板","请上传Word格式的表单模板",this.WordImpHelpUn),this.SelectItemsByList("Word.FrmModel","表单模式",this.ImpNodeFrm,!1,D.SQLOfFrmModel),this.AddGroup("C","表单模板导出","icon-layers"),this.AddBlank("ExpXml","导出xml模板",this.Exp),this.AddBlank("ExpExcel","导出Excel模板",this.Exp),this.AddGroup("D","表单数据导出","icon-directions"),this.AddBlank("ExpDataXml","导出xml格式",this.Exp),this.AddBlank("ExpDataExcel","导出Excel格式数据",this.Exp)})}GenerExcelFields(){return x(this,null,function*(){const e=this.RequestVal("FrmID")||this.RequestVal("PKVal"),a=new E("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");a.AddFile(this.UploadFile),a.AddPara("FrmID",e),a.AddPara("Model",this.RequestVal("tb1","Excel.FieldModel"));const i=yield a.DoMethodReturnString("Imp_ExcelFileds");return JSON.stringify(i)})}GenerTables(){return x(this,null,function*(){const e=this.RequestVal("tb1","TableSrc"),a=new _(e);yield a.RetrieveFromDBSources();const i=yield a.GenerTables();return JSON.stringify(i)})}GenerTableFields(){return x(this,null,function*(){const e=this.RequestVal("tb1","TableSrc"),a=this.RequestVal("tb1","TableSrc.Tables"),i=new _(e);yield i.RetrieveFromDBSources();const I=yield i.GenerTableFields(a);return JSON.stringify(I)})}GenerSFSearchFields(){return x(this,null,function*(){const e=this.RequestVal("tb1","SFSearch"),a=new L;yield a.Retrieve("RefPKVal",e);for(let i=0;i<a.length;i++){const I=a[i];I.No=I.AttrKey,I.Name=I.AttrName}return JSON.stringify(a)})}GenerSorts(){return x(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,a,i,I,P){return x(this,null,function*(){const n=this.RequestVal("FrmID")||this.RequestVal("PKVal");if(e=="Word.FrmModel"){const t=new E("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");t.AddFile(this.UploadFile),t.AddPara("FrmID",n),t.AddPara("FrmModel",i);const s=yield t.DoMethodReturnString("Imp_WordFileSaveIt");return T.emit("reloadForm"),s.includes("err@")?new p(c.Error,s):new p(c.Message,s)}if(e=="Excel.FieldModel.SelectField"){const t=new E("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");t.AddFile(this.UploadFile),t.AddPara("FrmID",n),t.AddPara("Fields",i);const s=yield t.DoMethodReturnString("Imp_ExcelFileSaveIt");return T.emit("reloadForm"),s.includes("err@")?new p(c.Error,s):new p(c.Message,s)}if(e==="Imp"){const t=new E("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");t.AddFile(this.UploadFile),t.AddPara("FrmID",n);const s=yield t.DoMethodReturnString("Imp_LoadFrmTempleteFromLocalFile");return T.emit("reloadForm"),s.includes("err@")?new p(c.Error,s):new p(c.Message,s)}if(e==="ImpNodeFrm.IsReadOnly"||e==="ImpFrmIDInput.IsReadOnly"||e==="ImpFrmID.IsReadOnly"||e==="ImpFlowFrom"){let t,s;if(e==="ImpFrmID.IsReadOnly"&&(t=this.RequestVal("tb1","ImpFrmID"),s=this.RequestVal("tb1","ImpFrmID.IsReadOnly")),e==="ImpFrmIDInput.IsReadOnly"&&(t=this.RequestVal("tb1","ImpFrmIDInput"),s=this.RequestVal("tb1","ImpFrmIDInput.IsReadOnly")),e==="ImpNodeFrm.IsReadOnly"&&(t="ND"+this.RequestVal("tb1","ImpNodeFrm"),s=this.RequestVal("tb1","ImpNodeFrm.IsReadOnly")),e==="ImpFlowFrom"){const o=parseInt(parseInt(i)+"01"),w=new H(o);yield w.Retrieve(),t=w.NodeFrmID?w.NodeFrmID:"ND"+o}const l=new E("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");l.AddPara("FK_MapData",n),l.AddPara("FromFrmID",t),l.AddPara("IsClear",0),l.AddPara("IsSetReadonly",s==="1"?0:1);const f=yield l.DoMethodReturnString("Imp_FromsCopyFrm");return T.emit("reloadForm"),new p(c.Reload,f)}if(e=="ImpEnsFrm"){const t=i,s=new E("BP.WF.HttpHandler.WF_Admin_FoolFormDesigner_ImpExp");s.AddPara("FrmID",n),s.AddPara("EnsName",t);const l=yield s.DoMethodReturnString("Imp_FrmEnsName");return T.emit("reloadForm"),new p(c.Message,l)}if(e=="TableSrc.Tables.Fields"){const t=i,s=I,l=new V("BP.Sys.GroupFields");yield l.Retrieve("FrmID",n);const f=l.getData();let o=0;if(f.length==0){const m=new G;m.Lab="基本信息",m.FrmID=n,m.Idx=1,yield m.DirectInsert(),o=m.OID}else o=f[0].OID;const w=t.split(","),g=s.split(",");for(let m=0;m<w.length;m++){const r=w[m].split("="),b=g[m],u=new M("BP.Sys.MapAttr"),R=`${n}_${r[0]}`;if(u.setPK(R),!(yield u.RetrieveFromDBSources())){const d=u.getData();d.KeyOfEn=r[0],r[1]==="varchar"||r[1]==="character varying"||r[1]==="text"?d.MyDataType=1:r[1]==="int"||r[1]==="integer"||r[1]==="smallint"||r[1]==="bigint"?d.MyDataType=2:r[1]==="float"||r[1]==="real"||r[1]==="float4"?d.MyDataType=3:r[1]==="double"||r[1]==="double precision"||r[1]==="float8"?d.MyDataType=5:r[1]==="boolean"||r[1]==="bit"||r[1]==="bool"?d.MyDataType=4:r[1]==="date"?d.MyDataType=6:r[1]==="datetime"||r[1]==="timestamp"||r[1]==="datetime2"||r[1]==="timestamp with time zone"?d.MyDataType=7:(r[1]==="money"||r[1]==="decimal"||r[1]==="numeric"||r[1]==="smallmoney"||r[1]==="currency")&&(d.MyDataType=8),d.GroupID=o,d.Idx=m,d.MyPK=R,d.FrmID=n,d.FK_MapData=n,d.Name=b,yield u.Insert()}T.emit("reloadForm")}return new p(c.Message,"导入成功.")}if(e=="SFSearch.Fields"){const t=i,s=I,l=t.split(","),f=s.split(","),o=new W,w=this.RequestVal("tb1","SFSearch");let g="";for(let m=0;m<l.length;m++){const r=l[m],b=f[m];o.MyPK=w+"_"+r,yield o.RetrieveFromDBSources();const u=new M("BP.Sys.MapAttr"),R=`${n}_${r}`;if(u.setPK(R),(yield u.RetrieveFromDBSources())==1){g+="字段:"+r+"已经存在.";continue}o.MyPK=r,yield o.RetrieveFromDBSources();const F=u.getData();F.KeyOfEn=r,o.DataType=="String"&&(F.MyDataType=A.AppString),o.DataType=="Int"&&(F.MyDataType=A.AppInt),o.DataType=="Float"&&(F.MyDataType=A.AppFloat),o.DataType=="DateTime"&&(F.MyDataType=A.AppDateTime),o.DataType=="Date"&&(F.MyDataType=A.AppDate),o.DataType=="Double"&&(F.MyDataType=A.AppDouble),F.Idx=m,F.MyPK=R,F.FrmID=n,F.FK_MapData=n,F.Name=b,yield u.Insert(),g+="字段:"+r+"导入成功."}return T.emit("reloadForm"),new p(c.Message,"导入信息如下:"+g)}if(e==="ExpExcel")return new p(c.Error,"尚未实现：导出为Excel。");if(e==="ExpXml"){const t=new M("BP.Sys.MapData",n);yield t.Init();const s=new E("BP.WF.HttpHandler.WF_Admin_CCBPMDesigner");s.AddPara("FK_MapData",n);const l=yield s.DoMethodReturnString("DownFormTemplete");if(l.includes("url@")){const f=l.replace("url@","");return new p(c.GoToUrl,f)}return q(l,t.getData().Name+".xml","xml"),T.emit("reloadForm"),new p(c.DoNothing,"")}})}}export{re as GPN_FrmExpImp};
