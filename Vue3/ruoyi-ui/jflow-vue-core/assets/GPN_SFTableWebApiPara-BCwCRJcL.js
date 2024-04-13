var x=Object.defineProperty;var h=(o,a,e)=>a in o?x(o,a,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[a]=e;var r=(o,a,e)=>(h(o,typeof a!="symbol"?a+"":a,e),e);var P=(o,a,e)=>new Promise((D,n)=>{var m=i=>{try{t(e.next(i))}catch(s){n(s)}},c=i=>{try{t(e.throw(i))}catch(s){n(s)}},t=i=>i.done?D(i.value):Promise.resolve(i.value).then(m,c);t((e=e.apply(o,a)).next())});import{SFPara as U}from"./SFPara-D2DT2QbK.js";import{PageBaseGroupNew as E,GPNReturnObj as p,GPNReturnType as l}from"./PageBaseGroupNew-C_RT4dOi.js";import{GloComm as d}from"./GloComm-Bf03pjTs.js";import"./UAC-VFI77870.js";import"./entry/index-DYiKYbb9-1712995621163.js";import"./vue-D_JyjWda.js";import"./antd-BpIQzwDt.js";import"./Map-CV7g1c7m.js";import"./Attrs-BJGdUTzy.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-Co6YmCWq.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-D34y_6Wk.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-BTQWhsy5.js";import"./Attr-DcpvuTNZ.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D_U-k6Wz.js";import"./EnMapExt-CZrMjlo3.js";import"./EntityMyPK-CRo-VxAb.js";import"./Entities-Cvq59Y9g.js";import"./EntityNoName-BwMautX2.js";import"./BSEntity-DPXERJ0s.js";import"./Events-D9tOL1Ad.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";import"./FrmTrack-Crc_RKAG.js";import"./DBAccess-CKvFHTuI.js";class tt extends E{constructor(){super("GPN_SFTableWebApiPara");r(this,"WebApi_Url",`
  #### 帮助
   - 请输入路径参数.
   - 仅仅输入主机端口号后面的部分.
   - 比如: /xxxx.do
  `);r(this,"SrcHelp",`
  #### 帮助
   - 请选择数据源，如果没有，请新建数据源.
   - 
  `);r(this,"SFTable",`
  #### 帮助
   - 内置字典表,比如: 省份，片区、城市、税种，税目
   - 内置字典表，是自己可以维护的表.
   - 存储在 Sys_SFTableDtl 表里. 
   - 用户可以通过ccfrom自己定义，自己维护的基础数据.
   
  `);r(this,"Handler",`
  #### 帮助
   - 优点:格式灵活,展现效果随心所欲.
   - 适用于:效果
   #### lisdxcx
   xxxxx
xxx      
  `);r(this,"SQL",`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
xxx      
  `);r(this,"SQL_Doc",`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
xxx      
  `);r(this,"JavaScript",`
    #### 帮助
     - 暂无
     #### lisdxcx
     function Xxx()
     {
        
     }
xxx      
    `);r(this,"WebApi",`
  #### 帮助
   - 调用服务获得数据.
    
  `);r(this,"WebApi_Doc",`
  #### 帮助
  - 调用服务获得数据.
    
  `);r(this,"Docs1",`
  #### 帮助 
  - 暂无
  `);r(this,"Docs2",`
  #### 帮助
  - 暂无
    
  `);r(this,"Docs4",`
  #### 帮助
  - 填写格式: 枚举值,枚举标签; 
  - 例如: ty,团员;dy=党员;qz,群众; 
  - 系统解析为: ty是团员, dy是党员, qz是群众.

  #### 数据存储.
  - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
  - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
  - abc字段存储的是标记, abcT存储的是标签.
  `);this.PageTitle="参数",this.ForEntityClassID="TS.FrmUI.SFParaSelf"}Init(){this.AddGroup("A","内部参数"),this.AddBlank("@WebUserNo","当前登陆人员账号",this.HelpUn),this.AddBlank("@WebUserName","登陆人名称",this.HelpUn),this.AddBlank("@WebUserDeptNo","登陆人部门编号",this.HelpUn),this.AddBlank("@FrmDataMain","调用的表单主表数据",this.HelpUn),this.AddBlank("@FrmDataDtlMain","调用的表单主表+从表数据",this.HelpUn),this.AddBlank("@FrmDataDtlAthMain","调用的表单主表+从表+附件数据",this.HelpUn),this.AddBlank("@FrmID","表单ID",this.HelpUn),this.AddBlank("@OID","OID/WorkID",this.HelpUn),this.AddBlank("@FlowNo","流程编号",this.HelpUn),this.AddBlank("@NodeID","节点ID",this.HelpUn),this.AddGroup("B","外部参数"),this.TextBox2_NameNo("Self","自定义参数",this.HelpUn,"","参数Key","参数名称","")}GetCodeStruct(){return JSON.stringify([{No:"0",Name:"编号名称"},{No:"1",Name:"树结构"}])}GenerSorts(){return P(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,D,n,m,c){return P(this,null,function*(){const t=new U;if(e.includes("@")==!0){e=e.replace("@","");const S=this.RefPKVal+"_"+e;if(t.setPKVal(S),yield t.IsExits())return new p(l.Error,"该参数已经存在.");t.Name=e,t.RefPKVal=this.RefPKVal,t.ParaKey=e,t.ParaName=this.GetPageName(e),t.SetPara("EnName","TS.FrmUI.SFParaSys"),t.setPKVal(S),t.DataType="String",(e=="OID"||e=="NodeID")&&(t.DataType="Int"),(e=="FrmDataMain"||e=="FrmDataDtlMain"||e=="FrmDataDtlAthMain")&&(t.DataType="Json"),t.IsSys=0,yield t.DirectInsert();const N=d.UrlEn(t.GetParaString("EnName",""),t.MyPK);return new p(l.GoToUrl,N)}const i=this.RefPKVal+"_"+m;if(t.setPKVal(i),yield t.Init(),yield t.IsExits())return new p(l.Error,"该参数已经存在.");t.Name=e,t.RefPKVal=this.RefPKVal,t.ParaKey=m,t.ParaName=n,t.SetPara("EnName","TS.FrmUI.SFParaSelf"),t.setPKVal(i),t.DataType="String",t.IsSys=1,yield t.DirectInsert();const s=d.UrlEn(t.GetParaString("EnName",""),t.MyPK);return new p(l.GoToUrl,s)})}}export{tt as GPN_SFTableWebApiPara};
