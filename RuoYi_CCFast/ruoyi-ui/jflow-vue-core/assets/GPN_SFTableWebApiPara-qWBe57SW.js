var I=Object.defineProperty;var c=(i,r,t)=>r in i?I(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var a=(i,r,t)=>c(i,typeof r!="symbol"?r+"":r,t);var N=(i,r,t)=>new Promise((m,l)=>{var o=s=>{try{e(t.next(s))}catch(n){l(n)}},S=s=>{try{e(t.throw(s))}catch(n){l(n)}},e=s=>s.done?m(s.value):Promise.resolve(s.value).then(o,S);e((t=t.apply(i,r)).next())});import{X as W,d0 as _,G as D,k as p,r as P}from"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class A extends W{constructor(){super("GPN_SFTableWebApiPara");a(this,"WebApi_Url",`
  #### 帮助
   - 请输入路径参数.
   - 仅仅输入主机端口号后面的部分.
   - 比如: /xxxx.do
  `);a(this,"SrcHelp",`
  #### 帮助
   - 请选择数据源，如果没有，请新建数据源.
   - 
  `);a(this,"SFTable",`
  #### 帮助
   - 内置字典表,比如: 省份，片区、城市、税种，税目
   - 内置字典表，是自己可以维护的表.
   - 存储在 Sys_SFTableDtl 表里. 
   - 用户可以通过ccfrom自己定义，自己维护的基础数据.
   
  `);a(this,"Handler",`
  #### 帮助
   - 优点:格式灵活,展现效果随心所欲.
   - 适用于:效果
   #### lisdxcx
   xxxxx
xxx      
  `);a(this,"SQL",`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
xxx      
  `);a(this,"SQL_Doc",`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
xxx      
  `);a(this,"JavaScript",`
    #### 帮助
     - 暂无
     #### lisdxcx
     function Xxx()
     {
        
     }
xxx      
    `);a(this,"WebApi",`
  #### 帮助
   - 调用服务获得数据.
    
  `);a(this,"WebApi_Doc",`
  #### 帮助
  - 调用服务获得数据.
    
  `);a(this,"Docs1",`
  #### 帮助 
  - 暂无
  `);a(this,"Docs2",`
  #### 帮助
  - 暂无
    
  `);a(this,"Docs4",`
  #### 帮助
  - 填写格式: 枚举值,枚举标签; 
  - 例如: ty,团员;dy=党员;qz,群众; 
  - 系统解析为: ty是团员, dy是党员, qz是群众.

  #### 数据存储.
  - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
  - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
  - abc字段存储的是标记, abcT存储的是标签.
  `);a(this,"WebUserNo_Help",`
#### 当前登录人员账号
- **功能说明**: 系统内置参数，自动获取当前登录用户的账号
- **数据类型**: String
- **使用场景**: 需要根据当前用户过滤数据时使用
`);a(this,"WebUserName_Help",`
#### 登录人名称
- **功能说明**: 系统内置参数，自动获取当前登录用户的名称
- **数据类型**: String
- **使用场景**: 需要根据当前用户名称过滤数据时使用
`);a(this,"WebUserDeptNo_Help",`
#### 登录人部门编号
- **功能说明**: 系统内置参数，自动获取当前登录用户所在部门的编号
- **数据类型**: String
- **使用场景**: 需要根据当前用户部门过滤数据时使用
`);a(this,"FrmDataMain_Help",`
#### 调用的表单主表数据
- **功能说明**: 系统内置参数，获取当前表单主表的所有数据
- **数据类型**: Json
- **使用场景**: 需要将表单主表数据作为参数传递给WebApi时使用
`);a(this,"FrmDataDtlMain_Help",`
#### 调用的表单主表+从表数据
- **功能说明**: 系统内置参数，获取当前表单主表和从表的所有数据
- **数据类型**: Json
- **使用场景**: 需要将表单主表和从表数据作为参数传递给WebApi时使用
`);a(this,"FrmDataDtlAthMain_Help",`
#### 调用的表单主表+从表+附件数据
- **功能说明**: 系统内置参数，获取当前表单主表、从表和附件的所有数据
- **数据类型**: Json
- **使用场景**: 需要将表单完整数据（包括附件）作为参数传递给WebApi时使用
`);a(this,"FrmID_Help",`
#### 表单ID
- **功能说明**: 系统内置参数，获取当前表单的ID
- **数据类型**: String
- **使用场景**: 需要传递表单ID给WebApi时使用
`);a(this,"OID_Help",`
#### OID/WorkID
- **功能说明**: 系统内置参数，获取当前表单或流程的OID/WorkID
- **数据类型**: Int
- **使用场景**: 需要传递表单或流程的唯一标识给WebApi时使用
`);a(this,"FlowNo_Help",`
#### 流程编号
- **功能说明**: 系统内置参数，获取当前流程的编号
- **数据类型**: String
- **使用场景**: 需要传递流程编号给WebApi时使用
`);a(this,"NodeID_Help",`
#### 节点ID
- **功能说明**: 系统内置参数，获取当前节点的ID
- **数据类型**: Int
- **使用场景**: 需要传递节点ID给WebApi时使用
`);a(this,"Self_Help",`
#### 自定义参数
- **功能说明**: 创建自定义的参数，可以设置参数Key和参数名称
- **操作步骤**:
  1. 输入参数Key（参数的标识）
  2. 输入参数名称（参数的显示名称）
  3. 系统会自动创建自定义参数
- **使用场景**: 
  - 需要传递自定义参数给WebApi时使用
  - 需要根据业务需求定义特定参数时使用
- **注意事项**: 
  - 参数Key必须唯一
  - 参数Key建议使用英文字母、数字或下划线
`);this.PageTitle="参数",this.ForEntityClassID="TS.FrmUI.SFParaSelf"}Init(){this.AddGroup("A","内部参数"),this.AddBlank("@WebUserNo","当前登录人员账号",this.WebUserNo_Help),this.AddBlank("@WebUserName","登录人名称",this.WebUserName_Help),this.AddBlank("@WebUserDeptNo","登录人部门编号",this.WebUserDeptNo_Help),this.AddBlank("@FrmDataMain","调用的表单主表数据",this.FrmDataMain_Help),this.AddBlank("@FrmDataDtlMain","调用的表单主表+从表数据",this.FrmDataDtlMain_Help),this.AddBlank("@FrmDataDtlAthMain","调用的表单主表+从表+附件数据",this.FrmDataDtlAthMain_Help),this.AddBlank("@FrmID","表单ID",this.FrmID_Help),this.AddBlank("@OID","OID/WorkID",this.OID_Help),this.AddBlank("@FlowNo","流程编号",this.FlowNo_Help),this.AddBlank("@NodeID","节点ID",this.NodeID_Help),this.AddGroup("B","外部参数"),this.TextBox2_NameNo("Self","自定义参数",this.Self_Help,"","参数Key","参数名称","")}GetCodeStruct(){return JSON.stringify([{No:"0",Name:"编号名称"},{No:"1",Name:"树结构"}])}GenerSorts(){return N(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,m,l,o,S){return N(this,null,function*(){const e=new _;if(t.includes("@")==!0){t=t.replace("@","");const b=this.RefPKVal+"_"+t;if(e.setPKVal(b),yield e.IsExits())return new D(p.Error,"该参数已经存在.");e.Name=t,e.RefPKVal=this.RefPKVal,e.ParaKey=t,e.ParaName=this.GetPageName(t),e.SetPara("EnName","TS.FrmUI.SFParaSys"),e.setPKVal(b),e.DataType="String",(t=="OID"||t=="NodeID")&&(e.DataType="Int"),(t=="FrmDataMain"||t=="FrmDataDtlMain"||t=="FrmDataDtlAthMain")&&(e.DataType="Json"),e.IsSys=0,yield e.DirectInsert();const d=P.UrlEn(e.GetParaString("EnName",""),e.MyPK);return new D(p.GoToUrl,d)}const s=this.RefPKVal+"_"+o;if(e.setPKVal(s),yield e.Init(),yield e.IsExits())return new D(p.Error,"该参数已经存在.");e.Name=t,e.RefPKVal=this.RefPKVal,e.ParaKey=o,e.ParaName=l,e.SetPara("EnName","TS.FrmUI.SFParaSelf"),e.setPKVal(s),e.DataType="String",e.IsSys=1,yield e.DirectInsert();const n=P.UrlEn(e.GetParaString("EnName",""),e.MyPK);return new D(p.GoToUrl,n)})}}export{A as GPN_SFTableWebApiPara};
