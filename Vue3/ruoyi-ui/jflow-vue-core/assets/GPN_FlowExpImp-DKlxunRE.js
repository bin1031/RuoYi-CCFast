var u=Object.defineProperty;var P=(i,n,s)=>n in i?u(i,n,{enumerable:!0,configurable:!0,writable:!0,value:s}):i[n]=s;var f=(i,n,s)=>P(i,typeof n!="symbol"?n+"":n,s);var x=(i,n,s)=>new Promise((m,p)=>{var d=e=>{try{r(s.next(e))}catch(o){p(o)}},I=e=>{try{r(s.throw(e))}catch(o){p(o)}},r=e=>e.done?m(e.value):Promise.resolve(e.value).then(d,I);r((s=s.apply(i,n)).next())});import E from"./Entity-Cl7Qh6-r.js";import{MapAttrs as K,MapAttr as B}from"./MapAttr-D0muQFTf.js";import{MapData as b}from"./MapData-DBfbwNFO.js";import{b3 as N,aK as T,G as w,l as F,aG as D,H as M}from"./entry/index-DP0_HBWS-1729348513419.js";import{downloadByData as g}from"./download-D94-8s6c.js";import"./Request-CKg4QTyH.js";import"./Events-D9tOL1Ad.js";import"./form-BDuC2mcV.js";import"./vue-DGeTOT5N.js";import"./antd-DTUppLOT.js";import"./EnumLab-CzismWql.js";import"./base64Conver-t-3tszFb.js";class q extends N{constructor(){super("GPN_FlowExpImp");f(this,"ImpExcelFlowDB",`
  #### 帮助
   - 解决其他异构的流程数据导入到本流程模板的过程.
   - 解决历史已经完成的流程在ccbpm进行查询分析.
  ##### 选择模式说明
   - 模板数据格式为excel2013版本以上.
   - 必须有: 实例主键、流程标题、流程发起人账号、流程发起日期必选字段字段.
   - 发起日期格式为: yyyy-MM-dd HH:mm
   - 导入的流程是已经完成的流程.
  `);f(this,"Imp",`
  #### 帮助
   - 上传模板、选择模式进行导入流程操作.
  ##### 选择模式说明
   - 作为新流程导入1：由ccbpm自动生成新的流程编号
   - 作为新流程导入2：使用流程模版里面的流程编号，如果该编号已经存在系统则会提示错误
   - 作为新流程导入3：使用流程模版里面的流程编号，如果该编号已经存在系统则会覆盖此流程
  `);f(this,"Exp",`
  #### 关于流程模板
   - ccbpm生成的流程模版是一个特定格式的xml文件。
   - 它是流程引擎模版与表单引擎模版的完整的组合体。
   - ccbpm的jflow与ccflow的流程引擎导出的流程模版通用。
   - 流程模版用于流程设计者的作品交换。
   - 在实施的过程中，我们可以把一个系统上的流程模版导入到另外一个系统中去。
    
  `);this.PageTitle="导入导出"}Init(){this.AddGroup("A","导入模板"),this.FileUpload("Imp","导入流程模板","请上传符合ccform表单格式的模式",this.Imp);const m=T.AtParaStringToJson("@0=作为新流程导入@1=作为新流程导入2@2=作为新流程导入3"),p=Object.keys(m),d=[];for(const I of p)d.push({No:I,Name:m[I]});this.SelectItemsByList("Imp.Way","选择模式",this.Imp,!1,JSON.stringify(d)),this.AddGroup("B","导出"),this.AddBlank("Exp","导出流程模板",this.Exp),this.AddBlank("DTSField","检查模板字段",this.HelpUn),this.AddGroup("C","流程数据导入"),this.FileUpload("ImpExcelFlowDB","Excel模式导入","请上传符合ccform表单格式的模式",this.ImpExcelFlowDB)}GenerSorts(){return x(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(s,m,p,d,I){return x(this,null,function*(){const r=this.PKVal;if(s=="Imp.Way"){const e=new M("BP.WF.HttpHandler.WF_Admin_AttrFlow");e.AddFile(this.UploadFile),e.AddPara("FlowNo",r),e.AddPara("ImpWay",p);const o=yield e.DoMethodReturnJson("Imp_Done");return new w(F.Message,(o==null?void 0:o.Msg)||"创建成功")}if(s=="Exp"){const e=new E("BP.WF.Flow",r);yield e.Init();const o=new M("BP.WF.HttpHandler.WF_Admin_CCBPMDesigner");o.AddPara("FlowNo",r);const l=yield o.DoMethodReturnString("ExpFlowTemplete");return g(l,e.getData().Name+".xml","xml"),new w(F.DoNothing,"")}if(s=="ImpExcelFlowDB"){const e=new M("BP.WF.HttpHandler.WF_Admin_AttrFlow");e.AddFile(this.UploadFile),e.AddPara("FlowNo",r);const o=yield e.DoMethodReturnJson("Imp_ImpExcelFlowDB");return new w(F.Message,(o==null?void 0:o.Msg)||"导入信息如下:"+o)}if(s=="DTSField"){const e=["WF_Flow","WF_Node","WF_Cond"],o=JSON.parse(yield D.toJSON([])),l=new b;for(const c of e){l.setPKVal(c),(yield l.IsExits())==!1&&(l.Name=c,l.PTable=c,yield l.Insert());const y=new K;yield y.Retrieve("FK_MapData",c);const _=o.filter(h=>h.PTable==c);for(const h of _){const A=(yield D.GetEn(h.No))._enMap.attrs;for(const a of A){if(y.find(U=>U.KeyOfEn===a.Key))continue;const t=new B;t.FK_MapData=c,t.KeyOfEn=a.Key,t.Name=a.Desc,t.MyDataType=a.MyDataType,t.UIContralType=a.UIContralType,a.IsEnum&&(t.LGType=1),a.IsFK&&(t.LGType=2),t.UIWidth=a.UIWidth,t.UIHeight=a.UIHeight,t.MinLen=a.MinLength,t.MaxLen=a.MaxLength,t.UIBindKey=a.UIBindKey,t.UIRefKey=a.UIRefKeyValue,t.UIRefKeyText=a.UIRefKeyText,t.UIVisible=a.UIVisible,t.UIIsEnable=a.UIIsReadonly,t.UIIsLine=a.UIIsLine,t.DefVal=a.DefaultVal,t.MyPK=t.FK_MapData+"_"+t.KeyOfEn,yield t.Insert(),y.push(t)}}}}return new w(F.Message,"检查成功.")})}}export{q as GPN_FlowExpImp};
