var p=Object.defineProperty;var N=(l,i,r)=>i in l?p(l,i,{enumerable:!0,configurable:!0,writable:!0,value:r}):l[i]=r;var s=(l,i,r)=>N(l,typeof i!="symbol"?i+"":i,r);var h=(l,i,r)=>new Promise((T,o)=>{var D=t=>{try{e(r.next(t))}catch(a){o(a)}},Q=t=>{try{e(r.throw(t))}catch(a){o(a)}},e=t=>t.done?T(t.value):Promise.resolve(t.value).then(D,Q);e((r=r.apply(l,i)).next())});import{X as F,y as m,r as c,G as S,k as n}from"./entry/index-D1KiW6Ye-1772173619516.js";import{PTDBSrc as B,PTDBSrcs as L}from"./PTDBSrc-BPuXoYb6.js";import{b as P}from"./antd-CUTIsBG-.js";import"./vue-B_nnECRD.js";import"./FrmPrintTemplate-BTucurzA.js";import"./FrmPrintDB-C6endRZK.js";class w extends F{constructor(){super("GPN_PTDBSrc");s(this,"HelpBillEntity",`
#### 单据/实体/查询（打印数据源）
- **用途**：为打印模板选择一个现成的数据源（单据、实体、查询），打印时系统按该数据源取数并渲染模板。
- **单据/实体**：用于直接引用某个表单/实体的数据结构（字段、从表、附件）。
- **查询**：用于引用 SFSearch 的查询结果作为打印数据源。
- **注意事项**：
  - 同一个打印模板下，同一个“编号/引用对象”不建议重复添加。
`);s(this,"NewSearch_Help",`
#### 新建查询
- **用途**：新建一个 SFSearch（查询），用于后续作为打印数据源引用。
- **说明**：创建后返回到本页，再从“查询”中选择刚创建的查询即可。
`);s(this,"SQLDoc",`
  #### 帮助 
   - 支持内置表达式, @WebUser.*, 是当前登录人员信息: @WebUser.No 登录账号, @WebUser.Name 名称, @WebUser.DeptNo 部门账号,  
   - 比如： SELECT No,Name,Tel,Email FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 支持表单主表数据表达式.
   - 比如：表单主表有@XXX字段, 编写SQL可以使用 SELECT ZZ,AA,BB FROM IIII WHERE OID=@XXX  
        `);s(this,"Picture",`
  #### 帮助
   - 输入基于DataUser作为根目录的文件路径.
  `);s(this,"SQLTable_Help",`
#### 自定义主表SQL
- **功能说明**: 创建自定义的主表SQL数据源，用于打印模板
- **操作步骤**:
  1. 输入编号和名称
  2. 输入SQL查询语句
  3. 系统会自动创建数据源
- **适用场景**: 
  - 需要自定义主表数据查询
  - 需要复杂的数据关联查询
- **注意事项**: 
  - SQL语句必须返回数据
  - 支持使用系统变量，如：@WebUser.No
  - SQL语句会在打印时执行
`);s(this,"SQLDtl_Help",`
#### 自定义从表SQL
- **功能说明**: 创建自定义的从表SQL数据源，用于打印模板
- **操作步骤**:
  1. 输入编号和名称
  2. 输入SQL查询语句
  3. 系统会自动创建数据源
- **适用场景**: 
  - 需要自定义从表数据查询
  - 需要复杂的数据关联查询
- **注意事项**: 
  - SQL语句必须返回数据
  - 支持使用系统变量，如：@WebUser.No
  - SQL语句会在打印时执行
`);s(this,"Picture_Help",`
#### 插入图片
- **功能说明**: 在打印模板中插入图片
- **操作步骤**:
  1. 输入编号和名称
  2. 输入图片路径（基于DataUser目录）
  3. 系统会自动在打印模板中插入图片
- **适用场景**: 
  - 需要在打印模板中显示图片
  - 需要显示公司Logo等固定图片
- **注意事项**: 
  - 图片路径基于DataUser目录
  - 支持相对路径和绝对路径
  - 图片文件必须存在
`);s(this,"Chart_Help",`
#### 插入饼图
- **功能说明**: 在打印模板中插入饼图，通过SQL查询获取数据
- **操作步骤**:
  1. 输入编号和名称
  2. 输入饼图SQL表达式
  3. 系统会自动在打印模板中生成饼图
- **适用场景**: 
  - 需要在打印模板中显示数据图表
  - 需要数据可视化展示
- **注意事项**: 
  - SQL表达式必须返回图表所需的数据格式
  - 支持使用系统变量
  - 图表会在打印时动态生成
`);this.PageTitle="打印数据源",this.ForEntityClassID="TS.Sys.Printer.PTDBSrc"}Init(){return h(this,null,function*(){this.AddGroup("A","打印数据源","icon-print"),this.SelectItemsByGroupList("Bill","单据",this.HelpBillEntity,!1,m.srcFrmTree,m.srcFrmListOfBill),this.SelectItemsByGroupList("EntityNoName","实体",this.HelpBillEntity,!1,m.srcFrmTree,m.srcFrmEntityNoName),this.SelectItemsByGroupList("Search","查询",this.HelpBillEntity,!1,m.srcDBSrc,m.srcDBSFSearch);const r=" SELECT No,Name,Tel,Email FROM Port_Emp WHERE FK_Dept='@DeptNo' ";this.AddGroup("B","自定义数据源","icon-print"),this.TextBox2_NameNo("SQLTable","自定义主表SQL",this.SQLTable_Help,"SQLTable_","输入编号","输入名称","我的SQL"),this.TextSQL("SQLTable.Doc","SQL内容",this.SQLDoc,"输入支持ccbpm表达式的SQL",r,"参考帮助输入SQL"),this.TextBox2_NameNo("SQLDtl","自定义从表SQL",this.SQLDtl_Help,"SQLDtl_","输入编号","输入名称","我的SQL"),this.TextSQL("SQLDtl.Doc","SQL内容",this.SQLDoc,"输入支持ccbpm表达式的SQL",r,"参考帮助输入SQL"),this.AddGroup("C","其他数据源","icon-print"),this.TextBox2_NameNo("Picture","插入图片",this.Picture_Help,"SQL_","输入编号","输入名称","我的SQL"),this.TextBox1_Name("Picture.Url","路径",this.Picture,"图片路径","参考帮助"),this.TextBox2_NameNo("Chart","插入饼图",this.Chart_Help,"SQL_","输入编号","输入名称","我的SQL"),this.TextSQL("Chart.Doc","饼图SQL表达式",this.SQLDoc,"输入支持ccbpm表达式的SQL",r,"参考帮助输入SQL"),this.AddGroup("D","新建查询","icon-print"),this.AddGoToUrl("NewSearch","新建查询",()=>c.UrlGPN("GPN_SFSearch","",""),this.NewSearch_Help)})}GenerSorts(){return h(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(r,T,o,D,Q){return h(this,null,function*(){const e=new B;if(e.DBTypeID=r,e.DBTypeName=this.GetPageName(r),e.FrmPrintTemplateID=this.RefPKVal,r==="NewSearch")return new S(n.GoToUrl,c.UrlGPN("GPN_SFSearch","",""));if(r==="Bill"||r=="EntityNoName"){e.RefFrmID=o,e.RefFrmName=D,e.SetPara("EnName","TS.Sys.Printer.PTDBSrcBill");const t=new L;return yield t.Retrieve("FrmPrintTemplateID",e.FrmPrintTemplateID,"RefFrmID",e.RefFrmID),t.length>0?(P.error("此数据源已存在"),new S(n.DoNothing)):(yield e.Insert(),new S(n.GoToUrl,c.UrlEn(e.GetParaString("EnName"),e.MyPK)))}if(r==="Search"){e.RefFrmID=o,e.RefFrmName=D,e.SetPara("EnName","TS.Sys.Printer.PTDBSrcSearch");const t=new L;return yield t.Retrieve("FrmPrintTemplateID",e.FrmPrintTemplateID,"RefFrmID",e.RefFrmID),t.length>0?(P.error("此数据源已存在"),new S(n.DoNothing)):(yield e.Insert(),new S(n.GoToUrl,c.UrlEn(e.GetParaString("EnName"),e.MyPK)))}if(r==="SQLTable.Doc"||r=="SQLDtl.Doc"||r==="Chart.Doc"){const t=r.substring(0,r.indexOf("."));e.DBTypeID=t,e.DBTypeName=this.GetPageName(t),e.RefFrmName=this.RequestVal("tb1",t),e.RefFrmID=this.RequestVal("tb2",t),e.DBSrc=o,e.SQLSelect=D,e.SetPara("EnName","TS.Sys.Printer.PTDBSrcSQL");const a=new L;return yield a.Retrieve("FrmPrintTemplateID",e.FrmPrintTemplateID,"RefFrmID",e.RefFrmID),a.length>0?(P.error("此数据源已存在"),new S(n.DoNothing)):(yield e.Insert(),new S(n.GoToUrl,c.UrlEn(e.GetParaString("EnName"),e.MyPK)))}if(r==="Picture.Url"){const t="Picture";e.DBTypeID=t,e.DBTypeName=this.GetPageName(t),e.RefFrmName=this.RequestVal("tb1",t),e.RefFrmID=this.RequestVal("tb2",t),e.DBSrc="local",e.SQLSelect=o,e.SetPara("EnName","TS.Sys.Printer.PTDBSrcSQL");const a=new L;return yield a.Retrieve("FrmPrintTemplateID",e.FrmPrintTemplateID,"RefFrmID",e.RefFrmID),a.length>0?(P.error("此数据源已存在"),new S(n.DoNothing)):(yield e.Insert(),new S(n.GoToUrl,c.UrlEn(e.GetParaString("EnName"),e.MyPK)))}})}}export{w as GPN_PTDBSrc};
