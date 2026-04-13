import{Cc as e,Fc as t,GP as n,Gc as r,Ic as i,Og as a,Uc as o,VN as s,Vc as c,XN as l,YN as u,YP as d,Yc as f,ZP as p,Zc as m,bF as h,cP as g,ch as _,db as v,du as y,e_ as b,el as x,kc as S,lu as C,uh as w}from"./mobile-app-CtoiDAbU.js";var T=class extends v{constructor(){super(`GPE_NoGenerModel`),this.PageTitle=`编号生成模式`}Init(){this.entity=new E,this.KeyOfEn=`NoGenerModel`,this.AddGroup(`A`,`编号生成模式`),this.SingleTB(`0`,`按照自增长的序号生成`,`BillNoFormat`,this.Desc0,`请输入文字2-9`,d.AppString),this.Blank(`1`,`根据实体名称生成拼音作为编号`,this.Desc2),this.SingleTB(`2`,`按表达式(静态)生成`,`BillNoFormat`,this.Desc1,`请输入表达式,参考帮助.`,d.AppString),this.SingleTB(`3`,`按表达式(动态)生成`,`BillNoFormat`,this.Desc1,`请输入表达式,参考帮助.`,d.AppString),this.Blank(`4`,`按GUID生成`,this.DescGUID)}BtnClick(e,t,n){}AfterSave(e,t){}Desc0=`
  #### 按照自增长的序号生成
  - 输入数字2-9，生成固定位数的序号。
  - **默认值**：默认为4，生成编号为 0001、0002、0003、0004
  - **输入3**：生成编号为 001、002、003、004
  - **输入5**：生成编号为 00001、00002、00003、00004
  #### 使用说明
  - 请输入字符串，范围2-9
  - 编号自动生成，用户不能修改编号
  - 序号从1开始，自动递增
  #### 注意事项
  - 输入的数字表示序号的位数
  - 位数不足时，前面补0
  - 编号是全局唯一的，不会重复
  `;Desc1="\n  #### 按表达式生成编号\n  - 支持静态表达式和动态表达式两种模式。\n  - **静态表达式**：表达式在生成时固定不变\n  - **动态表达式**：表达式可以包含环境变量，在生成时动态替换\n  #### 表达式格式\n  - **序号占位符**：`{LSH4}` 表示4位序号（0001、0002...）\n  - **日期占位符**：`{YYYY}` 年份、`{MM}` 月份、`{DD}` 日期\n  - **环境变量**：`@WebUser.No` 当前用户编号、`@WebUser.DeptNo` 部门编号、`@WebUser.OrgNo` 组织编号\n  #### 表达式示例\n  - `CC-{LSH4}`：生成 CC-0001、CC-0002、CC-0003、CC-0004\n  - `CC-{YYYY}-{MM}-{LSH4}`：生成 CC-2024-09-0001、CC-2024-09-0002、CC-2024-09-0003\n  - `CC-@WebUser.No-{LSH4}`：生成 CC-zhangsan-0001、CC-zhangsan-0002、CC-zhangsan-0003\n  - `CC-@WebUser.DeptNo-{LSH4}`：生成 CC-005-0001、CC-005-0002、CC-005-0003\n  - `CC-@WebUser.OrgNo-{LSH4}`：生成 CC-MyOrgNo-0001、CC-MyOrgNo-0002、CC-MyOrgNo-0003\n  #### 注意事项\n  - 静态表达式：表达式在配置时确定，生成时不变\n  - 动态表达式：表达式中的环境变量在生成时动态替换\n  - 序号占位符必须包含在表达式中\n  ";Desc2=`
  #### 根据实体名称生成拼音作为编号
  - 新建实体的时候首先，弹窗输入实体的名字，然后根据名字的拼音生成编号。
  - **特点**：生成的编号基于实体名称的拼音，便于识别。
  - **自定义**：生成的编号，用户可以自定义。
  #### 使用场景
  - 实体编号：需要根据名称生成拼音编号的场景
  - 便于识别：编号包含拼音，便于识别实体
  #### 注意事项
  - 需要先输入实体名称
  - 系统自动将名称转换为拼音
  - 用户可以自定义生成的编号
  `;DescGUID=`
  #### 按GUID生成编号
  - 使用GUID（全局唯一标识符）作为编号。
  - **特点**：生成的编号是全局唯一的，不会重复。
  - **格式**：标准的GUID格式，如：550e8400-e29b-41d4-a716-446655440000
  #### 使用场景
  - 需要全局唯一编号的场景
  - 不需要可读性的编号场景
  #### 注意事项
  - GUID编号较长，不适合需要可读性的场景
  - 编号是全局唯一的，不会重复
  - 用户无法自定义GUID编号
  `},E=class extends l{constructor(e){super(`TS.CCBill.FrmEntityNoName`),e&&(this.No=e)}get HisUAC(){let e=new h;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){let s=new g(`Sys_MapData`,`实体表单`);s.GroupBarShowModel=1,s.AddGroupAttr(`基本信息`),s.AddTBStringPK(b.No,null,`表单编号`,!0,!0,1,190,20),s.SetHelperAlert(b.No,`也叫表单ID,系统唯一.`),s.AddDDLSysEnum(b.FrmType,0,`表单类型`,!0,!1,`BillFrmType`,`@0=经典表单@1=自由表单@10=章节表单@6=VSTO表单`),s.AddTBString(b.PTable,null,`存储表`,!0,!1,0,500,20,!1),s.SetHelperAlert(b.PTable,`存储的表名,如果您修改一个不存在的系统将会自动创建一个表.`),s.AddTBString(b.Name,null,`表单名称`,!0,!1,0,200,20,!1),s.AddBoolean(b.IsLoadPriData,!1,`是否自动装载上一笔数据？`,!0,!0,!0),s.AddGroupAttr(`列表属性`),s.AddDDLSysEnum(x.RowOpenModel,3,`行记录打开模式`,!0,!0,`RowOpenMode`,`@2=弹出窗口打开,关闭后不刷新列表@3=弹出窗口打开,关闭后刷新列表`);let l=`@0=MyDictFrameWork.htm 实体与实体相关功能编辑器`;l+=`@1=MyDict.htm 实体编辑器`,l+=`@2=MyBill.htm 单据编辑器`,l+=`@9=自定义URL`,s.AddDDLSysEnum(`SearchDictOpenType`,0,`双击行打开内容`,!0,!0,`SearchDictOpenType`,l),s.AddTBString(`UrlExt`,null,`要打开的Url`,!0,!1,0,500,60,!0),s.AddBoolean(`ShowNumIndex`,!0,`是否显示数字索引?`,!0,!0),s.AddDDLSysEnum(`OverflowMode`,0,`文本内容溢出处理`,!0,!0,`OverflowMode`,`@0=不换行(tooltip)@1=换行`),s.AddDDLSysEnum(`ListDtlShowWay`,1,`表格行展开`,!0,!0,`ListDtlShowWay`,`@0=无@1=显示从表(平铺)@2=显示从表(Tab)@3=显示表单详情@4=显示从表联动控件`),s.SetHelperUrl(`ListDtlShowWay`,`https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=14221366&doc_id=31094`),s.AddTBInt(x.PopHeight,500,`弹窗高度`,!1,!1),s.AddTBInt(x.PopWidth,760,`弹窗宽度`,!1,!1),s.AddDDLSysEnum(b.TableCol,0,`表单显示列数`,!1,!1,`TableCol`,`@0=4列@1=6列`),s.AddTBString(`SortFields`,null,`指定在列表中显示排序的字段`,!0,!1,0,100,20,!1),s.SetPopGroupList(`SortFields`,p.sqlGroupField(`@No`),p.sqlFields(`@No`),!0,`600px`,`500px`,`选择排序的字段`,`icon-people`),s.AddTBString(S.SortColumns,null,`排序字段`,!0,!1,0,100,20,!1),s.AddDDLStringEnum(S.SortBy,`ASC`,`排序方式`,`@ASC=正序@DESC=倒序`,!0),s.AddTBString(S.RowColorSet,null,`表格行颜色设置`,!0,!1,0,100,20,!0),s.SetHelperAlert(S.RowColorSet,`按照指定字段存储的颜色设置表格行的背景色,比如:MyField字段`),s.AddTBString(`ForamtFunc`,null,`字段格式化函数`,!0,!1,0,200,60,!0);let u=`对字段的显示使用函数进行处理`;return u+=`	
 1. 配置格式: 字段名多个逗号分隔; 比如:  DealFlowEmps,LinkHref; `,u+=`	
  2. 函数写入到 src/DataUser/OverrideFiles/SearchBillExt.ts 的ForamtFunc方法中`,s.SetHelperAlert(`ForamtFunc`,u),s.AddTBInt(`EntityType`,0,`业务类型`,!1,!1),s.AddTBInt(`NoGenerModel`,0,`序号`,!1,!1),s.AddTBString(`BillNoFormat`,null,`实体编号规则`,!1,!1,0,10,20,!0),s.AddTBString(b.GUID,null,`GUID`,!1,!1,0,128,20,!1),s.AddTBString(b.Ver,null,`版本号`,!1,!1,0,30,20),s.AddTBInt(b.Idx,100,`序号`,!1,!1),s.AddTBAtParas(3e3),s.AddTBString(`Tag0`,null,`Tag0`,!1,!1,0,500,20),s.AddTBString(`Tag1`,null,`Tag1`,!1,!1,0,4e3,20),s.AddTBString(`Tag2`,null,`Tag2`,!1,!1,0,500,20),s.AddTBInt(x.ShowColModel,0,`ShowColModel`,!1,!1),s.AddTBString(`ShowCols`,null,`ShowCols`,!1,!1,0,500,20),s.AddTBInt(`ShowColTree`,0,`是否树模式?`,!1,!1),s.AddTBString(`ColTree`,null,`树字段`,!1,!1,0,50,20),s.AddTBInt(`IsSearchKey`,0,`IsSearchKey`,!1,!1),s.AddTBString(`StringSearchKeys`,null,`StringSearchKeys`,!1,!1,0,500,20),s.AddTBString(`StringSearchKeysT`,null,`StringSearchKeysT`,!1,!1,0,200,20),s.AddTBString(`TBSearchKeyPlaceholder`,null,`查询关键字`,!1,!1,0,500,20),s.AddTBInt(`DTSearchWay`,0,`DTSearchWay`,!1,!1),s.AddTBInt(`DTShowWay`,0,`DTShowWay`,!1,!1),s.AddTBString(`DTSearchKey`,null,`DTSearchKey`,!1,!1,0,500,20),s.AddTBInt(`DDLShowWays`,0,`DDLShowWays`,!1,!1),s.AddTBInt(`ListShowWay`,0,`列表展现`,!1,!1),s.AddTBString(`ListShowKey`,null,`字段`,!1,!1,0,50,20),s.AddTBString(`RptSearchKeys`,null,`RptSearchKeys`,!1,!1,0,50,20),s.AddTBInt(`HidenWay`,0,`是否启用隐藏条件?`,!1,!1),s.AddTBString(`HidenField`,null,`隐藏查询字段`,!1,!1,0,500,20),s.ParaFields=`,ShowColTree,ColTree,HidenWay,IsSearchKey,StringSearchKeys,StringSearchKeysT,RptSearchKeys,DTSearchWay,DTSearchKey,DDLShowWays,TBSearchKeyPlaceholder,HidenField,SortFields,SortFieldsT,`,s.AddGroupMethod(`单记录`),s.AddRM_PG(new r,`icon-energy`),s.AddRM_EnOnly(`常规按钮`,`TS.CCBill.FrmEntityNoNameBtn`,`@No`,`icon-star`),s.AddRM_GPE(new c,`icon-music-tone`),s.AddRM_GPE(new T,`icon-crop`),s.AddGroupMethod(`列表`),s.AddRM_DtlSearch(`工具栏`,new w,_.FrmID,``,``,`Name,IsEnable,MethodModel,Icon,IsZD,`,`icon-menu`,!0,``,n.Left),s.AddRM_GPE(new o,`icon-grid`),s.AddRM_UrlTabOpen(`多表头`,`/@/WF/views/Comm/MultiTitle.vue?DoType=Dict`),s.AddRM_DtlBatch(`列表显示列`,new t,`FK_MapData`,``,``,`icon-control-pause`,`&FK_MapData=@No&ExtModel=SearchCol`,n.Left,0,400,!0),s.AddGroupMethod(`查询条件`),s.AddRM_GPE(new i,`icon-eye`),s.AddRM_DtlSearch(`外键枚举查询条件`,new y,C.FrmID,``,``,``,`icon-info`,!0),s.AddRM_GPE(new e,`icon-calendar`),s.AddGroupMethod(`编程-翻译中`),s.AddRM_DtlSearch(`事件`,new m,f.RefPKVal,``,``,f.ShowAttrs,`icon-energy`),s.AddRM_UrlLinkeWinOpen(`外挂`,`https://docs.qq.com/doc/DRFBXYWlQZHV5Ymtl`,`icon-puzzle`),s.AddGroupMethod(`数据权限`),s.AddRM_DtlSearch(`列表权限`,new a,`FrmID`,``,``,``,`icon-list`,!1,`&DBRole=DBList`),s.AddRM_DtlSearch(`新建-Button`,new a,`FrmID`,``,``,``,`icon-plus`,!1,`&DBRole=RecNew`),s.AddRM_DtlSearch(`删除-Button`,new a,`FrmID`,``,``,``,`icon-close`,!1,`&DBRole=RecDelete`),s.AddRM_DtlSearch(`保存-Button`,new a,`FrmID`,``,``,``,`icon-trash`,!1,`&DBRole=RecSave`),s.AddRM_DtlSearch(`归档-Button`,new a,`FrmID`,``,``,``,`icon-settings`,!1,`&DBRole=RecFiling`),s.AddRM_DtlSearch(`导入-Button`,new a,`FrmID`,``,``,``,`icon-login`,!1,`&DBRole=ImpExcel`),s.AddRM_DtlSearch(`导出-Button`,new a,`FrmID`,``,``,``,`icon-logout`,!1,`&DBRole=ExpExcel`),s.AddRM_DtlSearch(`篡改-Button`,new a,`FrmID`,``,``,``,`icon-energy`,!1,`&DBRole=RecJuggle`),this._enMap=s,this._enMap}async CCFormAPI3(){window.open(``)}async Turn2FrmBill(){let e=new s(`BP.Sys.MapData`,this.No);e.setPK(this.No),await e.RetrieveFromDBSources();let t=e.DoMethodReturnJSON(`Turn2EntityNoName_To_FrmBill`);return Promise.resolve(t)}CCFormAPI(){return`tabOpen@
    #### 帮助
    -  ccform提供两个类的接口， 功能页面调用与
    #### 新建接口
    - 新建一实体记录的链接. 
    - /WF/Port.vue?DoWhat=NewFrmEntityNoNameRec&FrmID=xxxx
    - 打开一实体记录的链接. 
    - /WF/Port.vue?DoWhat=OpenFrmEntityNoNameRec&FrmID=xxxx&OID=xxxx
    `}},D=class extends u{get GetNewEntity(){return new E}constructor(){super()}};export{D as n,T as r,E as t};