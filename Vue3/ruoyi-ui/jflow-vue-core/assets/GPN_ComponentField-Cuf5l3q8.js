var T=Object.defineProperty;var w=(s,e,t)=>e in s?T(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var m=(s,e,t)=>(w(s,typeof e!="symbol"?e+"":e,t),t);var D=(s,e,t)=>new Promise((c,n)=>{var h=i=>{try{o(t.next(i))}catch(r){n(r)}},B=i=>{try{o(t.throw(i))}catch(r){n(r)}},o=i=>i.done?c(i.value):Promise.resolve(i.value).then(h,B);o((t=t.apply(s,e)).next())});import{GloComm as F}from"./GloComm-CJkZNLHr.js";import{MapAttr as u}from"./MapAttr-6nat0CLV.js";import{GroupFields as k}from"./GroupField-C80U9C4k.js";import{PageBaseGroupNew as _,GPNReturnObj as d,GPNReturnType as I}from"./PageBaseGroupNew-_TgO8CbL.js";import{UIContralType as a}from"./EnumLab-DyYKi7wT.js";import{b as y}from"./MapExt-ID8szAKf.js";import"./FrmTrack-JKCjHXSu.js";import"./UAC-DLBlKWjS.js";import"./entry/index-BvRMAq0p-1712492094059.js";import"./vue-D_JyjWda.js";import"./antd-DOCjsV4W.js";import"./Map-BkyVcPMS.js";import"./Attrs-W9NDTQLV.js";import"./DataType-DpTs4Ny-.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-N-n8JtmH.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-DYBneIdb.js";import"./RefMethod-D-Xns3Pa.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Dka5PQlu.js";import"./EnMapExt-BT0shwX0.js";import"./DBAccess-D5vxlfsn.js";import"./EntityMyPK-D0wMUuTS.js";import"./Entities-4-e8iIgz.js";import"./Events-D9tOL1Ad.js";import"./BSEntity-Bv1K2Onq.js";import"./EntityOID-BP_FU29r.js";import"./MapData-nTyD1muw.js";import"./EntityNoName-C09S8NE-.js";import"./EnumLab-s73159Ri.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";import"./SFTable-CgYldYQk.js";import"./SFDBSrc-CKRtQrV8.js";class Ft extends _{constructor(){super("GPN_ComponentField");m(this,"ScoreDesc",`
  #### 帮助
  - 评分控件: 对当前记录的数据进行打分的控件.
  - 使用属性可以控制打分的长度，比如：5分，10分.
  - 设置图片:
  - 运行图片：
  #### 数据存储.
  - 设置信息存储在：Sys_MapAttr表里.
  - 数据存储在,控件ID对应的字段里.
    `);m(this,"FrmBtnDesc",`
  #### 帮助
  - 按钮控件: 可以点击后执行Js脚本的控件, 利用onclick来承载编写的js.
  - 应用场景: 使用属性可以控制打分的长度，比如：5分，10分.
  - 如下图:
  - 
  #### 数据存储.
  - 设置信息存储在：Sys_MapAttr表里.
    `);m(this,"FrmLinkDesc",`
  #### 帮助
  - 按钮控件: 可以点击后执行Js脚本的控件, 利用onclick来承载编写的js.
  - 如下图:
  - 
  #### 数据存储.
  - 设置信息存储在：Sys_MapAttr表里.
  - 数据信息存储：无
    `);m(this,"LocationDesc",`
    #### 帮助
    - 按钮控件: 定位信息
    - 如下图:
    - 
    #### 数据存储.
    - 设置信息存储在：Sys_MapAttr表里.
    - 数据信息存储：控件对应的字段.
      `);m(this,"FieldAth",`
  #### 帮助
  - 字段附件; 
  #### 数据存储.
    `);m(this,"NewIntEnum",`
  #### 帮助
  - 填写格式1: 团员,党员,群众
  - 系统解析为: 0是团员， 1是党员，2是群众.
  - 填写格式2: @0=团员@1=党员@2=群众
  - 系统解析为: 10是团员， 20是党员，30是群众，这样就可以自己定义枚举值.
  #### 数据存储
  - int类型的枚举值是常用的数据类型，ccfrom是格式化的存储到数据表里.
  - 创建一个int类型的字段，用于存储枚举的数据.
    `);m(this,"Docs1",`
  #### 帮助 
   - 该表单是固定格式的表单,可以展现4列6列展现.
   - 优点:开发效率高,展现简洁,学习成本低,业务人员可以入手.
   - 缺点:展示样式固定.
  `);m(this,"Docs2",`

  #### 帮助
   - 依托富文本编辑器,实现对表单的编辑.
   - 优点:格式灵活,展现效果随心所欲.
   - 缺点:业务人员入手需要一定的学习成本.
   - 适用于:效果
  `);this.PageTitle="新建字段自定义组件"}Init(){this.AddGroup("A","通用组件"),this.TextBox2_NameNo("ExtScore","评分",this.ScoreDesc,"Score","字段ID","名称","评分"),this.AddIcon("icon-like","ExtScore"),this.TextBox2_NameNo("FrmBtn","按钮",this.FrmBtnDesc,"FrmBtn","组件ID","组件名称","按钮1"),this.AddIcon("icon-drop","FrmBtn"),this.TextBox2_NameNo("FrmLink","超链接",this.FrmLinkDesc,"FrmLink","字段ID","连接标签","我的连接"),this.AddIcon("icon-link","FrmLink"),this.TextBox2_NameNo("Location","定位",this.LocationDesc,"Location","字段ID","名称","定位组件"),this.AddIcon("icon-location-pin","Location"),this.TextBox1_Name("FrmHtml","大块说明",this.HelpUn,"FrmHtml","大块说明"),this.AddIcon("icon-doc","FrmHtml"),this.AddGroup("B","流程组件"),this.TextBox2_NameNo("FlowRefLink","关联流程",this.HelpUn,"FlowRefLink","字段ID","名称","关联流程"),this.AddIcon("icon-share","FlowRefLink"),this.TextBox2_NameNo("BillRefLink","关联单据",this.HelpUn,"BillRefLink","字段ID","名称","关联单据"),this.AddIcon("icon-share","BillRefLink"),this.AddBlank("GovAth","公文正文",this.HelpUn),this.AddIcon("icon-doc","GovAth"),this.AddBlank("WordNum","公文字号",this.HelpUn),this.AddIcon("icon-star","WordNum"),this.AddBlank("FlowBBS","流程评论",this.HelpUn),this.AddIcon("icon-bubble","FlowBBS"),this.TextBox2_NameNo("SignCheck","签批组件",this.HelpUn,"SC","字段ID","名称","签批组件"),this.AddIcon("icon-check","SignCheck"),this.AddGroup("C","实验中"),this.TextBox3_NameNoNote("img","图片",this.HelpUn,"Img","组件ID","图片名称","图片URL","通用图片"),this.AddIcon("icon-picture","img"),this.TextBox2_NameNo("Progress","流程进度图",this.HelpUn,"Progress","字段ID","名称","流程进度图"),this.AddIcon("icon-check","Progress"),this.TextBox2_NameNo("id_card_upload","身份证",this.HelpUn,"Card","组件ID","组件名称","身份证1"),this.AddIcon("icon-user","id_card_upload"),this.TextBox2_NameNo("iframe","框架",this.FieldAth,"Iframe","字段ID","名称","我的框架"),this.AddIcon("icon-loop","iframe")}GenerSorts(){return D(this,null,function*(){const t=this.RequestVal("FrmID"),c=new k;return yield c.Retrieve("FrmID",t,"Idx"),c.filter(n=>n.CtrlType===""||n.CtrlType==="Attr").map(n=>({No:n.PKVal,Name:n.Lab}))})}Save_TextBox_X(t,c,n,h,B){return D(this,null,function*(){if(t==="ExtScore"||t=="FlowRefLink"||t=="BillRefLink"||t=="FrmBtn"||t=="FrmLink"||t=="SignCheck"){const o=this.RequestVal("FrmID"),i=new u;if(i.GroupID=c,i.FK_MapData=o,i.MyPK=o+"_"+h,yield i.IsExits())return new d(I.Message,"字段ID=["+h+"]已经存在");i.KeyOfEn=h,i.Name=n;let r=0;t=="ExtScore"&&(r=101),t=="FlowRefLink"&&(r=200),t=="BillRefLink"&&(r=201),t=="SignCheck"&&(r=a.SignCheck),t=="FrmBtn"&&(r=a.Btn),t=="FrmLink"&&(r=a.HyperLink);const p="TS.FrmUI.SelfCommonent."+t;i.UIContralType=r,i.SetPara("CtrlType",t),i.SetPara("EnName",p),yield i.Insert();const f=F.UrlEn(p,i.MyPK);return new d(I.GoToUrl,f)}if(t==="FlowBBS"||t=="FrmHtml"||t=="Location"||t=="WordNum"||t=="GovAth"){const o=this.RequestVal("FrmID"),i=new u;if(i.GroupID=c,i.Name=this.GetPageName(t),i.FK_MapData=o,i.MyPK=o+"_"+t,yield i.IsExits())return new d(I.Message,"字段ID=["+t+"]已经存在");i.KeyOfEn=t,i.Name=n;let r=0;if(t=="FlowBBS"&&(r=a.FlowBBS),t=="FrmHtml"&&(r=a.FrmHtml),t=="Location"&&(r=a.Location),t=="WordNum"&&(r=a.WordNum),t=="GovAth"&&(r=a.GovDocFile,i.Name="公文正文"),t=="FrmHtml"){const x="HtmlText_"+i.MyPK,l=new y("BP.Sys.MapExt");l.setPKVal(x),(yield l.RetrieveFromDBSources())==0&&(l.MyPK=x,l.FK_MapData=o,l.ExtType="HtmlText",l.ExtModel="HtmlText",l.AttrOfOper=t,yield l.Insert());const A="TS.FrmUI.SelfCommonent."+t;i.UIContralType=r,i.SetPara("CtrlType",t),i.SetPara("EnName",A),yield i.Insert();const S=F.UrlEn(A,x);return new d(I.GoToUrl,S)}const p="TS.FrmUI.SelfCommonent."+t;i.UIContralType=r,i.SetPara("CtrlType",t),i.SetPara("EnName",p),yield i.Insert();const f=F.UrlEn(p,i.MyPK);return new d(I.GoToUrl,f)}if(t==="AthField"){const o=this.RequestVal("FrmID"),i=new u;if(i.GroupID=c,i.FK_MapData=o,i.MyPK=o+"_"+h,yield i.IsExits())return new d(I.Message,"附件ID已经存在");i.KeyOfEn=h,i.Name=n,yield i.Insert();const r=F.UrlEn("TS.FrmUI.MapAttrEnum",i.MyPK);return new d(I.GoToUrl,r)}})}}export{Ft as GPN_ComponentField};
