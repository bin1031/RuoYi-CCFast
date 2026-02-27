var W=Object.defineProperty;var m=(a,s,o)=>s in a?W(a,s,{enumerable:!0,configurable:!0,writable:!0,value:o}):a[s]=o;var t=(a,s,o)=>m(a,typeof s!="symbol"?s+"":s,o);var S=(a,s,o)=>new Promise((p,b)=>{var c=r=>{try{e(o.next(r))}catch(i){b(i)}},N=r=>{try{e(o.throw(r))}catch(i){b(i)}},e=r=>r.done?p(r.value):Promise.resolve(r.value).then(c,N);e((o=o.apply(a,s)).next())});import{X as D,ay as T,p as u,G as l,k as n,r as A}from"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class P extends D{constructor(){super("GPN_SFTableWebAPI");t(this,"WebApi_Url",`
  #### 帮助
   - 请输入路径参数.
   - 仅仅输入主机端口号后面的部分.
   - 比如: /xxxx.do
  `);t(this,"SrcHelp",`
  #### 帮助
   - 请选择数据源，如果没有，请新建数据源.
   - 
  `);t(this,"SFTable",`
  #### 帮助
   - 内置字典表,比如: 省份，片区、城市、税种，税目
   - 内置字典表，是自己可以维护的表.
   - 存储在 Sys_SFTableDtl 表里. 
   - 用户可以通过ccfrom自己定义，自己维护的基础数据.
   
  `);t(this,"Handler",`
  #### 帮助
   - （本向导不使用 Handler 数据源）
  `);t(this,"SQL",`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
  `);t(this,"SQL_Doc",`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
  `);t(this,"JavaScript",`
    #### 帮助
     - （本向导不使用 JavaScript 数据源）
    `);t(this,"WebApi",`
  #### 帮助
   - 调用服务获得数据.
    
  `);t(this,"WebApi_Doc",`
  #### 帮助
  - 调用服务获得数据.
    
  `);t(this,"Docs1",`
  #### 帮助 
  - 暂无
  `);t(this,"Docs2",`
  #### 帮助
  - 暂无
    
  `);t(this,"Docs4",`
  #### 帮助
  - 填写格式: 枚举值,枚举标签; 
  - 例如: ty,团员;dy=党员;qz,群众; 
  - 系统解析为: ty是团员, dy是党员, qz是群众.

  #### 数据存储.
  - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
  - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
  - abc字段存储的是标记, abcT存储的是标签.
  `);t(this,"CodeStruct_Help",`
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
`);this.PageTitle="新建字典",this.ForEntityClassID="TS.FrmUI.SFTableWebApiNoName"}Init(){this.AddGroup("A","数据源类型"),this.TextBox2_NameNo("WebApi","WebApi接口字典表",this.WebApi,"","字典ID","字典名称",""),this.TextArea("WebApi.Doc","服务链接",this.WebApi_Url,"路径与参数","/api/xxx.do","输入主机的后部分"),this.SelectItemsByList("WebApi.Doc.CodeStruct","数据结构",this.CodeStruct_Help,!1,this.GetCodeStruct())}GetCodeStruct(){return JSON.stringify([{No:"0",Name:"编号名称"},{No:"1",Name:"树结构"}])}GenerSorts(){return S(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(o,p,b,c,N){return S(this,null,function*(){const e=new T;if(e.Name=b,e.No=c,e.TableDesc=N,e.RDT=u.CurrentDateTime,o.includes(".")==!1&&(yield e.IsExits()))return new l(n.Error,"编号["+e.No+"]已存在.");if(o=="WebApi.Doc.CodeStruct"){e.Name=this.RequestVal("tb1","WebApi"),e.No=this.RequestVal("tb2","WebApi"),e.DBSrcType="WebApi",e.CodeStruct=this.RequestVal("tb1","WebApi.Doc.CodeStruct");let r="TS.FrmUI.SFTableWebApiNoName";e.CodeStruct==1&&(r="TS.FrmUI.SFTableWebApiTree"),e.SetPara("EnName",r),e.SelectStatement=this.RequestVal("tb1","WebApi.Doc"),e.FK_SFDBSrc=this.RefPKVal,e.FK_Val=e.No,yield e.Insert();const i=A.UrlEn(r,e.No);return new l(n.GoToUrl,i)}})}}export{P as GPN_SFTableWebAPI};
