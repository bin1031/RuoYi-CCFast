var P=Object.defineProperty;var M=(I,s,a)=>s in I?P(I,s,{enumerable:!0,configurable:!0,writable:!0,value:a}):I[s]=a;var l=(I,s,a)=>(M(I,typeof s!="symbol"?s+"":s,a),a);var h=(I,s,a)=>new Promise((u,p)=>{var o=m=>{try{e(a.next(m))}catch(i){p(i)}},y=m=>{try{e(a.throw(m))}catch(i){p(i)}},e=m=>m.done?u(m.value):Promise.resolve(m.value).then(o,y);e((a=a.apply(I,s)).next())});import{FrmAttachment as w}from"./FrmAttachment-CXonBmmU.js";import{a as T}from"./Map-CV7g1c7m.js";import{GroupField as A,GroupCtrlType as N}from"./GroupField-BtAPD2GK.js";import{MapDtl as E}from"./MapDtl-BzJYVPUz.js";import{UIContralType as D}from"./EnumLab-DyYKi7wT.js";import{PageBaseGroupNew as _,GPNReturnObj as F,GPNReturnType as f}from"./PageBaseGroupNew-C_RT4dOi.js";import{FrmImgAth as G}from"./FrmImgAth-BujCPtkz.js";import{f as x}from"./antd-BpIQzwDt.js";import"./UAC-VFI77870.js";import"./entry/index-DYiKYbb9-1712995621163.js";import"./vue-D_JyjWda.js";import"./EntityMyPK-CRo-VxAb.js";import"./DataType-Co6YmCWq.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-D34y_6Wk.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-BTQWhsy5.js";import"./Entities-Cvq59Y9g.js";import"./Attrs-BJGdUTzy.js";import"./Attr-DcpvuTNZ.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D_U-k6Wz.js";import"./EnMapExt-CZrMjlo3.js";import"./EntityNoName-BwMautX2.js";import"./BSEntity-DPXERJ0s.js";import"./Events-D9tOL1Ad.js";import"./EntityOID-S-VVJrJz.js";import"./MapData-BzI_22Ss.js";import"./EnumLab-s73159Ri.js";import"./GloComm-Bf03pjTs.js";import"./FrmTrack-Crc_RKAG.js";import"./DBAccess-CKvFHTuI.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";class ht extends _{constructor(){super("GPN_Ath");l(this,"FieldAth",`
  #### 帮助
  - 字段附件，附件以字段名的形式在页面中显示; 
  #### 图例
  ![输入图片说明](/resource/WF/Admin/FrmLogic/SFTable/Img/Ath1.png "屏幕截图.png") 
  #### 数据存储
  - 附件的默认保存在web服务器上。
  - 可以保存到ftp服务器上, ftp的服务器的连接配置在全局的配置文件中。
  - 如果需要保存到数据库，就需要考虑数据库的存储与备份的问题，文件将会存储在 Sys_FrmAttachmentDB 表中。
 
    `);l(this,"NewIntEnum",`
  #### 帮助
  - 填写格式1: 团员,党员,群众
  - 系统解析为: 0是团员，1是党员，2是群众.
  - 填写格式2: @0=团员@1=党员@2=群众
  - 系统解析为: 0是团员，1是党员，2是群众，这样就可以自己定义枚举值.
  #### 数据存储
  - int类型的枚举值是常用的数据类型，ccfrom是格式化的存储到数据表里.
  - 创建一个int类型的字段，用于存储枚举的数据.
    `);l(this,"Docs1",`
  #### 帮助 
   - 该表单是固定格式的表单,可以展现4列6列展现.
   - 优点:开发效率高,展现简洁,学习成本低,业务人员可以入手.
   - 缺点:展示样式固定.
  `);l(this,"Docs2",`

  #### 帮助
   - 依托富文本编辑器,实现对表单的编辑.
   - 优点:格式灵活,展现效果随心所欲.
   - 缺点:业务人员入手需要一定的学习成本.
   - 适用于:效果
    
  `);this.PageTitle="附件从表"}Init(){this.AddGroup("A","附件"),this.TextBox2_NameNo("field","字段附件",this.FieldAth,"Ath","字段ID","附件名称","我的附件"),this.TextBox2_NameNo("table","表格附件",this.FieldAth,"Ath","字段ID","附件名称","表格附件"),this.TextBox2_NameNo("image","图片附件",this.FieldAth,"Ath","字段ID","附件名称","我的图片"),this.TextBox2_NameNo("write","写字板",this.FieldAth,"Ath","字段ID","写字板名称","写字板")}GenerSorts(){return h(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(a,u,p,o,y){return h(this,null,function*(){const e=this.RequestVal("FrmID"),m=this.RequestVal("GroupField");let i="";const t=new T;if(a==="field"||a=="FrmAttachmentSingle"){if(t.GroupID=m,t.FK_MapData=e,t.MyPK=e+"_"+o,t.KeyOfEn=o,t.Name=p,(yield t.IsExits())==!0)return new F(f.Error,"附件ID["+t.MyPK+"]已存在");const r=new w;r.MyPK=t.MyPK,(yield t.IsExits())==!1&&(r.FK_MapData=e,r.NoOfObj=o,r.Name=p,r.GroupID=m,r.IsDtlAth=0,a==="field"?t.UploadType=1:t.UploadType=0,yield r.Insert()),a==="field"&&(t.UIContralType=D.AthShow,i="TS.FrmUI.FrmAttachmentExt",t.SetPara("EnName",i)),a==="FrmAttachmentSingle"&&(t.UIContralType=D.AthShow,t.UploadType=0,i="TS.FrmUI.FrmAttachmentExt",t.SetPara("EnName",i)),yield t.Insert()}if(a==="table"){t.GroupID=m,t.FK_MapData=e,t.MyPK=e+"_"+o,i="TS.FrmUI.FrmAttachmentExt";const r=new A;r.Lab=p,r.FrmID=e,r.CtrlID=t.MyPK,r.CtrlType=N.Ath,yield r.Insert();const n=new w;if(n.MyPK=t.MyPK,(yield n.IsExits())==!0)return new F(f.Error,"附件ID["+t.MyPK+"]已存在");n.FK_MapData=e,n.NoOfObj=o,n.Name=p,n.GroupID=r.OID,n.IsDtlAth=0,yield n.Insert()}if(a==="write"&&(t.GroupID=m,t.FK_MapData=e,t.MyPK=e+"_"+o,t.KeyOfEn=o,t.Name=p,t.UIContralType=D.HandWriting,i="TS.FrmUI.FrmHandWriting",t.SetPara("EnName",i),yield t.Insert()),a==="image"){if(t.GroupID=m,t.FK_MapData=e,t.MyPK=e+"_"+o,t.KeyOfEn=o,t.Name=p,t.UIContralType=D.FrmImgAth,i="TS.FrmUI.FrmImgAth",t.SetPara("EnName",i),(yield t.IsExits())==!0)return new F(f.Error,"附件ID["+t.MyPK+"]已存在");const r=new G;r.MyPK=t.MyPK,(yield t.IsExits())==!1&&(r.FK_MapData=e,r.CtrlID=o,r.Name=p,r.GroupID=m,r.IsDtlAth=0,yield r.Insert()),yield t.Insert()}if(a==="office"&&(t.GroupID=m,t.FK_MapData=e,t.MyPK=e+"_"+o,t.KeyOfEn=o,t.Name=p,t.UIContralType=D.GovDocFile,i="TS.FrmUI.MapAttrGovDocFile",t.SetPara("EnName",i),yield t.Insert()),a==="Dtl"){const r=new E;if(r.No=e+o,yield r.IsExits()){x.info(o+"已经存在");return}r.Name=p,r.FK_MapData=e,r.PTable=r.No;const n=new A;n.Lab=r.Name,n.FrmID=r.FK_MapData,n.CtrlType="Dtl",n.CtrlID=r.No,yield n.Insert(),r.GroupField=n.OID,yield r.Insert(),i="TS.Frm.MapDtlExt";const K="/@/WF/Comm/En.vue?EnName="+i+"&PKVal="+r.No;return new F(f.GoToUrl,K)}const c="/@/WF/Comm/En.vue?EnName="+i+"&PKVal="+t.MyPK;return new F(f.GoToUrl,c)})}}export{ht as GPN_Ath};
