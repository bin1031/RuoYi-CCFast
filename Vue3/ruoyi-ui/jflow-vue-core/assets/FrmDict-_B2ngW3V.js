var U=Object.defineProperty;var k=(a,e,t)=>e in a?U(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var o=(a,e,t)=>(k(a,typeof e!="symbol"?e+"":e,t),t);var A=(a,e,t)=>new Promise((l,r)=>{var D=u=>{try{T(t.next(u))}catch(y){r(y)}},c=u=>{try{T(t.throw(u))}catch(y){r(y)}},T=u=>u.done?l(u.value):Promise.resolve(u.value).then(D,c);T((t=t.apply(a,e)).next())});import{EntityNoName as C,EntitiesNoName as F}from"./EntityNoName-B1jB5WXN.js";import{UAC as _}from"./UAC-CtO-Z2jb.js";import{g as I,d as v,M as R,R as V}from"./Map-C1mETfYf.js";import{FrmAttr as i}from"./FrmAdm-DFRDL6Gd.js";import{MapDataAttr as n}from"./MapData-Dv9wArmJ.js";import{SysEvents as E,SysEventAttr as p}from"./SysEvent-D2zI29Ud.js";import{Collections as P,CollectionAttr as G}from"./Collection-B0dJNrAU.js";import{PG_Group2Method as W}from"./PG_Group2Method-D3hqrr1V.js";import{PageBaseGroupEdit as h}from"./PageBaseGroupEdit-DjsqPrtQ.js";import{SearchFKEnums as K,SearchFKEnumAttr as b}from"./SearchFKEnum-4wS-7PsA.js";import{G as w,D as j}from"./entry/index-Dg1RUsML-1713602805609.js";import{DBRoles as f}from"./DBRole-BryJuOZ3.js";import{RecReadonlys as N}from"./RecReadonly-Cg-x0BJh.js";import{GPE_FrmType as O}from"./GPE_FrmType-Dhrso8za.js";import{SubTablePostion as z}from"./Config-DX-PNn_l.js";class m extends h{constructor(){super("GPE_SearchDictShowCol");o(this,"Desc0",`
  #### 帮助
   - 显示所有的列.
   - 这些列是按照实体的Attr是否可见与顺序决定的.
`);o(this,"Desc1",`
  #### 帮助
  - 选择要显示的列.
  - 系统列出的是所有可以显示的列.
  `);this.PageTitle="显示列"}Init(){return A(this,null,function*(){this.entity=new S,this.KeyOfEn=d.ShowColModel,this.AddGroup("A","显示列"),this.Blank("0","所有的列",this.Desc0),this.SelectItemsByList("1","指定的选择列",this.Desc1,!0,yield this.GenerAttrs(),d.ShowCols)})}GenerAttrs(){return A(this,null,function*(){const t=new I;yield t.Retrieve("FK_MapData",this.PKVal);const l=t.filter(r=>!!r.UIVisible).map(r=>({Name:r.Name,No:r.KeyOfEn}));return JSON.stringify(l)})}AfterSave(t,l){if(t==l)throw new Error("Method not implemented.")}BtnClick(t,l,r){if(t==l||t===r)throw new Error("Method not implemented.")}}const ue=Object.freeze(Object.defineProperty({__proto__:null,GPE_SearchDictShowCol:m},Symbol.toStringTag,{value:"Module"}));class g extends h{constructor(){super("GPE_DTSearchWay");o(this,"Desc0",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期字段值 进行查询。
  
  #### 效果图
  ![输入图片说明](/src/resource/CCBill/SearchCond/SearchKeyData.png "屏幕截图.png")  
 `);o(this,"Desc1",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期时间值 进行查询。
  `);this.PageTitle="日期查询"}AfterSave(t,l){if(t==l)return null}BtnClick(t,l,r){}Init(){this.entity=new S,this.KeyOfEn="DTSearchWay",this.AddGroup("A","日期查询"),this.Blank("0","不启用",this.Desc0);const t=`SELECT KeyOfEn as No,Name FROM Sys_MapAttr 
    WHERE FK_MapData='${this.PKVal}' AND UIVisible=1 
     AND (MyDataType=6 or MyDataType=7)  AND UIContralType=0 `;this.SelectItemsByList("1","按日期查询",this.Desc0,!0,t,"DTSearchKey",""),this.SelectItemsByList("2","按日期时间查询",this.Desc1,!0,t,"DTSearchKey","")}}const Se=Object.freeze(Object.defineProperty({__proto__:null,GPE_DTSearchWay:g},Symbol.toStringTag,{value:"Module"}));class B extends h{constructor(){super("GPE_ListShowWay");o(this,"Desc0",`
  #### 帮助
  - 展现方式,也称为数据的呈现方式.
  - 系统提供两种展现方式，经典列表模式与树干叶子模式.
  - 
 `);o(this,"Desc1",`
  #### 帮助
  - 请选择列表字段, 只有外键或者枚举，外部数据源字段才能出现在列表中.
  `);this.PageTitle="展现方式"}AfterSave(t,l){if(t==l)return null}BtnClick(t,l,r){}Init(){this.entity=new S,this.KeyOfEn="ListShowWay",this.AddGroup("A","展现方式"),this.Blank("0","经典列表模式",this.Desc0);const t=`SELECT KeyOfEn as No,Name FROM Sys_MapAttr 
    WHERE FK_MapData='${this.PKVal}' AND UIVisible=1 
     AND  UIContralType=1`;this.SelectItemsByList("1","树干叶子模式",this.Desc1,!1,t,"ListShowKey",""),this.Blank("2","级联模式(未解析)",this.Desc0)}}const he=Object.freeze(Object.defineProperty({__proto__:null,GPE_ListShowWay:B},Symbol.toStringTag,{value:"Module"}));class L extends h{constructor(){super("GPE_BillCheckModel");o(this,"Desc0",`  
  #### 帮助
  - 不审核，仅仅实现单据的增删改查,统计分析,登记所用.
  - 比如：低值易耗品领用登记.
  `);o(this,"Desc1",`
  #### 帮助
  - 使用内置审核,比如:
  `);o(this,"Desc2",`
  #### 帮助
  - 创建流程审核, 绑定审核流程.
  `);this.PageTitle="单据审核模式"}Init(){this.entity=new M,this.KeyOfEn="BillCheckModel",this.AddGroup("A","单据审核模式"),this.Blank("0","不审核",this.Desc0),this.Blank("1","内置单据审核",this.Desc1),this.SelectItemsByGroupList("2","绑定流程审核",this.Desc2,!1,w.srcFlowSorts,w.srcFlows,"BillCheckFlow","")}BtnClick(t,l,r){}AfterSave(t,l){}}const Ae=Object.freeze(Object.defineProperty({__proto__:null,GPE_BillCheckModel:L},Symbol.toStringTag,{value:"Module"}));class s extends i{}o(s,"RefDict","RefDict"),o(s,"SortBy","SortBy");class M extends C{constructor(e){super("TS.CCBill.FrmBill"),e&&(this.No=e)}get HisUAC(){const e=new _;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new R("Sys_MapData","单据表单");e.GroupBarShowModel=1,e.AddGroupAttr("基本信息"),e.AddTBStringPK(n.No,null,"表单编号",!0,!0,1,190,20),e.SetHelperAlert(n.No,"也叫表单ID,系统唯一."),e.AddTBString(n.PTable,null,"存储表",!0,!1,0,500,20,!0),e.SetHelperAlert(n.PTable,"存储的表名,如果您修改一个不存在的系统将会自动创建一个表."),e.AddTBString(n.Name,null,"表单名称",!0,!1,0,200,20,!0),e.AddGroupAttr("列表属性"),e.AddDDLSysEnum(i.RowOpenModel,2,"行记录打开模式",!0,!0,"RowOpenMode","@0=新窗口打开@1=在本窗口打开@2=弹出窗口打开,关闭后不刷新列表@3=弹出窗口打开,关闭后刷新列表");let t="@0=MyDictFrameWork.htm 单据与单据相关功能编辑器";t+="@1=MyDict.htm 单据编辑器",t+="@2=MyBill.htm 单据编辑器",t+="@9=自定义URL",e.AddDDLSysEnum("SearchDictOpenType",0,"双击行打开内容",!0,!0,"SearchDictOpenType",t),e.AddBoolean("IsSelectMore",!0,"是否下拉查询条件多选?",!0,!0),e.AddTBString("UrlExt",null,"要打开的Url",!0,!1,0,500,60,!0),e.AddTBInt(i.PopHeight,500,"弹窗高度",!0,!1),e.AddTBInt(i.PopWidth,760,"弹窗宽度",!0,!1),e.AddDDLSysEnum(n.TableCol,0,"表单显示列数",!1,!1,"TableCol","@0=4列@1=6列"),e.AddTBString(s.SortColumns,null,"排序字段",!0,!1,0,100,20,!1),e.AddDDLStringEnum(s.SortBy,"ASC","排序方式","@ASC=正序@DESC=倒序",!0),e.AddTBString(s.ColorSet,null,"表格列颜色设置",!0,!1,0,100,20,!0);let l="对字段的颜色处理";l+=`	
 @Age:From=0,To=18,Color=green;From=19,To=30,Color=red`,e.SetHelperAlert(s.ColorSet,l),e.AddTBString(s.RowColorSet,null,"表格行颜色设置",!0,!1,0,100,20,!0),e.SetHelperAlert(s.RowColorSet,"按照指定字段存储的颜色设置表格行的背景色"),e.AddTBString(s.FieldSet,null,"字段求和求平均设置",!0,!1,0,100,20,!0),e.AddTBString("ForamtFunc",null,"字段格式化函数",!0,!1,0,200,60,!0);let r="对字段的显示使用函数进行处理";r+=`	
 1. 对于字段内容需要处理后在输出出来.`,r+=`	
 2. 比如：原字段内容 @zhangsa,张三@lisi,李四 显示的内容为 张三,李四`,r+=`	
 3. 配置格式: 字段名@函数名; 比如:  FlowEmps@DealFlowEmps; `,r+=`	
 4. 函数写入到 /DataUser/JSLibData/SearchSelf.js`,e.SetHelperAlert("ForamtFunc",r),e.AddGroupAttr("单据属性"),e.AddDDLSysEnum(n.FrmType,0,"表单类型",!0,!0,"BillFrmType","@0=经典表单@1=自由表单@8=开发者表单@10=章节表单@6=VSTO表单"),e.AddTBString(s.BillNoFormat,null,"单号规则",!0,!1,0,100,20,!0),e.AddTBString(s.TitleRole,null,"标题生成规则",!0,!1,0,100,20,!0),e.AddTBString(s.SortColumns,null,"排序字段",!0,!1,0,100,20,!0),e.AddTBString(s.FieldSet,null,"字段求和求平均设置",!0,!1,0,100,20,!0),e.AddTBString(s.RefDict,null,"单据关联的单据",!1,!0,0,190,20,!0),e.AddTBString(s.BtnRefBill,"关联单据","关联单据",!0,!1,0,50,20),e.AddDDLSysEnum(i.RefBillRole,0,"关联单据工作模式",!0,!0,"RefBillRole","@0=不启用@1=非必须选择关联单据@2=必须选择关联单据"),e.AddTBString(s.RefBill,null,"关联单据ID",!0,!1,0,100,20,!0),e.SetHelperAlert(s.RefBill,`请输入单据编号,多个单据编号用逗号分开.	
比如:Bill_Sale,Bill_QingJia`),e.AddTBInt("BillCheckModel",0,"审核模式",!1,!1),e.AddTBString("BillCheckFlow",null,"审核流程",!1,!1,0,10,10,!0,null),e.AddGroupAttr("设计者信息"),e.AddTBString(n.Designer,null,"设计者",!0,!1,0,500,20),e.AddTBString(n.DesignerContact,null,"联系方式",!0,!1,0,500,20),e.AddTBString(n.DesignerUnit,null,"单位",!0,!1,0,500,20,!0),e.AddTBString(n.GUID,null,"GUID",!0,!0,0,128,20,!1),e.AddTBString(n.Ver,null,"版本号",!0,!0,0,30,20),e.AddTBStringDoc(n.Note,null,"备注",!0,!1,!0),e.AddTBInt(n.Idx,100,"序号",!1,!1),e.AddTBAtParas(3e3),e.AddTBString(s.Tag0,null,"Tag0",!1,!1,0,500,20),e.AddTBString(s.Tag1,null,"Tag1",!1,!1,0,4e3,20),e.AddTBString(s.Tag2,null,"Tag2",!1,!1,0,500,20),e.AddTBInt(i.ShowColModel,0,"ShowColModel",!1,!1),e.AddTBString(s.ShowCols,null,"ShowCols",!1,!1,0,500,20),e.AddTBInt(i.IsSearchKey,0,"IsSearchKey",!1,!1),e.AddTBString("StringSearchKeys",null,"StringSearchKeys",!1,!1,0,500,20),e.AddTBString("TBSearchKeyPlaceholder",null,"查询关键字",!1,!1,0,500,20),e.AddTBInt("DTSearchWay",0,"DTSearchWay",!1,!1),e.AddTBInt("DTShowWay",0,"DTShowWay",!1,!1),e.AddTBString("DTSearchKey",null,"DTSearchKey",!1,!1,0,500,20),e.AddTBInt("DDLShowWays",0,"DDLShowWays",!1,!1),e.AddTBInt("ListShowWayKey",0,"展现方式",!1,!1),e.AddTBString("RptSearchKeys",null,"RptSearchKeys",!1,!1,0,500,20),e.AddTBInt("HidenWay",0,"是否启用隐藏条件?",!1,!1),e.AddTBString("HidenField",null,"隐藏查询字段",!1,!1,0,500,20),e.ParaFields=",HidenWay,IsSearchKey,StringSearchKeys,RptSearchKeys,DTSearchWay,DTSearchKey,DDLShowWays,TBSearchKeyPlaceholder,",e.AddGroupMethod("单记录"),e.AddRM_PG(new W,"icon-drop"),e.AddRM_EnOnly("常规按钮","TS.CCBill.FrmDictBtn","@No","icon-drop"),e.AddRM_GPE(new O,"icon-note"),e.AddRM_GPE(new L,"icon-check");const D="Name,IsEnable,MethodModel,Icon,";e.AddGroupMethod("列表(查询)大屏"),e.AddMapLoader(()=>{e.AddGroupMethod("列表(查询)大屏"),e.AddRM_UrlTabOpen("大屏设计","/src/CCFast/Views/RptWhiteEdit.vue?FrmID="+this.No+"&PageID=FrmBill"+this.No)}),e.AddRM_DtlSearch("列表功能",new P,G.FrmID,"","",D,"icon-film",!0,"&OrderBy=Idx"),e.AddRM_GPE(new B,"icon-grid");const c=new V;return c.Title="多表头(未翻译)",c.ClassMethod="DoRptMTitle",c.RefMethodType=v.RightFrameOpen,c.Target="_blank",e.AddRefMethod(c),e.AddRM_GPE(new m),e.AddGroupMethod("查询条件"),e.AddRM_DtlSearch("外键枚举查询条件",new K,b.FrmID,"","","","icon-drop",!0),e.AddRM_GPE(new g,"icon-drop"),e.AddGroupMethod("编程-翻译中"),e.AddRM_Func("功能页面接口","CCFormAPI1","","icon-user"),e.AddRM_Func("JS接口","CCFormAPI2","","icon-user"),e.AddRM_Func("后台接口","CCFormAPI3","","icon-user"),e.AddRM_DtlSearch("表单事件",new E,p.RefPKVal,"","",p.ShowAttrs,"icon-energy"),e.AddGroupMethod("数据权限"),e.AddRM_DtlSearch("列表权限",new f,"FrmID","","","","icon-settings",!1,"&DBRole=DBList"),e.AddRM_DtlSearch("单记录只读",new N,"FrmID","","","","icon-settings",!1,"&DBRole=RecReadonly"),e.AddRM_DtlSearch("单记录删除",new f,"FrmID","","","","icon-settings",!1,"&DBRole=RecDelete"),this._enMap=e,this._enMap}CCFormAPI(){return"tabOpen@"+`
    #### 帮助
    -  ccform提供两个类的接口， 功能页面调用与
    #### 新建接口
    - 新建一单据记录的链接. 
    - /WF/Port.vue?DoWhat=NewFrmBillRec&FrmID=xxxx
    - 打开一单据记录的链接. 
    - /WF/Port.vue?DoWhat=OpenFrmBillRec&FrmID=xxxx&OID=xxxx
    `}}class $ extends F{get GetNewEntity(){return new M}constructor(){super()}}const fe=Object.freeze(Object.defineProperty({__proto__:null,FrmBill:M,FrmBillAttr:s,FrmBills:$},Symbol.toStringTag,{value:"Module"}));class x extends h{constructor(){super("GPE_SearchHiden");o(this,"Desc0",`
  #### 帮助
  - 隐藏字段查询条件:即是利用隐藏字段的查询条件对表单数据进行过滤。
  - 显示出符合条件的数据列表。
  - 不启用：不启用隐藏字段查询。
  
  #### 效果图
  ![输入图片说明](/src/resource/CCBill/SearchCond/SearchHiden.png "屏幕截图.png") 
 `);o(this,"Desc1",`
  #### 帮助
  - 利用隐藏字段条件，来过滤表单数据。查询出符合条件的数据。
  1.数据源类型按SQL查询：
  WFState=1 多个条件： WFState=1 AND Starter=_WebUser.No
  支持_+表达式变量.
  2.数据源类型按URL请求查询(仅支持Post请求的方式)：
  隐藏的条件可以增加 &UserNo=_WebUser.No&WFState=1
  3.数据源类型按存储过程请求查询：
  WFState=1 多个条件： Starter=_WebUser.No,WFState=1
  支持_+表达式变量
  #### 配置图
  ![输入图片说明](/src/resource/CCBill/SearchCond/SearchHidenSetting.png "屏幕截图.png")  
  #### 效果图
  ![输入图片说明](/src/resource/CCBill/SearchCond/SearchHiden.png "屏幕截图.png")  
  `);this.PageTitle="隐藏查询条件"}AfterSave(t,l){if(t==l)return null}BtnClick(t,l,r){}Init(){this.entity=new S,this.KeyOfEn="HidenWay",this.AddGroup("A","隐藏查询条件"),this.Blank("0","不启用",this.Desc0),this.SingleTB("1","启用隐藏字段查询条件.","HidenField",this.Desc1,"输入隐藏查询条件",j.AppString)}}const De=Object.freeze(Object.defineProperty({__proto__:null,GPE_SearchHiden:x},Symbol.toStringTag,{value:"Module"}));class H extends h{constructor(){super("GPE_SearchDictTreeModel");o(this,"Desc0",`
  #### 帮助
   - 显示所有的列.
   - 这些列是按照实体的Attr是否可见与顺序决定的.
`);o(this,"Desc1",`
  #### 帮助
  - 选择要显示的列.
  - 系统列出的是所有可以显示的列.
  `);this.PageTitle="树结构"}Init(){return A(this,null,function*(){this.entity=new S,this.KeyOfEn="ShowColTree",this.AddGroup("A","树结构显示"),this.Blank("0","不显示",this.Desc0),this.SelectItemsByList("1","显示指定的外键字段",this.Desc1,!0,yield this.GenerAttrs(),"ColTree")})}GenerAttrs(){return A(this,null,function*(){const t=new I;yield t.Retrieve("FK_MapData",this.PKVal,"UIContralType",1);const l=t.filter(r=>!!r.UIVisible).map(r=>({Name:r.Name,No:r.KeyOfEn}));return JSON.stringify(l)})}AfterSave(t,l){if(t==l)throw new Error("Method not implemented.")}BtnClick(t,l,r){if(t==l||t===r)throw new Error("Method not implemented.")}}const pe=Object.freeze(Object.defineProperty({__proto__:null,GPE_SearchDictTreeModel:H},Symbol.toStringTag,{value:"Module"}));class d extends i{}o(d,"WZ","WZ"),o(d,"SortBy","SortBy");class S extends C{constructor(e){super("TS.CCBill.FrmDict"),e&&(this.No=e)}get HisUAC(){const e=new _;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new R("Sys_MapData","实体表单");e.GroupBarShowModel=1,e.AddGroupAttr("基本信息"),e.AddTBStringPK(n.No,null,"表单编号",!0,!0,1,190,20),e.SetHelperAlert(n.No,"也叫表单ID,系统唯一."),e.AddDDLSysEnum(n.FrmType,0,"表单类型",!0,!0,"BillFrmType","@0=经典表单@1=自由表单@8=开发者表单@10=章节表单@6=VSTO表单"),e.AddTBString(n.PTable,null,"存储表",!0,!1,0,500,20,!0),e.SetHelperAlert(n.PTable,"存储的表名,如果您修改一个不存在的系统将会自动创建一个表."),e.AddTBString(n.Name,null,"表单名称",!0,!1,0,200,20,!0),e.AddGroupAttr("列表属性"),e.AddDDLSysEnum(i.RowOpenModel,2,"行记录打开模式",!0,!0,"RowOpenMode","@0=新窗口打开@1=在本窗口打开@2=弹出窗口打开,关闭后不刷新列表@3=弹出窗口打开,关闭后刷新列表");let t="@0=MyDictFrameWork.htm 实体与实体相关功能编辑器";t+="@1=MyDict.htm 实体编辑器",t+="@2=MyBill.htm 单据编辑器",t+="@9=自定义URL",e.AddDDLSysEnum("SearchDictOpenType",0,"双击行打开内容",!0,!0,"SearchDictOpenType",t),e.AddBoolean("IsSelectMore",!0,"是否下拉查询条件多选?",!0,!0),e.AddDDLSysEnum("ListDtlShowWay",0,"从表展现",!0,!0,"ListDtlShowWay","@0=不展现@1=展现"),e.AddTBString("UrlExt",null,"要打开的Url",!0,!1,0,500,60,!0),e.AddTBInt(i.PopHeight,500,"弹窗高度",!0,!1),e.AddTBInt(i.PopWidth,760,"弹窗宽度",!0,!1),e.AddDDLSysEnum(n.TableCol,0,"表单显示列数",!1,!1,"TableCol","@0=4列@1=6列"),e.AddTBString(s.SortColumns,null,"排序字段",!0,!1,0,100,20,!1),e.AddDDLStringEnum(s.SortBy,"ASC","排序方式","@ASC=正序@DESC=倒序",!0),e.AddTBString(s.ColorSet,null,"表格列颜色设置",!0,!1,0,100,20,!0);let l="对字段的颜色处理";l+=`	
 对于数值字段: @Age:From=0,To=18,Color=green;From=19,To=30,Color=red`,l+=`	
 对于枚举字段: @XB:From=0,To=0,Color=green;From=1,To=1,Color=red`,e.SetHelperAlert(s.ColorSet,l),e.AddTBString(s.RowColorSet,null,"表格行颜色设置",!0,!1,0,100,20,!0),e.SetHelperAlert(s.RowColorSet,"按照指定字段存储的颜色设置表格行的背景色,比如:MyField字段"),e.AddTBString(s.FieldSet,null,"字段求和求平均设置",!0,!1,0,100,20,!0),e.AddTBString("ForamtFunc",null,"字段格式化函数",!0,!1,0,200,60,!0);let r="对字段的显示使用函数进行处理";return r+=`	
 1. 对于字段内容需要处理后在输出出来.`,r+=`	
 2. 比如：原字段内容 @zhangsa,张三@lisi,李四 显示的内容为 张三,李四`,r+=`	
 3. 配置格式: 字段名@函数名; 比如:  FlowEmps@DealFlowEmps; `,r+=`	
 4. 函数写入到 /DataUser/JSLibData/SearchSelf.js`,e.SetHelperAlert("ForamtFunc",r),e.AddGroupAttr("实体表单"),e.AddDDLSysEnum(d.EntityType,0,"业务类型",!0,!1,d.EntityType,"@0=独立表单@1=单据@2=编号名称实体@3=树结构实体"),e.SetHelperAlert(d.EntityType,"该实体的类型,@0=单据@1=编号名称实体@2=树结构实体."),e.AddTBString(d.BillNoFormat,null,"实体编号规则",!0,!1,0,10,20,!0),e.SetHelperAlert(d.BillNoFormat,`	
实体编号规则: 	
 2标识:01,02,03等, 3标识:001,002,003,等..`),e.AddGroupAttr("设计者信息"),e.AddTBString(n.Designer,null,"设计者",!0,!1,0,500,20),e.AddTBString(n.DesignerContact,null,"联系方式",!0,!1,0,500,20),e.AddTBString(n.DesignerUnit,null,"单位",!0,!1,0,500,20,!0),e.AddTBString(n.GUID,null,"GUID",!0,!0,0,128,20,!1),e.AddTBString(n.Ver,null,"版本号",!0,!0,0,30,20),e.AddTBStringDoc(n.Note,null,"备注",!0,!1,!0),e.AddTBInt(n.Idx,100,"序号",!1,!1),e.AddTBAtParas(3e3),e.AddTBString(d.Tag0,null,"Tag0",!1,!1,0,500,20),e.AddTBString(d.Tag1,null,"Tag1",!1,!1,0,4e3,20),e.AddTBString(d.Tag2,null,"Tag2",!1,!1,0,500,20),e.AddTBInt(i.ShowColModel,0,"ShowColModel",!1,!1),e.AddTBString(d.ShowCols,null,"ShowCols",!1,!1,0,500,20),e.AddTBInt("ShowColTree",0,"是否树模式?",!1,!1),e.AddTBString("ColTree",null,"树字段",!1,!1,0,50,20),e.AddTBInt(i.IsSearchKey,0,"IsSearchKey",!1,!1),e.AddTBString("StringSearchKeys",null,"StringSearchKeys",!1,!1,0,500,20),e.AddTBString("TBSearchKeyPlaceholder",null,"查询关键字",!1,!1,0,500,20),e.AddTBInt("DTSearchWay",0,"DTSearchWay",!1,!1),e.AddTBInt("DTShowWay",0,"DTShowWay",!1,!1),e.AddTBString("DTSearchKey",null,"DTSearchKey",!1,!1,0,500,20),e.AddTBInt("DDLShowWays",0,"DDLShowWays",!1,!1),e.AddTBInt("ListShowWay",0,"列表展现",!1,!1),e.AddTBString("ListShowKey",null,"字段",!1,!1,0,50,20),e.AddTBString("RptSearchKeys",null,"RptSearchKeys",!1,!1,0,500,20),e.AddTBInt("HidenWay",0,"是否启用隐藏条件?",!1,!1),e.AddTBString("HidenField",null,"隐藏查询字段",!1,!1,0,500,20),e.ParaFields=",ShowColTree,ColTree,HidenWay,IsSearchKey,StringSearchKeys,RptSearchKeys,DTSearchWay,DTSearchKey,DDLShowWays,TBSearchKeyPlaceholder,",e.AddGroupMethod("单记录"),e.AddRM_PG(new W,"icon-drop"),e.AddRM_EnOnly("常规按钮","TS.CCBill.FrmDictBtn","@No","icon-drop"),e.AddRM_GPE(new O,"icon-note"),e.AddGroupMethod("列表(查询)"),e.AddRM_DtlSearch("列表功能",new P,G.FrmID,"","","Name,IsEnable,MethodModel,Icon,IsZD,","icon-film",!0,"",z.Left),e.AddRM_GPE(new B,"icon-grid"),e.AddRM_HelpDocs("多表头","","尚未翻译.","icon-drop"),e.AddRM_GPE(new m),e.AddRM_GPE(new H),e.AddGroupMethod("查询条件"),e.AddRM_DtlSearch("外键枚举查询条件",new K,b.FrmID,"","","","icon-drop",!0),e.AddRM_GPE(new g,"icon-drop"),e.AddRM_GPE(new x,"icon-drop"),e.AddGroupMethod("编程-翻译中"),e.AddRM_Func("功能页面接口","CCFormAPI1","","icon-user"),e.AddRM_Func("JS接口","CCFormAPI2","","icon-user"),e.AddRM_Func("后台接口","CCFormAPI3","","icon-user"),e.AddRM_DtlSearch("表单事件",new E,p.RefPKVal,"","",p.ShowAttrs,"icon-energy"),e.AddGroupMethod("数据权限"),e.AddRM_DtlSearch("列表权限",new f,"FrmID","","","","icon-settings",!1,"&DBRole=DBList"),e.AddRM_DtlSearch("单记录只读",new N,"FrmID","","","","icon-settings",!1,"&DBRole=RecReadonly"),e.AddRM_DtlSearch("单记录删除",new f,"FrmID","","","","icon-settings",!1,"&DBRole=RecDelete"),e.AddRM_DtlSearch("单记录归档",new f,"FrmID","","","","icon-settings",!1,"&DBRole=RecFiling"),e.AddMapLoader(()=>{e.AddGroupMethod("大屏设计"),e.AddRM_UrlTabOpen("大屏设计","/src/CCFast/Views/RptWhiteEdit.vue?FrmID="+this.No+"&PageID=FrmDict"+this.No,"icon-film")}),this._enMap=e,this._enMap}CCFormAPI(){return"tabOpen@"+`
    #### 帮助
    -  ccform提供两个类的接口， 功能页面调用与
    #### 新建接口
    - 新建一实体记录的链接. 
    - /WF/Port.vue?DoWhat=NewFrmDictRec&FrmID=xxxx
    - 打开一实体记录的链接. 
    - /WF/Port.vue?DoWhat=OpenFrmDictRec&FrmID=xxxx&OID=xxxx
    `}}class J extends F{get GetNewEntity(){return new S}constructor(){super()}}const Te=Object.freeze(Object.defineProperty({__proto__:null,FrmDict:S,FrmDictAttr:d,FrmDicts:J},Symbol.toStringTag,{value:"Module"}));export{S as F,ue as G,s as a,M as b,Se as c,he as d,Ae as e,fe as f,De as g,pe as h,Te as i};
