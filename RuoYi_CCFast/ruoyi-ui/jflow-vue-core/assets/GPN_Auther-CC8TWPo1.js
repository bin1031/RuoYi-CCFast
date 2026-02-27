var y=Object.defineProperty;var T=(s,t,r)=>t in s?y(s,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):s[t]=r;var i=(s,t,r)=>T(s,typeof t!="symbol"?t+"":t,r);var l=(s,t,r)=>new Promise((m,n)=>{var u=e=>{try{o(r.next(e))}catch(a){n(a)}},h=e=>{try{o(r.throw(e))}catch(a){n(a)}},o=e=>e.done?m(e.value):Promise.resolve(e.value).then(u,h);o((r=r.apply(s,t)).next())});import{Auth as A}from"./Auth-B_oLbcH-.js";import{X as D,y as p,W as P,G as N,k as c,p as G}from"./entry/index-D1KiW6Ye-1772173619516.js";import{b as E}from"./antd-CUTIsBG-.js";import"./vue-B_nnECRD.js";class I extends D{constructor(){super("GPN_Auther");i(this,"Docs0",`
  #### 帮助
  - 按照节点表单的字段作为抄送人.
  - 通常是在节点表单上加一个字段,这个字段存储的是人员账号，多个人员使用逗号分开.
  #### 运行图例
  - @liang.

`);i(this,"Docs1",`
  #### 帮助
  - 自动抄送给要绑定的人员.
`);i(this,"Docs2",`
  #### 帮助
  - 按照绑定的部角色下的人员集合作为抄送人.
  - 有一个规则
  
`);this.PageTitle="新增授权人",this.ForEntityClassID="TS.User.Auth"}Init(){this.AddGroup("A","请选择规则"),this.SelectItemsByTreeEns("1","选择授权人",this.Docs1,!1,p.srcDeptLazily,p.srcDeptRoot,p.srcEmpLazily,"@No=账号@Name=名称@Tel=电话",!0)}GenerSorts(){return l(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(r,m,n,u,h){return l(this,null,function*(){let o="";o=this.RequestVal("RefPKVal");const e=new A;if(e.MyPK=P.No+"_"+n,(yield e.IsExits())==!0)return E.warning("人员["+u+"]已经被选择。"),new N(c.DoNothing);e.Auther=o,e.AuthType=0,e.AutherToEmpNo=n,e.AutherToEmpName=u,e.RDT=G.CurrentDate,yield e.Insert();let a="";return a="/@/WF/Comm/EnOnly.vue?EnName=TS.User.Auth&PKVal="+e.MyPK,new N(c.GoToUrl,a)})}}export{I as GPN_Auther};
