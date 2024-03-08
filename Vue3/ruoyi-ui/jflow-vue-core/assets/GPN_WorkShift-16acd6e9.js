var c=Object.defineProperty;var l=(s,t,u)=>t in s?c(s,t,{enumerable:!0,configurable:!0,writable:!0,value:u}):s[t]=u;var a=(s,t,u)=>(l(s,typeof t!="symbol"?t+"":t,u),u);var F=(s,t,u)=>new Promise((E,o)=>{var n=r=>{try{e(u.next(r))}catch(i){o(i)}},A=r=>{try{e(u.throw(r))}catch(i){o(i)}},e=r=>r.done?E(r.value):Promise.resolve(r.value).then(n,A);e((u=u.apply(s,t)).next())});import{Y as m,a1 as w,$ as f}from"./index-4c6da1f8.js";import{TransferWork as h}from"./restApi-eb2f71ef.js";import{PageBaseGroupNew as d}from"./PageBaseGroupNew-ce9e7eba.js";import{G as B}from"./DataType-48ee2d0d.js";import"./Group-ab70f402.js";import"./Page-b6f6a824.js";import"./EnumLab-bbec08b6.js";import"./ParamUtils-cdc24dd6.js";import"./SystemConfig-31c33995.js";import"./bignumber-cf158d26.js";import"./ParamsUtils-3cbc5822.js";class L extends d{constructor(){super("GPN_WorkShift");a(this,"Docs0",`
  #### \u5E2E\u52A9
  - \u6309\u7167\u8282\u70B9\u8868\u5355\u7684\u5B57\u6BB5\u4F5C\u4E3A\u6284\u9001\u4EBA.
  - \u901A\u5E38\u662F\u5728\u8282\u70B9\u8868\u5355\u4E0A\u52A0\u4E00\u4E2A\u5B57\u6BB5,\u8FD9\u4E2A\u5B57\u6BB5\u5B58\u50A8\u7684\u662F\u4EBA\u5458\u8D26\u53F7\uFF0C\u591A\u4E2A\u4EBA\u5458\u4F7F\u7528\u9017\u53F7\u5206\u5F00.
  #### \u8FD0\u884C\u56FE\u4F8B
  - @liang.

`);a(this,"Docs1",`
  #### \u5E2E\u52A9
  - \u81EA\u52A8\u6284\u9001\u7ED9\u8981\u7ED1\u5B9A\u7684\u4EBA\u5458.
`);a(this,"Docs2",`
  #### \u5E2E\u52A9
  - \u6309\u7167\u7ED1\u5B9A\u7684\u90E8\u89D2\u8272\u4E0B\u7684\u4EBA\u5458\u96C6\u5408\u4F5C\u4E3A\u6284\u9001\u4EBA.
  - \u6709\u4E00\u4E2A\u89C4\u5219
  
`);this.PageTitle="\u5DE5\u4F5C\u79FB\u4EA4"}Init(){return F(this,null,function*(){this.AddGroup("A","\u8BF7\u9009\u62E9\u89C4\u5219"),this.SelectItemsByList("Flows","\u9009\u62E9\u5F85\u529E\u6D41\u7A0B",this.Docs0,!0,this.getTodoList),this.SelectItemsByTreeEns("Flows.Emps","\u9009\u62E9\u88AB\u79FB\u4EA4\u4EBA",this.Docs1,!1,B.srcDeptLazily,B.srcDeptRoot,B.srcEmpLazily,"@No=\u8D26\u53F7@Name=\u540D\u79F0@Tel=\u7535\u8BDD")})}getTodoList(){return F(this,null,function*(){const E=yield new f("BP.WF.HttpHandler.WF").DoMethodReturnJson("Todolist_Init");if(!Array.isArray(E))throw new Error("\u83B7\u53D6\u5F85\u529E\u5217\u8868\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6570\u636E\u6E90");for(const o of E)o.No=o.WorkID,o.Name=o.FlowName+" (\u53D1\u8D77\u4EBA\uFF1A"+o.StarterName+")";return JSON.stringify(E)})}GenerSorts(){return F(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(u,E,o,n,A){return F(this,null,function*(){if(u==="Flows.Emps"){const e=window.prompt("\u8BF7\u8F93\u5165\u79FB\u4EA4\u539F\u56E0");if(!(e!=null&&e.trim())){m.warn("\u9700\u8981\u8F93\u5165\u79FB\u4EA4\u539F\u56E0");return}const r=this.RequestVal("tb1","Flows"),i=this.RequestVal("tb1","Flows.Emps"),D=w.Token,p=yield h(r,i,e,D);m.info(p.data);return}})}}export{L as GPN_WorkShift};
