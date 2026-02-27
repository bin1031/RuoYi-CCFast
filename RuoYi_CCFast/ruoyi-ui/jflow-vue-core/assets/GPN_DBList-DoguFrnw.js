var N=Object.defineProperty;var E=(l,o,t)=>o in l?N(l,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):l[o]=t;var s=(l,o,t)=>E(l,typeof o!="symbol"?o+"":o,t);var u=(l,o,t)=>new Promise((S,I)=>{var n=i=>{try{e(t.next(i))}catch(r){I(r)}},c=i=>{try{e(t.throw(i))}catch(r){I(r)}},e=i=>i.done?S(i.value):Promise.resolve(i.value).then(n,c);e((t=t.apply(l,o)).next())});import{X as _,y as a,G as D,k as m}from"./entry/index-D1KiW6Ye-1772173619516.js";import{MapData as p}from"./MapData-LaKCjg3t.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./EnumLab-CsLi93T0.js";class B extends _{constructor(){super("GPN_DBList");s(this,"Docs0",`
  #### 帮助
  - 所有人都可以有权限。
  #### 配置图
   ![输入图片说明](./resource/CCFast/GPM/PCenter/Img/Anyone.png "屏幕截图.png") 
`);s(this,"Docs1",`
  #### 帮助
  - 只有管理员有权限。
  #### 配置图
  ![输入图片说明](./resource/CCFast/GPM/PCenter/Img/Admin.png "屏幕截图.png") 
  `);s(this,"Docs2",`
  #### 帮助
  - 管理员和二级管理员有权限。
  #### 配置图
  ![输入图片说明](./resource/CCFast/GPM/PCenter/Img/AdminerAndAmin2.png "屏幕截图.png") 
  `);s(this,"Docs3",`
  #### 帮助
  - 按选择的人员赋权。
  #### 配置图
  - ![输入图片说明](./resource/CCFast/GPM/PCenter/Img/Emp.png "屏幕截图.png") 
  `);s(this,"Docs4",`
  #### 帮助
  - 按选择的角色人员赋权。
  #### 配置图
   ![输入图片说明](./resource/CCFast/GPM/PCenter/Img/Stations.png "屏幕截图.png") 
  `);s(this,"Docs5",`
  #### 帮助
  - 按选择的部门人员赋权。
  #### 配置图
   ![输入图片说明](./resource/CCFast/GPM/PCenter/Img/Dept.png "屏幕截图.png") 
  `);s(this,"Docs6",`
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
   ![输入图片说明](./resource/CCFast/GPM/PCenter/Img/Sql.png "屏幕截图.png") 
  `);s(this,"FrmID_Help",`
#### 按表单ID创建
- **功能说明**: 基于已存在的表单创建数据源实体
- **操作步骤**:
  1. 输入数据源ID（前缀：DB_）
  2. 输入数据源名称
  3. 输入表单ID（必须是已存在的表单）
  4. 选择主表字段
  5. 选择从表（可选）
  6. 选择从表字段（如果选择了从表）
- **注意事项**: 
  - 数据源ID必须唯一
  - 表单ID必须存在
  - 字段选择支持多选
`);s(this,"FrmID_Table_Help",`
#### 主表字段
- **功能说明**: 选择要从主表中引入的字段
- **操作说明**: 
  - 可以多选字段
  - 选中的字段会在数据源中显示
- **注意事项**: 
  - 建议选择常用的查询字段
  - 字段选择影响数据源的查询性能
`);s(this,"FrmID_SelectDtl_Help",`
#### 选择从表
- **功能说明**: 选择要关联的从表（可选）
- **操作说明**: 
  - 如果表单有从表，可以选择关联从表
  - 选择从表后，可以进一步选择从表字段
- **注意事项**: 
  - 从表选择是可选的
  - 如果不需要从表数据，可以不选择
`);s(this,"FrmID_Dtl_Help",`
#### 从表字段
- **功能说明**: 选择要从从表中引入的字段
- **操作说明**: 
  - 可以多选字段
  - 选中的字段会在数据源中显示
- **注意事项**: 
  - 只有选择了从表后，才能选择从表字段
  - 字段选择支持多选
`);s(this,"View_Help",`
#### 按关系数据源创建
- **功能说明**: 通过SQL查询语句创建数据源实体
- **操作步骤**:
  1. 输入数据源ID（前缀：DBList）
  2. 输入数据源名称
  3. 输入表单ID（用于关联）
  4. 输入查询SQL语句
- **适用场景**: 
  - 需要自定义查询逻辑
  - 需要跨表查询
  - 需要复杂的数据处理
- **注意事项**: 
  - SQL语句必须返回数据
  - 建议使用SELECT语句
  - SQL中可以使用系统变量
`);s(this,"View_SQL_Help",`
#### 输入查询SQL
- **功能说明**: 输入SQL查询语句，用于定义数据源的数据获取逻辑
- **SQL格式**: 
  - 必须使用SELECT语句
  - 必须包含编号和名称字段（可以使用别名）
  - 可以使用系统变量，如：@WebUser.No、@WebUser.DeptNo等
- **示例**: 
  - \`SELECT No as OID, No as BillNo, Name as Title, Tel, Email FROM Port_Emp\`
  - \`SELECT OID, BillNo, Title FROM Frm_Bill WHERE DeptNo='@WebUser.DeptNo'\`
- **注意事项**: 
  - SQL语句必须正确
  - 建议先测试SQL语句
  - 可以使用别名重命名字段
`);this.PageTitle="数据源实体"}Init(){this.AddGroup("A","数据源实体"),this.TextBox3_NameNoNote("FrmID","按表单ID创建",this.FrmID_Help,"DB_","请输入数据源ID","输入数据源名称","请输入表单ID","我的数据源"),this.SelectItemsByGroupList("FrmID.Table","主表字段",this.FrmID_Table_Help,!0,a.srcFrmGroups,a.srcFrmFields),this.SelectItemsByGroupList("FrmID.Table.SelectDtl","选择从表",this.FrmID_SelectDtl_Help,!0,a.srcFrmGroups,a.srcFrmFields),this.SelectItemsByGroupList("FrmID.Table.SelectDtl.Dtl","从表字段",this.FrmID_Dtl_Help,!0,a.srcFrmGroups,a.srcFrmFields),this.TextBox2_NameNo("View","按关系数据源创建",this.View_Help,"DBList","输入ID","输入名称","输入表单ID"),this.TextSQL("View.SQL","输入查询SQL",this.View_SQL_Help,"DBList","SELECT No as OID, No as BillNo, Name as Title, Tel,Email  FROM Port_Emp","请输入SQL")}GenerSorts(){return u(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,S,I,n,c){return u(this,null,function*(){if(t=="View"){const e=new p;if(e.No=n,(yield e.IsExits())==!0)return new D(m.Error,"ID:"+n+"已经存在,请重命名.")}if(t=="View.SQL"){const e=this.RequestVal("tb2","View"),i=this.RequestVal("tb1","View");if(!e||!i)return new D(m.Error,"缺少参数：数据源ID/名称。");const r=new p;return r.No=e,(yield r.IsExits())==!0?new D(m.Error,"ID:"+e+"已经存在,请重命名."):(r.Name=i,r.PTable=e,r.DBSrc="local",r.ExpEn=I,r.ExpList=I,yield r.Insert(),new D(m.GoToUrl,GloComm.UrlEn("TS.CCBill.DBList",e)))}if(t=="FrmID"){const e=new p;if(e.No=n,(yield e.IsExits())==!0)return new D(m.Error,"ID:"+n+"已经存在,请重命名.");if(e.No=c,(yield e.IsExits())==!1)return new D(m.Error,"输入表单ID["+c+"]不存在.")}if(t=="FrmID.TableField.Dtl"){const e=this.RequestVal("tb1","FrmID"),i=this.RequestVal("tb2","FrmID"),r=this.RequestVal("tb3","FrmID");this.RequestVal("tb1","FrmID.TableField"),this.RequestVal("tb1","FrmID.TableField.Dtl");const L=new p;L.No=r,yield L.RetrieveFromDBSources();const F=new p;F.No=e,F.Name=i,F.PTable=e,yield F.Insert()}return new D(m.Message,"该创建方式暂未实现，请使用“按关系数据源创建（SQL）”。")})}}export{B as GPN_DBList};
