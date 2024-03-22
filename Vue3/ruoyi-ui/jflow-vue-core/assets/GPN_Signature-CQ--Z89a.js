var h=Object.defineProperty;var P=(n,t,e)=>t in n?h(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var d=(n,t,e)=>(P(n,typeof t!="symbol"?t+"":t,e),e);var i=(n,t,e)=>new Promise((s,o)=>{var l=r=>{try{a(e.next(r))}catch(p){o(p)}},m=r=>{try{a(e.throw(r))}catch(p){o(p)}},a=r=>r.done?s(r.value):Promise.resolve(r.value).then(l,m);a((e=e.apply(n,t)).next())});import{PageBaseGroupNew as _,GPNReturnObj as c,GPNReturnType as u}from"./PageBaseGroupNew-BOCbk3bG.js";import{H as A}from"./entry/index-B8LV66Yq-1711106914228.js";import"./Group-D-E0jV6Y.js";import"./Page-VNcEBa-D.js";import"./EnumLab-mdeofZu2.js";import"./vue-DQhlw3Fp.js";import"./antd-bxgYqXvL.js";class N extends _{constructor(){super("GPN_Signature");d(this,"ImpLocal",`
  #### 帮助 
   ##### 上传模板
   - 请上传您的表单模板.
   ##### 选择导入模式
   - 请选择导入模式.
   - 按照模版的表单编号导入1：如果该编号已经存在就提示错误.
   - 按照模版的表单编号导入2：如果该编号已经存在就直接覆盖.
   - 按照模版的表单编号导入3：如果该编号已经存在就增加@WebUser.OrgNo(组织编号)导入.
        `);d(this,"ImpFrmID",`
  #### 帮助
   - 从表单库导入
  `);this.PageTitle="字段签名"}Init(){return i(this,null,function*(){this.AddGroup("A","字段签名","icon-xxx"),this.AddBlank("0","图片签名",this.HelpUn),this.AddBlank("1","手写签名",this.HelpUn),this.AddBlank("2","电子签章",this.HelpUn)})}GenerSorts(){return i(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,s,o,l,m){return i(this,null,function*(){if(e==="ImpLocal.Way"){const a=new A("BP.WF.HttpHandler.WF_Admin_Template");a.AddFile(this.UploadFile),a.AddPara("RB_ImpType",o),a.AddPara("FrmSort",s);const r=yield a.DoMethodReturnString("ImpFrmLocal_Done");return r.includes("err@")?new c(u.Error,r):new c(u.Message,r)}})}}export{N as GPN_Signature};
