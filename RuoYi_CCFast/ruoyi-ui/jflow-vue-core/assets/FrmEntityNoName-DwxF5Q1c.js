var g=Object.defineProperty;var C=(l,e,t)=>e in l?g(l,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):l[e]=t;var n=(l,e,t)=>C(l,typeof e!="symbol"?e+"":e,t);var D=(l,e,t)=>new Promise((a,d)=>{var y=s=>{try{c(t.next(s))}catch(u){d(u)}},B=s=>{try{c(t.throw(s))}catch(u){d(u)}},c=s=>s.done?a(s.value):Promise.resolve(s.value).then(y,B);c((t=t.apply(l,e)).next())});import{p as f,E as M,U as F,h as w,y as m,cM as p,B as I,m as N}from"./entry/index-D1KiW6Ye-1772173619516.js";import{FrmAttr as i}from"./FrmAdm-6C8WX9pQ.js";import{MapDataAttr as r}from"./MapData-LaKCjg3t.js";import{b as S,f as E,e as R,G}from"./FrmBill-BD0T12Rn.js";import{SysEvents as _,SysEventAttr as A}from"./SysEvent-BQ5C-aip.js";import{Collections as P,CollectionAttr as W}from"./Collection-BKD-UG82.js";import{PG_Group2Method as L}from"./PG_Group2Method-Bx6IvZix.js";import{SearchFKEnums as x,SearchFKEnumAttr as K}from"./SearchFKEnum-kTnKDoVS.js";import{DBRoles as o}from"./DBRole-B6JKZcY7.js";import{GPE_FrmType as U}from"./GPE_FrmType-BDpeQFC4.js";import{MapExtSearchCols as b}from"./MapExtSearchCol-BBg9rUmM.js";import{PageBaseGroupEdit as O}from"./PageBaseGroupEdit-XA5NiGIs.js";class T extends O{constructor(){super("GPE_NoGenerModel");n(this,"Desc0",`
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
  `);n(this,"Desc1","\n  #### 按表达式生成编号\n  - 支持静态表达式和动态表达式两种模式。\n  - **静态表达式**：表达式在生成时固定不变\n  - **动态表达式**：表达式可以包含环境变量，在生成时动态替换\n  #### 表达式格式\n  - **序号占位符**：`{LSH4}` 表示4位序号（0001、0002...）\n  - **日期占位符**：`{YYYY}` 年份、`{MM}` 月份、`{DD}` 日期\n  - **环境变量**：`@WebUser.No` 当前用户编号、`@WebUser.DeptNo` 部门编号、`@WebUser.OrgNo` 组织编号\n  #### 表达式示例\n  - `CC-{LSH4}`：生成 CC-0001、CC-0002、CC-0003、CC-0004\n  - `CC-{YYYY}-{MM}-{LSH4}`：生成 CC-2024-09-0001、CC-2024-09-0002、CC-2024-09-0003\n  - `CC-@WebUser.No-{LSH4}`：生成 CC-zhangsan-0001、CC-zhangsan-0002、CC-zhangsan-0003\n  - `CC-@WebUser.DeptNo-{LSH4}`：生成 CC-005-0001、CC-005-0002、CC-005-0003\n  - `CC-@WebUser.OrgNo-{LSH4}`：生成 CC-MyOrgNo-0001、CC-MyOrgNo-0002、CC-MyOrgNo-0003\n  #### 注意事项\n  - 静态表达式：表达式在配置时确定，生成时不变\n  - 动态表达式：表达式中的环境变量在生成时动态替换\n  - 序号占位符必须包含在表达式中\n  ");n(this,"Desc2",`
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
  `);n(this,"DescGUID",`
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
  `);this.PageTitle="编号生成模式"}Init(){this.entity=new h,this.KeyOfEn="NoGenerModel",this.AddGroup("A","编号生成模式"),this.SingleTB("0","按照自增长的序号生成","BillNoFormat",this.Desc0,"请输入文字2-9",f.AppString),this.Blank("1","根据实体名称生成拼音作为编号",this.Desc2),this.SingleTB("2","按表达式(静态)生成","BillNoFormat",this.Desc1,"请输入表达式,参考帮助.",f.AppString),this.SingleTB("3","按表达式(动态)生成","BillNoFormat",this.Desc1,"请输入表达式,参考帮助.",f.AppString),this.Blank("4","按GUID生成",this.DescGUID)}BtnClick(t,a,d){}AfterSave(t,a){}}const te=Object.freeze(Object.defineProperty({__proto__:null,GPE_NoGenerModel:T},Symbol.toStringTag,{value:"Module"}));class h extends M{constructor(e){super("TS.CCBill.FrmEntityNoName"),e&&(this.No=e)}get HisUAC(){const e=new F;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new w("Sys_MapData","实体表单");e.GroupBarShowModel=1,e.AddGroupAttr("基本信息"),e.AddTBStringPK(r.No,null,"表单编号",!0,!0,1,190,20),e.SetHelperAlert(r.No,"也叫表单ID,系统唯一."),e.AddDDLSysEnum(r.FrmType,0,"表单类型",!0,!1,"BillFrmType","@0=经典表单@1=自由表单@10=章节表单@6=VSTO表单"),e.AddTBString(r.PTable,null,"存储表",!0,!1,0,500,20,!1),e.SetHelperAlert(r.PTable,"存储的表名,如果您修改一个不存在的系统将会自动创建一个表."),e.AddTBString(r.Name,null,"表单名称",!0,!1,0,200,20,!1),e.AddBoolean(r.IsLoadPriData,!1,"是否自动装载上一笔数据？",!0,!0,!0),e.AddGroupAttr("列表属性"),e.AddDDLSysEnum(i.RowOpenModel,3,"行记录打开模式",!0,!0,"RowOpenMode","@2=弹出窗口打开,关闭后不刷新列表@3=弹出窗口打开,关闭后刷新列表");let t="@0=MyDictFrameWork.htm 实体与实体相关功能编辑器";t+="@1=MyDict.htm 实体编辑器",t+="@2=MyBill.htm 单据编辑器",t+="@9=自定义URL",e.AddDDLSysEnum("SearchDictOpenType",0,"双击行打开内容",!0,!0,"SearchDictOpenType",t),e.AddTBString("UrlExt",null,"要打开的Url",!0,!1,0,500,60,!0),e.AddBoolean("ShowNumIndex",!0,"是否显示数字索引?",!0,!0),e.AddDDLSysEnum("OverflowMode",0,"文本内容溢出处理",!0,!0,"OverflowMode","@0=不换行(tooltip)@1=换行"),e.AddDDLSysEnum("ListDtlShowWay",1,"表格行展开",!0,!0,"ListDtlShowWay","@0=无@1=显示从表(平铺)@2=显示从表(Tab)@3=显示表单详情@4=显示从表联动控件"),e.SetHelperUrl("ListDtlShowWay","https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=14221366&doc_id=31094"),e.AddTBInt(i.PopHeight,500,"弹窗高度",!1,!1),e.AddTBInt(i.PopWidth,760,"弹窗宽度",!1,!1),e.AddDDLSysEnum(r.TableCol,0,"表单显示列数",!1,!1,"TableCol","@0=4列@1=6列"),e.AddTBString("SortFields",null,"指定在列表中显示排序的字段",!0,!1,0,100,20,!1),e.SetPopGroupList("SortFields",m.sqlGroupField("@No"),m.sqlFields("@No"),!0,"600px","500px","选择排序的字段","icon-people"),e.AddTBString(S.SortColumns,null,"排序字段",!0,!1,0,100,20,!1),e.AddDDLStringEnum(S.SortBy,"ASC","排序方式","@ASC=正序@DESC=倒序",!0),e.AddTBString(S.RowColorSet,null,"表格行颜色设置",!0,!1,0,100,20,!0),e.SetHelperAlert(S.RowColorSet,"按照指定字段存储的颜色设置表格行的背景色,比如:MyField字段"),e.AddTBString("ForamtFunc",null,"字段格式化函数",!0,!1,0,200,60,!0);let a="对字段的显示使用函数进行处理";return a+=`	
 1. 配置格式: 字段名多个逗号分隔; 比如:  DealFlowEmps,LinkHref; `,a+=`	
  2. 函数写入到 src/DataUser/OverrideFiles/SearchBillExt.ts 的ForamtFunc方法中`,e.SetHelperAlert("ForamtFunc",a),e.AddTBInt("EntityType",0,"业务类型",!1,!1),e.AddTBInt("NoGenerModel",0,"序号",!1,!1),e.AddTBString("BillNoFormat",null,"实体编号规则",!1,!1,0,10,20,!0),e.AddTBString(r.GUID,null,"GUID",!1,!1,0,128,20,!1),e.AddTBString(r.Ver,null,"版本号",!1,!1,0,30,20),e.AddTBInt(r.Idx,100,"序号",!1,!1),e.AddTBAtParas(3e3),e.AddTBString("Tag0",null,"Tag0",!1,!1,0,500,20),e.AddTBString("Tag1",null,"Tag1",!1,!1,0,4e3,20),e.AddTBString("Tag2",null,"Tag2",!1,!1,0,500,20),e.AddTBInt(i.ShowColModel,0,"ShowColModel",!1,!1),e.AddTBString("ShowCols",null,"ShowCols",!1,!1,0,500,20),e.AddTBInt("ShowColTree",0,"是否树模式?",!1,!1),e.AddTBString("ColTree",null,"树字段",!1,!1,0,50,20),e.AddTBInt("IsSearchKey",0,"IsSearchKey",!1,!1),e.AddTBString("StringSearchKeys",null,"StringSearchKeys",!1,!1,0,500,20),e.AddTBString("StringSearchKeysT",null,"StringSearchKeysT",!1,!1,0,200,20),e.AddTBString("TBSearchKeyPlaceholder",null,"查询关键字",!1,!1,0,500,20),e.AddTBInt("DTSearchWay",0,"DTSearchWay",!1,!1),e.AddTBInt("DTShowWay",0,"DTShowWay",!1,!1),e.AddTBString("DTSearchKey",null,"DTSearchKey",!1,!1,0,500,20),e.AddTBInt("DDLShowWays",0,"DDLShowWays",!1,!1),e.AddTBInt("ListShowWay",0,"列表展现",!1,!1),e.AddTBString("ListShowKey",null,"字段",!1,!1,0,50,20),e.AddTBString("RptSearchKeys",null,"RptSearchKeys",!1,!1,0,50,20),e.AddTBInt("HidenWay",0,"是否启用隐藏条件?",!1,!1),e.AddTBString("HidenField",null,"隐藏查询字段",!1,!1,0,500,20),e.ParaFields=",ShowColTree,ColTree,HidenWay,IsSearchKey,StringSearchKeys,StringSearchKeysT,RptSearchKeys,DTSearchWay,DTSearchKey,DDLShowWays,TBSearchKeyPlaceholder,HidenField,SortFields,SortFieldsT,",e.AddGroupMethod("单记录"),e.AddRM_PG(new L,"icon-energy"),e.AddRM_EnOnly("常规按钮","TS.CCBill.FrmEntityNoNameBtn","@No","icon-star"),e.AddRM_GPE(new U,"icon-music-tone"),e.AddRM_GPE(new T,"icon-crop"),e.AddGroupMethod("列表"),e.AddRM_DtlSearch("工具栏",new P,W.FrmID,"","","Name,IsEnable,MethodModel,Icon,IsZD,","icon-menu",!0,"",p.Left),e.AddRM_GPE(new E,"icon-grid"),e.AddRM_UrlTabOpen("多表头","/@/WF/views/Comm/MultiTitle.vue?DoType=Dict"),e.AddRM_DtlBatch("列表显示列",new b,"FK_MapData","","","icon-control-pause","&FK_MapData=@No&ExtModel=SearchCol",p.Left,0,400,!0),e.AddGroupMethod("查询条件"),e.AddRM_GPE(new R,"icon-eye"),e.AddRM_DtlSearch("外键枚举查询条件",new x,K.FrmID,"","","","icon-info",!0),e.AddRM_GPE(new G,"icon-calendar"),e.AddGroupMethod("编程-翻译中"),e.AddRM_DtlSearch("事件",new _,A.RefPKVal,"","",A.ShowAttrs,"icon-energy"),e.AddRM_UrlLinkeWinOpen("外挂","https://docs.qq.com/doc/DRFBXYWlQZHV5Ymtl","icon-puzzle"),e.AddGroupMethod("数据权限"),e.AddRM_DtlSearch("列表权限",new o,"FrmID","","","","icon-list",!1,"&DBRole=DBList"),e.AddRM_DtlSearch("新建-Button",new o,"FrmID","","","","icon-plus",!1,"&DBRole=RecNew"),e.AddRM_DtlSearch("删除-Button",new o,"FrmID","","","","icon-close",!1,"&DBRole=RecDelete"),e.AddRM_DtlSearch("保存-Button",new o,"FrmID","","","","icon-trash",!1,"&DBRole=RecSave"),e.AddRM_DtlSearch("归档-Button",new o,"FrmID","","","","icon-settings",!1,"&DBRole=RecFiling"),e.AddRM_DtlSearch("导入-Button",new o,"FrmID","","","","icon-login",!1,"&DBRole=ImpExcel"),e.AddRM_DtlSearch("导出-Button",new o,"FrmID","","","","icon-logout",!1,"&DBRole=ExpExcel"),e.AddRM_DtlSearch("篡改-Button",new o,"FrmID","","","","icon-energy",!1,"&DBRole=RecJuggle"),this._enMap=e,this._enMap}CCFormAPI3(){return D(this,null,function*(){window.open("")})}Turn2FrmBill(){return D(this,null,function*(){const e=new I("BP.Sys.MapData",this.No);e.setPK(this.No),yield e.RetrieveFromDBSources();const t=e.DoMethodReturnJSON("Turn2EntityNoName_To_FrmBill");return Promise.resolve(t)})}CCFormAPI(){return"tabOpen@"+`
    #### 帮助
    -  ccform提供两个类的接口， 功能页面调用与
    #### 新建接口
    - 新建一实体记录的链接. 
    - /WF/Port.vue?DoWhat=NewFrmEntityNoNameRec&FrmID=xxxx
    - 打开一实体记录的链接. 
    - /WF/Port.vue?DoWhat=OpenFrmEntityNoNameRec&FrmID=xxxx&OID=xxxx
    `}}class H extends N{get GetNewEntity(){return new h}constructor(){super()}}const re=Object.freeze(Object.defineProperty({__proto__:null,FrmEntityNoName:h,FrmEntityNoNames:H},Symbol.toStringTag,{value:"Module"}));export{h as F,te as G,re as a};
