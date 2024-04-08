var T=Object.defineProperty;var x=(r,s,e)=>s in r?T(r,s,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[s]=e;var l=(r,s,e)=>(x(r,typeof s!="symbol"?s+"":s,e),e);var c=(r,s,e)=>new Promise((n,o)=>{var i=t=>{try{a(e.next(t))}catch(p){o(p)}},d=t=>{try{a(e.throw(t))}catch(p){o(p)}},a=t=>t.done?n(t.value):Promise.resolve(t.value).then(i,d);a((e=e.apply(r,s)).next())});import{PageBaseGroupNew as H,GPNReturnObj as u,GPNReturnType as A}from"./PageBaseGroupNew-rA65ZHaj.js";import{h as P,H as b}from"./entry/index-C7Nxf_nc-1712545174056.js";import{ClassFactory as h}from"./ClassFactory-CFV80fNv.js";import{f as E}from"./antd-DOCjsV4W.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";import"./vue-D_JyjWda.js";class U extends H{constructor(){super("GPN_ImpTSEntity");l(this,"Help0",`
  #### 清空方式
  - 首先删除现在的数据，把指定的模板的数据导入到数据库.
  - 执行之前需要慎重.
  `);l(this,"Help1",`
  #### 更新方式导入
  - 首先删除现在的数据，把指定的模板的数据导入到数据库.
  - 执行之前需要慎重.
  `);l(this,"Help2",`
  #### 追加方式导入
  - 在现有的数据基础上追加数据, 如果有主键系统将会更新. 没有主键系统将会自动生成.
  `);l(this,"HelpIt",`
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
  `);this.PageTitle="导入实体数据"}Init(){return c(this,null,function*(){this.AddGroup("A","导入数据"),this.FileUpload("0","清空方式导入","请上传符合格式的模板数据,执行之前阅读帮助.",this.Help0),this.FileUpload("1","更新方式导入","请上传符合格式的模板数据,执行之前阅读帮助.",this.Help1),this.FileUpload("2","追加方式导入","请上传符合格式的模板数据,执行之前阅读帮助.",this.Help2);const e=this.RequestVal("TSEnName"),{VITE_GLOB_API_URL:n}=P(),o=yield h.GetEn(e);yield o.Init(),o.setPKVal("xx"),yield o.RetrieveFromDBSources();const i=n+"DataUser/TempleteOfImp/"+e+".xls";alert(i),this.AddGroup("B","模板"),this.AddGoToUrl("DownTemplate","下载模板",i),this.AddHelp("Help","模板说明",this.HelpIt)})}GenerSorts(){return c(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,n,o,i,d){return c(this,null,function*(){if(e=="0"||e=="1"||e=="2")try{const a=new b("BP.WF.HttpHandler.WF_Comm_Sys");a.AddFile(this.UploadFile),a.AddPara("ImpWay",e);let t=this.RequestVal("TSEnName")+"...";t=t.replace("s...",""),t=t.replace("...","");const p=h.GetEn(t);a.AddPara("EnsName",t);const m=yield a.DoMethodReturnString("ImpData_Done");return new u(A.Message,(m==null?void 0:m.Msg)||"导入成功")}catch(a){E.error(a)}})}}export{U as GPN_ImpTSEntity};
