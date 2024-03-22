var h=Object.defineProperty;var f=(o,e,t)=>e in o?h(o,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[e]=t;var s=(o,e,t)=>(f(o,typeof e!="symbol"?e+"":e,t),t);var p=(o,e,t)=>new Promise((r,n)=>{var d=l=>{try{a(t.next(l))}catch(m){n(m)}},A=l=>{try{a(t.throw(l))}catch(m){n(m)}},a=l=>l.done?r(l.value):Promise.resolve(l.value).then(d,A);a((t=t.apply(o,e)).next())});import{EntityNoName as B}from"./EntityNoName-BfU375Wb.js";import{UAC as M}from"./UAC-CQQW0w-B.js";import{Map as F}from"./Map-B3DQZdLL.js";import{Dept as y}from"./Dept-PbcP6arh.js";import{Auths as N,AuthAttr as D}from"./Auth-BNKhAEfg.js";import{RefMethod as u}from"./RefMethod-pkK99_Sa.js";import P from"./BSEntity-NhA5yziU.js";import{W as i}from"./entry/index-B8LV66Yq-1711106914228.js";import{GPN_WorkShift as T}from"./GPN_WorkShift-BkkxyLEZ.js";import{CCBPMRunModel as c}from"./SystemConfig-BIkSBShB.js";import{PageBaseGroupEdit as w}from"./PageBaseGroupEdit-BS6iQcqG.js";class g extends w{constructor(){super("GPE_MyFrmStyle");s(this,"Desc0",`
  #### 帮助
   - 表单风格有两种风格：经典风格,简洁风格;
   - 经典风格有三种模式：1.默认模式，2.时尚模式，3.黑色模式。
   - 简洁风格有两种模式：1.简洁清晰模式，2.简洁紧凑模式。
   - 现在采用的是经典风格的默认模式。
   #### 运行效果图
   - ![输入图片说明](/resource/WF/Admin/AttrNode/FrmSln/Img/FrmStyle.png "屏幕截图.png")
 `);s(this,"Desc1",`
 #### 帮助
  - 表单风格有两种风格;
  - 经典风格有三种模式：1.默认模式，2.时尚模式，3.黑色模式。
  - 简洁风格有两种模式：1.简洁清晰模式，2.简洁紧凑模式。
  - 现在采用的是经典风格的时尚模式。
  #### 运行效果图
  - ![输入图片说明](/resource/WF/Admin/AttrNode/FrmSln/Img/FrmStyle1.png "屏幕截图.png")
`);s(this,"Desc2",`
#### 帮助
 - 表单风格有两种风格;
 - 经典风格有三种模式：1.默认模式，2.时尚模式，3.黑色模式。
 - 简洁风格有两种模式：1.简洁清晰模式，2.简洁紧凑模式。
 - 现在采用的是经典风格的黑色模式。
 #### 运行效果图
![输入图片说明](/resource/WF/Admin/AttrNode/FrmSln/Img/FrmStyle2.png "屏幕截图.png")
`);s(this,"Desc3",`
#### 帮助
 - 表单风格有两种风格;
 - 经典风格有三种模式：1.默认模式，2.时尚模式，3.黑色模式。
 - 简洁风格有两种模式：1.简洁清晰模式，2.简洁紧凑模式。
 - 现在采用的是时尚风格的简洁清晰模式。
 #### 运行效果图
![输入图片说明](/resource/WF/Admin/AttrNode/FrmSln/Img/FrmStyle3.png "屏幕截图.png")
`);s(this,"Desc4",`
#### 帮助
 - 表单风格有两种风格;
 - 经典风格有三种模式：1.默认模式，2.时尚模式，3.黑色模式。
 - 简洁风格有两种模式：1.简洁清晰模式，2.简洁紧凑模式。
 - 现在采用的是经典风格的简洁紧凑模式。
 #### 运行效果图
![输入图片说明](/resource/WF/Admin/AttrNode/FrmSln/Img/FrmStyle4.png "屏幕截图.png")
`);s(this,"Desc11",`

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

 `);s(this,"Desc21",`
  #### 帮助
  - 对于节点表单有效.
  - 建议使用审核组件.
  #### 其它 
  - 该功能在2022.10以后的版本取消了.
  `);this.PageTitle="表单风格"}Init(){this.entity=new S,this.KeyOfEn="FrmStyle",this.AddGroup("A","经典风格"),this.Blank("0","默认模式",this.Desc0),this.Blank("1","时尚模式",this.Desc1),this.Blank("2","黑色模式",this.Desc2),this.AddGroup("B","简洁风格"),this.Blank("3","清晰模式",this.Desc3),this.Blank("4","紧凑模式",this.Desc4)}AfterSave(t,r){if(t==r)throw new Error("Method not implemented.")}BtnClick(t,r,n){if(t==r||t===n)throw new Error("Method not implemented.")}}const K=Object.freeze(Object.defineProperty({__proto__:null,GPE_MyFrmStyle:g},Symbol.toStringTag,{value:"Module"}));class S extends B{constructor(e){if(super("TS.Port.MySetting"),e){if(i.CCBPMRunModel==c.SAAS&&e!="admin"){this.setPKVal(i.OrgNo+"_"+e),this.SetValByKey("UserID",e);return}this.setPKVal(e)}}get HisUAC(){const e=new M;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new F("WF_Emp","我的设置");e.AddGroupAttr("基本信息"),e.AddTBStringPK("No",null,"账号",!0,!0,1,3,50),e.AddTBString("UserID",null,"UserID",!0,!1,0,50,200),e.AddTBString("Name",null,"名称",!0,!1,0,50,200),e.AddDDLEntities("FK_Dept",null,"部门",new y,!1),e.AddTBString("Tel",null,"电话",!0,!1,0,50,200),e.AddTBString("Email",null,"邮件",!0,!1,0,50,200),e.AddTBInt("FrmStyle",0,"表单风格",!1,!1),e.AddDDLStringEnum("SysLang","CH","系统语言","@CH=中文@En=英文@FT=繁体@JP=日文",!0),e.AddRM_DtlSearch("授权",new N,D.Auther,"","","AutherToEmpNo,AutherToEmpName,FlowNoT","icon-drop",!1,"");const t=new u;t.Title="修改密码",t.ClassMethod="CPass",t.HisAttrs.AddTBString("p1",null,"原密码",!0,!1,0,100,1e3,!0),t.HisAttrs.AddTBString("p2",null,"新密码",!0,!1,0,100,1e3,!0),t.HisAttrs.AddTBString("p3",null,"确认密码",!0,!1,0,100,1e3,!0),e.AddRefMethod(t);const r=new u;r.Title="设置头像",r.ClassMethod="SetIcon",r.HisAttrs.AddTBImageUpload("f1","","更换头像",!0,!1),e.AddRefMethod(r);const n=new u;return n.Title="设置签名（电子签名图片）",n.ClassMethod="SetSigine",n.HisAttrs.AddTBImageUpload("f1","","上传签名",!0,!1),e.AddRefMethod(n),e.AddRM_GPE(new g,"icon-drop"),e.AddRM_GPN(new T,"icon-login"),this._enMap=e,this._enMap}SetIcon(){return"未实现."}SetSigine(){return"未实现."}CPass(e,t,r){return p(this,null,function*(){if(!e||!t||!r)return"新密码或旧密码不能为空,请填写完整.";{let n=i.No;i.CCBPMRunModel==c.SAAS&&(n=i.OrgNo+"_"+i.No);const d=new P("BP.Port.Emp",n);return yield d.Retrieve(),yield d.DoMethodReturnString("ChangePass",e,t,r)}})}}const j=Object.freeze(Object.defineProperty({__proto__:null,MySetting:S},Symbol.toStringTag,{value:"Module"}));export{g as G,S as M,K as a,j as b};
