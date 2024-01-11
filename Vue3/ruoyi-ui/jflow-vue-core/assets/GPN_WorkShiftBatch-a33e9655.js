var D=Object.defineProperty;var h=(r,o,u)=>o in r?D(r,o,{enumerable:!0,configurable:!0,writable:!0,value:u}):r[o]=u;var F=(r,o,u)=>(h(r,typeof o!="symbol"?o+"":o,u),u);var p=(r,o,u)=>new Promise((A,E)=>{var B=e=>{try{s(u.next(e))}catch(m){E(m)}},a=e=>{try{s(u.throw(e))}catch(m){E(m)}},s=e=>e.done?A(e.value):Promise.resolve(e.value).then(B,a);s((u=u.apply(r,o)).next())});import{G as i,D as c}from"./DataType-bee683d2.js";import{Auth as n}from"./Auth-d243659f.js";import{PageBaseGroupNew as f}from"./PageBaseGroupNew-f3cea057.js";import"./index-0641fe48.js";import"./ParamUtils-cdc24dd6.js";import"./SystemConfig-a6bcf71f.js";import"./bignumber-cf158d26.js";import"./ParamsUtils-3cbc5822.js";import"./UAC-e94b40bb.js";import"./Map-fd3e5682.js";import"./Attrs-5fe87dc4.js";import"./EnumLab-3cbd0812.js";import"./Attr-67c5e345.js";import"./RefMethod-9839f923.js";import"./SearchNormal-5c7fda42.js";import"./SearchFKEnum-31a3a609.js";import"./Glo-7eaa2cb6.js";import"./EnMapExt-8e17025c.js";import"./EntityMyPK-c5fcd9a6.js";import"./Entities-4ebab633.js";import"./Group-ab70f402.js";import"./Page-34b19d96.js";import"./EnumLab-d43291c1.js";class O extends f{constructor(){super("GPN_WorkShiftBatch");F(this,"Docs0",`
  #### \u5E2E\u52A9
  - \u6309\u7167\u8282\u70B9\u8868\u5355\u7684\u5B57\u6BB5\u4F5C\u4E3A\u6284\u9001\u4EBA.
  - \u901A\u5E38\u662F\u5728\u8282\u70B9\u8868\u5355\u4E0A\u52A0\u4E00\u4E2A\u5B57\u6BB5,\u8FD9\u4E2A\u5B57\u6BB5\u5B58\u50A8\u7684\u662F\u4EBA\u5458\u8D26\u53F7\uFF0C\u591A\u4E2A\u4EBA\u5458\u4F7F\u7528\u9017\u53F7\u5206\u5F00.
  #### \u8FD0\u884C\u56FE\u4F8B
  - @liang.

`);F(this,"Docs1",`
  #### \u5E2E\u52A9
  - \u81EA\u52A8\u6284\u9001\u7ED9\u8981\u7ED1\u5B9A\u7684\u4EBA\u5458.
`);F(this,"Docs2",`
  #### \u5E2E\u52A9
  - \u6309\u7167\u7ED1\u5B9A\u7684\u90E8\u89D2\u8272\u4E0B\u7684\u4EBA\u5458\u96C6\u5408\u4F5C\u4E3A\u6284\u9001\u4EBA.
  - \u6709\u4E00\u4E2A\u89C4\u5219
  
`);this.PageTitle="\u5DE5\u4F5C\u6279\u91CF\u79FB\u4EA4"}Init(){this.AddGroup("A","\u8BF7\u9009\u62E9\u89C4\u5219"),this.SelectItemsByTreeEns("Shift","\u9009\u62E9\u5F53\u4E8B\u4EBA",this.Docs1,!1,i.srcDeptLazily,i.srcDeptRoot,i.srcEmpLazily,"@No=\u8D26\u53F7@Name=\u540D\u79F0@Tel=\u7535\u8BDD");const u=" SELECT No,Name FROM WF_Flow ";this.SelectItemsByList("Shift.Flows","\u8981\u79FB\u4EA4\u7684\u6D41\u7A0B",this.Docs0,!0,u),this.SelectItemsByTreeEns("Shift.Flows.ToEmp","\u79FB\u4EA4\u7ED9",this.Docs1,!1,i.srcDeptLazily,i.srcDeptRoot,i.srcEmpLazily,"@No=\u8D26\u53F7@Name=\u540D\u79F0@Tel=\u7535\u8BDD")}GenerSorts(){return p(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(u,A,E,B,a){return p(this,null,function*(){if(u!="Shift.Flows.ToEmp")return;const s=this.RequestVal("tb1","Shift"),e=this.RequestVal("tb1","Shift.Flows"),m=this.RequestVal("tb2","Shift.Flows"),t=new n;if(t.MyPK=s+"_"+E,(yield t.IsExits())==!0){alert("\u4EBA\u5458["+B+"]\u5DF2\u7ECF\u88AB\u9009\u62E9.");return}t.Auther=s,t.AuthType=1,t.AutherToEmpNo=E,t.AutherToEmpName=B,t.RDT=c.CurrentDate,t.FlowNo=e,t.FlowNoT=m,yield t.Insert();let l="";return l="/@/WF/Comm/EnOnly.vue?EnName=TS.Port.Auth&PKVal="+t.MyPK,"url@"+l})}}export{O as GPN_WorkShiftBatch};
