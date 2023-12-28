var T=Object.defineProperty;var D=(a,e,o)=>e in a?T(a,e,{enumerable:!0,configurable:!0,writable:!0,value:o}):a[e]=o;var N=(a,e,o)=>(D(a,typeof e!="symbol"?e+"":e,o),o);var u=(a,e,o)=>new Promise((n,c)=>{var x=s=>{try{S(o.next(s))}catch(m){c(m)}},t=s=>{try{S(o.throw(s))}catch(m){c(m)}},S=s=>s.done?n(s.value):Promise.resolve(s.value).then(x,t);S((o=o.apply(a,e)).next())});import{SFDBSrc as b}from"./SFDBSrc-b5a81cac.js";import{fc as p,eZ as l,ad as B}from"./index-68beeb37.js";import"./BSEntity-04e1e554.js";const r=class extends p{constructor(){super("GPN_SFDBSrc"),this.ForEntityClassID="TS.Sys.SFDBSrc",this.PageTitle="创建数据源"}Init(){this.AddGroup("A","关系数据库"),this.TextBox3_NameNoNote("MySQL","MySQL数据库",r.MySQL,"Src","编号","名称","连接串","MySQL数据库"),this.TextBox3_NameNoNote("MSSQL","SQLServer数据库",r.MSSQL,"Src","编号","名称","连接串","SQLServer数据库"),this.TextBox3_NameNoNote("Oracle","Oracle数据库",r.Oracle,"Src","编号","名称","连接串","Oracle数据库"),this.TextBox3_NameNoNote("Informix","Informix数据库",r.DBSrc_NoName,"Src","编号","名称","连接串","Oracle数据库"),this.TextBox3_NameNoNote("KindingBase3","人大金仓库R3",r.DBSrc_NoName,"Src","编号","名称","连接串","人大金仓库R3"),this.TextBox3_NameNoNote("KindingBase6","人大金仓库R6",r.DBSrc_NoName,"Src","编号","名称","连接串","人大金仓库R6"),this.TextBox3_NameNoNote("UX","优漩",r.DBSrc_NoName,"Src","编号","名称","连接串","优漩数据库"),this.TextBox3_NameNoNote("DM","达梦",r.DBSrc_NoName,"Src","编号","名称","连接串","达梦"),this.AddGroup("B","服务url"),this.TextBox3_NameNoNote("WebApi","WebApi模式",r.DBSrc_NoName,"WebApi","编号","名称","主机地址","WebApi模式"),this.TextBox3_NameNoNote("Dubbo","Dubbo服务",r.DBSrc_NoName,"Dubbo","编号","名称","主机地址","Dubbo服务")}GenerSorts(){return u(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,o,n,c,x){return u(this,null,function*(){const t=new b;if(t.No=c,(yield t.IsExits())==!0)return new l(B.Error,"编号已经存在");t.Name=n,t.DBSrcType=e,t.ConnString=x,t.SetPara("EnName","TS.Sys.SFDBSrcSQL"),e=="WebApi"&&t.SetPara("EnName","TS.Sys.SFDBSrcWebApi"),yield t.Insert();const S="/@/WF/Comm/En.vue?EnName="+t.GetParaString("EnName","")+"&PKVal="+t.No;return new l(B.GoToUrl,S)})}};let i=r;N(i,"MySQL",`
  #### 连接到MySQL数据库
  - 支持mysql各种版本.
  - 连接串实例
  - Data Source=127.0.0.1;Port=3306;Persist Security info=True;Initial Catalog=ccflow;User ID=root;Password=xxxxxx;Charset=utf8;Allow User Variables=True;
  `),N(i,"MSSQL",`
  #### 连接到 MSSQL 数据库
 - 支持 MSSQL 各种版本.
 - 连接串实例
 - Password=xxxx;Persist Security Info=True;User ID=sa;Initial Catalog=MES;Data Source=127.0.0.1;Timeout=999;MultipleActiveResultSets=true
  `),N(i,"Oracle",`
  #### 连接到 Oracle 数据库
 - 支持 Oracle 各种版本.
 - 连接串实例
 - Data Source=IP:PORT/ORCL;User Id=XXX;Password=XXX;
  `),N(i,"DBSrc_NoName",`
  #### 帮助
   - URL数据源也称为webapi数据源,微服务数据源.
   - 通过web服务获得数据源的一种方式.
   - 在数据源定义主机地址,在后面定义.
  `);export{i as GPN_SFDBSrc};
