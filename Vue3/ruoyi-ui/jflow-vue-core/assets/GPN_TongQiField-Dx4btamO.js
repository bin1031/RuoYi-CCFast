var A=Object.defineProperty;var U=(T,I,t)=>I in T?A(T,I,{enumerable:!0,configurable:!0,writable:!0,value:t}):T[I]=t;var p=(T,I,t)=>(U(T,typeof I!="symbol"?I+"":I,t),t);var w=(T,I,t)=>new Promise((S,a)=>{var s=n=>{try{o(t.next(n))}catch(y){a(y)}},d=n=>{try{o(t.throw(n))}catch(y){a(y)}},o=n=>n.done?S(n.value):Promise.resolve(n.value).then(s,d);o((t=t.apply(T,I)).next())});import{MapAttr as f}from"./MapAttr-6nat0CLV.js";import{G as P,D as E}from"./DataType-DpTs4Ny-.js";import{GPN_NewDDL as N}from"./GPN_NewDDL-vHEvmAXp.js";import{SFTables as x,SFTable as F}from"./SFTable-CgYldYQk.js";import{SysEnumMain as B}from"./SysEnumMain-DytH0qwi.js";import{UIContralType as D}from"./EnumLab-DyYKi7wT.js";import{PageBaseGroupNew as K,GPNReturnObj as l,GPNReturnType as u}from"./PageBaseGroupNew-_TgO8CbL.js";import{FrmAttachment as _}from"./FrmAttachment-BM9_5Vb-.js";import{GroupFields as G}from"./GroupField-C80U9C4k.js";import"./UAC-DLBlKWjS.js";import"./entry/index-BvRMAq0p-1712492094059.js";import"./vue-D_JyjWda.js";import"./antd-DOCjsV4W.js";import"./Map-BkyVcPMS.js";import"./Attrs-W9NDTQLV.js";import"./Attr-DYBneIdb.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-N-n8JtmH.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./RefMethod-D-Xns3Pa.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Dka5PQlu.js";import"./EnMapExt-BT0shwX0.js";import"./EntityMyPK-D0wMUuTS.js";import"./Entities-4-e8iIgz.js";import"./Events-D9tOL1Ad.js";import"./GloComm-CJkZNLHr.js";import"./FrmTrack-JKCjHXSu.js";import"./DBAccess-D5vxlfsn.js";import"./EntityNoName-C09S8NE-.js";import"./SFDBSrc-CKRtQrV8.js";import"./BSEntity-Bv1K2Onq.js";import"./SysEnum-C0zn-E35.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";import"./EntityOID-BP_FU29r.js";import"./MapData-nTyD1muw.js";import"./EnumLab-s73159Ri.js";class Ne extends K{constructor(){super("GPN_TongQiField");p(this,"HelpString",`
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
 
    `)}Init(){this.PageTitle="同期字段",this.ForEntityClassID="",this.AddGroup("Nurel","基本字段"),this.TextBox2_NameNo("String","文本字段",this.HelpString,"","字段名","中文名",""),this.AddIcon("iconfont icon-fuwenbenkuang","String"),this.TextBox2_NameNo("Int","整数",this.HelpInt,"","字段名","中文名",""),this.AddIcon("iconfont icon-zhengshu","Int"),this.TextBox2_NameNo("Number","数值",this.HelpNumber,"","字段名","中文名",""),this.AddIcon("iconfont icon-ziduanleixing-zhengshu","Number"),this.TextBox2_NameNo("JE","金额",this.HelpJE,"","字段名","中文名",""),this.AddIcon("iconfont icon-yifabupiaoju-renminbi-xi","JE"),this.TextBox2_NameNo("Time","日期时间",this.HelpTime,"","字段名","中文名",""),this.AddIcon("iconfont icon-shijian1","Time"),this.TextBox2_NameNo("DT","日期",this.HelpDT,"","字段名","中文名",""),this.AddIcon("iconfont icon-riqiqishu","DT"),this.TextBox2_NameNo("Boolean","开关",this.HelpBoolean,"","字段名","中文名",""),this.AddIcon("iconfont icon-fuxuankuang","Boolean"),this.AddGroup("Enum","枚举字段");const t=P.SQLEnumMain;this.SelectItemsByList("SelectedEnum","新建枚举字段",N.SelectedEnum,!1,t),this.TextBox1_Name("SelectedEnum.FieldName","输入字段ID",N.SelectedEnum_FieldName,"字段ID",()=>this.RequestVal("tb1","SelectedEnum"),"英文字母或者下划线开头.")}AdminEnum(){const t="/@/WF/Comm/Search.vue?EnName=TS.FrmUI.SysEnumMain";return new l(u.GoToUrl,t)}AdminDict(){const t="/@/WF/Comm/Search.vue?EnName=TS.FrmUI.SFTable";return new l(u.GoToUrl,t)}GenerSorts(){return w(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,S,a,s,d){return w(this,null,function*(){const o=this.RequestVal("FrmID"),n=new G;yield n.Retrieve("FrmID",o,"Idx");const y=n.filter(e=>e.CtrlType===null||e.CtrlType===""||e.CtrlType==="Attr"),h=y.length===0?0:y[0].OID;if(t=="Blank")return yield x.Init_Blank(),this.InitDDL(s,a,"Blank");if(t==="String"||t==="Int"||t==="Number"||t==="DT"||t==="Boolean"||t==="JE"||t==="Time"){const e=new f;if(e.MyPK=o+"_"+s,e.FK_MapData=o,e.GroupID=h,e.KeyOfEn=s,(yield e.IsExits())==!0)return new l(u.Error,"字段已经存在");e.KeyOfEn=s,e.Name=a;let r="";return t==="String"&&(e.MyDataType=E.AppString,e.MaxLen=50,r="TS.FrmUI.MapAttrString",e.SetPara("EnName",r),yield e.Insert()),t==="Int"&&(e.MyDataType=E.AppInt,r="TS.FrmUI.MapAttrNum",e.SetPara("EnName",r),yield e.Insert()),t==="Number"&&(e.MyDataType=E.AppFloat,r="TS.FrmUI.MapAttrNum",e.SetPara("EnName",r),yield e.Insert()),t==="JE"&&(e.MyDataType=E.AppMoney,r="TS.FrmUI.MapAttrNum",e.SetPara("EnName",r),yield e.Insert()),t==="DT"&&(e.MyDataType=E.AppDate,e.IsSupperText="0",r="TS.FrmUI.MapAttrDT",e.SetPara("EnName",r),yield e.Insert()),t==="Time"&&(e.MyDataType=E.AppDateTime,e.IsSupperText="1",r="TS.FrmUI.MapAttrDT",e.SetPara("EnName",r),yield e.Insert()),t==="Boolean"&&(e.MyDataType=E.AppBoolean,r="TS.FrmUI.MapAttrBoolean",e.SetPara("EnName",r),yield e.Insert()),new l(u.Message,"创建成功")}if(t==="SelectedEnum.FieldName"){if(!a)return;const r=this.RequestVal("tb1","SelectedEnum"),c=this.RequestVal("tb2","SelectedEnum"),i=new B(r);i.No=r,yield i.Retrieve(),i.EnumKey===""&&(i.EnumKey=a);const m=new f;if(m.MyPK=o+"_"+a,(yield m.IsExits())==!0)return new l(u.Error,"字段在表单已经存在"+a);m.GroupID=h,m.Name=c,m.KeyOfEn=a,m.FK_MapData=o,m.UIVisible=1,m.UIIsEnable=1,m.LGType=1,m.MyDataType=i.EnumType===0?2:1,m.SetPara("RBShowModel",3),m.UIContralType=1,m.UIBindKey=i.EnumKey,yield m.Insert();const M="/@/WF/Comm/En.vue?EnName=TS.FrmUI.MapAttrEnum&PKVal="+m.MyPK;return new l(u.GoToUrl,M)}if(t==="SelectedDict.Name"){if(!a)return;const r=this.RequestVal("tb1","SelectedDict"),c=new F(r);c.No=r,yield c.Retrieve();const i=new f;if(i.MyPK=o+"_"+a,(yield i.IsExits())==!0)return new l(u.Error,"字段在表单已经存在"+a);i.Name=c.Name,i.KeyOfEn=a,i.FK_MapData=o,i.GroupID=h,i.UIVisible=1,i.UIIsEnable=1,i.LGType=0,i.MyDataType=1,i.UIContralType=D.DDL,i.UIBindKey=c.No,i.SetPara("SrcType",c.DBSrcType),yield i.Insert(),i.UIVisible=0,i.UIContralType=D.TB,i.MyPK=o+"_"+a+"T",i.KeyOfEn=a+"T",yield i.Insert();const m="/@/WF/Comm/En.vue?EnName=TS.FrmUI.MapAttrSFSQL&PKVal="+i.MyPK;return new l(u.GoToUrl,m)}if(t==="AthField"){const e=new f;if(e.FK_MapData=o,e.MyPK=o+"_"+s,e.KeyOfEn=s,e.Name=a,e.GroupID=h,(yield e.IsExits())==!0)return new l(u.Error,"附件ID["+e.MyPK+"]已存在");const r=new _;r.MyPK=e.MyPK,(yield e.IsExits())==!1&&(r.FK_MapData=o,r.NoOfObj=s,r.Name=a,r.IsDtlAth=1,e.UploadType=1,yield r.Insert()),e.UIContralType=D.AthShow,e.SetPara("EnName","TS.FrmUI.FrmAttachmentExt"),yield e.Insert()}})}InitDDL(t,S,a){return w(this,null,function*(){const s=this.RequestVal("FrmID");if(!t)return;const o=new F(a);o.No=a,yield o.Retrieve();const n=new f;if(n.MyPK=s+"_"+t,(yield n.IsExits())==!0)return new l(u.Error,"字段在表单已经存在"+t);S?n.Name=S:n.Name=o.Name,n.KeyOfEn=t,n.FK_MapData=s,n.UIVisible=1,n.UIIsEnable=1,n.LGType=0,n.MyDataType=1,n.UIContralType=D.DDL,n.UIBindKey=o.No,n.SetPara("SrcType",o.DBSrcType),yield n.Insert(),n.UIVisible=0,n.MyPK=s+"_"+t+"T",n.KeyOfEn=t+"T",n.UIContralType=D.TB,yield n.Insert();const y="/@/WF/Comm/En.vue?EnName=TS.FrmUI.MapAttrSFSQL&PKVal="+n.MyPK;return new l(u.GoToUrl,y)})}}export{Ne as GPN_TongQiField};
