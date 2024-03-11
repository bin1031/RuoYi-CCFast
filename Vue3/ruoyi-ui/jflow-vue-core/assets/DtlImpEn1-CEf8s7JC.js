var i=Object.defineProperty;var n=(r,t,e)=>t in r?i(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var o=(r,t,e)=>(n(r,typeof t!="symbol"?t+"":t,e),e);import{UAC as m}from"./UAC-CJnUDkUl.js";import{Map as N}from"./Map-CLwG4W0y.js";import{EntityMyPK as E}from"./EntityMyPK-BnqUziEV.js";import{a}from"./MapExt-DHy7bX1T.js";import{SFDBSrc as l}from"./SFDBSrc-iKD5cDmp.js";import"./entry/index-BPOj_xeY-1710129341684.js";import"./vue-B0MSvQD-.js";import"./antd-VpienqVS.js";import"./Attrs-dcm49MEw.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-C5GXGwio.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-8n-EjYlj.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-pupUsr-v.js";import"./RefMethod-CMdZNb9i.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-CR_tcwpR.js";import"./EnMapExt-MUEw1q_z.js";import"./Entities-DavnJT3l.js";import"./MapAttr-BjRgq8GX.js";import"./Events-BFY56zvK.js";import"./SFTable-CcWQpMtW.js";import"./EntityNoName-EBlid65I.js";import"./BSEntity-BTZV6UXd.js";class H extends E{constructor(e){super("TS.MapExt.DtlImpEn1");o(this,"NoteTag",` 
 
  #### 帮助

   - 该选项可以为空,在右上角的列表里查询或点树树干的数据源出现的列表,需要用中文显示列头..
   - 不为空时，设置几个字段则列表里面显示几个字段
   - 格式为:
   - 例如: No=编号,Name=名称,Addr=地址,Tel=电话,Email=邮件
   
   `);o(this,"NoteTag1",` 
 
  #### 帮助
   - 该设置对table查询有效,(可以为空)：日期的默认值是JS函数表达式.
   - SQL格式为:
   - $Para=Dept#Label=所在班级#ListSQL=Select No,Name FROM Demo_BanJi 
   - $Para=XB#Label=性别#EnumKey=XB
   - $Para=DTFrom#Label=注册日期从#DefVal=(new Date( (new Date().setDate(-30 + new Date().getDate()))))
   - $Para=DTTo#Label=到#DefVal=(new Date())
   - URL格式为:
   - $Para=Dept#Label=所在班级#ListURL=/DataUser/Handler.ashx?xxx=sss 
   - 执行CCFromRef.js返回JSON格式为:
   - $Para=Dept#Label=所在班级#ListFuncName=MyFunc 
    
    `);o(this,"NoteTag2",` 
 
  #### 帮助
 
 
   -设置一个查询的SQL语句，必须返回No,Name两个列。
   - 该参数支持ccbpm表达式,比如:SELECT No, Name FROM WF_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 必须有：@PageCount @PageSize @Key 三个参数,分别标识:@PageCount =第几页, @PageSize=每页大小. @Key=关键字
   - 比如For SQLServer: SELECT TOP @PageSize * FROM ( SELECT row_number() over(order by
      t.No) as rownumber,No,Name,Tel,Email FROM Demo_Student WHERE Name LIKE '%@Key%'
      ) A WHERE rownumber > @PageCount 
   - 总条数: SELECT COUNT(no) FROM Demo_Student WHERE (Name LIKE '%@Key%' OR No LIKE '%@Key%')
      AND FK_BanJi=@FK_BanJi ANND XB=@XB 
   - 比如For Oracle: SELECT No,Name,Email,Tel FROM Demo_Student WHERE (Name LIKE '%@Key%'
       OR No LIKE '%@Key%') AND FK_BanJi=@FK_BanJi ANND XB=@XB 
   - 比如For MySQL: SELECT No,Name,Email,Tel FROM Demo_Student WHERE (Name LIKE '%@Key%'
       OR No LIKE '%@Key%') AND FK_BanJi=@FK_BanJi ANND XB=@XB 
   - 支持ccbpm的表达式,比如:@WebUser.DeptNo , @FieldName @WebUser.OrgNo
    
    `);o(this,"NoteTag3",` 
 
  #### 帮助
 
 
   - 比如For SQLServer: SELECT count(No) FROM Demo_Student WHERE (Name LIKE '%@Key%' OR
     No LIKE '%@Key%') AND FK_BanJi=@FK_BanJi ANND XB=@XB 
   - 比如For Oracle: SELECT count(No) FROM Demo_Student WHERE (Name LIKE '%@Key%' OR No
     LIKE '%@Key%') AND FK_BanJi=@FK_BanJi ANND XB=@XB 
   - 比如For MySQL: SELECT count(No) FROM Demo_Student WHERE (Name LIKE '%@Key%' OR No
     LIKE '%@Key%') AND FK_BanJi=@FK_BanJi ANND XB=@XB 
    `);o(this,"NoteTag4",` 
 
  #### 帮助
 
   - 主键不为空，SQL查询的列表设置主键时，不会重复导入该数据
   - 主键为空时，则为选择的全部导入，不过滤已经导入的数据

  `);e&&(this.MyPK=e)}get HisUAC(){const e=new m;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new N("Sys_MapExt","从表导入");return e.AddGroupAttr("数据来源"),e.AddMyPK(),e.AddDDLEntities(a.FK_DBSrc,"local","数据源",new l,!0,null,!1),e.AddTBString(a.Tag1,null,"查询条件设置",!0,!1,0,50,200,!0,this.NoteTag1),e.AddTBString(a.Tag2,null,"数据源 ",!0,!1,0,50,200,!0,this.NoteTag2),e.AddTBString(a.Tag3,null,"总条数",!0,!1,0,50,200,!0,this.NoteTag3),e.AddTBString(a.Tag,null,"数据列名与中文意思对照",!0,!1,0,50,200,!0,this.NoteTag),e.AddTBString(a.Tag4,null,"设定导入数据列表的主键",!0,!1,0,50,200,!0,this.NoteTag4),e.AddGroupAttr("基本信息"),e.AddTBString("Title",null,"标题",!0,!1,0,50,200,!0),e.AddTBString("SearchTip",null,"搜索提示",!0,!1,0,50,200,!0,this.NoteSearchTip),e.AddTBInt(a.H,500,"弹窗高度",!0,!1),e.AddTBInt(a.W,800,"弹窗宽度",!0,!1),e.AddTBAtParas(4e3),e.ParaFields=",Title,SearchTip,",this._enMap=e,this._enMap}}export{H as DtlImpEn1};
