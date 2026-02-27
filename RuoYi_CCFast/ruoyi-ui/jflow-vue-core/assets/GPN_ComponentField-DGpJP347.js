var F=Object.defineProperty;var A=(d,m,e)=>m in d?F(d,m,{enumerable:!0,configurable:!0,writable:!0,value:e}):d[m]=e;var o=(d,m,e)=>A(d,typeof m!="symbol"?m+"":m,e);var w=(d,m,e)=>new Promise((f,I)=>{var s=t=>{try{i(e.next(t))}catch(a){I(a)}},K=t=>{try{i(e.throw(t))}catch(a){I(a)}},i=t=>t.done?f(t.value):Promise.resolve(t.value).then(s,K);i((e=e.apply(d,m)).next())});import{X as _,bj as p,G as c,k as y,aB as l,r as E,p as h}from"./entry/index-D1KiW6Ye-1772173619516.js";import{GroupFields as S}from"./GroupField-CtnAntNI.js";import{M as u}from"./MapExt-BqYiDMSK.js";import{MapDtl as B}from"./MapDtl-Cv0K0k9Z.js";import{FrmAttachment as x}from"./FrmAttachment-BZKq_RtW.js";import{FrmImgAth as T}from"./FrmImgAth-CyazGPsn.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./EntityOID-DrWiFFKy.js";import"./MapData-LaKCjg3t.js";import"./EnumLab-CsLi93T0.js";class q extends _{constructor(){super("GPN_ComponentField");o(this,"ScoreDesc",`
#### 评分控件
- **功能说明**: 创建一个评分控件，用于进行打分
- **功能特点**: 
  - 可以控制打分的长度，比如总分设置为10
  - 支持自定义评分图标和样式
  - 支持半星评分
- **操作步骤**:
  1. 输入组件ID和组件名称
  2. 设置评分最大值（如10分、5星等）
  3. 系统自动创建评分控件
- **数据存储**: 
  - 设置信息存储在Sys_MapAttr表里
  - 评分数据存储在控件ID对应的字段里
- **适用场景**: 
  - 满意度调查
  - 产品评价
  - 服务质量评分
`);o(this,"MapDesc",`
#### 地图控件
- **功能说明**: 创建一个地图控件，用于选择地理位置
- **功能特点**: 
  - 调用地图API获取位置信息
  - 支持在地图上选择位置
  - 支持显示当前位置
- **操作步骤**:
  1. 输入组件ID和组件名称
  2. 系统自动创建地图控件
  3. 用户可以在表单中点击地图选择位置
- **数据存储**: 
  - 设置信息存储在Sys_MapAttr表里
  - 位置数据（经纬度）存储在控件ID对应的字段里
- **适用场景**: 
  - 地址选择
  - 位置标记
  - 地理信息采集
`);o(this,"LabColorDesc",`
#### 颜色控件
- **功能说明**: 创建一个颜色选择控件，用于选择颜色值
- **功能特点**: 
  - 可以自定义颜色的控件
  - 获取一个色值（如#FF0000）
  - 支持颜色选择器
- **操作步骤**:
  1. 输入组件ID和组件名称
  2. 系统自动创建颜色控件
  3. 用户可以在表单中点击选择颜色
- **数据存储**: 
  - 设置信息存储在Sys_MapAttr表里
  - 颜色值存储在控件ID对应的字段里
- **适用场景**: 
  - 标签颜色设置
  - 主题颜色选择
  - 状态颜色标记
`);o(this,"FrmBtnDesc",`
#### 按钮控件
- **功能说明**: 创建一个按钮控件，可以点击后执行JavaScript脚本
- **功能特点**: 
  - 利用onclick来承载编写的JavaScript代码
  - 可以执行自定义脚本逻辑
  - 支持弹窗、提示等交互
- **应用场景**: 
  - 编写脚本可以实现帮助或者提示等信息
  - 执行表单验证
  - 调用外部接口
- **操作步骤**:
  1. 输入组件ID和组件名称
  2. 编写JavaScript脚本（在控件属性中配置）
  3. 系统自动创建按钮控件
- **数据存储**: 
  - 设置信息存储在Sys_MapAttr表里
  - 按钮配置存储在控件ID对应的字段里
- **图例**: 
  ![按钮展示](./resource/WF/Admin/FrmLogic/FrmBtnShow.png "按钮展示") 
  ![弹窗展示](./resource/WF/Admin/FrmLogic/FrmBtnuUse.png "弹窗展示")
`);o(this,"BlockInfo",`
#### 大块说明控件
- **功能说明**: 创建一个大块说明控件，通过富文本编辑器编辑说明文字
- **功能特点**: 
  - 支持富文本编辑
  - 可以插入图片、链接等
  - 支持HTML格式
- **应用场景**: 
  - 多用于填报须知等
  - 表单说明文档
  - 操作指引
- **操作步骤**:
  1. 输入组件ID和组件名称
  2. 使用富文本编辑器编辑说明内容
  3. 系统自动创建说明控件
- **数据存储**: 
  - 设置信息存储在Sys_MapAttr表里
  - 说明内容存储在控件ID对应的字段里
`);o(this,"FrmLinkDesc",`
#### 超链接控件
- **功能说明**: 创建一个超链接控件，可以跳转到指定URL
- **功能特点**: 
  - 可以设置链接地址
  - 可以设置链接文本
  - 支持新窗口打开
- **操作步骤**:
  1. 输入组件ID和组件名称
  2. 设置链接地址和链接文本
  3. 系统自动创建超链接控件
- **数据存储**: 
  - 设置信息存储在Sys_MapAttr表里
  - 链接信息存储在控件ID对应的字段里
- **适用场景**: 
  - 跳转到外部系统
  - 查看相关文档
  - 访问帮助页面
`);o(this,"LocationDesc",`
#### 定位控件
- **功能说明**: 创建一个定位控件，用于获取和显示位置信息
- **功能特点**: 
  - 可以获取当前位置
  - 可以显示位置信息
  - 支持位置选择
- **操作步骤**:
  1. 输入组件ID和组件名称
  2. 系统自动创建定位控件
  3. 用户可以在表单中获取位置信息
- **数据存储**: 
  - 设置信息存储在Sys_MapAttr表里
  - 位置信息存储在控件对应的字段里
- **适用场景**: 
  - 签到打卡
  - 位置上报
  - 地理信息采集
`);o(this,"FieldAth",`
#### 字段附件
- **功能说明**: 在从表中创建附件上传组件
- **附件类型**: 
  - **字段附件**: 以字段形式显示的附件上传组件
  - **图片附件**: 专门用于图片上传的附件组件
  - **写字板**: 手写签名组件
- **数据存储**: 
  - 设置信息存储在Sys_MapAttr表里
  - 附件信息存储在控件对应的字段里
- **注意事项**: 
  - 附件ID必须唯一
  - 附件大小限制由系统配置决定
`);o(this,"NewIntEnum",`
#### 新建Int枚举
- **功能说明**: 创建整数类型的枚举
- **Int类型格式1（自动分配值）**: 
  - 格式：团员,党员,群众
  - 系统解析：0=团员，1=党员，2=群众
  - 系统自动从0开始分配枚举值
- **Int类型格式2（自定义值）**: 
  - 格式：@0=团员@1=党员@2=群众
  - 系统解析：0=团员，1=党员，2=群众
  - 可以自定义枚举值，不一定要从0开始
- **String类型格式**: 
  - 格式：@ty=团员@dy=党员@qz=群众
  - 系统解析：ty=团员，dy=党员，qz=群众
  - 使用自定义的字符串作为枚举值
- **数据存储**: 
  - Int类型的枚举值是常用的数据类型
  - 系统会格式化存储到数据表里
  - 创建一个Int类型或者String类型的字段，用于存储枚举的数据
`);o(this,"Docs1",`
#### 固定格式表单
- **功能说明**: 固定格式的表单，可以展现4列或6列
- **优点**: 
  - 开发效率高
  - 展现简洁
  - 学习成本低
  - 业务人员可以入手
- **缺点**: 
  - 展示样式固定
  - 灵活性较低
`);o(this,"Docs2",`
#### 富文本表单
- **功能说明**: 依托富文本编辑器实现对表单的编辑
- **优点**: 
  - 格式灵活
  - 展现效果随心所欲
  - 支持复杂的排版和样式
- **缺点**: 
  - 业务人员入手需要一定的学习成本
  - 需要熟悉富文本编辑器操作
- **适用场景**: 
  - 需要复杂格式和样式的表单
  - 需要灵活排版的场景
`);o(this,"IdCardUpload_Help",`
#### 身份证OCR组件
- **功能说明**: 通过OCR技术识别身份证信息，自动填充姓名、地址等字段
- **操作步骤**:
  1. 输入组件ID和组件名称
  2. 上传身份证图片
  3. 系统自动识别并填充字段
- **自动创建字段**:
  - 姓名字段（组件ID + "Name"）
  - 地址字段（组件ID + "Address"）
- **注意事项**: 
  - 需要清晰的身份证图片
  - 识别准确率受图片质量影响
`);o(this,"Invoice_Help",`
#### 发票OCR组件
- **功能说明**: 通过OCR技术识别发票信息，自动创建发票相关字段
- **自动创建字段**:
  - 发票代码、发票号码
  - 开票日期、发票类型
  - 发票金额、税额、税率
  - 购买方信息（名称、ID、地址、开户行）
  - 销售方信息（名称、ID、地址、开户行）
  - 备注、附件
- **注意事项**: 
  - 创建后会自动启用发票导入功能
  - 从表设置为不可插入
  - 需要上传清晰的发票图片
`);o(this,"FlowRefLink_Help",`
#### 关联流程组件
- **功能说明**: 在表单中显示关联的流程信息，可以查看和操作关联的流程
- **功能特点**: 
  - 显示关联流程的基本信息
  - 可以跳转到流程详情页面
  - 自动创建标题字段（字段ID + "T"）
- **注意事项**: 
  - 标题字段默认隐藏且禁用
  - 需要在流程中设置关联关系
`);o(this,"BillRefLink_Help",`
#### 关联单据组件
- **功能说明**: 在表单中显示关联的单据信息，可以查看和操作关联的单据
- **功能特点**: 
  - 显示关联单据的基本信息
  - 可以跳转到单据详情页面
  - 支持单据间的数据关联
- **注意事项**: 
  - 需要在单据中设置关联关系
  - 关联关系可以是主从关系或引用关系
`);o(this,"GovAth_Help",`
#### 公文正文组件
- **功能说明**: 用于公文表单中显示和编辑公文正文内容
- **功能特点**: 
  - 支持富文本编辑
  - 可以上传公文附件
  - 自动占据3列宽度
- **适用场景**: 
  - 公文管理系统
  - 需要正式文档编辑的场景
- **注意事项**: 
  - 组件名称固定为"公文正文"
  - 字段ID固定为"GovAth"
`);o(this,"WordNum_Help",`
#### 公文字号组件
- **功能说明**: 用于显示和管理公文的字号信息
- **功能特点**: 
  - 自动生成或手动输入字号
  - 字号格式规范化
- **适用场景**: 
  - 公文管理系统
  - 需要规范字号管理的场景
- **注意事项**: 
  - 字段ID固定为"WordNum"
  - 字号格式需要符合规范
`);o(this,"FlowBBS_Help",`
#### 流程评论组件
- **功能说明**: 在流程表单中添加评论功能，支持流程参与人进行交流和讨论
- **功能特点**: 
  - 支持多人在线评论
  - 评论按时间顺序显示
  - 可以@提醒相关人员
- **适用场景**: 
  - 需要流程协作讨论的场景
  - 需要记录流程沟通记录的场景
- **注意事项**: 
  - 字段ID固定为"FlowBBS"
  - 评论内容会保存到流程记录中
`);o(this,"SignCheck_Help",`
#### 签批组件
- **功能说明**: 用于在流程表单中添加签批功能，支持手写签名和电子签章
- **功能特点**: 
  - 支持手写签名
  - 支持电子签章
  - 签名信息加密存储
- **适用场景**: 
  - 需要签批确认的流程
  - 需要法律效力的文档签署
- **注意事项**: 
  - 签名信息不可篡改
  - 需要配置签章证书
`);this.PageTitle="新建字段自定义组件"}Init(){const e=this.RequestVal("PageFrom")||"";this.AddGroup("A","通用组件"),this.TextBox2_NameNo("ExtScore","评分",this.ScoreDesc,"Score","字段ID","名称","评分"),this.AddIcon("icon-like","ExtScore"),this.TextBox2_NameNo("FrmBtn","按钮",this.FrmBtnDesc,"FrmBtn","组件ID","组件名称","按钮1"),this.AddIcon("icon-drop","FrmBtn"),this.TextBox2_NameNo("FrmLink","超链接",this.FrmLinkDesc,"FrmLink","字段ID","连接标签","我的连接"),this.AddIcon("icon-link","FrmLink"),e!="Dtl"&&this.TextBox2_NameNo("Location","定位",this.LocationDesc,"Location","字段ID","名称","定位组件"),this.AddIcon("icon-location-pin","Location"),this.TextBox2_NameNo("FrmHtml","大块说明",this.BlockInfo,"","字段ID","名称","大块说明"),this.AddIcon("icon-doc","FrmHtml"),e!="Dtl"&&this.TextBox2_NameNo("ExtMap","地图",this.MapDesc,"Map","字段ID","名称","地图"),this.AddIcon("icon-doc","ExtMap"),this.TextBox2_NameNo("LabColor","颜色组件",this.LabColorDesc,"LabColor","字段ID","名称","颜色组件"),this.AddIcon("icon-drop","LabColor"),e==="Dtl"&&(this.AddGroup("B","附件"),this.TextBox2_NameNo("field","字段附件",this.FieldAth,"Ath","字段ID","附件名称","我的附件"),this.AddIcon("iconfont icon-attach","field"),this.TextBox2_NameNo("image","图片附件",this.FieldAth,"Ath","字段ID","附件名称","我的图片"),this.AddIcon("iconfont icon-tupianfujian","image"),this.TextBox2_NameNo("write","写字板",this.FieldAth,"Ath","字段ID","写字板名称","写字板"),this.AddIcon("iconfont icon-xiezi","write")),e!="Dtl"&&(this.AddGroup("F","OCR组件"),this.TextBox2_NameNo("id_card_upload","身份证",this.IdCardUpload_Help,"Card","组件ID","组件名称","身份证1"),this.AddIcon("icon-user","id_card_upload"),this.AddBlank("Invoice","发票",this.Invoice_Help,"icon-layers"),this.AddGroup("B","流程组件"),this.TextBox2_NameNo("FlowRefLink","关联流程",this.FlowRefLink_Help,"FlowRefLink","字段ID","名称","关联流程"),this.AddIcon("icon-share","FlowRefLink"),this.TextBox2_NameNo("BillRefLink","关联单据",this.BillRefLink_Help,"BillRefLink","字段ID","名称","关联单据"),this.AddIcon("icon-share","BillRefLink"),this.AddBlank("GovAth","公文正文",this.GovAth_Help),this.AddIcon("icon-doc","GovAth"),this.AddBlank("WordNum","公文字号",this.WordNum_Help),this.AddIcon("icon-star","WordNum"),this.AddBlank("FlowBBS","流程评论",this.FlowBBS_Help),this.AddIcon("icon-bubble","FlowBBS"),this.TextBox2_NameNo("SignCheck","签批组件",this.SignCheck_Help,"SC","字段ID","名称","签批组件"),this.AddIcon("icon-check","SignCheck"))}GenerSorts(){return w(this,null,function*(){const e=this.RequestVal("FrmID"),f=new S;return yield f.Retrieve("FrmID",e,"Idx"),f.filter(I=>I.CtrlType===""||I.CtrlType==="Attr").map(I=>({No:I.PKVal,Name:I.Lab}))})}Save_TextBox_X(e,f,I,s,K){return w(this,null,function*(){const i=this.RequestVal("FrmID");if(e==="ExtScore"||e==="ExtMap"||e=="FrmHtml"||e=="FlowRefLink"||e=="BillRefLink"||e=="FrmBtn"||e=="FrmLink"||e=="LabColor"||e=="SignCheck"){const t=new p;t.GroupID=f,t.FK_MapData=i,t.MyPK=i+"_"+s;let a=t.MyPK;if(yield t.IsExits())return new c(y.Message,"字段ID=["+s+"]已经存在");t.KeyOfEn=s,t.Name=I;let n=0;if(e=="ExtScore"&&(n=101),e=="ExtMap"&&(n=4),e=="FlowRefLink"&&(n=200),e=="BillRefLink"&&(n=201),e=="SignCheck"&&(n=l.SignCheck),e=="FrmBtn"&&(n=l.Btn),e=="FrmLink"&&(n=l.HyperLink),e=="LabColor"&&(n=l.LabColor),e=="FrmHtml"){n=l.FrmHtml,a="HtmlText_"+t.MyPK;const D=new u("BP.Sys.MapExt");D.setPKVal(a),(yield D.RetrieveFromDBSources())==0&&(D.MyPK=a,D.FK_MapData=i,D.ExtType="HtmlText",D.ExtModel="HtmlText",D.AttrOfOper=t.KeyOfEn,yield D.Insert())}const r="TS.FrmUI.SelfCommonent."+e;t.UIContralType=n,t.SetPara("CtrlType",e),t.SetPara("EnName",r),yield t.Insert(),e=="FlowRefLink"&&(t.KeyOfEn=s+"T",t.MyPK=t.MyPK+"T",t.Name=t.Name+"T",t.UIVisible=0,t.UIIsEnable=0,yield t.Insert());const M=E.UrlEn(r,a);return new c(y.GoToUrl,M)}if(e==="field"||e==="image"||e==="write"){const t=new p,a=f;let n="";if(e==="field"){if(t.GroupID=a,t.FK_MapData=i,t.MyPK=i+"_"+s,t.KeyOfEn=s,t.Name=I,(yield t.IsExits())==!0)return new c(y.Error,"附件ID["+t.MyPK+"]已存在");const r=new x;r.MyPK=t.MyPK,(yield t.IsExits())==!1&&(r.FK_MapData=i,r.NoOfObj=s,r.Name=I,r.GroupID=a,r.IsDtlAth=0,e==="field"?t.UploadType=1:t.UploadType=0,yield r.Insert()),e==="field"&&(t.UIContralType=l.AthShow,n="TS.FrmUI.FrmAttachmentExt",t.SetPara("EnName",n)),yield t.Insert()}if(e==="write"&&(t.GroupID=a,t.FK_MapData=i,t.MyPK=i+"_"+s,t.KeyOfEn=s,t.Name=I,t.UIContralType=l.HandWriting,n="TS.FrmUI.FrmHandWriting",t.SetPara("EnName",n),yield t.Insert()),e==="image"){if(t.GroupID=a,t.FK_MapData=i,t.MyPK=i+"_"+s,t.KeyOfEn=s,t.Name=I,t.UIContralType=l.FrmImgAth,n="TS.FrmUI.FrmImgAth",t.SetPara("EnName",n),(yield t.IsExits())==!0)return new c(y.Error,"附件ID["+t.MyPK+"]已存在");const r=new T;r.MyPK=t.MyPK,(yield t.IsExits())==!1&&(r.FK_MapData=i,r.CtrlID=s,r.Name=I,r.GroupID=a,r.IsDtlAth=0,yield r.Insert()),yield t.Insert()}}if(e=="Invoice"){const t=new p;if(t.GroupID=f,t.FK_MapData=i,t.SetPara("GroupName","Invoice"),t.DataType=h.AppString,t.UIIsEnable=0,t.Name="发票代码",t.KeyOfEn="InvoiceID",t.MyPK=i+"_"+t.KeyOfEn,yield t.IsExits())return new c(y.Message,"发票已经存在.");yield t.Insert(),t.Name="发票号码",t.KeyOfEn="InvoiceCode",t.MyPK=i+"_"+t.KeyOfEn,(yield t.IsExits())==!1&&(yield t.Insert()),t.Name="开票日期",t.KeyOfEn="InvoiceRelDT",t.DataType=h.AppDate,t.MyPK=i+"_"+t.KeyOfEn,(yield t.IsExits())==!1&&(yield t.Insert()),t.Name="发票类型",t.KeyOfEn="InvoiceTypeStr",t.DataType=h.AppString,t.MyPK=i+"_"+t.KeyOfEn,(yield t.IsExits())==!1&&(yield t.Insert()),t.Name="发票金额",t.KeyOfEn="InvoiceJE",t.DataType=h.AppMoney,t.MyPK=i+"_"+t.KeyOfEn,(yield t.IsExits())==!1&&(yield t.Insert()),t.Name="税额",t.KeyOfEn="InvoiceTaxJE",t.DataType=h.AppMoney,t.MyPK=i+"_"+t.KeyOfEn,(yield t.IsExits())==!1&&(yield t.Insert()),t.Name="税率",t.KeyOfEn="InvoiceTaxRate",t.DataType=h.AppMoney,t.MyPK=i+"_"+t.KeyOfEn,(yield t.IsExits())==!1&&(yield t.Insert()),t.Name="购买方名称",t.KeyOfEn="InvoiceBuyName",t.MaxLen=200,t.MyPK=i+"_"+t.KeyOfEn,t.UIWidth=200,(yield t.IsExits())==!1&&(yield t.Insert()),t.KeyOfEn="InvoiceBuyCode",t.Name="购买方ID",t.MaxLen=200,t.MyPK=i+"_"+t.KeyOfEn,t.UIWidth=150,(yield t.IsExits())==!1&&(yield t.Insert()),t.KeyOfEn="InvoiceBuyAddr",t.Name="购买方地址电话",t.DataType=h.AppString,t.MaxLen=200,t.UIWidth=200,(yield t.IsExits())==!1&&(yield t.Insert()),t.KeyOfEn="InvoiceBuyBankInfo",t.Name="购买方开户行及账号",t.DataType=h.AppString,t.MaxLen=200,t.UIWidth=200,(yield t.IsExits())==!1&&(yield t.Insert()),t.Name="销售方名称",t.KeyOfEn="InvoiceSaleName",t.MaxLen=200,t.MyPK=i+"_"+t.KeyOfEn,(yield t.IsExits())==!1&&(yield t.Insert()),t.KeyOfEn="InvoiceSaleCode",t.Name="销售方ID",t.MaxLen=150,t.UIWidth=150,t.MyPK=i+"_"+t.KeyOfEn,(yield t.IsExits())==!1&&(yield t.Insert()),t.KeyOfEn="InvoiceSaleAddr",t.Name="销售方地址电话",t.UIWidth=200,t.MaxLen=200,t.MyPK=i+"_"+t.KeyOfEn,(yield t.IsExits())==!1&&(yield t.Insert()),t.KeyOfEn="InvoiceSaleBankInfo",t.Name="销售方开户行及账号",t.MaxLen=200,t.UIWidth=200,t.MyPK=i+"_"+t.KeyOfEn,(yield t.IsExits())==!1&&(yield t.Insert()),t.KeyOfEn="Note",t.Name="备注",t.MaxLen=500,t.UIWidth=500,t.MyPK=i+"_"+t.KeyOfEn,(yield t.IsExits())==!1&&(yield t.Insert()),t.KeyOfEn="InvoiceFJ",t.Name="附件",t.MaxLen=500,t.UIWidth=500,t.UIContralType=6,t.MyPK=i+"_"+t.KeyOfEn,(yield t.IsExits())==!1&&(yield t.Insert());const a=new x;a.MyPK=t.MyPK,(yield a.IsExits())==!1&&(a.FK_MapData=i,a.NoOfObj=s,a.Name=I,a.IsDtlAth=1,a.IsVisable=0,yield a.Insert());const n=new B(t.FK_MapData);yield n.Retrieve(),n.SetPara("IsInvoice",1),n.IsInsert=0,yield n.Update()}if(e==="FlowBBS"||e=="Location"||e=="WordNum"||e=="GovAth"){const t=new p;if(t.GroupID=f,t.Name=this.GetPageName(e),t.FK_MapData=i,t.MyPK=i+"_"+e,yield t.IsExits())return new c(y.Message,"字段ID=["+e+"]已经存在");t.KeyOfEn=e,t.Name=I;let a=0;e=="FlowBBS"&&(a=l.FlowBBS),e=="Location"&&(a=l.Location),e=="WordNum"&&(a=l.WordNum),e=="GovAth"&&(a=l.GovDocFile,t.Name="公文正文");const n="TS.FrmUI.SelfCommonent."+e;t.UIContralType=a,t.SetPara("CtrlType",e),t.SetPara("EnName",n),e=="GovAth"&&(t.ColSpan=3),yield t.Insert();const r=E.UrlEn(n,t.MyPK);return new c(y.GoToUrl,r)}if(e==="id_card_upload"){const t=this.RequestVal("FrmID"),a=new p;if(a.GroupID=f,a.FK_MapData=t,a.MyPK=t+"_"+s,yield a.IsExits())return new c(y.Message,"字段ID=["+e+"]已经存在");a.KeyOfEn=s,a.Name=I,a.UIContralType=13,a.UIIsEnable=0,yield a.Insert(),a.MyPK=t+"_"+s+"Name",a.KeyOfEn=s+"Name",a.Name="姓名",yield a.Insert(),a.MyPK=t+"_"+s+"Address",a.KeyOfEn=s+"Address",a.ColSpan=3,a.Name="地址",yield a.Insert();const n=E.UrlEn("TS.FrmUI.MapAttrString",t+"_"+s);return new c(y.GoToUrl,n)}})}}export{q as GPN_ComponentField};
