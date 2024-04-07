var A=Object.defineProperty;var P=(l,p,a)=>p in l?A(l,p,{enumerable:!0,configurable:!0,writable:!0,value:a}):l[p]=a;var s=(l,p,a)=>(P(l,typeof p!="symbol"?p+"":p,a),a);var h=(l,p,a)=>new Promise((c,n)=>{var o=r=>{try{i(a.next(r))}catch(m){n(m)}},y=r=>{try{i(a.throw(r))}catch(m){n(m)}},i=r=>r.done?c(r.value):Promise.resolve(r.value).then(o,y);i((a=a.apply(l,p)).next())});import{FrmAttachment as w}from"./FrmAttachment-BM9_5Vb-.js";import{MapAttr as N}from"./MapAttr-6nat0CLV.js";import{GroupField as E,GroupCtrlType as G}from"./GroupField-C80U9C4k.js";import{MapDtl as S}from"./MapDtl-bZWn3q6h.js";import{UIContralType as f}from"./EnumLab-DyYKi7wT.js";import{PageBaseGroupNew as K,GPNReturnObj as D,GPNReturnType as F}from"./PageBaseGroupNew-_TgO8CbL.js";import{FrmImgAth as M}from"./FrmImgAth-BfuPN9Ne.js";import{GloComm as U}from"./GloComm-CJkZNLHr.js";import{MapData as d}from"./MapData-nTyD1muw.js";import{f as x}from"./antd-DOCjsV4W.js";import"./UAC-DLBlKWjS.js";import"./entry/index-BvRMAq0p-1712492094059.js";import"./vue-D_JyjWda.js";import"./Map-BkyVcPMS.js";import"./Attrs-W9NDTQLV.js";import"./DataType-DpTs4Ny-.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-N-n8JtmH.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-DYBneIdb.js";import"./RefMethod-D-Xns3Pa.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Dka5PQlu.js";import"./EnMapExt-BT0shwX0.js";import"./EntityMyPK-D0wMUuTS.js";import"./Entities-4-e8iIgz.js";import"./Events-D9tOL1Ad.js";import"./BSEntity-Bv1K2Onq.js";import"./EntityOID-BP_FU29r.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";import"./EntityNoName-C09S8NE-.js";import"./EnumLab-s73159Ri.js";import"./FrmTrack-JKCjHXSu.js";import"./DBAccess-D5vxlfsn.js";class yt extends K{constructor(){super("GPN_DirNew");s(this,"FieldAth",`
  #### 帮助
  - 字段附件，附件以字段名的形式在页面中显示; 
  #### 图例
  ![输入图片说明](/resource/WF/Admin/FrmLogic/SFTable/Img/Ath1.png "屏幕截图.png") 
  #### 数据存储
  - 附件的默认保存在web服务器上。
  - 可以保存到ftp服务器上, ftp的服务器的连接配置在全局的配置文件中。
  - 如果需要保存到数据库，就需要考虑数据库的存储与备份的问题，文件将会存储在 Sys_FrmAttachmentDB 表中。
 
    `);s(this,"NewIntEnum",`
  #### 帮助
  - 填写格式1: 团员,党员,群众
  - 系统解析为: 0是团员，1是党员，2是群众.
  - 填写格式2: @0=团员@1=党员@2=群众
  - 系统解析为: 0是团员，1是党员，2是群众，这样就可以自己定义枚举值.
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
    
  `);s(this,"HelpDirGroupField",`
 #### 帮助
 - Dir章节内的子级只能是附件，从表，Attr章节，Dir章节，大块文本字段.
`);s(this,"HelpDefaultGroupField",`
#### 帮助
- CtrlType是空的字符串或者null.
- 子级可以是 或者 附件，从表，Attr章节，Dir章节.
`);s(this,"HelpAttrGroupField",`
 #### 帮助
 - Attr章节内的字段会显示为小表单的形式.
`);this.PageTitle="新建目录"}Init(){this.AddGroup("A","新建目录"),this.TextBox1_Name("Dir","新建纯目录",this.HelpDirGroupField,"新建纯目录章节","纯目录章节","输入目录名称"),this.TextBox1_Name("Attr","新建Attr章节",this.HelpAttrGroupField,"新建Attr章节","Attr章节","输入目录名称"),this.TextBox2_NameNo("Dtl","新建从表",this.FieldAth,"Dtl","从表ID","名称","从表"),this.TextBox2_NameNo("Ath","新建表格附件",this.FieldAth,"Ath","附件ID","名称","附件"),this.TextBox2_NameNo("ChapterFrmLinkFrm","自定义表单",this.HelpUn,"","表单ID","名称","自定义表单"),this.TextBox2_NameNo("Self","自定义URL",this.HelpUn,"","url","名称","自定义Url")}GenerSorts(){return h(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(a,c,n,o,y){return h(this,null,function*(){const i=this.RequestVal("FrmID"),r=new E;r.FrmID=i,r.ParentOID=this.RequestVal("ParentOID");let m="";const I=this.RequestVal("ParentOID"),t=new N;if(a==="field"||a=="FrmAttachmentSingle"){if(t.GroupID=I,t.FK_MapData=i,t.MyPK=i+"_"+o,t.KeyOfEn=o,t.Name=n,(yield t.IsExits())==!0)return new D(F.Error,"附件ID["+t.MyPK+"]已存在");const e=new w;e.MyPK=t.MyPK,(yield t.IsExits())==!1&&(e.FK_MapData=i,e.NoOfObj=o,e.Name=n,e.GroupID=I,e.IsDtlAth=0,a==="field"?t.UploadType=1:t.UploadType=0,yield e.Insert()),a==="field"&&(t.UIContralType=f.AthShow,m="TS.FrmUI.FrmAttachmentExt",t.SetPara("EnName",m)),a==="FrmAttachmentSingle"&&(t.UIContralType=f.AthShow,t.UploadType=0,m="TS.FrmUI.FrmAttachmentExt",t.SetPara("EnName",m)),yield t.Insert()}if(a==="Ath"){t.MyPK=i+"_"+o,m="TS.FrmUI.FrmAttachmentExt",r.Lab=n,r.FrmID=i,r.CtrlID=t.MyPK,r.CtrlType=G.Ath,r.Icon="icon-paper-clip",yield r.Insert();const e=new w;if(e.MyPK=t.MyPK,(yield e.IsExits())==!0)return new D(F.Error,"附件ID["+t.MyPK+"]已存在");e.FK_MapData=i,e.NoOfObj=o,e.Name=n,e.GroupID=r.OID,e.IsDtlAth=0,yield e.Insert();const u="/@/WF/Comm/EnOnly.vue?EnName="+m+"&PKVal="+e.MyPK;return new D(F.GoToUrl,u)}if(a==="write"&&(t.GroupID=I,t.FK_MapData=i,t.MyPK=i+"_"+o,t.KeyOfEn=o,t.Name=n,t.UIContralType=f.HandWriting,m="TS.FrmUI.FrmHandWriting",t.SetPara("EnName",m),yield t.Insert()),a==="image"){if(t.GroupID=I,t.FK_MapData=i,t.MyPK=i+"_"+o,t.KeyOfEn=o,t.Name=n,t.UIContralType=f.FrmImgAth,m="TS.FrmUI.FrmImgAth",t.SetPara("EnName",m),(yield t.IsExits())==!0)return new D(F.Error,"附件ID["+t.MyPK+"]已存在");const e=new M;e.MyPK=t.MyPK,(yield t.IsExits())==!1&&(e.FK_MapData=i,e.CtrlID=o,e.Name=n,e.GroupID=I,e.IsDtlAth=0,yield e.Insert()),yield t.Insert()}if(a==="office"&&(t.GroupID=I,t.FK_MapData=i,t.MyPK=i+"_"+o,t.KeyOfEn=o,t.Name=n,t.UIContralType=f.GovDocFile,m="TS.FrmUI.MapAttrGovDocFile",t.SetPara("EnName",m),yield t.Insert()),a==="Dtl"){const e=new S;if(e.No=i+o,yield e.IsExits()){x.info(o+"已经存在");return}e.Name=n,e.FK_MapData=i,e.PTable=e.No,r.Lab=e.Name,r.CtrlType="Dtl",r.CtrlID=e.No,r.Icon="icon-list",yield r.Insert(),e.GroupField=r.OID,yield e.Insert(),m="TS.Frm.MapDtlExt";const u="/@/WF/Comm/EnOnly.vue?EnName="+m+"&PKVal="+e.No;return new D(F.GoToUrl,u)}if(a==="Dir"&&(r.Lab=n,r.CtrlType="Dir",r.SetPara("EnName","TS.FrmUI.GroupField"),yield r.Insert()),a==="Attr"&&(r.Lab=n,r.CtrlType="Attr",r.SetPara("EnName","TS.FrmUI.GroupField"),yield r.Insert()),a==="Self"&&(r.Lab=n,r.CtrlType="ChapterFrmSelfUrl",r.CtrlID=o,r.SetPara("EnName","TS.FrmUI.GroupField"),r.Icon="icon-link",yield r.Insert()),a==="ChapterFrmLinkFrm"){const e=new d(i);if(e.No=o,(yield e.RetrieveFromDBSources())==0)return"err@表单ID输入错误.";r.Lab=n,r.CtrlType="ChapterFrmLinkFrm",r.CtrlID=o,r.SetPara("EnName","TS.FrmUI.GroupField"),r.Icon="icon-cup",yield r.Insert()}const T=U.UrlEn(r.GetParaString("EnName",""),r.OID);return new D(F.GoToUrl,T)})}}export{yt as GPN_DirNew};
