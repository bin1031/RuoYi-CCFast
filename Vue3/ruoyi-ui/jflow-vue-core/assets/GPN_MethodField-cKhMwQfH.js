var N=Object.defineProperty;var w=(u,T,e)=>T in u?N(u,T,{enumerable:!0,configurable:!0,writable:!0,value:e}):u[T]=e;var s=(u,T,e)=>(w(u,typeof T!="symbol"?T+"":T,e),e);var c=(u,T,e)=>new Promise((E,n)=>{var o=t=>{try{i(e.next(t))}catch(r){n(r)}},f=t=>{try{i(e.throw(t))}catch(r){n(r)}},i=t=>t.done?E(t.value):Promise.resolve(t.value).then(o,f);i((e=e.apply(u,T)).next())});import{G as h,D as y}from"./DataType-DAH1XG6G.js";import{UIContralType as D}from"./EnumLab-DyYKi7wT.js";import{PageBaseGroupNew as F,GPNReturnObj as p,GPNReturnType as l}from"./PageBaseGroupNew-BOCbk3bG.js";import{FrmAttachment as A}from"./FrmAttachment-MCU7AcuX.js";import{GPN_NewDDL as d}from"./GPN_NewDDL-Dvo2QQNA.js";import{MapAttr as S}from"./MapAttr-D95kUl-i.js";import{SFTable as M}from"./SFTable-C-uGSGg9.js";import{SysEnumMain as P}from"./SysEnumMain-C1D6DJFF.js";import"./entry/index-B8LV66Yq-1711106914228.js";import"./vue-DQhlw3Fp.js";import"./antd-bxgYqXvL.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-BIkSBShB.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Group-D-E0jV6Y.js";import"./Page-VNcEBa-D.js";import"./EnumLab-mdeofZu2.js";import"./UAC-CQQW0w-B.js";import"./Map-B3DQZdLL.js";import"./Attrs-BA5LgYJz.js";import"./Attr-DeGrIgTa.js";import"./RefMethod-pkK99_Sa.js";import"./Config-B_WBn3-T.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Cc8NRwXN.js";import"./EnMapExt-25wET449.js";import"./EntityMyPK-mZ7_lwI_.js";import"./Entities-B_wY8bsy.js";import"./GloComm-W7B2VZs4.js";import"./FrmTrack-FrdbTF7t.js";import"./DBAccess-5fTp1u51.js";import"./Events-BFY56zvK.js";import"./EntityNoName-BfU375Wb.js";import"./SFDBSrc-DogFmeGs.js";import"./BSEntity-NhA5yziU.js";import"./SysEnum-DgLvQo9h.js";class It extends F{constructor(){super("GPN_MethodField");s(this,"HelpString",`
  #### 帮助
   - 文本类型的字段.
   - 比如:姓名、编号、地址、电话、邮件.
  `);s(this,"HelpInt",`
  #### 帮助
   - 整数类型数据.
  `);s(this,"HelpNumber",`
  #### 帮助
  - 数值类型数据.
  `);s(this,"HelpEnumDDL",`
    #### 帮助
    - 枚举类型数据: 枚举值,枚举标签; 
    `);s(this,"HelpEnumNew",`
        #### 帮助
        - 填写格式: 枚举值,枚举标签; 
        - 例如: ty,团员;dy=党员;qz,群众;
        - 系统解析为: ty是团员, dy是党员, qz是群众.
      
        #### 数据存储.
        - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
        - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
        - abc字段存储的是标记, abcT存储的是标签.
        `);s(this,"Blank",`
  #### 帮助
  - 空白的字段: 用于加载表单的时候，他的数据源是通过，由参数的字典获得的.
  - 比如：表单里由，片区、省份、地市、区县四个下拉框字段. 当表单加载的时候，在没有确定片区其他的三个字段都无法确定值。
  - 省份、地区、区县就需要绑定空白数据源外键.
  - 使用级联关系，把其他的字段数据实现数据级联查询.
  `);s(this,"HelpBoolean",`
    #### 帮助
    - 填写格式:开关类型数据.
    `);s(this,"HelpJE",`
  #### 帮助
  - 金额类型数据; 
  `);s(this,"HelpTime",`
  #### 帮助
  - 时间类型数据.
  `);s(this,"HelpDT",`
  #### 帮助
  - 日期类型数据; 
  `);s(this,"FieldAth",`
  #### 帮助
  - 字段附件，附件以字段名的形式在页面中显示; 
  #### 图例
  ![输入图片说明](/resource/WF/Admin/FrmLogic/SFTable/Img/Ath1.png "屏幕截图.png") 
  #### 数据存储
  - 附件的默认保存在web服务器上。
  - 可以保存到ftp服务器上, ftp的服务器的连接配置在全局的配置文件中。
  - 如果需要保存到数据库，就需要考虑数据库的存储与备份的问题，文件将会存储在 Sys_FrmAttachmentDB 表中。
 
    `);this.ForEntityClassID="TS.CCBill.MethodFuncPara"}Init(){this.PageTitle="新建参数",this.ForEntityClassID="TS.CCBill.MethodFuncPara",this.AddGroup("Nurel","参数"),this.TextBox2_NameNo("String","文本",this.HelpString,"Str","字段名","中文名",""),this.TextBox2_NameNo("Int","整数",this.HelpInt,"Int","字段名","中文名",""),this.TextBox2_NameNo("Number","数值",this.HelpNumber,"Num","字段名","中文名",""),this.TextBox2_NameNo("JE","金额",this.HelpJE,"JE","字段名","中文名",""),this.TextBox2_NameNo("Time","日期时间",this.HelpTime,"DT","字段名","中文名",""),this.TextBox2_NameNo("DT","日期",this.HelpDT,"DT","字段名","中文名",""),this.TextBox2_NameNo("Boolean","开关",this.HelpBoolean,"Is","字段名","中文名",""),this.AddGroup("Enum","枚举字段");const e=h.SQLEnumMain;this.SelectItemsByList("SelectedEnum","新建枚举字段",d.SelectedEnum,!1,e),this.AddFunction("AdminEnum","枚举库维护",this.AdminEnum),this.AddGroup("FK","外键字段"),this.SelectItemsByList("SelectedDict","新建外键字段",this.HelpEnumDDL,!1,h.SQLSFTable),this.TextBox1_Name("SelectedDict.Name","输入字段ID",this.HelpEnumDDL,"字段ID",()=>this.RequestVal("tb1","SelectedDict"),"英文字母或者下划线开头."),this.TextBox2_NameNo("Blank","无数据源下拉框",this.Blank,"FK_","字段英文名","字段中文名",""),this.AddFunction("AdminDict","外键库维护",this.AdminDict)}AdminEnum(){const e="/@/WF/Comm/Search.vue?EnName=TS.FrmUI.SysEnumMain";return new p(l.GoToUrl,e)}AdminDict(){const e="/@/WF/Comm/Search.vue?EnName=TS.FrmUI.SFTable";return new p(l.GoToUrl,e)}GenerSorts(){return c(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,E,n,o,f){return c(this,null,function*(){const i=this.RefPKVal;if(e==="String"||e==="Int"||e==="Number"||e==="DT"||e==="Boolean"||e==="JE"||e==="Time"){const t=new S;if(t.MyPK=i+"_"+o,t.FK_MapData=i,t.GroupID=0,t.KeyOfEn=o,(yield t.IsExits())==!0)return new p(l.Error,"字段已经存在");t.KeyOfEn=o,t.Name=n;let r="";return e==="String"&&(t.MyDataType=y.AppString,t.MaxLen=50,r="TS.FrmUI.MapAttrString",t.SetPara("EnName",r),yield t.Insert()),e==="Int"&&(t.MyDataType=y.AppInt,r="TS.FrmUI.MapAttrNum",t.SetPara("EnName",r),yield t.Insert()),e==="Number"&&(t.MyDataType=y.AppFloat,r="TS.FrmUI.MapAttrNum",t.SetPara("EnName",r),yield t.Insert()),e==="JE"&&(t.MyDataType=y.AppMoney,r="TS.FrmUI.MapAttrNum",t.SetPara("EnName",r),yield t.Insert()),e==="DT"&&(t.MyDataType=y.AppDate,t.IsSupperText="0",r="TS.FrmUI.MapAttrDT",t.SetPara("EnName",r),yield t.Insert()),e==="Time"&&(t.MyDataType=y.AppDateTime,t.IsSupperText="1",r="TS.FrmUI.MapAttrDT",t.SetPara("EnName",r),yield t.Insert()),e==="Boolean"&&(t.MyDataType=y.AppBoolean,r="TS.FrmUI.MapAttrBoolean",t.SetPara("EnName",r),yield t.Insert()),new p(l.Message,"创建成功")}if(e==="SelectedEnum"){if(!n)return;const r=n,I=o,a=new P(r);a.No=r,yield a.Retrieve(),a.EnumKey===""&&(a.EnumKey=n);const m=new S;return m.MyPK=i+"_"+n,(yield m.IsExits())==!0?new p(l.Error,"字段在表单已经存在"+n):(m.GroupID=0,m.Name=I,m.KeyOfEn=n,m.FK_MapData=i,m.UIVisible=1,m.UIIsEnable=1,m.LGType=1,m.MyDataType=a.EnumType===0?2:1,m.SetPara("RBShowModel",3),m.UIContralType=1,m.UIBindKey=a.EnumKey,m.DefVal=0,m.SetPara("EnName","TS.FrmUI.MapAttrEnum"),yield m.Insert(),new p(l.Message,"创建成功"))}if(e==="SelectedDict.Name"){if(!n)return;const r=this.RequestVal("tb1","SelectedDict"),I=new M(r);I.No=r,yield I.Retrieve();const a=new S;if(a.MyPK=i+"_"+n,(yield a.IsExits())==!0)return new p(l.Error,"字段在表单已经存在"+n);a.Name=I.Name,a.KeyOfEn=n,a.FK_MapData=i,a.GroupID=groupID,a.UIVisible=1,a.UIIsEnable=1,a.LGType=0,a.MyDataType=1,a.UIContralType=D.DDL,a.UIBindKey=I.No,a.SetPara("SrcType",I.DBSrcType),yield a.Insert(),a.UIVisible=0,a.UIContralType=D.TB,a.MyPK=i+"_"+n+"T",a.KeyOfEn=n+"T",yield a.Insert();const m="/@/WF/Comm/En.vue?EnName=TS.FrmUI.MapAttrSFSQL&PKVal="+a.MyPK;return new p(l.GoToUrl,m)}if(e==="AthField"){const t=new S;if(t.FK_MapData=i,t.MyPK=i+"_"+o,t.KeyOfEn=o,t.Name=n,t.GroupID=groupID,(yield t.IsExits())==!0)return new p(l.Error,"附件ID["+t.MyPK+"]已存在");const r=new A;r.MyPK=t.MyPK,(yield t.IsExits())==!1&&(r.FK_MapData=i,r.NoOfObj=o,r.Name=n,r.IsDtlAth=1,t.UploadType=1,yield r.Insert()),t.UIContralType=D.AthShow,t.SetPara("EnName","TS.FrmUI.FrmAttachmentExt"),yield t.Insert()}})}InitDDL(e,E,n){return c(this,null,function*(){const o=this.RequestVal("FrmID");if(!e)return;const i=new M(n);i.No=n,yield i.Retrieve();const t=new S;if(t.MyPK=o+"_"+e,(yield t.IsExits())==!0)return new p(l.Error,"字段在表单已经存在"+e);E?t.Name=E:t.Name=i.Name,t.KeyOfEn=e,t.FK_MapData=o,t.UIVisible=1,t.UIIsEnable=1,t.LGType=0,t.MyDataType=1,t.UIContralType=D.DDL,t.UIBindKey=i.No,t.SetPara("SrcType",i.DBSrcType),yield t.Insert(),t.UIVisible=0,t.MyPK=o+"_"+e+"T",t.KeyOfEn=e+"T",t.UIContralType=D.TB,yield t.Insert();const r="/@/WF/Comm/En.vue?EnName=TS.FrmUI.MapAttrSFSQL&PKVal="+t.MyPK;return new p(l.GoToUrl,r)})}}export{It as GPN_MethodField};
