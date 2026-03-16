import{CM as e,Fk as t,Ik as n,Sj as r,aM as i,nR as a,tF as o,xj as s}from"./mobile-app-B7PGQM-Z.js";var c=class extends r{constructor(){super(`GPN_ImpOrg`),this.PageTitle=`导入组织数据`}async Init(){this.AddGroup(`A`,`导入`),this.FileUpload(`ImpOrgExcel`,`导入本机Excel模板`,`请上传符合ccbpm组织结构格式的模板数据`,this.Imp),this.TextBox3_NameNoNote(`ImpDingDing`,`钉钉组织`,this.ImpDingDing_Help,``,`规划中`,`Key2`,`Key3`,``),this.TextBox3_NameNoNote(`ImpWeiXin`,`企业组织`,this.ImpWeiXin_Help,``,`规划中`,`Key2`,`Key3`,``),this.TextBox3_NameNoNote(`ImpHongShu`,`小红书`,this.ImpHongShu_Help,``,`规划中`,`Key2`,`Key3`,``);let{VITE_GLOB_API_URL:n}=o(),r=``;t.CCBPMRunModel==e.Single?r=n+`/DataUser/TempleteOfImp/组织结构批量导入模板_单组织.xls`:t.CCBPMRunModel==e.GroupInc&&(r=n+`/DataUser/TempleteOfImp/组织结构批量导入模板_集团.xlsx`),t.CCBPMRunModel!==e.SAAS&&(this.AddGroup(`B`,`模板`),this.AddGoToUrl(`DownTemplate`,`下载Excel模板`,r))}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(r,o,c,l,u){if(r==`ImpOrgExcel`)try{let r,a=new n(`BP.WF.HttpHandler.GPMPage`);return a.AddFile(this.UploadFile),a.AddPara(`FK_Sort`,o),a.AddPara(`ImpWay`,c),r=t.CCBPMRunModel==e.Single?await a.DoMethodReturnString(`Template_Save`):t.CCBPMRunModel==e.GroupInc?await a.DoMethodReturnString(`Template_SaveGroupIncByClear`):await a.DoMethodReturnString(`Template_SaveBySaaS`),new s(i.Message,r?.Msg||`导入成功`)}catch(e){return a.error(e),new s(i.Error,e)}return new s(i.DoNothing)}Imp=`
  #### 帮助
   - 上传模板、选择模式进行导入组织人员.
  ##### 导入模式说明
   - 追加更新模式导入
  `;HelpIt=`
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
  `;ImpDingDing_Help=`
#### 钉钉组织（规划中）
- **功能说明**: 从钉钉系统导入组织架构数据
- **状态**: 功能规划中
- **预期功能**: 
  - 支持从钉钉系统同步组织架构
  - 自动同步部门和人员信息
- **注意事项**: 
  - 功能尚未实现
  - 敬请期待
`;ImpWeiXin_Help=`
#### 企业组织（规划中）
- **功能说明**: 从企业微信系统导入组织架构数据
- **状态**: 功能规划中
- **预期功能**: 
  - 支持从企业微信系统同步组织架构
  - 自动同步部门和人员信息
- **注意事项**: 
  - 功能尚未实现
  - 敬请期待
`;ImpHongShu_Help=`
#### 小红书（规划中）
- **功能说明**: 从小红书系统导入组织架构数据
- **状态**: 功能规划中
- **预期功能**: 
  - 支持从小红书系统同步组织架构
  - 自动同步部门和人员信息
- **注意事项**: 
  - 功能尚未实现
  - 敬请期待
`};export{c as GPN_ImpOrg};