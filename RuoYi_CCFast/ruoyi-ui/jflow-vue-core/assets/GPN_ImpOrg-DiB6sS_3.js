var x=Object.defineProperty;var _=(o,r,e)=>r in o?x(o,r,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[r]=e;var p=(o,r,e)=>_(o,typeof r!="symbol"?r+"":r,e);var m=(o,r,e)=>new Promise((n,s)=>{var d=t=>{try{a(e.next(t))}catch(c){s(c)}},I=t=>{try{a(e.throw(t))}catch(c){s(c)}},a=t=>t.done?n(t.value):Promise.resolve(t.value).then(d,I);a((e=e.apply(o,r)).next())});import{X as h,v as P,W as l,l as i,H as T,G as g,k as u}from"./entry/index-D1KiW6Ye-1772173619516.js";import{b as M}from"./antd-CUTIsBG-.js";import"./vue-B_nnECRD.js";class D extends h{constructor(){super("GPN_ImpOrg");p(this,"Imp",`
  #### 帮助
   - 上传模板、选择模式进行导入组织人员.
  ##### 导入模式说明
   - 追加更新模式导入
  `);p(this,"HelpIt",`
  #### 数据制作说明
   - 新建一个Excel文件，比如 AAA.xlsx,
   - 在excel的工具栏中，找到文件另存为命令，选择 (Excel 工作簿(*.xlsx))格式. 
   - 在第一行数据填入如下列 </li>
   - 测试该模版是否可用,如果可用就把该文件放到 DatUserTempleteOfImp 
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
  `);p(this,"ImpDingDing_Help",`
#### 钉钉组织（规划中）
- **功能说明**: 从钉钉系统导入组织架构数据
- **状态**: 功能规划中
- **预期功能**: 
  - 支持从钉钉系统同步组织架构
  - 自动同步部门和人员信息
- **注意事项**: 
  - 功能尚未实现
  - 敬请期待
`);p(this,"ImpWeiXin_Help",`
#### 企业组织（规划中）
- **功能说明**: 从企业微信系统导入组织架构数据
- **状态**: 功能规划中
- **预期功能**: 
  - 支持从企业微信系统同步组织架构
  - 自动同步部门和人员信息
- **注意事项**: 
  - 功能尚未实现
  - 敬请期待
`);p(this,"ImpHongShu_Help",`
#### 小红书（规划中）
- **功能说明**: 从小红书系统导入组织架构数据
- **状态**: 功能规划中
- **预期功能**: 
  - 支持从小红书系统同步组织架构
  - 自动同步部门和人员信息
- **注意事项**: 
  - 功能尚未实现
  - 敬请期待
`);this.PageTitle="导入组织数据"}Init(){return m(this,null,function*(){this.AddGroup("A","导入"),this.FileUpload("ImpOrgExcel","导入本机Excel模板","请上传符合ccbpm组织结构格式的模板数据",this.Imp),this.TextBox3_NameNoNote("ImpDingDing","钉钉组织",this.ImpDingDing_Help,"","规划中","Key2","Key3",""),this.TextBox3_NameNoNote("ImpWeiXin","企业组织",this.ImpWeiXin_Help,"","规划中","Key2","Key3",""),this.TextBox3_NameNoNote("ImpHongShu","小红书",this.ImpHongShu_Help,"","规划中","Key2","Key3","");const{VITE_GLOB_API_URL:e}=P();let n="";l.CCBPMRunModel==i.Single?n=e+"/DataUser/TempleteOfImp/组织结构批量导入模板_单组织.xls":l.CCBPMRunModel==i.GroupInc&&(n=e+"/DataUser/TempleteOfImp/组织结构批量导入模板_集团.xlsx"),l.CCBPMRunModel!==i.SAAS&&(this.AddGroup("B","模板"),this.AddGoToUrl("DownTemplate","下载Excel模板",n))})}GenerSorts(){return m(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,n,s,d,I){return m(this,null,function*(){if(e=="ImpOrgExcel")try{let a;const t=new T("BP.WF.HttpHandler.GPMPage");return t.AddFile(this.UploadFile),t.AddPara("FK_Sort",n),t.AddPara("ImpWay",s),l.CCBPMRunModel==i.Single?a=yield t.DoMethodReturnString("Template_Save"):l.CCBPMRunModel==i.GroupInc?a=yield t.DoMethodReturnString("Template_SaveGroupIncByClear"):a=yield t.DoMethodReturnString("Template_SaveBySaaS"),new g(u.Message,(a==null?void 0:a.Msg)||"导入成功")}catch(a){return M.error(a),new g(u.Error,a)}return new g(u.DoNothing)})}}export{D as GPN_ImpOrg};
