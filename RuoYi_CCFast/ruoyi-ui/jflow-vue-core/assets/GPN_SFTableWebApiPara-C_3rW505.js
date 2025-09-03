var x=Object.defineProperty;var h=(n,r,t)=>r in n?x(n,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[r]=t;var a=(n,r,t)=>h(n,typeof r!="symbol"?r+"":r,t);var c=(n,r,t)=>new Promise((P,o)=>{var l=s=>{try{e(t.next(s))}catch(i){o(i)}},d=s=>{try{e(t.throw(s))}catch(i){o(i)}},e=s=>s.done?P(s.value):Promise.resolve(s.value).then(l,d);e((t=t.apply(n,r)).next())});import{P as U,d6 as E,G as D,k as m,q as p}from"./entry/index-CrOumEr0-1756890935465.js";import"./vue-DIUZ-5Ar.js";import"./antd-MhMRpmW_.js";class W extends U{constructor(){super("GPN_SFTableWebApiPara");a(this,"WebApi_Url",`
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
  `);this.PageTitle="参数",this.ForEntityClassID="TS.FrmUI.SFParaSelf"}Init(){this.AddGroup("A","内部参数"),this.AddBlank("@WebUserNo","当前登陆人员账号",this.HelpUn),this.AddBlank("@WebUserName","登陆人名称",this.HelpUn),this.AddBlank("@WebUserDeptNo","登陆人部门编号",this.HelpUn),this.AddBlank("@FrmDataMain","调用的表单主表数据",this.HelpUn),this.AddBlank("@FrmDataDtlMain","调用的表单主表+从表数据",this.HelpUn),this.AddBlank("@FrmDataDtlAthMain","调用的表单主表+从表+附件数据",this.HelpUn),this.AddBlank("@FrmID","表单ID",this.HelpUn),this.AddBlank("@OID","OID/WorkID",this.HelpUn),this.AddBlank("@FlowNo","流程编号",this.HelpUn),this.AddBlank("@NodeID","节点ID",this.HelpUn),this.AddGroup("B","外部参数"),this.TextBox2_NameNo("Self","自定义参数",this.HelpUn,"","参数Key","参数名称","")}GetCodeStruct(){return JSON.stringify([{No:"0",Name:"编号名称"},{No:"1",Name:"树结构"}])}GenerSorts(){return c(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,P,o,l,d){return c(this,null,function*(){const e=new E;if(t.includes("@")==!0){t=t.replace("@","");const S=this.RefPKVal+"_"+t;if(e.setPKVal(S),yield e.IsExits())return new D(m.Error,"该参数已经存在.");e.Name=t,e.RefPKVal=this.RefPKVal,e.ParaKey=t,e.ParaName=this.GetPageName(t),e.SetPara("EnName","TS.FrmUI.SFParaSys"),e.setPKVal(S),e.DataType="String",(t=="OID"||t=="NodeID")&&(e.DataType="Int"),(t=="FrmDataMain"||t=="FrmDataDtlMain"||t=="FrmDataDtlAthMain")&&(e.DataType="Json"),e.IsSys=0,yield e.DirectInsert();const N=p.UrlEn(e.GetParaString("EnName",""),e.MyPK);return new D(m.GoToUrl,N)}const s=this.RefPKVal+"_"+l;if(e.setPKVal(s),yield e.Init(),yield e.IsExits())return new D(m.Error,"该参数已经存在.");e.Name=t,e.RefPKVal=this.RefPKVal,e.ParaKey=l,e.ParaName=o,e.SetPara("EnName","TS.FrmUI.SFParaSelf"),e.setPKVal(s),e.DataType="String",e.IsSys=1,yield e.DirectInsert();const i=p.UrlEn(e.GetParaString("EnName",""),e.MyPK);return new D(m.GoToUrl,i)})}}export{W as GPN_SFTableWebApiPara};
