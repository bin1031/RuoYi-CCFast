var x=Object.defineProperty;var U=(D,c,t)=>c in D?x(D,c,{enumerable:!0,configurable:!0,writable:!0,value:t}):D[c]=t;var p=(D,c,t)=>(U(D,typeof c!="symbol"?c+"":c,t),t);var E=(D,c,t)=>new Promise((T,a)=>{var s=n=>{try{o(t.next(n))}catch(y){a(y)}},h=n=>{try{o(t.throw(n))}catch(y){a(y)}},o=n=>n.done?T(n.value):Promise.resolve(n.value).then(s,h);o((t=t.apply(D,c)).next())});import{GloComm as w}from"./GloComm-W7B2VZs4.js";import{GPN_NewDDL as F}from"./GPN_NewDDL-Dvo2QQNA.js";import{MapAttr as d}from"./MapAttr-D95kUl-i.js";import{MapDtls as _,MapDtl as P}from"./MapDtl-CT186aJN.js";import{SFTables as G,SFTable as M}from"./SFTable-C-uGSGg9.js";import{SysEnumMain as K}from"./SysEnumMain-C1D6DJFF.js";import{G as A,D as S}from"./DataType-DAH1XG6G.js";import{UIContralType as f}from"./EnumLab-DyYKi7wT.js";import{PageBaseGroupNew as b,GPNReturnObj as l,GPNReturnType as u}from"./PageBaseGroupNew-BOCbk3bG.js";import L from"./BSEntity-NhA5yziU.js";import{GroupFields as H}from"./GroupField-D0kMURkA.js";import"./FrmTrack-FrdbTF7t.js";import"./UAC-CQQW0w-B.js";import"./entry/index-B8LV66Yq-1711106914228.js";import"./vue-DQhlw3Fp.js";import"./antd-bxgYqXvL.js";import"./Map-B3DQZdLL.js";import"./Attrs-BA5LgYJz.js";import"./Attr-DeGrIgTa.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-BIkSBShB.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./RefMethod-pkK99_Sa.js";import"./Config-B_WBn3-T.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Cc8NRwXN.js";import"./EnMapExt-25wET449.js";import"./DBAccess-5fTp1u51.js";import"./EntityMyPK-mZ7_lwI_.js";import"./Entities-B_wY8bsy.js";import"./Events-BFY56zvK.js";import"./EntityNoName-BfU375Wb.js";import"./SFDBSrc-DogFmeGs.js";import"./SysEnum-DgLvQo9h.js";import"./Group-D-E0jV6Y.js";import"./Page-VNcEBa-D.js";import"./EnumLab-mdeofZu2.js";import"./EntityOID-Ci8HFMkQ.js";import"./MapData-tZsSf4J0.js";import"./EnumLab-s73159Ri.js";class At extends b{constructor(){super("GPN_VSTONewField");p(this,"HelpString",`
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
 
    `)}Init(){this.PageTitle="新建从表字段",this.ForEntityClassID="",this.AddGroup("Nurel","基本字段"),this.TextBox2_NameNo("String","文本字段",this.HelpString,"","字段名","中文名",""),this.AddIcon("iconfont icon-fuwenbenkuang","String"),this.TextBox2_NameNo("Int","整数",this.HelpInt,"","字段名","中文名",""),this.AddIcon("iconfont icon-zhengshu","Int"),this.TextBox2_NameNo("Number","数值",this.HelpNumber,"","字段名","中文名",""),this.AddIcon("iconfont icon-ziduanleixing-zhengshu","Number"),this.TextBox2_NameNo("JE","金额",this.HelpJE,"","字段名","中文名",""),this.AddIcon("iconfont icon-yifabupiaoju-renminbi-xi","JE"),this.TextBox2_NameNo("Time","日期时间",this.HelpTime,"","字段名","中文名",""),this.AddIcon("iconfont icon-shijian1","Time"),this.TextBox2_NameNo("DT","日期",this.HelpDT,"","字段名","中文名",""),this.AddIcon("iconfont icon-riqiqishu","DT"),this.TextBox2_NameNo("Boolean","开关",this.HelpBoolean,"","字段名","中文名",""),this.AddIcon("iconfont icon-fuxuankuang","Boolean"),this.AddGroup("Enum","枚举字段");const t=A.SQLEnumMain;this.SelectItemsByList("SelectedEnum","新建枚举字段",F.SelectedEnum,!1,t),this.TextBox1_Name("SelectedEnum.FieldName","输入字段ID",F.SelectedEnum_FieldName,"字段ID",()=>this.RequestVal("tb1","SelectedEnum"),"英文字母或者下划线开头."),this.AddFunction("AdminEnum","枚举库维护",this.AdminEnum),this.AddGroup("FK","外键字段"),this.SelectItemsByList("SelectedDict","新建外键字段",this.HelpEnumDDL,!1,A.SQLSFTable),this.TextBox1_Name("SelectedDict.Name","输入字段ID",this.HelpEnumDDL,"字段ID",()=>this.RequestVal("tb1","SelectedDict"),"英文字母或者下划线开头."),this.TextBox2_NameNo("Blank","无数据源下拉框",this.Blank,"FK_","字段英文名","字段中文名",""),this.AddFunction("AdminDict","外键库维护",this.AdminDict),this.AddGroup("Component","组件"),this.TextBox2_NameNo("Dtl","从表",this.FieldAth,"Dtl","从表ID","从表名称","我的从表"),this.AddIcon("iconfont icon-attach","Dtl")}AdminEnum(){const t="/@/WF/Comm/Search.vue?EnName=TS.FrmUI.SysEnumMain";return new l(u.GoToUrl,t)}AdminDict(){const t="/@/WF/Comm/Search.vue?EnName=TS.FrmUI.SFTable";return new l(u.GoToUrl,t)}GenerSorts(){return E(this,null,function*(){const t=this.RequestVal("FrmID"),T=new _;yield T.Retrieve("FK_MapData",t);const a=[{Name:"主表:"+t,No:t}];for(const s of T)a.push({Name:s.Name+":"+s.No,No:s.No});return Promise.resolve(a)})}Save_TextBox_X(t,T,a,s,h){return E(this,null,function*(){const o=T,n=new H;yield n.Retrieve("FrmID",o,"Idx");const y=n.filter(e=>e.CtrlType===null||e.CtrlType===""),N=y.length===0?0:y[0].OID;if(t=="Blank")return yield G.Init_Blank(),this.InitDDL(s,a,"Blank");if(t==="String"||t==="Int"||t==="Number"||t==="DT"||t==="Boolean"||t==="JE"||t==="Time"){const e=new d;if(e.MyPK=o+"_"+s,e.FK_MapData=o,e.GroupID=N,e.KeyOfEn=s,(yield e.IsExits())==!0)return new l(u.Error,"字段已经存在");e.KeyOfEn=s,e.Name=a;let r="";return t==="String"&&(e.MyDataType=S.AppString,e.MaxLen=50,r="TS.FrmUI.MapAttrString",e.SetPara("EnName",r),yield e.Insert()),t==="Int"&&(e.MyDataType=S.AppInt,r="TS.FrmUI.MapAttrNum",e.SetPara("EnName",r),yield e.Insert()),t==="Number"&&(e.MyDataType=S.AppFloat,r="TS.FrmUI.MapAttrNum",e.SetPara("EnName",r),yield e.Insert()),t==="JE"&&(e.MyDataType=S.AppMoney,r="TS.FrmUI.MapAttrNum",e.SetPara("EnName",r),yield e.Insert()),t==="DT"&&(e.MyDataType=S.AppDate,e.IsSupperText="0",r="TS.FrmUI.MapAttrDT",e.SetPara("EnName",r),yield e.Insert()),t==="Time"&&(e.MyDataType=S.AppDateTime,e.IsSupperText="1",r="TS.FrmUI.MapAttrDT",e.SetPara("EnName",r),yield e.Insert()),t==="Boolean"&&(e.MyDataType=S.AppBoolean,r="TS.FrmUI.MapAttrBoolean",e.SetPara("EnName",r),yield e.Insert()),new l(u.Message,"创建成功")}if(t==="SelectedEnum.FieldName"){if(!a)return;const r=this.RequestVal("tb1","SelectedEnum"),I=this.RequestVal("tb2","SelectedEnum"),i=new K(r);i.No=r,yield i.Retrieve(),i.EnumKey===""&&(i.EnumKey=a);const m=new d;if(m.MyPK=o+"_"+a,(yield m.IsExits())==!0)return new l(u.Error,"字段在表单已经存在"+a);m.GroupID=N,m.Name=I,m.KeyOfEn=a,m.FK_MapData=o,m.UIVisible=1,m.UIIsEnable=1,m.LGType=1,m.MyDataType=i.EnumType===0?2:1,m.SetPara("RBShowModel",3),m.UIContralType=1,m.UIBindKey=i.EnumKey,yield m.Insert();const B=w.UrlEn("TS.FrmUI.MapAttrEnum",m.MyPK);return new l(u.GoToUrl,B)}if(t==="SelectedDict.Name"){if(!a)return;const r=this.RequestVal("tb1","SelectedDict"),I=new M(r);I.No=r,yield I.Retrieve();const i=new d;if(i.MyPK=o+"_"+a,(yield i.IsExits())==!0)return new l(u.Error,"字段在表单已经存在"+a);i.Name=I.Name,i.KeyOfEn=a,i.FK_MapData=o,i.GroupID=N,i.UIVisible=1,i.UIIsEnable=1,i.LGType=0,i.MyDataType=1,i.UIContralType=f.DDL,i.UIBindKey=I.No,i.SetPara("SrcType",I.DBSrcType),yield i.Insert(),i.UIVisible=0,i.UIContralType=f.TB,i.MyPK=o+"_"+a+"T",i.KeyOfEn=a+"T",i.Name=i.Name+"T",yield i.Insert();const m=w.UrlEn("TS.FrmUI.MapAttrSFSQL",i.MyPK);return new l(u.GoToUrl,m)}if(t==="Dtl"){const e=new P;if(e.No=o+s,(yield e.IsExits())==!0)return new l(u.Error,"从表ID["+e.No+"]已存在");const r=new L("BP.Sys.MapDtl");r.No=e.No,r.Name=a,r.FK_MapData=o,yield r.Insert(),r.DoMethodReturnString("IntMapAttrs");const I=w.UrlEn("TS.Frm.MapDtlExt",e.No);return new l(u.GoToUrl,I)}})}InitDDL(t,T,a){return E(this,null,function*(){const s=this.RequestVal("FrmID");if(!t)return;const o=new M(a);o.No=a,yield o.Retrieve();const n=new d;if(n.MyPK=s+"_"+t,(yield n.IsExits())==!0)return new l(u.Error,"字段在表单已经存在"+t);T?n.Name=T:n.Name=o.Name,n.KeyOfEn=t,n.FK_MapData=s,n.UIVisible=1,n.UIIsEnable=1,n.LGType=0,n.MyDataType=1,n.UIContralType=f.DDL,n.UIBindKey=o.No,n.SetPara("SrcType",o.DBSrcType),yield n.Insert(),n.UIVisible=0,n.MyPK=s+"_"+t+"T",n.KeyOfEn=t+"T",n.UIContralType=f.TB,yield n.Insert();const y="/@/WF/Comm/En.vue?EnName=TS.FrmUI.MapAttrSFSQL&PKVal="+n.MyPK;return new l(u.GoToUrl,y)})}}export{At as GPN_VSTONewField};
