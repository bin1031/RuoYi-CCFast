var M=Object.defineProperty;var x=(c,I,e)=>I in c?M(c,I,{enumerable:!0,configurable:!0,writable:!0,value:e}):c[I]=e;var p=(c,I,e)=>(x(c,typeof I!="symbol"?I+"":I,e),e);var f=(c,I,e)=>new Promise((h,a)=>{var s=n=>{try{o(e.next(n))}catch(T){a(T)}},N=n=>{try{o(e.throw(n))}catch(T){a(T)}},o=n=>n.done?h(n.value):Promise.resolve(n.value).then(s,N);o((e=e.apply(c,I)).next())});import{MapAttr as E}from"./MapAttr-6nat0CLV.js";import{G as F,D}from"./DataType-DpTs4Ny-.js";import{GPN_NewDDL as B}from"./GPN_NewDDL-vHEvmAXp.js";import{SFTables as U,SFTable as w}from"./SFTable-CgYldYQk.js";import{SysEnumMain as P}from"./SysEnumMain-DytH0qwi.js";import{UIContralType as S}from"./EnumLab-DyYKi7wT.js";import{PageBaseGroupNew as K,GPNReturnObj as l,GPNReturnType as u}from"./PageBaseGroupNew-_TgO8CbL.js";import{FrmAttachment as _}from"./FrmAttachment-BM9_5Vb-.js";import{GroupFields as G}from"./GroupField-C80U9C4k.js";import"./UAC-DLBlKWjS.js";import"./entry/index-BvRMAq0p-1712492094059.js";import"./vue-D_JyjWda.js";import"./antd-DOCjsV4W.js";import"./Map-BkyVcPMS.js";import"./Attrs-W9NDTQLV.js";import"./Attr-DYBneIdb.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-N-n8JtmH.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./RefMethod-D-Xns3Pa.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Dka5PQlu.js";import"./EnMapExt-BT0shwX0.js";import"./EntityMyPK-D0wMUuTS.js";import"./Entities-4-e8iIgz.js";import"./Events-D9tOL1Ad.js";import"./GloComm-CJkZNLHr.js";import"./FrmTrack-JKCjHXSu.js";import"./DBAccess-D5vxlfsn.js";import"./EntityNoName-C09S8NE-.js";import"./SFDBSrc-CKRtQrV8.js";import"./BSEntity-Bv1K2Onq.js";import"./SysEnum-C0zn-E35.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";import"./EntityOID-BP_FU29r.js";import"./MapData-nTyD1muw.js";import"./EnumLab-s73159Ri.js";class At extends K{constructor(){super("GPN_DtlField");p(this,"HelpString",`
  #### 帮助
   - 文本类型的字段.
   - 比如:姓名、编号、地址、电话、邮件.
  `);p(this,"HelpInt",`
  #### 帮助
   - 整数类型数据.
  `);p(this,"HelpNumber",`
  #### 帮助
  - 数值类型数据.
  `);p(this,"HelpEnumDDL",`
    #### 帮助
    - 枚举类型数据: 枚举值,枚举标签; 
    `);p(this,"HelpEnumNew",`
        #### 帮助
        - 填写格式: 枚举值,枚举标签; 
        - 例如: ty,团员;dy=党员;qz,群众;
        - 系统解析为: ty是团员, dy是党员, qz是群众.
      
        #### 数据存储.
        - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
        - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
        - abc字段存储的是标记, abcT存储的是标签.
        `);p(this,"Blank",`
  #### 帮助
  - 空白的字段: 用于加载表单的时候，他的数据源是通过，由参数的字典获得的.
  - 比如：表单里由，片区、省份、地市、区县四个下拉框字段. 当表单加载的时候，在没有确定片区其他的三个字段都无法确定值。
  - 省份、地区、区县就需要绑定空白数据源外键.
  - 使用级联关系，把其他的字段数据实现数据级联查询.
  `);p(this,"HelpBoolean",`
    #### 帮助
    - 填写格式:开关类型数据.
    `);p(this,"HelpJE",`
  #### 帮助
  - 金额类型数据; 
  `);p(this,"HelpTime",`
  #### 帮助
  - 时间类型数据.
  `);p(this,"HelpDT",`
  #### 帮助
  - 日期类型数据; 
  `);p(this,"FieldAth",`
  #### 帮助
  - 字段附件，附件以字段名的形式在页面中显示; 
  #### 图例
  ![输入图片说明](/resource/WF/Admin/FrmLogic/SFTable/Img/Ath1.png "屏幕截图.png") 
  #### 数据存储
  - 附件的默认保存在web服务器上。
  - 可以保存到ftp服务器上, ftp的服务器的连接配置在全局的配置文件中。
  - 如果需要保存到数据库，就需要考虑数据库的存储与备份的问题，文件将会存储在 Sys_FrmAttachmentDB 表中。
 
    `)}Init(){this.PageTitle="新建从表字段",this.ForEntityClassID="",this.AddGroup("Nurel","基本字段"),this.TextBox2_NameNo("String","文本字段",this.HelpString,"","字段名","中文名",""),this.AddIcon("iconfont icon-fuwenbenkuang","String"),this.TextBox2_NameNo("Int","整数",this.HelpInt,"","字段名","中文名",""),this.AddIcon("iconfont icon-zhengshu","Int"),this.TextBox2_NameNo("Number","数值",this.HelpNumber,"","字段名","中文名",""),this.AddIcon("iconfont icon-ziduanleixing-zhengshu","Number"),this.TextBox2_NameNo("JE","金额",this.HelpJE,"","字段名","中文名",""),this.AddIcon("iconfont icon-yifabupiaoju-renminbi-xi","JE"),this.TextBox2_NameNo("Time","日期时间",this.HelpTime,"","字段名","中文名",""),this.AddIcon("iconfont icon-shijian1","Time"),this.TextBox2_NameNo("DT","日期",this.HelpDT,"","字段名","中文名",""),this.AddIcon("iconfont icon-riqiqishu","DT"),this.TextBox2_NameNo("Boolean","开关",this.HelpBoolean,"","字段名","中文名",""),this.AddIcon("iconfont icon-fuxuankuang","Boolean"),this.AddGroup("Enum","枚举字段");const e=F.SQLEnumMain;this.SelectItemsByList("SelectedEnum","新建枚举字段",B.SelectedEnum,!1,e),this.TextBox1_Name("SelectedEnum.FieldName","输入字段ID",this.HelpEnumDDL,"字段ID",()=>this.RequestVal("tb1","SelectedEnum"),"英文字母或者下划线开头."),this.AddFunction("AdminEnum","枚举库维护",this.AdminEnum),this.AddGroup("FK","外键字段"),this.SelectItemsByList("SelectedDict","新建外键字段",this.HelpEnumDDL,!1,F.SQLSFTable),this.TextBox1_Name("SelectedDict.Name","输入字段ID",this.HelpEnumDDL,"字段ID",()=>this.RequestVal("tb1","SelectedDict"),"英文字母或者下划线开头."),this.TextBox2_NameNo("Blank","无数据源下拉框",this.Blank,"FK_","字段英文名","字段中文名",""),this.AddFunction("AdminDict","外键库维护",this.AdminDict),this.AddGroup("Component","组件"),this.TextBox2_NameNo("AthField","字段附件",this.FieldAth,"Ath","字段ID","附件名称","我的附件"),this.AddIcon("iconfont icon-attach","AthField")}AdminEnum(){const e="/@/WF/Comm/Search.vue?EnName=TS.FrmUI.SysEnumMain";return new l(u.GoToUrl,e)}AdminDict(){const e="/@/WF/Comm/Search.vue?EnName=TS.FrmUI.SFTable";return new l(u.GoToUrl,e)}GenerSorts(){return f(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,h,a,s,N){return f(this,null,function*(){const o=this.RequestVal("FrmID"),n=new G;yield n.Retrieve("FrmID",o,"Idx");const T=n.filter(t=>t.CtrlType===null||t.CtrlType===""),d=T.length===0?0:T[0].OID;if(e=="Blank")return yield U.Init_Blank(),this.InitDDL(s,a,"Blank");if(e==="String"||e==="Int"||e==="Number"||e==="DT"||e==="Boolean"||e==="JE"||e==="Time"){const t=new E;if(t.MyPK=o+"_"+s,t.FK_MapData=o,t.GroupID=d,t.KeyOfEn=s,(yield t.IsExits())==!0)return new l(u.Error,"字段已经存在");t.KeyOfEn=s,t.Name=a;let r="";return e==="String"&&(t.MyDataType=D.AppString,t.MaxLen=50,r="TS.FrmUI.MapAttrString",t.SetPara("EnName",r),yield t.Insert()),e==="Int"&&(t.MyDataType=D.AppInt,r="TS.FrmUI.MapAttrNum",t.SetPara("EnName",r),yield t.Insert()),e==="Number"&&(t.MyDataType=D.AppFloat,r="TS.FrmUI.MapAttrNum",t.SetPara("EnName",r),yield t.Insert()),e==="JE"&&(t.MyDataType=D.AppMoney,r="TS.FrmUI.MapAttrNum",t.SetPara("EnName",r),yield t.Insert()),e==="DT"&&(t.MyDataType=D.AppDate,t.IsSupperText="0",r="TS.FrmUI.MapAttrDT",t.SetPara("EnName",r),yield t.Insert()),e==="Time"&&(t.MyDataType=D.AppDateTime,t.IsSupperText="1",r="TS.FrmUI.MapAttrDT",t.SetPara("EnName",r),yield t.Insert()),e==="Boolean"&&(t.MyDataType=D.AppBoolean,r="TS.FrmUI.MapAttrBoolean",t.SetPara("EnName",r),yield t.Insert()),new l(u.Message,"创建成功")}if(e==="SelectedEnum.FieldName"){if(!a)return;const r=this.RequestVal("tb1","SelectedEnum"),y=this.RequestVal("tb2","SelectedEnum"),i=new P(r);i.No=r,yield i.Retrieve(),i.EnumKey===""&&(i.EnumKey=a);const m=new E;if(m.MyPK=o+"_"+a,(yield m.IsExits())==!0)return new l(u.Error,"字段在表单已经存在"+a);m.GroupID=d,m.Name=y,m.KeyOfEn=a,m.FK_MapData=o,m.UIVisible=1,m.UIIsEnable=1,m.LGType=1,m.MyDataType=i.EnumType===0?2:1,m.SetPara("RBShowModel",3),m.UIContralType=1,m.UIBindKey=i.EnumKey,yield m.Insert();const A="/@/WF/Comm/En.vue?EnName=TS.FrmUI.MapAttrEnum&PKVal="+m.MyPK;return new l(u.GoToUrl,A)}if(e==="SelectedDict.Name"){if(!a)return;const r=this.RequestVal("tb1","SelectedDict"),y=new w(r);y.No=r,yield y.Retrieve();const i=new E;if(i.MyPK=o+"_"+a,(yield i.IsExits())==!0)return new l(u.Error,"字段在表单已经存在"+a);i.Name=y.Name,i.KeyOfEn=a,i.FK_MapData=o,i.GroupID=d,i.UIVisible=1,i.UIIsEnable=1,i.LGType=0,i.MyDataType=1,i.UIContralType=S.DDL,i.UIBindKey=y.No,i.SetPara("SrcType",y.DBSrcType),yield i.Insert();const m=i.MyPK;i.UIVisible=0,i.UIContralType=S.TB,i.MyPK=o+"_"+a+"T",i.KeyOfEn=a+"T",i.Name=i.Name+"T",yield i.Insert();const A="/@/WF/Comm/En.vue?EnName=TS.FrmUI.MapAttrSFSQL&PKVal="+m;return new l(u.GoToUrl,A)}if(e==="AthField"){const t=new E;if(t.FK_MapData=o,t.MyPK=o+"_"+s,t.KeyOfEn=s,t.Name=a,t.GroupID=d,(yield t.IsExits())==!0)return new l(u.Error,"附件ID["+t.MyPK+"]已存在");const r=new _;r.MyPK=t.MyPK,(yield t.IsExits())==!1&&(r.FK_MapData=o,r.NoOfObj=s,r.Name=a,r.IsDtlAth=1,t.UploadType=1,yield r.Insert()),t.UIContralType=S.AthShow,t.SetPara("EnName","TS.FrmUI.FrmAttachmentExt"),yield t.Insert()}})}InitDDL(e,h,a){return f(this,null,function*(){const s=this.RequestVal("FrmID");if(!e)return;const o=new w(a);o.No=a,yield o.Retrieve();const n=new E;if(n.MyPK=s+"_"+e,(yield n.IsExits())==!0)return new l(u.Error,"字段在表单已经存在"+e);h?n.Name=h:n.Name=o.Name,n.KeyOfEn=e,n.FK_MapData=s,n.UIVisible=1,n.UIIsEnable=1,n.LGType=0,n.MyDataType=1,n.UIContralType=S.DDL,n.UIBindKey=o.No,n.SetPara("SrcType",o.DBSrcType),yield n.Insert(),n.UIVisible=0,n.MyPK=s+"_"+e+"T",n.KeyOfEn=e+"T",n.UIContralType=S.TB,yield n.Insert();const T="/@/WF/Comm/En.vue?EnName=TS.FrmUI.MapAttrSFSQL&PKVal="+n.MyPK;return new l(u.GoToUrl,T)})}}export{At as GPN_DtlField};
