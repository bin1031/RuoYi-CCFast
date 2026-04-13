import{o as e}from"./rolldown-runtime-Bhmf7a9N.js";import{SI as t,dP as n,fP as r,gj as i,kL as a,oB as o,rF as s}from"./mobile-app-CtoiDAbU.js";var c=e(t(),1),l=class extends r{constructor(){super(`GPN_ImpTSEntity`),this.PageTitle=`导入实体数据`}async Init(){this.AddGroup(`A`,`导入数据`),this.FileUpload(`0`,`清空方式导入`,`请上传符合格式的模板数据,执行之前阅读帮助.`,this.Help0),this.FileUpload(`1`,`更新追加方式导入`,`请上传符合格式的模板数据,执行之前阅读帮助.`,this.Help1);let e=this.RequestVal(`TSEnName`),{VITE_GLOB_API_URL:t}=a(),n=`/DataUser/TempleteOfImp/`+e+`.xlsx`;t.endsWith(`/`)&&(n=n.substring(1));let r=t+n;this.AddGroup(`B`,`模板`),this.AddGoToUrl(`DownTemplate`,`下载模板`,r),this.AddHelp(`Help`,`模板说明`,this.HelpIt)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(e,t,r,a,l){if(e==`DownTemplate`)return;let u=this.RequestVal(`TSEnName`),d=this.RequestVal(`RefPK`),f=this.RequestVal(`RefPKVal`);if(u==`TS.Port.AdminGroup.Org`){if(e==`0`&&!window.confirm(`此模式会清空所有数据并进行导入，是否继续?`))return;if(e==`1`)try{let e=new i(`BP.WF.HttpHandler.GPMPage`);e.AddFile(this.UploadFile);let t=await e.DoMethodReturnString(`Template_SaveGroupIncByAppend`);return new n(s.Message,t)}catch(e){return new n(s.Message,e)}}let p=this.RequestVal(`ImpFuncUrl`);if(p){let t=new FormData;if(t.append(`file`,this.UploadFile),t.append(`EnsName`,u),t.append(`ImpWay`,e),t.append(`RefPK`,d),t.append(`RefPKVal`,f),p.startsWith(`http://`)||p.startsWith(`https://`)){let e=await c.default.post(p,t,{});if(e.status!=200){o.error(e.data);return}return new n(s.CloseAndReload,e.data||`导入成功`)}}let m=new i(`BP.WF.HttpHandler.WF_Comm_Sys`);m.AddFile(this.UploadFile),m.AddPara(`EnsName`,u),m.AddPara(`ImpWay`,e),m.AddPara(`RefPK`,d),m.AddPara(`RefPKVal`,f);let h=await m.DoMethodReturnJson(`ImpData_Done`);return new n(s.CloseAndReload,h?.Msg||`导入成功`)}Help0=`
  #### 清空方式
  - 首先删除现在的数据，把指定的模板的数据导入到数据库.
  - 执行之前需要慎重.
  `;Help1=`
  #### 更新方式导入
  - 在现有的数据基础上追加数据, 如果有主键系统将会更新. 没有主键系统将会自动生成.
  `;Help2=`
  #### 追加方式导入
  - 在现有的数据基础上追加数据, 如果有主键系统将会更新. 没有主键系统将会自动生成.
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
  `};export{l as GPN_ImpTSEntity};