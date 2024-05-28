var N=Object.defineProperty;var P=(o,s,e)=>s in o?N(o,s,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[s]=e;var i=(o,s,e)=>(P(o,typeof s!="symbol"?s+"":s,e),e);var I=(o,s,e)=>new Promise((C,c)=>{var a=r=>{try{t(e.next(r))}catch(m){c(m)}},l=r=>{try{t(e.throw(r))}catch(m){c(m)}},t=r=>r.done?C(r.value):Promise.resolve(r.value).then(a,l);t((e=e.apply(o,s)).next())});import{aX as g,ay as n,aq as F,ar as d}from"./entry/index-BMprQAxk-1716860382361.js";import{MapData as p}from"./MapData-Dz24oSb1.js";import{f as u}from"./antd-Bp9C0Vyj.js";import"./vue-BELWaG5H.js";import"./EnumLab-s73159Ri.js";import"./GloComm-n4PI6Zjh.js";import"./FrmTrack-Bi4qlqtw.js";import"./DBAccess-CX4JAwUY.js";class x extends g{constructor(){super("GPN_DBList");i(this,"Docs0",`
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
  `);this.PageTitle="数据源实体"}Init(){this.AddGroup("A","数据源实体"),this.TextBox3_NameNoNote("FrmID","按表单ID创建",this.HelpTodo,"DB_","请输入数据源ID","输入数据源名称","请输入表单ID","我的数据源"),this.SelectItemsByGroupList("FrmID.Table","主表字段",this.HelpTodo,!0,n.srcFrmGroups,n.srcFrmFields),this.SelectItemsByGroupList("FrmID.Table.SelectDtl","选择从表",this.HelpTodo,!0,n.srcFrmGroups,n.srcFrmFields),this.SelectItemsByGroupList("FrmID.Table.SelectDtl.Dtl","从表字段",this.HelpTodo,!0,n.srcFrmGroups,n.srcFrmFields),this.TextBox2_NameNo("View","按关系数据源创建",this.HelpTodo,"DBList","输入ID","输入名称","输入表单ID"),this.TextSQL("View.SQL","输入查询SQL",this.HelpTodo,"DBList","SELECT No as OID, No as BillNo,  Name as Title, Tel,Email  FROM Port_Emp","请输入SQL")}GenerSorts(){return I(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,C,c,a,l){return I(this,null,function*(){if(e=="View"){const t=new p;if(t.No=a,(yield t.IsExits())==!1)return u.info("ID:"+a+"已经存在,请重命名."),new F(d.CloseAndReload)}if(e=="FrmID"){const t=new p;if(t.No=a,(yield t.IsExits())==!1)return u.info("ID:"+a+"已经存在,请重命名."),new F(d.CloseAndReload);if(t.No=l,(yield t.IsExits())==!1)return u.info("输入表单ID"+l+"不存在."),new F(d.CloseAndReload)}if(e=="FrmID.TableField.Dtl"){const t=this.RequestVal("tb1","FrmID"),r=this.RequestVal("tb2","FrmID"),m=this.RequestVal("tb3","FrmID");this.RequestVal("tb1","FrmID.TableField"),this.RequestVal("tb1","FrmID.TableField.Dtl");const T=new p;T.No=m,yield T.RetrieveFromDBSources();const D=new p;D.No=t,D.Name=r,D.PTable=t,yield D.Insert()}})}}export{x as GPN_DBList};
