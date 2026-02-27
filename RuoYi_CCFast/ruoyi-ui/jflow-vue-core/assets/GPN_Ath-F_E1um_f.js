var K=Object.defineProperty;var T=(l,I,e)=>I in l?K(l,I,{enumerable:!0,configurable:!0,writable:!0,value:e}):l[I]=e;var p=(l,I,e)=>T(l,typeof I!="symbol"?I+"":I,e);var f=(l,I,e)=>new Promise((c,s)=>{var n=o=>{try{r(e.next(o))}catch(i){s(i)}},u=o=>{try{r(e.throw(o))}catch(i){s(i)}},r=o=>o.done?c(o.value):Promise.resolve(o.value).then(n,u);r((e=e.apply(l,I)).next())});import{FrmAttachment as A}from"./FrmAttachment-BZKq_RtW.js";import{X as d,bj as M,G as h,k as D,aB as F}from"./entry/index-D1KiW6Ye-1772173619516.js";import{GroupField as y,GroupCtrlType as N}from"./GroupField-CtnAntNI.js";import{MapDtl as E}from"./MapDtl-Cv0K0k9Z.js";import{FrmImgAth as _}from"./FrmImgAth-CyazGPsn.js";import{b as G}from"./antd-CUTIsBG-.js";import"./vue-B_nnECRD.js";import"./EntityOID-DrWiFFKy.js";import"./MapData-LaKCjg3t.js";import"./EnumLab-CsLi93T0.js";class V extends d{constructor(){super("GPN_Ath");p(this,"FieldAth",`
#### 附件组件
- **功能说明**: 在表单中创建附件上传组件，支持多种附件类型
- **附件类型**:
  - **字段附件**: 以字段形式显示的附件上传组件，支持多附件上传
  - **表格附件**: 以表格形式显示的附件上传组件，支持多附件管理
  - **图片附件**: 专门用于图片上传的附件组件，支持图片预览
  - **写字板**: 手写签名组件，支持手写输入和保存
- **操作步骤**:
  1. 选择附件类型
  2. 输入字段ID（英文，用于数据库存储）
  3. 输入附件名称（中文，用于界面显示）
  4. 系统自动创建附件组件
- **数据存储**: 
  - 附件默认保存在Web服务器上
  - 可以配置保存到FTP服务器，FTP服务器连接配置在全局配置文件中
  - 如果需要保存到数据库，需要考虑数据库存储与备份，文件将存储在 Sys_FrmAttachmentDB 表中
- **图例**: 
  ![附件组件示例](./resource/WF/Admin/FrmLogic/SFTable/Img/Ath1.png "屏幕截图.png")
- **注意事项**: 
  - 字段ID必须唯一，不能与表单中其他字段重复
  - 附件大小限制由系统配置决定
  - 建议设置合理的附件存储策略
`);p(this,"NewIntEnum",`
  #### 帮助
  - 填写格式1: 团员,党员,群众
  - 系统解析为: 0是团员，1是党员，2是群众.
  - 填写格式2: @0=团员@1=党员@2=群众
  - 系统解析为: 0是团员，1是党员，2是群众，这样就可以自己定义枚举值.
  #### 数据存储
  - int类型的枚举值是常用的数据类型，ccfrom是格式化的存储到数据表里.
  - 创建一个int类型的字段，用于存储枚举的数据.
    `);p(this,"Docs1",`
  #### 帮助 
   - 该表单是固定格式的表单,可以展现4列6列展现.
   - 优点:开发效率高,展现简洁,学习成本低,业务人员可以入手.
   - 缺点:展示样式固定.
  `);p(this,"Docs2",`

  #### 帮助
   - 依托富文本编辑器,实现对表单的编辑.
   - 优点:格式灵活,展现效果随心所欲.
   - 缺点:业务人员入手需要一定的学习成本.
   - 适用于:效果
    
  `);this.PageTitle="附件组件"}Init(){this.AddGroup("A","附件"),this.TextBox2_NameNo("field","字段附件",this.FieldAth,"Ath","字段ID","附件名称","我的附件"),this.AddIcon("iconfont icon-attach","field"),this.TextBox2_NameNo("table","表格附件",this.FieldAth,"Ath","字段ID","附件名称","表格附件"),this.AddIcon("iconfont icon-biaogefujian","table"),this.TextBox2_NameNo("image","图片附件",this.FieldAth,"Ath","字段ID","附件名称","我的图片"),this.AddIcon("iconfont icon-tupianfujian","image"),this.TextBox2_NameNo("write","写字板",this.FieldAth,"Ath","字段ID","写字板名称","写字板"),this.AddIcon("iconfont icon-xiezi","write")}GenerSorts(){return f(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,c,s,n,u){return f(this,null,function*(){const r=this.RequestVal("FrmID"),o=this.RequestVal("GroupField");let i="";const t=new M;if(e==="field"||e=="FrmAttachmentSingle"){if(t.GroupID=o,t.FK_MapData=r,t.MyPK=r+"_"+n,t.KeyOfEn=n,t.Name=s,(yield t.IsExits())==!0)return new h(D.Error,"附件ID["+t.MyPK+"]已存在");const a=new A;a.MyPK=t.MyPK,(yield t.IsExits())==!1&&(a.FK_MapData=r,a.NoOfObj=n,a.Name=s,a.GroupID=o,a.IsDtlAth=0,e==="field"?t.UploadType=1:t.UploadType=0,yield a.Insert()),e==="field"&&(t.UIContralType=F.AthShow,i="TS.FrmUI.FrmAttachmentExt",t.SetPara("EnName",i)),e==="FrmAttachmentSingle"&&(t.UIContralType=F.AthShow,t.UploadType=0,i="TS.FrmUI.FrmAttachmentExt",t.SetPara("EnName",i)),yield t.Insert()}if(e==="table"){t.GroupID=o,t.FK_MapData=r,t.MyPK=r+"_"+n,i="TS.FrmUI.FrmAttachmentExt";const a=new y;a.Lab=s,a.FrmID=r,a.CtrlID=t.MyPK,a.CtrlType=N.Ath,yield a.Insert();const m=new A;if(m.MyPK=t.MyPK,(yield m.IsExits())==!0)return new h(D.Error,"附件ID["+t.MyPK+"]已存在");m.FK_MapData=r,m.NoOfObj=n,m.Name=s,m.GroupID=a.OID,m.IsDtlAth=0,yield m.Insert()}if(e==="write"&&(t.GroupID=o,t.FK_MapData=r,t.MyPK=r+"_"+n,t.KeyOfEn=n,t.Name=s,t.UIContralType=F.HandWriting,i="TS.FrmUI.FrmHandWriting",t.SetPara("EnName",i),yield t.Insert()),e==="image"){if(t.GroupID=o,t.FK_MapData=r,t.MyPK=r+"_"+n,t.KeyOfEn=n,t.Name=s,t.UIContralType=F.FrmImgAth,i="TS.FrmUI.FrmImgAth",t.SetPara("EnName",i),(yield t.IsExits())==!0)return new h(D.Error,"附件ID["+t.MyPK+"]已存在");const a=new _;a.MyPK=t.MyPK,(yield t.IsExits())==!1&&(a.FK_MapData=r,a.CtrlID=n,a.Name=s,a.GroupID=o,a.IsDtlAth=0,yield a.Insert()),yield t.Insert()}if(e==="office"&&(t.GroupID=o,t.FK_MapData=r,t.MyPK=r+"_"+n,t.KeyOfEn=n,t.Name=s,t.UIContralType=F.GovDocFile,i="TS.FrmUI.MapAttrGovDocFile",t.SetPara("EnName",i),yield t.Insert()),e==="Dtl"){const a=new E;if(a.No=r+n,yield a.IsExits()){G.info(n+"已经存在");return}a.Name=s,a.FK_MapData=r,a.PTable=a.No;const m=new y;m.Lab=a.Name,m.FrmID=a.FK_MapData,m.CtrlType="Dtl",m.CtrlID=a.No,yield m.Insert(),a.GroupField=m.OID,yield a.Insert(),i="TS.Frm.MapDtlExt";const P="/@/WF/Comm/En.vue?EnName="+i+"&PKVal="+a.No;return new h(D.GoToUrl,P)}const w="/@/WF/Comm/En.vue?EnName="+i+"&PKVal="+t.MyPK;return new h(D.GoToUrl,w)})}}export{V as GPN_Ath};
