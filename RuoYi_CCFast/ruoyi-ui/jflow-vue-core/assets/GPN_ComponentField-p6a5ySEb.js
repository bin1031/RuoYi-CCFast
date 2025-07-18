var M=Object.defineProperty;var A=(l,I,e)=>I in l?M(l,I,{enumerable:!0,configurable:!0,writable:!0,value:e}):l[I]=e;var r=(l,I,e)=>A(l,typeof I!="symbol"?I+"":I,e);var E=(l,I,e)=>new Promise((m,s)=>{var o=t=>{try{i(e.next(t))}catch(a){s(a)}},K=t=>{try{i(e.throw(t))}catch(a){s(a)}},i=t=>t.done?m(t.value):Promise.resolve(t.value).then(o,K);i((e=e.apply(l,I)).next())});import{P as F,a$ as x,G as d,k as h,aY as c,p as w,o as y}from"./entry/index-Bji4p783-1752833097746.js";import{GroupFields as _}from"./GroupField-Da_Mpvwf.js";import{M as B}from"./MapExt-BmpJs54t.js";import{MapDtl as u}from"./MapDtl-Dq3_r_Np.js";import{FrmAttachment as S}from"./FrmAttachment-CXTkEZVO.js";import"./vue-Csu46N3s.js";import"./antd-B3yMtpc6.js";import"./EntityOID-DGGI8IjR.js";import"./MapData-dDbyvn_R.js";import"./EnumLab-CsLi93T0.js";class W extends F{constructor(){super("GPN_ComponentField");r(this,"ScoreDesc",`
  #### 帮助
  - 评分控件: 对当前记录的数据进行打分的控件.
  - 使用属性可以控制打分的长度，比如：5分，10分.
  - 设置图片:
  - 运行图片：
  #### 数据存储.
  - 设置信息存储在：Sys_MapAttr表里.
  - 数据存储在,控件ID对应的字段里.
    `);r(this,"MapDesc",`
  #### 帮助
  - 地图控件: 对当前记录的数据进行打分的控件.
  - 使用属性可以控制打分的长度，比如：5分，10分.
  - 设置图片:
  - 运行图片：
  #### 数据存储.
  - 设置信息存储在：Sys_MapAttr表里.
  - 数据存储在,控件ID对应的字段里.
    `);r(this,"LabColorDesc",`
  #### 帮助
  - 颜色控件: 可以自定义颜色的控件.
  - 设置图片:
  - 运行图片：
  - 设置信息存储在：Sys_MapAttr表里.
    `);r(this,"FrmBtnDesc",`
  #### 帮助
  - 按钮控件: 可以点击后执行Js脚本的控件, 利用onclick来承载编写的js.
  - 应用场景: 编写脚本可以实现帮助或者提示等信息.
  - 如下图:
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/FrmBtnShow.png "按钮展示") 
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/FrmBtnuUse.png "弹窗展示") 
  - 
  #### 数据存储.
  - 设置信息存储在：Sys_MapAttr表里.
    `);r(this,"FrmLinkDesc",`
  #### 帮助
  - 按钮控件: 可以点击后执行Js脚本的控件, 利用onclick来承载编写的js.
  - 如下图:
  - 
  #### 数据存储.
  - 设置信息存储在：Sys_MapAttr表里.
  - 数据信息存储：无
    `);r(this,"LocationDesc",`
    #### 帮助
    - 按钮控件: 定位信息
    - 如下图:
    - 
    #### 数据存储.
    - 设置信息存储在：Sys_MapAttr表里.
    - 数据信息存储：控件对应的字段.
      `);r(this,"FieldAth",`
  #### 帮助
  - 字段附件; 
  #### 数据存储.
    `);r(this,"NewIntEnum",`
  #### 帮助
  - 填写格式1: 团员,党员,群众
  - 系统解析为: 0是团员， 1是党员，2是群众.
  - 填写格式2: @0=团员@1=党员@2=群众
  - 系统解析为: 10是团员， 20是党员，30是群众，这样就可以自己定义枚举值.
  #### 数据存储
  - int类型的枚举值是常用的数据类型，ccfrom是格式化的存储到数据表里.
  - 创建一个int类型的字段，用于存储枚举的数据.
    `);r(this,"Docs1",`
  #### 帮助 
   - 该表单是固定格式的表单,可以展现4列6列展现.
   - 优点:开发效率高,展现简洁,学习成本低,业务人员可以入手.
   - 缺点:展示样式固定.
  `);r(this,"Docs2",`

  #### 帮助
   - 依托富文本编辑器,实现对表单的编辑.
   - 优点:格式灵活,展现效果随心所欲.
   - 缺点:业务人员入手需要一定的学习成本.
   - 适用于:效果
  `);this.PageTitle="新建字段自定义组件"}Init(){this.AddGroup("A","通用组件"),this.TextBox2_NameNo("ExtScore","评分",this.ScoreDesc,"Score","字段ID","名称","评分"),this.AddIcon("icon-like","ExtScore"),this.TextBox2_NameNo("FrmBtn","按钮",this.FrmBtnDesc,"FrmBtn","组件ID","组件名称","按钮1"),this.AddIcon("icon-drop","FrmBtn"),this.TextBox2_NameNo("FrmLink","超链接",this.FrmLinkDesc,"FrmLink","字段ID","连接标签","我的连接"),this.AddIcon("icon-link","FrmLink"),this.TextBox2_NameNo("Location","定位",this.LocationDesc,"Location","字段ID","名称","定位组件"),this.AddIcon("icon-location-pin","Location"),this.TextBox2_NameNo("FrmHtml","大块说明",this.HelpUn,"","字段ID","名称","大块说明"),this.AddIcon("icon-doc","FrmHtml"),this.TextBox2_NameNo("ExtMap","地图",this.MapDesc,"Map","字段ID","名称","地图"),this.AddIcon("icon-doc","ExtMap"),this.TextBox2_NameNo("LabColor","颜色组件",this.LabColorDesc,"LabColor","字段ID","名称","颜色组件"),this.AddIcon("icon-drop","LabColor"),this.AddGroup("F","OCR组件"),this.TextBox2_NameNo("id_card_upload","身份证",this.HelpUn,"Card","组件ID","组件名称","身份证1"),this.AddIcon("icon-user","id_card_upload"),(this.RequestVal("PageFrom")||"")==="Dtl"&&this.AddBlank("Invoice","发票",this.HelpUn,"icon-layers"),this.AddGroup("B","流程组件"),this.TextBox2_NameNo("FlowRefLink","关联流程",this.HelpUn,"FlowRefLink","字段ID","名称","关联流程"),this.AddIcon("icon-share","FlowRefLink"),this.TextBox2_NameNo("BillRefLink","关联单据",this.HelpUn,"BillRefLink","字段ID","名称","关联单据"),this.AddIcon("icon-share","BillRefLink"),this.AddBlank("GovAth","公文正文",this.HelpUn),this.AddIcon("icon-doc","GovAth"),this.AddBlank("WordNum","公文字号",this.HelpUn),this.AddIcon("icon-star","WordNum"),this.AddBlank("FlowBBS","流程评论",this.HelpUn),this.AddIcon("icon-bubble","FlowBBS"),this.TextBox2_NameNo("SignCheck","签批组件",this.HelpUn,"SC","字段ID","名称","签批组件"),this.AddIcon("icon-check","SignCheck"),this.AddGroup("C","实验中"),this.TextBox3_NameNoNote("img","图片",this.HelpUn,"Img","组件ID","图片名称","图片URL","通用图片"),this.AddIcon("icon-picture","img"),this.TextBox2_NameNo("Progress","流程进度图",this.HelpUn,"Progress","字段ID","名称","流程进度图"),this.AddIcon("icon-check","Progress"),this.TextBox2_NameNo("iframe","框架",this.FieldAth,"Iframe","字段ID","名称","我的框架"),this.AddIcon("icon-loop","iframe")}GenerSorts(){return E(this,null,function*(){const e=this.RequestVal("FrmID"),m=new _;return yield m.Retrieve("FrmID",e,"Idx"),m.filter(s=>s.CtrlType===""||s.CtrlType==="Attr").map(s=>({No:s.PKVal,Name:s.Lab}))})}Save_TextBox_X(e,m,s,o,K){return E(this,null,function*(){const i=this.RequestVal("FrmID");if(e==="ExtScore"||e==="ExtMap"||e=="FrmHtml"||e=="FlowRefLink"||e=="BillRefLink"||e=="FrmBtn"||e=="FrmLink"||e=="LabColor"||e=="SignCheck"){const t=new x;t.GroupID=m,t.FK_MapData=i,t.MyPK=i+"_"+o;let a=t.MyPK;if(yield t.IsExits())return new d(h.Message,"字段ID=["+o+"]已经存在");t.KeyOfEn=o,t.Name=s;let n=0;if(e=="ExtScore"&&(n=101),e=="ExtMap"&&(n=4),e=="FlowRefLink"&&(n=200),e=="BillRefLink"&&(n=201),e=="SignCheck"&&(n=c.SignCheck),e=="FrmBtn"&&(n=c.Btn),e=="FrmLink"&&(n=c.HyperLink),e=="LabColor"&&(n=c.LabColor),e=="FrmHtml"){n=c.FrmHtml,a="HtmlText_"+t.MyPK;const f=new B("BP.Sys.MapExt");f.setPKVal(a),(yield f.RetrieveFromDBSources())==0&&(f.MyPK=a,f.FK_MapData=i,f.ExtType="HtmlText",f.ExtModel="HtmlText",f.AttrOfOper=t.KeyOfEn,yield f.Insert())}const p="TS.FrmUI.SelfCommonent."+e;t.UIContralType=n,t.SetPara("CtrlType",e),t.SetPara("EnName",p),yield t.Insert();const D=w.UrlEn(p,a);return new d(h.GoToUrl,D)}if(e=="Invoice"){const t=new x;if(t.GroupID=m,t.FK_MapData=i,t.SetPara("GroupName","Invoice"),t.DataType=y.AppString,t.UIIsEnable=0,t.Name="发票代码",t.KeyOfEn="InvoiceID",t.MyPK=i+"_"+t.KeyOfEn,yield t.IsExits())return new d(h.Message,"发票已经存在.");yield t.Insert(),t.Name="发票号码",t.KeyOfEn="InvoiceCode",t.MyPK=i+"_"+t.KeyOfEn,(yield t.IsExits())==!1&&(yield t.Insert()),t.Name="开票日期",t.KeyOfEn="InvoiceRelDT",t.DataType=y.AppDate,t.MyPK=i+"_"+t.KeyOfEn,(yield t.IsExits())==!1&&(yield t.Insert()),t.Name="发票类型",t.KeyOfEn="InvoiceTypeStr",t.DataType=y.AppString,t.MyPK=i+"_"+t.KeyOfEn,(yield t.IsExits())==!1&&(yield t.Insert()),t.Name="发票金额",t.KeyOfEn="InvoiceJE",t.DataType=y.AppMoney,t.MyPK=i+"_"+t.KeyOfEn,(yield t.IsExits())==!1&&(yield t.Insert()),t.Name="税额",t.KeyOfEn="InvoiceTaxJE",t.DataType=y.AppMoney,t.MyPK=i+"_"+t.KeyOfEn,(yield t.IsExits())==!1&&(yield t.Insert()),t.Name="税率",t.KeyOfEn="InvoiceTaxRate",t.DataType=y.AppMoney,t.MyPK=i+"_"+t.KeyOfEn,(yield t.IsExits())==!1&&(yield t.Insert()),t.Name="购买方名称",t.KeyOfEn="InvoiceBuyName",t.MaxLen=200,t.MyPK=i+"_"+t.KeyOfEn,t.UIWidth=200,(yield t.IsExits())==!1&&(yield t.Insert()),t.KeyOfEn="InvoiceBuyCode",t.Name="购买方ID",t.MaxLen=200,t.MyPK=i+"_"+t.KeyOfEn,t.UIWidth=150,(yield t.IsExits())==!1&&(yield t.Insert()),t.KeyOfEn="InvoiceBuyAddr",t.Name="购买方地址电话",t.DataType=y.AppString,t.MaxLen=200,t.UIWidth=200,(yield t.IsExits())==!1&&(yield t.Insert()),t.KeyOfEn="InvoiceBuyBankInfo",t.Name="购买方开户行及账号",t.DataType=y.AppString,t.MaxLen=200,t.UIWidth=200,(yield t.IsExits())==!1&&(yield t.Insert()),t.Name="销售方名称",t.KeyOfEn="InvoiceSaleName",t.MaxLen=200,t.MyPK=i+"_"+t.KeyOfEn,(yield t.IsExits())==!1&&(yield t.Insert()),t.KeyOfEn="InvoiceSaleCode",t.Name="销售方ID",t.MaxLen=150,t.UIWidth=150,t.MyPK=i+"_"+t.KeyOfEn,(yield t.IsExits())==!1&&(yield t.Insert()),t.KeyOfEn="InvoiceSaleAddr",t.Name="销售方地址电话",t.UIWidth=200,t.MaxLen=200,t.MyPK=i+"_"+t.KeyOfEn,(yield t.IsExits())==!1&&(yield t.Insert()),t.KeyOfEn="InvoiceSaleBankInfo",t.Name="销售方开户行及账号",t.MaxLen=200,t.UIWidth=200,t.MyPK=i+"_"+t.KeyOfEn,(yield t.IsExits())==!1&&(yield t.Insert()),t.KeyOfEn="Note",t.Name="备注",t.MaxLen=500,t.UIWidth=500,t.MyPK=i+"_"+t.KeyOfEn,(yield t.IsExits())==!1&&(yield t.Insert()),t.KeyOfEn="InvoiceFJ",t.Name="附件",t.MaxLen=500,t.UIWidth=500,t.UIContralType=6,t.MyPK=i+"_"+t.KeyOfEn,(yield t.IsExits())==!1&&(yield t.Insert());const a=new S;a.MyPK=t.MyPK,(yield a.IsExits())==!1&&(a.FK_MapData=i,a.NoOfObj=o,a.Name=s,a.IsDtlAth=1,a.IsVisable=0,yield a.Insert());const n=new u(t.FK_MapData);yield n.Retrieve(),n.SetPara("IsInvoice",1),n.IsInsert=0,yield n.Update()}if(e==="FlowBBS"||e=="Location"||e=="WordNum"||e=="GovAth"){const t=new x;if(t.GroupID=m,t.Name=this.GetPageName(e),t.FK_MapData=i,t.MyPK=i+"_"+e,yield t.IsExits())return new d(h.Message,"字段ID=["+e+"]已经存在");t.KeyOfEn=e,t.Name=s;let a=0;e=="FlowBBS"&&(a=c.FlowBBS),e=="Location"&&(a=c.Location),e=="WordNum"&&(a=c.WordNum),e=="GovAth"&&(a=c.GovDocFile,t.Name="公文正文");const n="TS.FrmUI.SelfCommonent."+e;t.UIContralType=a,t.SetPara("CtrlType",e),t.SetPara("EnName",n),yield t.Insert();const p=w.UrlEn(n,t.MyPK);return new d(h.GoToUrl,p)}if(e==="id_card_upload"){const t=this.RequestVal("FrmID"),a=new x;if(a.GroupID=m,a.FK_MapData=t,a.MyPK=t+"_"+o,yield a.IsExits())return new d(h.Message,"字段ID=["+e+"]已经存在");a.KeyOfEn=o,a.Name=s,a.UIContralType=13,a.UIIsEnable=0,yield a.Insert(),a.MyPK=t+"_"+o+"Name",a.KeyOfEn=o+"Name",a.Name="姓名",yield a.Insert(),a.MyPK=t+"_"+o+"Address",a.KeyOfEn=o+"Address",a.ColSpan=3,a.Name="地址",yield a.Insert();const n=w.UrlEn("TS.FrmUI.MapAttrString",t+"_"+o);return new d(h.GoToUrl,n)}})}}export{W as GPN_ComponentField};
