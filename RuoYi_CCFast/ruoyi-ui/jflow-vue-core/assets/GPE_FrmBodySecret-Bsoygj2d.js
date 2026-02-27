var N=Object.defineProperty;var b=(a,t,e)=>t in a?N(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var D=(a,t,e)=>b(a,typeof t!="symbol"?t+"":t,e);var m=(a,t,e)=>new Promise((r,o)=>{var n=s=>{try{i(e.next(s))}catch(p){o(p)}},c=s=>{try{i(e.throw(s))}catch(p){o(p)}},i=s=>s.done?r(s.value):Promise.resolve(s.value).then(n,c);i((e=e.apply(a,t)).next())});import{M as W,a as T}from"./MapExt-BqYiDMSK.js";import{PageBaseGroupEdit as U}from"./PageBaseGroupEdit-XA5NiGIs.js";import"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class E extends U{constructor(){super("GPE_FrmBodySecret");D(this,"Desc0",`
  #### 不设置背景保密
  - 不显示背景水印，表单背景正常显示。
  - 适用于不需要背景水印的场景。
  `);D(this,"DescText",`
  #### 文本模式
  - 在表单背景上显示配置的文本内容作为水印。
  - **配置格式**：支持ccbpm表达式和环境变量
  - **格式示例**：@WebUser.No - @RDT - @WebUser.DeptName
  #### 支持的环境变量
  - **@WebUser.No**：登录人员账号
  - **@WebUser.Name**：登录人员名称
  - **@WebUser.DeptNo**：登录人员部门编号
  - **@WebUser.DeptName**：登录人员部门名称
  - **@RDT**：当前日期时间
  - **@OID**：表单主键
  - **@No**：表单编号
  #### 使用场景
  - **防止截图泄露**：在背景显示操作人信息，防止表单截图被滥用
  - **水印标识**：显示表单的创建时间、操作人等信息
  - **保密提醒**：显示"保密"、"内部资料"等标识文字
  #### 配置示例
  - \`@WebUser.No - @RDT - @WebUser.DeptName\`
  - \`保密资料 - @WebUser.Name - @RDT\`
  - \`内部资料 - 禁止外传\`
  #### 注意事项
  - 水印文字会显示在表单背景上，不会遮挡表单内容
  - 支持使用环境变量，系统会自动替换为实际值
  - 建议使用简洁的文字，避免影响表单可读性
  `);this.PageTitle="背景保密"}Init(){return m(this,null,function*(){this.entity=new W,this.KeyOfEn=T.DoWay,yield this.entity.InitDataForMapData("FrmBodySecret",this.GetRequestVal("PKVal"),"None"),this.AddGroup("A","背景保密"),this.Blank("None","不设置",this.Desc0),this.SingleTB("Text","文本模式","Tag1",this.DescText,"格式示例:@WebUser.No - @RDT - @WebUser.DeptName",1)})}BtnClick(e,r,o){}AfterSave(e,r){return m(this,null,function*(){})}}export{E as GPE_FrmBodySecret};
