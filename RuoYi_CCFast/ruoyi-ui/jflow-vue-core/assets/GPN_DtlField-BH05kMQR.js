var P=Object.defineProperty;var O=(u,c,t)=>c in u?P(u,c,{enumerable:!0,configurable:!0,writable:!0,value:t}):u[c]=t;var y=(u,c,t)=>O(u,typeof c!="symbol"?c+"":c,t);var M=(u,c,t)=>new Promise((S,s)=>{var I=i=>{try{n(t.next(i))}catch(T){s(T)}},K=i=>{try{n(t.throw(i))}catch(T){s(T)}},n=i=>i.done?S(i.value):Promise.resolve(i.value).then(I,K);n((t=t.apply(u,c)).next())});import{X as U,y as w,G as l,k as p,cO as _,D as B,bj as d,p as m,aB as f,ay as x}from"./entry/index-D1KiW6Ye-1772173619516.js";import{GPN_NewDDL as F}from"./GPN_NewDDL-QvMSLXiI.js";import{SysEnumMain as v}from"./SysEnumMain-DmWjZSJe.js";import{FrmAttachment as G}from"./FrmAttachment-BZKq_RtW.js";import{GroupFields as L}from"./GroupField-CtnAntNI.js";import{MapDtl as H}from"./MapDtl-Cv0K0k9Z.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./SysEnum-COPXk5Gf.js";import"./EntityOID-DrWiFFKy.js";import"./MapData-LaKCjg3t.js";import"./EnumLab-CsLi93T0.js";class Z extends U{constructor(){super("GPN_DtlField");y(this,"HelpString",`
#### 文本类型字段
- **功能说明**: 创建文本类型的字段，用于存储字符串数据
- **适用场景**: 
  - 姓名、编号、地址、电话、邮件等文本信息
  - 任何需要输入文本的场景
- **注意事项**: 
  - 可以设置最大长度限制
  - 可以设置是否必填
  - 可以设置默认值
`);y(this,"HelpInt",`
#### 整数类型字段
- **功能说明**: 创建整数类型的字段，用于存储整数值
- **适用场景**: 
  - 年龄、数量、次数等整数数据
  - 任何需要输入整数的场景
- **注意事项**: 
  - 只能输入整数，不能输入小数
  - 可以设置最大值和最小值
  - 可以设置默认值
`);y(this,"HelpNumber",`
#### 数值类型字段
- **功能说明**: 创建数值类型的字段，用于存储浮点数
- **适用场景**: 
  - 价格、重量、长度等需要小数的数据
  - 任何需要输入数值的场景
- **注意事项**: 
  - 可以输入整数和小数
  - 可以设置小数位数
  - 可以设置最大值和最小值
`);y(this,"HelpEnumDDL",`
#### 枚举下拉框
- **功能说明**: 创建枚举类型的下拉框字段
- **数据格式**: 枚举值,枚举标签
- **示例**: 
  - 格式：0,团员;1,党员;2,群众
  - 系统会解析为下拉选项
- **注意事项**: 
  - 枚举值可以是整数或字符串
  - 枚举标签是显示给用户看的文本
`);y(this,"HelpEnumNew",`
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
`);y(this,"Blank",`
#### 空白数据源
- **功能说明**: 创建空白数据源外键字段，用于级联查询场景
- **使用场景**: 
  - 当表单中有多个级联的下拉框字段时使用
  - 例如：片区、省份、地市、区县四个下拉框字段
- **工作原理**: 
  - 当表单加载时，如果上级字段未确定值，下级字段无法确定值
  - 下级字段需要绑定空白数据源外键
  - 通过级联关系，根据上级字段的值动态加载下级字段的数据
- **示例**: 
  - 表单中有片区、省份、地市、区县四个下拉框
  - 当表单加载时，如果没有确定片区，其他三个字段都无法确定值
  - 省份、地市、区县需要绑定空白数据源外键
  - 使用级联关系，实现数据的动态加载
`);y(this,"HelpBoolean",`
#### 开关类型字段
- **功能说明**: 创建布尔类型的字段，用于开关、是否等场景
- **数据格式**: 开关类型数据，值为true或false
- **适用场景**: 
  - 是否启用、是否通过、是否同意等
  - 任何需要是/否选择的场景
- **注意事项**: 
  - 字段值只能是true或false
  - 界面显示为开关控件
`);y(this,"HelpJE",`
#### 金额类型字段
- **功能说明**: 创建金额类型的字段，用于存储货币金额
- **适用场景**: 
  - 价格、费用、工资等金额数据
  - 任何需要输入金额的场景
- **注意事项**: 
  - 可以设置小数位数（通常为2位）
  - 可以设置货币符号
  - 可以设置最大值和最小值
`);y(this,"HelpTime",`
#### 日期时间类型字段
- **功能说明**: 创建日期时间类型的字段，用于存储日期和时间
- **适用场景**: 
  - 创建时间、更新时间、操作时间等
  - 任何需要精确到时分秒的场景
- **注意事项**: 
  - 格式：YYYY-MM-DD HH:mm:ss
  - 可以设置默认值为当前时间
  - 可以设置日期范围限制
`);y(this,"HelpDT",`
#### 日期类型字段
- **功能说明**: 创建日期类型的字段，用于存储日期
- **适用场景**: 
  - 生日、入职日期、截止日期等
  - 任何只需要日期不需要时间的场景
- **注意事项**: 
  - 格式：YYYY-MM-DD
  - 可以设置默认值为当前日期
  - 可以设置日期范围限制
`);y(this,"FieldAth",`
#### 附件组件
- **功能说明**: 在从表中创建附件上传组件
- **附件类型**: 
  - **字段附件**: 以字段形式显示的附件上传组件，支持多附件上传
  - **图片附件**: 专门用于图片上传的附件组件，支持图片预览
  - **写字板**: 手写签名组件，支持手写输入和保存
- **操作步骤**:
  1. 选择附件类型
  2. 输入附件ID（英文，用于数据库存储）
  3. 输入附件名称（中文，用于界面显示）
  4. 系统自动创建附件组件
- **数据存储**: 
  - 附件默认保存在Web服务器上
  - 可以配置保存到FTP服务器，FTP服务器连接配置在全局配置文件中
  - 如果需要保存到数据库，需要考虑数据库存储与备份，文件将存储在 Sys_FrmAttachmentDB 表中
- **图例**: 
  ![附件组件示例](./resource/WF/Admin/FrmLogic/SFTable/Img/Ath1.png "屏幕截图.png")
- **注意事项**: 
  - 附件ID必须唯一，不能与从表中其他字段重复
  - 附件大小限制由系统配置决定
  - 建议设置合理的附件存储策略
`)}Init(){this.PageTitle="新建从表字段",this.ForEntityClassID="",this.AddGroup("Nurel","基本字段"),this.TextBox2_NameNo("String","文本字段",this.HelpString,"","字段名","中文名",""),this.AddIcon("iconfont icon-fuwenbenkuang","String"),this.TextBox2_NameNo("Int","整数",this.HelpInt,"","字段名","中文名",""),this.AddIcon("iconfont icon-zhengshu","Int"),this.TextBox2_NameNo("Number","数值",this.HelpNumber,"","字段名","中文名",""),this.AddIcon("iconfont icon-ziduanleixing-zhengshu","Number"),this.TextBox2_NameNo("JE","金额",this.HelpJE,"","字段名","中文名",""),this.AddIcon("iconfont icon-yifabupiaoju-renminbi-xi","JE"),this.TextBox2_NameNo("Time","日期时间",this.HelpTime,"","字段名","中文名",""),this.AddIcon("iconfont icon-shijian1","Time"),this.TextBox2_NameNo("DT","日期",this.HelpDT,"","字段名","中文名",""),this.AddIcon("iconfont icon-riqiqishu","DT"),this.TextBox2_NameNo("Boolean","开关",this.HelpBoolean,"","字段名","中文名",""),this.AddIcon("iconfont icon-fuxuankuang","Boolean"),this.TextBox2_NameNo("write","写字板",this.FieldAth,"Ath","字段ID","写字板名称","写字板"),this.AddIcon("iconfont icon-xiezi","write"),this.AddGroup("Enum","枚举字段");const t=w.SQLEnumMain;this.SelectItemsByList("SelectedEnum","新建枚举字段",F.SelectedEnum,!1,t),this.TextBox1_Name("SelectedEnum.FieldName","输入字段ID",F.SelectedEnumFieldNameHelp,"字段ID",()=>this.RequestVal("tb1","SelectedEnum"),"英文字母或者下划线开头."),this.AddFunction("AdminEnum","枚举库维护",this.AdminEnum),this.AddGroup("FK","外键字段"),this.SelectItemsByGroupList("SelectedDict","新建外键字段",this.HelpEnumDDL,!1,w.srcDBSrc,w.SQLSFTable),this.TextBox1_Name("SelectedDict.Name","输入字段ID",this.HelpEnumDDL,"字段ID",()=>this.RequestVal("tb1","SelectedDict"),"英文字母或者下划线开头."),this.AddFunction("AdminDict","外键库维护",this.AdminDict),this.AddGroup("Component","组件"),this.TextBox2_NameNo("AthField","字段附件",this.FieldAth,"Ath","字段ID","附件名称","我的附件"),this.AddIcon("iconfont icon-attach","AthField")}AdminEnum(){const t="/@/WF/Comm/Search.vue?EnName=TS.FrmUI.SysEnumMain";return new l(p.GoToUrl,t)}AdminDict(){const t="/@/WF/Comm/Search.vue?EnName=TS.FrmUI.SFTable";return new l(p.GoToUrl,t)}GenerSorts(){return M(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,S,s,I,K){return M(this,null,function*(){const n=this.RequestVal("FrmID"),i=this.RequestVal("GroupID")||0,T=new L;yield T.Retrieve("FrmID",n,"Idx");const A=T.filter(e=>e.CtrlType===null||e.CtrlType===""),h=i!=0?i:A.length===0?0:A[0].OID;if(t=="Blank")return yield _.Init_Blank(),this.InitDDL(I,s,"Blank");const E=(yield B.RunSQLReturnTable(w.SQLOfDtlFieldMaxIdx(n)))[0].Idx+1;if(t==="String"||t==="Int"||t==="Number"||t==="DT"||t==="Boolean"||t==="JE"||t==="Time"||t==="write"){const e=new d;if(e.MyPK=n+"_"+I,e.FK_MapData=n,e.GroupID=h,e.KeyOfEn=I,(yield e.IsExits())==!0)return new l(p.Error,"字段已经存在");e.KeyOfEn=I,e.Name=s;let a="";return t==="String"&&(e.MyDataType=m.AppString,e.MaxLen=50,a="TS.FrmUI.MapAttrString",e.SetPara("EnName",a),e.Idx=E,yield e.Insert()),t==="Int"&&(e.MyDataType=m.AppInt,a="TS.FrmUI.MapAttrNum",e.SetPara("EnName",a),e.Idx=E,yield e.Insert()),t==="Number"&&(e.MyDataType=m.AppFloat,a="TS.FrmUI.MapAttrNum",e.SetPara("EnName",a),e.Idx=E,yield e.Insert()),t==="JE"&&(e.MyDataType=m.AppMoney,a="TS.FrmUI.MapAttrNum",e.SetPara("EnName",a),e.Idx=E,yield e.Insert()),t==="DT"&&(e.MyDataType=m.AppDate,e.IsSupperText="0",a="TS.FrmUI.MapAttrDT",e.SetPara("EnName",a),e.Idx=E,yield e.Insert()),t==="Time"&&(e.MyDataType=m.AppDateTime,e.IsSupperText="1",a="TS.FrmUI.MapAttrDT",e.SetPara("EnName",a),e.Idx=E,yield e.Insert()),t==="Boolean"&&(e.MyDataType=m.AppBoolean,a="TS.FrmUI.MapAttrBoolean",e.SetPara("EnName",a),e.Idx=E,yield e.Insert()),t==="write"&&(e.MyDataType=m.AppString,e.UIContralType=f.HandWriting,a="TS.FrmUI.FrmHandWriting",e.SetPara("EnName",a),e.Idx=E,yield e.Insert()),new l(p.Message,"创建成功")}if(t==="Invoice"){const e=new d;if(e.GroupID=h,e.FK_MapData=n,e.SetPara("GroupName","Invoice"),e.DataType=m.AppString,e.UIIsEnable=0,e.Name="发票代码",e.KeyOfEn="InvoiceID",e.MyPK=n+"_"+e.KeyOfEn,yield e.IsExits())return new l(p.Message,"发票已经存在.");yield e.Insert(),e.Name="发票号码",e.KeyOfEn="InvoiceCode",e.MyPK=n+"_"+e.KeyOfEn,yield e.Insert(),e.Name="开票日期",e.KeyOfEn="InvoiceRelDT",e.DataType=m.AppDate,e.MyPK=n+"_"+e.KeyOfEn,yield e.Insert(),e.Name="发票类型",e.KeyOfEn="InvoiceTypeStr",e.DataType=m.AppString,e.MyPK=n+"_"+e.KeyOfEn,yield e.Insert(),e.Name="发票金额",e.KeyOfEn="InvoiceJE",e.DataType=m.AppMoney,e.MyPK=n+"_"+e.KeyOfEn,yield e.Insert(),e.Name="税额",e.KeyOfEn="InvoiceTaxJE",e.DataType=m.AppMoney,e.MyPK=n+"_"+e.KeyOfEn,yield e.Insert(),e.Name="税率",e.KeyOfEn="InvoiceTaxRate",e.DataType=m.AppMoney,e.MyPK=n+"_"+e.KeyOfEn,yield e.Insert(),e.Name="购买方名称",e.KeyOfEn="InvoiceBuyName",e.MaxLen=200,e.MyPK=n+"_"+e.KeyOfEn,e.UIWidth=200,yield e.Insert(),e.KeyOfEn="InvoiceBuyCode",e.Name="购买方ID",e.MaxLen=200,e.MyPK=n+"_"+e.KeyOfEn,e.UIWidth=150,yield e.Insert(),e.KeyOfEn="InvoiceBuyAddr",e.Name="购买方地址电话",e.DataType=m.AppString,e.MaxLen=200,e.UIWidth=200,yield e.Insert(),e.KeyOfEn="InvoiceBuyBankInfo",e.Name="购买方开户行及账号",e.DataType=m.AppString,e.MaxLen=200,e.UIWidth=200,yield e.Insert(),e.Name="销售方名称",e.KeyOfEn="InvoiceSaleName",e.MaxLen=200,e.MyPK=n+"_"+e.KeyOfEn,yield e.Insert(),e.KeyOfEn="InvoiceSaleCode",e.Name="销售方ID",e.MaxLen=150,e.UIWidth=150,e.MyPK=n+"_"+e.KeyOfEn,yield e.Insert(),e.KeyOfEn="InvoiceSaleAddr",e.Name="销售方地址电话",e.UIWidth=200,e.MaxLen=200,e.MyPK=n+"_"+e.KeyOfEn,yield e.Insert(),e.KeyOfEn="InvoiceSaleBankInfo",e.Name="销售方开户行及账号",e.MaxLen=200,e.UIWidth=200,e.MyPK=n+"_"+e.KeyOfEn,yield e.Insert();const a=new H(e.FK_MapData);yield a.Retrieve(),a.SetPara("IsInvoice",1),a.IsInsert=0,yield a.Update()}if(t==="SelectedEnum.FieldName"){if(!s)return;const a=this.RequestVal("tb1","SelectedEnum"),D=this.RequestVal("tb2","SelectedEnum"),r=new v(a);r.No=a,yield r.Retrieve(),r.EnumKey===""&&(r.EnumKey=s);const o=new d;if(o.MyPK=n+"_"+s,(yield o.IsExits())==!0)return new l(p.Error,"字段在表单已经存在"+s);o.GroupID=h,o.Name=D,o.KeyOfEn=s,o.FK_MapData=n,o.UIVisible=1,o.UIIsEnable=1,o.LGType=1,o.MyDataType=r.EnumType===0?2:1,o.SetPara("RBShowModel",3),o.UIContralType=1,o.UIBindKey=r.EnumKey,yield o.Insert();const N="/@/WF/Comm/En.vue?EnName=TS.FrmUI.MapAttrEnum&PKVal="+o.MyPK;return new l(p.GoToUrl,N)}if(t==="SelectedDict.Name"){if(!s)return;const a=this.RequestVal("tb1","SelectedDict"),D=new x(a);D.No=a,yield D.Retrieve();const r=new d;if(r.MyPK=n+"_"+s,(yield r.IsExits())==!0)return new l(p.Error,"字段在表单已经存在"+s);r.Name=D.Name,r.KeyOfEn=s,r.FK_MapData=n,r.GroupID=h,r.UIVisible=1,r.UIIsEnable=1,r.LGType=0,r.MyDataType=1,r.UIContralType=f.DDL,r.UIBindKey=D.No,r.SetPara("SrcType",D.DBSrcType),yield r.Insert();const o=r.MyPK;r.UIVisible=0,r.UIContralType=f.TB,r.MyPK=n+"_"+s+"T",r.KeyOfEn=s+"T",r.Name=r.Name+"T",yield r.Insert();const N="/@/WF/Comm/En.vue?EnName=TS.FrmUI.MapAttrSFSQL&PKVal="+o;return new l(p.GoToUrl,N)}if(t==="AthField"){const e=new d;if(e.FK_MapData=n,e.MyPK=n+"_"+I,e.KeyOfEn=I,e.Name=s,e.GroupID=h,(yield e.IsExits())==!0)return new l(p.Error,"附件ID["+e.MyPK+"]已存在");const a=new G;a.MyPK=e.MyPK,(yield e.IsExits())==!1&&(a.FK_MapData=n,a.NoOfObj=I,a.Name=s,a.IsDtlAth=1,a.SetPara("IsDtlAth","1"),e.UploadType=1,yield a.Insert()),e.UIContralType=f.AthShow,e.SetPara("EnName","TS.FrmUI.FrmAttachmentExt"),yield e.Insert()}})}InitDDL(t,S,s){return M(this,null,function*(){const I=this.RequestVal("FrmID");if(!t)return;const n=new x(s);n.No=s,yield n.Retrieve();const i=new d;if(i.MyPK=I+"_"+t,(yield i.IsExits())==!0)return new l(p.Error,"字段在表单已经存在"+t);S?i.Name=S:i.Name=n.Name,i.KeyOfEn=t,i.FK_MapData=I,i.UIVisible=1,i.UIIsEnable=1,i.LGType=0,i.MyDataType=1,i.UIContralType=f.DDL,i.UIBindKey=n.No,i.SetPara("SrcType",n.DBSrcType),yield i.Insert(),i.UIVisible=0,i.MyPK=I+"_"+t+"T",i.KeyOfEn=t+"T",i.UIContralType=f.TB,yield i.Insert();const T="/@/WF/Comm/En.vue?EnName=TS.FrmUI.MapAttrSFSQL&PKVal="+i.MyPK;return new l(p.GoToUrl,T)})}}export{Z as GPN_DtlField};
