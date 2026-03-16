import{Qa as e}from"./wf-app-BffwM3uj.js";import{EA as t,Sj as n,VA as r,_A as i,aM as a,tM as o,xj as s}from"./mobile-app-B7PGQM-Z.js";var c=class extends n{constructor(){super(`GPN_DBSrcWebApi`),this.PageTitle=`新建`}Init(){let e=this.RequestVal(`PageNo`);e==`SFTable`&&(this.AddGroup(`A`,`新建字典`,`icon-list`),this.TextBox2_NameNo(`SFTable`,`WebApi接口字典表`,this.WebApi,``,`字典ID`,`字典名称`,``),this.TextArea(`SFTable.Doc`,`服务链接`,this.WebApi_Url,`路径与参数`,`/api/xxx.do`,`输入主机的后部分`),this.SelectItemsByList(`SFTable.Doc.CodeStruct`,`数据结构`,this.CodeStruct_Help,!1,this.GetCodeStruct())),e==`Search`&&(this.AddGroup(`B`,`新建查询`,`icon-layers`),this.TextBox3_NameNoNote(`Search`,`创建查询`,this.HelpSearch,`APISearch`,`编号`,`名称`,`备注`,`我的查询`),this.AddIcon(`icon-layers`,`Search`)),e==`Proc`&&(this.AddGroup(`C`,`新建过程`,`icon-options`),this.TextBox3_NameNoNote(`Proc`,`创建过程`,this.HelpSearch,``,`编号`,`名称`,`备注`,`我的过程`),this.AddIcon(`icon-options`,`Proc`))}GetCodeStruct(){return JSON.stringify([{No:`0`,Name:`编号名称`},{No:`1`,Name:`树结构`}])}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(n,c,l,u,d){if(n==`Search`){let e=new t;if(e.No=u,await e.IsExits()==1)return new s(a.Error,`编号[`+u+`]已经存在.`);e.Name=l,e.FK_SFDBSrc=this.RefPKVal,e.Remark=d,e.SetPara(`EnName`,`TS.FrmUI.SFSearchWebApi`),await e.Insert();let n=i.UrlEn(`TS.FrmUI.SFSearchWebApi`,e.No);return new s(a.GoToUrl,n)}if(n==`Proc`){let t=new e;if(t.No=u,await t.IsExits()==1)return new s(a.Error,`编号[`+u+`]已经存在.`);t.Name=l,t.FK_SFDBSrc=this.RefPKVal,t.Remark=d,t.SetPara(`EnName`,`TS.FrmUI.SFProcWebApi`),await t.Insert();let n=i.UrlEn(`TS.FrmUI.SFProcWebApi`,t.No);return new s(a.GoToUrl,n)}if(n==`SFTable`){let e=new r;if(e.Name=l,e.No=u,e.TableDesc=d,e.RDT=o.CurrentDateTime,n.includes(`.`)==0&&await e.IsExits())return new s(a.Error,`编号[`+e.No+`]已存在.`)}if(n==`SFTable.Doc.CodeStruct`){let e=new r;e.Name=this.RequestVal(`tb1`,`SFTable`),e.No=this.RequestVal(`tb2`,`SFTable`),e.DBSrcType=`WebApi`,e.CodeStruct=this.RequestVal(`tb1`,`SFTable.Doc.CodeStruct`);let t=`TS.FrmUI.SFTableWebApiNoName`;e.CodeStruct==1&&(t=`TS.FrmUI.SFTableWebApiTree`),e.SetPara(`EnName`,t),e.SelectStatement=this.RequestVal(`tb1`,`SFTable.Doc`),e.FK_SFDBSrc=this.RefPKVal,e.FK_Val=e.No,await e.Insert();let n=i.UrlEn(t,e.No);return new s(a.GoToUrl,n)}}HelpSearch=`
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
   - 返回数据建议包含 No、Name（树结构则还需要 ParentNo）。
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
     - 通过前端 JS 方法返回字典数据（一般不推荐，除非你明确知道数据来源与权限边界）。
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
  `;CodeStruct_Help=`
#### 数据结构
- **功能说明**: 选择WebApi返回数据的结构类型
- **数据结构类型**:
  - **编号名称**: 返回的数据包含编号(No)和名称(Name)字段
  - **树结构**: 返回的数据是树形结构，包含父子关系
- **操作说明**: 
  - 根据WebApi接口返回的数据结构选择对应的类型
  - 编号名称结构适用于简单的字典数据
  - 树结构适用于有层级关系的数据
- **注意事项**: 
  - 选择错误的数据结构会导致数据解析失败
  - 需要确保WebApi返回的数据格式与选择的结构匹配
`};export{c as GPN_DBSrcWebApi};