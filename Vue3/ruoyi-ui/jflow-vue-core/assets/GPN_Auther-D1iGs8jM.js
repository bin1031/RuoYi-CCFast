var c=Object.defineProperty;var N=(e,o,r)=>o in e?c(e,o,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[o]=r;var a=(e,o,r)=>(N(e,typeof o!="symbol"?o+"":o,r),r);var u=(e,o,r)=>new Promise((n,s)=>{var p=t=>{try{i(r.next(t))}catch(m){s(m)}},h=t=>{try{i(r.throw(t))}catch(m){s(m)}},i=t=>t.done?n(t.value):Promise.resolve(t.value).then(p,h);i((r=r.apply(e,o)).next())});import{Auth as y}from"./Auth-DtCHhOs5.js";import{G as l,D as A}from"./DataType-DpTs4Ny-.js";import{PageBaseGroupNew as D}from"./PageBaseGroupNew-_TgO8CbL.js";import{W as P}from"./entry/index-BvRMAq0p-1712492094059.js";import"./UAC-DLBlKWjS.js";import"./vue-D_JyjWda.js";import"./antd-DOCjsV4W.js";import"./Map-BkyVcPMS.js";import"./Attrs-W9NDTQLV.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-DYBneIdb.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-N-n8JtmH.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./RefMethod-D-Xns3Pa.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Dka5PQlu.js";import"./EnMapExt-BT0shwX0.js";import"./EntityMyPK-D0wMUuTS.js";import"./Entities-4-e8iIgz.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";class j extends D{constructor(){super("GPN_Auther");a(this,"Docs0",`
  #### 帮助
  - 按照节点表单的字段作为抄送人.
  - 通常是在节点表单上加一个字段,这个字段存储的是人员账号，多个人员使用逗号分开.
  #### 运行图例
  - @liang.

`);a(this,"Docs1",`
  #### 帮助
  - 自动抄送给要绑定的人员.
`);a(this,"Docs2",`
  #### 帮助
  - 按照绑定的部角色下的人员集合作为抄送人.
  - 有一个规则
  
`);this.PageTitle="新增授权人",this.ForEntityClassID="TS.Port.Auth"}Init(){this.AddGroup("A","请选择规则"),this.SelectItemsByTreeEns("1","选择授权人",this.Docs1,!1,l.srcDeptLazily,l.srcDeptRoot,l.srcEmpLazily,"@No=账号@Name=名称@Tel=电话")}GenerSorts(){return u(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(r,n,s,p,h){return u(this,null,function*(){let i="";i=this.RequestVal("RefPKVal");const t=new y;if(t.MyPK=P.No+"_"+s,(yield t.IsExits())==!0){alert("人员["+p+"]已经被选择.");return}t.Auther=i,t.AuthType=0,t.AutherToEmpNo=s,t.AutherToEmpName=p,t.RDT=A.CurrentDate,yield t.Insert();let m="";return m="/@/WF/Comm/EnOnly.vue?EnName=TS.Port.Auth&PKVal="+t.MyPK,"url@"+m})}}export{j as GPN_Auther};
