var A=Object.defineProperty;var B=(c,a,t)=>a in c?A(c,a,{enumerable:!0,configurable:!0,writable:!0,value:t}):c[a]=t;var s=(c,a,t)=>B(c,typeof a!="symbol"?a+"":a,t);var I=(c,a,t)=>new Promise((y,i)=>{var o=r=>{try{l(t.next(r))}catch(e){i(e)}},p=r=>{try{l(t.throw(r))}catch(e){i(e)}},l=r=>r.done?y(r.value):Promise.resolve(r.value).then(o,p);l((t=t.apply(c,a)).next())});import{X as b,y as h,cd as w,W as M,r as m,e as q,cO as L,G as u,k as S,bj as f,aB as E,ay as V}from"./entry/index-D1KiW6Ye-1772173619516.js";import{SysEnumMain as P}from"./SysEnumMain-DmWjZSJe.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./SysEnum-COPXk5Gf.js";const D=class D extends b{constructor(){super("GPN_NewDDL");s(this,"HelpAdminEnum",`
#### 枚举库维护
- **功能说明**: 进入枚举库管理页面，可以创建、编辑、删除枚举
- **操作步骤**:
  1. 点击"枚举库维护"按钮
  2. 在枚举库管理页面，点击工具栏的"新建"按钮
  3. 创建新的枚举或编辑现有枚举
- **注意事项**: 
  - 枚举分为int类型和string类型
  - 枚举值用于下拉框、单选、多选等控件
`);s(this,"HelpDBSrc",`
#### 数据源维护
- **功能说明**: 管理数据源，数据源是字典表的基础
- **数据源类型**: 
  - **关系数据库**: 从关系型数据库（如MySQL、SQL Server等）获取数据
  - **Web服务**: 通过WebApi接口获取数据
- **操作步骤**:
  1. 首先需要创建和维护数据源
  2. 在数据源上创建字典表
  3. 字典表可以作为外键字段的数据源
- **注意事项**: 
  - 数据源是字典表的基础，必须先创建数据源
  - 数据源连接信息需要正确配置
`);s(this,"HelpDict",`
#### 字典库维护
- **功能说明**: 在数据源上创建和管理字典表
- **操作步骤**:
  1. 点击"字典库维护"按钮
  2. 选择数据源
  3. 在数据源上创建字典表
- **注意事项**: 
  - 如果没有数据源，请首先创建数据源
  - 字典表必须绑定到数据源
  - 字典表用于外键字段的数据源
`);s(this,"Blank",`
#### 空白数据源
- **功能说明**: 创建空白数据源外键字段，用于级联查询场景
- **使用场景**: 
  - 当表单中有多个级联的下拉框字段时使用
  - 例如：片区、省份、地市、区县四个下拉框字段
- **工作原理**: 
  - 当表单加载时，如果上级字段未确定值，下级字段无法确定值
  - 下级字段需要绑定空白数据源外键
  - 通过级联关系，根据上级字段的值动态加载下级字段的数据
- **示例**: 
  - 表单中有片区、省份、地市、区县四个下拉框
  - 当表单加载时，如果没有确定片区，其他三个字段都无法确定值
  - 省份、地市、区县需要绑定空白数据源外键
  - 使用级联关系，实现数据的动态加载
`);s(this,"Docs1",`
#### 帮助
- 功能待完善，敬请期待
`);s(this,"SelectedDict_Name",`
#### 输入字段ID
- **功能说明**: 输入要生成的字段名（数据库字段名）
- **命名规则**: 
  - 必须以英文字母或下划线开头
  - 可以包含英文字母、数字、下划线
  - 不能包含空格和特殊字符
- **注意事项**: 
  - 该名称将是数据库的真实字段名
  - 字段名必须唯一，不能与表单中其他字段重复
  - 建议使用有意义的字段名，便于理解和维护
- **示例**: 
  - 正确：FK_Dept、DeptNo、UserID
  - 错误：123Dept、Dept-No、Dept No
`);s(this,"SelectedDict",`
#### 选择外键字典表
- **功能说明**: 选择一个外键字典表作为下拉框的数据源
- **操作步骤**:
  1. 从字典表列表中选择一个字典表
  2. 如果没有合适的字典表，请先创建字典表
  3. 系统会自动创建外键字段
- **注意事项**: 
  - 创建外键字段必须选定外键的字典表
  - 列表中显示的都是无参数的字典表
  - 如果字典表需要参数，需要先配置参数

#### 关于外键字典表
- **定义**: 具有编码和名称的数据表称为字典表
- **示例**: 片区、省份、税种、税目、部门等
- **要求**: 创建外键字典表必须依托一个数据源
- **数据来源**: 
  - 可以从其他系统获取数据
  - 可以链接到外部数据源

#### 字典数据来源类型
- **SQL语句**: 从关系数据库中获取数据
- **WebApi**: 通过Web服务接口获取数据
- **Javascript**: 通过脚本的function方法获取数据
- **内置数据**: 维护在CCBPM系统中的字典数据

#### 数据格式类型
- **编号名称格式**: 平级结构，如片区、省份（No、Name两列）
- **树结构模式**: 树形结构，如部门、产品目录树（No、Name、ParentNo三列）

#### 数据源类型
- **关系数据库**: MySQL、SQL Server、Oracle等
- **Web服务**: 通过HTTP接口获取数据
`);s(this,"NewStrEnum",`
  #### 帮助
   - 填写格式: 枚举值=枚举标签; 
   - 例如: ty=团员,dy=党员,qz=群众
   - 系统解析为: ty是团员, dy是党员, qz是群众.

  #### 数据存储.
   - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
   - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
   - abc字段存储的是标记, abcT存储的是标签.
   - 这一点与外部数据源存储一致.
    `);s(this,"NewIntEnum",`
#### 新建Int枚举
- **功能说明**: 创建整数类型的枚举
- **填写格式1（自动分配值）**: 
  - 格式：团员,党员,群众
  - 系统解析：0=团员，1=党员，2=群众
  - 系统自动从0开始分配枚举值
- **填写格式2（自定义值）**: 
  - 格式：@0=团员@1=党员@2=群众
  - 系统解析：0=团员，1=党员，2=群众
  - 可以自定义枚举值，不一定要从0开始
- **String类型枚举格式**: 
  - 格式：@ty=团员@dy=党员@qz=群众
  - 系统解析：ty=团员，dy=党员，qz=群众
  - 使用自定义的字符串作为枚举值

#### 数据存储
- **Int类型枚举**: 
  - 是常用的数据类型
  - 系统会格式化存储到数据表中
  - 创建一个Int类型的字段用于存储枚举值
- **String类型枚举**: 
  - 创建一个String类型的字段用于存储枚举值
  - 系统会自动创建影子字段（字段名+T）用于存储枚举标签
`);s(this,"Docs2",`

  #### 帮助
   - 依托富文本编辑器,实现对表单的编辑.
   - 优点:格式灵活,展现效果随心所欲.
   - 缺点:业务人员入手需要一定的学习成本.
   - 适用于:效果
    
  `);this.PageTitle="新建枚举/外键字段"}Init(){return I(this,null,function*(){this.AddGroup("A","枚举字段");const t=h.SQLEnumMain;this.SelectItemsByList("SelectedEnum","新建枚举字段",D.SelectedEnum,!1,t),this.AddIcon("icon-options","SelectedEnum"),this.TextBox1_Name("SelectedEnum.FieldName","输入字段ID",D.SelectedEnumFieldNameHelp,"字段ID",()=>w.CCBPMRunModel===0?this.RequestVal("tb1","SelectedEnum"):this.RequestVal("tb1","SelectedEnum").replace(M.OrgNo+"_",""),"英文字母或者下划线开头."),this.AddGoToUrl("NewEnum","新建枚举",m.UrlGPN("GPN_Enum","","&FrmID="+this.RequestVal("FrmID"))),this.AddGoToUrl("AdminEnum","枚举库维护",m.UrlSearch("TS.FrmUI.SysEnumMain")),this.AddGoToUrl("AdminEnum1","枚举库维护(GL)",m.UrlGenerList("GL_NewEnum")),this.AddGroup("B","外部数据源(外键)字段"),this.SelectItemsByList("SelectedDict","新建外键字段",this.SelectedDict,!1,h.SQLOfNewDDLDict),this.AddIcon("icon-list","SelectedDict"),this.TextBox1_Name("SelectedDict.Name","输入字段ID",this.SelectedDict_Name,"字段ID",()=>this.RequestVal("tb1","SelectedDict"),"英文字母或者下划线开头."),this.AddGoToUrl("AdminDict","字典库维护",m.UrlSearch("TS.FrmUI.SFTable")),this.AddGoToUrl("AdminDBSrc","数据源维护",m.UrlSearch("TS.Sys.SFDBSrc"))})}GenerSorts(){return I(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,y,i,o,p){return I(this,null,function*(){if(t!="SelectedEnum"){if(t=="GoBack"){q.emit("goback",{drawerVisible:!1});return}if(t=="Blank")return yield L.Init_Blank(),this.InitDDL(o,i,"Blank");if(t==="AdminEnum.ToUrl"||t==="AdminEnum")return new u(S.GoToUrl,m.UrlSearch("TS.FrmUI.SysEnumMain"));if(t==="AdminDict.ToUrl"||t==="AdminDict")return new u(S.GoToUrl,m.UrlSearch("TS.FrmUI.SFTable"));if(t==="AdminDBSrc")return new u(S.GoToUrl,m.UrlSearch("TS.Sys.SFDBSrc"));if(t==="SelectedEnum.FieldName"){const l=this.RequestVal("FrmID"),r=this.RequestVal("GroupField"),e=this.RequestVal("CtrlType");if(!i)return;const T=this.RequestVal("tb1","SelectedEnum"),F=this.RequestVal("tb2","SelectedEnum"),d=new P(T);d.No=T,yield d.Retrieve(),d.EnumKey===""&&(d.EnumKey=i);const n=new f;if(n.MyPK=l+"_"+i,yield n.IsExits())return new u(S.Error,"字段在表单已经存在"+i);n.Name=F,n.KeyOfEn=i,n.FK_MapData=l,n.UIVisible=1,n.UIIsEnable=1,n.GroupID=r,n.DefVal=0,n.LGType=1,n.MyDataType=e==="2"?1:d.EnumType===0?2:1,n.SetPara("RBShowModel",3),n.UIContralType=parseInt(e)||E.DDL,n.UIBindKey=d.EnumKey,yield n.Insert();const G="/@/WF/Comm/En.vue?EnName=TS.FrmUI.MapAttrEnum&PKVal="+n.MyPK;return new u(S.GoToUrl,G)}if(t==="SelectedDict.Name"){const l=this.RequestVal("tb1","SelectedDict");return this.InitDDL(i,"",l)}}})}InitDDL(t,y,i){return I(this,null,function*(){const o=this.RequestVal("FrmID"),p=this.RequestVal("GroupField");if(!t)return;const r=new V(i);r.No=i,yield r.Retrieve();const e=new f;if(e.MyPK=o+"_"+t,(yield e.IsExits())==!0)return new u(S.Error,"字段在表单已经存在"+t);y?e.Name=y:e.Name=r.Name,e.KeyOfEn=t,e.FK_MapData=o,e.UIVisible=1,e.UIIsEnable=1,e.GroupID=p,e.LGType=0,e.MyDataType=1,e.UIContralType=E.DDL,e.UIBindKey=r.No,e.SetPara("SrcType",r.DBSrcType),yield e.Insert();const U=e.MyPK;e.UIVisible=0,e.MyPK=o+"_"+t+"T",e.KeyOfEn=t+"T",e.Name=e.Name+"T",e.UIContralType=E.TB,yield e.Insert();const T="/@/WF/Comm/En.vue?EnName=TS.FrmUI.MapAttrSFSQL&PKVal="+U;return new u(S.GoToUrl,T)})}};s(D,"SelectedEnumFieldNameHelp",`
#### 输入字段ID
- **功能说明**：输入要生成的字段名（数据库字段名）。
- **命名规则**：
  - 必须以英文字母或下划线开头
  - 可以包含英文字母、数字、下划线
  - 不能包含空格和特殊字符
- **注意事项**：
  - 该名称将成为数据库真实字段名，必须唯一
  - 建议使用有业务语义的字段名，便于维护（例如：FK_Dept、DeptNo、BillNo）
- **示例**：
  - 正确：FK_Dept、DeptNo、UserID
  - 错误：123Dept、Dept-No、Dept No
`),s(D,"SelectedEnum",`
#### 选择枚举
- **功能说明**: 从枚举库中选择一个枚举作为字段的数据源
- **操作步骤**:
  1. 从枚举列表中选择一个枚举
  2. 如果没有合适的枚举，请点击"枚举库维护"新建枚举
  3. 输入字段ID后，系统会自动创建枚举字段

#### 枚举类型定义
- **Int类型枚举**: 使用整数作为枚举值
  - 示例：政治面貌，0=群众，1=团员，2=党员
  - 存储格式：整数（0、1、2等）
- **String类型枚举**: 使用字符串作为枚举值
  - 示例：政治面貌，qz=群众，ty=团员，dy=党员
  - 存储格式：字符串（qz、ty、dy等）
- **输入格式**: 枚举项用逗号分开
  - 示例：事假,病假,婚假,其它
  - 系统会自动分配枚举值（Int类型从0开始，String类型使用首字母）

#### 枚举存储
- **枚举主表**: Sys_EnumMain（存储枚举基本信息）
- **枚举从表**: Sys_Enum（存储枚举项详细信息）
`);let N=D;export{N as GPN_NewDDL};
