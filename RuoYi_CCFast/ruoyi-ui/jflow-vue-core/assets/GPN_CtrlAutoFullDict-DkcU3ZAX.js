import{Ps as e}from"./wf-app-BffwM3uj.js";import{BT as t,MA as n,Sj as r,_A as i,aM as a,jh as o,kA as s,nM as c,xj as l}from"./mobile-app-B7PGQM-Z.js";var u=class extends r{constructor(){super(`GPN_CtrlAutoFullDict`),this.PageTitle=`引用实体`}async Init(){this.AddGroup(`AA`,`内置`,`icon-list`),this.SelectItemsByList(`FrmEntityNoNameInput`,`实体引用`,this.InputEmpDesc,!1,c.srcFrmEntityNoName),this.SelectItemsByList(`FrmEntityNoNameInput.Fields`,`引入字段`,this.InputEmpDesc,!0,this.GenerTableFields)}async GenerSorts(){let e=n();return Promise.resolve(e.widgetsList.map(e=>({No:e.id,Name:e.title})))}async Save_TextBox_X(e,t,n,r,i){let a=this.RequestVal(`FrmID`);if(e==`FrmEntityNoNameInput.Fields`){let e=this.RequestVal(`tb1`,`FrmEntityNoNameInput`);return await this.FrmInput(a,e,t,`No`,`Name`,n,r)}}GenerTableFields(){let e=this.RequestVal(`tb1`,`FrmInput`);return e||=this.RequestVal(`tb1`,`FrmBillInput`),e||=this.RequestVal(`tb1`,`RefEntityNoName`),e||=this.RequestVal(`tb1`,`FrmEntityNoNameInput`),c.SQLOfBillFields(e)}async FrmInput(n,r,c,u,d,f,p){let m=r.replace(`Dict_`,``);m=r.replace(`Bill_`,``),m=r.replace(`Ask_`,``),m=r.replace(`Port_`,``),m=r.replace(`En_`,``);let h=new o;h.No=r,await h.Retrieve();let g=await e({title:h.Name},n+``,2,``),_=parseInt(g.PKVal),v=new s;if(v.MyPK=n+`_`+m+u,await v.IsExits())return new l(a.Error,`该控件ID已经存在,请检查该实体是否引入过？`);v.KeyOfEn=`F`+m+u,v.Name=h.Name,v.GroupID=_,v.FK_MapData=n,v.Idx=1,v.UIIsEnable=1,await v.Insert();let y=new s;y.MyPK=n+`_`+m+d,y.KeyOfEn=`F`+m+d,u==`BillNo`?y.Name=h.Name+`单据标题`:y.Name=h.Name+`名称`,y.GroupID=_,y.FK_MapData=n,y.Idx=11,y.UIIsEnable=0,await y.Insert();let b=f.split(`,`),x=`SELECT  Name as `+y.KeyOfEn;for(let e=0;e<b.length;e++){let t=b[e],r=new s(t);await r.RetrieveFromDBSources();let i=r.KeyOfEn;await r.Retrieve(),r.FK_MapData=n,r.MyPK=r.FK_MapData+`_`+r.KeyOfEn,r.KeyOfEn=r.FK_MapData+`_`+r.KeyOfEn,r.UIIsEnable=!1,r.UIVisible=1,r.GroupID=_,await r.IsExits()==1?await r.Update():await r.Insert(),x+=` ,`+i+` AS `+r.KeyOfEn}x+=` FROM `+h.PTable+` WHERE (No like ~%@Key%~ OR Name like ~%@Key%~) AND EntityState >=1 `;let S=new t;S.MyPK=n+`_`+v.KeyOfEn+`_TBFullCtrl`,S.FK_MapData=n,S.ExtModel=`TBFullCtrl`,S.ExtType=`TBFullCtrl`,S.DoWay=`Simple`,S.AttrOfOper=v.KeyOfEn,S.Doc=``,S.Tag4=`SELECT `+u+` AS No, `+d+` AS Name From `+h.PTable+` WHERE `+u+` like ~%@Key%~ OR `+d+` like ~%@Key%~`,S.Tag5=`Self`,S.Tag6=x,S.DBType=`0`,S.FK_DBSrc=`local`,await S.IsExits()==1?await S.Update():await S.Insert();let C=i.UrlEn(`TS.FrmUI.MapAttrString`,v.MyPK);return new l(a.GoToUrl,C)}InputEmpDesc=`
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
`};export{u as GPN_CtrlAutoFullDict};