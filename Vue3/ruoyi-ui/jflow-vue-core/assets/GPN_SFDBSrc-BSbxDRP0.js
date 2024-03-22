var l=Object.defineProperty;var u=(i,o,r)=>o in i?l(i,o,{enumerable:!0,configurable:!0,writable:!0,value:r}):i[o]=r;var s=(i,o,r)=>(u(i,typeof o!="symbol"?o+"":o,r),r);var c=(i,o,r)=>new Promise((S,N)=>{var n=a=>{try{m(r.next(a))}catch(p){N(p)}},t=a=>{try{m(r.throw(a))}catch(p){N(p)}},m=a=>a.done?S(a.value):Promise.resolve(a.value).then(n,t);m((r=r.apply(i,o)).next())});import{SFDBSrc as T}from"./SFDBSrc-DogFmeGs.js";import{PageBaseGroupNew as b,GPNReturnObj as B,GPNReturnType as x}from"./PageBaseGroupNew-BOCbk3bG.js";import"./UAC-CQQW0w-B.js";import"./entry/index-B8LV66Yq-1711106914228.js";import"./vue-DQhlw3Fp.js";import"./antd-bxgYqXvL.js";import"./Map-B3DQZdLL.js";import"./Attrs-BA5LgYJz.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DAH1XG6G.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-BIkSBShB.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-DeGrIgTa.js";import"./RefMethod-pkK99_Sa.js";import"./Config-B_WBn3-T.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Cc8NRwXN.js";import"./EnMapExt-25wET449.js";import"./EntityNoName-BfU375Wb.js";import"./Entities-B_wY8bsy.js";import"./BSEntity-NhA5yziU.js";import"./Group-D-E0jV6Y.js";import"./Page-VNcEBa-D.js";import"./EnumLab-mdeofZu2.js";const e=class e extends b{constructor(){super("GPN_SFDBSrc"),this.ForEntityClassID="TS.Sys.SFDBSrc",this.PageTitle="创建数据源"}Init(){this.AddGroup("A","关系数据库"),this.TextBox3_NameNoNote("MySQL","MySQL数据库",e.MySQL,"MySQL","编号","名称","连接串","MySQL数据库"),this.TextBox3_NameNoNote("MSSQL","SQLServer数据库",e.MSSQL,"MSSQL","编号","名称","连接串","SQLServer数据库"),this.TextBox3_NameNoNote("Oracle","Oracle数据库",e.Oracle,"Oracle","编号","名称","连接串","Oracle数据库"),this.TextBox3_NameNoNote("Informix","Informix数据库",e.DBSrc_NoName,"Informix","编号","名称","连接串","Oracle数据库"),this.TextBox3_NameNoNote("KindingBase3","人大金仓库R3",e.DBSrc_NoName,"KindingBase3","编号","名称","连接串","人大金仓库R3"),this.TextBox3_NameNoNote("KindingBase6","人大金仓库R6",e.DBSrc_NoName,"KindingBase6","编号","名称","连接串","人大金仓库R6"),this.TextBox3_NameNoNote("UX","优漩",e.DBSrc_NoName,"UX","编号","名称","连接串","优漩数据库"),this.TextBox3_NameNoNote("DM","达梦",e.DBSrc_NoName,"DM","编号","名称","连接串","达梦"),this.AddGroup("B","服务url"),this.TextBox3_NameNoNote("WebApi","WebApi模式",e.DBSrc_NoName,"WebApi","编号","名称","主机地址","WebApi模式"),this.TextBox3_NameNoNote("Dubbo","Dubbo服务",e.DBSrc_NoName,"Dubbo","编号","名称","主机地址","Dubbo服务")}GenerSorts(){return c(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(o,r,S,N,n){return c(this,null,function*(){const t=new T;if(t.No=N,(yield t.IsExits())==!0)return new B(x.Error,"编号已经存在");t.Name=S,t.DBSrcType=o,t.ConnString=n,t.SetPara("EnName","TS.Sys.SFDBSrcSQL"),o=="WebApi"&&t.SetPara("EnName","TS.Sys.SFDBSrcWebApi"),yield t.Insert();const m="/@/WF/Comm/En.vue?EnName="+t.GetParaString("EnName","")+"&PKVal="+t.No;return new B(x.GoToUrl,m)})}};s(e,"MySQL",`
  #### 连接到MySQL数据库
  - 支持mysql各种版本.
  - 连接串实例
  - IP=127.0.0.1;Port=3306;DBName=testDB;Username=root;Password=ccflow;
  `),s(e,"MSSQL",`
  #### 连接到 MSSQL 数据库
 - 支持 MSSQL 各种版本.
 - 连接串实例
 - IP=127.0.0.1;Port=1433;DBName=testDB;Username=root;Password=ccflow
  `),s(e,"Oracle",`
  #### 连接到 Oracle 数据库
 - 支持 Oracle 各种版本.
 - 连接串实例
 - IP=127.0.0.1;Port=1521;DBName=testDB;Username=root;Password=ccflow
  `),s(e,"DBSrc_NoName",`
  #### 帮助
   - URL数据源也称为webapi数据源,微服务数据源.
   - 通过web服务获得数据源的一种方式.
   - 在数据源定义主机地址,在后面定义.
  `);let D=e;export{D as GPN_SFDBSrc};
