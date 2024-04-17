var E=Object.defineProperty;var N=(i,o,e)=>o in i?E(i,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[o]=e;var a=(i,o,e)=>(N(i,typeof o!="symbol"?o+"":o,e),e);var l=(i,o,e)=>new Promise((S,s)=>{var m=t=>{try{p(e.next(t))}catch(r){s(r)}},C=t=>{try{p(e.throw(t))}catch(r){s(r)}},p=t=>t.done?S(t.value):Promise.resolve(t.value).then(m,C);p((e=e.apply(i,o)).next())});import{G as n}from"./DataType-D4WUbkqR.js";import{CCRole as D}from"./CCRole-rs8zJ2n-.js";import{PageBaseGroupNew as R,GPNReturnObj as y,GPNReturnType as c}from"./PageBaseGroupNew-DfUdnV5x.js";import"./entry/index-CQmH7rRW-1713343369009.js";import"./vue-D_JyjWda.js";import"./antd-CCCkxUT9.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-Dz9IKQHU.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-CewCwZkY.js";import"./UAC-CDxo8lnT.js";import"./Map-R7LKWN_C.js";import"./Attrs-BfoAXiGu.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-BHMeXQ49.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-5S60Bf7R.js";import"./EnMapExt-CUbHpOJ7.js";import"./EntityMyPK-DhpZMrPv.js";import"./Entities-Dh922teF.js";import"./EntityNoName-Dlr8WPKc.js";import"./BSEntity-BP3vbkx3.js";import"./Events-D9tOL1Ad.js";import"./DBAccess-BDE-304E.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";class Y extends R{constructor(){super("GPN_CCRole");a(this,"ByField",`
  #### 帮助
  - 按照节点表单的字段作为抄送人.
  - 通常是在节点表单上加一个字段,这个字段存储的是人员账号，多个人员使用逗号分开.
  #### 实例
  - @liang
`);a(this,"Docs1",`
  #### 帮助
  - 自动抄送给要绑定的人员.
`);a(this,"Desc5",`
  #### 帮助
  - 绑定节点的接收人规则.
  - 请点击设置接受人规则.
`);a(this,"BySQL",`
  #### 帮助
  - 按SQL计算抄送人员.
  - 有一个规则
  #### DEMO
  - 抄送本部门的人员.
  - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo';
  
`);this.ForEntityClassID="TS.AttrNode.CCRole",this.PageTitle="新建抄送规则"}Init(){this.AddGroup("A","请选择规则"),this.SelectItemsByTreeEns("1","按人员计算",this.Docs1,!0,n.srcDeptLazily,"0",n.srcEmpLazily,"@No=账号@Name=名称@Tel=电话"),this.SelectItemsByGroupList("2","按角色计算",this.Docs1,!0,n.srcStationTypes,n.srcStations),this.SelectItemsByTree("3","按部门计算",this.Docs1,!0,n.srcDepts,"0"),this.TextSQL("4","按SQL计算",this.BySQL,"查询SQL","SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo' ","输入的SQL返回人员集合具有No,Name两个列."),this.TextBox1_Name("0","按表单字段计算",this.ByField,"表单字段","","请输入节点表单的字段名."),this.AddBlank("5","按接受人规则计算",this.Desc5)}GenerSorts(){return l(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,S,s,m,C){return l(this,null,function*(){const p=this.RefPKVal,t=new D;t.NodeID=p,t.CCRoleExcType=e,t.EnIDs=s,t.Tag2=m,t.EnIDsT=m;let r="";if(e==="0"&&(r="TS.AttrNode.CCRoleByField"),e==="1"&&(r="TS.AttrNode.CCRoleByEmp"),e==="2"&&(r="TS.AttrNode.CCRoleByStation"),e==="3"&&(r="TS.AttrNode.CCRoleByDept"),e==="4"&&(r="TS.AttrNode.CCRoleBySQL",t.DBSrc=s,t.Tag1=m),e==="5"){if(r="TS.AttrNode.CCRoleByDeliveryWay",t.MyPK=this.RefPKVal,t.Tag1="设置接受人规则.",(yield t.IsExits())==!0)return new y(c.Message,"err@该规则已经存在,只允许有一个规则.");t.SetPara("EnName",r),yield t.Insert();return}t.SetPara("EnName",r),yield t.Insert();const T="/@/WF/Comm/En.vue?EnName="+r+"&PKVal="+t.MyPK;return new y(c.GoToUrl,T)})}}export{Y as GPN_CCRole};
