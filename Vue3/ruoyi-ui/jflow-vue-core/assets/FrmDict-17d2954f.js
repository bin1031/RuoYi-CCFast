var P=Object.defineProperty;var K=(s,e,t)=>e in s?P(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var n=(s,e,t)=>(K(s,typeof e!="symbol"?e+"":e,t),t);var y=(s,e,t)=>new Promise((r,a)=>{var D=i=>{try{d(t.next(i))}catch(p){a(p)}},A=i=>{try{d(t.throw(i))}catch(p){a(p)}},d=i=>i.done?r(i.value):Promise.resolve(i.value).then(D,A);d((t=t.apply(s,e)).next())});import{bS as f,cK as b,gj as G,gk as g,aw as N,cU as W,as as R,cL as O,cW as L}from"./index-68beeb37.js";import{FrmAttr as c}from"./FrmAdm-7d8517ae.js";import{MapDataAttr as l}from"./MapData-cb0a3315.js";import{FrmBillAttr as h}from"./FrmBill-dba43189.js";import{ToolbarBtns as x,ToolbarBtnAttr as H}from"./ToolBarBtn-8fc1e0f8.js";import{SysEvents as U,SysEventAttr as m}from"./SysEvent-a3d35760.js";import{Collections as k,CollectionAttr as v}from"./Collection-f171cede.js";import{PG_Group2Method as V}from"./PG_Group2Method-7b34c320.js";import{PageBaseGroupEdit as u}from"./PageBaseGroupEdit-287607fe.js";import{SearchFKEnums as j,SearchFKEnumAttr as $}from"./SearchFKEnum-f6bf4d18.js";import{MapAttrs as z}from"./MapAttr-b9cf931d.js";class T extends u{constructor(){super("GPE_SearchDictShowCol");n(this,"Desc0",`
  #### 帮助
   - 显示所有的列.
   - 这些列是按照实体的Attr是否可见与顺序决定的.
`);n(this,"Desc1",`
  #### 帮助
  - 选择要显示的列.
  - 系统列出的是所有可以显示的列.
  `);this.PageTitle="显示列"}Init(){return y(this,null,function*(){this.entity=new S,this.KeyOfEn=o.ShowColModel,this.AddGroup("A","显示列"),this.Blank("0","所有的列",this.Desc0),this.SelectItemsByList("1","指定的选择列",this.Desc1,!0,yield this.GenerAttrs(),o.ShowCols)})}GenerAttrs(){return y(this,null,function*(){const t=new z;yield t.Retrieve("FK_MapData",this.PKVal);const r=t.filter(a=>!!a.UIVisible).map(a=>({Name:a.Name,No:a.KeyOfEn}));return JSON.stringify(r)})}AfterSave(t,r){if(t==r)throw new Error("Method not implemented.")}BtnClick(t,r,a){if(t==r||t===a)throw new Error("Method not implemented.")}}const oe=Object.freeze(Object.defineProperty({__proto__:null,GPE_SearchDictShowCol:T},Symbol.toStringTag,{value:"Module"}));class C extends u{constructor(){super("GPE_SearchKey");n(this,"Desc0",`
  #### 帮助
  - 关键字查询是接受用户输入一个关键字，在整个报表的显示列中使用like查询(外键、枚举、数值类型的除外)
  - 关键字搜索提示, 默认为:请输入关键字...
  #### 效果图
  ![输入图片说明](/src/CCFast/CCBill/SearchCond/Img/SearchKey.png "屏幕截图.png")  
 `);n(this,"Desc1",`
  #### 帮助
  - 选择特定字段，在报表中根据 like 模糊查询
  #### 配置图
  ![输入图片说明](/src/CCFast/CCBill/SearchCond/Img/StringSearchKeysetting.png "屏幕截图.png")  
  #### 效果图
  ![输入图片说明](/src/CCFast/CCBill/SearchCond/Img/StringSearchKey.png "屏幕截图.png")  
  `);this.PageTitle="关键字查询"}AfterSave(t,r){if(t==r)return null}BtnClick(t,r,a){}Init(){this.entity=new S,this.KeyOfEn="IsSearchKey",this.AddGroup("A","关键字查询"),this.SingleTB("0","全部关键字查询","TBSearchKeyPlaceholder",this.Desc0,"输入提示",f.AppString);const t=`SELECT KeyOfEn as No,Name FROM Sys_MapAttr 
    WHERE FK_MapData='${this.PKVal}' AND UIVisible=1 
     AND MyDataType=1 AND UIContralType=0`;this.SelectItemsByList("1","特定关键字查询",this.Desc1,!0,t,"StringSearchKeys","")}}const ie=Object.freeze(Object.defineProperty({__proto__:null,GPE_SearchKey:C},Symbol.toStringTag,{value:"Module"}));class B extends u{constructor(){super("GPE_DTSearchWay");n(this,"Desc0",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期字段值 进行查询。
  
  #### 效果图
  ![输入图片说明](/src/CCFast/CCBill/SearchCond/Img/SearchKeyData.png "屏幕截图.png")  
 `);n(this,"Desc1",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期时间值 进行查询。
  `);this.PageTitle="日期查询"}AfterSave(t,r){if(t==r)return null}BtnClick(t,r,a){}Init(){this.entity=new S,this.KeyOfEn="DTSearchWay",this.AddGroup("A","日期查询"),this.Blank("0","不启用",this.Desc0);const t=`SELECT KeyOfEn as No,Name FROM Sys_MapAttr 
    WHERE FK_MapData='${this.PKVal}' AND UIVisible=1 
     AND (MyDataType=6 or MyDataType=7)  AND UIContralType=0 `;this.SelectItemsByList("1","按日期查询",this.Desc0,!0,t,"DTSearchKey",""),this.SelectItemsByList("2","按日期时间查询",this.Desc1,!0,t,"DTSearchKey","")}}const de=Object.freeze(Object.defineProperty({__proto__:null,GPE_DTSearchWay:B},Symbol.toStringTag,{value:"Module"}));class E extends u{constructor(){super("GPE_DTShowWay");n(this,"Desc0",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期字段值 进行查询。
  
  #### 效果图
  ![输入图片说明](/src/CCFast/CCBill/SearchCond/Img/SearchKeyData.png "屏幕截图.png")  
 `);n(this,"Desc1",`
  #### 帮助
  - 按照选择的日期型字段进行查询。
  - 在报表中根据 like 日期时间值 进行查询。
  `);this.PageTitle="日期展示方式"}AfterSave(t,r){if(t==r)return null}BtnClick(t,r,a){}Init(){this.entity=new S,this.KeyOfEn="DTShowWay",this.AddGroup("A","日期查询格式"),this.Blank("0","字段方式（日期从，到）",this.Desc0),this.Blank("1","日期Tab页（月份、季度、年度）",this.Desc0),this.Blank("2","日期Tab页（月份、季度、年度、自定义）(未解析)",this.Desc0)}}const ce=Object.freeze(Object.defineProperty({__proto__:null,GPE_DTShowWay:E},Symbol.toStringTag,{value:"Module"}));class _ extends u{constructor(){super("GPE_SearchHiden");n(this,"Desc0",`
  #### 帮助
  - 隐藏字段查询条件:即是利用隐藏字段的查询条件对表单数据进行过滤。
  - 显示出符合条件的数据列表。
  - 不启用：不启用隐藏字段查询。
  
  #### 效果图
  ![输入图片说明](/src/CCFast/CCBill/SearchCond/Img/SearchHiden.png "屏幕截图.png") 
 `);n(this,"Desc1",`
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
  ![输入图片说明](/src/CCFast/CCBill/SearchCond/Img/SearchHidenSetting.png "屏幕截图.png")  
  #### 效果图
  ![输入图片说明](/src/CCFast/CCBill/SearchCond/Img/SearchHiden.png "屏幕截图.png")  
  `);this.PageTitle="隐藏查询条件"}AfterSave(t,r){if(t==r)return null}BtnClick(t,r,a){}Init(){this.entity=new S,this.KeyOfEn="HidenWay",this.AddGroup("A","隐藏查询条件"),this.Blank("0","不启用",this.Desc0),this.SingleTB("1","启用隐藏字段查询条件.","HidenField",this.Desc1,"输入隐藏查询条件",f.AppString)}}const Se=Object.freeze(Object.defineProperty({__proto__:null,GPE_SearchHiden:_},Symbol.toStringTag,{value:"Module"}));class M extends u{constructor(){super("GPE_ListShowWay");n(this,"Desc0",`
  #### 帮助
  - 展现方式,也称为数据的呈现方式.
  - 系统提供两种展现方式，经典列表模式与树干叶子模式.
  - 
 `);n(this,"Desc1",`
  #### 帮助
  - 请选择列表字段, 只有外键或者枚举，外部数据源字段才能出现在列表中.
  `);this.PageTitle="展现方式"}AfterSave(t,r){if(t==r)return null}BtnClick(t,r,a){}Init(){this.entity=new S,this.KeyOfEn="DDLShowWays",this.AddGroup("A","展现方式"),this.Blank("0","经典列表模式",this.Desc0);const t=`SELECT KeyOfEn as No,Name FROM Sys_MapAttr 
    WHERE FK_MapData='${this.PKVal}' AND UIVisible=1 
     AND  UIContralType=1`;this.SelectItemsByList("1","树干叶子模式",this.Desc1,!1,t,"ListShowWayKey",""),this.Blank("2","级联模式(未解析)",this.Desc0)}}const he=Object.freeze(Object.defineProperty({__proto__:null,GPE_ListShowWay:M},Symbol.toStringTag,{value:"Module"}));class o extends c{}n(o,"WZ","WZ");class S extends b{constructor(e){super("TS.CCBill.FrmDict"),e&&(this.No=e)}get HisUAC(){const e=new R;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new O("Sys_MapData","实体表单");e.GroupBarShowModel=1,e.AddGroupAttr("基本信息"),e.AddTBStringPK(l.No,null,"表单编号",!0,!0,1,190,20),e.SetHelperAlert(l.No,"也叫表单ID,系统唯一."),e.AddDDLSysEnum(l.FrmType,0,"表单类型",!0,!0,"BillFrmType","@0=傻瓜表单@1=自由表单@8=开发者表单"),e.AddTBString(l.PTable,null,"存储表",!0,!1,0,500,20,!0),e.SetHelperAlert(l.PTable,"存储的表名,如果您修改一个不存在的系统将会自动创建一个表."),e.AddTBString(l.Name,null,"表单名称",!0,!1,0,200,20,!0),e.AddGroupAttr("外观"),e.AddDDLSysEnum(c.RowOpenModel,2,"行记录打开模式",!0,!0,"RowOpenMode","@0=新窗口打开@1=在本窗口打开@2=弹出窗口打开,关闭后不刷新列表@3=弹出窗口打开,关闭后刷新列表");let t="@0=MyDictFrameWork.htm 实体与实体相关功能编辑器";t+="@1=MyDict.htm 实体编辑器",t+="@2=MyBill.htm 单据编辑器",t+="@9=自定义URL",e.AddDDLSysEnum("SearchDictOpenType",0,"双击行打开内容",!0,!0,"SearchDictOpenType",t),e.AddBoolean("IsSelectMore",!0,"是否下拉查询条件多选?",!0,!0),e.AddTBString("UrlExt",null,"要打开的Url",!0,!1,0,500,60,!0),e.AddTBInt(c.PopHeight,500,"弹窗高度",!0,!1),e.AddTBInt(c.PopWidth,760,"弹窗宽度",!0,!1),e.AddDDLSysEnum(l.TableCol,0,"表单显示列数",!0,!0,"TableCol","@0=4列@1=6列@2=上下模式3列"),e.AddDDLSysEnum(c.EntityEditModel,0,"编辑模式",!0,!0,c.EntityEditModel,"@0=表格@1=行编辑"),e.SetHelperAlert(c.EntityEditModel,"用什么方式打开实体列表进行编辑0=只读查询模式SearchDict.htm,1=行编辑模式SearchEditer.htm"),e.AddGroupAttr("实体表单"),e.AddDDLSysEnum(o.EntityType,0,"业务类型",!0,!1,o.EntityType,"@0=独立表单@1=单据@2=编号名称实体@3=树结构实体"),e.SetHelperAlert(o.EntityType,"该实体的类型,@0=单据@1=编号名称实体@2=树结构实体."),e.AddTBString(o.BillNoFormat,null,"实体编号规则",!0,!1,0,100,20,!0),e.SetHelperAlert(o.BillNoFormat,`	
实体编号规则: 	
 2标识:01,02,03等, 3标识:001,002,003,等..`),e.AddTBString(h.SortColumns,null,"排序字段",!0,!1,0,100,20,!0),e.AddTBString(h.ColorSet,null,"表格列颜色设置",!0,!1,0,100,20,!0);let r="对字段的颜色处理";r+=`	
 @Age:From=0,To=18,Color=green;From=19,To=30,Color=red`,e.SetHelperAlert(h.ColorSet,r),e.AddTBString(h.RowColorSet,null,"表格行颜色设置",!0,!1,0,100,20,!0),e.SetHelperAlert(h.RowColorSet,"按照指定字段存储的颜色设置表格行的背景色"),e.AddTBString(h.FieldSet,null,"字段求和求平均设置",!0,!1,0,100,20,!0),e.AddTBString("ForamtFunc",null,"字段格式化函数",!0,!1,0,200,60,!0);let a="对字段的显示使用函数进行处理";a+=`	
 1. 对于字段内容需要处理后在输出出来.`,a+=`	
 2. 比如：原字段内容 @zhangsa,张三@lisi,李四 显示的内容为 张三,李四`,a+=`	
 3. 配置格式: 字段名@函数名; 比如:  FlowEmps@DealFlowEmps; `,a+=`	
 4. 函数写入到 /DataUser/JSLibData/SearchSelf.js`,e.SetHelperAlert("ForamtFunc",a),e.AddGroupAttr("设计者信息"),e.AddTBString(l.Designer,null,"设计者",!0,!1,0,500,20),e.AddTBString(l.DesignerContact,null,"联系方式",!0,!1,0,500,20),e.AddTBString(l.DesignerUnit,null,"单位",!0,!1,0,500,20,!0),e.AddTBString(l.GUID,null,"GUID",!0,!0,0,128,20,!1),e.AddTBString(l.Ver,null,"版本号",!0,!0,0,30,20),e.AddTBStringDoc(l.Note,null,"备注",!0,!1,!0),e.AddTBInt(l.Idx,100,"序号",!1,!1),e.AddTBAtParas(3e3),e.AddTBString(o.Tag0,null,"Tag0",!1,!1,0,500,20),e.AddTBString(o.Tag1,null,"Tag1",!1,!1,0,4e3,20),e.AddTBString(o.Tag2,null,"Tag2",!1,!1,0,500,20),e.AddTBInt(c.ShowColModel,0,"ShowColModel",!1,!1),e.AddTBString(o.ShowCols,null,"ShowCols",!1,!1,0,500,20),e.AddTBInt(c.IsSearchKey,0,"IsSearchKey",!1,!1),e.AddTBString("StringSearchKeys",null,"StringSearchKeys",!1,!1,0,500,20),e.AddTBString("TBSearchKeyPlaceholder",null,"查询关键字",!1,!1,0,500,20),e.AddTBInt("DTSearchWay",0,"DTSearchWay",!1,!1),e.AddTBInt("DTShowWay",0,"DTShowWay",!1,!1),e.AddTBString("DTSearchKey",null,"DTSearchKey",!1,!1,0,500,20),e.AddTBInt("DDLShowWays",0,"DDLShowWays",!1,!1),e.AddTBInt("ListShowWayKey",0,"展现方式",!1,!1),e.AddTBString("RptSearchKeys",null,"RptSearchKeys",!1,!1,0,500,20),e.AddTBInt("HidenWay",0,"是否启用隐藏条件?",!1,!1),e.AddTBString("HidenField",null,"隐藏查询字段",!1,!1,0,500,20),e.ParaFields="HidenWay,HidenField,IsSearchKey,StringSearchKeys,RptSearchKeys,DTSearchWay,DTSearchKey,DDLShowWays,TBSearchKeyPlaceholder,",e.AddGroupMethod("实体"),e.AddRM_PG(new V,"icon-drop");const D="BtnID,Icon,BtnLab,IsEnable";e.AddRM_DtlSearch("按钮权限",new x,H.FrmID,"","",D,"icon-social-youtube",!0,"&OrderBy=Idx");const A="Name,IsEnable,MethodModel,Icon,";e.AddGroupMethod("列表"),e.AddMapLoader(()=>y(this,null,function*(){const i=new G;yield i.Retrieve("FrmID",this.PTable);const p=i[0][g.FrmID],I=i[0][g.SystemNo],w=i[0].PKVal,F="/src/CCFast/CCBill/SearchDict.vue?FrmID="+p+"&PKVal="+w+"&SystemNo="+I;this._enMap.AddGroupMethod("列表"),this._enMap.AddRM_UrlTabOpen("列表视图",F)})),e.AddRM_DtlSearch("列表功能",new k,v.FrmID,"","",A,"icon-film",!0,"&OrderBy=Idx"),e.AddRM_GPE(new M,"icon-grid");const d=new L;return d.Title="多表头(未翻译)",d.ClassMethod="DoRptMTitle",d.RefMethodType=N.RightFrameOpen,d.Target="_blank",e.AddRefMethod(d),e.AddRM_GPE(new T),e.AddGroupMethod("查询条件"),e.AddRM_GPE(new C,"icon-drop"),e.AddRM_DtlSearch("外键枚举查询条件",new j,$.FrmID,"","","","icon-drop",!0),e.AddRM_GPE(new B,"icon-drop"),e.AddRM_GPE(new E,"icon-drop"),e.AddRM_GPE(new _,"icon-drop"),e.AddGroupMethod("编程"),e.AddRM_Func("调用接口","CCFormAPI","","icon-user"),e.AddRM_DtlSearch("表单事件",new U,m.RefPKVal,"","",m.ShowAttrs,"icon-energy"),this._enMap=e,this._enMap}CCFormAPI(){return`
    #### 帮助
    -  ccform提供两个类的接口， 功能页面调用与
    #### 新建接口
    - 新建一实体记录的链接. 
    - /WF/Port.vue?DoWhat=NewFrmDictRec&FrmID=xxxx
    - 打开一实体记录的链接. 
    - /WF/Port.vue?DoWhat=OpenFrmDictRec&FrmID=xxxx&OID=xxxx
    `}}class q extends W{get GetNewEntity(){return new S}constructor(){super()}}const ue=Object.freeze(Object.defineProperty({__proto__:null,FrmDict:S,FrmDictAttr:o,FrmDicts:q},Symbol.toStringTag,{value:"Module"}));export{S as F,oe as G,ie as a,de as b,ce as c,Se as d,he as e,ue as f};
