var w=Object.defineProperty;var P=(I,l,a)=>l in I?w(I,l,{enumerable:!0,configurable:!0,writable:!0,value:a}):I[l]=a;var s=(I,l,a)=>P(I,typeof l!="symbol"?l+"":l,a);var f=(I,l,a)=>new Promise((T,o)=>{var n=r=>{try{i(a.next(r))}catch(m){o(m)}},y=r=>{try{i(a.throw(r))}catch(m){o(m)}},i=r=>r.done?T(r.value):Promise.resolve(r.value).then(n,y);i((a=a.apply(I,l)).next())});import{FrmAttachment as c}from"./FrmAttachment-BZKq_RtW.js";import{X as N,bj as S,G as D,k as F,aB as u,r as G}from"./entry/index-D1KiW6Ye-1772173619516.js";import{GroupField as E,GroupCtrlType as U}from"./GroupField-CtnAntNI.js";import{MapDtl as K}from"./MapDtl-Cv0K0k9Z.js";import{FrmImgAth as _}from"./FrmImgAth-CyazGPsn.js";import{MapData as M}from"./MapData-LaKCjg3t.js";import{b as C}from"./antd-CUTIsBG-.js";import"./vue-B_nnECRD.js";import"./EntityOID-DrWiFFKy.js";import"./EnumLab-CsLi93T0.js";class g extends N{constructor(){super("GPN_DirNew");s(this,"FieldAth",`
#### 附件组件
- **功能说明**: 在表单中创建附件上传组件，支持多种附件类型
- **附件类型**:
  - **字段附件**: 以字段形式显示的附件上传组件，支持多附件上传
  - **表格附件**: 以表格形式显示的附件上传组件，支持多附件管理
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
  - 附件ID必须唯一，不能与表单中其他字段重复
  - 附件大小限制由系统配置决定
  - 建议设置合理的附件存储策略
`);s(this,"NewIntEnum",`
#### 新建Int枚举
- **功能说明**: 创建整数类型的枚举
- **填写格式1（自动分配值）**: 
  - 格式：团员,党员,群众
  - 系统解析：0=团员，1=党员，2=群众
  - 系统自动从0开始分配枚举值
- **填写格式2（自定义值）**: 
  - 格式：@0=团员@1=党员@2=群众
  - 系统解析：0=团员，1=党员，2=群众
  - 可以自定义枚举值，不一定要从0开始
- **数据存储**: 
  - Int类型枚举是常用的数据类型
  - 系统会格式化存储到数据表中
  - 创建一个Int类型的字段用于存储枚举值
`);s(this,"Docs1",`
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
`);s(this,"Docs2",`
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
`);s(this,"HelpDirGroupField",`
#### Dir章节
- **功能说明**: 创建目录章节，用于组织表单内容
- **子级限制**: 
  - Dir章节内的子级只能是：附件、从表、Attr章节、Dir章节、大块文本字段
  - 不能包含普通字段
- **适用场景**: 
  - 需要分组展示表单内容
  - 需要创建多级目录结构
- **注意事项**: 
  - Dir章节主要用于组织结构，不直接存储数据
`);s(this,"HelpDefaultGroupField",`
#### 默认类型章节
- **功能说明**: 创建默认类型的章节（CtrlType为空字符串或null）
- **子级类型**: 
  - 可以是：附件、从表、Attr章节、Dir章节
  - 也可以包含普通字段
- **适用场景**: 
  - 需要灵活组织表单内容的场景
  - 不限制子级类型的场景
- **注意事项**: 
  - 默认类型章节最灵活，可以包含各种类型的子级
`);s(this,"HelpAttrGroupField",`
#### Attr章节
- **功能说明**: 创建属性章节，用于组织表单字段
- **显示方式**: 
  - Attr章节内的字段会显示为小表单的形式
  - 字段以紧凑的方式排列
- **适用场景**: 
  - 需要将相关字段组织在一起
  - 需要紧凑显示多个字段的场景
- **注意事项**: 
  - Attr章节主要用于组织字段，不创建目录结构
`);s(this,"ChapterFrmLinkFrm_Help",`
#### 自定义表单
- **功能说明**: 在目录中创建一个链接到其他表单的章节
- **操作步骤**:
  1. 输入表单ID（必须是已存在的表单）
  2. 输入章节名称
  3. 系统会自动创建链接到该表单的章节
- **适用场景**: 
  - 需要在表单中引用其他表单
  - 需要创建表单间的关联关系
- **注意事项**: 
  - 表单ID必须存在
  - 链接的表单会在当前表单中显示
`);s(this,"Self_Help",`
#### 自定义URL
- **功能说明**: 在目录中创建一个链接到自定义URL的章节
- **操作步骤**:
  1. 输入URL地址
  2. 输入章节名称
  3. 系统会自动创建链接到该URL的章节
- **适用场景**: 
  - 需要链接到外部系统
  - 需要链接到自定义页面
- **注意事项**: 
  - URL必须是有效的地址
  - 可以是相对路径或绝对路径
`);this.PageTitle="新建目录"}Init(){this.AddGroup("A","新建目录"),this.TextBox1_Name("Dir","新建纯目录",this.HelpDirGroupField,"新建纯目录章节","纯目录章节","输入目录名称"),this.TextBox1_Name("Attr","新建Attr章节",this.HelpAttrGroupField,"新建Attr章节","Attr章节","输入目录名称"),this.TextBox2_NameNo("Dtl","新建从表",this.FieldAth,"Dtl","从表ID","名称","从表"),this.TextBox2_NameNo("Ath","新建表格附件",this.FieldAth,"Ath","附件ID","名称","附件"),this.TextBox2_NameNo("ChapterFrmLinkFrm","自定义表单",this.ChapterFrmLinkFrm_Help,"","表单ID","名称","自定义表单"),this.TextBox2_NameNo("Self","自定义URL",this.Self_Help,"","url","名称","自定义Url")}GenerSorts(){return f(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(a,T,o,n,y){return f(this,null,function*(){const i=this.RequestVal("FrmID"),r=new E;r.FrmID=i,r.ParentOID=this.RequestVal("ParentOID");let m="";const p=this.RequestVal("ParentOID"),t=new S;if(a==="field"||a=="FrmAttachmentSingle"){if(t.GroupID=p,t.FK_MapData=i,t.MyPK=i+"_"+n,t.KeyOfEn=n,t.Name=o,(yield t.IsExits())==!0)return new D(F.Error,"附件ID["+t.MyPK+"]已存在");const e=new c;e.MyPK=t.MyPK,(yield t.IsExits())==!1&&(e.FK_MapData=i,e.NoOfObj=n,e.Name=o,e.GroupID=p,e.IsDtlAth=0,a==="field"?t.UploadType=1:t.UploadType=0,yield e.Insert()),a==="field"&&(t.UIContralType=u.AthShow,m="TS.FrmUI.FrmAttachmentExt",t.SetPara("EnName",m)),a==="FrmAttachmentSingle"&&(t.UIContralType=u.AthShow,t.UploadType=0,m="TS.FrmUI.FrmAttachmentExt",t.SetPara("EnName",m)),yield t.Insert()}if(a==="Ath"){t.MyPK=i+"_"+n,m="TS.FrmUI.FrmAttachmentExt",r.Lab=o,r.FrmID=i,r.CtrlID=t.MyPK,r.CtrlType=U.Ath,r.Icon="icon-paper-clip",yield r.Insert();const e=new c;if(e.MyPK=t.MyPK,(yield e.IsExits())==!0)return new D(F.Error,"附件ID["+t.MyPK+"]已存在");e.FK_MapData=i,e.NoOfObj=n,e.Name=o,e.GroupID=r.OID,e.IsDtlAth=0,yield e.Insert();const h="/@/WF/Comm/EnOnly.vue?EnName="+m+"&PKVal="+e.MyPK;return new D(F.GoToUrl,h)}if(a==="write"&&(t.GroupID=p,t.FK_MapData=i,t.MyPK=i+"_"+n,t.KeyOfEn=n,t.Name=o,t.UIContralType=u.HandWriting,m="TS.FrmUI.FrmHandWriting",t.SetPara("EnName",m),yield t.Insert()),a==="image"){if(t.GroupID=p,t.FK_MapData=i,t.MyPK=i+"_"+n,t.KeyOfEn=n,t.Name=o,t.UIContralType=u.FrmImgAth,m="TS.FrmUI.FrmImgAth",t.SetPara("EnName",m),(yield t.IsExits())==!0)return new D(F.Error,"附件ID["+t.MyPK+"]已存在");const e=new _;e.MyPK=t.MyPK,(yield t.IsExits())==!1&&(e.FK_MapData=i,e.CtrlID=n,e.Name=o,e.GroupID=p,e.IsDtlAth=0,yield e.Insert()),yield t.Insert()}if(a==="office"&&(t.GroupID=p,t.FK_MapData=i,t.MyPK=i+"_"+n,t.KeyOfEn=n,t.Name=o,t.UIContralType=u.GovDocFile,m="TS.FrmUI.MapAttrGovDocFile",t.SetPara("EnName",m),yield t.Insert()),a==="Dtl"){const e=new K;if(e.No=i+n,yield e.IsExits()){C.info(n+"已经存在");return}e.Name=o,e.FK_MapData=i,e.PTable=e.No,r.Lab=e.Name,r.CtrlType="Dtl",r.CtrlID=e.No,r.Icon="icon-list",yield r.Insert(),e.GroupField=r.OID,yield e.Insert(),m="TS.Frm.MapDtlExt";const h="/@/WF/Comm/EnOnly.vue?EnName="+m+"&PKVal="+e.No;return new D(F.GoToUrl,h)}if(a==="Dir"&&(r.Lab=o,r.CtrlType="Dir",r.SetPara("EnName","TS.FrmUI.GroupField"),yield r.Insert()),a==="Attr"&&(r.Lab=o,r.CtrlType="Attr",r.SetPara("EnName","TS.FrmUI.GroupField"),yield r.Insert()),a==="Self"&&(r.Lab=o,r.CtrlType="ChapterFrmSelfUrl",r.CtrlID=n,r.SetPara("EnName","TS.FrmUI.GroupField"),r.Icon="icon-link",yield r.Insert()),a==="ChapterFrmLinkFrm"){const e=new M(i);if(e.No=n,(yield e.RetrieveFromDBSources())==0)return"err@表单ID输入错误.";r.Lab=o,r.CtrlType="ChapterFrmLinkFrm",r.CtrlID=n,r.SetPara("EnName","TS.FrmUI.GroupField"),r.Icon="icon-cup",yield r.Insert()}const A=G.UrlEn(r.GetParaString("EnName",""),r.OID);return new D(F.GoToUrl,A)})}}export{g as GPN_DirNew};
