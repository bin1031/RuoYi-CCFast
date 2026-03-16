import{GA as e,Sj as t,aM as n,xj as r}from"./mobile-app-B7PGQM-Z.js";var i=class i extends t{constructor(){super(`GPN_SFDBSrc`),this.ForEntityClassID=`TS.Sys.SFDBSrc`,this.PageTitle=`创建数据源`}Init(){this.AddGroup(`A`,`关系数据库`),this.TextBox3_NameNoNote(`MySQL`,`MySQL数据库`,i.MySQL,`MySQL`,`编号`,`名称`,`连接串`,`MySQL数据库`),this.TextBox3_NameNoNote(`MSSQL`,`SQLServer数据库`,i.MSSQL,`MSSQL`,`编号`,`名称`,`连接串`,`SQLServer数据库`),this.TextBox3_NameNoNote(`Oracle`,`Oracle数据库`,i.Oracle,`Oracle`,`编号`,`名称`,`连接串`,`Oracle数据库`),this.TextBox3_NameNoNote(`Informix`,`Informix数据库`,i.DBSrc_NoName,`Informix`,`编号`,`名称`,`连接串`,`Oracle数据库`),this.TextBox3_NameNoNote(`KingBaseR3`,`人大金仓库R3`,i.KindingBase,`KingBaseR3`,`编号`,`名称`,`连接串`,`人大金仓库R3`),this.TextBox3_NameNoNote(`KingBaseR6`,`人大金仓库R6`,i.KindingBase,`KingBaseR6`,`编号`,`名称`,`连接串`,`人大金仓库R6`),this.TextBox3_NameNoNote(`UX`,`优漩`,i.DBSrc_NoName,`UX`,`编号`,`名称`,`连接串`,`优漩数据库`),this.TextBox3_NameNoNote(`DM`,`达梦`,i.DBSrc_NoName,`DM`,`编号`,`名称`,`连接串`,`达梦`),this.TextBox3_NameNoNote(`HGDB`,`瀚高`,i.DBSrc_NoName,`HGDB`,`编号`,`名称`,`连接串`,`瀚高`),this.TextBox3_NameNoNote(`PostgreSQL`,`PGSQL数据库`,i.PostgreSQL,`HGDB`,`编号`,`名称`,`连接串`,`PGSQL数据库`),this.AddGroup(`B`,`服务url`),this.TextBox3_NameNoNote(`WebApi`,`WebApi模式`,i.DBSrc_NoName,`WebApi`,`编号`,`名称`,`主机地址`,`WebApi模式`)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(t,i,a,o,s){let c=new e;if(c.No=o,await c.IsExits()==1)return new r(n.Error,`编号已经存在`);c.Name=a,c.DBSrcType=t,c.ConnString=s,c.SetPara(`EnName`,`TS.Sys.SFDBSrcSQL`),t==`WebApi`&&c.SetPara(`EnName`,`TS.Sys.SFDBSrcWebApi`),await c.Insert();let l=`/@/WF/Comm/En.vue?EnName=`+c.GetParaString(`EnName`,``)+`&PKVal=`+c.No;return new r(n.GoToUrl,l)}static MySQL=`
  #### 连接到MySQL数据库
   - 支持mysql各种版本.
   - **C#连接串实例**
     Data Source=127.0.0.1;Port=3306;Initial Catalog=testDB;User ID=root;Password=ccflow;SslMode=none;
   - **Java连接串实例**
     IP=127.0.0.1;Port=3306;DBName=testDB;Username=root;Password=ccflow;
  `;static MSSQL=`
  #### 连接到 MSSQL 数据库
   - 支持 MSSQL 各种版本.
   - **C#连接串实例**
     Data Source=127.0.0.1;Port=1433;Initial Catalog=testDB;User ID=root;Password=ccflow;SslMode=none;
   - **Java连接串实例**
     IP=127.0.0.1;Port=1433;DBName=testDB;Username=root;Password=ccflow;
  `;static Oracle=`
  #### 连接到 Oracle 数据库
   - 支持 Oracle 各种版本.
   - **C#连接串实例**
     Data Source=127.0.0.1:1521/ORCL;User Id=CCFLOW;Password=CCFLOW123;
   - **Java连接串实例**
     IP=127.0.0.1;Port=1521;DBName=testDB;Username=root;Password=ccflow;
  `;static KindingBase=`
  #### 连接到 KindingBase 数据库
   - 支持 KindingBase 各种版本.
   - **C#连接串实例**
     Data Source=127.0.0.1;Port=54321;Initial Catalog=testDB;User ID=root;Password=ccflow;
   - **Java连接串实例**
     IP=127.0.0.1;Port=54321;DBName=testDB;Username=root;Password=ccflow;
  `;static PostgreSQL=`
  #### 连接到 PostgreSQL 数据库
   - 支持 PostgreSQL 各种版本.
   - **C#连接串实例**
     Host=127.0.0.1;Port=5433;Database=testDB;Username=postgres;Password=PostgreSQL
   - **Java连接串实例**
     IP=127.0.0.1;Port=54321;DBName=testDB;Username=root;Password=ccflow;
  `;static DBSrc_NoName=`
  #### 帮助
   - URL数据源也称为webapi数据源,微服务数据源.
   - 通过web服务获得数据源的一种方式.
   - 在数据源定义主机地址,在后面定义.
  `};export{i as GPN_SFDBSrc};