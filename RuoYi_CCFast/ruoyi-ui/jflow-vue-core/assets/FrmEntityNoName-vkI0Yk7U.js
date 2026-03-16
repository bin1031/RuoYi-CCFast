import{Js as e,Mh as t,Ps as n,Qj as r,SM as i,Us as a,Ws as o,Wv as s,Xs as c,Ys as l,dh as u,dj as d,ec as f,hl as p,ic as m,ml as h,nM as g,rc as _,rj as v,sc as y,tM as b,tc as x,uj as S,yj as C,zs as w}from"./mobile-app-B7PGQM-Z.js";var T=class extends s{constructor(){super(`GPE_NoGenerModel`),this.PageTitle=`编号生成模式`}Init(){this.entity=new E,this.KeyOfEn=`NoGenerModel`,this.AddGroup(`A`,`编号生成模式`),this.SingleTB(`0`,`按照自增长的序号生成`,`BillNoFormat`,this.Desc0,`请输入文字2-9`,b.AppString),this.Blank(`1`,`根据实体名称生成拼音作为编号`,this.Desc2),this.SingleTB(`2`,`按表达式(静态)生成`,`BillNoFormat`,this.Desc1,`请输入表达式,参考帮助.`,b.AppString),this.SingleTB(`3`,`按表达式(动态)生成`,`BillNoFormat`,this.Desc1,`请输入表达式,参考帮助.`,b.AppString),this.Blank(`4`,`按GUID生成`,this.DescGUID)}BtnClick(e,t,n){}AfterSave(e,t){}Desc0=`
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
  `},E=class extends d{constructor(e){super(`TS.CCBill.FrmEntityNoName`),e&&(this.No=e)}get HisUAC(){let e=new i;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){let i=new C(`Sys_MapData`,`实体表单`);i.GroupBarShowModel=1,i.AddGroupAttr(`基本信息`),i.AddTBStringPK(t.No,null,`表单编号`,!0,!0,1,190,20),i.SetHelperAlert(t.No,`也叫表单ID,系统唯一.`),i.AddDDLSysEnum(t.FrmType,0,`表单类型`,!0,!1,`BillFrmType`,`@0=经典表单@1=自由表单@10=章节表单@6=VSTO表单`),i.AddTBString(t.PTable,null,`存储表`,!0,!1,0,500,20,!1),i.SetHelperAlert(t.PTable,`存储的表名,如果您修改一个不存在的系统将会自动创建一个表.`),i.AddTBString(t.Name,null,`表单名称`,!0,!1,0,200,20,!1),i.AddBoolean(t.IsLoadPriData,!1,`是否自动装载上一笔数据？`,!0,!0,!0),i.AddGroupAttr(`列表属性`),i.AddDDLSysEnum(y.RowOpenModel,3,`行记录打开模式`,!0,!0,`RowOpenMode`,`@2=弹出窗口打开,关闭后不刷新列表@3=弹出窗口打开,关闭后刷新列表`);let s=`@0=MyDictFrameWork.htm 实体与实体相关功能编辑器`;s+=`@1=MyDict.htm 实体编辑器`,s+=`@2=MyBill.htm 单据编辑器`,s+=`@9=自定义URL`,i.AddDDLSysEnum(`SearchDictOpenType`,0,`双击行打开内容`,!0,!0,`SearchDictOpenType`,s),i.AddTBString(`UrlExt`,null,`要打开的Url`,!0,!1,0,500,60,!0),i.AddBoolean(`ShowNumIndex`,!0,`是否显示数字索引?`,!0,!0),i.AddDDLSysEnum(`OverflowMode`,0,`文本内容溢出处理`,!0,!0,`OverflowMode`,`@0=不换行(tooltip)@1=换行`),i.AddDDLSysEnum(`ListDtlShowWay`,1,`表格行展开`,!0,!0,`ListDtlShowWay`,`@0=无@1=显示从表(平铺)@2=显示从表(Tab)@3=显示表单详情@4=显示从表联动控件`),i.SetHelperUrl(`ListDtlShowWay`,`https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=14221366&doc_id=31094`),i.AddTBInt(y.PopHeight,500,`弹窗高度`,!1,!1),i.AddTBInt(y.PopWidth,760,`弹窗宽度`,!1,!1),i.AddDDLSysEnum(t.TableCol,0,`表单显示列数`,!1,!1,`TableCol`,`@0=4列@1=6列`),i.AddTBString(`SortFields`,null,`指定在列表中显示排序的字段`,!0,!1,0,100,20,!1),i.SetPopGroupList(`SortFields`,g.sqlGroupField(`@No`),g.sqlFields(`@No`),!0,`600px`,`500px`,`选择排序的字段`,`icon-people`),i.AddTBString(w.SortColumns,null,`排序字段`,!0,!1,0,100,20,!1),i.AddDDLStringEnum(w.SortBy,`ASC`,`排序方式`,`@ASC=正序@DESC=倒序`,!0),i.AddTBString(w.RowColorSet,null,`表格行颜色设置`,!0,!1,0,100,20,!0),i.SetHelperAlert(w.RowColorSet,`按照指定字段存储的颜色设置表格行的背景色,比如:MyField字段`),i.AddTBString(`ForamtFunc`,null,`字段格式化函数`,!0,!1,0,200,60,!0);let d=`对字段的显示使用函数进行处理`;return d+=`	
 1. 配置格式: 字段名多个逗号分隔; 比如:  DealFlowEmps,LinkHref; `,d+=`	
  2. 函数写入到 src/DataUser/OverrideFiles/SearchBillExt.ts 的ForamtFunc方法中`,i.SetHelperAlert(`ForamtFunc`,d),i.AddTBInt(`EntityType`,0,`业务类型`,!1,!1),i.AddTBInt(`NoGenerModel`,0,`序号`,!1,!1),i.AddTBString(`BillNoFormat`,null,`实体编号规则`,!1,!1,0,10,20,!0),i.AddTBString(t.GUID,null,`GUID`,!1,!1,0,128,20,!1),i.AddTBString(t.Ver,null,`版本号`,!1,!1,0,30,20),i.AddTBInt(t.Idx,100,`序号`,!1,!1),i.AddTBAtParas(3e3),i.AddTBString(`Tag0`,null,`Tag0`,!1,!1,0,500,20),i.AddTBString(`Tag1`,null,`Tag1`,!1,!1,0,4e3,20),i.AddTBString(`Tag2`,null,`Tag2`,!1,!1,0,500,20),i.AddTBInt(y.ShowColModel,0,`ShowColModel`,!1,!1),i.AddTBString(`ShowCols`,null,`ShowCols`,!1,!1,0,500,20),i.AddTBInt(`ShowColTree`,0,`是否树模式?`,!1,!1),i.AddTBString(`ColTree`,null,`树字段`,!1,!1,0,50,20),i.AddTBInt(`IsSearchKey`,0,`IsSearchKey`,!1,!1),i.AddTBString(`StringSearchKeys`,null,`StringSearchKeys`,!1,!1,0,500,20),i.AddTBString(`StringSearchKeysT`,null,`StringSearchKeysT`,!1,!1,0,200,20),i.AddTBString(`TBSearchKeyPlaceholder`,null,`查询关键字`,!1,!1,0,500,20),i.AddTBInt(`DTSearchWay`,0,`DTSearchWay`,!1,!1),i.AddTBInt(`DTShowWay`,0,`DTShowWay`,!1,!1),i.AddTBString(`DTSearchKey`,null,`DTSearchKey`,!1,!1,0,500,20),i.AddTBInt(`DDLShowWays`,0,`DDLShowWays`,!1,!1),i.AddTBInt(`ListShowWay`,0,`列表展现`,!1,!1),i.AddTBString(`ListShowKey`,null,`字段`,!1,!1,0,50,20),i.AddTBString(`RptSearchKeys`,null,`RptSearchKeys`,!1,!1,0,50,20),i.AddTBInt(`HidenWay`,0,`是否启用隐藏条件?`,!1,!1),i.AddTBString(`HidenField`,null,`隐藏查询字段`,!1,!1,0,500,20),i.ParaFields=`,ShowColTree,ColTree,HidenWay,IsSearchKey,StringSearchKeys,StringSearchKeysT,RptSearchKeys,DTSearchWay,DTSearchKey,DDLShowWays,TBSearchKeyPlaceholder,HidenField,SortFields,SortFieldsT,`,i.AddGroupMethod(`单记录`),i.AddRM_PG(new c,`icon-energy`),i.AddRM_EnOnly(`常规按钮`,`TS.CCBill.FrmEntityNoNameBtn`,`@No`,`icon-star`),i.AddRM_GPE(new e,`icon-music-tone`),i.AddRM_GPE(new T,`icon-crop`),i.AddGroupMethod(`列表`),i.AddRM_DtlSearch(`工具栏`,new x,f.FrmID,``,``,`Name,IsEnable,MethodModel,Icon,IsZD,`,`icon-menu`,!0,``,r.Left),i.AddRM_GPE(new l,`icon-grid`),i.AddRM_UrlTabOpen(`多表头`,`/@/WF/views/Comm/MultiTitle.vue?DoType=Dict`),i.AddRM_DtlBatch(`列表显示列`,new a,`FK_MapData`,``,``,`icon-control-pause`,`&FK_MapData=@No&ExtModel=SearchCol`,r.Left,0,400,!0),i.AddGroupMethod(`查询条件`),i.AddRM_GPE(new o,`icon-eye`),i.AddRM_DtlSearch(`外键枚举查询条件`,new p,h.FrmID,``,``,``,`icon-info`,!0),i.AddRM_GPE(new n,`icon-calendar`),i.AddGroupMethod(`编程-翻译中`),i.AddRM_DtlSearch(`事件`,new m,_.RefPKVal,``,``,_.ShowAttrs,`icon-energy`),i.AddRM_UrlLinkeWinOpen(`外挂`,`https://docs.qq.com/doc/DRFBXYWlQZHV5Ymtl`,`icon-puzzle`),i.AddGroupMethod(`数据权限`),i.AddRM_DtlSearch(`列表权限`,new u,`FrmID`,``,``,``,`icon-list`,!1,`&DBRole=DBList`),i.AddRM_DtlSearch(`新建-Button`,new u,`FrmID`,``,``,``,`icon-plus`,!1,`&DBRole=RecNew`),i.AddRM_DtlSearch(`删除-Button`,new u,`FrmID`,``,``,``,`icon-close`,!1,`&DBRole=RecDelete`),i.AddRM_DtlSearch(`保存-Button`,new u,`FrmID`,``,``,``,`icon-trash`,!1,`&DBRole=RecSave`),i.AddRM_DtlSearch(`归档-Button`,new u,`FrmID`,``,``,``,`icon-settings`,!1,`&DBRole=RecFiling`),i.AddRM_DtlSearch(`导入-Button`,new u,`FrmID`,``,``,``,`icon-login`,!1,`&DBRole=ImpExcel`),i.AddRM_DtlSearch(`导出-Button`,new u,`FrmID`,``,``,``,`icon-logout`,!1,`&DBRole=ExpExcel`),i.AddRM_DtlSearch(`篡改-Button`,new u,`FrmID`,``,``,``,`icon-energy`,!1,`&DBRole=RecJuggle`),this._enMap=i,this._enMap}async CCFormAPI3(){window.open(``)}async Turn2FrmBill(){let e=new v(`BP.Sys.MapData`,this.No);e.setPK(this.No),await e.RetrieveFromDBSources();let t=e.DoMethodReturnJSON(`Turn2EntityNoName_To_FrmBill`);return Promise.resolve(t)}CCFormAPI(){return`tabOpen@
    #### 帮助
    -  ccform提供两个类的接口， 功能页面调用与
    #### 新建接口
    - 新建一实体记录的链接. 
    - /WF/Port.vue?DoWhat=NewFrmEntityNoNameRec&FrmID=xxxx
    - 打开一实体记录的链接. 
    - /WF/Port.vue?DoWhat=OpenFrmEntityNoNameRec&FrmID=xxxx&OID=xxxx
    `}},D=class extends S{get GetNewEntity(){return new E}constructor(){super()}};export{D as n,T as r,E as t};