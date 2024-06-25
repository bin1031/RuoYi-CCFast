var h=Object.defineProperty;var f=(s,e,t)=>e in s?h(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var l=(s,e,t)=>f(s,typeof e!="symbol"?e+"":e,t);var A=(s,e,t)=>new Promise((r,n)=>{var i=o=>{try{d(t.next(o))}catch(u){n(u)}},c=o=>{try{d(t.throw(o))}catch(u){n(u)}},d=o=>o.done?r(o.value):Promise.resolve(o.value).then(i,c);d((t=t.apply(s,e)).next())});import{o as y,W as a,C as m,c2 as B,aB as M,f as F,bA as N,U as w,q as E,B as g,H as T}from"./entry/index-tRmWMWwT-1719280569339.js";import{Auths as D,AuthAttr as P}from"./Auth-3kF5-H53.js";import{GPN_WorkShift as _}from"./GPN_WorkShift-DyVpM6IT.js";import{PageBaseGroupEdit as I}from"./PageBaseGroupEdit-DpGRAgv1.js";class p extends I{constructor(){super("GPE_MyFrmStyle");l(this,"Desc0",`
  #### 帮助
   - 表单风格有两种风格：经典风格,简洁风格;
   - 经典风格有三种模式：1.默认模式，2.时尚模式，3.黑色模式。
   - 简洁风格有两种模式：1.简洁清晰模式，2.简洁紧凑模式。
   - 现在采用的是经典风格的默认模式。
   #### 运行效果图
   - ![输入图片说明](/resource/WF/Admin/AttrNode/FrmSln/Img/FrmStyle.png "屏幕截图.png")
 `);l(this,"Desc1",`
 #### 帮助
  - 表单风格有两种风格;
  - 经典风格有三种模式：1.默认模式，2.时尚模式，3.黑色模式。
  - 简洁风格有两种模式：1.简洁清晰模式，2.简洁紧凑模式。
  - 现在采用的是经典风格的时尚模式。
  #### 运行效果图
  - ![输入图片说明](/resource/WF/Admin/AttrNode/FrmSln/Img/FrmStyle1.png "屏幕截图.png")
`);l(this,"Desc2",`
#### 帮助
 - 表单风格有两种风格;
 - 经典风格有三种模式：1.默认模式，2.时尚模式，3.黑色模式。
 - 简洁风格有两种模式：1.简洁清晰模式，2.简洁紧凑模式。
 - 现在采用的是经典风格的黑色模式。
 #### 运行效果图
![输入图片说明](/resource/WF/Admin/AttrNode/FrmSln/Img/FrmStyle2.png "屏幕截图.png")
`);l(this,"Desc3",`
#### 帮助
 - 表单风格有两种风格;
 - 经典风格有三种模式：1.默认模式，2.时尚模式，3.黑色模式。
 - 简洁风格有两种模式：1.简洁清晰模式，2.简洁紧凑模式。
 - 现在采用的是时尚风格的简洁清晰模式。
 #### 运行效果图
![输入图片说明](/resource/WF/Admin/AttrNode/FrmSln/Img/FrmStyle3.png "屏幕截图.png")
`);l(this,"Desc4",`
#### 帮助
 - 表单风格有两种风格;
 - 经典风格有三种模式：1.默认模式，2.时尚模式，3.黑色模式。
 - 简洁风格有两种模式：1.简洁清晰模式，2.简洁紧凑模式。
 - 现在采用的是经典风格的简洁紧凑模式。
 #### 运行效果图
![输入图片说明](/resource/WF/Admin/AttrNode/FrmSln/Img/FrmStyle4.png "屏幕截图.png")
`);l(this,"Desc11",`

  #### 说明

   - 仅仅对当前节点启用了审批组件(或者签批组件)有效.
   - 审核组件的信息会记录到审核信息表里面.
   - 通过设置批量审批属性可以灵活的满足不同的客户需求.
   
  #### 运行效果图
  
  ![输入图片说明](/resource/WF/Admin/AttrNode/BatchRole/Img/NodeBatchRole.png "屏幕截图.png")

  #### 流程案例图
  - 减刑假释流程
  ![输入图片说明](/resource/WF/Admin/AttrNode/BatchRole/Img/NodeBatchRoleFlow.png "屏幕截图.png")
  - 批次减刑流程
  ![输入图片说明](/resource/WF/Admin/AttrNode/BatchRole/Img/NodeBatchRoleFlow1.png "屏幕截图.png")

  
  #### 配置说明

  ![输入图片说明](/resource/WF/Admin/AttrNode/BatchRole/Img/NodeBatchRoleFlow2.png "屏幕截图.png")

 `);l(this,"Desc21",`
  #### 帮助
  - 对于节点表单有效.
  - 建议使用审核组件.
  #### 其它 
  - 该功能在2022.10以后的版本取消了.
  `);this.PageTitle="表单风格"}Init(){this.entity=new S,this.KeyOfEn="FrmStyle",this.AddGroup("A","经典风格"),this.Blank("0","默认模式",this.Desc0),this.Blank("1","时尚模式",this.Desc1),this.Blank("2","黑色模式",this.Desc2),this.AddGroup("B","简洁风格"),this.Blank("3","清晰模式",this.Desc3),this.Blank("4","紧凑模式",this.Desc4)}AfterSave(t,r){if(t==r)throw new Error("Method not implemented.")}BtnClick(t,r,n){if(t==r||t===n)throw new Error("Method not implemented.")}}const b=Object.freeze(Object.defineProperty({__proto__:null,GPE_MyFrmStyle:p},Symbol.toStringTag,{value:"Module"}));class S extends y{constructor(e){super("TS.Port.MySetting"),a.CCBPMRunModel==m.SAAS&&(e==null?void 0:e.includes("_"))==!1&&(e=a.OrgNo+"_"+e),e&&this.setPKVal(e)}get HisUAC(){const e=new w;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new E("WF_Emp","我的设置");e.AddGroupAttr("基本信息"),e.AddTBStringPK("No",null,"账号",!0,!0,1,3,50),e.AddTBString("UserID",null,"UserID",!0,!1,0,50,200),e.AddTBString("Name",null,"名称",!0,!1,0,50,200),e.AddDDLEntities("FK_Dept",null,"部门",new B,!1),e.AddTBString("Tel",null,"电话",!0,!1,0,50,200),e.AddTBString("Email",null,"邮件",!0,!1,0,50,200),e.AddTBInt("FrmStyle",0,"表单风格",!1,!1),e.AddDDLStringEnum("SysLang","CH","系统语言","@CH=中文@En=英文@FT=繁体@JP=日文",!0),e.AddRM_DtlSearch("授权",new D,P.Auther,"","","AutherToEmpNo,AutherToEmpName,AuthTypeText","icon-drop",!1,"");const t=new g;t.Title="修改密码",t.ClassMethod="CPass",t.HisAttrs.AddTBString("p1",null,"原密码",!0,!1,0,100,1e3,!0),t.HisAttrs.AddTBString("p2",null,"新密码",!0,!1,0,100,1e3,!0),t.HisAttrs.AddTBString("p3",null,"确认密码",!0,!1,0,100,1e3,!0),e.AddRefMethod(t);const r=new g;r.Title="设置头像",r.ClassMethod="SetIcon",r.HisAttrs.AddTBImageUpload("f1","","更换头像",!0,!1),e.AddRefMethod(r);const n=new g;return n.Title="设置签名（电子签名图片）",n.ClassMethod="SetSigine",n.HisAttrs.AddTBImageUpload("f1","","上传签名",!0,!1),e.AddRefMethod(n),e.AddRM_GPE(new p,"icon-drop"),e.AddRM_GPN(new _,"icon-login"),this._enMap=e,this._enMap}SetIcon(){return"未实现."}SetSigine(){return"未实现."}CPass(e,t,r){return A(this,null,function*(){if(!e||!t||!r)return"新密码或旧密码不能为空,请填写完整.";{let n=a.No;a.CCBPMRunModel==m.SAAS&&(n=a.OrgNo+"_"+a.No);const i=new M("BP.Port.Emp",n);yield i.Retrieve();const{VITE_GLOB_ENCRYPTION_KEY:c}=F(),d=new N({key:c});return e=d.encryptByAES(e),t=d.encryptByAES(t),r=d.encryptByAES(r),yield i.DoMethodReturnString("ChangePass",e,t,r)}})}DingDingSetting(e,t){return A(this,null,function*(){if(!e||!t)return"人员或流程不能为空,请选择.";{const r=new T("bp.cdtb.Handler");return yield r.AddPara("EmpNo",e),yield r.AddPara("FlowNo",t),yield r.DoMethodReturnString("taskCycle")}})}}const k=Object.freeze(Object.defineProperty({__proto__:null,MySetting:S},Symbol.toStringTag,{value:"Module"}));export{p as G,S as M,b as a,k as b};
