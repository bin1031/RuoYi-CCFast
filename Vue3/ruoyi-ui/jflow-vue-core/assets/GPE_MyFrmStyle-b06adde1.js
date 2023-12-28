var m=Object.defineProperty;var g=(n,e,t)=>e in n?m(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var l=(n,e,t)=>(g(n,typeof e!="symbol"?e+"":e,t),t);var c=(n,e,t)=>new Promise((s,r)=>{var u=o=>{try{d(t.next(o))}catch(i){r(i)}},h=o=>{try{d(t.throw(o))}catch(i){r(i)}},d=o=>o.done?s(o.value):Promise.resolve(o.value).then(u,h);d((t=t.apply(n,e)).next())});import{cK as f,ab as S,as as B,cL as M,cW as a}from"./index-68beeb37.js";import{Dept as y}from"./Dept-8ffaefb6.js";import{Auths as w,AuthAttr as T}from"./Auth-4bb118e1.js";import E from"./BSEntity-04e1e554.js";import{PageBaseGroupEdit as P}from"./PageBaseGroupEdit-287607fe.js";class A extends f{constructor(e){super("TS.Port.MySetting"),e&&this.setPKVal(e)}get HisUAC(){const e=new B;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new M("WF_Emp","我的设置");e.AddGroupAttr("基本信息"),e.AddTBStringPK("No",null,"账号",!0,!0,1,3,50),e.AddTBString("Name",null,"名称",!0,!1,0,50,200),e.AddDDLEntities("FK_Dept",null,"部门",new y,!1),e.AddTBString("Tel",null,"电话",!0,!1,0,50,200),e.AddTBString("Email",null,"邮件",!0,!1,0,50,200),e.AddTBInt("FrmStyle",0,"表单风格",!1,!1),e.AddDDLStringEnum("SysLang","CH","系统语言","@CH=中文@En=英文@FT=繁体@JP=日文",!0),e.AddRM_DtlSearch("授权",new w,T.Auther,"","","","icon-drop",!1,"");const t=new a;t.Title="修改密码",t.ClassMethod="CPass",t.HisAttrs.AddTBString("p1",null,"原密码",!0,!1,0,100,1e3,!0),t.HisAttrs.AddTBString("p2",null,"新密码",!0,!1,0,100,1e3,!0),t.HisAttrs.AddTBString("p3",null,"确认密码",!0,!1,0,100,1e3,!0),e.AddRefMethod(t);const s=new a;s.Title="设置头像",s.ClassMethod="SetIcon",s.HisAttrs.AddTBImageUpload("f1","","更换头像",!0,!1),e.AddRefMethod(s);const r=new a;return r.Title="设置签名",r.ClassMethod="SetSigine",r.HisAttrs.AddTBImageUpload("f1","","上传签名",!0,!1),e.AddRefMethod(r),e.AddRM_GPE(new p,"icon-drop"),this._enMap=e,this._enMap}SetIcon(){return"未实现."}SetSigine(){return"未实现."}CPass(e,t,s){return c(this,null,function*(){const r=new E("BP.Port.Emp");return r.No=S.No,yield r.Retrieve(),yield r.DoMethodReturnString("CPage",e,t,s)})}}const C=Object.freeze(Object.defineProperty({__proto__:null,MySetting:A},Symbol.toStringTag,{value:"Module"}));class p extends P{constructor(){super("GPE_MyFrmStyle");l(this,"Desc0",`
  #### 帮助
  
   - 默认为不处理。
   - 批处理有两种模式：1 审核组件的批处理，2.审核分组的批处理。
   - 审核组件的批处理：是当前节点启用了审核组件，审核意见的时候。
   - 审核分组的批处理：是采用经典表单设计模式，设计的审核分组，用户填写意见是填写的审核分组。

 `);l(this,"Desc1",`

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

 `);l(this,"Desc2",`
  #### 帮助
  - 对于节点表单有效.
  - 建议使用审核组件.
  #### 其它 
  - 该功能在2022.10以后的版本取消了.
  `);this.PageTitle="表单风格"}Init(){this.entity=new A,this.KeyOfEn="FrmStyle",this.AddGroup("A","经典风格"),this.Blank("0","简洁模式",this.Desc0),this.Blank("1","表格模式",this.Desc0),this.AddGroup("A","时尚"),this.Blank("20","表格模式",this.Desc0),this.Blank("21","表格模式",this.Desc0)}AfterSave(t,s){if(t==s)throw new Error("Method not implemented.")}BtnClick(t,s,r){if(t==s||t===r)throw new Error("Method not implemented.")}}const G=Object.freeze(Object.defineProperty({__proto__:null,GPE_MyFrmStyle:p},Symbol.toStringTag,{value:"Module"}));export{G,C as M};
