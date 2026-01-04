var N=Object.defineProperty;var d=(o,e,r)=>e in o?N(o,e,{enumerable:!0,configurable:!0,writable:!0,value:r}):o[e]=r;var t=(o,e,r)=>d(o,typeof e!="symbol"?e+"":e,r);import{p as g,U as T,h as u,t as s,k as i}from"./entry/index-BxABNOAN-1767487484436.js";import{a as n}from"./MapExt-mycgyRsX.js";import"./vue-3QyFLXOr.js";import"./antd-D6ttgieH.js";const a=class a extends g{constructor(e){super("TS.MapExt.PopTableSearch"),e&&(this.MyPK=e)}get HisUAC(){const e=new T;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new u("Sys_MapExt","表格弹窗");e.AddMyPK(),e.AddTBString("SearchTip",null,"搜索提示",!0,!1,0,50,200,!0,this.NoteSearchTip),e.AddGroupAttr("外观"),e.AddRadioBtn("ShowModel",0,"展示方式",!1,!1,"ShowModel","@0=POP弹出窗@1=下拉搜索选择",null,!0),e.AddRadioBtn("PopSelectType",1,"选择类型",!0,!0,"PopSelectType","@0=单选@1=多选",null,!0),e.AddBoolean("IsFirstLoad",!0,"打开是否直接加载数据",!0,!0,!1),e.AddTBString("Title",null,"标题",!0,!1,0,50,200,!1),e.AddTBString("BtnLab","查找","查找按钮标签",!0,!1,0,50,200),e.AddTBInt(n.H,500,"弹窗高度",!0,!1),e.AddTBInt(n.W,900,"弹窗宽度",!0,!1),e.AddGroupAttr("数据源2025"),e.AddTBStringDoc(n.Tag1,null,"查询条件设置",!0,!1,!0,a.NoteTag1);const r=s.UrlGPEExt("GPE_GenerDBSrcSearch","@MyPK","&MarkID=Pop.TableInit");e.AddLink("Tag4","设置-数据源",r,!1,i.OpenUrlByDrawer50,a.NoteTag2,"icon-settings");const l=s.UrlGPEExt("GPE_GenerDBSrcSearch","@MyPK","&MarkID=Pop.TablePageNum");return e.AddLink("Tag5","设置-分页总数数据源",l,!1,i.OpenUrlByDrawer50,a.NoteTag3,"icon-settings"),e.AddTBString(n.Tag,null,"数据列名与中文意思对照",!0,!1,0,200,200,!0,a.NoteTag),e.AddTBAtParas(4e3),e.ParaFields=",Title,BtnLab,SearchTip,ShowModel,PopSelectType,IsFirstLoad,",this._enMap=e,this._enMap}};t(a,"NoteSearchTip",` 
  #### 帮助
  - 显示在搜索文本框的背景文字，比如:
  - 请输入付款人名称,进行搜索。
  - 输入人员编号,名称，名称全拼,简拼关键字搜索。
  `),t(a,"NoteTag1",` 
  #### 帮助
  该设置对table查询有效,(可以为空)：日期的默认值是JS函数表达式.
  SQL格式为:Para必须是对应查询表中的字段
  $Para=BanJiNo#Label=所在班级#ListSQL=Select No,Name FROM Demo_BanJi
  $Para=XB#Label=性别#EnumKey=XB
  $Para=RegDate#Label=注册日期从#DefVal=(new Date( (new Date().setDate(-30 + new Date().getDate()))))
  $Para=RegDate#Label=到#DefVal=(new Date())
  URL格式为:
  $Para=BanJiNo#Label=所在班级#ListURL=/DataUser/Handler.ashx?xxx=sss
  执行CCFromRef.js返回JSON格式为:
  $Para=BanJiNo#Label=所在班级#ListFuncName=MyFunc
  `),t(a,"NoteTag2",` 
  #### 帮助
   - 设置一个查询的SQL语句，必须返回No,Name两个列。
   - 该参数支持ccbpm表达式,比如:SELECT No, Name FROM WF_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 必须有：设置的查询条件必须在数据源中包含,时间的查询条件的设置增加RegDate>='@DTFrom_RegDate' AND RegDate<='@DTTo_RegDate'
   - 分页:MySQL不包含PageIdx,PageSize;SQLServer必须包含PageIdx,PageSize;Oracle,KingBaseR3,KingBaseR6可以包含也可以不包含PageIdx,PageSize,
   - 比如For SQLServer:SELECT TOP @PageSize * FROM ( SELECT row_number() over(order by t.No) as rownumber,No,Name,Tel,Email FROM Demo_Student WHERE Name LIKE '%@Key%' AND BanJiNo='@BanJiNo' AND XB='@XB' AND RegDate>='@DTFrom_RegDate' AND RegDate<='@DTTo_RegDate' ) A WHERE rownumber > @PageIdx
   - 比如For MySQL:SELECT No,Name,Tel,Email FROM Demo_Student WHERE Name LIKE '%@Key%' AND BanJiNo='@BanJiNo' AND XB='@XB' AND RegDate>='@DTFrom_RegDate' AND RegDate<='@DTTo_RegDate' 
  `),t(a,"NoteTag3",` 
   #### 帮助
   - 分页总条数
   - 总条数: SELECT COUNT(no) FROM Demo_Student WHERE Name LIKE '%@Key%' AND BanJiNo='@BanJiNo' AND XB='@XB' AND RegDate>='@DTFrom_RegDate' AND RegDate<='@DTTo_RegDate'
  `),t(a,"NoteTag",` 
   #### 帮助
   - 该选项可以为空,在右上角的列表里查询或点树树干的数据源出现的列表,需要用中文显示列头.
   - 例如: No=编号,Name=名称,Addr=地址,Tel=电话,Email=邮件
  `),t(a,"NoteTag5",` 
  #### 帮助
   - 该选项可以为空,弹出框确定后执行的JS，可以直接写方法名或者方法. 
  `);let D=a;export{D as PopTableSearch};
