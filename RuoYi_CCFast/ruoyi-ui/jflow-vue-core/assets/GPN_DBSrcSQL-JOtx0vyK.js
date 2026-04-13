import{Ka as e}from"./wf-app-CAdl_I1Q.js";import{GM as t,TN as n,VN as r,YP as i,dP as a,fP as o,rF as s,rN as c}from"./mobile-app-CtoiDAbU.js";var l=class extends o{constructor(){super(`GPN_DBSrcSQL`),this.PageTitle=`新建`}Init(){this.AddGroup(`A`,`新建字典`,`icon-list`),this.TextBox2_NameNo(`SQL`,`SQL查询字典表`,this.SQL,`SQL_`,`字典ID`,`字典名称`,``),this.TextArea(`SQL.Doc`,`填写SQL`,this.SQL_Doc,`查询SQL`,`SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'`,`查询语句`),this.SelectItemsByList(`SQL.Doc.CodeStruct`,`数据结构`,this.SFTable,!1,this.GetCodeStruct()),this.AddGroup(`B`,`新建查询`,`icon-layers`),this.TextBox3_NameNoNote(`Search`,`创建查询`,this.HelpSearch,`S`,`编号`,`名称`,`备注`,`我的查询`),this.AddIcon(`icon-layers`,`Search`),this.AddGroup(`C`,`新建过程`,`icon-options`),this.TextBox3_NameNoNote(`Procedure`,`创建过程`,this.HelpSearch,`S`,`编号`,`名称`,`备注`,`我的过程`),this.AddIcon(`icon-options`,`Procedure`)}GetCodeStruct(){return JSON.stringify([{No:`0`,Name:`编号名称`},{No:`1`,Name:`树结构`}])}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(o,l,u,d,f){if(o==`Search`){let e=new c;if(e.No=d,await e.IsExits()==1)return new a(s.Error,`编号[`+d+`]已经存在.`);e.Name=u,e.FK_SFDBSrc=this.RefPKVal,e.Remark=f,e.SetPara(`EnName`,`TS.FrmUI.SFSearchSQL`),await e.Insert();let n=t.UrlEn(`TS.FrmUI.SFSearchSQL`,e.No);return new a(s.GoToUrl,n)}if(o==`Procedure`){let n=new e;if(n.No=d,await n.IsExits()==1)return new a(s.Error,`编号[`+d+`]已经存在.`);n.Name=u,n.FK_SFDBSrc=this.RefPKVal,n.Remark=f,n.SetPara(`EnName`,`TS.FrmUI.SFProcSQL`),await n.Insert();let r=t.UrlEn(`TS.FrmUI.SFProcSQL`,n.No);return new a(s.GoToUrl,r)}let p=new n;if(p.Name=u,p.No=d,p.TableDesc=f,p.RDT=i.CurrentDateTime,o.includes(`.`)==0&&await p.IsExits())return new a(s.Error,`编号[`+p.No+`]已存在.`);if(o===`SFTableDict.CodeStruct`){p.Name=this.RequestVal(`tb1`,`SFTableDict`),p.No=this.RequestVal(`tb2`,`SFTableDict`),p.FK_SFDBSrc=`local`,p.DBSrcType=`SysDict`,p.DBType=0,p.FK_Val=p.No,p.CodeStruct=this.RequestVal(`tb1`,`SFTableDict.CodeStruct`),p.CodeStruct==0?p.SetPara(`EnName`,`TS.FrmUI.SFTableNoName`):p.SetPara(`EnName`,`TS.FrmUI.SFTableTree`),await p.Insert();let e=new r(`BP.Sys.SFTable`,p.No);await e.Retrieve(),await e.DoMethodReturnString(`GenerDataOfJson`);let t=``;return t=`/@/WF/Comm/En.vue?EnName=`+p.GetParaString(`EnName`,``)+`&PKVal=`+p.No,new a(s.GoToUrl,t)}if(o==`SQL.Doc.CodeStruct`){p.Name=this.RequestVal(`tb1`,`SQL`),p.No=this.RequestVal(`tb2`,`SQL`),p.DBSrcType=`SQL`,p.CodeStruct=this.RequestVal(`tb1`,`SQL.Doc.CodeStruct`);let e=`TS.FrmUI.SFTableSQLNoName`;p.CodeStruct==1&&(e=`TS.FrmUI.SFTableSQLTree`),p.SetPara(`EnName`,e),p.SelectStatement=this.RequestVal(`tb1`,`SQL.Doc`),p.FK_SFDBSrc=this.RefPKVal,p.FK_Val=p.No,await p.Insert();let n=t.UrlEn(e,p.No);return new a(s.GoToUrl,n)}}HelpSearch=`
  #### 帮助
  - 查询与字典表不同，他需要参数据才能执行.
  #### 用到场景
  - 文本框自动完成, 级联下拉框、自动填充.
  `;WebApi_Url=`
  #### 帮助
   - 请输入路径参数.
   - 仅仅输入主机端口号后面的部分.
   - 比如: /xxxx.do
  `;SrcHelp=`
  #### 帮助
   - 请选择数据源，如果没有，请新建数据源.
   - 
  `;SFTable=`
  #### 帮助
   - 内置字典表,比如: 省份，片区、城市、税种，税目
   - 内置字典表，是自己可以维护的表.
   - 存储在 Sys_SFTableDtl 表里. 
   - 用户可以通过ccfrom自己定义，自己维护的基础数据.
  `;Handler=`
  #### 帮助
   - 通过后端 Handler/微服务返回数据列表，适合需要复杂逻辑拼装数据的场景。
  `;SQL=`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
  `;SQL_Doc=`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
  `;JavaScript=`
    #### 帮助
     - 通过前端 JS 方法返回字典数据（一般不推荐）。
     - 方法需返回 [{No,Name}] 或树结构 [{No,Name,ParentNo}] 的 JSON。
    `;WebApi=`
  #### 帮助
   - 调用服务获得数据.
    
  `;WebApi_Doc=`
  #### 帮助
  - 调用服务获得数据.
    
  `;Docs1=`
  #### 帮助 
  - 暂无
  `;Docs2=`
  #### 帮助
  - 暂无
    
  `;Docs4=`
  #### 帮助
  - 填写格式: 枚举值,枚举标签; 
  - 例如: ty,团员;dy=党员;qz,群众; 
  - 系统解析为: ty是团员, dy是党员, qz是群众.

  #### 数据存储.
  - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
  - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
  - abc字段存储的是标记, abcT存储的是标签.
  `};export{l as GPN_DBSrcSQL};