var V=Object.defineProperty;var g=(N,d,e)=>d in N?V(N,d,{enumerable:!0,configurable:!0,writable:!0,value:e}):N[d]=e;var E=(N,d,e)=>g(N,typeof d!="symbol"?d+"":d,e);var w=(N,d,e)=>new Promise((l,n)=>{var o=s=>{try{t(e.next(s))}catch(a){n(a)}},u=s=>{try{t(e.throw(s))}catch(a){n(a)}},t=s=>s.done?l(s.value):Promise.resolve(s.value).then(o,u);t((e=e.apply(N,d)).next())});import{X as q,y as h,Y as K,cW as P,Z as A,by as H,as as U,bj as T,G as b,k as f,r as O,p as G}from"./entry/index-D1KiW6Ye-1772173619516.js";import{M as L}from"./MapExt-BqYiDMSK.js";import{MapData as C}from"./MapData-LaKCjg3t.js";import{GroupField as v}from"./GroupField-CtnAntNI.js";import{GloGenerDBSrc as Q}from"./GloGenerDBSrc-nuNaDAq9.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./EnumLab-CsLi93T0.js";import"./EntityOID-DrWiFFKy.js";import"./GenerDBSrc-BZCNG-GA.js";class D extends q{constructor(){super("GPN_CtrlInput");E(this,"InputEmpDesc",`
  #### 帮助
  - 创建一个文本框的字段，存储人员编号。
  - 附加创建：电话、邮件字段。
  - 让其可以使用文本框自动完成模式的人员信息的填充,数据获取 Port_Emp表， 电话，邮件。 
  - 用户输入账号，就可以查询出来，该人员的姓名，进而把其他的数据也显示到字段里。
  - 字段名规则，比如输入，人员账号
  #### 数据存储.
  - 数据存在Sys_MapExt的扩展属性里.
    `);E(this,"FlowDesc",`
#### 流程自动完成
- **功能说明**: 创建一个文本框字段，存储流程实例OID，支持自动完成输入
- **编号字段**: 默认使用OID，如果BillNo存在值，可以在字段属性中修改为BillNo
- **附加字段**: 可以选择附加字段，使用自动完成进行信息填充
- **数据存储**: 数据存储在Sys_MapExt的扩展属性里
`);E(this,"FrmEntity_Help",`
#### 选择实体
- **功能说明**: 从实体库中选择一个实体作为自动完成数据源
- **操作步骤**:
  1. 从实体分类树中选择实体
  2. 选择要引入的字段
  3. 系统自动创建自动完成输入框
- **注意事项**: 
  - 只能选择已存在的实体
  - 字段选择支持多选
`);E(this,"FrmEntity_SelectField_Help",`
#### 选择字段
- **功能说明**: 选择要从实体中引入的字段
- **操作说明**: 
  - 可以多选字段
  - 选中的字段会在自动完成中显示
  - 输入时自动提示匹配的数据
- **注意事项**: 
  - 建议选择编号和名称字段
  - 可以根据需要选择其他业务字段
`);E(this,"FrmBill_Help",`
#### 选择单据
- **功能说明**: 从单据库中选择一个单据作为自动完成数据源
- **操作步骤**:
  1. 从单据分类树中选择单据
  2. 选择要引入的字段
  3. 系统自动创建自动完成输入框
- **注意事项**: 
  - 只能选择已存在的单据
  - 字段选择支持多选
`);E(this,"FrmBill_Fields_Help",`
#### 引入字段
- **功能说明**: 选择要从单据中引入的字段
- **操作说明**: 
  - 可以多选字段
  - 选中的字段会在自动完成中显示
  - 输入时自动提示匹配的单据数据
- **注意事项**: 
  - 建议选择BillNo和Title字段
  - 可以根据需要选择其他业务字段
`);E(this,"SQLInput_Help",`
#### SQL导入
- **功能说明**: 从SQL数据源中选择表和字段作为自动完成数据源
- **操作步骤**:
  1. 选择数据源
  2. 选择表
  3. 选择编号列和名称列
  4. 选择要引入的字段
- **适用场景**: 
  - 需要从外部数据库获取数据
  - 需要自定义数据源
- **注意事项**: 
  - 需要先配置数据源
  - 表必须包含编号和名称字段
`);E(this,"SQLInput_Table_Help",`
#### 选择表
- **功能说明**: 从数据源中选择一个表
- **操作说明**: 
  - 系统会自动列出数据源中的所有表
  - 选择表后，系统会列出该表的所有字段
- **注意事项**: 
  - 只能选择已存在的表
  - 表必须包含编号和名称字段
`);E(this,"SQLInput_No_Help",`
#### 编号列
- **功能说明**: 选择表中作为编号的字段
- **操作说明**: 
  - 从表的字段列表中选择编号字段
  - 通常选择主键或唯一标识字段
- **注意事项**: 
  - 编号字段用于唯一标识记录
  - 建议选择主键字段
`);E(this,"SQLInput_Name_Help",`
#### 名称列
- **功能说明**: 选择表中作为名称的字段
- **操作说明**: 
  - 从表的字段列表中选择名称字段
  - 通常选择显示名称或标题字段
- **注意事项**: 
  - 名称字段用于显示和搜索
  - 建议选择文本类型字段
`);E(this,"SQLInput_Fields_Help",`
#### 引入的字段
- **功能说明**: 选择要从表中引入的字段
- **操作说明**: 
  - 可以多选字段
  - 选中的字段会在自动完成中显示
  - 输入时自动提示匹配的数据
- **注意事项**: 
  - 字段选择支持多选
  - 可以根据需要选择业务字段
`);E(this,"FlowInput_Help",`
#### 流程引用（开发中）
- **功能说明**: 从流程中选择表单作为自动完成数据源
- **状态**: 功能开发中
- **预期功能**: 
  - 选择流程和表单
  - 选择要引入的字段
  - 创建自动完成输入框
`);this.PageTitle="文本框自动完成"}Init(){return w(this,null,function*(){this.AddGroup("B","单据实体引入"),this.SelectItemsByGroupList("FrmEntity","实体",this.FrmEntity_Help,!1,h.srcFrmTree,h.srcFrmDictList),this.SelectItemsByList("FrmEntity.SelectField","选择字段",this.FrmEntity_SelectField_Help,!0,this.GenerTableFields),this.SelectItemsByGroupList("FrmBill","单据",this.FrmBill_Help,!1,h.srcFrmTree,h.srcFrmListOfBill),this.SelectItemsByList("FrmBill.Fields","引入字段",this.FrmBill_Fields_Help,!0,this.GenerTableFields),this.SelectItemsByTreeEns("FrmFlow","流程",this.FlowDesc,!1,h.srcFlowSorts,"0",h.srcFlowsByFlowSort,"",!1),this.SelectItemsByList("FrmFlow.FrmID","选择表单",this.FlowDesc,!0,this.GenerFrmIDs),this.SelectItemsByList("FrmFlow.FrmID.Fields","选择字段",this.FlowDesc,!0,this.GenerTableFields),this.AddIcon("icon-plus","FrmEntity"),this.AddIcon("icon-notebook","FrmBill"),this.SelectItemsByList("SQLInput","SQL导入",this.SQLInput_Help,!1,h.srcDBSrc),this.SelectItemsByList("SQLInput.Table","选择表",this.SQLInput_Table_Help,!1,()=>w(this,null,function*(){const e=new K(this.RequestVal("tb1","SQLInput"));yield e.Retrieve();const l=yield e.GenerTables();return JSON.stringify(l)})),this.SelectItemsByList("SQLInput.Table.No","编号列",this.SQLInput_No_Help,!1,()=>w(this,null,function*(){const e=new K(this.RequestVal("tb1","SQLInput"));yield e.Retrieve();const l=yield e.GenerTableFields(this.RequestVal("tb1","SQLInput.Table"));return JSON.stringify(l)})),this.SelectItemsByList("SQLInput.Table.No.Name","名称列",this.SQLInput_Name_Help,!1,()=>w(this,null,function*(){const e=new K(this.RequestVal("tb1","SQLInput"));yield e.Retrieve();const l=yield e.GenerTableFields(this.RequestVal("tb1","SQLInput.Table"));return JSON.stringify(l)})),this.SelectItemsByList("SQLInput.Table.No.Name.Fields","引入的字段",this.SQLInput_Fields_Help,!0,()=>w(this,null,function*(){const e=new K(this.RequestVal("tb1","SQLInput"));yield e.Retrieve();const l=yield e.GenerTableFields(this.RequestVal("tb1","SQLInput.Table"));return JSON.stringify(l)})),this.AddGroup("Z","其他引入"),this.SelectItemsByGroupList("FlowInput","流程引用(开发中)",this.FlowInput_Help,!1,h.srcFlowSorts,h.srcFlows,!1),this.SelectItemsByList("FlowInput.Fields","引入字段",this.InputEmpDesc,!0,this.GenerTableFields),this.SelectItemsByList("RefSFSearch","引入查询",this.InputEmpDesc,!1,new P),this.SelectItemsByList("RefSFSearch.Fields","引入字段",this.InputEmpDesc,!0,this.SFSearchTableFields),this.SelectItemsByList("RefSFSearch.Fields.No","编号列",this.InputEmpDesc,!0,this.SFSearchTableFields),this.SelectItemsByList("RefSFSearch.Fields.No.Name","名称列",this.InputEmpDesc,!0,this.SFSearchTableFields)})}SFSearchTableFields(){return w(this,null,function*(){const e=this.RequestVal("tb1","RefSFSearch"),l=new A;yield l.Retrieve("RefPKVal",e);const n=new H;for(let o=0;o<l.length;o++){const u=l[o],t=new U;t.No=u.AttrKey,t.Name=u.AttrKey,n.push(t)}return n})}GenerFrmIDs(){const e=this.RequestVal("tb1","FrmFlow"),l="ND"+parseInt(e)+"Rpt",n=parseInt(parseInt(e)+"01");return h.SQLOfCondByFrm(n,l)}GenerTableFields(){return w(this,null,function*(){let e=this.RequestVal("tb1","FrmInput");return e||(e=this.RequestVal("tb1","FrmBill")),e||(e=this.RequestVal("tb1","RefEntityNoName")),e||(e=this.RequestVal("tb1","FrmEntityNoNameInput")),e||(e=this.RequestVal("tb1","FrmEntity")),e||(e=this.RequestVal("tb1","FrmFlow.FrmID")),h.SQLOfBillFields(e)})}GenerSorts(){return w(this,null,function*(){return[]})}Save_TextBox_X(e,l,n,o,u){return w(this,null,function*(){const t=this.RequestVal("FrmID");if(e==="InputEmp"){const s=yield D.GenerNewGroupField("人员信息",t);return yield this.InputEmp(t,s,n,o)}if(e=="FrmEntity.SelectField"){const s=this.RequestVal("tb1","FrmEntity"),a=this.RequestVal("tb2","FrmEntity"),r=yield D.GenerNewGroupField(a,t);return yield this.FrmBillInput(t,s,r,"No","Name",n,o)}if(e=="SQLInput.Table.No.Name.Fields"){const s=yield D.GenerNewGroupField("SQL模式获取",t);return yield this.SQLInput(t,s,n,o)}if(e=="FrmBill.Fields"){const s=this.RequestVal("tb1","FrmBill"),a=this.RequestVal("tb2","FrmBill"),r=yield D.GenerNewGroupField(a,t);return yield this.FrmBillInput(t,s,r,"BillNo","Title",n,o)}if(e=="FrmFlow.FrmID.Fields"){const s=this.RequestVal("tb1","FrmFlow.FrmID"),a=this.RequestVal("tb2","FrmFlow.FrmID"),r=yield D.GenerNewGroupField(a,t);return yield this.FrmBillInput(t,s,r,"OID","Title",n,o)}if(e=="RefSFSearch.Fields.No.Name"){const s=this.RequestVal("tb1","RefSFSearch"),a=this.RequestVal("tb2","RefSFSearch"),r=this.RequestVal("tb1","RefSFSearch.Fields"),c=this.RequestVal("tb1","RefSFSearch.Fields"),m=this.RequestVal("tb1","RefSFSearch.Fields.No"),F=this.RequestVal("tb1","RefSFSearch.Fields.No.Name"),S=yield D.GenerNewGroupField(a,s);return yield this.SearchInput(t,s,S,m,F,r,c)}})}static GenerNewGroupField(e,l){return w(this,null,function*(){const n=new v;return n.Lab=e,n.FrmID=l,yield n.Insert(),n.OID.toString()})}SearchInput(e,l,n,o,u,t,s){return w(this,null,function*(){const a=new T;if(a.MyPK=e+"_"+l+o,yield a.IsExits())return new b(f.Error,"该控件ID已经存在,请检查该实体是否引入过？");a.KeyOfEn=l+o,a.Name=u,a.Tip="请输入["+u+"]编号或名称.",a.Icon="icon-notebook",a.GroupID=n,a.FK_MapData=e,a.Idx=0,yield a.Insert(),a.Idx=-1,yield a.DirectUpdate();const r=new T;r.MyPK=e+"_"+l+u,r.KeyOfEn=l+u,r.Name=u+"名称",r.GroupID=n,r.FK_MapData=e,r.Idx=1,r.UIIsEnable=0,yield r.Insert(),r.Idx=-1,yield r.DirectUpdate();const c=t.split(",");let m="";for(let S=0;S<c.length;S++){const p=c[S],i=new T;i.MyPK=p,yield i.Retrieve(),i.FK_MapData=e,i.MyPK=i.FK_MapData+"_"+i.KeyOfEn,i.UIIsEnable=!1,i.GroupID=n,i.Idx=S+10,(yield i.IsExits())==!0?yield i.Update():yield i.Insert(),m+=i.KeyOfEn+","}m=m.substring(0,m.length-1);const F=new L;return F.MyPK=e+"_"+a.KeyOfEn+"_TBFullCtrl",F.FK_MapData=e,F.ExtModel="TBFullCtrl",F.ExtType="TBFullCtrl",F.DoWay="Simple",F.AttrOfOper=a.KeyOfEn,F.Doc="",F.Tag5="Self",F.DBType="0",F.FK_DBSrc="local",(yield F.IsExits())==!0?yield F.Update():yield F.Insert(),new b(f.Message,"已经引入成功，请测试设置。")})}FrmBillInput(e,l,n,o,u,t,s){return w(this,null,function*(){let a=l.replace("Dict_","");a=l.replace("Bill_",""),a=l.replace("Ask_",""),a=l.replace("Port_",""),a=l.replace("En_","");const r=new C;r.No=l,yield r.Retrieve();const c=new T;if(c.MyPK=e+"_"+a+o,yield c.IsExits())return new b(f.Error,"该控件ID已经存在,请检查该实体是否引入过？");c.KeyOfEn=a+o,c.Name=r.Name,o=="No"&&(c.Tip="请输入["+r.Name+"]编号或名称."),o=="BillNo"&&(c.Tip="请输入["+r.Name+"]单号或标题."),c.Icon="icon-notebook",c.GroupID=n,c.FK_MapData=e,c.Idx=0,yield c.Insert(),c.Idx=-1,yield c.DirectUpdate();const m=new T;m.MyPK=e+"_"+a+u,m.KeyOfEn=a+u,o=="BillNo"?m.Name=r.Name+"单据标题":m.Name=r.Name+"名称",m.GroupID=n,m.FK_MapData=e,m.Idx=1,m.UIIsEnable=0,yield m.Insert(),m.Idx=-1,yield m.DirectUpdate();const F=t.split(",");let S="";for(let i=0;i<F.length;i++){const x=F[i],I=new T;I.MyPK=x,yield I.Retrieve(),I.FK_MapData=e,I.MyPK=I.FK_MapData+"_"+I.KeyOfEn,I.UIIsEnable=!1,I.GroupID=n,I.Idx=i+10,(yield I.IsExits())==!0?yield I.Update():yield I.Insert(),S+=I.KeyOfEn+","}S=S.substring(0,S.length-1);const p=new L;return p.MyPK=e+"_"+c.KeyOfEn+"_TBFullCtrl",p.FK_MapData=e,p.ExtModel="TBFullCtrl",p.ExtType="TBFullCtrl",p.DoWay="Simple",p.AttrOfOper=c.KeyOfEn,p.Doc="",p.Tag4="SELECT "+o+" AS No, "+u+" AS Name FROM "+r.PTable+" WHERE "+o+" like ~%@Key%~ OR "+u+" like ~%@Key%~",p.Tag5="Self",p.Tag6="SELECT "+u+" AS "+a+u+", "+S+" FROM "+r.PTable+" WHERE "+o+"=~@Key~",p.DBType="0",p.FK_DBSrc="local",yield Q.InitGenerDBSrc_BySQL("Frm",e+"_"+c.KeyOfEn,"TBFullCtrl","SFTable",p.Tag4),yield Q.InitGenerDBSrc_BySQL("Frm",e+"_"+c.KeyOfEn,"FullDataBody","Search",p.Tag6),p.Tag4="",p.Tag6="",p.SetPara("IsUp","1"),(yield p.IsExits())==!0?yield p.Update():yield p.Insert(),new b(f.Message,"已经引入成功，请测试设置。")})}InputEmp(e,l,n,o){return w(this,null,function*(){const t=new T,s=o;if(t.MyPK=e+"_"+s+"Emp",yield t.IsExits())return new b(f.Error,"该控件ID已经存在："+s);t.KeyOfEn=s+"Emp",t.Name=n,t.GroupID=l,t.FK_MapData=e,t.Tip="请输入人员账号或名称.",t.Idx=1,yield t.Insert(),t.KeyOfEn=s+"Name",t.UIVisible=!0,t.UIIsEnable=0,t.Name="姓名",t.Idx=91,yield t.Insert(),t.KeyOfEn=s+"Tel",t.Name="电话",t.UIIsEnable=0,t.UIVisible=!0,t.Idx=92,yield t.Insert(),t.KeyOfEn=s+"Email",t.Name="邮件",t.UIIsEnable=0,t.UIVisible=!0,t.Idx=93,yield t.Insert();const a=new L;a.MyPK=e+"_"+s+"Emp_TBFullCtrl",a.RefPKVal=e+"_"+s+"Emp",a.FK_MapData=e,a.ExtModel="TBFullCtrl",a.ExtType="TBFullCtrl",a.DoWay="Simple",a.AttrOfOper=s+"Emp",a.Doc="",a.Tag4="SELECT No,Name From Port_Emp WHERE No like ~%@Key%~ OR Name like ~%@Key%~",a.Tag5="Self",a.Tag6="SELECT No,Name, Name as "+s+"Name, Email as "+s+"Email,Tel as "+s+"Tel From Port_Emp WHERE No=~@Key~",a.DBType="0",a.FK_DBSrc="local",yield a.Insert();const r=O.UrlEn("TS.FrmUI.MapAttrString",e+"_"+s+"Emp");return new b(f.GoToUrl,r)})}SQLInput(e,l,n,o){return w(this,null,function*(){const t=new T;if(t.MyPK=e+"_DictNo",(yield t.IsExits())==!0)return new b(f.Error,"该控件ID=["+t.MyPK+"]已经存在");t.KeyOfEn="DictNo",t.Name="编号",t.GroupID=l,t.FK_MapData=e,t.Idx=90,t.Tip="请输入编号或名称.",t.Icon="icon-notebook",yield t.Insert(),t.KeyOfEn="DictName",t.Name="名称",t.Idx=91,yield t.Insert();const s=this.RequestVal("tb1","SQLInput.Table"),a=this.RequestVal("tb1","SQLInput.Table.No"),r=this.RequestVal("tb1","SQLInput.Table.No.Name"),c=n.split(","),m=o.split(","),F=new K(this.RequestVal("tb1","SQLInput"));yield F.Retrieve();const S=yield F.GenerTableFields(this.RequestVal("tb1","SQLInput.Table"));let p="SELECT "+r+" as DictName";for(let I=0;I<c.length;I++){const R=c[I];let _=m[I];_==""&&(_=R);const y=new T;y.FK_MapData=e,y.KeyOfEn="Dict"+R,y.Name=_,y.FK_MapData=e,y.GroupID=l,y.MyPK=y.FK_MapData+"_"+y.KeyOfEn,y.Idx=91+I;for(let M=0;M<S.length;M++){const B=S[M];B.FType.includes("int")==!0&&B.No==R&&(y.MyDataType=G.AppInt),B.FType.includes("float")==!0&&B.No==R&&(y.MyDataType=G.AppFloat),y.MyDataType==G.AppString&&B.FLen<4e3&&(y.MaxLen=B.FLen)}yield y.Save(),p+=","+R+" AS "+y.KeyOfEn}p+=" FROM "+s+" WHERE "+a+"=~@Key~ ";const i=new L;i.MyPK=e+"_DictNo_TBFullCtrl",(yield i.IsExits())==!0&&(yield i.Delete()),i.FK_MapData=e,i.ExtModel="TBFullCtrl",i.ExtType="TBFullCtrl",i.DoWay="Simple",i.AttrOfOper="DictNo",i.Doc="",i.Tag4="SELECT "+a+" as No,"+r+" as Name FROM "+s+" WHERE ("+a+" like ~%@Key%~ OR "+r+" like ~%@Key%~)",i.Tag5="Self",i.Tag6=p,i.DBType="0",i.FK_DBSrc=this.RequestVal("tb1","SQLInput"),i.SetPara("FromDBSrc",this.RequestVal("tb1","SQLInput")),i.SetPara("FromTable",s),i.SetPara("FromTable_No",a),i.SetPara("FromTable_Name",r),yield i.Insert();const x=O.UrlEn("TS.FrmUI.MapAttrString",e+"_DictNo");return new b(f.GoToUrl,x)})}}export{D as GPN_CtrlInput};
