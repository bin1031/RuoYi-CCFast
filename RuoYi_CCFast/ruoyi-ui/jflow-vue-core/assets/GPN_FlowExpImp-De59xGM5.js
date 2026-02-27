var U=Object.defineProperty;var P=(i,l,n)=>l in i?U(i,l,{enumerable:!0,configurable:!0,writable:!0,value:n}):i[l]=n;var c=(i,l,n)=>P(i,typeof l!="symbol"?l+"":l,n);var A=(i,l,n)=>new Promise((F,I)=>{var x=o=>{try{r(n.next(o))}catch(e){I(e)}},f=o=>{try{r(n.throw(o))}catch(e){I(e)}},r=o=>o.done?F(o.value):Promise.resolve(o.value).then(x,f);r((n=n.apply(i,l)).next())});import g from"./Entity-B3g17D0i.js";import{X as N,y as B,G as p,k as d,H as y,aC as E,bF as T,bj as W}from"./entry/index-D1KiW6Ye-1772173619516.js";import{MapData as b}from"./MapData-LaKCjg3t.js";import{downloadByData as K}from"./download-BqABmCsN.js";import"./Request-j_r_8a0J.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./EnumLab-CsLi93T0.js";import"./base64Conver-t-3tszFb.js";class z extends N{constructor(){super("GPN_FlowExpImp");c(this,"ExpAllData",`
  #### 帮助
   - 导出流程所有数据.
   - 草稿，空白除外.
   - 生成的文件放在TempFlowNoWorkID*.* , zzz流程编号， xxxxx工作ID.
   - 导出的数据都是xml格式，以目录存储.
   - 可以使用导入的模式，读取这里的文件进行导入。
  `);c(this,"ImpAllData",`
  #### 帮助
   - 导入流程所有数据.
   - 草稿，空白除外.
   - 生成的文件放在TempFlowNoWorkID*.* , zzz流程编号， xxxxx工作ID.
   - 导出的数据都是xml格式，以目录存储.
   - 可以使用导入的模式，读取这里的文件进行导入。
  `);c(this,"ImpExcelFlowDB",`
  #### 帮助
   - 解决其他异构的流程数据导入到本流程模板的过程.
   - 解决历史已经完成的流程在ccbpm进行查询分析.
  ##### 选择模式说明
   - 模板数据格式为excel2013版本以上.
   - 必须有: 实例主键、流程标题、流程发起人账号、流程发起日期必选字段字段.
   - 发起日期格式为: yyyy-MM-dd HH:mm
   - 导入的流程是已经完成的流程.
   - 文件格式请参考： DataUserTempleteOfImp导入格式流程数据模版.xlsx
  `);c(this,"Imp",`
  #### 帮助
   - 上传模板、选择模式进行导入流程操作.
  ##### 选择模式说明
   - 作为新流程导入1：由ccbpm自动生成新的流程编号
   - 作为新流程导入2：使用流程模版里面的流程编号，如果该编号已经存在系统则会提示错误
   - 作为新流程导入3：使用流程模版里面的流程编号，如果该编号已经存在系统则会覆盖此流程
  `);c(this,"Exp",`
  #### 关于流程模板
   - ccbpm生成的流程模版是一个特定格式的xml文件。
   - 它是流程引擎模版与表单引擎模版的完整的组合体。
   - ccbpm的jflow与ccflow的流程引擎导出的流程模版通用。
   - 流程模版用于流程设计者的作品交换。
   - 在实施的过程中，我们可以把一个系统上的流程模版导入到另外一个系统中去。
    
  `);c(this,"DTSField_Help",`
#### 检查模板字段
- **功能说明**: 检查流程模板中的字段，确保字段配置正确
- **操作说明**: 
  - 系统会自动检查流程模板中的所有字段
  - 检查字段是否存在、配置是否正确
  - 如果发现问题会提示修复
- **适用场景**: 
  - 导入流程模板后检查
  - 流程配置变更后验证
- **注意事项**: 
  - 检查过程可能需要一些时间
  - 发现问题需要及时修复
`);this.PageTitle="导入导出"}Init(){this.AddGroup("A","导入模板"),this.FileUpload("Imp","导入流程模板","请上传符合ccform表单格式的模式",this.Imp);const F=B.AtParaStringToJson("@0=作为新流程导入@1=作为新流程导入2@2=作为新流程导入3"),I=Object.keys(F),x=[];for(const f of I)x.push({No:f,Name:F[f]});this.SelectItemsByList("Imp.Way","选择模式",this.Imp,!1,JSON.stringify(x)),this.AddGroup("B","模板导出"),this.AddBlank("Exp","导出流程模板",this.Exp),this.AddBlank("DTSField","检查模板字段",this.DTSField_Help),this.AddGroup("C","数据导入导出"),this.AddBlank("ExpAllData","导出本流程所有数据",this.ExpAllData),this.AddBlank("ImpAllData","导入本流程所有数据",this.ImpAllData),this.FileUpload("ImpExcelFlowDB","Excel模式导入","请上传符合ccform表单格式的模式",this.ImpExcelFlowDB)}GenerSorts(){return A(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(n,F,I,x,f){return A(this,null,function*(){const r=n||"",o=this.PKVal;if(r==="Imp.Way"){if(!this.UploadFile)return new p(d.Error,"请先上传流程模板文件。");const e=new y("BP.WF.HttpHandler.WF_Admin_AttrFlow");e.AddFile(this.UploadFile),e.AddPara("FlowNo",o),e.AddPara("ImpWay",I||"");const s=yield e.DoMethodReturnJson("Imp_Done");return new p(d.Message,(s==null?void 0:s.Msg)||"导入完成。")}if(r==="Exp"){const e=new g("BP.WF.Flow",o);yield e.Init();const s=new y("BP.WF.HttpHandler.WF_Admin_CCBPMDesigner");s.AddPara("FlowNo",o);const m=yield s.DoMethodReturnString("ExpFlowTemplete");return K(m,e.getData().Name+".xml","xml"),new p(d.DoNothing,"")}if(r==="ExpAllData"){const e=new y("BP.WF.HttpHandler.WF_Admin_AttrFlow");e.AddPara("FlowNo",o);const s=yield e.DoMethodReturnJson("Imp_ExpAllData");return new p(d.Message,(s==null?void 0:s.Msg)||"导出完成。")}if(r==="ImpAllData")return new p(d.Message,"请按帮助文档准备数据文件，并通过“Excel模式导入”或服务端工具完成导入。");if(r==="ImpExcelFlowDB"){if(!this.UploadFile)return new p(d.Error,"请先上传 Excel 文件。");const e=new y("BP.WF.HttpHandler.WF_Admin_AttrFlow");e.AddFile(this.UploadFile),e.AddPara("FlowNo",o);const s=yield e.DoMethodReturnJson("Imp_ImpExcelFlowDB");return new p(d.Message,(s==null?void 0:s.Msg)||"导入完成。")}if(r==="DTSField"){const e=["WF_Flow","WF_Node","WF_Cond"],s=JSON.parse(yield E.toJSON([])),m=new b;for(const w of e){m.setPKVal(w),(yield m.IsExits())===!1&&(m.Name=w,m.PTable=w,yield m.Insert());const D=new T;yield D.Retrieve("FK_MapData",w);const M=s.filter(h=>h.PTable===w);for(const h of M){const _=(yield E.GetEn(h.No))._enMap.attrs;for(const a of _){if(D.find(u=>u.KeyOfEn===a.Key))continue;const t=new W;t.FK_MapData=w,t.KeyOfEn=a.Key,t.Name=a.Desc,t.MyDataType=a.MyDataType,t.UIContralType=a.UIContralType,a.IsEnum&&(t.LGType=1),a.IsFK&&(t.LGType=2),t.UIWidth=a.UIWidth,t.UIHeight=a.UIHeight,t.MinLen=a.MinLength,t.MaxLen=a.MaxLength,t.UIBindKey=a.UIBindKey,t.UIRefKey=a.UIRefKeyValue,t.UIRefKeyText=a.UIRefKeyText,t.UIVisible=a.UIVisible,t.UIIsEnable=a.UIIsReadonly,t.UIIsLine=a.UIIsLine,t.DefVal=a.DefaultVal,t.MyPK=t.FK_MapData+"_"+t.KeyOfEn,yield t.Insert(),D.push(t)}}}}return new p(d.Message,"检查成功。")})}}export{z as GPN_FlowExpImp};
