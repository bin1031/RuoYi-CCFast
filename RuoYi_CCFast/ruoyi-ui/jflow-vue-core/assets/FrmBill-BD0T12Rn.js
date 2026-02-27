var q=Object.defineProperty;var $=(n,e,t)=>e in n?q(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var s=(n,e,t)=>$(n,typeof e!="symbol"?e+"":e,t);var m=(n,e,t)=>new Promise((a,i)=>{var l=B=>{try{c(t.next(B))}catch(D){i(D)}},f=B=>{try{c(t.throw(B))}catch(D){i(D)}},c=B=>B.done?a(B.value):Promise.resolve(B.value).then(l,f);c((t=t.apply(n,e)).next())});import{y as A,E as L,U as W,h as b,i as Z,j as X,cM as _,B as O,m as k,p as Y,G as T,k as g,r as R,H as ee}from"./entry/index-D1KiW6Ye-1772173619516.js";import{FrmAttr as u}from"./FrmAdm-6C8WX9pQ.js";import{MapDataAttr as o}from"./MapData-LaKCjg3t.js";import{SysEvents as I,SysEventAttr as y}from"./SysEvent-BQ5C-aip.js";import{Collections as x,CollectionAttr as v}from"./Collection-BKD-UG82.js";import{PG_Group2Method as U}from"./PG_Group2Method-Bx6IvZix.js";import{SearchFKEnums as H,SearchFKEnumAttr as V}from"./SearchFKEnum-kTnKDoVS.js";import{DBRoles as d}from"./DBRole-B6JKZcY7.js";import{GPE_FrmType as j}from"./GPE_FrmType-BDpeQFC4.js";import{FlowDevModel as te}from"./EnumLab-CsLi93T0.js";import{Flow as K}from"./Flow-TIiSVH0F.js";import{PageBaseGroupEdit as F}from"./PageBaseGroupEdit-XA5NiGIs.js";import{SelfCheck as C}from"./SelfCheck-CqPmv70J.js";import{ByEmpNo as le}from"./ByEmpNo-BG9Idr9q.js";import{b as re}from"./antd-CUTIsBG-.js";import{MapExtSearchCols as Q}from"./MapExtSearchCol-BBg9rUmM.js";class E extends F{constructor(){super("GPE_DTSearchWay");s(this,"Desc0",`
  #### 不启用日期查询
  - 不提供日期查询功能，列表页面不显示日期查询控件。
  - 适用于不需要按日期查询的场景。
  `);s(this,"DescAllFields",`
  #### 所有日期字段查询
  - 对所有日期类型字段提供查询功能。
  - 按照选择的日期型字段进行查询。
  - 在报表中根据日期字段值进行查询。
  #### 使用场景
  - 需要对所有日期字段都提供查询功能
  - 适用于日期字段较多的场景
  - 提供统一的日期查询入口
  #### 效果图
  ![输入图片说明](./resource/CCBill/SearchCond/SearchKeyData.png "屏幕截图.png")  
  `);s(this,"DescSpecFields",`
  #### 按指定的日期字段查询
  - 仅对选定的日期字段提供查询功能。
  - **字段选择**：勾选一个或多个日期类型字段作为查询条件。
  - **查询方式**：在查询条件中选择日期范围，系统将对选中的字段执行日期范围查询。
  #### 使用场景
  - 只需要对特定日期字段提供查询功能
  - 适用于日期字段较多，但只需要查询部分字段的场景
  - 提供更精确的查询控制
  #### 配置说明
  - 勾选需要提供查询功能的日期字段（可多选）
  - 保存配置后，列表页面会显示对应的日期查询控件
  #### 注意事项
  - 仅对日期类型字段有效
  - 可以同时选择多个日期字段
  - 查询时会对所有选中的字段执行日期范围查询
  `);this.PageTitle="日期查询"}Init(){this.entity=new M,this.KeyOfEn="DTSearchWay",this.AddGroup("A","日期查询"),this.Blank("0","不启用",this.Desc0),this.Blank("1","所有日期字段查询",this.DescAllFields);const t=A.SQLOfGpeDTSearchWay(this.PKVal);this.SelectItemsByList("2","按指定的日期字段查询",this.DescSpecFields,!0,t,"DTSearchKey","")}AfterSave(t,a){if(t==a)return null}BtnClick(t,a,i){}}const we=Object.freeze(Object.defineProperty({__proto__:null,GPE_DTSearchWay:E},Symbol.toStringTag,{value:"Module"}));class N extends F{constructor(){super("GPE_TableStyle");s(this,"Desc0",`
  #### 不设置（换行显示）
  - 表格内容自动换行显示，完整展示所有内容。
  - 适用于需要完整查看内容的场景。
  - **优点**：内容完整可见，无需鼠标移入
  - **缺点**：占用较多垂直空间，可能影响表格美观
  #### 效果图
  ![输入图片说明](./resource/CCBill/SearchCond/TableNoSetting.png "屏幕截图.png") 
  `);s(this,"Desc1",`
  #### 表格内容提示框显示
  - 表格内容不进行换行，超出单元格宽度的内容会被隐藏。
  - 鼠标移入单元格时，会显示提示框（Tooltip）展示完整内容。
  - **优点**：节省垂直空间，表格更紧凑美观
  - **缺点**：需要鼠标移入才能查看完整内容
  #### 使用场景
  - 适用于列数较多的表格
  - 适用于备注、描述等可能较长的字段
  - 适用于需要保持表格紧凑的场景
  #### 效果图
  ![输入图片说明](./resource/CCBill/SearchCond/TableSetting.png "屏幕截图.png")  
  `);this.PageTitle="表格内容展示形式"}Init(){this.entity=new w,this.KeyOfEn="TableStyle",this.AddGroup("A","表格内容展示类型"),this.Blank("0","不设置",this.Desc0),this.Blank("1","表格内容提示框显示",this.Desc1)}AfterSave(t,a){if(t==a)return null}BtnClick(t,a,i){}}const Fe=Object.freeze(Object.defineProperty({__proto__:null,GPE_TableStyle:N},Symbol.toStringTag,{value:"Module"}));class P extends F{constructor(){super("GPE_SearchKey");s(this,"Desc0",`
  #### 不启用关键字查询
  - 禁用关键字查询功能，实体列表页面将隐藏关键字搜索框。
  - 适用于不需要快速搜索功能的场景。
  #### 效果图
  - ![输入图片说明](./resource/CCBill/SearchCond/SearchKeyOff.png "屏幕截图.png")  
  `);s(this,"Desc1",`
  #### 关键字查询
  - 启用关键字查询功能，用户可以在搜索框输入关键词进行快速搜索。
  - **搜索范围**：自动对所有显示列执行模糊匹配（LIKE查询）。
  - **自动排除**：系统会自动排除外键字段、枚举类型字段及数值型字段，仅对文本类型字段进行搜索。
  - **搜索提示**：搜索框默认提示文本为"请输入关键字…"。
  #### 使用示例
  - 用户在搜索框输入"张三"，系统会在所有文本字段中搜索包含"张三"的记录。
  - 用户在搜索框输入"2024"，系统会在所有文本字段中搜索包含"2024"的记录（数值字段不参与搜索）。
  #### 效果图
  - ![输入图片说明](./resource/CCBill/SearchCond/SearchKey.png "屏幕截图.png")  
  `);s(this,"Desc2",`
  #### 特定关键字查询
  - 仅对指定的字段执行关键字查询，提供更精确的搜索控制。
  - **字段选择**：勾选一个或多个文本类型字段作为查询条件。
  - **模糊搜索**：在搜索框输入内容后，系统仅对选中的字段执行模糊匹配（LIKE查询）。
  #### 使用场景
  - 当只需要在特定字段中搜索时使用，如：仅在"姓名"和"电话"字段中搜索。
  - 可以提高搜索效率，避免在不相关字段中搜索。
  #### 配置步骤
  1. 选择"特定关键字查询"选项
  2. 勾选需要参与搜索的字段（可多选）
  3. 保存配置
  #### 配置图
  ![输入图片说明](./resource/CCBill/SearchCond/StringSearchKeysetting.png "屏幕截图.png")  
  #### 效果图
  ![输入图片说明](./resource/CCBill/SearchCond/StringSearchKey.png "屏幕截图.png")  
  `);this.PageTitle="关键字查询"}Init(){this.entity=new M,this.KeyOfEn="IsSearchKey",this.AddGroup("A","关键字查询"),this.Blank("0","不启用",this.Desc0),this.Blank("1","关键字查询",this.Desc1);const t=A.SQLOfGpeSearchKey(this.PKVal);this.SelectItemsByList("2","特定关键字查询",this.Desc2,!0,t,"StringSearchKeys","StringSearchKeysT")}AfterSave(t,a){if(t==a)return null}BtnClick(t,a,i){}}const Me=Object.freeze(Object.defineProperty({__proto__:null,GPE_SearchKey:P},Symbol.toStringTag,{value:"Module"}));class S extends u{}s(S,"WZ","WZ"),s(S,"SortBy","SortBy");class M extends L{constructor(e){super("TS.CCBill.FrmDict"),e&&(this.No=e)}get HisUAC(){const e=new W;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new b("Sys_MapData","实体表单");e.GroupBarShowModel=1,e.AddGroupAttr("基本信息"),e.AddTBStringPK(o.No,null,"表单编号",!0,!0,1,190,20),e.SetHelperAlert(o.No,"也叫表单ID,系统唯一."),e.AddDDLSysEnum(o.FrmType,0,"表单类型",!0,!0,"BillFrmType","@0=经典表单@1=自由表单@10=章节表单@6=VSTO表单"),e.AddTBString(o.PTable,null,"存储表",!0,!1,0,500,20,!0),e.SetHelperAlert(o.PTable,"存储的表名,如果您修改一个不存在的系统将会自动创建一个表."),e.AddTBString(o.Name,null,"表单名称",!0,!1,0,200,20,!0),e.AddGroupAttr("列表属性"),e.AddDDLSysEnum(u.RowOpenModel,3,"行记录打开模式",!0,!0,"RowOpenMode","@0=新窗口打开@1=在本窗口打开@2=弹出窗口打开,关闭后不刷新列表@3=弹出窗口打开,关闭后刷新列表");let t="@0=MyDictFrameWork.htm 实体与实体相关功能编辑器";t+="@1=MyDict.htm 实体编辑器",t+="@2=MyBill.htm 单据编辑器",t+="@9=自定义URL",e.AddDDLSysEnum("SearchDictOpenType",0,"双击行打开内容",!0,!0,"SearchDictOpenType",t),e.AddTBString("UrlExt",null,"要打开的Url",!0,!1,0,500,60,!0),e.AddBoolean("IsSelectMore",!0,"是否下拉查询条件多选?",!0,!0),e.AddBoolean("ShowNumIndex",!0,"是否显示数字索引?",!0,!0),e.AddDDLSysEnum("ListDtlShowWay",1,"表格行展开",!0,!0,"ListDtlShowWay","@0=无@1=显示从表(平铺)@2=显示从表(Tab)@3=显示表单详情@4=显示从表联动控件"),e.SetHelperUrl("ListDtlShowWay","https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=14221366&doc_id=31094"),e.AddDDLSysEnum("OpenModel",6,"详情页抽屉宽度（百分比）",!0,!0,"OpenModel","@5=30%@6=50%@7=70%@8=90%"),e.AddTBInt(u.PopHeight,500,"弹窗高度",!1,!1),e.AddTBInt(u.PopWidth,760,"弹窗宽度",!1,!1),e.AddDDLSysEnum(o.TableCol,0,"表单显示列数",!1,!1,"TableCol","@0=4列@1=6列"),e.AddTBString(r.SortColumns,null,"排序字段",!0,!1,0,100,20,!1),e.AddDDLStringEnum(r.SortBy,"ASC","排序方式","@ASC=正序@DESC=倒序",!0),e.AddTBString(r.ColorSet,null,"表格列颜色设置",!0,!1,0,100,20,!0);let i="对字段的颜色处理";i+=`	
 对于数值字段: @Age:From=0,To=18,Color=green;From=19,To=30,Color=red`,i+=`	
 对于枚举字段: @XB:From=0,To=0,Color=green;From=1,To=1,Color=red`,e.SetHelperAlert(r.ColorSet,i),e.AddTBString(r.RowColorSet,null,"表格行颜色设置",!0,!1,0,100,20,!0),e.SetHelperAlert(r.RowColorSet,"按照指定字段存储的颜色设置表格行的背景色,比如:MyField字段"),e.AddTBString(r.FieldSet,null,"字段求和求平均设置",!0,!1,0,100,20,!0),e.AddTBString("ForamtFunc",null,"字段格式化函数",!0,!1,0,200,60,!0);let l="对字段的显示使用函数进行处理";l+=`	
 1. 配置格式: 字段名多个逗号分隔; 比如:  DealFlowEmps,LinkHref; `,l+=`	
 2. 函数写入到 src/DataUser/OverrideFiles/SearchBillExt.ts 的ForamtFunc方法中`,e.SetHelperAlert("ForamtFunc",l),e.AddGroupAttr("实体表单"),e.AddDDLSysEnum(S.EntityType,0,"业务类型",!0,!1,S.EntityType,"@0=独立表单@1=单据@2=编号名称实体@3=树结构实体@5=实体EntityNoName"),e.SetHelperAlert(S.EntityType,"该实体的类型,@0=单据@1=编号名称实体@2=树结构实体@5=实体EntityNoName"),e.AddTBString(S.BillNoFormat,null,"实体编号规则",!0,!1,0,10,20,!0),e.SetHelperAlert(S.BillNoFormat,`	
实体编号规则: 	
 2标识:01,02,03等, 3标识:001,002,003,等..`),e.AddGroupAttr("设计者信息"),e.AddTBString(o.Designer,null,"设计者",!0,!1,0,500,20),e.AddTBString(o.DesignerContact,null,"联系方式",!0,!1,0,500,20),e.AddTBString(o.DesignerUnit,null,"单位",!0,!1,0,500,20,!0),e.AddTBString(o.GUID,null,"GUID",!0,!0,0,128,20,!1),e.AddTBString(o.Ver,null,"版本号",!0,!0,0,30,20),e.AddTBStringDoc(o.Note,null,"备注",!0,!1,!0),e.AddTBInt(o.Idx,100,"序号",!1,!1),e.AddTBAtParas(3e3),e.AddTBString(S.Tag0,null,"Tag0",!1,!1,0,500,20),e.AddTBString(S.Tag1,null,"Tag1",!1,!1,0,4e3,20),e.AddTBString(S.Tag2,null,"Tag2",!1,!1,0,500,20),e.AddTBInt(u.ShowColModel,0,"ShowColModel",!1,!1),e.AddTBString(S.ShowCols,null,"ShowCols",!1,!1,0,500,20),e.AddTBInt(u.ShowColMobileModel,0,"ShowColMobileModel",!1,!1),e.AddTBString(S.ShowMobileCols,null,"ShowMobileCols",!1,!1,0,500,20),e.AddTBInt("ShowColTree",0,"是否树模式?",!1,!1),e.AddTBString("ColTree",null,"树字段",!1,!1,0,50,20),e.AddTBInt("IsSearchKey",1,"IsSearchKey",!1,!1),e.AddTBString("StringSearchKeys",null,"StringSearchKeys",!1,!1,0,500,20),e.AddTBString("StringSearchKeysT",null,"StringSearchKeysT",!1,!1,0,200,20),e.AddTBString("TBSearchKeyPlaceholder",null,"查询关键字",!1,!1,0,500,20),e.AddTBInt("DTSearchWay",0,"DTSearchWay",!1,!1),e.AddTBInt("DTShowWay",0,"DTShowWay",!1,!1),e.AddTBString("DTSearchKey",null,"DTSearchKey",!1,!1,0,500,20),e.AddTBInt("DDLShowWays",0,"DDLShowWays",!1,!1),e.AddTBInt("ListShowWay",0,"列表展现",!1,!1),e.AddTBString("ListShowKey",null,"字段",!1,!1,0,50,20),e.AddTBString("RptSearchKeys",null,"RptSearchKeys",!1,!1,0,50,20),e.AddTBInt("HidenWay",0,"是否启用隐藏条件?",!1,!1),e.AddTBString("HidenField",null,"隐藏查询字段",!1,!1,0,500,20),e.AddDDLSysEnum("OverflowMode",0,"文本内容溢出处理",!0,!0,"OverflowMode","@0=不换行(tooltip)@1=换行"),e.AddTBInt("DtlShowWay",0,"从表展示模式",!1,!1),e.AddTBInt("TableStyle",0,"表格内容展示类型",!1,!1),e.ParaFields=",DtlShowWay,ShowColTree,ColTree,HidenWay,IsSearchKey,StringSearchKeys,StringSearchKeysT,RptSearchKeys,DTSearchWay,DTSearchKey,DDLShowWays,TBSearchKeyPlaceholder,HidenField,",e.AddGroupMethod("单记录"),e.AddRM_PG(new U,"icon-drop"),e.AddRM_EnOnly("常规按钮","TS.CCBill.FrmDictBtn","@No","icon-drop"),e.AddRM_GPE(new j,"icon-note"),e.AddRM_DtlSearch("表单事件",new I,y.RefPKVal,"","",y.ShowAttrs,"icon-energy");const f=new Z;return f.Title="转成EntityNoName",f.ClassMethod="Turn2FrmEntityNoName",f.RefMethodType=X.Func,f.Warning="目前的实体是主键是OID,要兼容高代码，把实体设置为No 主键的实体吗？",f.IsCanBatch=!1,f.IsForEns=!1,e.AddRefMethod(f),e.AddGroupMethod("列表"),e.AddRM_DtlSearch("工具栏",new x,v.FrmID,"","","Name,IsEnable,MethodModel,Icon,IsZD,","icon-film",!0,"",_.Left),e.AddRM_GPE(new G,"icon-grid"),e.AddRM_UrlTabOpen("多表头","/@/WF/views/Comm/MultiTitle.vue?DoType=Dict"),e.AddRM_DtlBatch("列表显示列",new Q,"FK_MapData","","","icon-drop","&FK_MapData=@No&ExtModel=SearchCol"),e.AddGroupMethod("查询条件"),e.AddRM_GPE(new P,"icon-drop"),e.AddRM_DtlSearch("外键枚举查询条件",new H,V.FrmID,"","","","icon-drop",!0),e.AddRM_GPE(new E,"icon-drop"),e.AddGroupMethod("表格内容"),e.AddRM_GPE(new N,"icon-drop"),e.AddGroupMethod("编程-翻译中"),e.AddRM_DtlSearch("事件",new I,y.RefPKVal,"","",y.ShowAttrs,"icon-energy"),e.AddGroupMethod("数据权限"),e.AddRM_DtlSearch("列表权限",new d,"FrmID","","","","icon-settings",!1,"&DBRole=DBList"),e.AddRM_DtlSearch("新建-Button",new d,"FrmID","","","","icon-settings",!1,"&DBRole=RecNew"),e.AddRM_DtlSearch("删除-Button",new d,"FrmID","","","","icon-settings",!1,"&DBRole=RecDelete"),e.AddRM_DtlSearch("保存-Button",new d,"FrmID","","","","icon-settings",!1,"&DBRole=RecSave"),e.AddRM_DtlSearch("归档-Button",new d,"FrmID","","","","icon-settings",!1,"&DBRole=RecFiling"),e.AddRM_DtlSearch("导入-Button",new d,"FrmID","","","","icon-settings",!1,"&DBRole=EnsImp"),e.AddRM_DtlSearch("导出-Button",new d,"FrmID","","","","icon-settings",!1,"&DBRole=ExpExcel"),e.AddMapLoader(()=>{e.AddGroupMethod("大屏设计"),e.AddRM_UrlTabOpen("大屏设计","/src/CCFast/Views/RptWhiteEdit.vue?FrmID="+this.No+"&PageID=FrmDict"+this.No,"icon-film")}),this._enMap=e,this._enMap}Turn2FrmEntityNoName(){return m(this,null,function*(){const e=new O("BP.Sys.MapData",this.No);return e.setPK(this.No),yield e.RetrieveFromDBSources(),e.DoMethodReturnJSON("Turn2EntityNoName")})}CCFormAPI(){return"tabOpen@"+`
    #### 帮助
    -  ccform提供两个类的接口， 功能页面调用与
    #### 新建接口
    - 新建一实体记录的链接. 
    - /WF/Port.vue?DoWhat=NewFrmDictRec&FrmID=xxxx
    - 打开一实体记录的链接. 
    - /WF/Port.vue?DoWhat=OpenFrmDictRec&FrmID=xxxx&OID=xxxx
    `}}class oe extends k{get GetNewEntity(){return new M}constructor(){super()}}const Ce=Object.freeze(Object.defineProperty({__proto__:null,FrmDict:M,FrmDictAttr:S,FrmDicts:oe},Symbol.toStringTag,{value:"Module"}));class G extends F{constructor(){super("GPE_ListShowWay");s(this,"Desc0",`
  #### 经典列表模式
  - 展现方式，也称为数据的呈现方式。
  - 系统提供两种展现方式：经典列表模式与树干叶子模式。
  - **经典列表模式**：标准的表格列表展示，所有数据平铺显示。
  - **适用场景**：适用于普通的数据列表，无层级关系的数据展示。
  - **特点**：简单直观，适合大多数场景。
  `);s(this,"Desc1",`
  #### 树干叶子模式
  - 树形结构展示模式，支持分组和层级关系的数据展示。
  - **字段选择**：请选择列表字段，只有外键或者枚举、外部数据源字段才能出现在列表中。
  - **展现效果**：数据以树形结构展示，父节点（树干）和子节点（叶子）形成层级关系。
  #### 使用场景
  - 部门-人员关系：部门作为树干，人员作为叶子
  - 分类-产品关系：分类作为树干，产品作为叶子
  - 流程-节点关系：流程作为树干，节点作为叶子
  #### 配置说明
  - 选择作为树干的字段（通常是外键或枚举字段）
  - 系统会自动根据该字段的值进行分组展示
  #### 效果图
  ![输入图片说明](./resource/CCBill/SearchCond/ListShowWay.png "屏幕截图.png")
  `);this.PageTitle="展现方式"}Init(){this.entity=new M,this.KeyOfEn="ListShowWay",this.AddGroup("A","展现方式"),this.Blank("0","经典列表模式",this.Desc0);const t=A.SQLOfGpeListShowWay(this.PKVal);this.SelectItemsByList("1","树干叶子模式",this.Desc1,!1,t,"ListShowKey",""),this.Blank("2","级联模式(未解析)",this.Desc0)}AfterSave(t,a){if(t==a)return null}BtnClick(t,a,i){}}const Re=Object.freeze(Object.defineProperty({__proto__:null,GPE_ListShowWay:G},Symbol.toStringTag,{value:"Module"}));class z extends F{constructor(){super("GPE_BillCheckModel");s(this,"ByFlowNo",`  
  #### 帮助
  - 如果要绑定的流程为空，请按照要求设计流程，阅读<被启动的流程设计注意事项>
  - 使用流程审批单据, 列表上点新建按钮，就启动流程.
  #### 被启动的流程设计注意事项.
  1. 该流程每个节点都绑定当前单据,使用绑定表单库的表单.
  2. 设置流程业务数据存储表，与当前单据的存储表保持一致.
  3. 该流程单据编号生成规则与单据编号规则一致.
  #### 应用描述
  1. 操作员在列表上点新建，就创建流程,并启动流程, 这个时间单据的状态是BillState, CheckStart=3 开始审核状态.
  1. 如果发送下去: 该BillState状态 Checking =4 审批状态.
  1. 审批完毕后,就是归档状态.Over=100
  `);s(this,"SelfCheck",`  
  #### 帮助
  - 自定义审核: 是单据的创建人，自定义审核人的路径.
  - 自定义审核包含：自由模式、抢办模式、队列模式、协作模式四种类型.
  
  #### 1.自由模式
  - A起草单据:发送给B,B看到后可以有两种方式处理：1.发送给C, 2.可以执行归档. 归档以后该记录就不能在被编辑了.
  #### 2.抢办模式
  - A起草单据:发送给B,C,D,  BCD三人任意一个审批,就执行归档操作.
  #### 3.队列模式
  - A起草单据:发送给B,C,D,  BCD三人按照顺序进行审批.由最后一个人D进行归档操作.
  #### 4.协作模式
  - A起草单据:发送给B,C,D,  BCD三人同时可以进行审批.由最后一个人D审批完毕后,就执行归档操作.
  
  `);s(this,"Desc0",`  
  #### 帮助
  - 不审核，仅仅实现单据的增删改查,统计分析,登记所用.
  - 比如： 出门单，出库单，不需要审核.
  - 单据的状态: 0=空白，1=草稿，2=编辑中, 100=归档.
  `);s(this,"ByEmpNos",`
  #### 帮助
  - 按照设置人员账号的顺序进行审核.
  `);s(this,"BySQL",`
  #### 帮助
  - 按照SQL语句获得人员顺序进行审核.
  `);this.PageTitle="单据审核模式"}Init(){this.entity=new w,this.KeyOfEn="BillCheckModel",this.Btns=[{pageNo:"ByFlowNo",list:["设计流程"]}],this.AddGroup("A","简易模式"),this.Blank("None","不审核",this.Desc0),this.AddEntity("BySettingEmpNos","固定人员审核",new le,this.ByEmpNos,""),this.AddGroup("B","自定义审核"),this.AddEntity("SelfCheck1","自由模式",new C,this.SelfCheck,""),this.AddEntity("SelfCheck2","抢办模式",new C,this.SelfCheck,""),this.AddEntity("SelfCheck3","协作模式",new C,this.SelfCheck,""),this.AddEntity("SelfCheck4","队列模式",new C,this.SelfCheck,""),this.AddGroup("C","二开模式"),this.SingleTB("BySQL","按照SQL设置审核人员","BillCheckTag",this.BySQL,"请输入SQL表达式，返回No,Name两个列的人员集合.",Y.AppString),this.Blank("ByAPI","外部程序调用",this.SelfCheck),this.AddGroup("Z","流程模式"),this.SelectItemsByGroupList("ByFlowNo","绑定流程审核",this.ByFlowNo,!1,A.srcFlowSorts,A.srcFlows,"BillCheckTag")}BtnClick(t,a,i){return m(this,null,function*(){if(i=="设计流程"){const l=new w;if(l.No=this.RefPKVal,(yield l.RetrieveFromDBSources())==0)return new T(g.Error,"错误：没有查询到编号["+l.No+"]的表单。");if(l.BillCheckModel!="ByFlowNo"&&(l.BillCheckModel="ByFlowNo",yield l.Update()),l.BillCheckTag.includes(",")==!0){const h=R.UrlGPN("GPN_BillCheckEditFlow","&FrmID="+l.No);return new T(g.OpenUrlByDrawer30,h)}const c=new K;if(c.No=l.BillCheckTag,(yield c.RetrieveFromDBSources())==0){if(window.confirm("目前没有绑定流程编号，您想创建一个新流程吗?")==!1)return}else{c.SetValByKey("PTable",l.PTable),c.FrmUrl=l.No,c.BillNoFormat=l.BillNoFormat,c.IsCanStart=0,yield c.Update();const h=R.UrlFlowD(c.No);return new T(g.GoToUrl,h)}const D=new ee("BP.WF.HttpHandler.WF_Admin_CCBPMDesigner_FlowDevModel");D.AddPara("SortNo",""),D.AddPara("FlowName",l.Name),D.AddPara("FlowDevModel",te.RefOneFrmTree),D.AddPara("FrmUrl",l.No),D.AddPara("FrmPK",l.No);const p=yield D.DoMethodReturnString("FlowDevModel_Save");if(p==null||p==null)return new T(g.Error,"创建失败："+p);{re.success("该单据的审核流程已创建，模板编号为："+p);const h=new K;h.No=p,yield h.RetrieveFromDBSources(),h.SetValByKey("PTable",l.PTable),h.FrmUrl=l.No,h.BillNoFormat=l.BillNoFormat,h.IsCanStart=0,yield h.Update(),l.BillCheckModel="ByFlowNo",l.BillCheckTag=p,yield l.Update()}const J=R.UrlFlowD(p);return new T(g.GoToUrl,J)}})}AfterSave(t,a){return m(this,null,function*(){})}}const _e=Object.freeze(Object.defineProperty({__proto__:null,GPE_BillCheckModel:z},Symbol.toStringTag,{value:"Module"}));class r extends u{}s(r,"RefDict","RefDict"),s(r,"SortBy","SortBy");class w extends L{constructor(e){super("TS.CCBill.FrmBill"),e&&(this.No=e)}get HisUAC(){const e=new W;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new b("Sys_MapData","单据表单");e.GroupBarShowModel=1,e.AddGroupAttr("基本信息"),e.AddTBStringPK(o.No,null,"表单编号",!0,!0,1,100,20),e.SetHelperAlert(o.No,"也叫表单ID,系统唯一."),e.AddTBString(o.PTable,null,"存储表",!0,!1,0,100,20),e.SetHelperAlert(o.PTable,"存储的表名,如果您修改一个不存在的系统将会自动创建一个表."),e.AddTBString(o.Name,null,"表单名称",!0,!1,0,100,20),e.AddBoolean(o.IsLoadPriData,!1,"是否自动装载上一笔数据？",!0,!0,!0),e.AddGroupAttr("列表属性"),e.AddDDLSysEnum(u.RowOpenModel,3,"行记录打开模式",!0,!0,"RowOpenMode","@0=新窗口打开@1=在本窗口打开@2=弹出窗口打开,关闭后不刷新列表@3=弹出窗口打开,关闭后刷新列表");let t="@0=MyDictFrameWork.htm 单据与单据相关功能编辑器";t+="@1=MyBill单据编辑器",t+="@9=自定义URL",e.AddDDLSysEnum("SearchDictOpenType",0,"双击行打开内容",!0,!0,"SearchDictOpenType",t),e.AddBoolean("ShowNumIndex",!0,"是否显示数字索引?",!0,!0),e.AddTBString("UrlExt",null,"要打开的Url",!0,!1,0,300,60,!0),e.AddTBInt(u.PopHeight,500,"弹窗高度",!1,!1),e.AddTBInt(u.PopWidth,760,"弹窗宽度",!1,!1),e.AddDDLSysEnum(o.TableCol,0,"表单显示列数",!1,!1,"TableCol","@0=4列@1=6列"),e.AddTBString("SortFields",null,"指定在列表中显示排序的字段",!0,!1,0,100,20,!1),e.SetPopGroupList("SortFields",A.sqlGroupField("@No"),A.sqlFields("@No"),!0,"600px","500px","选择排序的字段","icon-people"),e.AddTBString(r.SortColumns,null,"排序字段",!0,!1,0,100,20,!1),e.AddDDLStringEnum(r.SortBy,"ASC","排序方式","@ASC=正序@DESC=倒序",!0),e.AddTBString(r.RowColorSet,null,"表格行颜色设置",!0,!1,0,100,20,!0),e.SetHelperAlert(r.RowColorSet,"按照指定字段存储的颜色设置表格行的背景色"),e.AddTBString("ForamtFunc",null,"字段格式化函数",!0,!1,0,200,60,!0);let a="对字段的显示使用函数进行处理";return a+=`	
 1. 配置格式: 字段名多个逗号分隔; 比如:  DealFlowEmps,LinkHref; `,a+=`	
 2. 函数写入到 src/DataUser/OverrideFiles/SearchBillExt.ts 的ForamtFunc方法中`,e.SetHelperAlert("ForamtFunc",a),e.AddGroupAttr("单据属性"),e.AddDDLSysEnum(o.FrmType,0,"表单类型",!0,!0,"BillFrmType","@0=经典表单@1=自由表单@10=章节表单@6=VSTO表单"),e.AddTBString(r.BillNoFormat,null,"单号规则",!0,!1,0,100,20,!0),e.SetHelperUrl("BillNoFormat","https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3953012&doc_id=31094"),e.AddDDLSysEnum("BillNoFormatTime",0,"生成时间",!0,!0,"BillNoFormatTime","@0=创建时@1=提交时"),e.AddTBString(r.TitleRole,null,"标题生成规则",!0,!1,0,100,20,!0),e.SetHelperUrl("TitleRole","https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3661872&doc_id=31094"),e.AddTBString(r.SortColumns,null,"排序字段",!0,!1,0,100,20,!0),e.AddTBString(r.FieldSet,null,"字段求和求平均设置",!0,!1,0,100,20,!0),e.AddTBString(r.RefDict,null,"单据关联的单据",!1,!0,0,190,20,!0),e.AddTBString(r.BtnRefBill,"关联单据","关联单据",!0,!1,0,50,20),e.AddDDLSysEnum(u.RefBillRole,0,"关联单据工作模式",!0,!0,"RefBillRole","@0=不启用@1=非必须选择关联单据@2=必须选择关联单据"),e.AddTBString(r.RefBill,null,"关联单据ID",!0,!1,0,100,20,!0),e.SetHelperAlert(r.RefBill,`请输入单据编号,多个单据编号用逗号分开.	
比如:Bill_Sale,Bill_QingJia`),e.AddTBString("BillCheckModel","None","审核模式",!1,!1,0,20,10,!0,null),e.AddTBString("BillCheckTag",null,"审核内容",!1,!1,0,300,10,!0,null),e.AddTBInt(o.Idx,100,"序号",!1,!1),e.AddTBAtParas(3e3),e.AddTBString(r.Tag0,null,"Tag0",!1,!1,0,500,20),e.AddTBString(r.Tag1,null,"Tag1",!1,!1,0,500,20),e.AddTBString(r.Tag2,null,"Tag2",!1,!1,0,500,20),e.AddTBInt(u.ShowColModel,0,"ShowColModel",!1,!1),e.AddTBString(r.ShowCols,null,"ShowCols",!1,!1,0,500,20),e.AddTBInt(u.IsSearchKey,0,"IsSearchKey",!1,!1),e.AddTBString("StringSearchKeys",null,"StringSearchKeys",!1,!1,0,200,20),e.AddTBString("StringSearchKeysT",null,"StringSearchKeysT",!1,!1,0,200,20),e.AddTBString("TBSearchKeyPlaceholder",null,"查询关键字",!1,!1,0,200,20),e.AddDDLSysEnum("ListDtlShowWay",1,"表格行展开",!0,!0,"ListDtlShowWay","@0=无@1=显示从表(平铺)@2=显示从表(Tab)@3=显示表单详情@4=显示从表联动控件"),e.SetHelperUrl("ListDtlShowWay","https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=14221366&doc_id=31094"),e.AddTBInt("DTSearchWay",0,"DTSearchWay",!1,!1),e.AddTBInt("DTShowWay",0,"DTShowWay",!1,!1),e.AddTBString("DTSearchKey",null,"DTSearchKey",!1,!1,0,100,20),e.AddTBInt("DDLShowWays",0,"DDLShowWays",!1,!1),e.AddTBInt("ListShowWayKey",0,"展现方式",!1,!1),e.AddTBString("RptSearchKeys",null,"RptSearchKeys",!1,!1,0,50,20),e.AddTBInt("HidenWay",0,"是否启用隐藏条件?",!1,!1),e.AddTBString("HidenField",null,"隐藏查询字段",!1,!1,0,150,20),e.AddTBInt("TableStyle",0,"表格内容展示类型",!1,!1),e.AddTBInt(o.FrmW,900,"FrmW",!1,!0),e.ParaFields=",HidenWay,IsSearchKey,StringSearchKeys,StringSearchKeysT,RptSearchKeys,DTSearchWay,DTSearchKey,DDLShowWays,TBSearchKeyPlaceholder,SortFields,SortFieldsT,",e.AddGroupMethod("单记录"),e.AddRM_PG(new U,"icon-energy"),e.AddRM_EnOnly("常规按钮","TS.CCBill.FrmDictBtn","@No","icon-star"),e.AddRM_GPE(new j,"icon-note"),e.AddRM_GPE(new z,"icon-check"),e.AddGroupMethod("列表"),e.AddRM_DtlSearch("工具栏",new x,v.FrmID,"","","Name,IsEnable,MethodModel,Icon,IsZD,","icon-film",!0,"",_.Left),e.AddRM_GPE(new G,"icon-grid"),e.AddRM_UrlTabOpen("多表头","/@/WF/views/Comm/MultiTitle.vue?DoType=Dict"),e.AddRM_DtlBatch("列表显示列",new Q,"FK_MapData","","","icon-drop","&FK_MapData=@No&ExtModel=SearchCol",_.Left,0,400,!0,!1),e.AddGroupMethod("查询条件"),e.AddRM_GPE(new P,"icon-calendar"),e.AddRM_DtlSearch("外键枚举查询条件",new H,V.FrmID,"","","","icon-drop",!0),e.AddRM_GPE(new E,"icon-calendar"),e.AddGroupMethod("数据&按钮权限"),e.AddRM_DtlSearch("列表权限",new d,"FrmID","","","","icon-list",!1,"&DBRole=DBList"),e.AddRM_DtlSearch("新建-Button",new d,"FrmID","","","","icon-plus",!1,"&DBRole=RecNew"),e.AddRM_DtlSearch("删除-Button",new d,"FrmID","","","","icon-close",!1,"&DBRole=RecDelete"),e.AddRM_DtlSearch("保存-Button",new d,"FrmID","","","","icon-trash",!1,"&DBRole=RecSave"),e.AddRM_DtlSearch("归档-Button",new d,"FrmID","","","","icon-settings",!1,"&DBRole=RecFiling"),e.AddRM_DtlSearch("提交审核-Button",new d,"FrmID","","","","icon-check",!1,"&DBRole=SubmitCheck"),e.AddRM_DtlSearch("导入-Button",new d,"FrmID","","","","icon-login",!1,"&DBRole=ImpExcel"),e.AddRM_DtlSearch("导出-Button",new d,"FrmID","","","","icon-logout",!1,"&DBRole=ExpExcel"),e.AddRM_DtlSearch("篡改-Button",new d,"FrmID","","","","icon-energy",!1,"&DBRole=RecJuggle"),e.AddGroupMethod("表格内容"),e.AddRM_GPE(new N,"icon-drop"),e.AddGroupMethod("编程"),e.AddRM_DtlSearch("事件",new I,y.RefPKVal,"","",y.ShowAttrs,"icon-energy"),e.AddRM_UrlLinkeWinOpen("外挂","https://docs.qq.com/doc/DRFBXYWlQZHV5Ymtl","icon-puzzle"),this._enMap=e,this._enMap}FrmBillTurn2FrmEntityNoName(){return m(this,null,function*(){const e=new O("BP.Sys.MapData",this.No);e.setPK(this.No),yield e.RetrieveFromDBSources();const t=e.DoMethodReturnJSON("FrmBillTurn2EntityNoName");return Promise.resolve(t)})}CCFormAPI(){return"tabOpen@"+`
    #### 帮助
    -  ccform提供两个类的接口， 功能页面调用与
    #### 新建接口
    - 新建一单据记录的链接. 
    - /WF/Port.vue?DoWhat=NewFrmBillRec&FrmID=xxxx
    - 打开一单据记录的链接. 
    - /WF/Port.vue?DoWhat=OpenFrmBillRec&FrmID=xxxx&OID=xxxx
    `}}class ae extends k{get GetNewEntity(){return new w}constructor(){super()}}const Ie=Object.freeze(Object.defineProperty({__proto__:null,FrmBill:w,FrmBillAttr:r,FrmBills:ae},Symbol.toStringTag,{value:"Module"}));export{M as F,E as G,w as a,r as b,S as c,N as d,P as e,G as f,we as g,Fe as h,Me as i,Ce as j,Re as k,_e as l,Ie as m};
