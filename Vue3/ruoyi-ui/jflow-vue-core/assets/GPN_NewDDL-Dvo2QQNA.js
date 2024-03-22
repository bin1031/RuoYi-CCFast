var F=Object.defineProperty;var N=(l,o,e)=>o in l?F(l,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):l[o]=e;var m=(l,o,e)=>(N(l,typeof o!="symbol"?o+"":o,e),e);var E=(l,o,e)=>new Promise((c,n)=>{var a=i=>{try{s(e.next(i))}catch(t){n(t)}},d=i=>{try{s(e.throw(i))}catch(t){n(t)}},s=i=>i.done?c(i.value):Promise.resolve(i.value).then(a,d);s((e=e.apply(l,o)).next())});import{GloComm as y}from"./GloComm-W7B2VZs4.js";import{MapAttr as h}from"./MapAttr-D95kUl-i.js";import{SFTables as A,SFTable as G}from"./SFTable-C-uGSGg9.js";import{SysEnumMain as M}from"./SysEnumMain-C1D6DJFF.js";import{G as b}from"./DataType-DAH1XG6G.js";import{PageBaseGroupNew as _,GPNReturnObj as u,GPNReturnType as p}from"./PageBaseGroupNew-BOCbk3bG.js";import{UIContralType as T}from"./EnumLab-DyYKi7wT.js";import"./FrmTrack-FrdbTF7t.js";import"./UAC-CQQW0w-B.js";import"./entry/index-B8LV66Yq-1711106914228.js";import"./vue-DQhlw3Fp.js";import"./antd-bxgYqXvL.js";import"./Map-B3DQZdLL.js";import"./Attrs-BA5LgYJz.js";import"./Attr-DeGrIgTa.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-BIkSBShB.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./RefMethod-pkK99_Sa.js";import"./Config-B_WBn3-T.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Cc8NRwXN.js";import"./EnMapExt-25wET449.js";import"./DBAccess-5fTp1u51.js";import"./EntityMyPK-mZ7_lwI_.js";import"./Entities-B_wY8bsy.js";import"./Events-BFY56zvK.js";import"./EntityNoName-BfU375Wb.js";import"./SFDBSrc-DogFmeGs.js";import"./BSEntity-NhA5yziU.js";import"./SysEnum-DgLvQo9h.js";import"./Group-D-E0jV6Y.js";import"./Page-VNcEBa-D.js";import"./EnumLab-mdeofZu2.js";const I=class I extends _{constructor(){super("GPN_NewDDL");m(this,"HelpAdminEnum",`
  #### 帮助
  - 枚举库维护, 进入枚举库后，在工具栏点击新建按钮.
  `);m(this,"HelpDBSrc",`
  #### 帮助
  - 数据源分为关系数据库类型的数据源与web服务的数据源.
  - 首先需要维护数据源，然后在数据源上创建字典.
  `);m(this,"HelpDict",`
  #### 帮助
  - 字典表管理,在数据源上创建字典表.
  - 如果没有数据源，请首先创建数据源.
  `);m(this,"Blank",`
  #### 帮助
  - 空白的字段: 用于加载表单的时候，他的数据源是通过，由参数的字典获得的.
  - 比如：表单里由，片区、省份、地市、区县四个下拉框字段. 当表单加载的时候，在没有确定片区其他的三个字段都无法确定值。
  - 省份、地区、区县就需要绑定空白数据源外键.
  - 使用级联关系，把其他的字段数据实现数据级联查询.
  `);m(this,"Docs1",`
  #### 帮助 
  - 待完善.
  `);m(this,"SelectedDict_Name",`
  #### 帮助
  - 请输入要生成的字段名, 格式:英文字母开头下划线数字.
  - 该名称将会是数据库的真实字段.
  `);m(this,"SelectedDict",`
  #### 帮助
  - 请选择一个外键字典表，如果没有请在左侧创建一个字典表.
  - 创建外键字段,必须选定外键的字典表.
  - 列出来的都是无参数的字典.

  #### 关于外键字典表
  - 具有编码，名称数据我们称为字典表，比如：片区、省份、税种、税目、部门.
  - 创建外键字典表必须依托一个数据源.
  - 从其他系统获得的数据, 
  - 外键字典表可以链接到

  #### 字典数据来源类型
  - SQL语句：从关系数据库中获得来的.
  - WebApi: 通过web服务获得.
  - Javascript: 通过脚本的function方法获得.
  - ccform内置的数据维护,维护在ccbpm系统中的字典.

  #### 两种格式数据格式
  - 编号名称格式: 比如片区、省份.
  - 树结构模式: 比如部门、产品目录树.
  #### 数据源的类型
  - 关系数据库
  - web服务.

  `);m(this,"NewStrEnum",`
  #### 帮助
   - 填写格式: 枚举值=枚举标签; 
   - 例如: ty=团员,dy=党员,qz=群众
   - 系统解析为: ty是团员, dy是党员, qz是群众.

  #### 数据存储.
   - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
   - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
   - abc字段存储的是标记, abcT存储的是标签.
   - 这一点与外部数据源存储一致.
    `);m(this,"NewIntEnum",`
  #### 帮助
   - 填写格式1: 团员,党员,群众
   - 系统解析为: 0是团员， 1是党员，2是群众.
   - 填写格式2: @0=团员@1=党员@2=群众
   - 系统解析为: 10是团员， 20是党员，30是群众，这样就可以自己定义枚举值.
  #### 数据存储
   - int类型的枚举值是常用的数据类型，ccfrom是格式化的存储到数据表里.
   - 创建一个int类型的字段，用于存储枚举的数据.
    `);m(this,"Docs2",`

  #### 帮助
   - 依托富文本编辑器,实现对表单的编辑.
   - 优点:格式灵活,展现效果随心所欲.
   - 缺点:业务人员入手需要一定的学习成本.
   - 适用于:效果
    
  `);this.PageTitle="新建枚举/外键字段"}static SelectedEnum_FieldName(e,c,n,a,d,s){throw new Error("Method not implemented.")}Init(){this.AddGroup("A","枚举字段");const e=b.SQLEnumMain;this.SelectItemsByList("SelectedEnum","新建枚举字段",I.SelectedEnum,!1,e),this.TextBox1_Name("SelectedEnum.FieldName","输入字段ID",this.SelectedDict_Name,"字段ID",()=>this.RequestVal("tb1","SelectedEnum"),"英文字母或者下划线开头."),this.AddGoToUrl("AdminEnum","枚举库维护",y.UrlSearch("TS.FrmUI.SysEnumMain")),this.AddGroup("B","外键字段"),this.SelectItemsByList("SelectedDict","新建外键字段",this.SelectedDict,!1," SELECT No, Name, DBSrcType as GroupNo FROM Sys_SFTable WHERE IsPara=0 AND No!='Blank' "),this.TextBox1_Name("SelectedDict.Name","输入字段ID",this.SelectedDict_Name,"字段ID",()=>this.RequestVal("tb1","SelectedDict"),"英文字母或者下划线开头."),this.TextBox2_NameNo("Blank","无数据源下拉框",this.Blank,"FK_","字段英文名","字段中文名",""),this.AddBlank("AdminDict","字典库维护",this.HelpDict),this.AddBlank("AdminDBSrc","数据源维护",this.HelpDBSrc)}GenerSorts(){return E(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,c,n,a,d){return E(this,null,function*(){if(e!="SelectedEnum"){if(e=="Blank")return yield A.Init_Blank(),this.InitDDL(a,n,"Blank");if(e==="AdminEnum.ToUrl"||e==="AdminEnum")return new u(p.GoToUrl,y.UrlSearch("TS.FrmUI.SysEnumMain"));if(e==="AdminDict.ToUrl"||e==="AdminDict")return new u(p.GoToUrl,y.UrlSearch("TS.FrmUI.SFTable"));if(e==="AdminDBSrc")return new u(p.GoToUrl,y.UrlSearch("TS.Sys.SFDBSrc"));if(e==="SelectedEnum.FieldName"){const s=this.RequestVal("FrmID"),i=this.RequestVal("GroupField"),t=this.RequestVal("CtrlType");if(!n)return;const D=this.RequestVal("tb1","SelectedEnum"),U=this.RequestVal("tb2","SelectedEnum"),S=new M(D);S.No=D,yield S.Retrieve(),S.EnumKey===""&&(S.EnumKey=n);const r=new h;if(r.MyPK=s+"_"+n,yield r.IsExits())return new u(p.Error,"字段在表单已经存在"+n);r.Name=U,r.KeyOfEn=n,r.FK_MapData=s,r.UIVisible=1,r.UIIsEnable=1,r.GroupID=i,r.DefVal=0,r.LGType=1,r.MyDataType=S.EnumType===0?2:1,r.SetPara("RBShowModel",3),r.UIContralType=parseInt(t)||T.DDL,r.UIBindKey=S.EnumKey,yield r.Insert();const w="/@/WF/Comm/En.vue?EnName=TS.FrmUI.MapAttrEnum&PKVal="+r.MyPK;return new u(p.GoToUrl,w)}if(e==="SelectedDict.Name"){const s=this.RequestVal("tb1","SelectedDict");return this.InitDDL(n,"",s)}}})}InitDDL(e,c,n){return E(this,null,function*(){const a=this.RequestVal("FrmID"),d=this.RequestVal("GroupField");if(!e)return;const i=new G(n);i.No=n,yield i.Retrieve();const t=new h;if(t.MyPK=a+"_"+e,(yield t.IsExits())==!0)return new u(p.Error,"字段在表单已经存在"+e);c?t.Name=c:t.Name=i.Name,t.KeyOfEn=e,t.FK_MapData=a,t.UIVisible=1,t.UIIsEnable=1,t.GroupID=d,t.LGType=0,t.MyDataType=1,t.UIContralType=T.DDL,t.UIBindKey=i.No,t.SetPara("SrcType",i.DBSrcType),yield t.Insert();const f=t.MyPK;t.UIVisible=0,t.MyPK=a+"_"+e+"T",t.KeyOfEn=e+"T",t.Name=t.Name+"T",t.UIContralType=T.TB,yield t.Insert();const D="/@/WF/Comm/En.vue?EnName=TS.FrmUI.MapAttrSFSQL&PKVal="+f;return new u(p.GoToUrl,D)})}};m(I,"SelectedEnum",`
  #### 帮助 
   - 选择枚举库的枚举.
   - 如果没有该数据，请点击枚举库管理，新建枚举.
  #### 定义.
   - 枚举分为int类型的枚举与string类型的枚举.
   - Int类型的枚举:政治面貌, 0=群众1=团员,2=党员.
   - String类型的枚举:政治面貌, qz=群众 ty=团员, dy=党员 .
   - 格式为(Item用逗号分开): 事假,病假,婚假,其它

  #### 枚举的存储
   - 枚举主表: Sys_EnumMain 
   - 枚举从表: Sys_Enum
  `);let B=I;export{B as GPN_NewDDL};
