var x=Object.defineProperty;var P=(m,l,t)=>l in m?x(m,l,{enumerable:!0,configurable:!0,writable:!0,value:t}):m[l]=t;var d=(m,l,t)=>P(m,typeof l!="symbol"?l+"":l,t);var N=(m,l,t)=>new Promise((i,y)=>{var p=n=>{try{c(t.next(n))}catch(s){y(s)}},E=n=>{try{c(t.throw(n))}catch(s){y(s)}},c=n=>n.done?i(n.value):Promise.resolve(n.value).then(p,E);c((t=t.apply(m,l)).next())});import{X as A,y as S,an as B,bj as f,G as M,k as D,r as _}from"./entry/index-D1KiW6Ye-1772173619516.js";import{M as g}from"./MapExt-BqYiDMSK.js";import{MapData as U}from"./MapData-LaKCjg3t.js";import{createGroupField as C}from"./CreateContainerFunctions-CAAypCtY.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./EnumLab-CsLi93T0.js";import"./Entity-B3g17D0i.js";import"./Request-j_r_8a0J.js";import"./BSEntities-ChBcQIFY.js";import"./GroupField-CtnAntNI.js";import"./EntityOID-DrWiFFKy.js";import"./MapDtl-Cv0K0k9Z.js";class $ extends A{constructor(){super("GPN_CtrlAutoFullDict");d(this,"InputEmpDesc",`
#### 实体引用
- **功能说明**: 创建一个引用实体的自动填充组件
- **工作原理**: 
  - 创建一个文本框字段，用于输入实体编号或名称
  - 系统会自动查询实体信息
  - 选中的实体数据会自动填充到表单的其他字段中
- **操作步骤**:
  1. 选择要引用的实体类型
  2. 选择要引入的字段（可以多选）
  3. 系统自动创建引用组件和填充字段
- **字段创建规则**: 
  - 主字段：存储实体编号（No）或实体名称（Name）
  - 附加字段：根据选择的字段自动创建，用于显示实体的其他信息
- **数据存储**: 
  - 组件配置数据存储在Sys_MapExt的扩展属性里
  - 实体数据存储在表单字段中
- **使用场景**: 
  - 在订单中引用产品信息
  - 在表单中引用客户信息
  - 任何需要引用其他实体数据的场景
- **注意事项**: 
  - 引用的实体必须已存在且状态正常（EntityState >= 1）
  - 字段名建议使用有意义的名称，如"产品编号"、"客户编号"等
  - 系统会自动过滤已归档或已删除的实体
`);this.PageTitle="引用实体"}Init(){return N(this,null,function*(){this.AddGroup("AA","内置","icon-list"),this.SelectItemsByList("FrmEntityNoNameInput","实体引用",this.InputEmpDesc,!1,S.srcFrmEntityNoName),this.SelectItemsByList("FrmEntityNoNameInput.Fields","引入字段",this.InputEmpDesc,!0,this.GenerTableFields)})}GenerSorts(){return N(this,null,function*(){const t=B();return Promise.resolve(t.widgetsList.map(i=>({No:i.id,Name:i.title})))})}Save_TextBox_X(t,i,y,p,E){return N(this,null,function*(){const c=this.RequestVal("FrmID");if(t=="FrmEntityNoNameInput.Fields"){const n=this.RequestVal("tb1","FrmEntityNoNameInput");return yield this.FrmInput(c,n,i,"No","Name",y,p)}})}GenerTableFields(){let t=this.RequestVal("tb1","FrmInput");return t||(t=this.RequestVal("tb1","FrmBillInput")),t||(t=this.RequestVal("tb1","RefEntityNoName")),t||(t=this.RequestVal("tb1","FrmEntityNoNameInput")),S.SQLOfBillFields(t)}FrmInput(t,i,y,p,E,c,n){return N(this,null,function*(){let s=i.replace("Dict_","");s=i.replace("Bill_",""),s=i.replace("Ask_",""),s=i.replace("Port_",""),s=i.replace("En_","");const u=new U;u.No=i,yield u.Retrieve();const T={title:u.Name},O=yield C(T,t+"",2,""),F=parseInt(O.PKVal),r=new f;if(r.MyPK=t+"_"+s+p,yield r.IsExits())return new M(D.Error,"该控件ID已经存在,请检查该实体是否引入过？");r.KeyOfEn="F"+s+p,r.Name=u.Name,r.GroupID=F,r.FK_MapData=t,r.Idx=1,r.UIIsEnable=1,yield r.Insert();const b=10,o=new f;o.MyPK=t+"_"+s+E,o.KeyOfEn="F"+s+E,p=="BillNo"?o.Name=u.Name+"单据标题":o.Name=u.Name+"名称",o.GroupID=F,o.FK_MapData=t,o.Idx=1+b,o.UIIsEnable=0,yield o.Insert();const w=c.split(",");let I="SELECT  Name as "+o.KeyOfEn;for(let K=0;K<w.length;K++){const R=w[K],e=new f(R);yield e.RetrieveFromDBSources();const h=e.KeyOfEn;yield e.Retrieve(),e.FK_MapData=t,e.MyPK=e.FK_MapData+"_"+e.KeyOfEn,e.KeyOfEn=e.FK_MapData+"_"+e.KeyOfEn,e.UIIsEnable=!1,e.UIVisible=1,e.GroupID=F,(yield e.IsExits())==!0?yield e.Update():yield e.Insert(),I+=" ,"+h+" AS "+e.KeyOfEn}I+=" FROM "+u.PTable+" WHERE (No like ~%@Key%~ OR Name like ~%@Key%~) AND EntityState >=1 ";const a=new g;a.MyPK=t+"_"+r.KeyOfEn+"_TBFullCtrl",a.FK_MapData=t,a.ExtModel="TBFullCtrl",a.ExtType="TBFullCtrl",a.DoWay="Simple",a.AttrOfOper=r.KeyOfEn,a.Doc="",a.Tag4="SELECT "+p+" AS No, "+E+" AS Name From "+u.PTable+" WHERE "+p+" like ~%@Key%~ OR "+E+" like ~%@Key%~",a.Tag5="Self",a.Tag6=I,a.DBType="0",a.FK_DBSrc="local",(yield a.IsExits())==!0?yield a.Update():yield a.Insert();const G=_.UrlEn("TS.FrmUI.MapAttrString",r.MyPK);return new M(D.GoToUrl,G)})}}export{$ as GPN_CtrlAutoFullDict};
