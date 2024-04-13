var N=Object.defineProperty;var P=(s,r,t)=>r in s?N(s,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[r]=t;var i=(s,r,t)=>(P(s,typeof r!="symbol"?r+"":r,t),t);var I=(s,r,t)=>new Promise((C,c)=>{var m=o=>{try{e(t.next(o))}catch(n){c(n)}},a=o=>{try{e(t.throw(o))}catch(n){c(n)}},e=o=>o.done?C(o.value):Promise.resolve(o.value).then(m,a);e((t=t.apply(s,r)).next())});import{PageBaseGroupNew as G,GPNReturnObj as F,GPNReturnType as d}from"./PageBaseGroupNew-C_RT4dOi.js";import"./entry/index-DYiKYbb9-1712995621163.js";import{G as p}from"./DataType-Co6YmCWq.js";import{MapData as D}from"./MapData-BzI_22Ss.js";import{f as u}from"./antd-BpIQzwDt.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";import"./vue-D_JyjWda.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-D34y_6Wk.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-BTQWhsy5.js";import"./UAC-VFI77870.js";import"./Map-CV7g1c7m.js";import"./Attrs-BJGdUTzy.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-DcpvuTNZ.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D_U-k6Wz.js";import"./EnMapExt-CZrMjlo3.js";import"./EntityMyPK-CRo-VxAb.js";import"./Entities-Cvq59Y9g.js";import"./EntityNoName-BwMautX2.js";import"./BSEntity-DPXERJ0s.js";import"./Events-D9tOL1Ad.js";import"./EnumLab-s73159Ri.js";import"./GloComm-Bf03pjTs.js";import"./FrmTrack-Crc_RKAG.js";import"./DBAccess-CKvFHTuI.js";class rt extends G{constructor(){super("GPN_DBList");i(this,"Docs0",`
  #### 帮助
  - 所有人都可以有权限。
  #### 配置图
   ![输入图片说明](/src/CCFast/GPM/PCenter/Img/Anyone.png "屏幕截图.png") 
`);i(this,"Docs1",`
  #### 帮助
  - 只有管理员有权限。
  #### 配置图
  ![输入图片说明](/src/CCFast/GPM/PCenter/Img/Admin.png "屏幕截图.png") 
  `);i(this,"Docs2",`
  #### 帮助
  - 管理员和二级管理员有权限。
  #### 配置图
  ![输入图片说明](/src/CCFast/GPM/PCenter/Img/AdminerAndAmin2.png "屏幕截图.png") 
  `);i(this,"Docs3",`
  #### 帮助
  - 按选择的人员赋权。
  #### 配置图
  - ![输入图片说明](/src/CCFast/GPM/PCenter/Img/Emp.png "屏幕截图.png") 
  `);i(this,"Docs4",`
  #### 帮助
  - 按选择的角色人员赋权。
  #### 配置图
   ![输入图片说明](/src/CCFast/GPM/PCenter/Img/Stations.png "屏幕截图.png") 
  `);i(this,"Docs5",`
  #### 帮助
  - 按选择的部门人员赋权。
  #### 配置图
   ![输入图片说明](/src/CCFast/GPM/PCenter/Img/Dept.png "屏幕截图.png") 
  `);i(this,"Docs6",`
  #### 帮助
  - 自动抄送给要绑定的人员.1. 输入的SQL是一个查询语句，返回的一行的第一列数据。
  - 该数据大于0 ，就是真(可以拥有此权限)，否则就是假（不能操作此权限）。
  - SQL语句支持ccbpm的表达式，比如：SELECT count(*) FROM Port_Dept WHERE No='@WebUser.DeptNo'。
  #### 说明
  - @WebUser.No 当前登录的人员编号
  - @WebUser.DeptNo 当前登录的部门编号
  - @RDT 是当前日期， 比如：2020-01-01
  - @DateTime 是当前时间， 比如：2020-01-01 10:09
  #### 配置图
   ![输入图片说明](/src/CCFast/GPM/PCenter/Img/Sql.png "屏幕截图.png") 
  `);this.PageTitle="数据源实体"}Init(){this.AddGroup("A","数据源实体"),this.TextBox3_NameNoNote("FrmID","按表单ID创建",this.HelpTodo,"DB_","请输入数据源ID","输入数据源名称","请输入表单ID","我的数据源"),this.SelectItemsByGroupList("FrmID.Table","主表字段",this.HelpTodo,!0,p.srcFrmGroups,p.srcFrmFields),this.SelectItemsByGroupList("FrmID.Table.SelectDtl","选择从表",this.HelpTodo,!0,p.srcFrmGroups,p.srcFrmFields),this.SelectItemsByGroupList("FrmID.Table.SelectDtl.Dtl","从表字段",this.HelpTodo,!0,p.srcFrmGroups,p.srcFrmFields),this.TextBox2_NameNo("View","按关系数据源创建",this.HelpTodo,"DBList","输入ID","输入名称","输入表单ID"),this.TextSQL("View.SQL","输入查询SQL",this.HelpTodo,"DBList","SELECT No as OID, No as BillNo,  Name as Title, Tel,Email  FROM Port_Emp","请输入SQL")}GenerSorts(){return I(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,C,c,m,a){return I(this,null,function*(){if(t=="View"){const e=new D;if(e.No=m,(yield e.IsExits())==!1)return u.info("ID:"+m+"已经存在,请重命名."),new F(d.CloseAndReload)}if(t=="FrmID"){const e=new D;if(e.No=m,(yield e.IsExits())==!1)return u.info("ID:"+m+"已经存在,请重命名."),new F(d.CloseAndReload);if(e.No=a,(yield e.IsExits())==!1)return u.info("输入表单ID"+a+"不存在."),new F(d.CloseAndReload)}if(t=="FrmID.TableField.Dtl"){const e=this.RequestVal("tb1","FrmID"),o=this.RequestVal("tb2","FrmID"),n=this.RequestVal("tb3","FrmID");this.RequestVal("tb1","FrmID.TableField"),this.RequestVal("tb1","FrmID.TableField.Dtl");const T=new D;T.No=n,yield T.RetrieveFromDBSources();const l=new D;l.No=e,l.Name=o,l.PTable=e,yield l.Insert()}})}}export{rt as GPN_DBList};
