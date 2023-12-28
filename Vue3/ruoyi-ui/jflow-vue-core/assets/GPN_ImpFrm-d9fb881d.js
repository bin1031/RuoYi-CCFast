var u=Object.defineProperty;var h=(s,r,t)=>r in s?u(s,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[r]=t;var I=(s,r,t)=>(h(s,typeof r!="symbol"?r+"":r,t),t);var c=(s,r,t)=>new Promise((a,n)=>{var i=e=>{try{o(t.next(e))}catch(p){n(p)}},m=e=>{try{o(t.throw(e))}catch(p){n(p)}},o=e=>e.done?a(e.value):Promise.resolve(e.value).then(i,m);o((t=t.apply(s,r)).next())});import{FrmSorts as y}from"./FrmSort-26db2d32.js";import{fc as x,eX as l,eZ as d,ad as F,H as A}from"./index-68beeb37.js";import"./EntityTree-6e9638ce.js";import"./assign-960eb551.js";import"./_createAssigner-bd5a8e39.js";class S extends x{constructor(){super("GPN_ImpFrm");I(this,"ImpLocal",`
  #### 帮助 
   ##### 上传模板
   - 请上传您的表单模板.
   ##### 选择导入模式
   - 请选择导入模式.
   - 按照模版的表单编号导入1：如果该编号已经存在就提示错误.
   - 按照模版的表单编号导入2：如果该编号已经存在就直接覆盖.
   - 按照模版的表单编号导入3：如果该编号已经存在就增加@WebUser.OrgNo(组织编号)导入.
        `);I(this,"ImpFrmID",`
  #### 帮助
   - 从表单库导入
  `);this.PageTitle="导入表单"}Init(){return c(this,null,function*(){this.AddGroup("A","导入表单","icon-xxx"),this.FileUpload("ImpLocal","从本机导入","",this.ImpLocal);const t="@0=按照模版的表单编号导入1@1=按照模版的表单编号导入2@2=按照模版的表单编号导入3",a=l.AtParaStringToJson(t),n=Object.keys(a),i=[];for(const m of n)i.push({No:m,Name:a[m]});this.SelectItemsByList("ImpLocal.Way","选择模式",this.ImpLocal,!1,JSON.stringify(i)),this.SelectItemsByGroupList("ImpFrmID","从表单库导入",this.ImpFrmID,!1,l.srcFrmTree,l.srcFrmList),this.AddIcon("ImpFrmID","icon-user"),this.AddIcon("ImpFrmIDxx","icon-user"),this.AddIcon("ImpFrmIDxx","icon-user")})}GenerSorts(){return c(this,null,function*(){const t=new y;return yield t.Init(),yield t.RetrieveAll(),t})}Save_TextBox_X(t,a,n,i,m){return c(this,null,function*(){if(t==="ImpLocal.Way"){const o=new A("BP.WF.HttpHandler.WF_Admin_Template");o.AddFile(this.UploadFile),o.AddPara("RB_ImpType",n),o.AddPara("FrmSort",a);const e=yield o.DoMethodReturnString("ImpFrmLocal_Done");return e.includes("err@")?new d(F.Error,e):new d(F.Message,e)}})}}export{S as GPN_ImpFrm};
