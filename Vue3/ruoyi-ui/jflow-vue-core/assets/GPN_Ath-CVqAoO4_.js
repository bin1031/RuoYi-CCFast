var P=Object.defineProperty;var M=(I,s,e)=>s in I?P(I,s,{enumerable:!0,configurable:!0,writable:!0,value:e}):I[s]=e;var l=(I,s,e)=>(M(I,typeof s!="symbol"?s+"":s,e),e);var h=(I,s,e)=>new Promise((u,p)=>{var o=m=>{try{a(e.next(m))}catch(i){p(i)}},y=m=>{try{a(e.throw(m))}catch(i){p(i)}},a=m=>m.done?u(m.value):Promise.resolve(m.value).then(o,y);a((e=e.apply(I,s)).next())});import{FrmAttachment as w}from"./FrmAttachment-BLNVbx6D.js";import{MapAttr as T}from"./MapAttr-By9RhnnK.js";import{GroupField as A,GroupCtrlType as N}from"./GroupField-CYmMYO8C.js";import{MapDtl as E}from"./MapDtl-ChVRuQ2x.js";import{UIContralType as D}from"./EnumLab-DyYKi7wT.js";import{PageBaseGroupNew as _,GPNReturnObj as F,GPNReturnType as f}from"./PageBaseGroupNew-rA65ZHaj.js";import{FrmImgAth as G}from"./FrmImgAth-Bg13tDdX.js";import{f as x}from"./antd-DOCjsV4W.js";import"./UAC-BKWMK1_Q.js";import"./entry/index-C7Nxf_nc-1712545174056.js";import"./vue-D_JyjWda.js";import"./Map-CxAiKTAd.js";import"./Attrs-DwYWfaos.js";import"./DataType-DLHOqlKk.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-CB2hVmIm.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-C9c3Ls-H.js";import"./RefMethod-DV_grMzs.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-fotiapvE.js";import"./EnMapExt-_2iDRNkm.js";import"./EntityMyPK-DjObvKaj.js";import"./Entities-CWTuYybL.js";import"./Events-D9tOL1Ad.js";import"./BSEntity-CrY6xuqO.js";import"./EntityOID-DjV3TxGB.js";import"./MapData-BkTKE_NA.js";import"./EntityNoName-BQlRc5nK.js";import"./EnumLab-s73159Ri.js";import"./GloComm-goSrg7W5.js";import"./FrmTrack-C_wTi0jE.js";import"./DBAccess-D6RZ6YH6.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";class ut extends _{constructor(){super("GPN_Ath");l(this,"FieldAth",`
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
    
  `);this.PageTitle="附件从表"}Init(){this.AddGroup("A","附件"),this.TextBox2_NameNo("field","字段附件",this.FieldAth,"Ath","字段ID","附件名称","我的附件"),this.TextBox2_NameNo("table","表格附件",this.FieldAth,"Ath","字段ID","附件名称","表格附件"),this.TextBox2_NameNo("image","图片附件",this.FieldAth,"Ath","字段ID","附件名称","我的图片"),this.TextBox2_NameNo("write","写字板",this.FieldAth,"Ath","字段ID","写字板名称","写字板")}GenerSorts(){return h(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,u,p,o,y){return h(this,null,function*(){const a=this.RequestVal("FrmID"),m=this.RequestVal("GroupField");let i="";const t=new T;if(e==="field"||e=="FrmAttachmentSingle"){if(t.GroupID=m,t.FK_MapData=a,t.MyPK=a+"_"+o,t.KeyOfEn=o,t.Name=p,(yield t.IsExits())==!0)return new F(f.Error,"附件ID["+t.MyPK+"]已存在");const r=new w;r.MyPK=t.MyPK,(yield t.IsExits())==!1&&(r.FK_MapData=a,r.NoOfObj=o,r.Name=p,r.GroupID=m,r.IsDtlAth=0,e==="field"?t.UploadType=1:t.UploadType=0,yield r.Insert()),e==="field"&&(t.UIContralType=D.AthShow,i="TS.FrmUI.FrmAttachmentExt",t.SetPara("EnName",i)),e==="FrmAttachmentSingle"&&(t.UIContralType=D.AthShow,t.UploadType=0,i="TS.FrmUI.FrmAttachmentExt",t.SetPara("EnName",i)),yield t.Insert()}if(e==="table"){t.GroupID=m,t.FK_MapData=a,t.MyPK=a+"_"+o,i="TS.FrmUI.FrmAttachmentExt";const r=new A;r.Lab=p,r.FrmID=a,r.CtrlID=t.MyPK,r.CtrlType=N.Ath,yield r.Insert();const n=new w;if(n.MyPK=t.MyPK,(yield n.IsExits())==!0)return new F(f.Error,"附件ID["+t.MyPK+"]已存在");n.FK_MapData=a,n.NoOfObj=o,n.Name=p,n.GroupID=r.OID,n.IsDtlAth=0,yield n.Insert()}if(e==="write"&&(t.GroupID=m,t.FK_MapData=a,t.MyPK=a+"_"+o,t.KeyOfEn=o,t.Name=p,t.UIContralType=D.HandWriting,i="TS.FrmUI.FrmHandWriting",t.SetPara("EnName",i),yield t.Insert()),e==="image"){if(t.GroupID=m,t.FK_MapData=a,t.MyPK=a+"_"+o,t.KeyOfEn=o,t.Name=p,t.UIContralType=D.FrmImgAth,i="TS.FrmUI.FrmImgAth",t.SetPara("EnName",i),(yield t.IsExits())==!0)return new F(f.Error,"附件ID["+t.MyPK+"]已存在");const r=new G;r.MyPK=t.MyPK,(yield t.IsExits())==!1&&(r.FK_MapData=a,r.CtrlID=o,r.Name=p,r.GroupID=m,r.IsDtlAth=0,yield r.Insert()),yield t.Insert()}if(e==="office"&&(t.GroupID=m,t.FK_MapData=a,t.MyPK=a+"_"+o,t.KeyOfEn=o,t.Name=p,t.UIContralType=D.GovDocFile,i="TS.FrmUI.MapAttrGovDocFile",t.SetPara("EnName",i),yield t.Insert()),e==="Dtl"){const r=new E;if(r.No=a+o,yield r.IsExits()){x.info(o+"已经存在");return}r.Name=p,r.FK_MapData=a,r.PTable=r.No;const n=new A;n.Lab=r.Name,n.FrmID=r.FK_MapData,n.CtrlType="Dtl",n.CtrlID=r.No,yield n.Insert(),r.GroupField=n.OID,yield r.Insert(),i="TS.Frm.MapDtlExt";const K="/@/WF/Comm/En.vue?EnName="+i+"&PKVal="+r.No;return new F(f.GoToUrl,K)}const c="/@/WF/Comm/En.vue?EnName="+i+"&PKVal="+t.MyPK;return new F(f.GoToUrl,c)})}}export{ut as GPN_Ath};
