var P=Object.defineProperty;var d=(l,I,e)=>I in l?P(l,I,{enumerable:!0,configurable:!0,writable:!0,value:e}):l[I]=e;var p=(l,I,e)=>d(l,typeof I!="symbol"?I+"":I,e);var F=(l,I,e)=>new Promise((c,s)=>{var o=n=>{try{r(e.next(n))}catch(i){s(i)}},u=n=>{try{r(e.throw(n))}catch(i){s(i)}},r=n=>n.done?c(n.value):Promise.resolve(n.value).then(o,u);r((e=e.apply(l,I)).next())});import{FrmAttachment as A}from"./FrmAttachment-D9qWY4m7.js";import{MapAttr as M}from"./MapAttr-D8CQNjNz.js";import{GroupField as w,GroupCtrlType as T}from"./GroupField-D0Ks7ltt.js";import{MapDtl as N}from"./MapDtl-DX7az7S-.js";import{P as E,G as f,o as h,aW as D}from"./entry/index-BYomc_Fl-1749084528906.js";import{FrmImgAth as _}from"./FrmImgAth-bCj2JLVQ.js";import{b as G}from"./antd-KleDYVtK.js";import"./vue-DEq9IAYv.js";import"./Events-D9tOL1Ad.js";import"./form-pA-UwV0J.js";import"./EntityOID-D06tFFPK.js";import"./MapData-CacT8lkr.js";import"./EnumLab-CsLi93T0.js";class H extends E{constructor(){super("GPN_Ath");p(this,"FieldAth",`
  #### 帮助
  - 字段附件，附件以字段名的形式在页面中显示; 
  #### 图例
  ![输入图片说明](./resource/WF/Admin/FrmLogic/SFTable/Img/Ath1.png "屏幕截图.png") 
  #### 数据存储
  - 附件的默认保存在web服务器上。
  - 可以保存到ftp服务器上, ftp的服务器的连接配置在全局的配置文件中。
  - 如果需要保存到数据库，就需要考虑数据库的存储与备份的问题，文件将会存储在 Sys_FrmAttachmentDB 表中。
 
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
    
  `);this.PageTitle="附件从表"}Init(){this.AddGroup("A","附件"),this.TextBox2_NameNo("field","字段附件",this.FieldAth,"Ath","字段ID","附件名称","我的附件"),this.AddIcon("iconfont icon-attach","field"),this.TextBox2_NameNo("table","表格附件",this.FieldAth,"Ath","字段ID","附件名称","表格附件"),this.AddIcon("iconfont icon-biaogefujian","table"),this.TextBox2_NameNo("image","图片附件",this.FieldAth,"Ath","字段ID","附件名称","我的图片"),this.AddIcon("iconfont icon-tupianfujian","image"),this.TextBox2_NameNo("write","写字板",this.FieldAth,"Ath","字段ID","写字板名称","写字板"),this.AddIcon("iconfont icon-xiezi","write")}GenerSorts(){return F(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,c,s,o,u){return F(this,null,function*(){const r=this.RequestVal("FrmID"),n=this.RequestVal("GroupField");let i="";const t=new M;if(e==="field"||e=="FrmAttachmentSingle"){if(t.GroupID=n,t.FK_MapData=r,t.MyPK=r+"_"+o,t.KeyOfEn=o,t.Name=s,(yield t.IsExits())==!0)return new f(h.Error,"附件ID["+t.MyPK+"]已存在");const a=new A;a.MyPK=t.MyPK,(yield t.IsExits())==!1&&(a.FK_MapData=r,a.NoOfObj=o,a.Name=s,a.GroupID=n,a.IsDtlAth=0,e==="field"?t.UploadType=1:t.UploadType=0,yield a.Insert()),e==="field"&&(t.UIContralType=D.AthShow,i="TS.FrmUI.FrmAttachmentExt",t.SetPara("EnName",i)),e==="FrmAttachmentSingle"&&(t.UIContralType=D.AthShow,t.UploadType=0,i="TS.FrmUI.FrmAttachmentExt",t.SetPara("EnName",i)),yield t.Insert()}if(e==="table"){t.GroupID=n,t.FK_MapData=r,t.MyPK=r+"_"+o,i="TS.FrmUI.FrmAttachmentExt";const a=new w;a.Lab=s,a.FrmID=r,a.CtrlID=t.MyPK,a.CtrlType=T.Ath,yield a.Insert();const m=new A;if(m.MyPK=t.MyPK,(yield m.IsExits())==!0)return new f(h.Error,"附件ID["+t.MyPK+"]已存在");m.FK_MapData=r,m.NoOfObj=o,m.Name=s,m.GroupID=a.OID,m.IsDtlAth=0,yield m.Insert()}if(e==="write"&&(t.GroupID=n,t.FK_MapData=r,t.MyPK=r+"_"+o,t.KeyOfEn=o,t.Name=s,t.UIContralType=D.HandWriting,i="TS.FrmUI.FrmHandWriting",t.SetPara("EnName",i),yield t.Insert()),e==="image"){if(t.GroupID=n,t.FK_MapData=r,t.MyPK=r+"_"+o,t.KeyOfEn=o,t.Name=s,t.UIContralType=D.FrmImgAth,i="TS.FrmUI.FrmImgAth",t.SetPara("EnName",i),(yield t.IsExits())==!0)return new f(h.Error,"附件ID["+t.MyPK+"]已存在");const a=new _;a.MyPK=t.MyPK,(yield t.IsExits())==!1&&(a.FK_MapData=r,a.CtrlID=o,a.Name=s,a.GroupID=n,a.IsDtlAth=0,yield a.Insert()),yield t.Insert()}if(e==="office"&&(t.GroupID=n,t.FK_MapData=r,t.MyPK=r+"_"+o,t.KeyOfEn=o,t.Name=s,t.UIContralType=D.GovDocFile,i="TS.FrmUI.MapAttrGovDocFile",t.SetPara("EnName",i),yield t.Insert()),e==="Dtl"){const a=new N;if(a.No=r+o,yield a.IsExits()){G.info(o+"已经存在");return}a.Name=s,a.FK_MapData=r,a.PTable=a.No;const m=new w;m.Lab=a.Name,m.FrmID=a.FK_MapData,m.CtrlType="Dtl",m.CtrlID=a.No,yield m.Insert(),a.GroupField=m.OID,yield a.Insert(),i="TS.Frm.MapDtlExt";const K="/@/WF/Comm/En.vue?EnName="+i+"&PKVal="+a.No;return new f(h.GoToUrl,K)}const y="/@/WF/Comm/En.vue?EnName="+i+"&PKVal="+t.MyPK;return new f(h.GoToUrl,y)})}}export{H as GPN_Ath};
