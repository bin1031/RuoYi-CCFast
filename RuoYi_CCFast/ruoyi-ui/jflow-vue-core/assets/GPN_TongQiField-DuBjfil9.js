var A=Object.defineProperty;var U=(T,I,t)=>I in T?A(T,I,{enumerable:!0,configurable:!0,writable:!0,value:t}):T[I]=t;var l=(T,I,t)=>U(T,typeof I!="symbol"?I+"":I,t);var w=(T,I,t)=>new Promise((S,i)=>{var m=n=>{try{s(t.next(n))}catch(y){i(y)}},M=n=>{try{s(t.throw(n))}catch(y){i(y)}},s=n=>n.done?S(n.value):Promise.resolve(n.value).then(m,M);s((t=t.apply(T,I)).next())});import{X as P,y as x,G as u,k as p,cO as B,bj as D,p as E,ay as d,aB as f}from"./entry/index-D1KiW6Ye-1772173619516.js";import{GPN_NewDDL as N}from"./GPN_NewDDL-QvMSLXiI.js";import{SysEnumMain as K}from"./SysEnumMain-DmWjZSJe.js";import{FrmAttachment as _}from"./FrmAttachment-BZKq_RtW.js";import{GroupFields as G}from"./GroupField-CtnAntNI.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./SysEnum-COPXk5Gf.js";import"./EntityOID-DrWiFFKy.js";import"./MapData-LaKCjg3t.js";import"./EnumLab-CsLi93T0.js";class W extends P{constructor(){super("GPN_TongQiField");l(this,"HelpString",`
#### 文本类型字段
- **功能说明**: 创建文本类型的字段，用于存储字符串数据
- **适用场景**: 
  - 姓名、编号、地址、电话、邮件等文本信息
  - 任何需要输入文本的场景
- **注意事项**: 
  - 可以设置最大长度限制
  - 可以设置是否必填
  - 可以设置默认值
`);l(this,"HelpInt",`
#### 整数类型字段
- **功能说明**: 创建整数类型的字段，用于存储整数值
- **适用场景**: 
  - 年龄、数量、次数等整数数据
  - 任何需要输入整数的场景
- **注意事项**: 
  - 只能输入整数，不能输入小数
  - 可以设置最大值和最小值
  - 可以设置默认值
`);l(this,"HelpNumber",`
#### 数值类型字段
- **功能说明**: 创建数值类型的字段，用于存储浮点数
- **适用场景**: 
  - 价格、重量、长度等需要小数的数据
  - 任何需要输入数值的场景
- **注意事项**: 
  - 可以输入整数和小数
  - 可以设置小数位数
  - 可以设置最大值和最小值
`);l(this,"HelpEnumDDL",`
#### 枚举下拉框
- **功能说明**: 创建枚举类型的下拉框字段
- **数据格式**: 枚举值,枚举标签
- **示例**: 
  - 格式：0,团员;1,党员;2,群众
  - 系统会解析为下拉选项
- **注意事项**: 
  - 枚举值可以是整数或字符串
  - 枚举标签是显示给用户看的文本
`);l(this,"HelpEnumNew",`
#### 新建枚举字段
- **功能说明**: 创建枚举类型的字段
- **填写格式**: 
  - 格式：枚举值,枚举标签
  - 示例：ty,团员;dy,党员;qz,群众
  - 系统解析：ty=团员，dy=党员，qz=群众
- **数据存储**: 
  - String类型的枚举也称为标记枚举
  - 字母存储在一个列，标签存储在另一个列
  - 在表单里字段是abc，系统会自动创建一个影子字段abcT
  - abc字段存储的是标记（如ty、dy、qz）
  - abcT字段存储的是标签（如团员、党员、群众）
- **注意事项**: 
  - 枚举值必须唯一
  - 枚举标签用于界面显示
`);l(this,"Blank",`
  #### 帮助
  - 空白的字段: 用于加载表单的时候，他的数据源是通过，由参数的字典获得的.
  - 比如：表单里由，片区、省份、地市、区县四个下拉框字段. 当表单加载的时候，在没有确定片区其他的三个字段都无法确定值。
  - 省份、地区、区县就需要绑定空白数据源外键.
  - 使用级联关系，把其他的字段数据实现数据级联查询.
  `);l(this,"HelpBoolean",`
#### 开关类型字段
- **功能说明**: 创建布尔类型的字段，用于开关、是否等场景
- **数据格式**: 开关类型数据，值为true或false
- **适用场景**: 
  - 是否启用、是否通过、是否同意等
  - 任何需要是/否选择的场景
- **注意事项**: 
  - 字段值只能是true或false
  - 界面显示为开关控件
`);l(this,"HelpJE",`
#### 金额类型字段
- **功能说明**: 创建金额类型的字段，用于存储货币金额
- **适用场景**: 
  - 价格、费用、工资等金额数据
  - 任何需要输入金额的场景
- **注意事项**: 
  - 可以设置小数位数（通常为2位）
  - 可以设置货币符号
  - 可以设置最大值和最小值
`);l(this,"HelpTime",`
#### 日期时间类型字段
- **功能说明**: 创建日期时间类型的字段，用于存储日期和时间
- **适用场景**: 
  - 创建时间、更新时间、操作时间等
  - 任何需要精确到时分秒的场景
- **注意事项**: 
  - 格式：YYYY-MM-DD HH:mm:ss
  - 可以设置默认值为当前时间
  - 可以设置日期范围限制
`);l(this,"HelpDT",`
#### 日期类型字段
- **功能说明**: 创建日期类型的字段，用于存储日期
- **适用场景**: 
  - 生日、入职日期、截止日期等
  - 任何只需要日期不需要时间的场景
- **注意事项**: 
  - 格式：YYYY-MM-DD
  - 可以设置默认值为当前日期
  - 可以设置日期范围限制
`);l(this,"FieldAth",`
  #### 帮助
  - 字段附件，附件以字段名的形式在页面中显示; 
  #### 图例
  ![输入图片说明](./resource/WF/Admin/FrmLogic/SFTable/Img/Ath1.png "屏幕截图.png") 
  #### 数据存储
  - 附件的默认保存在web服务器上。
  - 可以保存到ftp服务器上, ftp的服务器的连接配置在全局的配置文件中。
  - 如果需要保存到数据库，就需要考虑数据库的存储与备份的问题，文件将会存储在 Sys_FrmAttachmentDB 表中。
 
    `);this.PageTitle="同期字段",this.ForEntityClassID=""}Init(){this.AddGroup("Nurel","基本字段"),this.TextBox2_NameNo("String","文本字段",this.HelpString,"","字段名","中文名",""),this.AddIcon("iconfont icon-fuwenbenkuang","String"),this.TextBox2_NameNo("Int","整数",this.HelpInt,"","字段名","中文名",""),this.AddIcon("iconfont icon-zhengshu","Int"),this.TextBox2_NameNo("Number","数值",this.HelpNumber,"","字段名","中文名",""),this.AddIcon("iconfont icon-ziduanleixing-zhengshu","Number"),this.TextBox2_NameNo("JE","金额",this.HelpJE,"","字段名","中文名",""),this.AddIcon("iconfont icon-yifabupiaoju-renminbi-xi","JE"),this.TextBox2_NameNo("Time","日期时间",this.HelpTime,"","字段名","中文名",""),this.AddIcon("iconfont icon-shijian1","Time"),this.TextBox2_NameNo("DT","日期",this.HelpDT,"","字段名","中文名",""),this.AddIcon("iconfont icon-riqiqishu","DT"),this.TextBox2_NameNo("Boolean","开关",this.HelpBoolean,"","字段名","中文名",""),this.AddIcon("iconfont icon-fuxuankuang","Boolean"),this.AddGroup("Enum","枚举字段");const t=x.SQLEnumMain;this.SelectItemsByList("SelectedEnum","新建枚举字段",N.SelectedEnum,!1,t),this.TextBox1_Name("SelectedEnum.FieldName","输入字段ID",N.SelectedEnumFieldNameHelp,"字段ID",()=>this.RequestVal("tb1","SelectedEnum"),"英文字母或者下划线开头.")}AdminEnum(){const t="/@/WF/Comm/Search.vue?EnName=TS.FrmUI.SysEnumMain";return new u(p.GoToUrl,t)}AdminDict(){const t="/@/WF/Comm/Search.vue?EnName=TS.FrmUI.SFTable";return new u(p.GoToUrl,t)}GenerSorts(){return w(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,S,i,m,M){return w(this,null,function*(){const s=this.RequestVal("FrmID"),n=new G;yield n.Retrieve("FrmID",s,"Idx");const y=n.filter(e=>e.CtrlType===null||e.CtrlType===""||e.CtrlType==="Attr"),h=y.length===0?0:y[0].OID;if(t=="Blank")return yield B.Init_Blank(),this.InitDDL(m,i,"Blank");if(t==="String"||t==="Int"||t==="Number"||t==="DT"||t==="Boolean"||t==="JE"||t==="Time"){const e=new D;if(e.MyPK=s+"_"+m,e.FK_MapData=s,e.GroupID=h,e.KeyOfEn=m,(yield e.IsExits())==!0)return new u(p.Error,"字段已经存在");e.KeyOfEn=m,e.Name=i;let a="";return t==="String"&&(e.MyDataType=E.AppString,e.MaxLen=50,a="TS.FrmUI.MapAttrString",e.SetPara("EnName",a),yield e.Insert()),t==="Int"&&(e.MyDataType=E.AppInt,a="TS.FrmUI.MapAttrNum",e.SetPara("EnName",a),yield e.Insert()),t==="Number"&&(e.MyDataType=E.AppFloat,a="TS.FrmUI.MapAttrNum",e.SetPara("EnName",a),yield e.Insert()),t==="JE"&&(e.MyDataType=E.AppMoney,a="TS.FrmUI.MapAttrNum",e.SetPara("EnName",a),yield e.Insert()),t==="DT"&&(e.MyDataType=E.AppDate,e.IsSupperText="0",a="TS.FrmUI.MapAttrDT",e.SetPara("EnName",a),yield e.Insert()),t==="Time"&&(e.MyDataType=E.AppDateTime,e.IsSupperText="1",a="TS.FrmUI.MapAttrDT",e.SetPara("EnName",a),yield e.Insert()),t==="Boolean"&&(e.MyDataType=E.AppBoolean,a="TS.FrmUI.MapAttrBoolean",e.SetPara("EnName",a),yield e.Insert()),new u(p.Message,"创建成功")}if(t==="SelectedEnum.FieldName"){if(!i)return;const a=this.RequestVal("tb1","SelectedEnum"),c=this.RequestVal("tb2","SelectedEnum"),r=new K(a);r.No=a,yield r.Retrieve(),r.EnumKey===""&&(r.EnumKey=i);const o=new D;if(o.MyPK=s+"_"+i,(yield o.IsExits())==!0)return new u(p.Error,"字段在表单已经存在"+i);o.GroupID=h,o.Name=c,o.KeyOfEn=i,o.FK_MapData=s,o.UIVisible=1,o.UIIsEnable=1,o.LGType=1,o.MyDataType=r.EnumType===0?2:1,o.SetPara("RBShowModel",3),o.UIContralType=1,o.UIBindKey=r.EnumKey,yield o.Insert();const F="/@/WF/Comm/En.vue?EnName=TS.FrmUI.MapAttrEnum&PKVal="+o.MyPK;return new u(p.GoToUrl,F)}if(t==="SelectedDict.Name"){if(!i)return;const a=this.RequestVal("tb1","SelectedDict"),c=new d(a);c.No=a,yield c.Retrieve();const r=new D;if(r.MyPK=s+"_"+i,(yield r.IsExits())==!0)return new u(p.Error,"字段在表单已经存在"+i);r.Name=c.Name,r.KeyOfEn=i,r.FK_MapData=s,r.GroupID=h,r.UIVisible=1,r.UIIsEnable=1,r.LGType=0,r.MyDataType=1,r.UIContralType=f.DDL,r.UIBindKey=c.No,r.SetPara("SrcType",c.DBSrcType),yield r.Insert(),r.UIVisible=0,r.UIContralType=f.TB,r.MyPK=s+"_"+i+"T",r.KeyOfEn=i+"T",yield r.Insert();const o="/@/WF/Comm/En.vue?EnName=TS.FrmUI.MapAttrSFSQL&PKVal="+r.MyPK;return new u(p.GoToUrl,o)}if(t==="AthField"){const e=new D;if(e.FK_MapData=s,e.MyPK=s+"_"+m,e.KeyOfEn=m,e.Name=i,e.GroupID=h,(yield e.IsExits())==!0)return new u(p.Error,"附件ID["+e.MyPK+"]已存在");const a=new _;a.MyPK=e.MyPK,(yield e.IsExits())==!1&&(a.FK_MapData=s,a.NoOfObj=m,a.Name=i,a.IsDtlAth=1,e.UploadType=1,yield a.Insert()),e.UIContralType=f.AthShow,e.SetPara("EnName","TS.FrmUI.FrmAttachmentExt"),yield e.Insert()}})}InitDDL(t,S,i){return w(this,null,function*(){const m=this.RequestVal("FrmID");if(!t)return;const s=new d(i);s.No=i,yield s.Retrieve();const n=new D;if(n.MyPK=m+"_"+t,(yield n.IsExits())==!0)return new u(p.Error,"字段在表单已经存在"+t);S?n.Name=S:n.Name=s.Name,n.KeyOfEn=t,n.FK_MapData=m,n.UIVisible=1,n.UIIsEnable=1,n.LGType=0,n.MyDataType=1,n.UIContralType=f.DDL,n.UIBindKey=s.No,n.SetPara("SrcType",s.DBSrcType),yield n.Insert(),n.UIVisible=0,n.MyPK=m+"_"+t+"T",n.KeyOfEn=t+"T",n.UIContralType=f.TB,yield n.Insert();const y="/@/WF/Comm/En.vue?EnName=TS.FrmUI.MapAttrSFSQL&PKVal="+n.MyPK;return new u(p.GoToUrl,y)})}}export{W as GPN_TongQiField};
