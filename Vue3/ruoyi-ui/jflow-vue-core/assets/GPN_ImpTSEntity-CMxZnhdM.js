var b=Object.defineProperty;var P=(a,s,e)=>s in a?b(a,s,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[s]=e;var i=(a,s,e)=>P(a,typeof s!="symbol"?s+"":s,e);var c=(a,s,e)=>new Promise((o,n)=>{var p=t=>{try{l(e.next(t))}catch(r){n(r)}},T=t=>{try{l(e.throw(t))}catch(r){n(r)}},l=t=>t.done?o(t.value):Promise.resolve(t.value).then(p,T);l((e=e.apply(a,s)).next())});import{bb as H,m as _,H as h,G as m,l as u}from"./entry/index-Bd4KPsjM-1734602840581.js";import"./vue-CFLg8W-6.js";import"./antd-CqfG1Rgm.js";class I extends H{constructor(){super("GPN_ImpTSEntity");i(this,"Help0",`
  #### 清空方式
  - 首先删除现在的数据，把指定的模板的数据导入到数据库.
  - 执行之前需要慎重.
  `);i(this,"Help1",`
  #### 更新方式导入
  - 在现有的数据基础上追加数据, 如果有主键系统将会更新. 没有主键系统将会自动生成.
  `);i(this,"Help2",`
  #### 追加方式导入
  - 在现有的数据基础上追加数据, 如果有主键系统将会更新. 没有主键系统将会自动生成.
  `);i(this,"HelpIt",`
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
  `);this.PageTitle="导入实体数据"}Init(){return c(this,null,function*(){this.AddGroup("A","导入数据"),this.FileUpload("0","清空方式导入","请上传符合格式的模板数据,执行之前阅读帮助.",this.Help0),this.FileUpload("1","更新追加方式导入","请上传符合格式的模板数据,执行之前阅读帮助.",this.Help1);const e=this.RequestVal("TSEnName"),{VITE_GLOB_API_URL:o}=_();let n="/DataUser/TempleteOfImp/"+e+".xlsx";o.endsWith("/")&&(n=n.substring(1));const p=o+n;this.AddGroup("B","模板"),this.AddGoToUrl("DownTemplate","下载模板",p),this.AddHelp("Help","模板说明",this.HelpIt)})}GenerSorts(){return c(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,o,n,p,T){return c(this,null,function*(){debugger;if(e=="DownTemplate")return;const l=this.RequestVal("TSEnName");if(l=="TS.Port.AdminGroup.Org"){if(e=="0"&&!window.confirm("此模式会清空所有数据并进行导入，是否继续?"))return;if(e=="1")try{const d=new h("BP.WF.HttpHandler.GPMPage");d.AddFile(this.UploadFile);const A=yield d.DoMethodReturnString("Template_SaveGroupIncByAppend");return new m(u.Message,A)}catch(d){return new m(u.Message,d)}}const t=new h("BP.WF.HttpHandler.WF_Comm_Sys");t.AddFile(this.UploadFile),t.AddPara("EnsName",l),t.AddPara("ImpWay",e);const r=yield t.DoMethodReturnJson("ImpData_Done");return new m(u.CloseAndReload,(r==null?void 0:r.Msg)||"导入成功")})}}export{I as GPN_ImpTSEntity};
