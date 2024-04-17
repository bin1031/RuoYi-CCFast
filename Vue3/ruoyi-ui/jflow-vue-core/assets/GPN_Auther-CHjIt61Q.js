var c=Object.defineProperty;var N=(e,o,r)=>o in e?c(e,o,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[o]=r;var a=(e,o,r)=>(N(e,typeof o!="symbol"?o+"":o,r),r);var u=(e,o,r)=>new Promise((n,p)=>{var s=t=>{try{i(r.next(t))}catch(m){p(m)}},h=t=>{try{i(r.throw(t))}catch(m){p(m)}},i=t=>t.done?n(t.value):Promise.resolve(t.value).then(s,h);i((r=r.apply(e,o)).next())});import{Auth as y}from"./Auth-BZUauIz0.js";import{G as l,D as A}from"./DataType-D4WUbkqR.js";import{PageBaseGroupNew as D}from"./PageBaseGroupNew-DfUdnV5x.js";import{W as P}from"./entry/index-CQmH7rRW-1713343369009.js";import"./UAC-CDxo8lnT.js";import"./vue-D_JyjWda.js";import"./antd-CCCkxUT9.js";import"./Map-R7LKWN_C.js";import"./Attrs-BfoAXiGu.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-BHMeXQ49.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-Dz9IKQHU.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-CewCwZkY.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-5S60Bf7R.js";import"./EnMapExt-CUbHpOJ7.js";import"./EntityMyPK-DhpZMrPv.js";import"./Entities-Dh922teF.js";import"./EntityNoName-Dlr8WPKc.js";import"./BSEntity-BP3vbkx3.js";import"./Events-D9tOL1Ad.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";class J extends D{constructor(){super("GPN_Auther");a(this,"Docs0",`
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
  
`);this.PageTitle="新增授权人",this.ForEntityClassID="TS.Port.Auth"}Init(){this.AddGroup("A","请选择规则"),this.SelectItemsByTreeEns("1","选择授权人",this.Docs1,!1,l.srcDeptLazily,l.srcDeptRoot,l.srcEmpLazily,"@No=账号@Name=名称@Tel=电话")}GenerSorts(){return u(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(r,n,p,s,h){return u(this,null,function*(){let i="";i=this.RequestVal("RefPKVal");const t=new y;if(t.MyPK=P.No+"_"+p,(yield t.IsExits())==!0){alert("人员["+s+"]已经被选择.");return}t.Auther=i,t.AuthType=0,t.AutherToEmpNo=p,t.AutherToEmpName=s,t.RDT=A.CurrentDate,yield t.Insert();let m="";return m="/@/WF/Comm/EnOnly.vue?EnName=TS.Port.Auth&PKVal="+t.MyPK,"url@"+m})}}export{J as GPN_Auther};
