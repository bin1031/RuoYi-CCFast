var u=Object.defineProperty;var h=(s,e,t)=>e in s?u(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var I=(s,e,t)=>(h(s,typeof e!="symbol"?e+"":e,t),t);var c=(s,e,t)=>new Promise((a,n)=>{var i=r=>{try{o(t.next(r))}catch(p){n(p)}},m=r=>{try{o(t.throw(r))}catch(p){n(p)}},o=r=>r.done?a(r.value):Promise.resolve(r.value).then(i,m);o((t=t.apply(s,e)).next())});import{FrmSorts as y}from"./FrmSort-CUghKp78.js";import{aX as x,ay as l,aq as d,ar as F,H as A}from"./entry/index-DWGGoYRS-1717460562400.js";import"./vue-BELWaG5H.js";import"./antd-CAq2h-hM.js";class N extends x{constructor(){super("GPN_ImpFrm");I(this,"ImpLocal",`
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
  `);this.PageTitle="导入表单"}Init(){return c(this,null,function*(){this.AddGroup("A","导入表单","icon-xxx"),this.FileUpload("ImpLocal","从本机导入","",this.ImpLocal);const a=l.AtParaStringToJson("@0=按照模版的表单编号导入1@1=按照模版的表单编号导入2@2=按照模版的表单编号导入3"),n=Object.keys(a),i=[];for(const m of n)i.push({No:m,Name:a[m]});this.SelectItemsByList("ImpLocal.Way","选择模式",this.ImpLocal,!1,JSON.stringify(i)),this.SelectItemsByGroupList("ImpFrmID","从表单库导入",this.ImpFrmID,!1,l.srcFrmTree,l.srcFrmList),this.AddIcon("ImpFrmID","icon-user"),this.AddIcon("ImpFrmIDxx","icon-user"),this.AddIcon("ImpFrmIDxx","icon-user")})}GenerSorts(){return c(this,null,function*(){const t=new y;return yield t.Init(),yield t.RetrieveAll(),t})}Save_TextBox_X(t,a,n,i,m){return c(this,null,function*(){if(t==="ImpLocal.Way"){const o=new A("BP.WF.HttpHandler.WF_Admin_Template");o.AddFile(this.UploadFile),o.AddPara("RB_ImpType",n),o.AddPara("FrmSort",a);const r=yield o.DoMethodReturnString("ImpFrmLocal_Done");return r.includes("err@")?new d(F.Error,r):new d(F.Message,r)}})}}export{N as GPN_ImpFrm};
