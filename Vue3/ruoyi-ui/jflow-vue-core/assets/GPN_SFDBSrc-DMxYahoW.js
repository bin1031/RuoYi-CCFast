var x=Object.defineProperty;var d=(a,e,r)=>e in a?x(a,e,{enumerable:!0,configurable:!0,writable:!0,value:r}):a[e]=r;var s=(a,e,r)=>(d(a,typeof e!="symbol"?e+"":e,r),r);var B=(a,e,r)=>new Promise((N,n)=>{var S=i=>{try{m(r.next(i))}catch(c){n(c)}},t=i=>{try{m(r.throw(i))}catch(c){n(c)}},m=i=>i.done?N(i.value):Promise.resolve(i.value).then(S,t);m((r=r.apply(a,e)).next())});import{h as w}from"./Map-C1mETfYf.js";import{PageBaseGroupNew as P,GPNReturnObj as p,GPNReturnType as l}from"./PageBaseGroupNew-C294xaXT.js";import"./Attrs-CcdPU7qp.js";import"./EnumLab-DyYKi7wT.js";import"./entry/index-Dg1RUsML-1713602805609.js";import"./vue-D_JyjWda.js";import"./antd-CCCkxUT9.js";import"./Attr-FvxxhqPB.js";import"./Config-DX-PNn_l.js";import"./UAC-CtO-Z2jb.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-DLF_axCP.js";import"./EnMapExt-D6goHrh-.js";import"./EntityMyPK-CJBtjYGl.js";import"./Entities-Cernt-Oe.js";import"./EntityNoName-B1jB5WXN.js";import"./BSEntity-BTaLRCNS.js";import"./Events-D9tOL1Ad.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";const o=class o extends P{constructor(){super("GPN_SFDBSrc"),this.ForEntityClassID="TS.Sys.SFDBSrc",this.PageTitle="创建数据源"}Init(){this.AddGroup("A","关系数据库"),this.TextBox3_NameNoNote("MySQL","MySQL数据库",o.MySQL,"MySQL","编号","名称","连接串","MySQL数据库"),this.TextBox3_NameNoNote("MSSQL","SQLServer数据库",o.MSSQL,"MSSQL","编号","名称","连接串","SQLServer数据库"),this.TextBox3_NameNoNote("Oracle","Oracle数据库",o.Oracle,"Oracle","编号","名称","连接串","Oracle数据库"),this.TextBox3_NameNoNote("Informix","Informix数据库",o.DBSrc_NoName,"Informix","编号","名称","连接串","Oracle数据库"),this.TextBox3_NameNoNote("KindingBase3","人大金仓库R3",o.KindingBase,"KindingBase3","编号","名称","连接串","人大金仓库R3"),this.TextBox3_NameNoNote("KindingBase6","人大金仓库R6",o.KindingBase,"KindingBase6","编号","名称","连接串","人大金仓库R6"),this.TextBox3_NameNoNote("UX","优漩",o.DBSrc_NoName,"UX","编号","名称","连接串","优漩数据库"),this.TextBox3_NameNoNote("DM","达梦",o.DBSrc_NoName,"DM","编号","名称","连接串","达梦"),this.AddGroup("B","服务url"),this.TextBox3_NameNoNote("WebApi","WebApi模式",o.DBSrc_NoName,"WebApi","编号","名称","主机地址","WebApi模式"),this.TextBox3_NameNoNote("Dubbo","Dubbo服务",o.DBSrc_NoName,"Dubbo","编号","名称","主机地址","Dubbo服务")}GenerSorts(){return B(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,r,N,n,S){return B(this,null,function*(){const t=new w;if(t.No=n,(yield t.IsExits())==!0)return new p(l.Error,"编号已经存在");t.Name=N,t.DBSrcType=e,t.ConnString=S,t.SetPara("EnName","TS.Sys.SFDBSrcSQL"),e=="WebApi"&&t.SetPara("EnName","TS.Sys.SFDBSrcWebApi"),yield t.Insert();const m="/@/WF/Comm/En.vue?EnName="+t.GetParaString("EnName","")+"&PKVal="+t.No;return new p(l.GoToUrl,m)})}};s(o,"MySQL",`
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
