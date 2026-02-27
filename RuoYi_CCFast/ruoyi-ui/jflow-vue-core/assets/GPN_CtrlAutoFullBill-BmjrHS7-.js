var P=Object.defineProperty;var D=(m,r,t)=>r in m?P(m,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):m[r]=t;var w=(m,r,t)=>D(m,typeof r!="symbol"?r+"":r,t);var I=(m,r,t)=>new Promise((s,F)=>{var n=o=>{try{E(t.next(o))}catch(i){F(i)}},p=o=>{try{E(t.throw(o))}catch(i){F(i)}},E=o=>o.done?s(o.value):Promise.resolve(o.value).then(n,p);E((t=t.apply(m,r)).next())});import{X as O,y as B,an as R,bj as T,G as b,k as G,r as g}from"./entry/index-D1KiW6Ye-1772173619516.js";import{M as A}from"./MapExt-BqYiDMSK.js";import{MapData as U}from"./MapData-LaKCjg3t.js";import{createGroupField as _}from"./CreateContainerFunctions-CAAypCtY.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./EnumLab-CsLi93T0.js";import"./Entity-B3g17D0i.js";import"./Request-j_r_8a0J.js";import"./BSEntities-ChBcQIFY.js";import"./GroupField-CtnAntNI.js";import"./EntityOID-DrWiFFKy.js";import"./MapDtl-Cv0K0k9Z.js";class Z extends O{constructor(){super("GPN_CtrlAutoFullBill");w(this,"InputEmpDesc",`
#### 单据引用
- **功能说明**: 创建一个引用单据的自动填充组件
- **工作原理**: 
  - 创建一个文本框字段，用于输入单据编号或标题
  - 系统会自动查询单据信息
  - 选中的单据数据会自动填充到表单的其他字段中
- **操作步骤**:
  1. 选择要引用的单据类型
  2. 选择要引入的字段（可以多选）
  3. 系统自动创建引用组件和填充字段
- **字段创建规则**: 
  - 主字段：存储单据编号（BillNo）或单据标题（Title）
  - 附加字段：根据选择的字段自动创建，用于显示单据的其他信息
- **数据存储**: 
  - 组件配置数据存储在Sys_MapExt的扩展属性里
  - 单据数据存储在表单字段中
- **使用场景**: 
  - 在订单中引用客户信息
  - 在报销单中引用费用明细
  - 任何需要引用其他单据数据的场景
- **注意事项**: 
  - 引用的单据必须已存在
  - 字段名建议使用有意义的名称，如"客户编号"、"费用单号"等
`);this.PageTitle="引用单据"}Init(){return I(this,null,function*(){this.AddGroup("A","内置","icon-list"),this.SelectItemsByGroupList("FrmBillInput","单据引用",this.InputEmpDesc,!1,B.srcFrmTree,B.srcFrmListOfBill),this.SelectItemsByList("FrmBillInput.Fields","引入字段",this.InputEmpDesc,!0,this.GenerTableFields)})}GenerSorts(){return I(this,null,function*(){const t=R();return Promise.resolve(t.widgetsList.map(s=>({No:s.id,Name:s.title})))})}Save_TextBox_X(t,s,F,n,p){return I(this,null,function*(){const E=this.RequestVal("FrmID");if(t=="FrmBillInput.Fields"){const o=this.RequestVal("tb1","FrmBillInput");return yield this.FrmInput(E,o,s,"BillNo","Title",F,n)}})}FrmInput(t,s,F,n,p,E,o){return I(this,null,function*(){let i=s.replace("Dict_","");i=s.replace("Bill_",""),i=s.replace("Ask_",""),i=s.replace("Port_",""),i=s.replace("En_","");const c=new U;c.No=s,yield c.Retrieve();const M={title:c.Name},S=yield _(M,t+"",2,""),N=parseInt(S.PKVal),d=90,l=new T;if(l.MyPK=t+"_"+i+n,yield l.IsExits())return new b(G.Error,"该控件ID已经存在,请检查该实体是否引入过？");l.KeyOfEn=i+n,l.Name=c.Name,l.GroupID=N,l.FK_MapData=t,l.UIIsEnable=1,l.Idx=0+d,yield l.Insert();const u=new T;u.MyPK=t+"_"+i+p,u.KeyOfEn="F"+i+p,n=="BillNo"?u.Name=c.Name+"单据标题":u.Name=c.Name+"名称",u.GroupID=N,u.FK_MapData=t,u.Idx=1+d,u.UIIsEnable=0,yield u.Insert();const f=E.split(",");let y="";for(let K=0;K<f.length;K++){const x=f[K],a=new T(x);yield a.Retrieve(),a.FK_MapData=t,a.MyPK=a.FK_MapData+"_"+a.KeyOfEn,a.KeyOfEn=a.KeyOfEn,a.UIIsEnable=!1,a.UIVisible=1,a.GroupID=N,(yield a.IsExits())==!0?yield a.Update():yield a.Insert(),y+=a.KeyOfEn+","}y=y.substring(0,y.length-1);const e=new A;e.MyPK=t+"_"+l.KeyOfEn+"_TBFullCtrl",e.FK_MapData=t,e.ExtModel="TBFullCtrl",e.ExtType="TBFullCtrl",e.DoWay="Simple",e.AttrOfOper=l.KeyOfEn,e.Doc="",e.Tag4="SELECT "+n+" AS No, "+p+" AS Name From "+c.PTable+" WHERE "+n+" like ~%@Key%~ OR "+p+" like ~%@Key%~",e.Tag5="Self",e.Tag6="SELECT "+p+" AS "+i+p+", "+y+" From "+c.PTable+" WHERE "+n+"=~@Key~",e.DBType="0",e.FK_DBSrc="local",(yield e.IsExits())==!0?yield e.Update():yield e.Insert();const h=g.UrlEn("TS.FrmUI.MapAttrString",l.MyPK);return new b(G.GoToUrl,h)})}GenerTableFields(){let t=this.RequestVal("tb1","FrmInput");return t||(t=this.RequestVal("tb1","FrmBillInput")),t||(t=this.RequestVal("tb1","RefEntityNoName")),t||(t=this.RequestVal("tb1","FrmEntityNoNameInput")),B.SQLOfBillFields(t)}}export{Z as GPN_CtrlAutoFullBill};
