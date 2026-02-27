var w=Object.defineProperty;var x=(F,I,r)=>I in F?w(F,I,{enumerable:!0,configurable:!0,writable:!0,value:r}):F[I]=r;var _=(F,I,r)=>x(F,typeof I!="symbol"?I+"":I,r);var y=(F,I,r)=>new Promise((i,p)=>{var n=o=>{try{a(r.next(o))}catch(t){p(t)}},e=o=>{try{a(r.throw(o))}catch(t){p(t)}},a=o=>o.done?i(o.value):Promise.resolve(o.value).then(n,e);a((r=r.apply(F,I)).next())});import{X as O,y as u,bj as m,G as T,k as E,r as c,p as P,aB as M,bg as d}from"./entry/index-D1KiW6Ye-1772173619516.js";import{M as S}from"./MapExt-BqYiDMSK.js";import{GroupFields as B}from"./GroupField-CtnAntNI.js";import{GloGenerDBSrc as l}from"./GloGenerDBSrc-nuNaDAq9.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./EntityOID-DrWiFFKy.js";import"./MapData-LaKCjg3t.js";import"./EnumLab-CsLi93T0.js";import"./GenerDBSrc-BZCNG-GA.js";class N extends O{constructor(){super("GPN_ComponentMapExt");_(this,"Pop_TreeEns_Dept2Emp_Desc",`
  #### 帮助
  - 左树右表模式的人员选择器.
  #### 数据存储.
  - 数据存在Sys_MapExt的扩展属性里.
    `);_(this,"DTFromToDesc",`
    #### 帮助
    - 用于创建日期从到，天数的组合字段。
    - 比如:请假日期从、到、请假天数.  
    - 系统自动创建, QingJiaFrom,QingJiaTo, QingJiaDays 三个字段, 
    - 自动设置三者字段的关系.
      `);_(this,"XiaoJiDesc",`
      #### 帮助
      - 用于创建 xxx名称、单价、数量、小计三个字段.
      - 比如:配件、单价、数量、小计.
      - 系统自动创建, PeiJian、PeiJianUnit、PeiJianNum、PeiJianSum 4个字段, 
        `);_(this,"CityDesc",`
#### 级联-省份/城市/区县（三级级联选择器）
- **功能**：创建一个“三级级联选择器”字段，用于省份→城市→区县的联动选择。
- **数据存储**：
  - **主字段**（例如：JiGuan）：存储编号链，格式示例：37,29,23
  - **影子字段**（例如：JiGuanT）：存储名称链，格式示例：山东省/菏泽市/定陶区（隐藏字段，系统自动创建）
- **默认数据源**（可在字段右键“级联选择器→填充”里改成你自己的SQL/数据源）：
  - 1级：SELECT No,Name FROM CN_ShengFen
  - 2级：SELECT No,Name FROM CN_City WHERE ShengFenNo='@Key'
  - 3级：SELECT No,Name FROM CN_QuXian WHERE CityNo='@Key'
- **适用场景**：籍贯、地址、地区筛选等需要三级联动的字段。
`);_(this,"InputEmpDesc",`
    #### 帮助
    - 创建一个文本框的字段，存储人员编号。
    - 附加创建：电话、邮件字段。
    - 让其可以使用文本框自动完成模式的人员信息的填充,数据获取 Port_Emp表， 电话，邮件。 
    - 用户输入账号，就可以查询出来，该人员的姓名，进而把其他的数据也显示到字段里。
    - 字段名规则，比如输入，人员账号
    #### 数据存储.
    - 数据存在Sys_MapExt的扩展属性里.
    
      `);_(this,"JLDeptEmp_Help",`
#### 部门,人员级联（实验中）
- **功能说明**: 创建部门和人员的级联选择组件
- **状态**: 功能实验中
- **预期功能**: 
  - 先选择部门，然后选择该部门下的人员
  - 支持级联选择
- **注意事项**: 
  - 功能尚未完全稳定
  - 建议谨慎使用
`);_(this,"Pop_TreeEns_Dept2Emp_Help",`
#### 左树(部门)右表-人员选择器
- **功能说明**: 创建一个Pop弹窗，左侧显示部门树，右侧显示人员列表
- **操作步骤**:
  1. 输入字段ID和字段名称
  2. 系统会自动创建Pop弹窗组件
  3. 用户可以通过左侧部门树选择部门，右侧显示该部门的人员
- **适用场景**: 
  - 需要按部门选择人员
  - 需要树形结构选择人员
- **注意事项**: 
  - 字段会存储选中的人员编号
  - 支持多选人员
`);_(this,"Pop_TreeEns_Station2Emp_Help",`
#### 左树(岗位)右表-人员选择器
- **功能说明**: 创建一个Pop弹窗，左侧显示岗位树，右侧显示人员列表
- **操作步骤**:
  1. 输入字段ID和字段名称
  2. 系统会自动创建Pop弹窗组件
  3. 用户可以通过左侧岗位树选择岗位，右侧显示该岗位的人员
- **适用场景**: 
  - 需要按岗位选择人员
  - 需要树形结构选择人员
- **注意事项**: 
  - 字段会存储选中的人员编号
  - 支持多选人员
`);_(this,"Pop_TreeEns_DeptStation2Emp_Help",`
#### 左树(部门+岗位)右表-人员选择器
- **功能说明**: 创建一个Pop弹窗，左侧显示部门和岗位的树形结构，右侧显示人员列表
- **操作步骤**:
  1. 输入字段ID和字段名称
  2. 系统会自动创建Pop弹窗组件
  3. 用户可以通过左侧树选择部门和岗位，右侧显示对应的人员
- **适用场景**: 
  - 需要按部门和岗位选择人员
  - 需要多级树形结构选择人员
- **注意事项**: 
  - 字段会存储选中的人员编号
  - 支持多选人员
`);_(this,"Pop_Group_Stas_Help",`
#### 选择岗位
- **功能说明**: 创建一个Pop弹窗，用于选择岗位
- **操作步骤**:
  1. 输入字段ID和字段名称
  2. 系统会自动创建Pop弹窗组件
  3. 用户可以通过弹窗选择岗位
- **适用场景**: 
  - 需要选择岗位的场景
  - 需要从岗位列表中选择
- **注意事项**: 
  - 字段会存储选中的岗位编号
  - 支持单选或多选（根据配置）
`);_(this,"Pop_Tree_Depts_Help",`
#### 选择部门
- **功能说明**: 创建一个Pop弹窗，以树形结构显示部门，用于选择部门
- **操作步骤**:
  1. 输入字段ID和字段名称
  2. 系统会自动创建Pop弹窗组件
  3. 用户可以通过树形结构选择部门
- **适用场景**: 
  - 需要选择部门的场景
  - 需要树形结构选择部门
- **注意事项**: 
  - 字段会存储选中的部门编号
  - 支持单选或多选（根据配置）
`);_(this,"Pop_Table_Emps_Help",`
#### 表格选择人
- **功能说明**: 创建一个Pop弹窗，以表格形式显示人员列表，用于选择人员
- **操作步骤**:
  1. 输入字段ID和字段名称
  2. 系统会自动创建Pop弹窗组件
  3. 用户可以通过表格选择人员
- **适用场景**: 
  - 需要从人员列表中选择
  - 需要查看人员详细信息后选择
- **注意事项**: 
  - 字段会存储选中的人员编号
  - 支持多选人员
  - 可以搜索和筛选人员
`);_(this,"AskFrmDanXuan_Help",`
#### 单选题
- **功能说明**: 创建单选题组件，用于问卷或调查表单
- **操作步骤**:
  1. 输入字段ID、问题标题和选项值
  2. 选项值格式：用逗号分隔，如：良好,优秀,一般
  3. 系统会自动创建单选题组件
- **适用场景**: 
  - 问卷表单
  - 调查表单
  - 需要单选答案的场景
- **注意事项**: 
  - 选项值用逗号分隔
  - 只能选择一个答案
  - 字段会存储选中的选项值
`);_(this,"AskFrmDuoXuan_Help",`
#### 多选题
- **功能说明**: 创建多选题组件，用于问卷或调查表单
- **操作步骤**:
  1. 输入字段ID、问题标题和选项值
  2. 选项值格式：用逗号分隔，如：良好,优秀,一般
  3. 系统会自动创建多选题组件
- **适用场景**: 
  - 问卷表单
  - 调查表单
  - 需要多选答案的场景
- **注意事项**: 
  - 选项值用逗号分隔
  - 可以选择多个答案
  - 字段会存储选中的选项值（多个值用分隔符分隔）
`);this.PageTitle="新建扩展自定义组件"}Init(){this.AddGroup("B","组合字段"),this.TextBox2_NameNo("DTFromToDD","日期从/到/天数(整数)",this.DTFromToDesc,"","字段ID","字段名称","请假日期"),this.TextBox2_NameNo("DTFromToHH","日期从/到/天数(小时)",this.DTFromToDesc,"","字段ID","字段名称","请假日期"),this.TextBox2_NameNo("XiaoJi","小计=单价*数量",this.XiaoJiDesc,"","字段ID","字段名称","名称"),this.TextBox2_NameNo("InputEmp","人员,名称,电话,邮件",this.InputEmpDesc,"","字段ID","字段名称",""),this.AddGroup("Z","实验中"),this.TextBox2_NameNo("JLDeptEmp","部门,人员级联",this.JLDeptEmp_Help,"","字段ID","字段名称",""),this.TextBox2_NameNo("City","级联-省份/城市/区县",this.CityDesc,"Str","字段ID","字段名称","籍贯"),this.AddGroup("C","内置Pop窗体"),this.TextBox2_NameNo("Pop_TreeEns_Dept2Emp","左树(部门)右表-人员选择器",this.Pop_TreeEns_Dept2Emp_Help,"Str","字段ID","字段名称","选择人员"),this.AddIcon("icon-user","Pop_TreeEns_Dept2Emp"),this.TextBox2_NameNo("Pop_TreeEns_Station2Emp","左树(岗位)右表-人员选择器",this.Pop_TreeEns_Station2Emp_Help,"Str","字段ID","字段名称","选择人员"),this.AddIcon("icon-user","Pop_TreeEns_Station2Emp"),this.TextBox2_NameNo("Pop_TreeEns_DeptStation2Emp","左树(部门+岗位)右表-人员选择器",this.Pop_TreeEns_DeptStation2Emp_Help,"Str","字段ID","字段名称","选择人员"),this.AddIcon("icon-user","Pop_TreeEns_DeptStation2Emp"),this.TextBox2_NameNo("Pop_Group_Stas","选择岗位",this.Pop_Group_Stas_Help,"Str","字段ID","字段名称","选择岗位"),this.AddIcon("icon-people","Pop_Group_Stas"),this.TextBox2_NameNo("Pop_Tree_Depts","选择部门",this.Pop_Tree_Depts_Help,"Str","字段ID","字段名称","选择部门"),this.AddIcon("icon-people","Pop_Tree_Depts"),this.TextBox2_NameNo("Pop_Table_Emps","表格选择人",this.Pop_Table_Emps_Help,"PopTable","字段ID","字段名称","选择人员"),this.AddIcon("icon-drop","Pop_Table_Emps"),this.AddGroup("D","题库控件"),this.TextBox3_NameNoNote("AskFrmDanXuan","单选题",this.AskFrmDanXuan_Help,"XB","字段ID","问题标题","选项值(比如:良好,优秀,一般)","您的性别"),this.TextBox3_NameNoNote("AskFrmDuoXuan","多选题",this.AskFrmDuoXuan_Help,"XB","字段ID","问题标题","选项值(比如:良好,优秀,一般)","您的性别")}GenerSorts(){return y(this,null,function*(){const r=this.RequestVal("FrmID"),i=new B;return yield i.Retrieve("FrmID",r,"Idx"),i.filter(p=>p.CtrlType===""||p.CtrlType==="Attr").map(p=>({No:p.PKVal,Name:p.Lab}))})}GenerDBSrcTabls(){let r=this.RequestVal("tb1","FrmInput");return r||(r=this.RequestVal("tb1","FrmBillInput")),r||(r=this.RequestVal("tb1","RefEntityNoName")),r||(r=this.RequestVal("tb1","FrmEntityNoNameInput")),u.SQLOfGenerDBSrcTabls(r)}GenerTableFields(){let r=this.RequestVal("tb1","FrmInput");return r||(r=this.RequestVal("tb1","FrmBillInput")),r||(r=this.RequestVal("tb1","RefEntityNoName")),r||(r=this.RequestVal("tb1","FrmEntityNoNameInput")),u.SQLOfBillFields(r)}Save_TextBox_X(r,i,p,n,e){return y(this,null,function*(){const a=this.RequestVal("FrmID");if(r=="SQLInput.Table.No.Name.Fields")return yield this.SQLInput(a,i,p,n);if(r=="DictInput.SelectField"){const o=this.RequestVal("tb1","DictInput");return yield N.DictInput(a,o,i,p,n)}if(r==="AskFrmDanXuan")return yield this.AskFrmDanXuan(a,i,p,n,e);if(r==="InputEmp")return yield this.InputEmp(a,i,p,n);if(r==="JLDeptEmp")return yield this.JLDeptEmp(a,i,p,n);if(r==="City")return yield this.City(a,i,p,n);if(r==="XiaoJi")return yield this.XiaoJi(a,i,p,n);if(r==="DTFromToDD")return yield this.DTFromToDD(a,i,p,n);if(r==="DTFromToHH")return yield this.DTFromToHH(a,i,p,n);if(r==="Pop_TreeEns_Station2Emp")return yield this.Pop_TreeEns_Station2Emp(a,i,p,n);if(r==="Pop_TreeEns_Dept2Emp")return yield this.Pop_TreeEns_Dept2Emp(a,i,p,n);if(r==="Pop_TreeEns_DeptStation2Emp")return yield this.Pop_TreeEns_DeptStation2Emp(a,i,p,n);if(r==="Pop_Table_Emps")return yield this.Pop_Table_Emps(a,i,p,n);if(r==="Pop_Group_Stas")return yield this.Pop_Group_Stas(a,i,p,n);if(r==="Pop_Tree_Depts")return yield this.Pop_Tree_Depts(a,i,p,n)})}AskFrmDanXuan(r,i,p,n,e){return y(this,null,function*(){const a=new m,o=n,t=r+"_"+o;if(a.MyPK=t,yield a.IsExits())return new T(E.Error,"该控件ID已经存在："+o);a.KeyOfEn=o,a.Name=p,a.GroupID=i,a.FK_MapData=r,yield a.Insert();const D=c.UrlEn("TS.FrmUI.MapAttrString",t);return new T(E.GoToUrl,D)})}Pop_Tree_Depts(r,i,p,n){return y(this,null,function*(){const e=new m,a=n,o=r+"_"+a;if(e.MyPK=o,yield e.IsExits())return new T(E.Error,"该控件ID已经存在："+a);e.KeyOfEn=a,e.Name=p,e.GroupID=i,e.FK_MapData=r,yield e.Insert(),e.setPKVal(o+"T"),(yield e.RetrieveFromDBSources())==0&&(e.MyPK=e.MyPK+"T",e.KeyOfEn=e.KeyOfEn+"T",e.Name=e.Name+"T",e.UIVisible=!1,e.UIIsEnable=!1,yield e.Insert());const t=new S;t.MyPK=r+"_"+a+"_Pop",t.FK_MapData=r,t.ExtModel="Pop",t.ExtType="Pop",t.DoWay="PopBranches",t.AttrOfOper=a,t.Doc="0",t.Tag="",t.Tag1="",t.Tag2="SELECT No,Name, ParentNo FROM Port_Dept",t.H="500",t.W="600",t.DBType="0",t.FK_DBSrc="local",t.AtPara="@ShowModel=1@OpenPopType=1@PopSelectType=1@SearchTip=@BtnLab=查找@Title=",t.ShowModel="1",t.PopSelectType="1",t.OpenPopType="1",t.BtnLab="查找",yield l.InitGenerDBSrc_BySQL("Frm",r+"_"+a,"Pop.TreeDB","SFTable",t.Tag2),t.Tag2="",t.SetPara("IsUpdate",1),yield t.Insert();const D=c.UrlEn("TS.FrmUI.MapAttrString",o);return new T(E.GoToUrl,D)})}Pop_Group_Stas(r,i,p,n){return y(this,null,function*(){const e=new m,a=n,o=r+"_"+a;if(e.MyPK=o,yield e.IsExits())return new T(E.Error,"该控件ID已经存在："+a);e.KeyOfEn=a,e.Name=p,e.GroupID=i,e.FK_MapData=r,yield e.Insert(),e.setPKVal(o+"T"),(yield e.RetrieveFromDBSources())==0&&(e.MyPK=e.MyPK+"T",e.KeyOfEn=e.KeyOfEn+"T",e.Name=e.Name+"T",e.UIVisible=!1,e.UIIsEnable=!1,yield e.Insert());const t=new S;t.MyPK=r+"_"+a+"_Pop",t.FK_MapData=r,t.ExtModel="Pop",t.ExtType="Pop",t.DoWay="PopGroupList",t.AttrOfOper=a,t.Doc="0",t.Tag="",t.Tag1="SELECT No,Name FROM Port_StationType ORDER BY Idx",t.Tag2="SELECT No,Name,FK_StationType FROM Port_Station ORDER BY Idx",t.Tag3="SELECT No,Name FROM Port_Emp WHERE FK_Dept=~@Key~",t.H="500",t.W="600",t.DBType="0",t.FK_DBSrc="local",t.AtPara="@BtnLab=查找@OpenPopType=1@PopSelectType=1@IsEnter=0@ShowModel=1@Title=@ShowCol=3",t.ShowModel="1",t.PopSelectType="1",t.OpenPopType="1",t.BtnLab="查找",yield l.InitGenerDBSrc_BySQL("Frm",r+"_"+a,"Pop.Group","SFTable",t.Tag1),yield l.InitGenerDBSrc_BySQL("Frm",r+"_"+a,"Pop.Dtl","SFTable",t.Tag2),t.Tag1="",t.Tag2="",t.Tag3="",t.SetPara("IsUpdate",1),yield t.Insert();const D=c.UrlEn("TS.FrmUI.MapAttrString",o);return new T(E.GoToUrl,D)})}Pop_Table_Emps(r,i,p,n){return y(this,null,function*(){const e=new m,a=n,o=r+"_"+a;if(e.MyPK=o,yield e.IsExits())return new T(E.Error,"该控件ID["+a+"]已经存在");e.KeyOfEn=a,e.Name=p,e.GroupID=i,e.FK_MapData=r,e.UIContralType=0,e.Icon="icon-people",yield e.Insert(),e.setPKVal(o+"T"),(yield e.RetrieveFromDBSources())==0&&(e.MyPK=e.MyPK+"T",e.KeyOfEn=e.KeyOfEn+"T",e.Name=e.Name+"T",e.UIVisible=!1,e.UIIsEnable=!1,yield e.Insert());const t=new S;t.MyPK=r+"_"+a+"_Pop",t.FK_MapData=r,t.ExtModel="Pop",t.ExtType="Pop",t.DoWay="PopTable",t.AttrOfOper=a,t.Doc="0",t.Tag="No=编号,Name=名称,Addr=地址,Tel=电话,Email=邮件",t.Tag1="$Para=FK_Dept#Label=部门#ListSQL=Select No,Name FROM Port_Dept",t.Tag2="SELECT No,Name,Email,Tel FROM Port_Emp WHERE (Name LIKE '%@Key%' OR No LIKE '%@Key%' or Email LIKE  '%@Key%' or Tel like  '%@Key%' )",t.Tag3="SELECT COUNT(no) FROM Port_Emp WHERE (Name LIKE '%@Key%' OR No LIKE '%@Key%' or Email LIKE  '%@Key%' or Tel like  '%@Key%' )",t.H="500",t.W="900",t.DBType="0",t.FK_DBSrc="local",t.AtPara="@ShowModel=0@OpenPopType=1@PopSelectType=1@SearchTip=请输入人员ID,名称@BtnLab=查找@Title=选择人员",t.ShowModel="1",t.PopSelectType="1",t.OpenPopType="1",t.BtnLab="查找",yield t.Insert(),e.SetPara("ExtEnName","TS.MapExt.PopTableSearch"),e.SetPara("ExtEnPKVal",t.MyPK),e.SetPara("ExtType","Pop"),yield l.InitGenerDBSrc_BySQL("Frm",r+"_"+a,"Pop.TableInit","SFTable",t.Tag2),yield l.InitGenerDBSrc_BySQL("Frm",r+"_"+a,"Pop.TablePageNum","SFTable",t.Tag3);const D=c.UrlEn("TS.FrmUI.MapAttrString",o);return new T(E.GoToUrl,D)})}Pop_TreeEns_Station2Emp(r,i,p,n){return y(this,null,function*(){const e=new m,a=n,o=r+"_"+a;if(e.MyPK=o,yield e.IsExits())return new T(E.Error,"该控件ID已经存在："+a);e.KeyOfEn=a,e.Name=p,e.GroupID=i,e.FK_MapData=r,e.UIContralType=0,e.Icon="icon-people",yield e.Insert(),e.setPKVal(o+"T"),(yield e.RetrieveFromDBSources())==0&&(e.MyPK=e.MyPK+"T",e.KeyOfEn=e.KeyOfEn+"T",e.Name=e.Name+"T",e.UIVisible=!1,e.UIIsEnable=!1,yield e.Insert());const t=new S;t.MyPK=r+"_"+a+"_Pop",t.FK_MapData=r,t.ExtModel="Pop",t.ExtType="Pop",t.DoWay="PopBranchesAndLeaf",t.AttrOfOper=a,t.Doc="0",t.Tag="No=编号,Name=名称,Addr=地址,Tel=电话,Email=邮件",t.Tag1="SELECT No,Name FROM Port_Emp WHERE No like ~%@Key%~ OR Name like ~%@Key%~";const D=`
    SELECT   No, Name, '0' as ParentNo FROM Port_StationType
       UNION
    SELECT  No,Name, FK_StationType as  ParentNo FROM Port_Station 
    `;t.Tag2=D;const K=`
    SELECT A.No,A.Name FROM Port_Emp A, Port_DeptEmpStation B  WHERE A.No=b.FK_Emp and B.FK_Station='@Key'
    `;t.Tag3=K,t.H="500",t.W="600",t.DBType="0",t.FK_DBSrc="local",t.AtPara="@ShowModel=0@OpenPopType=1@PopSelectType=1@SearchTip=请输入人员ID,名称@BtnLab=查找@Title=选择人员",t.ShowModel="1",t.PopSelectType="1",t.OpenPopType="1",t.BtnLab="查找",e.SetPara("ExtEnName","TS.MapExt.PopTreeEns"),e.SetPara("ExtEnPKVal",t.MyPK),e.SetPara("ExtType","Pop"),yield l.InitGenerDBSrc_BySQL("Frm",r+"_"+a,"Pop.TreeSearch","SFTable",t.Tag1),yield l.InitGenerDBSrc_BySQL("Frm",r+"_"+a,"Pop.Tree","SFTable",t.Tag2),yield l.InitGenerDBSrc_BySQL("Frm",r+"_"+a,"Pop.Dtl","SFTable",t.Tag3),t.Tag1="",t.Tag2="",t.Tag3="",t.SetPara("IsUpdate",1),yield t.Insert();const s=c.UrlEn("TS.FrmUI.MapAttrString",o);return new T(E.GoToUrl,s)})}Pop_TreeEns_DeptStation2Emp(r,i,p,n){return y(this,null,function*(){const e=new m,a=n,o=r+"_"+a;if(e.MyPK=o,yield e.IsExits())return new T(E.Error,"该控件ID已经存在："+a);e.KeyOfEn=a,e.Name=p,e.GroupID=i,e.FK_MapData=r,e.UIContralType=0,e.Icon="icon-people",yield e.Insert(),e.setPKVal(o+"T"),(yield e.RetrieveFromDBSources())==0&&(e.MyPK=e.MyPK+"T",e.KeyOfEn=e.KeyOfEn+"T",e.Name=e.Name+"T",e.UIVisible=!1,e.UIIsEnable=!1,yield e.Insert());const t=new S;t.MyPK=r+"_"+a+"_Pop",t.FK_MapData=r,t.ExtModel="Pop",t.ExtType="Pop",t.DoWay="PopBranchesAndLeaf",t.AttrOfOper=a,t.Doc="0",t.Tag="No=编号,Name=名称,Addr=地址,Tel=电话,Email=邮件",t.Tag1="SELECT No,Name FROM Port_Emp WHERE No like ~%@Key%~ OR Name like ~%@Key%~";const D=`
    SELECT No,Name,ParentNo from Port_Dept
     UNION 
    SELECT 'Station' No,'岗位' Name, '0' as ParentNo FROM Port_Emp WHERE No='admin'
     UNION
    SELECT   No, Name, 'Station' as ParentNo FROM Port_StationType
   UNION
     SELECT  No,Name, FK_StationType as  ParentNo FROM Port_Station 
    `;t.Tag2=D;const K=`
    SELECT No,Name FROM Port_Emp WHERE FK_Dept='@Key' 
      UNION
    SELECT A.No,A.Name FROM Port_Emp A, Port_DeptEmpStation B  WHERE A.No=b.FK_Emp and B.FK_Station='@Key'
    `;t.Tag3=K,t.H="500",t.W="600",t.DBType="0",t.FK_DBSrc="local",t.AtPara="@ShowModel=0@OpenPopType=1@PopSelectType=1@SearchTip=请输入人员ID,名称@BtnLab=查找@Title=选择人员",t.ShowModel="1",t.PopSelectType="1",t.OpenPopType="1",t.BtnLab="查找",yield l.InitGenerDBSrc_BySQL("Frm",r+"_"+a,"Pop.TreeSearch","SFTable",t.Tag1),yield l.InitGenerDBSrc_BySQL("Frm",r+"_"+a,"Pop.Tree","SFTable",t.Tag2),yield l.InitGenerDBSrc_BySQL("Frm",r+"_"+a,"Pop.Dtl","SFTable",t.Tag3),t.Tag1="",t.Tag2="",t.Tag3="",t.SetPara("IsUpdate",1),yield t.Insert(),e.SetPara("ExtEnName","TS.MapExt.PopTreeEns"),e.SetPara("ExtEnPKVal",t.MyPK),e.SetPara("ExtType","Pop"),yield t.Update();const s=c.UrlEn("TS.FrmUI.MapAttrString",o);return new T(E.GoToUrl,s)})}Pop_TreeEns_Dept2Emp(r,i,p,n){return y(this,null,function*(){const e=n,a=r+"_"+e,o=new S;o.MyPK=r+"_"+e+"_Pop",o.FK_MapData=r,o.ExtModel="Pop",o.ExtType="Pop",o.DoWay="PopBranchesAndLeaf",o.AttrOfOper=e,o.Doc="0",o.Tag="No=编号,Name=名称,Addr=地址,Tel=电话,Email=邮件";const t="SELECT No,Name FROM Port_Emp WHERE No like ~%@Key%~ OR Name like ~%@Key%~",D="SELECT No,Name, ParentNo FROM Port_Dept",K="SELECT No,Name FROM Port_Emp WHERE FK_Dept=~@Key~";o.H="500",o.W="600",o.DBType="0",o.FK_DBSrc="local",o.AtPara="@ShowModel=0@OpenPopType=1@PopSelectType=1@SearchTip=请输入人员ID,名称@BtnLab=查找@Title=选择人员",o.ShowModel="1",o.PopSelectType="1",o.OpenPopType="1",o.BtnLab="查找",o.Tag1="",o.Tag2="",o.Tag3="",o.SetPara("IsUpdate",1),yield o.Delete(),yield o.Insert();const s=new m;return s.MyPK=a,(yield s.IsExits())?new T(E.Error,"此控件ID已经存在,请重新输入："+e):(s.KeyOfEn=e,s.Name=p,s.GroupID=i,s.FK_MapData=r,s.UIContralType=0,s.Icon="icon-people",s.SetPara("ExtEnName","TS.MapExt.PopTreeEns"),s.SetPara("ExtEnPKVal",o.MyPK),s.SetPara("ExtType","Pop"),yield s.Insert(),s.setPKVal(a+"T"),(yield s.RetrieveFromDBSources())==0&&(s.MyPK=s.MyPK+"T",s.KeyOfEn=s.KeyOfEn+"T",s.Name=s.Name+"T",s.UIVisible=!1,s.UIIsEnable=!1,s.SetPara("EnName","TS.FrmUI.MapAttrString"),yield s.Insert()),yield l.InitGenerDBSrc_BySQL("Frm",r+"_"+e,"Pop.TreeSearch","SFTable",t),yield l.InitGenerDBSrc_BySQL("Frm",r+"_"+e,"Pop.Tree","SFTable",D),yield l.InitGenerDBSrc_BySQL("Frm",r+"_"+e,"Pop.Dtl","SFTable",K),new T(E.GoToUrl,c.UrlEn("TS.FrmUI.MapAttrString",a)))})}XiaoJi(r,i,p,n){return y(this,null,function*(){const a=new m,o=n;if(a.MyPK=r+"_"+o,a.KeyOfEn=o,yield a.IsExits())return new T(E.Error,"该控件ID["+o+"]已经存在");a.Name=p,a.GroupID=i,a.FK_MapData=r,a.MyDataType=P.AppString,a.Idx=90,yield a.Insert(),a.KeyOfEn=o+"Unit",a.Name="单价",a.GroupID=i,a.FK_MapData=r,a.MyDataType=P.AppMoney,a.Idx=91,yield a.Insert(),a.KeyOfEn=o+"Num",a.Name="数量",a.Idx=92,a.MyDataType=P.AppInt,yield a.Insert(),a.KeyOfEn=o+"Sum",a.Name="小计",a.Idx=93,a.MyDataType=P.AppMoney,yield a.Insert();const t=new S;t.MyPK=r+"_"+o+"Sum_AutoFull",t.FK_MapData=r,t.ExtModel="AutoFull",t.ExtType="AutoFull",t.DoWay="1",t.AttrOfOper=o+"Sum",t.Doc="",t.Tag="@"+o+"Unit*@"+o+"Num",t.Tag1="1",yield t.Insert()})}SQLInput(r,i,p,n){return y(this,null,function*(){return new T(E.Error,"当前向导未开放“SQL导入字段”功能，请使用“文本框自动完成/控件向导”相关入口配置。")})}static DictInput(r,i,p,n,e){return y(this,null,function*(){return new T(E.Error,"当前向导未开放“引入实体字段”功能，请使用对应的“控件向导/引入字段”入口。")})}City(r,i,p,n){return y(this,null,function*(){const e=new m;if(e.MyPK=r+"_"+n,e.FK_MapData=r,e.GroupID=i,e.KeyOfEn=n,yield e.IsExits())return new T(E.Error,`字段ID[${n}]已经存在，请更换字段ID。`);e.Name=p,e.MyDataType=P.AppString,e.MaxLen=200,yield e.Insert();const a=new m;a.setPKVal(e.MyPK+"T"),(yield a.RetrieveFromDBSources())==0&&(a.MyPK=e.MyPK+"T",a.FK_MapData=r,a.KeyOfEn=n+"T",a.Name=p+"T",a.MyDataType=P.AppString,a.MaxLen=500,a.UIVisible=!1,a.UIIsEnable=!1,yield a.Insert()),yield new S().InitDataForMapAttr("Cascader",e.MyPK,"Cascader3"),yield l.InitGenerDBSrc_BySQL("Frm",e.MyPK,"TBCascader.L1","SFTable","SELECT No,Name FROM CN_ShengFen"),yield l.InitGenerDBSrc_BySQL("Frm",e.MyPK,"TBCascader.L2","SFTable","SELECT No,Name FROM CN_City WHERE ShengFenNo='@Key'"),yield l.InitGenerDBSrc_BySQL("Frm",e.MyPK,"TBCascader.L3","SFTable","SELECT No,Name FROM CN_QuXian WHERE CityNo='@Key'");const t=c.UrlEn("TS.FrmUI.MapAttrString",e.MyPK);return new T(E.GoToUrl,t)})}InputEmp(r,i,p,n){return y(this,null,function*(){const a=new m,o=n;if(a.MyPK=r+"_"+o+"Emp",yield a.IsExits())return new T(E.Error,"该控件ID["+o+"]已经存在");a.KeyOfEn=o+"Emp",a.Name=p,a.GroupID=i,a.FK_MapData=r,a.Idx=90,yield a.Insert(),a.KeyOfEn=o+"Name",a.Name="姓名",a.Idx=91,yield a.Insert(),a.KeyOfEn=o+"Tel",a.Name="电话",a.Idx=92,yield a.Insert(),a.KeyOfEn=o+"Email",a.Name="邮件",a.Idx=93,yield a.Insert();const t=new S;t.MyPK=r+"_"+o+"Emp_TBFullCtrl",t.FK_MapData=r,t.ExtModel="TBFullCtrl",t.ExtType="TBFullCtrl",t.DoWay="Simple",t.AttrOfOper=o+"Emp",t.Doc="";const D="SELECT No,Name From Port_Emp WHERE No like ~%@Key%~ OR Name like ~%@Key%~";t.Tag5="Self";const K="SELECT  Name as "+o+"Name, Email as "+o+"Email,Tel as "+o+"Tel From Port_Emp WHERE No=~@Key~";t.DBType="0",t.FK_DBSrc="local",t.Tag4="",t.Tag6="",t.IsLoadFull=0,t.SetPara("IsUpdate",1),yield t.Delete(),yield t.Insert(),yield l.InitGenerDBSrc_BySQL("Frm",r+"_"+t.AttrOfOper,"TBFullCtrl","SFTable",D),yield l.InitGenerDBSrc_BySQL("Frm",r+"_"+t.AttrOfOper,"FullDataBody","Search",K);const s=c.UrlEn("TS.FrmUI.MapAttrString",r+"_"+t.AttrOfOper);return new T(E.GoToUrl,s)})}JLDeptEmp(r,i,p,n){return y(this,null,function*(){const e=new m,a=n;if(e.MyPK=r+"_"+a+"Dept",yield e.IsExits())return new T(E.Error,"该控件ID已经存在："+a);e.KeyOfEn=a+"Dept",e.Name=p,e.GroupID=i,e.FK_MapData=r,e.MyDataType=1,e.UIContralType=M.DDL,e.LGType=d.Normal,e.UIBindKey="Blank",yield e.Insert(),e.KeyOfEn=a+"DeptT",e.Name=p+"T",e.UIContralType=M.TB,e.UIBindKey="",e.UIVisible=0,yield e.Insert(),e.KeyOfEn=a+"Emp",e.Name="人员",e.UIVisible=1,e.UIContralType=M.DDL,e.UIBindKey="Blank",yield e.Insert(),e.KeyOfEn=a+"EmpT",e.Name="人员T",e.UIContralType=M.TB,e.UIBindKey="",e.UIVisible=0,yield e.Insert();const o=new S;o.MyPK=r+"_"+a+"Dept_AutoFullDLL",o.FK_MapData=r,o.ExtModel="AutoFullDLL",o.ExtType="AutoFullDLL",o.DoWay="1",o.AttrOfOper=a+"Dept",o.Doc="SELECT No,Name From Port_Dept",o.DBType="0",o.FK_DBSrc="local",yield o.Insert(),o.MyPK=r+"_"+a+"Dept_ActiveDDL",o.FK_MapData=r,o.ExtModel="ActiveDDL",o.ExtType="ActiveDDL",o.DoWay="1",o.AttrOfOper=a+"Dept",o.AttrsOfActive=a+"Emp",o.Doc="SELECT No,Name From Port_Emp WHERE FK_Dept=~@Key~",o.DBType="0",o.FK_DBSrc="local",yield o.Insert();const t=c.UrlEn("TS.FrmUI.MapAttrSFSQL",r+"_"+a+"Dept");return new T(E.GoToUrl,t)})}DTFromToDD(r,i,p,n){return y(this,null,function*(){const e=new m;if(e.FK_MapData=r,e.KeyOfEn=n+"From",e.MyPK=e.FK_MapData+"_"+e.KeyOfEn,e.GroupID=i,e.Idx=99,yield e.IsExits())return new T(E.Error,"该控件ID["+n+"]已经存在。");e.Name=p+"从",e.MyDataType=P.AppDate,yield e.Insert();const a=new S;return a.MyPK=e.MyPK+"_DateFieldInputRole",a.FK_MapData=e.FK_MapData,a.DoWay=1,a.ExtType="DateFieldInputRole",a.ExtModel="DateFieldInputRole",a.AttrOfOper=e.KeyOfEn,yield a.Insert(),e.KeyOfEn=n+"To",e.Name="到",e.MyDataType=P.AppDate,e.MyPK=e.FK_MapData+"_"+e.KeyOfEn,e.Idx=100,yield e.Insert(),a.MyPK=e.MyPK+"_DateFieldInputRole",a.FK_MapData=e.FK_MapData,a.DoWay=2,a.Tag="GTE",a.ExtType="DateFieldInputRole",a.ExtModel="DateFieldInputRole",a.AttrOfOper=e.KeyOfEn,a.Tag1=n+"From",yield a.Insert(),e.KeyOfEn=n+"Days",e.Name="天数",e.MyDataType=P.AppInt,e.MyPK=e.FK_MapData+"_"+e.KeyOfEn,e.Idx=101,e.UIIsEnable=!1,e.UIWidth=50,yield e.Insert(),a.MyPK=e.MyPK+"_ReqDays",a.FK_MapData=e.FK_MapData,a.DoWay=1,a.Tag="0",a.ExtType="ReqDays",a.ExtModel="ReqDays",a.AttrOfOper=e.KeyOfEn,a.Doc=n+"From",a.DocT=p+"日期从",a.Tag1=n+"To",a.Tag1T=p+"到",a.Tag2="ReqDays",yield a.Insert(),new T(E.Message,"创建成功，请点击刷新按钮。")})}DTFromToHH(r,i,p,n){return y(this,null,function*(){const e=new m;if(e.FK_MapData=r,e.KeyOfEn=n+"From",e.MyPK=e.FK_MapData+"_"+e.KeyOfEn,e.GroupID=i,e.Idx=99,yield e.IsExits())return new T(E.Error,"该控件ID["+n+"]已经存在。");e.Name=p+"从",e.MyDataType=P.AppDateTime,yield e.Insert();const a=new S;return a.MyPK=e.MyPK+"_DateFieldInputRole",a.FK_MapData=e.FK_MapData,a.DoWay=1,a.Tag="0",a.ExtType="DateFieldInputRole",a.ExtModel="DateFieldInputRole",a.AttrOfOper=e.KeyOfEn,yield a.Insert(),e.KeyOfEn=n+"To",e.Name="到",e.MyDataType=P.AppDateTime,e.MyPK=e.FK_MapData+"_"+e.KeyOfEn,e.Idx=100,yield e.Insert(),a.MyPK=e.MyPK+"_DateFieldInputRole",a.FK_MapData=e.FK_MapData,a.DoWay=2,a.Tag="GTE",a.ExtType="DateFieldInputRole",a.ExtModel="DateFieldInputRole",a.AttrOfOper=e.KeyOfEn,a.Tag1=n+"From",yield a.Insert(),e.KeyOfEn=n+"Days",e.Name="天数",e.MyDataType=P.AppFloat,e.MyPK=e.FK_MapData+"_"+e.KeyOfEn,e.Idx=101,e.UIIsEnable=!1,e.UIWidth=50,yield e.Insert(),a.MyPK=e.MyPK+"_ReqDays",a.FK_MapData=e.FK_MapData,a.DoWay=1,a.ExtType="ReqTimes",a.ExtModel="ReqDays",a.AttrOfOper=e.KeyOfEn,a.Doc=n+"From",a.DocT=p+"日期从",a.Tag1=n+"To",a.Tag1T=p+"到",a.Tag="0",a.Tag2="ReqTimes",a.Tag3="08:30",a.Tag4="17:30",yield a.Insert(),new T(E.Message,"创建成功，请点击刷新按钮。")})}}export{N as GPN_ComponentMapExt};
