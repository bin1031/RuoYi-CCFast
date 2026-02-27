var _=Object.defineProperty;var R=(h,T,e)=>T in h?_(h,T,{enumerable:!0,configurable:!0,writable:!0,value:e}):h[T]=e;var u=(h,T,e)=>R(h,typeof T!="symbol"?T+"":T,e);var d=(h,T,e)=>new Promise((E,c)=>{var a=y=>{try{m(e.next(y))}catch(i){c(i)}},p=y=>{try{m(e.throw(y))}catch(i){c(i)}},m=y=>y.done?E(y.value):Promise.resolve(y.value).then(a,p);m((e=e.apply(h,T)).next())});import{X as x,y as w,bo as A,cW as L,aC as G,bj as f,G as D,k as M}from"./entry/index-D1KiW6Ye-1772173619516.js";import{M as b}from"./MapExt-BqYiDMSK.js";import{GPN_CtrlInput as B}from"./GPN_CtrlInput-BqnAw1I7.js";import{MapData as g}from"./MapData-LaKCjg3t.js";import O from"./GPNMenuExt-DPpeNqYz.js";import{GloGenerDBSrc as K}from"./GloGenerDBSrc-nuNaDAq9.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./GroupField-CtnAntNI.js";import"./EntityOID-DrWiFFKy.js";import"./EnumLab-CsLi93T0.js";import"./GenerDBSrc-BZCNG-GA.js";import"./useClassFactoryLoader-BA1i4dOc.js";import"./_virtual_gpn-metadata-OfBaAZFe.js";class $ extends x{constructor(){super("GPN_CtrlPop");u(this,"FlowDesc",`
#### 流程弹窗
- **功能说明**: 创建一个弹窗返回值的字段，显示的编号、名称及选择的表单字段
- **编号字段**: 默认使用OID，如果BillNo存在值，可以在字段属性中修改为BillNo
- **名称字段**: 使用Title字段
- **附加字段**: 可以选择附加字段，使用弹窗返回值进行信息填充
- **数据存储**: 数据存储在Sys_MapExt的扩展属性里
`);u(this,"FrmEntity_Help",`
#### 选择实体
- **功能说明**: 从实体库中选择一个实体作为弹窗数据源
- **操作步骤**:
  1. 从实体分类树中选择实体
  2. 选择要引入的字段
  3. 系统自动创建Pop弹窗组件
- **注意事项**: 
  - 只能选择已存在的实体
  - 字段选择支持多选
`);u(this,"FrmEntity_SelectField_Help",`
#### 引入字段
- **功能说明**: 选择要从实体中引入的字段
- **操作说明**: 
  - 可以多选字段
  - 选中的字段会在弹窗中显示
  - 可以通过弹窗选择数据并填充到表单字段中
- **注意事项**: 
  - 建议选择编号和名称字段
  - 可以根据需要选择其他业务字段
`);u(this,"FrmBill_Help",`
#### 选择单据
- **功能说明**: 从单据库中选择一个单据作为弹窗数据源
- **操作步骤**:
  1. 从单据分类树中选择单据
  2. 选择要引入的字段
  3. 系统自动创建Pop弹窗组件
- **注意事项**: 
  - 只能选择已存在的单据
  - 字段选择支持多选
`);u(this,"FrmBill_Fields_Help",`
#### 引入字段
- **功能说明**: 选择要从单据中引入的字段
- **操作说明**: 
  - 可以多选字段
  - 选中的字段会在弹窗中显示
  - 可以通过弹窗选择单据数据并填充到表单字段中
- **注意事项**: 
  - 建议选择BillNo和Title字段
  - 可以根据需要选择其他业务字段
`);u(this,"Entity_Fields_Help",`
#### 引入字段（TS实体）
- **功能说明**: 选择要从TS实体中引入的字段
- **操作说明**: 
  - 可以多选字段
  - 选中的字段会在弹窗中显示
  - 可以通过弹窗选择实体数据并填充到表单字段中
- **注意事项**: 
  - 只能选择已注册的TS实体
  - 字段选择支持多选
  - 实体必须在ClassFactory中注册
`);u(this,"SFSearch_Help",`
#### 从查询引入
- **功能说明**: 从数据源查询中选择一个查询作为弹窗数据源
- **操作步骤**:
  1. 选择数据源
  2. 选择查询
  3. 系统自动创建Pop弹窗组件
- **状态**: 功能开发中
- **注意事项**: 
  - 需要先配置数据源和查询
  - 查询必须返回编号和名称字段
`);this.PageTitle="Pop弹窗"}Init(){return d(this,null,function*(){this.AddGroup("A","单据实体引入"),this.SelectItemsByGroupList("FrmEntity","实体",this.FrmEntity_Help,!1,w.srcFrmTree,w.srcFrmDictList),this.SelectItemsByList("FrmEntity.SelectField","引入字段",this.FrmEntity_SelectField_Help,!0,this.GenerTableFields),this.SelectItemsByGroupList("FrmBill","单据",this.FrmBill_Help,!1,w.srcFrmTree,w.srcFrmListOfBill),this.SelectItemsByList("FrmBill.Fields","引入字段",this.FrmBill_Fields_Help,!0,this.GenerTableFields),this.SelectItemsByTreeEns("FrmFlow","流程",this.FlowDesc,!1,w.srcFlowSorts,"0",w.srcFlowsByFlowSort,"",!1),this.SelectItemsByList("FrmFlow.FrmID","选择表单",this.FlowDesc,!0,this.GenerFrmIDs),this.SelectItemsByList("FrmFlow.FrmID.Fields","选择字段",this.FlowDesc,!0,this.GenerTableFields),this.AddBlank("Entity","TS实体(高代码)",""),this.AddTableByOptions({no:"Entity.EnName",name:"选择实体",columns:O.TableCols(),helpDocs:"选择实体(单选)",IsMultiSelect:!1,srcOfList:yield O.GenerEnsList("Entity")}),this.SelectItemsByList("Entity.EnName.Fields","引入字段",this.Entity_Fields_Help,!0,this.GenerEntityFields),this.AddIcon("icon-plus","FrmEntity"),this.AddIcon("icon-notebook","FrmBill"),this.AddIcon("icon-drop","Entity"),this.AddGroup("B","从数据源引入(开发中)"),this.SelectItemsByGroupList("SFSearch","查询",this.SFSearch_Help,!1,new A,new L,!1,"","FK_SFDBSrc")})}GenerSorts(){return d(this,null,function*(){return[]})}Save_TextBox_X(e,E,c,a,p){return d(this,null,function*(){const m=this.RequestVal("FrmID");if(e=="SFSearch"){const y=yield B.GenerNewGroupField(c,m);return yield this.FrmBillInput(e,m,y,"No","Name",c,a)}if(e=="FrmEntity.SelectField"){const y=this.RequestVal("tb1","FrmEntity"),i=this.RequestVal("tb2","FrmEntity"),o=yield B.GenerNewGroupField(i,m);return yield this.FrmBillInput(m,y,o,"No","Name",c,a)}if(e=="FrmBill.Fields"){const y=this.RequestVal("tb1","FrmBill"),i=this.RequestVal("tb2","FrmBill"),o=yield B.GenerNewGroupField(i,m);return yield this.FrmBillInput(m,y,o,"BillNo","Title",c,a)}if(e=="FrmFlow.FrmID.Fields"){const y=this.RequestVal("tb1","FrmFlow.FrmID"),i=this.RequestVal("tb2","FrmFlow.FrmID"),o=yield B.GenerNewGroupField(i,m);return yield this.FrmBillInput(m,y,o,"OID","Title",c,a)}if(e=="Entity.EnName.Fields"){const y=this.RequestVal("tb1","Entity.EnName"),i=yield B.GenerNewGroupField(this.RequestVal("tb2","Entity.EnName"),m),o=yield G.GetEn(y),t=o.PK;let r="Name";if(t!="No")if(o._enMap.attrs.find(I=>I.Key=="Title"))r="Title";else{const I=window.prompt("请输入lable的字段名称,比如:Title","Title");(I==null?void 0:I.trim())!=""&&(r=(I==null?void 0:I.trim())||"")}return yield this.FrmTSEntityInput(m,y,i,t,r,c,a)}})}FrmTSEntityInput(e,E,c,a,p,m,y){return d(this,null,function*(){const i=yield G.GetEn(E),o=i._enMap.PhysicsTable,t=new f;if(t.MyPK=e+"_"+o+a,yield t.IsExits())return new D(M.Error,"该控件ID已经存在,请检查该实体是否引入过？");t.KeyOfEn=o+a,t.Name=p,a=="No"&&(t.Tip="请输入["+i._enMap.EnDesc+"]编号或名称."),a=="OID"&&(t.Tip="请输入["+i._enMap.EnDesc+"]编号或名称."),a=="BillNo"&&(t.Tip="请输入["+i._enMap.EnDesc+"]单号或标题."),t.Icon="icon-notebook",t.GroupID=c,t.FK_MapData=e,t.Idx=1,yield t.Insert();const r=new f;r.MyPK=e+"_"+o+p,r.KeyOfEn=o+p,a=="BillNo"?r.Name=i._enMap.EnDesc+"单据标题":r.Name=i._enMap.EnDesc+"名称",r.GroupID=c,r.FK_MapData=e,r.Idx=2,r.UIIsEnable=0,yield r.Insert();let N=a+"=编号,"+p+"=名称,";const I=m.split(",");let S="",l=1;for(const P of I){const n=i._enMap.GetAttrByKey(P),F=new f;F.FK_MapData=e,F.KeyOfEn=n.Key,F.MyPK=F.FK_MapData+"_"+n.Key,F.Name=n.Desc,F.MyDataType=n.MyDataType,F.MyFieldType=n.MyFieldType,F.UIContralType=n.UIContralType,F.UIIsEnable=!1,F.UIWidth=n.UIWidth,F.MinLen=n.MinLength,F.MaxLen=n.MaxLength,F.UIIsEnable=!n.UIIsReadonly,F.GroupID=c,F.Idx=l+10,(yield F.IsExits())==!0?yield F.Update():yield F.Insert(),S+=F.KeyOfEn+",",N+=""+F.KeyOfEn+"="+F.Name+",",l++}S=S.substring(0,S.length-1);const s=new b;return s.MyPK=e+"_"+t.KeyOfEn+"_Pop",s.FK_MapData=e,s.ExtModel="Pop",s.ExtType="Pop",s.DoWay="PopTableSimple",s.AttrOfOper=t.KeyOfEn,s.Doc="",s.Tag=N,s.Tag5="Self",s.Tag2="SELECT "+a+" AS No, "+p+" AS Name,"+S+" FROM "+i._enMap.PhysicsTable+" WHERE "+a+" like ~%@Key%~ OR "+p+" like ~%@Key%~",s.Tag6="SELECT "+p+" AS "+o+p+", "+S+" FROM "+i._enMap.PhysicsTable+" WHERE "+a+"=~@Key~",s.DBType="0",s.FK_DBSrc="local",s.PopSelectType=0,s.H=600,s.W=800,a=="No"?s.AtPara="@Title=弹窗返回值@BtnLab=查找@SearchTip=请输入"+r.Name+"编号、名称@ShowModel=0@PopSelectType=0":s.AtPara="@Title=弹窗返回值@BtnLab=查找@SearchTip=请输入"+r.Name+"单据编号、标题@ShowModel=0@PopSelectType=0",yield K.InitGenerDBSrc_BySQL("Frm",e+"_"+t.KeyOfEn,"Pop.TableSearch","SFTable",s.Tag2),yield K.InitGenerDBSrc_BySQL("Frm",e+"_"+t.KeyOfEn,"FullDataBody","Search",s.Tag6),s.Tag2="",s.Tag6="",s.SetPara("IsUp","1"),(yield s.IsExits())==!0?yield s.Update():yield s.Insert(),new D(M.Message,"已经引入成功，请测试设置。")})}FrmBillInput(e,E,c,a,p,m,y){return d(this,null,function*(){let i=E.replace("Dict_","");i=E.replace("Bill_",""),i=E.replace("Ask_",""),i=E.replace("Port_",""),i=E.replace("En_","");const o=new g;o.No=E,yield o.Retrieve();const t=new f;if(t.MyPK=e+"_"+i+a,yield t.IsExits())return new D(M.Error,"该控件ID已经存在,请检查该实体是否引入过？");t.KeyOfEn=i+a,t.Name=o.Name,a=="No"&&(t.Tip="请输入["+o.Name+"]编号或名称."),a=="BillNo"&&(t.Tip="请输入["+o.Name+"]单号或标题."),t.Icon="icon-notebook",t.GroupID=c,t.FK_MapData=e,t.Idx=-100,yield t.Insert(),t.Idx=-1002,yield t.DirectUpdate();const r=new f;r.MyPK=e+"_"+i+p,r.KeyOfEn=i+p,a=="BillNo"?r.Name=o.Name+"单据编号":r.Name=o.Name+"名称",r.GroupID=c,r.FK_MapData=e,r.Idx=-1001,r.UIIsEnable=0,yield r.DirectInsert();let N="No=编号,Name=名称,";const I=m.split(",");let S="";for(let s=0;s<I.length;s++){const P=I[s],n=new f;n.MyPK=P,yield n.Retrieve(),n.FK_MapData=e,n.MyPK=n.FK_MapData+"_"+n.KeyOfEn,n.UIIsEnable=!1,n.GroupID=c,n.Idx=s,(yield n.IsExits())==!0?yield n.Update():yield n.Insert(),S+=n.KeyOfEn+",",N+=""+n.KeyOfEn+"="+n.Name+","}S=S.substring(0,S.length-1);const l=new b;return l.MyPK=e+"_"+t.KeyOfEn+"_Pop",l.FK_MapData=e,l.ExtModel="Pop",l.ExtType="Pop",l.DoWay="PopTableSimple",l.AttrOfOper=t.KeyOfEn,l.Doc="",l.Tag=N,l.Tag5="Self",l.Tag2="SELECT "+a+" AS No, "+p+" AS Name,"+S+" FROM "+o.PTable+" WHERE "+a+" like ~%@Key%~ OR "+p+" like ~%@Key%~",l.Tag6="SELECT "+p+" AS "+i+p+", "+S+" FROM "+o.PTable+" WHERE "+a+"=~@Key~",l.DBType="0",l.FK_DBSrc="local",l.PopSelectType=0,l.H=600,l.W=800,yield K.InitGenerDBSrc_BySQL("Frm",e+"_"+t.KeyOfEn,"Pop.TableSearch","SFTable",l.Tag2),yield K.InitGenerDBSrc_BySQL("Frm",e+"_"+t.KeyOfEn,"FullDataBody","Search",l.Tag6),l.Tag2="",l.Tag6="",l.SetPara("IsUp","1"),a=="No"?l.AtPara="@Title=弹窗返回值@BtnLab=查找@SearchTip=请输入"+r.Name+"编号、名称@ShowModel=0@PopSelectType=0":l.AtPara="@Title=弹窗返回值@BtnLab=查找@SearchTip=请输入"+r.Name+"单据编号、标题@ShowModel=0@PopSelectType=0",(yield l.IsExits())==!0?yield l.Update():yield l.Insert(),new D(M.Message,"已经引入成功，请测试设置。")})}GenerEntityFields(){return d(this,null,function*(){const e=this.RequestVal("tb1","Entity.EnName"),E=yield G.GetEn(e),c=["No","OID","MyPK","NodeID","WorkID","Name"],a=E._enMap.attrs.filter(p=>!c.includes(p.Key)).map(p=>({No:p.Key,Name:p.Desc}));return JSON.stringify(a)})}GenerFrmIDs(){const e=this.RequestVal("tb1","FrmFlow"),E="ND"+parseInt(e)+"Rpt",c=parseInt(parseInt(e)+"01");return w.SQLOfCondByFrm(c,E)}GenerTableFields(){let e=this.RequestVal("tb1","FrmInput");return e||(e=this.RequestVal("tb1","FrmBill")),e||(e=this.RequestVal("tb1","RefEntityNoName")),e||(e=this.RequestVal("tb1","FrmEntityNoNameInput")),e||(e=this.RequestVal("tb1","FrmEntity")),e||(e=this.RequestVal("tb1","FrmFlow.FrmID")),w.SQLOfBillFields(e)}}export{$ as GPN_CtrlPop};
