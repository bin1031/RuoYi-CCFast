var E=Object.defineProperty;var g=(n,i,e)=>i in n?E(n,i,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[i]=e;var o=(n,i,e)=>g(n,typeof i!="symbol"?i+"":i,e);var d=(n,i,e)=>new Promise((t,r)=>{var a=p=>{try{M(e.next(p))}catch(h){r(h)}},l=p=>{try{M(e.throw(p))}catch(h){r(h)}},M=p=>p.done?t(p.value):Promise.resolve(p.value).then(a,l);M((e=e.apply(n,i)).next())});import{o as U,U as F,h as B,V as s,i as D,j as m,B as u,e as y,bj as _,p as c}from"./entry/index-D1KiW6Ye-1772173619516.js";import{GPE_Pop as P}from"./GPE_Pop-B1hCFoH0.js";import{GPE_TBFullCtrl as R}from"./GPE_TBFullCtrl-C39EBFSq.js";import{GPE_MultipleChoiceSearch as T}from"./GPE_MultipleChoiceSearch-DAVjtQFE.js";import{GPE_MultipleChoiceSmall as b}from"./GPE_MultipleChoiceSmall-Bo-B9tVh.js";import{GPE_SingleChoiceSmall as L}from"./GPE_SingleChoiceSmall-BJ9-hd_u.js";import{GPE_FieldNameLink as w}from"./GPE_FieldNameLink-D2bpRDcQ.js";import{GPE_QRCode as I}from"./GPE_QRCode-BoZGexbK.js";import{BindFunctions as G}from"./BindFunction-Bc2aVRtL.js";import{GPE_FastInput as N}from"./GPE_FastInput-DPFegpKB.js";import{a as W}from"./MapExt-BqYiDMSK.js";import{GPE_ReadOnlyLink as C}from"./GPE_ReadOnlyLink-CYSQwRSe.js";import{GPE_KeepSecret as H}from"./GPE_KeepSecret-BGVayMzv.js";import{GPE_FieldFormat as k}from"./GPE_FieldFormat-I7s82uXP.js";import{GPN_String2SFSSQL as V}from"./GPN_String2SFSSQL-C2vl0pSV.js";import{GPE_Cascader as O}from"./GPE_Cascader-Baod-eeY.js";import{GPE_FieldPopShowDtl as x}from"./GPE_FieldPopShowDtl-CVfqIjJE.js";import{PageBaseGroupEdit as K}from"./PageBaseGroupEdit-XA5NiGIs.js";import{GPE_GenerDBSrcSearch as A}from"./GPE_GenerDBSrcSearch-B2Q2vwxP.js";class S extends K{constructor(){super("GPE_FieldDefVal");o(this,"Desc0",`
  #### 默认值说明
  - 默认值是在可编辑状态下，进入表单后自动加载的数据值。
  - 用户可以直接使用默认值，也可以修改为其他值。
  - 适用于需要预填充常用数据的场景，提高录入效率。
  `);o(this,"DescLoginUser",`
  #### 登录用户信息
  - 自动填充当前登录用户的相关信息。
  - **@WebUser.No**：登录人员账号，如："zhangsan"
  - **@WebUser.Name**：登录人员名称，如："张三"
  - **@WebUser.DeptNo**：登录人员部门编号，如："001"
  - **@WebUser.DeptName**：登录人员部门名称，如："技术部"
  - **@WebUser.DeptFullName**：登录人员部门全称，如："技术部/研发组"
  - **@WebUser.DeptLeader**：部门领导名称
  - **@WebUser.EmpLeader**：直属领导名称
  #### 使用示例
  - 申请单的"申请人"字段设置为 @WebUser.Name，自动填充为"张三"
  - 申请单的"申请部门"字段设置为 @WebUser.DeptName，自动填充为"技术部"
  `);o(this,"DescOrg",`
  #### 组织信息（集团版专用）
  - 自动填充当前登录用户所属组织的信息。
  - **@WebUser.OrgName**：登录人员组织名称
  - **@WebUser.OrgNo**：登录人员组织编号
  - 仅在企业版/集团版中有效。
  `);o(this,"DescDate",`
  #### 日期/年度设置
  - 自动填充当前系统日期或年度。
  - **@FK_ND**：当前年度，如："2024"
  - **@FK_YF**：当前月份，如："03"
  - **@yyyy年MM月dd日**：当前日期，如："2024年03月15日"
  - **@yyyy年MM月dd日HH时mm分**：当前日期时间，如："2024年03月15日14时30分"
  - **@yy年MM月dd日**：当前日期（短格式），如："24年03月15日"
  - **@yy年MM月dd日HH时mm分**：当前日期时间（短格式），如："24年03月15日14时30分"
  #### 使用示例
  - 申请单的"申请日期"字段设置为 @yyyy年MM月dd日，自动填充为"2024年03月15日"
  - 单据的"年度"字段设置为 @FK_ND，自动填充为"2024"
  `);o(this,"DescDirectInput",`
  #### 直接输入默认值
  - 设置固定的文本值作为默认值。
  - 输入的值不会被系统替换，直接作为字段的默认值。
  - 适用于固定值、常量等场景。
  #### 使用示例
  - 设置"状态"字段默认值为"待审核"
  - 设置"优先级"字段默认值为"普通"
  - 设置"备注"字段默认值为"无"
  `);o(this,"DescSQL",`
  #### 按SQL计算默认值
  - 通过SQL语句动态计算默认值。
  - SQL必须返回单行单列的值。
  - 支持使用环境变量，如：@WebUser.No、@OID等。
  #### SQL格式示例
  - 单值查询：\`SELECT Name FROM Port_Dept WHERE No='@WebUser.DeptNo'\`
  - 计算值：\`SELECT COUNT(*) FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'\`
  - 最大值：\`SELECT MAX(No) FROM Frm_Bill WHERE FK_MapData='Frm001'\`
  #### 注意事项
  - SQL必须返回单行单列的值，否则会报错。
  - 可以使用环境变量，系统会自动替换。
  - 建议使用简单的查询语句，避免复杂的计算。
  `);this.PageTitle="默认值设置"}Init(){return d(this,null,function*(){this.entity=new f,this.KeyOfEn="ExtDefVal",this.AddGroup("Z","基础设置"),this.Blank("0","不设置",this.Desc0),this.AddGroup("A","按照登录信息设置"),this.Blank("@WebUser.No","登录人员账号@WebUser.No",this.DescLoginUser),this.Blank("@WebUser.Name","登录人员名称@WebUser.Name",this.DescLoginUser),this.Blank("@WebUser.DeptNo","登录人员部门编号@WebUser.DeptNo",this.DescLoginUser),this.Blank("@WebUser.DeptName","登录人员部门名称@WebUser.DeptName",this.DescLoginUser),this.Blank("@WebUser.DeptFullName","登录人员部门全称@WebUser.DeptFullName",this.DescLoginUser),this.Blank("@WebUser.DeptLeader","部门领导@WebUser.DeptLeader",this.DescLoginUser),this.Blank("@WebUser.EmpLeader","直属领导@WebUser.EmpLeader",this.DescLoginUser),this.AddGroup("F","对集团版有效"),this.Blank("@WebUser.OrgName","登录人员组织名称@WebUser.OrgName",this.DescOrg),this.Blank("@WebUser.OrgNo","登录人员组织编号@WebUser.OrgNo",this.DescOrg),this.AddGroup("B","按年度/日期设置"),this.Blank("@FK_ND","当前年度",this.DescDate),this.Blank("@FK_YF","当前月份",this.DescDate),this.Blank("@yyyy年MM月dd日","当前日期(yyyy年MM月dd日)",this.DescDate),this.Blank("@yyyy年MM月dd日HH时mm分","当前日期时间(yyyy年MM月dd日HH时mm分)",this.DescDate),this.Blank("@yy年MM月dd日","当前日期(yy年MM月dd日)",this.DescDate),this.Blank("@yy年MM月dd日HH时mm分","当前日期时间(yy年MM月dd日HH时mm分)",this.DescDate),this.AddGroup("C","直接输入默认值"),this.SingleTextArea("DefVal","默认值","DefVal","请输入默认值，值不会被系统替换",this.DescDirectInput),this.SingleRichTxt("RichDefVal","富文本默认值","DefVal","请输入默认值，值不会被系统替换",this.DescDirectInput),this.AddGroup("D","高级设置"),this.SingleTextArea("SQL","按SQL计算","DefVal","请输入SQL语句，返回单行单列的值",this.DescSQL)})}BtnClick(e,t,r){}AfterSave(e,t){return d(this,null,function*(){})}}const pe=Object.freeze(Object.defineProperty({__proto__:null,GPE_FieldDefVal:S},Symbol.toStringTag,{value:"Module"}));class f extends U{constructor(e){super("TS.FrmUI.MapAttrString");o(this,"HelpZhuanHuan",`
  #### 说明 
  - 输入类型:格式:int,float,double,date,datetime,boolean,money
   -  string类型的字段转化为数值类型的字段，如果已经有非数值数据可能会错误，导致转化失败.
   -  转化之前，系统讲把 null 或者为空白字符 数据设置为 '0', 执行转换.
   -  如果转化失败：系统将按照如下步骤处理.
   -  1. 把该字段重命名,比如:ABC1.
   -  2. 创建一个同名的指定转换类型的字段.
   -  3. 遍历ABC1 数据，进行对应ABC字段转换更新，更新不成功的设置为0.
  `);this.RefEnName="BP.Sys.FrmUI.MapAttrString",e&&(this.MyPK=e)}get HisUAC(){const e=new F;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new B("Sys_MapAttr","文本字段");e.AddGroupAttr("基本设置"),e.AddMyPK(),e.AddTBString(s.FK_MapData,null,"表单ID",!1,!1,1,100,20),e.AddTBString(s.Name,null,"字段中文名",!0,!1,0,200,20,!0),e.AddTBString(s.KeyOfEn,null,"字段名",!0,!0,1,200,20),e.AddTBString("ExtDefVal","0","系统默认值",!1,!1,0,200,20,!0),e.AddTBString(s.DefVal,null,"默认值表达式",!1,!1,0,400,20,!0),e.AddTBInt(s.MinLen,0,"最小长度",!0,!1),e.AddTBInt(s.MaxLen,50,"最大长度",!0,!1),e.SetHelperAlert(s.MaxLen,"定义该字段的字节长度."),e.AddBoolean(s.UIVisible,!0,"是否可见？",!0,!0),e.SetHelperAlert(s.UIVisible,"对于不可见的字段可以在隐藏功能的栏目里找到这些字段进行编辑或者删除."),e.AddBoolean(s.UIIsEnable,!0,"是否可编辑？",!0,!0),e.SetHelperAlert(s.UIIsEnable,"不可编辑,让该字段设置为只读."),e.AddBoolean(s.UIIsInput,!1,"是否必填项？",!0,!0),e.AddBoolean("IsEncrypt",!1,"是否加密保存到数据库",!0,!0),e.SetHelperAlert("IsEncrypt","保存数据库加密,展示时解密,需要客户在DataUser/OverrideFiles/CCFormRef.ts中自定义处理加密解密功能."),e.AddGroupAttr("外观设置"),e.AddTBFloat(s.UIWidth,100,"宽度",!0,!1),e.SetHelperAlert(s.UIWidth,"对实体、单据表格列展示有效,显示文本框的宽度."),e.AddTBFloat(s.UIHeight,23,"高度",!0,!1),e.AddTBString(s.Icon,null,"图标",!0,!1,0,50,20,!0),e.AddTBString(s.Tip,null,"激活提示",!0,!1,0,400,20,!0),e.SetHelperAlert(s.Tip,"在文本框输入的时候显示在文本框背景的提示文字,也就是文本框的 placeholder 的值."),e.AddBoolean("IsLabLine",!1,"移动端:标题独占一行?",!0,!0),e.AddTBInt(s.EditType,0,"编辑类型",!1,!1),e.ParaFields=",IsLabLine,IsEncrypt,",e.AddTBAtParas(4e3),e.AddGroupMethod("基本设置"),e.AddRM_GPE(new S,"icon-eye"),e.AddRM_GPE(new P,"icon-notebook"),e.AddRM_GPE(new O,"icon-feed"),e.AddRM_GPE(new R,"icon-energy"),e.AddRM_GPE(new N,"icon-pencil"),e.AddRM_GPE(new w,"icon-paper-clip"),e.AddRM_GPE(new C,"icon-link"),e.AddRM_GPE(new k,"icon-fire"),e.AddRM_GPE(new I,"icon-docs"),e.AddRM_DtlSearch("事件绑函数",new G,W.RefPKVal,"","","","icon-puzzle",!1,"&ExtModel=BindFunction"),e.AddRM_GPE(new H,"icon-key"),e.AddRM_GPE(new x,"icon-link"),e.AddGroupMethod("选择输入"),e.AddRM_GPE(new b,"icon-equalizer"),e.AddRM_GPE(new A,"icon-settings","","小范围多选2025","&MarkID=MultipleChoiceSmall&DBModel=SFTable"),e.AddRM_GPE(new L,"icon-info"),e.AddRM_GPE(new A,"icon-settings","","小范围单选2025","&MarkID=SingleChoiceSmall&DBModel=SFTable"),e.AddRM_GPE(new T,"icon-magnifier"),e.AddGroupMethod("高级设置");const t=new D;t.Title="字段重命名",t.ClassMethod="DoRenameField",t.HisMap.AddTBString("key1","@KeyOfEn","字段重命名为?",!0,!1,0,100,100),t.RefMethodType=m.Func,t.Warning="如果是节点表单,系统就会把该流程上的所有同名的字段都会重命名,包括NDxxxRpt表单.",t.Icon="icon-refresh",e.AddRefMethod(t);const r=new D;r.Title="中文名重命名",r.ClassMethod="DoRenameCH",r.HisMap.AddTBString("key1","@Name","字段重命名为?",!0,!1,0,100,100),r.RefMethodType=m.Func,r.Warning="如果是节点表单,系统就会把该流程上的所有同名的字段都会重命名,包括NDxxxRpt表单.",r.Icon="icon-refresh",e.AddRefMethod(r);const a=new D;a.Title="类型强制转换",a.ClassMethod="DoTurnQZFieldType",a.HisMap.AddDDLSysEnum("key1",1,"数据类型",!0,!0,"MyDataType"),a.RefMethodType=m.Func,a.Warning="string类型转化为枚举,请先转为int,由int转枚举,",a.Icon="icon-directions",e.AddRefMethod(a),e.AddRM_GPN(new V,"icon-list");const l=new D;return l.Title="转成签批组件",l.ClassMethod="DoTurn2Check",l.RefMethodType=m.Func,l.Warning="确定要执行吗？执行后关闭窗口，刷新一下设计器.",l.Icon="icon-refresh",e.AddRefMethod(l),this._enMap=e,this._enMap}beforeUpdateInsertAction(){return d(this,null,function*(){return this.ExtDefVal==="DefVal"||this.ExtDefVal==="RichDefVal"||this.ExtDefVal!="0"&&this.ExtDefVal!="SQL"&&this.UIIsEnable=="0"&&(this.DefVal=this.ExtDefVal),this.ExtDefVal=="0"&&(this.DefVal=""),!0})}DoRenameField(e){return d(this,null,function*(){if(this.KeyOfEn===e)return"err@字段没有重命名";const t=yield new u("BP.Sys.FrmUI.MapAttrString",this.MyPK);yield t.Retrieve();const r=yield t.DoMethodReturnString("DoRenameField",e);return y.emit("reloadForm"),r})}DoTurn2Check(){return d(this,null,function*(){const e=new _(this.MyPK);return yield e.RetrieveFromDBSources(),e.UIContralType=14,yield e.Update(),"执行成功，请关闭页面，刷新F5设计器。"})}DoRenameCH(e){return d(this,null,function*(){if(this.Name===e)return"err@请输入不同的名字.";const t=yield new u("BP.Sys.FrmUI.MapAttrString",this.MyPK);yield t.Retrieve();const r=yield t.DoMethodReturnString("DoRenameCH",e);return y.emit("reloadForm"),r})}DoTurnFieldType(e){return d(this,null,function*(){const t=new u("BP.Sys.MapAttr",this.MyPK);if(yield t.Init(),yield t.RetrieveFromDBSources(),e){let r=0;return e.toLocaleLowerCase()=="date"&&(r=c.AppDate),e.toLocaleLowerCase()=="datetime"&&(r=c.AppDateTime),e.toLocaleLowerCase()=="int"&&(r=c.AppInt),e.toLocaleLowerCase()=="boolean"&&(r=c.AppBoolean),e.toLocaleLowerCase()=="float"&&(r=c.AppFloat),e.toLocaleLowerCase()=="money"&&(r=c.AppMoney),yield t.DoMethodReturnString("DoTurnFieldType",r)}return"请输入字段转换类型"})}DoTurnQZFieldType(e){return d(this,null,function*(){const t=new u("BP.Sys.MapAttr",this.MyPK);return yield t.Init(),yield t.RetrieveFromDBSources(),e==t.MyDataType?"转换的类型和字段类型一致":e?yield t.DoMethodReturnString("DoTurnQZFieldType",e.toString()):"请输入字段转换类型"})}}o(f,"SQLOfGroupAttr","");const ce=Object.freeze(Object.defineProperty({__proto__:null,MapAttrString:f},Symbol.toStringTag,{value:"Module"}));export{pe as G,f as M,ce as a};
