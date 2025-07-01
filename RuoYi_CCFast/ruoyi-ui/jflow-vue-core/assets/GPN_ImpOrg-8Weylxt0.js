var T=Object.defineProperty;var P=(s,a,e)=>a in s?T(s,a,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[a]=e;var n=(s,a,e)=>P(s,typeof a!="symbol"?a+"":a,e);var l=(s,a,e)=>new Promise((r,p)=>{var d=t=>{try{o(e.next(t))}catch(i){p(i)}},x=t=>{try{o(e.throw(t))}catch(i){p(i)}},o=t=>t.done?r(t.value):Promise.resolve(t.value).then(d,x);o((e=e.apply(s,a)).next())});import{Q as g,g as I,W as c,C as m,H as h,G as u,q as _}from"./entry/index-Br7ZFFRK-1751329685562.js";import{b}from"./antd-rNwP4Z5g.js";import"./vue-BGZ6ssbR.js";class B extends g{constructor(){super("GPN_ImpOrg");n(this,"Imp",`
  #### 帮助
   - 上传模板、选择模式进行导入组织人员.
  ##### 导入模式说明
   - 追加更新模式导入
  `);n(this,"HelpIt",`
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
  `);this.PageTitle="导入组织数据"}Init(){return l(this,null,function*(){this.AddGroup("A","导入"),this.FileUpload("ImpOrgExcel","导入本机Excel模板","请上传符合ccbpm组织结构格式的模板数据",this.Imp),this.TextBox3_NameNoNote("ImpDingDing","钉钉组织",this.HelpTodo,"","规划中","Key2","Key3",""),this.TextBox3_NameNoNote("ImpWeiXin","企业组织",this.HelpTodo,"","规划中","Key2","Key3",""),this.TextBox3_NameNoNote("ImpHongShu","小红书",this.HelpTodo,"","规划中","Key2","Key3","");const{VITE_GLOB_API_URL:e}=I();let r="";c.CCBPMRunModel==m.Single?r=e+"/DataUser/TempleteOfImp/组织结构批量导入模板_单组织.xls":c.CCBPMRunModel==m.GroupInc&&(r=e+"/DataUser/TempleteOfImp/组织结构批量导入模板_集团.xlsx"),c.CCBPMRunModel!==m.SAAS&&(this.AddGroup("B","模板"),this.AddGoToUrl("DownTemplate","下载Excel模板",r))})}GenerSorts(){return l(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,r,p,d,x){return l(this,null,function*(){if(e=="ImpOrgExcel")try{const o=new h("BP.WF.HttpHandler.GPMPage");o.AddFile(this.UploadFile),o.AddPara("FK_Sort",r),o.AddPara("ImpWay",p);const t=yield o.DoMethodReturnString("Template_Save");return new u(_.Message,(t==null?void 0:t.Msg)||"导入成功")}catch(o){b.error(o)}})}}export{B as GPN_ImpOrg};
