var x=Object.defineProperty;var H=(a,t,e)=>t in a?x(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var p=(a,t,e)=>H(a,typeof t!="symbol"?t+"":t,e);var m=(a,t,e)=>new Promise((i,n)=>{var d=s=>{try{r(e.next(s))}catch(o){n(o)}},T=s=>{try{r(e.throw(s))}catch(o){n(o)}},r=s=>s.done?i(s.value):Promise.resolve(s.value).then(d,T);r((e=e.apply(a,t)).next())});import{ba as R,m as b,H as A,G as u,l as h}from"./entry/index-D8zHszEx-1736818097689.js";import"./vue-Gs2A-FTJ.js";import"./antd-CYjn0DaE.js";class y extends R{constructor(){super("GPN_ImpTSEntity");p(this,"Help0",`
  #### 清空方式
  - 首先删除现在的数据，把指定的模板的数据导入到数据库.
  - 执行之前需要慎重.
  `);p(this,"Help1",`
  #### 更新方式导入
  - 在现有的数据基础上追加数据, 如果有主键系统将会更新. 没有主键系统将会自动生成.
  `);p(this,"Help2",`
  #### 追加方式导入
  - 在现有的数据基础上追加数据, 如果有主键系统将会更新. 没有主键系统将会自动生成.
  `);p(this,"HelpIt",`
  #### 数据制作说明
   - 新建一个Excel文件，比如 AAA.xlsx,
   - 在excel的工具栏中，找到文件另存为命令，选择 (Excel 工作簿(*.xlsx))格式. 
   - 在第一行数据填入如下列 </li>
   - 测试该模版是否可用,如果可用就把该文件放到 DatUser\\TempleteOfImp\\ 
   - 如果不可用：请尝试下载一个AccessDatabaseEngine.exe 文件安装到服务器上试试.
   #### 外键字段列
   - 外键字段列，存储的是外键名称， 比如：班级字段，存储的是 '1年级' 
   - 系统导入进去的则是 001 .
   #### 枚举字段
   - 枚举字段，存储的是标签列  比如：性别字段，存储的是 '女' 
   - 系统导入进去的则是 0.
   #### 外部数据源字段
   - 需要两个列, abc 与 abcT
   - abc 存储的是编号, abcT则是中文名称.
   #### Pop字段字段列
   - 列是Pop模式的列,  需要两个字段abc, 与abcT  abc存储 编号列， abcT存储的名称列.
   - 比如：选修科目字段, 要增加一个影子字段 选修科目T, 
   - '选修科目' 是存储的外键数据, 比如:001,002  
   - '选修科目T' 是存储的外键数据, 比如:语文,数学
  `);this.PageTitle="导入实体数据"}Init(){return m(this,null,function*(){this.AddGroup("A","导入数据"),this.FileUpload("0","清空方式导入","请上传符合格式的模板数据,执行之前阅读帮助.",this.Help0),this.FileUpload("1","更新追加方式导入","请上传符合格式的模板数据,执行之前阅读帮助.",this.Help1);const e=this.RequestVal("TSEnName"),{VITE_GLOB_API_URL:i}=b();let n="/DataUser/TempleteOfImp/"+e+".xlsx";i.endsWith("/")&&(n=n.substring(1));const d=i+n;this.AddGroup("B","模板"),this.AddGoToUrl("DownTemplate","下载模板",d),this.AddHelp("Help","模板说明",this.HelpIt)})}GenerSorts(){return m(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,i,n,d,T){return m(this,null,function*(){if(e=="DownTemplate")return;const r=this.RequestVal("TSEnName"),s=this.RequestVal("RefPK"),o=this.RequestVal("RefPKVal");if(r==="xxx")return;if(r=="TS.Port.AdminGroup.Org"){if(e=="0"&&!window.confirm("此模式会清空所有数据并进行导入，是否继续?"))return;if(e=="1")try{const c=new A("BP.WF.HttpHandler.GPMPage");c.AddFile(this.UploadFile);const f=yield c.DoMethodReturnString("Template_SaveGroupIncByAppend");return new u(h.Message,f)}catch(c){return new u(h.Message,c)}}const l=new A("BP.WF.HttpHandler.WF_Comm_Sys");l.AddFile(this.UploadFile),l.AddPara("EnsName",r),l.AddPara("ImpWay",e),l.AddPara("RefPK",s),l.AddPara("RefPKVal",o);const P=yield l.DoMethodReturnJson("ImpData_Done");return new u(h.CloseAndReload,(P==null?void 0:P.Msg)||"导入成功")})}}export{y as GPN_ImpTSEntity};
