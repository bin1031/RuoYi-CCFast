var T=Object.defineProperty;var w=(m,o,t)=>o in m?T(m,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):m[o]=t;var s=(m,o,t)=>(w(m,typeof o!="symbol"?o+"":o,t),t);var B=(m,o,t)=>new Promise((a,r)=>{var h=i=>{try{e(t.next(i))}catch(n){r(n)}},A=i=>{try{e(t.throw(i))}catch(n){r(n)}},e=i=>i.done?a(i.value):Promise.resolve(i.value).then(h,A);e((t=t.apply(m,o)).next())});import{GloComm as F}from"./GloComm-B8Kshjnl.js";import{aX as _,ax as u,aq as d,ar as I,at as l,aU as k}from"./entry/index-DWGGoYRS-1717460562400.js";import{GroupFields as M}from"./GroupField-txoyRn3J.js";import"./FrmTrack-mZPJJXjQ.js";import"./DBAccess-Ddd0_14Y.js";import"./antd-CAq2h-hM.js";import"./vue-BELWaG5H.js";import"./EntityOID-DPiId0Uc.js";import"./MapData-_qwQNxar.js";import"./EnumLab-s73159Ri.js";class O extends _{constructor(){super("GPN_ComponentField");s(this,"ScoreDesc",`
  #### 帮助
  - 评分控件: 对当前记录的数据进行打分的控件.
  - 使用属性可以控制打分的长度，比如：5分，10分.
  - 设置图片:
  - 运行图片：
  #### 数据存储.
  - 设置信息存储在：Sys_MapAttr表里.
  - 数据存储在,控件ID对应的字段里.
    `);s(this,"MapDesc",`
  #### 帮助
  - 地图控件: 对当前记录的数据进行打分的控件.
  - 使用属性可以控制打分的长度，比如：5分，10分.
  - 设置图片:
  - 运行图片：
  #### 数据存储.
  - 设置信息存储在：Sys_MapAttr表里.
  - 数据存储在,控件ID对应的字段里.
    `);s(this,"FrmBtnDesc",`
  #### 帮助
  - 按钮控件: 可以点击后执行Js脚本的控件, 利用onclick来承载编写的js.
  - 应用场景: 使用属性可以控制打分的长度，比如：5分，10分.
  - 如下图:
  - 
  #### 数据存储.
  - 设置信息存储在：Sys_MapAttr表里.
    `);s(this,"FrmLinkDesc",`
  #### 帮助
  - 按钮控件: 可以点击后执行Js脚本的控件, 利用onclick来承载编写的js.
  - 如下图:
  - 
  #### 数据存储.
  - 设置信息存储在：Sys_MapAttr表里.
  - 数据信息存储：无
    `);s(this,"LocationDesc",`
    #### 帮助
    - 按钮控件: 定位信息
    - 如下图:
    - 
    #### 数据存储.
    - 设置信息存储在：Sys_MapAttr表里.
    - 数据信息存储：控件对应的字段.
      `);s(this,"FieldAth",`
  #### 帮助
  - 字段附件; 
  #### 数据存储.
    `);s(this,"NewIntEnum",`
  #### 帮助
  - 填写格式1: 团员,党员,群众
  - 系统解析为: 0是团员， 1是党员，2是群众.
  - 填写格式2: @0=团员@1=党员@2=群众
  - 系统解析为: 10是团员， 20是党员，30是群众，这样就可以自己定义枚举值.
  #### 数据存储
  - int类型的枚举值是常用的数据类型，ccfrom是格式化的存储到数据表里.
  - 创建一个int类型的字段，用于存储枚举的数据.
    `);s(this,"Docs1",`
  #### 帮助 
   - 该表单是固定格式的表单,可以展现4列6列展现.
   - 优点:开发效率高,展现简洁,学习成本低,业务人员可以入手.
   - 缺点:展示样式固定.
  `);s(this,"Docs2",`

  #### 帮助
   - 依托富文本编辑器,实现对表单的编辑.
   - 优点:格式灵活,展现效果随心所欲.
   - 缺点:业务人员入手需要一定的学习成本.
   - 适用于:效果
  `);this.PageTitle="新建字段自定义组件"}Init(){this.AddGroup("A","通用组件"),this.TextBox2_NameNo("ExtScore","评分",this.ScoreDesc,"Score","字段ID","名称","评分"),this.AddIcon("icon-like","ExtScore"),this.TextBox2_NameNo("FrmBtn","按钮",this.FrmBtnDesc,"FrmBtn","组件ID","组件名称","按钮1"),this.AddIcon("icon-drop","FrmBtn"),this.TextBox2_NameNo("FrmLink","超链接",this.FrmLinkDesc,"FrmLink","字段ID","连接标签","我的连接"),this.AddIcon("icon-link","FrmLink"),this.TextBox2_NameNo("Location","定位",this.LocationDesc,"Location","字段ID","名称","定位组件"),this.AddIcon("icon-location-pin","Location"),this.TextBox1_Name("FrmHtml","大块说明",this.HelpUn,"FrmHtml","大块说明"),this.AddIcon("icon-doc","FrmHtml"),this.TextBox2_NameNo("ExtMap","地图",this.MapDesc,"Map","字段ID","名称","地图"),this.AddIcon("icon-doc","ExtMap"),this.AddGroup("B","流程组件"),this.TextBox2_NameNo("FlowRefLink","关联流程",this.HelpUn,"FlowRefLink","字段ID","名称","关联流程"),this.AddIcon("icon-share","FlowRefLink"),this.TextBox2_NameNo("BillRefLink","关联单据",this.HelpUn,"BillRefLink","字段ID","名称","关联单据"),this.AddIcon("icon-share","BillRefLink"),this.AddBlank("GovAth","公文正文",this.HelpUn),this.AddIcon("icon-doc","GovAth"),this.AddBlank("WordNum","公文字号",this.HelpUn),this.AddIcon("icon-star","WordNum"),this.AddBlank("FlowBBS","流程评论",this.HelpUn),this.AddIcon("icon-bubble","FlowBBS"),this.TextBox2_NameNo("SignCheck","签批组件",this.HelpUn,"SC","字段ID","名称","签批组件"),this.AddIcon("icon-check","SignCheck"),this.AddGroup("C","实验中"),this.TextBox3_NameNoNote("img","图片",this.HelpUn,"Img","组件ID","图片名称","图片URL","通用图片"),this.AddIcon("icon-picture","img"),this.TextBox2_NameNo("Progress","流程进度图",this.HelpUn,"Progress","字段ID","名称","流程进度图"),this.AddIcon("icon-check","Progress"),this.TextBox2_NameNo("id_card_upload","身份证",this.HelpUn,"Card","组件ID","组件名称","身份证1"),this.AddIcon("icon-user","id_card_upload"),this.TextBox2_NameNo("iframe","框架",this.FieldAth,"Iframe","字段ID","名称","我的框架"),this.AddIcon("icon-loop","iframe")}GenerSorts(){return B(this,null,function*(){const t=this.RequestVal("FrmID"),a=new M;return yield a.Retrieve("FrmID",t,"Idx"),a.filter(r=>r.CtrlType===""||r.CtrlType==="Attr").map(r=>({No:r.PKVal,Name:r.Lab}))})}Save_TextBox_X(t,a,r,h,A){return B(this,null,function*(){if(t==="ExtScore"||t==="ExtMap"||t=="FlowRefLink"||t=="BillRefLink"||t=="FrmBtn"||t=="FrmLink"||t=="SignCheck"){const e=this.RequestVal("FrmID"),i=new u;if(i.GroupID=a,i.FK_MapData=e,i.MyPK=e+"_"+h,yield i.IsExits())return new d(I.Message,"字段ID=["+h+"]已经存在");i.KeyOfEn=h,i.Name=r;let n=0;t=="ExtScore"&&(n=101),t=="ExtMap"&&(n=4),t=="FlowRefLink"&&(n=200),t=="BillRefLink"&&(n=201),t=="SignCheck"&&(n=l.SignCheck),t=="FrmBtn"&&(n=l.Btn),t=="FrmLink"&&(n=l.HyperLink);const x="TS.FrmUI.SelfCommonent."+t;i.UIContralType=n,i.SetPara("CtrlType",t),i.SetPara("EnName",x),yield i.Insert();const D=F.UrlEn(x,i.MyPK);return new d(I.GoToUrl,D)}if(t==="FlowBBS"||t=="FrmHtml"||t=="Location"||t=="WordNum"||t=="GovAth"){const e=this.RequestVal("FrmID"),i=new u;if(i.GroupID=a,i.Name=this.GetPageName(t),i.FK_MapData=e,i.MyPK=e+"_"+t,yield i.IsExits())return new d(I.Message,"字段ID=["+t+"]已经存在");i.KeyOfEn=t,i.Name=r;let n=0;if(t=="FlowBBS"&&(n=l.FlowBBS),t=="FrmHtml"&&(n=l.FrmHtml),t=="Location"&&(n=l.Location),t=="WordNum"&&(n=l.WordNum),t=="GovAth"&&(n=l.GovDocFile,i.Name="公文正文"),t=="FrmHtml"){const f="HtmlText_"+i.MyPK,c=new k("BP.Sys.MapExt");c.setPKVal(f),(yield c.RetrieveFromDBSources())==0&&(c.MyPK=f,c.FK_MapData=e,c.ExtType="HtmlText",c.ExtModel="HtmlText",c.AttrOfOper=t,yield c.Insert());const p="TS.FrmUI.SelfCommonent."+t;i.UIContralType=n,i.SetPara("CtrlType",t),i.SetPara("EnName",p),yield i.Insert();const S=F.UrlEn(p,f);return new d(I.GoToUrl,S)}const x="TS.FrmUI.SelfCommonent."+t;i.UIContralType=n,i.SetPara("CtrlType",t),i.SetPara("EnName",x),yield i.Insert();const D=F.UrlEn(x,i.MyPK);return new d(I.GoToUrl,D)}if(t==="AthField"){const e=this.RequestVal("FrmID"),i=new u;if(i.GroupID=a,i.FK_MapData=e,i.MyPK=e+"_"+h,yield i.IsExits())return new d(I.Message,"附件ID已经存在");i.KeyOfEn=h,i.Name=r,yield i.Insert();const n=F.UrlEn("TS.FrmUI.MapAttrEnum",i.MyPK);return new d(I.GoToUrl,n)}})}}export{O as GPN_ComponentField};
