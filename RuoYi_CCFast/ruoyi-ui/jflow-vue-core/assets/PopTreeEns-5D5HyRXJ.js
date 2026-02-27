import{o as T,U as N,h as p,r,k as a}from"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class A extends T{constructor(e){super("TS.MapExt.PopTreeEns"),e&&(this.MyPK=e)}get HisUAC(){const e=new N;return e.IsUpdate=!0,e}get EnMap(){const e=new p("Sys_MapExt","树干叶子弹窗");e.AddGroupAttr("数据来源"),e.AddMyPK(),e.AddTBString("SearchTip",null,"搜索提示",!0,!1,0,50,200,!0,`
#### 帮助：搜索提示参数说明
- **搜索提示背景文字**：显示在搜索文本框中的背景提示文字，旨在引导用户输入正确的搜索关键词。例如：
  - “请输入付款人名称，进行搜索。”
  - “输入人员编号、名称、名称全拼或简拼关键字进行搜索。”
    `),e.AddTBString("Doc",null,"根节点树编号",!0,!1,0,50,200,!1,`
#### 帮助：根节点树编号参数说明
- 此参数用来设置树结构的根节点编号。
- **支持ccbpm表达式**：允许使用特定的ccbpm表达式来指定参数。例如：
  - \`@WebUser.DeptNo\` 表示当前登录人的部门编号
  - \`@表单字段名\` 表示表单中的字段名称，需要填写具体的字段名称
  - \`@WebUser.OrgNo\` 表示当前登录人的组织编号
    `),e.AddTBString("Tag",null,"列名中文对照",!0,!1,0,50,200,!0,`
#### 帮助：列名中文对照参数说明
- 该选项可以为空,列表的表头需要用中文显示.
- **示例**：
  \`\`\`
  No=编号,Name=名称,Tel=电话,Email=邮件
  \`\`\`
`);const t="\n#### 帮助：字段映射参数说明\n- 当数据源返回的字段不是标准 `No/Name/ParentNo` 时，可在此配置映射。\n- **树数据源字段**：\n  - 树编号字段：默认 `No`\n  - 树名称字段：默认 `Name`\n  - 树父级字段：默认 `ParentNo`\n- **右侧实体字段**：\n  - 实体编号字段：默认 `No`\n  - 实体名称字段：默认 `Name`\n";e.AddTBString("TreeNoField","No","树编号字段",!0,!1,0,50,120,!0,t),e.AddTBString("TreeNameField","Name","树名称字段",!0,!1,0,50,120,!0,t),e.AddTBString("TreeParentNoField","ParentNo","树父级字段",!0,!1,0,50,120,!0,t),e.AddTBString("DtlNoField","No","实体编号字段",!0,!1,0,50,120,!0,t),e.AddTBString("DtlNameField","Name","实体名称字段",!0,!1,0,50,120,!0,t);const o="\n#### 帮助：搜索数据源参数说明\n- **描述**：通过点击弹窗中的查询按钮执行搜索操作，返回相应的数据源。\n- **@Key 参数说明**：\n  - 描述：这是搜索的关键字。\n  - 示例：输入关键字后，系统将基于该关键字进行搜索。\n##### 使用示例\n- **URL 示例**：\n  ```\n  /DataUser/Handler.ashx?DoType=SearchEmps&Keyword=@Key\n  ```\n  - 说明：在 URL 中，`@Key` 将被替换为实际的关键字，用于执行搜索操作。\n- **SQL 示例**：\n  ```sql\n  SELECT No, Name FROM Port_Emp WHERE No LIKE '%@Key%' OR Name LIKE '%@Key%'\n  ```\n  - 说明：在 SQL 查询中，`@Key` 将被替换为实际的关键字，用于在 `Port_Emp` 表中搜索匹配的记录。\n    ",l=r.UrlGPEExt("GPE_GenerDBSrcSearch","@MyPK","&MarkID=Pop.TreeSearch");e.AddLink("Tag1","设置-搜索数据源",l,!1,a.OpenUrlByDrawer50,o,"icon-settings");const s="\n#### 帮助：左侧树列表数据源参数说明\n- **数据源要求**：\n  - 必须能够返回 JSON 格式的数据。\n  - 数据源应包含以下三个约定的列：`No`（编号）、`Name`（名称）、`ParentNo`（父级编号）。\n##### 使用示例\n- **URL 示例**：\n  ```\n  /DataUser/Handler.ashx?DoType=ReqDepts\n  ```\n- **SQL 示例**：\n  ```sql\n  SELECT No, Name, ParentNo FROM Port_Dept\n  ```\n    ",n=r.UrlGPEExt("GPE_GenerDBSrcSearch","@MyPK","&MarkID=Pop.Tree");e.AddLink("Tag2","设置-树数据源",n,!1,a.OpenUrlByDrawer50,s,"icon-settings");const d="\n#### 帮助：实体数据源参数说明\n- **选择左边的树返回的详细信息列表数据源**：\n  - `@Key` 是关键字，代表选择的树节点编号。\n##### 使用示例\n- **URL 示例**：\n  ```\n  /DataUser/Handler.ashx?DoType=ReqEmpsByDeptNo&DeptNo=@Key\n  ```\n- **SQL 示例**：\n  ```sql\n  SELECT No, Name, Tel, Email FROM Port_Emp WHERE FK_Dept = '@Key'\n  ```\n    ",i=r.UrlGPEExt("GPE_GenerDBSrcSearch","@MyPK","&MarkID=Pop.Dtl");return e.AddLink("Tag3","设置-实体数据源",i,!1,a.OpenUrlByDrawer50,d,"icon-settings"),e.AddTBString("Tag5",null,"确定后执行的JS",!1,!1,0,50,200,!0,`
#### 帮助
 - 该选项可以为空,弹出框确定后执行的JS，可以直接写方法名或者方法.
        `),e.AddBoolean("IsLazy",!1,"是否懒加载?",!0,!0,!0),e.AddGroupAttr("外观"),e.AddRadioBtn("ShowModel",0,"展示方式",!1,!1,"ShowModel","@0=POP弹出窗@1=下拉搜索选择",null,!0),e.AddRadioBtn("PopSelectType",1,"选择类型",!0,!0,"PopSelectType","@0=单选@1=多选",null,!0),e.AddTBString("Title",null,"标题",!0,!1,0,50,200,!1),e.AddTBString("BtnLab","查找","查找按钮标签",!0,!1,0,50,200),e.AddTBInt("H",400,"弹窗高度",!0,!1),e.AddTBInt("W",500,"弹窗宽度",!0,!1),e.AddTBAtParas(4e3),e.ParaFields=",Title,BtnLab,SearchTip,ShowModel,PopSelectType,IsLazy,TreeNoField,TreeNameField,TreeParentNoField,DtlNoField,DtlNameField,",this._enMap=e,this._enMap}beforeUpdateInsertAction(){return this.GetParaBoolean("IsLazy")==!0&&this.Tag2.includes("@Key")==!1&&alert("配置错误:树数据源在懒加载模式下必须包含 @Key 表达式, 请参考说明."),Promise.resolve(!0)}}export{A as PopTreeEns};
