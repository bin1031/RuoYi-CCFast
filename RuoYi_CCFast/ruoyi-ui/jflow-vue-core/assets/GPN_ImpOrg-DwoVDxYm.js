import{SF as e,dP as t,fP as n,gj as r,kL as i,mj as a,oB as o,rF as s}from"./mobile-app-CtoiDAbU.js";var c=class extends n{constructor(){super(`GPN_ImpOrg`),this.PageTitle=`导入组织数据`}async Init(){this.AddGroup(`A`,`导入`),this.FileUpload(`ImpOrgExcel`,`导入本机Excel模板`,`请上传符合ccbpm组织结构格式的模板数据`,this.Imp),this.SelectItemsByList(`ImpOrgExcel.IsClear`,`人员中部门、角色是否清空后导入`,this.ImpWay,!1,JSON.stringify([{No:`1`,Name:`清空`},{No:`0`,Name:`追加`}])),this.TextBox3_NameNoNote(`ImpDingDing`,`钉钉组织`,this.ImpDingDing_Help,``,`规划中`,`Key2`,`Key3`,``),this.TextBox3_NameNoNote(`ImpWeiXin`,`企业组织`,this.ImpWeiXin_Help,``,`规划中`,`Key2`,`Key3`,``),this.TextBox3_NameNoNote(`ImpHongShu`,`小红书`,this.ImpHongShu_Help,``,`规划中`,`Key2`,`Key3`,``);let{VITE_GLOB_API_URL:t}=i(),n=``;a.CCBPMRunModel==e.Single?n=t+`/DataUser/TempleteOfImp/组织结构批量导入模板_单组织.xls`:a.CCBPMRunModel==e.GroupInc&&(n=t+`/DataUser/TempleteOfImp/组织结构批量导入模板_集团.xlsx`),a.CCBPMRunModel!==e.SAAS&&(this.AddGroup(`B`,`模板`),this.AddGoToUrl(`DownTemplate`,`下载Excel模板`,n))}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(n,i,c,l,u){if(n==`ImpOrgExcel.IsClear`)try{let n,o=new r(`BP.WF.HttpHandler.GPMPage`);return o.AddFile(this.UploadFile),o.AddPara(`FK_Sort`,i),o.AddPara(`IsClear`,c),n=a.CCBPMRunModel==e.Single?await o.DoMethodReturnString(`Template_Save`):a.CCBPMRunModel==e.GroupInc?await o.DoMethodReturnString(`Template_SaveGroupIncByClear`):await o.DoMethodReturnString(`Template_SaveBySaaS`),new t(s.Message,n?.Msg||`导入成功`)}catch(e){return o.error(e),new t(s.Error,e)}return new t(s.DoNothing)}Imp=`
  #### 帮助
   - 上传模板、选择模式进行导入组织人员.
  ##### 导入模式说明
   - 模板请根据下载的模板说明录入信息
   - 部门工作薄中的部门负责人、人员工作薄中的直属领导使用的都是人员账号，使用人员名称有可能存在重名的情况
  `;ImpWay=`
  #### 帮助
    - 清空模式：人员工作薄中对应的部门名称、角色名称先清空后再插入部门人员信息，部门人员岗位信息
    - 追加模式: 人员工作薄中对应的部门名称、角色名称判断是否存在数据库中，不存在插入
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