import{Tl as e,wl as t}from"./wf-app-BffwM3uj.js";import{Sj as n,VA as r,aM as i,kA as a,nM as o,tM as s,xM as c,xj as l,yh as u}from"./mobile-app-B7PGQM-Z.js";var d=class extends n{constructor(){super(`GPN_MethodField`),this.ForEntityClassID=`TS.CCBill.MethodFuncPara`}Init(){this.PageTitle=`新建参数`,this.ForEntityClassID=`TS.CCBill.MethodFuncPara`,this.AddGroup(`Nurel`,`参数`),this.TextBox2_NameNo(`String`,`文本`,this.HelpString,`Str`,`字段名`,`中文名`,``),this.TextBox2_NameNo(`Int`,`整数`,this.HelpInt,`Int`,`字段名`,`中文名`,``),this.TextBox2_NameNo(`Number`,`数值`,this.HelpNumber,`Num`,`字段名`,`中文名`,``),this.TextBox2_NameNo(`JE`,`金额`,this.HelpJE,`JE`,`字段名`,`中文名`,``),this.TextBox2_NameNo(`Time`,`日期时间`,this.HelpTime,`DT`,`字段名`,`中文名`,``),this.TextBox2_NameNo(`DT`,`日期`,this.HelpDT,`DT`,`字段名`,`中文名`,``),this.TextBox2_NameNo(`Boolean`,`开关`,this.HelpBoolean,`Is`,`字段名`,`中文名`,``),this.AddGroup(`Enum`,`枚举字段`);let e=o.SQLEnumMain;this.SelectItemsByList(`SelectedEnum`,`新建枚举字段`,t.SelectedEnum,!1,e),this.TextBox1_Name(`SelectedEnum.Name`,`输入字段ID`,this.HelpEnumDDL,`字段ID`,()=>this.RequestVal(`tb1`,`SelectedEnum`),`英文字母或者下划线开头.`),this.AddFunction(`AdminEnum`,`枚举库维护`,this.AdminEnum),this.AddGroup(`FK`,`外键字段`),this.SelectItemsByList(`SelectedDict`,`新建外键字段`,this.HelpEnumDDL,!1,o.SQLSFTable),this.TextBox1_Name(`SelectedDict.Name`,`输入字段ID`,this.HelpEnumDDL,`字段ID`,()=>this.RequestVal(`tb1`,`SelectedDict`),`英文字母或者下划线开头.`),this.AddFunction(`AdminDict`,`外键库维护`,this.AdminDict)}AdminEnum(){return new l(i.GoToUrl,`/@/WF/Comm/Search.vue?EnName=TS.FrmUI.SysEnumMain`)}AdminDict(){return new l(i.GoToUrl,`/@/WF/Comm/Search.vue?EnName=TS.FrmUI.SFTable`)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(t,n,o,d,f){let p=this.RefPKVal;if(t===`String`||t===`Int`||t===`Number`||t===`DT`||t===`Boolean`||t===`JE`||t===`Time`){let e=new a;if(e.MyPK=p+`_`+d,e.FK_MapData=p,e.GroupID=0,e.KeyOfEn=d,await e.IsExits()==1)return new l(i.Error,`字段已经存在`);e.KeyOfEn=d,e.Name=o;let n=``;return t===`String`&&(e.MyDataType=s.AppString,e.MaxLen=50,n=`TS.FrmUI.MapAttrString`,e.SetPara(`EnName`,n),await e.Insert()),t===`Int`&&(e.MyDataType=s.AppInt,n=`TS.FrmUI.MapAttrNum`,e.SetPara(`EnName`,n),await e.Insert()),t===`Number`&&(e.MyDataType=s.AppFloat,n=`TS.FrmUI.MapAttrNum`,e.SetPara(`EnName`,n),await e.Insert()),t===`JE`&&(e.MyDataType=s.AppMoney,n=`TS.FrmUI.MapAttrNum`,e.SetPara(`EnName`,n),await e.Insert()),t===`DT`&&(e.MyDataType=s.AppDate,e.IsSupperText=`0`,n=`TS.FrmUI.MapAttrDT`,e.SetPara(`EnName`,n),await e.Insert()),t===`Time`&&(e.MyDataType=s.AppDateTime,e.IsSupperText=`1`,n=`TS.FrmUI.MapAttrDT`,e.SetPara(`EnName`,n),await e.Insert()),t===`Boolean`&&(e.MyDataType=s.AppBoolean,n=`TS.FrmUI.MapAttrBoolean`,e.SetPara(`EnName`,n),await e.Insert()),new l(i.Message,`创建成功`)}if(t===`SelectedEnum.Name`){if(!o)return new l(i.DoNothing);let t=this.RequestVal(`tb1`,`SelectedEnum`),n=this.RequestVal(`tb2`,`SelectedEnum`),r=new e(t);r.No=t,await r.Retrieve(),r.EnumKey===``&&(r.EnumKey=t);let s=new a;return s.MyPK=p+`_`+o,await s.IsExits()==1?new l(i.Error,`字段在表单已经存在`+o):(s.GroupID=0,s.Name=n,s.KeyOfEn=o,s.FK_MapData=p,s.UIVisible=1,s.UIIsEnable=1,s.LGType=1,s.MyDataType=r.EnumType===0?2:1,s.SetPara(`RBShowModel`,3),s.UIContralType=1,s.UIBindKey=r.EnumKey,s.DefVal=0,s.SetPara(`EnName`,`TS.FrmUI.MapAttrEnum`),await s.Insert(),new l(i.Message,`创建成功`))}if(t===`SelectedDict.Name`){if(!o)return new l(i.DoNothing);let e=this.RequestVal(`tb1`,`SelectedDict`),t=new r(e);t.No=e,await t.Retrieve();let n=new a;if(n.MyPK=p+`_`+o,await n.IsExits()==1)return new l(i.Error,`字段在表单已经存在`+o);n.Name=t.Name,n.KeyOfEn=o,n.FK_MapData=p,n.GroupID=0,n.UIVisible=1,n.UIIsEnable=1,n.LGType=0,n.MyDataType=1,n.UIContralType=c.DDL,n.UIBindKey=t.No,n.SetPara(`SrcType`,t.DBSrcType),await n.Insert(),n.UIVisible=0,n.UIContralType=c.TB,n.MyPK=p+`_`+o+`T`,n.KeyOfEn=o+`T`,await n.Insert();let s=`/@/WF/Comm/En.vue?EnName=TS.FrmUI.MapAttrSFSQL&PKVal=`+n.MyPK;return new l(i.GoToUrl,s)}if(t===`AthField`){let e=new a;if(e.FK_MapData=p,e.MyPK=p+`_`+d,e.KeyOfEn=d,e.Name=o,e.GroupID=0,await e.IsExits()==1)return new l(i.Error,`附件ID[`+e.MyPK+`]已存在`);let t=new u;return t.MyPK=e.MyPK,await t.RetrieveFromDBSources()==0&&(t.FK_MapData=p,t.NoOfObj=d,t.Name=o,t.IsDtlAth=1,e.UploadType=1,await t.Insert()),e.UIContralType=c.AthShow,e.SetPara(`EnName`,`TS.FrmUI.FrmAttachmentExt`),await e.Insert(),new l(i.Message,`创建成功`)}}async InitDDL(e,t,n){let o=this.RequestVal(`FrmID`);if(!e)return new l(i.DoNothing);let s=new r(n);s.No=n,await s.Retrieve();let u=new a;if(u.MyPK=o+`_`+e,await u.IsExits()==1)return new l(i.Error,`字段在表单已经存在`+e);t?u.Name=t:u.Name=s.Name,u.KeyOfEn=e,u.FK_MapData=o,u.UIVisible=1,u.UIIsEnable=1,u.LGType=0,u.MyDataType=1,u.UIContralType=c.DDL,u.UIBindKey=s.No,u.SetPara(`SrcType`,s.DBSrcType),await u.Insert(),u.UIVisible=0,u.MyPK=o+`_`+e+`T`,u.KeyOfEn=e+`T`,u.UIContralType=c.TB,await u.Insert();let d=`/@/WF/Comm/En.vue?EnName=TS.FrmUI.MapAttrSFSQL&PKVal=`+u.MyPK;return new l(i.GoToUrl,d)}HelpString=`
  #### 帮助
   - 文本类型的字段.
   - 比如:姓名、编号、地址、电话、邮件.
  `;HelpInt=`
  #### 帮助
   - 整数类型数据.
  `;HelpNumber=`
  #### 帮助
  - 数值类型数据.
  `;HelpEnumDDL=`
    #### 帮助
    - 枚举类型数据: 枚举值,枚举标签; 
    `;HelpEnumNew=`
        #### 帮助
        - 填写格式: 枚举值,枚举标签; 
        - 例如: ty,团员;dy=党员;qz,群众;
        - 系统解析为: ty是团员, dy是党员, qz是群众.
      
        #### 数据存储.
        - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
        - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
        - abc字段存储的是标记, abcT存储的是标签.
        `;Blank=`
  #### 帮助
  - 空白的字段: 用于加载表单的时候，他的数据源是通过，由参数的字典获得的.
  - 比如：表单里由，片区、省份、地市、区县四个下拉框字段. 当表单加载的时候，在没有确定片区其他的三个字段都无法确定值。
  - 省份、地区、区县就需要绑定空白数据源外键.
  - 使用级联关系，把其他的字段数据实现数据级联查询.
  `;HelpBoolean=`
    #### 帮助
    - 填写格式:开关类型数据.
    `;HelpJE=`
  #### 帮助
  - 金额类型数据; 
  `;HelpTime=`
  #### 帮助
  - 时间类型数据.
  `;HelpDT=`
  #### 帮助
  - 日期类型数据; 
  `;FieldAth=`
  #### 帮助
  - 字段附件，附件以字段名的形式在页面中显示; 
  #### 图例
  ![输入图片说明](./resource/WF/Admin/FrmLogic/SFTable/Img/Ath1.png "屏幕截图.png") 
  #### 数据存储
  - 附件的默认保存在web服务器上。
  - 可以保存到ftp服务器上, ftp的服务器的连接配置在全局的配置文件中。
  - 如果需要保存到数据库，就需要考虑数据库的存储与备份的问题，文件将会存储在 Sys_FrmAttachmentDB 表中。
 
    `};export{d as GPN_MethodField};