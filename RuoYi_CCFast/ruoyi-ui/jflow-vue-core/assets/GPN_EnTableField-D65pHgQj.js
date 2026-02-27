var w=Object.defineProperty;var F=(I,T,t)=>T in I?w(I,T,{enumerable:!0,configurable:!0,writable:!0,value:t}):I[T]=t;var o=(I,T,t)=>F(I,typeof T!="symbol"?T+"":T,t);var c=(I,T,t)=>new Promise((E,r)=>{var m=e=>{try{i(t.next(e))}catch(a){r(a)}},f=e=>{try{i(t.throw(e))}catch(a){r(a)}},i=e=>e.done?E(e.value):Promise.resolve(e.value).then(m,f);i((t=t.apply(I,T)).next())});import{X as h,y as N,G as l,k as p,bj as S,p as u,ay as M,aB as D}from"./entry/index-D1KiW6Ye-1772173619516.js";import{FrmAttachment as A}from"./FrmAttachment-BZKq_RtW.js";import{GPN_NewDDL as U}from"./GPN_NewDDL-QvMSLXiI.js";import{SysEnumMain as d}from"./SysEnumMain-DmWjZSJe.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./SysEnum-COPXk5Gf.js";class O extends h{constructor(){super("GPN_EnTableField");o(this,"HelpString",`
#### 文本字段
- **功能**：创建一个字符串类型字段（短文本/长文本的基础类型）。
- **常见场景**：姓名、编号、地址、电话、邮件、备注等。
- **默认长度**：向导默认按常用长度创建，后续可在字段属性中调整最大长度/输入样式。
`);o(this,"HelpInt",`
#### 整数字段
- **功能**：创建整数类型字段。
- **常见场景**：数量、天数、序号、年龄、评分（整数）等。
`);o(this,"HelpNumber",`
#### 数值字段
- **功能**：创建浮点数类型字段。
- **常见场景**：重量、长度、系数、比例、天数（小数）等。
`);o(this,"HelpEnumDDL",`
#### 外键字段（下拉框）
- **功能**：创建一个下拉框字段，选项来源于“外键库（SFTable）”中的字典表。
- **数据存储**：
  - **主字段**：存储编号（No）
  - **影子字段**：系统自动创建 字段ID + T（隐藏），用于存储名称（Name），便于显示与查询
- **适用场景**：部门、岗位、城市、客户、物料等“编号-名称”型基础数据选择。
`);o(this,"HelpEnumNew",`
        #### 帮助
        - 填写格式: 枚举值,枚举标签; 
        - 例如: ty,团员;dy=党员;qz,群众;
        - 系统解析为: ty是团员, dy是党员, qz是群众.
      
        #### 数据存储.
        - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
        - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
        - abc字段存储的是标记, abcT存储的是标签.
        `);o(this,"Blank",`
  #### 帮助
  - 空白的字段: 用于加载表单的时候，他的数据源是通过，由参数的字典获得的.
  - 比如：表单里由，片区、省份、地市、区县四个下拉框字段. 当表单加载的时候，在没有确定片区其他的三个字段都无法确定值。
  - 省份、地区、区县就需要绑定空白数据源外键.
  - 使用级联关系，把其他的字段数据实现数据级联查询.
  `);o(this,"HelpBoolean",`
#### 开关字段
- **功能**：创建布尔类型字段（是/否）。
- **常见场景**：是否启用、是否加急、是否开票等。
`);o(this,"HelpJE",`
#### 金额字段
- **功能**：创建金额类型字段。
- **常见场景**：报销金额、合同金额、单价、总价等。
`);o(this,"HelpTime",`
#### 日期时间字段
- **功能**：创建日期时间字段（精确到时分秒）。
- **常见场景**：提交时间、签收时间、开始时间、结束时间等。
`);o(this,"HelpDT",`
#### 日期字段
- **功能**：创建日期字段（不含时间）。
- **常见场景**：生日、到期日、请假日期、入职日期等。
`);o(this,"FieldAth",`
  #### 帮助
  - 字段附件，附件以字段名的形式在页面中显示; 
  #### 图例
  ![输入图片说明](./resource/WF/Admin/FrmLogic/SFTable/Img/Ath1.png "屏幕截图.png") 
  #### 数据存储
  - 附件的默认保存在web服务器上。
  - 可以保存到ftp服务器上, ftp的服务器的连接配置在全局的配置文件中。
  - 如果需要保存到数据库，就需要考虑数据库的存储与备份的问题，文件将会存储在 Sys_FrmAttachmentDB 表中。
 
    `);this.ForEntityClassID="TS.FrmUI.EnTableMapAttr"}Init(){this.PageTitle="新建参数",this.ForEntityClassID="TS.FrmUI.EnTableMapAttr",this.AddGroup("Nurel","参数"),this.TextBox2_NameNo("String","文本",this.HelpString,"Str","字段名","中文名",""),this.TextBox2_NameNo("Int","整数",this.HelpInt,"Int","字段名","中文名",""),this.TextBox2_NameNo("Number","数值",this.HelpNumber,"Num","字段名","中文名",""),this.TextBox2_NameNo("JE","金额",this.HelpJE,"JE","字段名","中文名",""),this.TextBox2_NameNo("Time","日期时间",this.HelpTime,"DT","字段名","中文名",""),this.TextBox2_NameNo("DT","日期",this.HelpDT,"DT","字段名","中文名",""),this.TextBox2_NameNo("Boolean","开关",this.HelpBoolean,"Is","字段名","中文名",""),this.AddGroup("Enum","枚举字段");const t=N.SQLEnumMain;this.SelectItemsByList("SelectedEnum","新建枚举字段",U.SelectedEnum,!1,t),this.AddFunction("AdminEnum","枚举库维护",this.AdminEnum),this.AddGroup("FK","外键字段"),this.SelectItemsByList("SelectedDict","新建外键字段",this.HelpEnumDDL,!1,N.SQLSFTable),this.TextBox1_Name("SelectedDict.Name","输入字段ID",this.HelpEnumDDL,"字段ID",()=>this.RequestVal("tb1","SelectedDict"),"英文字母或者下划线开头."),this.AddFunction("AdminDict","外键库维护",this.AdminDict)}AdminEnum(){const t="/@/WF/Comm/Search.vue?EnName=TS.FrmUI.SysEnumMain";return new l(p.GoToUrl,t)}AdminDict(){const t="/@/WF/Comm/Search.vue?EnName=TS.FrmUI.SFTable";return new l(p.GoToUrl,t)}GenerSorts(){return c(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,E,r,m,f){return c(this,null,function*(){const i=this.RefPKVal;if(t==="String"||t==="Int"||t==="Number"||t==="DT"||t==="Boolean"||t==="JE"||t==="Time"){const e=new S;if(e.MyPK=i+"_"+m,e.FK_MapData=i,e.GroupID=0,e.KeyOfEn=m,(yield e.IsExits())==!0)return new l(p.Error,"字段已经存在");e.KeyOfEn=m,e.Name=r;let a="";return t==="String"&&(e.MyDataType=u.AppString,e.MaxLen=50,a="TS.FrmUI.MapAttrString",e.SetPara("EnName",a),yield e.Insert()),t==="Int"&&(e.MyDataType=u.AppInt,a="TS.FrmUI.MapAttrNum",e.SetPara("EnName",a),yield e.Insert()),t==="Number"&&(e.MyDataType=u.AppFloat,a="TS.FrmUI.MapAttrNum",e.SetPara("EnName",a),yield e.Insert()),t==="JE"&&(e.MyDataType=u.AppMoney,a="TS.FrmUI.MapAttrNum",e.SetPara("EnName",a),yield e.Insert()),t==="DT"&&(e.MyDataType=u.AppDate,e.IsSupperText="0",a="TS.FrmUI.MapAttrDT",e.SetPara("EnName",a),yield e.Insert()),t==="Time"&&(e.MyDataType=u.AppDateTime,e.IsSupperText="1",a="TS.FrmUI.MapAttrDT",e.SetPara("EnName",a),yield e.Insert()),t==="Boolean"&&(e.MyDataType=u.AppBoolean,a="TS.FrmUI.MapAttrBoolean",e.SetPara("EnName",a),yield e.Insert()),new l(p.Message,"创建成功")}if(t==="SelectedEnum"){if(!r)return;const a=r,y=m,n=new d(a);n.No=a,yield n.Retrieve(),n.EnumKey===""&&(n.EnumKey=r);const s=new S;return s.MyPK=i+"_"+r,(yield s.IsExits())==!0?new l(p.Error,"字段在表单已经存在"+r):(s.GroupID=0,s.Name=y,s.KeyOfEn=r,s.FK_MapData=i,s.UIVisible=1,s.UIIsEnable=1,s.LGType=1,s.MyDataType=n.EnumType===0?2:1,s.SetPara("RBShowModel",3),s.UIContralType=1,s.UIBindKey=n.EnumKey,s.DefVal=0,s.SetPara("EnName","TS.FrmUI.MapAttrEnum"),yield s.Insert(),new l(p.Message,"创建成功"))}if(t==="SelectedDict.Name"){if(!r)return;const a=this.RequestVal("tb1","SelectedDict"),y=new M(a);y.No=a,yield y.Retrieve();const n=new S;if(n.MyPK=i+"_"+r,(yield n.IsExits())==!0)return new l(p.Error,"字段在表单已经存在"+r);n.Name=y.Name,n.KeyOfEn=r,n.FK_MapData=i,n.GroupID=0,n.UIVisible=1,n.UIIsEnable=1,n.LGType=0,n.MyDataType=1,n.UIContralType=D.DDL,n.UIBindKey=y.No,n.SetPara("SrcType",y.DBSrcType),yield n.Insert(),n.UIVisible=0,n.UIContralType=D.TB,n.MyPK=i+"_"+r+"T",n.KeyOfEn=r+"T",yield n.Insert();const s="/@/WF/Comm/En.vue?EnName=TS.FrmUI.MapAttrSFSQL&PKVal="+n.MyPK;return new l(p.GoToUrl,s)}if(t==="AthField"){const e=new S;if(e.FK_MapData=i,e.MyPK=i+"_"+m,e.KeyOfEn=m,e.Name=r,e.GroupID=0,(yield e.IsExits())==!0)return new l(p.Error,"附件ID["+e.MyPK+"]已存在");const a=new A;a.MyPK=e.MyPK,(yield e.IsExits())==!1&&(a.FK_MapData=i,a.NoOfObj=m,a.Name=r,a.IsDtlAth=1,e.UploadType=1,yield a.Insert()),e.UIContralType=D.AthShow,e.SetPara("EnName","TS.FrmUI.FrmAttachmentExt"),yield e.Insert()}})}InitDDL(t,E,r){return c(this,null,function*(){const m=this.RequestVal("FrmID");if(!t)return;const i=new M(r);i.No=r,yield i.Retrieve();const e=new S;if(e.MyPK=m+"_"+t,(yield e.IsExits())==!0)return new l(p.Error,"字段在表单已经存在"+t);E?e.Name=E:e.Name=i.Name,e.KeyOfEn=t,e.FK_MapData=m,e.UIVisible=1,e.UIIsEnable=1,e.LGType=0,e.MyDataType=1,e.UIContralType=D.DDL,e.UIBindKey=i.No,e.SetPara("SrcType",i.DBSrcType),yield e.Insert(),e.UIVisible=0,e.MyPK=m+"_"+t+"T",e.KeyOfEn=t+"T",e.UIContralType=D.TB,yield e.Insert();const a="/@/WF/Comm/En.vue?EnName=TS.FrmUI.MapAttrSFSQL&PKVal="+e.MyPK;return new l(p.GoToUrl,a)})}}export{O as GPN_EnTableField};
