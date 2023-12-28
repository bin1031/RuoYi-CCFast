var N=Object.defineProperty;var P=(l,I,a)=>I in l?N(l,I,{enumerable:!0,configurable:!0,writable:!0,value:a}):l[I]=a;var p=(l,I,a)=>(P(l,typeof I!="symbol"?I+"":I,a),a);var f=(l,I,a)=>new Promise((u,s)=>{var o=n=>{try{r(a.next(n))}catch(i){s(i)}},y=n=>{try{r(a.throw(n))}catch(i){s(i)}},r=n=>n.done?u(n.value):Promise.resolve(n.value).then(o,y);r((a=a.apply(l,I)).next())});import{fc as T,eZ as h,ad as D,bL as F,s as M}from"./index-68beeb37.js";import{FrmAttachment as A}from"./FrmAttachment-a2a87763.js";import{MapAttr as E}from"./MapAttr-b9cf931d.js";import{GroupField as w,GroupCtrlType as _}from"./GroupField-6891f435.js";import{MapDtl as x}from"./MapDtl-427ad2c8.js";import{FrmImgAth as d}from"./FrmImgAth-809bd80b.js";import"./Events-141c34ea.js";import"./BSEntity-04e1e554.js";import"./EntityOID-2501db27.js";import"./MapData-cb0a3315.js";class V extends T{constructor(){super("GPN_Ath");p(this,"FieldAth",`
  #### 帮助
  - 字段附件，附件以字段名的形式在页面中显示; 
  #### 图例
  ![输入图片说明](/resource/WF/Admin/FrmLogic/SFTable/Img/Ath1.png "屏幕截图.png") 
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
    
  `);this.PageTitle="附件从表"}Init(){this.AddGroup("A","附件"),this.TextBox2_NameNo("field","字段附件",this.FieldAth,"Ath","字段ID","附件名称","我的附件"),this.TextBox2_NameNo("table","表格附件",this.FieldAth,"Ath","字段ID","附件名称","表格附件"),this.TextBox2_NameNo("image","图片附件",this.FieldAth,"Ath","字段ID","附件名称","我的图片"),this.TextBox2_NameNo("write","写字板",this.FieldAth,"Ath","字段ID","写字板名称","写字板"),this.TextBox2_NameNo("office","公文附件",this.FieldAth,"Ath","字段ID","附件名称","公文附件")}GenerSorts(){return f(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(a,u,s,o,y){return f(this,null,function*(){const r=this.RequestVal("FrmID"),n=this.RequestVal("GroupField");let i="";const t=new E;if(a==="field"||a=="FrmAttachmentSingle"){if(t.GroupID=n,t.FK_MapData=r,t.MyPK=r+"_"+o,t.KeyOfEn=o,t.Name=s,(yield t.IsExits())==!0)return new h(D.Error,"附件ID["+t.MyPK+"]已存在");const e=new A;e.MyPK=t.MyPK,(yield t.IsExits())==!1&&(e.FK_MapData=r,e.NoOfObj=o,e.Name=s,e.GroupID=n,e.IsDtlAth=0,a==="field"?t.UploadType=1:t.UploadType=0,yield e.Insert()),a==="field"&&(t.UIContralType=F.AthShow,i="TS.FrmUI.FrmAttachmentExt",t.SetPara("EnName",i)),a==="FrmAttachmentSingle"&&(t.UIContralType=F.AthShow,t.UploadType=0,i="TS.FrmUI.FrmAttachmentExt",t.SetPara("EnName",i)),yield t.Insert()}if(a==="table"){t.GroupID=n,t.FK_MapData=r,t.MyPK=r+"_"+o,i="TS.FrmUI.FrmAttachmentExt";const e=new w;e.Lab=s,e.FrmID=r,e.CtrlID=t.MyPK,e.CtrlType=_.Ath,yield e.Insert();const m=new A;if(m.MyPK=t.MyPK,(yield m.IsExits())==!0)return new h(D.Error,"附件ID["+t.MyPK+"]已存在");m.FK_MapData=r,m.NoOfObj=o,m.Name=s,m.GroupID=e.OID,m.IsDtlAth=0,yield m.Insert()}if(a==="write"&&(t.GroupID=n,t.FK_MapData=r,t.MyPK=r+"_"+o,t.KeyOfEn=o,t.Name=s,t.UIContralType=F.HandWriting,i="TS.FrmUI.FrmHandWriting",t.SetPara("EnName",i),yield t.Insert()),a==="image"){if(t.GroupID=n,t.FK_MapData=r,t.MyPK=r+"_"+o,t.KeyOfEn=o,t.Name=s,t.UIContralType=F.FrmImgAth,i="TS.FrmUI.FrmImgAth",t.SetPara("EnName",i),(yield t.IsExits())==!0)return new h(D.Error,"附件ID["+t.MyPK+"]已存在");const e=new d;e.MyPK=t.MyPK,(yield t.IsExits())==!1&&(e.FK_MapData=r,e.CtrlID=o,e.Name=s,e.GroupID=n,e.IsDtlAth=0,yield e.Insert()),yield t.Insert()}if(a==="office"&&(t.GroupID=n,t.FK_MapData=r,t.MyPK=r+"_"+o,t.KeyOfEn=o,t.Name=s,t.UIContralType=F.GovDocFile,i="TS.FrmUI.MapAttrGovDocFile",t.SetPara("EnName",i),yield t.Insert()),a==="Dtl"){const e=new x;if(e.No=r+o,yield e.IsExits()){M.info(o+"已经存在");return}e.Name=s,e.FK_MapData=r,e.PTable=e.No;const m=new w;m.Lab=e.Name,m.FrmID=e.FK_MapData,m.CtrlType="Dtl",m.CtrlID=e.No,yield m.Insert(),e.GroupField=m.OID,yield e.Insert(),i="TS.Frm.MapDtlExt";const K="/@/WF/Comm/En.vue?EnName="+i+"&PKVal="+e.No;return new h(D.GoToUrl,K)}const c="/@/WF/Comm/En.vue?EnName="+i+"&PKVal="+t.MyPK;return new h(D.GoToUrl,c)})}}export{V as GPN_Ath};
