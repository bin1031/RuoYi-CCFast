var l=Object.defineProperty;var n=(r,a,e)=>a in r?l(r,a,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[a]=e;var o=(r,a,e)=>(n(r,typeof a!="symbol"?a+"":a,e),e);import{d3 as d,as as s,cL as u}from"./index-68beeb37.js";import{M as t}from"./MapExt-1de51b77.js";import{SFDBSrc as T}from"./SFDBSrc-b5a81cac.js";import"./MapAttr-b9cf931d.js";import"./Events-141c34ea.js";import"./SFTable-39daafd0.js";import"./BSEntity-04e1e554.js";class A extends d{constructor(e){super("TS.MapExt.PopTable");o(this,"NoteSearchTip",` 
  #### 帮助
  - 显示在搜索文本框的背景文字，比如:
  - 请输入付款人名称,进行搜索。
  - 输入人员编号,名称，名称全拼,简拼关键字搜索。
  `);o(this,"NoteTag1",` 
  #### 帮助

  该设置对table查询有效,(可以为空)：日期的默认值是JS函数表达式.
  SQL格式为:
  $Para=Dept#Label=所在班级#ListSQL=Select No,Name FROM Demo_BanJi
  $Para=XB#Label=性别#EnumKey=XB
  $Para=DTFrom#Label=注册日期从#DefVal=(new Date( (new Date().setDate(-30 + new Date().getDate()))))
  $Para=DTTo#Label=到#DefVal=(new Date())
  URL格式为:
  $Para=Dept#Label=所在班级#ListURL=/DataUser/Handler.ashx?xxx=sss
  执行CCFromRef.js返回JSON格式为:
  $Para=Dept#Label=所在班级#ListFuncName=MyFunc
  `);o(this,"NoteTag2",` 
  #### 帮助
   - 设置一个查询的SQL语句，必须返回No,Name两个列。
   - 该参数支持ccbpm表达式,比如:SELECT No, Name FROM WF_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 必须有：@PageCount @PageSize @Key 三个参数,分别标识:@PageCount =第几页, @PageSize=每页大小. @Key=关键字
   - 比如For SQLServer: SELECT TOP @PageSize * FROM ( SELECT row_number() over(order by t.No) as rownumber,No,Name,Tel,Email FROM Demo_Student WHERE Name LIKE '%@Key%' ) A WHERE rownumber > @PageCount
   - 总条数: SELECT COUNT(no) FROM Demo_Student WHERE (Name LIKE '%@Key%' OR No LIKE '%@Key%')
   - 比如For Oracle: SELECT No,Name,Email,Tel FROM Demo_Student WHERE (Name LIKE '%@Key%' OR No LIKE '%@Key%')
   - 比如For MySQL: SELECT No,Name,Email,Tel FROM Demo_Student WHERE (Name LIKE '%@Key%' OR No LIKE '%@Key%')
   - 添加的查询条件在为执行SQL查询时SQL语句后面不添加，解析的时候自动添加，其余的查询方式需要包含添加的查询条件
  `);o(this,"NoteTag",` 
   #### 帮助
   - 该选项可以为空,在右上角的列表里查询或点树树干的数据源出现的列表,需要用中文显示列头.
   - 例如: No=编号,Name=名称,Addr=地址,Tel=电话,Email=邮件
  `);o(this,"NoteTag5",` 
 
  #### 帮助
 
   - 该选项可以为空,弹出框确定后执行的JS，可以直接写方法名或者方法. 

  `);e&&(this.MyPK=e)}get HisUAC(){const e=new s;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new u("Sys_MapExt","表格弹窗");return e.AddGroupAttr("数据来源"),e.AddMyPK(),e.AddTBString(t.FK_MapData,null,"表单ID",!1,!1,0,50,200),e.AddTBString(t.ExtModel,"Pop","模式(大类)",!1,!1,0,50,200),e.AddTBString(t.ExtType,null,"类型(小类)",!1,!1,0,50,200),e.AddDDLEntities(t.FK_DBSrc,"local","数据源",new T,!0,null,!1),e.AddGroupAttr("数据获取"),e.AddTBString("SearchTip",null,"搜索提示",!0,!1,0,50,200,!0,this.NoteSearchTip),e.AddTBStringDoc(t.Tag1,null,"查询条件设置",!0,!1,!0,this.NoteTag1),e.AddTBString(t.Tag2,null,"数据源",!0,!1,0,50,200,!0,this.NoteTag2),e.AddTBString(t.Tag,null,"数据列名与中文意思对照",!0,!1,0,50,200,!0,this.NoteTag),e.AddTBString(t.Tag5,null,"确定后执行的JS",!0,!1,0,50,200,!0,this.NoteTag5),e.AddGroupAttr("外观"),e.AddRadioBtn("ShowModel",1,"展示方式",!0,!0,"ShowModel","@0=POP弹出窗@1=下拉搜索选择",null,!0),e.AddRadioBtn("PopSelectType",1,"选择类型",!0,!0,"PopSelectType","@0=单选@1=多选",null,!0),e.AddRadioBtn("OpenPopType",1,"打开Pop弹出窗的方式",!0,!0,"OpenPopType","@0=双击打开@1=点击按钮打开",null,!0),e.AddTBString("Title",null,"标题",!0,!1,0,50,200,!0),e.AddTBString("BtnLab","查找","查找按钮标签",!0,!1,0,50,200),e.AddTBInt(t.H,400,"弹窗高度",!0,!1),e.AddTBInt(t.W,600,"弹窗宽度",!0,!1),e.AddTBAtParas(4e3),e.ParaFields="Title,BtnLab,SearchTip,ShowModel,PopSelectType,OpenPopType",this._enMap=e,this._enMap}}export{A as PopTable};
