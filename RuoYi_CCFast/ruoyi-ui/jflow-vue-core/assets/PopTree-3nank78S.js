var u=Object.defineProperty;var i=(r,e,o)=>e in r?u(r,e,{enumerable:!0,configurable:!0,writable:!0,value:o}):r[e]=o;var a=(r,e,o)=>i(r,typeof e!="symbol"?e+"":e,o);import{o as p,U as N,h as S,r as s,k as l}from"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";const t=class t extends p{constructor(e){super("TS.MapExt.PopTree"),e&&(this.MyPK=e)}get HisUAC(){const e=new N;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new S("Sys_MapExt","树干弹窗");e.AddGroupAttr("数据来源"),e.AddMyPK(),e.AddTBString("SearchTip",null,"搜索提示",!0,!1,0,50,200,!0,`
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
    `),e.AddTBString("Tag5",null,"确定后执行的JS",!1,!1,0,50,200,!0,t.NotTag5),e.AddBoolean("IsLazy",!1,"是否懒加载?",!0,!0),e.AddBoolean("NodeCascade",!0,"父子节点是否级联",!0,!0),e.AddBoolean("IsShowFullPath",!1,"是否全路径显示(不显示顶级父节点)",!0,!0,!0);const d=s.UrlGPEExt("GPE_GenerDBSrcSearch","@MyPK","&MarkID=Pop.TreeSearch");e.AddLink("Tag1","设置-搜索数据源",d,!1,l.OpenUrlByDrawer50,t.NotTag1,"icon-settings");const c=s.UrlGPEExt("GPE_GenerDBSrcSearch","@MyPK","&MarkID=Pop.TreeDB");return e.AddLink("Tag2","设置-树干数据源",c,!1,l.OpenUrlByDrawer50,t.NotTag2,"icon-settings"),e.AddGroupAttr("外观"),e.AddRadioBtn("ShowModel",0,"展示方式",!0,!0,"ShowModel","@0=POP弹出窗@1=下拉搜索选择",null,!0),e.AddRadioBtn("PopSelectType",1,"选择类型",!0,!0,"PopSelectType","@0=单选@1=多选",null,!0),e.AddTBString("Title",null,"标题",!0,!1,0,50,200,!1),e.AddTBString("BtnLab","查找","查找按钮标签",!0,!1,0,50,200),e.AddTBInt("H",400,"弹窗高度",!0,!1),e.AddTBInt("W",500,"弹窗宽度",!0,!1),e.AddTBAtParas(4e3),e.ParaFields=",PopSelectType,Title,BtnLab,SearchTip,ShowModel,PopSelectType,IsLazy,NodeCascade,IsShowFullPath,",this._enMap=e,this._enMap}beforeUpdateInsertAction(){return this.GetParaBoolean("IsLazy")==!0&&this.Tag2.includes("@Key")==!1&&alert("配置错误:树干列表数据源必须包含, @Key 表达式, 请参考说明."),Promise.resolve(!0)}};a(t,"NoteSearchTip",` 
  #### 帮助
   - 显示在搜索文本框的背景文字，比如:
   - 请输入付款人名称,进行搜索。
   - 输入人员编号,名称，名称全拼,简拼关键字搜索。
   `),a(t,"NotTag1",` 
 
  #### 帮助
   - 点击关键字执行搜索返回的数据源，@Key是关键字,是搜索的关键字.
   - For URL:/DataUser/Handler.ashx?DoType=SearchEmps&Keyword=@Key
   - For SQL: SELECT No,Name FROM Port_Emp WHERE No like '%@Key%' OR Name like '%@Key%'
    `),a(t,"NotTag2",` 
  #### 帮助
   - 设置一个可以返回json的数据源该数据源有No,Name,ParentNo三个约定的列.
   - For URL:/DataUser/Handler.ashx?DoType=ReqDepts
   - For SQL:SELECT No,Name, ParentNo FROM Port_Dept ORDER BY Idx
  #### 懒加载说明:
   - 如果是懒加载，数据源里必须有 @Key 字段.
   - 初始化的时候，使用 @Key 作为父节点的编号。
   - 比如： SELECT No,Name,ParentNo FROM Port_Dept WHERE No='@Key' OR ParentNo='@Key' ORDER BY Idx
    `),a(t,"NotDoc",` 
  #### 帮助
   - 支持ccbpm的表达式,比如:@WebUser.DeptNo , @FieldName @WebUser.OrgNo
    `),a(t,"NotTag5",` 
  #### 帮助
   - 该选项可以为空,弹出框确定后执行的JS，可以直接写方法名或者方法. 
  `);let n=t;export{n as PopTree};
