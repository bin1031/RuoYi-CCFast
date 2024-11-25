var U=Object.defineProperty;var u=(i,n,s)=>n in i?U(i,n,{enumerable:!0,configurable:!0,writable:!0,value:s}):i[n]=s;var w=(i,n,s)=>u(i,typeof n!="symbol"?n+"":n,s);var A=(i,n,s)=>new Promise((m,p)=>{var c=t=>{try{l(s.next(t))}catch(e){p(e)}},I=t=>{try{l(s.throw(t))}catch(e){p(e)}},l=t=>t.done?m(t.value):Promise.resolve(t.value).then(c,I);l((s=s.apply(i,n)).next())});import P from"./Entity-BCkv9ItU.js";import{MapAttrs as B,MapAttr as g}from"./MapAttr-DmaYWC3J.js";import{MapData as K}from"./MapData-BOLIY11x.js";import{b6 as N,aN as T,G as F,l as f,aH as M,H as x}from"./entry/index-CEghkpg4-1732349436706.js";import{downloadByData as W}from"./download-DNBgPD3s.js";import"./Request-B-MYYtB3.js";import"./Events-D9tOL1Ad.js";import"./form-kaGAEVnH.js";import"./vue-DVVmW_Fd.js";import"./antd-CouFdzf6.js";import"./EnumLab-CsLi93T0.js";import"./base64Conver-t-3tszFb.js";class X extends N{constructor(){super("GPN_FlowExpImp");w(this,"ExpAllData",`
  #### 帮助
   - 导出流程所有数据.
   - 草稿，空白除外.
   - 生成的文件放在TempFlowNoWorkID*.* , zzz流程编号， xxxxx工作ID.
   - 导出的数据都是xml格式，以目录存储.
   - 可以使用导入的模式，读取这里的文件进行导入。
  `);w(this,"ImpExcelFlowDB",`
  #### 帮助
   - 解决其他异构的流程数据导入到本流程模板的过程.
   - 解决历史已经完成的流程在ccbpm进行查询分析.
  ##### 选择模式说明
   - 模板数据格式为excel2013版本以上.
   - 必须有: 实例主键、流程标题、流程发起人账号、流程发起日期必选字段字段.
   - 发起日期格式为: yyyy-MM-dd HH:mm
   - 导入的流程是已经完成的流程.
   - 文件格式请参考： DataUserTempleteOfImp导入格式流程数据模版.xlsx
  `);w(this,"Imp",`
  #### 帮助
   - 上传模板、选择模式进行导入流程操作.
  ##### 选择模式说明
   - 作为新流程导入1：由ccbpm自动生成新的流程编号
   - 作为新流程导入2：使用流程模版里面的流程编号，如果该编号已经存在系统则会提示错误
   - 作为新流程导入3：使用流程模版里面的流程编号，如果该编号已经存在系统则会覆盖此流程
  `);w(this,"Exp",`
  #### 关于流程模板
   - ccbpm生成的流程模版是一个特定格式的xml文件。
   - 它是流程引擎模版与表单引擎模版的完整的组合体。
   - ccbpm的jflow与ccflow的流程引擎导出的流程模版通用。
   - 流程模版用于流程设计者的作品交换。
   - 在实施的过程中，我们可以把一个系统上的流程模版导入到另外一个系统中去。
    
  `);this.PageTitle="导入导出"}Init(){this.AddGroup("A","导入模板"),this.FileUpload("Imp","导入流程模板","请上传符合ccform表单格式的模式",this.Imp);const m=T.AtParaStringToJson("@0=作为新流程导入@1=作为新流程导入2@2=作为新流程导入3"),p=Object.keys(m),c=[];for(const I of p)c.push({No:I,Name:m[I]});this.SelectItemsByList("Imp.Way","选择模式",this.Imp,!1,JSON.stringify(c)),this.AddGroup("B","导出"),this.AddBlank("Exp","导出流程模板",this.Exp),this.AddBlank("DTSField","检查模板字段",this.HelpUn),this.AddGroup("C","流程数据导入"),this.AddBlank("ExpAllData","导出本流程所有数据",this.ExpAllData),this.AddBlank("ImpAllData","导人本流程所有数据",this.ExpAllData),this.FileUpload("ImpExcelFlowDB","Excel模式导入","请上传符合ccform表单格式的模式",this.ImpExcelFlowDB)}GenerSorts(){return A(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(s,m,p,c,I){return A(this,null,function*(){const l=this.PKVal;if(s=="Imp.Way"){const t=new x("BP.WF.HttpHandler.WF_Admin_AttrFlow");t.AddFile(this.UploadFile),t.AddPara("FlowNo",l),t.AddPara("ImpWay",p);const e=yield t.DoMethodReturnJson("Imp_Done");return new F(f.Message,(e==null?void 0:e.Msg)||"创建成功")}if(s=="Exp"){const t=new P("BP.WF.Flow",l);yield t.Init();const e=new x("BP.WF.HttpHandler.WF_Admin_CCBPMDesigner");e.AddPara("FlowNo",l);const r=yield e.DoMethodReturnString("ExpFlowTemplete");return W(r,t.getData().Name+".xml","xml"),new F(f.DoNothing,"")}if(s=="ExpAllData"){const t=new x("BP.WF.HttpHandler.WF_Admin_AttrFlow");t.AddFile(this.UploadFile),t.AddPara("FlowNo",l);const e=yield t.DoMethodReturnJson("Imp_ExpAllData");return new F(f.Message,(e==null?void 0:e.Msg)||"导入信息如下:"+e)}if(s=="ImpExcelFlowDB"){const t=new x("BP.WF.HttpHandler.WF_Admin_AttrFlow");t.AddFile(this.UploadFile),t.AddPara("FlowNo",l);const e=yield t.DoMethodReturnJson("Imp_ImpExcelFlowDB");return new F(f.Message,(e==null?void 0:e.Msg)||"导入信息如下:"+e)}if(s=="DTSField"){const t=["WF_Flow","WF_Node","WF_Cond"],e=JSON.parse(yield M.toJSON([]));console.log({allFactoryClassList:e});const r=new K;for(const d of t){r.setPKVal(d),(yield r.IsExits())==!1&&(r.Name=d,r.PTable=d,yield r.Insert());const y=new B;yield y.Retrieve("FK_MapData",d);const D=e.filter(h=>h.PTable==d);console.log({targetClassList:D});for(const h of D){const E=(yield M.GetEn(h.No))._enMap.attrs;for(const o of E){if(y.find(_=>_.KeyOfEn===o.Key))continue;const a=new g;a.FK_MapData=d,a.KeyOfEn=o.Key,a.Name=o.Desc,a.MyDataType=o.MyDataType,a.UIContralType=o.UIContralType,o.IsEnum&&(a.LGType=1),o.IsFK&&(a.LGType=2),a.UIWidth=o.UIWidth,a.UIHeight=o.UIHeight,a.MinLen=o.MinLength,a.MaxLen=o.MaxLength,a.UIBindKey=o.UIBindKey,a.UIRefKey=o.UIRefKeyValue,a.UIRefKeyText=o.UIRefKeyText,a.UIVisible=o.UIVisible,a.UIIsEnable=o.UIIsReadonly,a.UIIsLine=o.UIIsLine,a.DefVal=o.DefaultVal,a.MyPK=a.FK_MapData+"_"+a.KeyOfEn,yield a.Insert(),y.push(a)}}}}return new F(f.Message,"检查成功.")})}}export{X as GPN_FlowExpImp};
