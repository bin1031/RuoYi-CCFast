var M=Object.defineProperty;var x=(I,c,t)=>c in I?M(I,c,{enumerable:!0,configurable:!0,writable:!0,value:t}):I[c]=t;var l=(I,c,t)=>(x(I,typeof c!="symbol"?c+"":c,t),t);var f=(I,c,t)=>new Promise((h,r)=>{var m=n=>{try{s(t.next(n))}catch(T){r(T)}},N=n=>{try{s(t.throw(n))}catch(T){r(T)}},s=n=>n.done?h(n.value):Promise.resolve(n.value).then(m,N);s((t=t.apply(I,c)).next())});import{aX as B,ay as F,aq as u,ar as p,c2 as U,ax as E,D,aV as w,at as S}from"./entry/index-DWGGoYRS-1717460562400.js";import{GPN_NewDDL as P}from"./GPN_NewDDL-XpgFIg7k.js";import{SysEnumMain as K}from"./SysEnumMain-BcLDY9jj.js";import{FrmAttachment as _}from"./FrmAttachment-B_Ca3EHo.js";import{GroupFields as G}from"./GroupField-txoyRn3J.js";import"./vue-BELWaG5H.js";import"./antd-CAq2h-hM.js";import"./GloComm-B8Kshjnl.js";import"./FrmTrack-mZPJJXjQ.js";import"./DBAccess-Ddd0_14Y.js";import"./SysEnum-CKqPOx9T.js";import"./EntityOID-DPiId0Uc.js";import"./MapData-_qwQNxar.js";import"./EnumLab-s73159Ri.js";class Q extends B{constructor(){super("GPN_DtlField");l(this,"HelpString",`
  #### 帮助
   - 文本类型的字段.
   - 比如:姓名、编号、地址、电话、邮件.
  `);l(this,"HelpInt",`
  #### 帮助
   - 整数类型数据.
  `);l(this,"HelpNumber",`
  #### 帮助
  - 数值类型数据.
  `);l(this,"HelpEnumDDL",`
    #### 帮助
    - 枚举类型数据: 枚举值,枚举标签; 
    `);l(this,"HelpEnumNew",`
        #### 帮助
        - 填写格式: 枚举值,枚举标签; 
        - 例如: ty,团员;dy=党员;qz,群众;
        - 系统解析为: ty是团员, dy是党员, qz是群众.
      
        #### 数据存储.
        - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
        - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
        - abc字段存储的是标记, abcT存储的是标签.
        `);l(this,"Blank",`
  #### 帮助
  - 空白的字段: 用于加载表单的时候，他的数据源是通过，由参数的字典获得的.
  - 比如：表单里由，片区、省份、地市、区县四个下拉框字段. 当表单加载的时候，在没有确定片区其他的三个字段都无法确定值。
  - 省份、地区、区县就需要绑定空白数据源外键.
  - 使用级联关系，把其他的字段数据实现数据级联查询.
  `);l(this,"HelpBoolean",`
    #### 帮助
    - 填写格式:开关类型数据.
    `);l(this,"HelpJE",`
  #### 帮助
  - 金额类型数据; 
  `);l(this,"HelpTime",`
  #### 帮助
  - 时间类型数据.
  `);l(this,"HelpDT",`
  #### 帮助
  - 日期类型数据; 
  `);l(this,"FieldAth",`
  #### 帮助
  - 字段附件，附件以字段名的形式在页面中显示; 
  #### 图例
  ![输入图片说明](/resource/WF/Admin/FrmLogic/SFTable/Img/Ath1.png "屏幕截图.png") 
  #### 数据存储
  - 附件的默认保存在web服务器上。
  - 可以保存到ftp服务器上, ftp的服务器的连接配置在全局的配置文件中。
  - 如果需要保存到数据库，就需要考虑数据库的存储与备份的问题，文件将会存储在 Sys_FrmAttachmentDB 表中。
 
    `)}Init(){this.PageTitle="新建从表字段",this.ForEntityClassID="",this.AddGroup("Nurel","基本字段"),this.TextBox2_NameNo("String","文本字段",this.HelpString,"","字段名","中文名",""),this.AddIcon("iconfont icon-fuwenbenkuang","String"),this.TextBox2_NameNo("Int","整数",this.HelpInt,"","字段名","中文名",""),this.AddIcon("iconfont icon-zhengshu","Int"),this.TextBox2_NameNo("Number","数值",this.HelpNumber,"","字段名","中文名",""),this.AddIcon("iconfont icon-ziduanleixing-zhengshu","Number"),this.TextBox2_NameNo("JE","金额",this.HelpJE,"","字段名","中文名",""),this.AddIcon("iconfont icon-yifabupiaoju-renminbi-xi","JE"),this.TextBox2_NameNo("Time","日期时间",this.HelpTime,"","字段名","中文名",""),this.AddIcon("iconfont icon-shijian1","Time"),this.TextBox2_NameNo("DT","日期",this.HelpDT,"","字段名","中文名",""),this.AddIcon("iconfont icon-riqiqishu","DT"),this.TextBox2_NameNo("Boolean","开关",this.HelpBoolean,"","字段名","中文名",""),this.AddIcon("iconfont icon-fuxuankuang","Boolean"),this.AddGroup("Enum","枚举字段");const t=F.SQLEnumMain;this.SelectItemsByList("SelectedEnum","新建枚举字段",P.SelectedEnum,!1,t),this.TextBox1_Name("SelectedEnum.FieldName","输入字段ID",this.HelpEnumDDL,"字段ID",()=>this.RequestVal("tb1","SelectedEnum"),"英文字母或者下划线开头."),this.AddFunction("AdminEnum","枚举库维护",this.AdminEnum),this.AddGroup("FK","外键字段"),this.SelectItemsByList("SelectedDict","新建外键字段",this.HelpEnumDDL,!1,F.SQLSFTable),this.TextBox1_Name("SelectedDict.Name","输入字段ID",this.HelpEnumDDL,"字段ID",()=>this.RequestVal("tb1","SelectedDict"),"英文字母或者下划线开头."),this.TextBox2_NameNo("Blank","无数据源下拉框",this.Blank,"FK_","字段英文名","字段中文名",""),this.AddFunction("AdminDict","外键库维护",this.AdminDict),this.AddGroup("Component","组件"),this.TextBox2_NameNo("AthField","字段附件",this.FieldAth,"Ath","字段ID","附件名称","我的附件"),this.AddIcon("iconfont icon-attach","AthField")}AdminEnum(){const t="/@/WF/Comm/Search.vue?EnName=TS.FrmUI.SysEnumMain";return new u(p.GoToUrl,t)}AdminDict(){const t="/@/WF/Comm/Search.vue?EnName=TS.FrmUI.SFTable";return new u(p.GoToUrl,t)}GenerSorts(){return f(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,h,r,m,N){return f(this,null,function*(){const s=this.RequestVal("FrmID"),n=new G;yield n.Retrieve("FrmID",s,"Idx");const T=n.filter(e=>e.CtrlType===null||e.CtrlType===""),d=T.length===0?0:T[0].OID;if(t=="Blank")return yield U.Init_Blank(),this.InitDDL(m,r,"Blank");if(t==="String"||t==="Int"||t==="Number"||t==="DT"||t==="Boolean"||t==="JE"||t==="Time"){const e=new E;if(e.MyPK=s+"_"+m,e.FK_MapData=s,e.GroupID=d,e.KeyOfEn=m,(yield e.IsExits())==!0)return new u(p.Error,"字段已经存在");e.KeyOfEn=m,e.Name=r;let i="";return t==="String"&&(e.MyDataType=D.AppString,e.MaxLen=50,i="TS.FrmUI.MapAttrString",e.SetPara("EnName",i),yield e.Insert()),t==="Int"&&(e.MyDataType=D.AppInt,i="TS.FrmUI.MapAttrNum",e.SetPara("EnName",i),yield e.Insert()),t==="Number"&&(e.MyDataType=D.AppFloat,i="TS.FrmUI.MapAttrNum",e.SetPara("EnName",i),yield e.Insert()),t==="JE"&&(e.MyDataType=D.AppMoney,i="TS.FrmUI.MapAttrNum",e.SetPara("EnName",i),yield e.Insert()),t==="DT"&&(e.MyDataType=D.AppDate,e.IsSupperText="0",i="TS.FrmUI.MapAttrDT",e.SetPara("EnName",i),yield e.Insert()),t==="Time"&&(e.MyDataType=D.AppDateTime,e.IsSupperText="1",i="TS.FrmUI.MapAttrDT",e.SetPara("EnName",i),yield e.Insert()),t==="Boolean"&&(e.MyDataType=D.AppBoolean,i="TS.FrmUI.MapAttrBoolean",e.SetPara("EnName",i),yield e.Insert()),new u(p.Message,"创建成功")}if(t==="SelectedEnum.FieldName"){if(!r)return;const i=this.RequestVal("tb1","SelectedEnum"),y=this.RequestVal("tb2","SelectedEnum"),a=new K(i);a.No=i,yield a.Retrieve(),a.EnumKey===""&&(a.EnumKey=r);const o=new E;if(o.MyPK=s+"_"+r,(yield o.IsExits())==!0)return new u(p.Error,"字段在表单已经存在"+r);o.GroupID=d,o.Name=y,o.KeyOfEn=r,o.FK_MapData=s,o.UIVisible=1,o.UIIsEnable=1,o.LGType=1,o.MyDataType=a.EnumType===0?2:1,o.SetPara("RBShowModel",3),o.UIContralType=1,o.UIBindKey=a.EnumKey,yield o.Insert();const A="/@/WF/Comm/En.vue?EnName=TS.FrmUI.MapAttrEnum&PKVal="+o.MyPK;return new u(p.GoToUrl,A)}if(t==="SelectedDict.Name"){if(!r)return;const i=this.RequestVal("tb1","SelectedDict"),y=new w(i);y.No=i,yield y.Retrieve();const a=new E;if(a.MyPK=s+"_"+r,(yield a.IsExits())==!0)return new u(p.Error,"字段在表单已经存在"+r);a.Name=y.Name,a.KeyOfEn=r,a.FK_MapData=s,a.GroupID=d,a.UIVisible=1,a.UIIsEnable=1,a.LGType=0,a.MyDataType=1,a.UIContralType=S.DDL,a.UIBindKey=y.No,a.SetPara("SrcType",y.DBSrcType),yield a.Insert();const o=a.MyPK;a.UIVisible=0,a.UIContralType=S.TB,a.MyPK=s+"_"+r+"T",a.KeyOfEn=r+"T",a.Name=a.Name+"T",yield a.Insert();const A="/@/WF/Comm/En.vue?EnName=TS.FrmUI.MapAttrSFSQL&PKVal="+o;return new u(p.GoToUrl,A)}if(t==="AthField"){const e=new E;if(e.FK_MapData=s,e.MyPK=s+"_"+m,e.KeyOfEn=m,e.Name=r,e.GroupID=d,(yield e.IsExits())==!0)return new u(p.Error,"附件ID["+e.MyPK+"]已存在");const i=new _;i.MyPK=e.MyPK,(yield e.IsExits())==!1&&(i.FK_MapData=s,i.NoOfObj=m,i.Name=r,i.IsDtlAth=1,e.UploadType=1,yield i.Insert()),e.UIContralType=S.AthShow,e.SetPara("EnName","TS.FrmUI.FrmAttachmentExt"),yield e.Insert()}})}InitDDL(t,h,r){return f(this,null,function*(){const m=this.RequestVal("FrmID");if(!t)return;const s=new w(r);s.No=r,yield s.Retrieve();const n=new E;if(n.MyPK=m+"_"+t,(yield n.IsExits())==!0)return new u(p.Error,"字段在表单已经存在"+t);h?n.Name=h:n.Name=s.Name,n.KeyOfEn=t,n.FK_MapData=m,n.UIVisible=1,n.UIIsEnable=1,n.LGType=0,n.MyDataType=1,n.UIContralType=S.DDL,n.UIBindKey=s.No,n.SetPara("SrcType",s.DBSrcType),yield n.Insert(),n.UIVisible=0,n.MyPK=m+"_"+t+"T",n.KeyOfEn=t+"T",n.UIContralType=S.TB,yield n.Insert();const T="/@/WF/Comm/En.vue?EnName=TS.FrmUI.MapAttrSFSQL&PKVal="+n.MyPK;return new u(p.GoToUrl,T)})}}export{Q as GPN_DtlField};
