var x=Object.defineProperty;var d=(a,t,r)=>t in a?x(a,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):a[t]=r;var s=(a,t,r)=>(d(a,typeof t!="symbol"?t+"":t,r),r);var p=(a,t,r)=>new Promise((N,n)=>{var S=i=>{try{m(r.next(i))}catch(c){n(c)}},e=i=>{try{m(r.throw(i))}catch(c){n(c)}},m=i=>i.done?N(i.value):Promise.resolve(i.value).then(S,e);m((r=r.apply(a,t)).next())});import{h as w}from"./Map-CV7g1c7m.js";import{PageBaseGroupNew as P,GPNReturnObj as B,GPNReturnType as l}from"./PageBaseGroupNew-C_RT4dOi.js";import"./Attrs-BJGdUTzy.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-Co6YmCWq.js";import"./entry/index-DYiKYbb9-1712995621163.js";import"./vue-D_JyjWda.js";import"./antd-BpIQzwDt.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-D34y_6Wk.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-BTQWhsy5.js";import"./Attr-DcpvuTNZ.js";import"./Config-DX-PNn_l.js";import"./UAC-VFI77870.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D_U-k6Wz.js";import"./EnMapExt-CZrMjlo3.js";import"./EntityMyPK-CRo-VxAb.js";import"./Entities-Cvq59Y9g.js";import"./EntityNoName-BwMautX2.js";import"./BSEntity-DPXERJ0s.js";import"./Events-D9tOL1Ad.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";const o=class o extends P{constructor(){super("GPN_SFDBSrc"),this.ForEntityClassID="TS.Sys.SFDBSrc",this.PageTitle="创建数据源"}Init(){this.AddGroup("A","关系数据库"),this.TextBox3_NameNoNote("MySQL","MySQL数据库",o.MySQL,"MySQL","编号","名称","连接串","MySQL数据库"),this.TextBox3_NameNoNote("MSSQL","SQLServer数据库",o.MSSQL,"MSSQL","编号","名称","连接串","SQLServer数据库"),this.TextBox3_NameNoNote("Oracle","Oracle数据库",o.Oracle,"Oracle","编号","名称","连接串","Oracle数据库"),this.TextBox3_NameNoNote("Informix","Informix数据库",o.DBSrc_NoName,"Informix","编号","名称","连接串","Oracle数据库"),this.TextBox3_NameNoNote("KindingBase3","人大金仓库R3",o.KindingBase,"KindingBase3","编号","名称","连接串","人大金仓库R3"),this.TextBox3_NameNoNote("KindingBase6","人大金仓库R6",o.KindingBase,"KindingBase6","编号","名称","连接串","人大金仓库R6"),this.TextBox3_NameNoNote("UX","优漩",o.DBSrc_NoName,"UX","编号","名称","连接串","优漩数据库"),this.TextBox3_NameNoNote("DM","达梦",o.DBSrc_NoName,"DM","编号","名称","连接串","达梦"),this.AddGroup("B","服务url"),this.TextBox3_NameNoNote("WebApi","WebApi模式",o.DBSrc_NoName,"WebApi","编号","名称","主机地址","WebApi模式"),this.TextBox3_NameNoNote("Dubbo","Dubbo服务",o.DBSrc_NoName,"Dubbo","编号","名称","主机地址","Dubbo服务")}GenerSorts(){return p(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,r,N,n,S){return p(this,null,function*(){const e=new w;if(e.No=n,(yield e.IsExits())==!0)return new B(l.Error,"编号已经存在");e.Name=N,e.DBSrcType=t,e.ConnString=S,e.SetPara("EnName","TS.Sys.SFDBSrcSQL"),t=="WebApi"&&e.SetPara("EnName","TS.Sys.SFDBSrcWebApi"),yield e.Insert();const m="/@/WF/Comm/En.vue?EnName="+e.GetParaString("EnName","")+"&PKVal="+e.No;return new B(l.GoToUrl,m)})}};s(o,"MySQL",`
  #### 连接到MySQL数据库
   - 支持mysql各种版本.
   - **C#连接串实例**
     Data Source=127.0.0.1;Port=3306;Initial Catalog=testDB;User ID=root;Password=ccflow;SslMode=none;
   - **Java连接串实例**
     IP=127.0.0.1;Port=3306;DBName=testDB;Username=root;Password=ccflow;
  `),s(o,"MSSQL",`
  #### 连接到 MSSQL 数据库
   - 支持 MSSQL 各种版本.
   - **C#连接串实例**
     Data Source=127.0.0.1;Port=1433;Initial Catalog=testDB;User ID=root;Password=ccflow;SslMode=none;
   - **Java连接串实例**
     IP=127.0.0.1;Port=1433;DBName=testDB;Username=root;Password=ccflow;
  `),s(o,"Oracle",`
  #### 连接到 Oracle 数据库
   - 支持 Oracle 各种版本.
   - **C#连接串实例**
     Data Source=127.0.0.1:1521/ORCL;User Id=CCFLOW;Password=CCFLOW123;
   - **Java连接串实例**
     IP=127.0.0.1;Port=1521;DBName=testDB;Username=root;Password=ccflow;
  `),s(o,"KindingBase",`
  #### 连接到 KindingBase 数据库
   - 支持 KindingBase 各种版本.
   - **C#连接串实例**
     Data Source=127.0.0.1;Port=54321;Initial Catalog=testDB;User ID=root;Password=ccflow;
   - **Java连接串实例**
     IP=127.0.0.1;Port=54321;DBName=testDB;Username=root;Password=ccflow;
  `),s(o,"DBSrc_NoName",`
  #### 帮助
   - URL数据源也称为webapi数据源,微服务数据源.
   - 通过web服务获得数据源的一种方式.
   - 在数据源定义主机地址,在后面定义.
  `);let D=o;export{D as GPN_SFDBSrc};
