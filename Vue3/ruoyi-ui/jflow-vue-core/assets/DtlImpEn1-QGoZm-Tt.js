var i=Object.defineProperty;var m=(r,e,t)=>e in r?i(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var a=(r,e,t)=>(m(r,typeof e!="symbol"?e+"":e,t),t);import{UAC as p}from"./UAC-VFI77870.js";import{e as o,h as E,M as n}from"./Map-CV7g1c7m.js";import{EntityMyPK as s}from"./EntityMyPK-CRo-VxAb.js";import"./entry/index-DYiKYbb9-1712995621163.js";import"./vue-D_JyjWda.js";import"./antd-BpIQzwDt.js";import"./Attrs-BJGdUTzy.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-Co6YmCWq.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-D34y_6Wk.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-BTQWhsy5.js";import"./Attr-DcpvuTNZ.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D_U-k6Wz.js";import"./EnMapExt-CZrMjlo3.js";import"./EntityNoName-BwMautX2.js";import"./Entities-Cvq59Y9g.js";import"./BSEntity-DPXERJ0s.js";import"./Events-D9tOL1Ad.js";class W extends s{constructor(t){super("TS.MapExt.DtlImpEn1");a(this,"NoteTag",` 
 
  #### 帮助
   - 该选项可以为空,在右上角的列表里查询或点树树干的数据源出现的列表,需要用中文显示列头..
   - 不为空时，设置几个字段则列表里面显示几个字段
   - 格式为:
   - 例如: No=编号,Name=名称,Addr=地址,Tel=电话,Email=邮件
   `);a(this,"NoteTag1",` 
  #### 帮助
   - 用户打开导入页面的初始化数据内容.
   - 比如: SELECT No as EmpNo, Name as EmpName, Tel, Email FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
  #### 注意
   - 返回的列名于从表字段的ID相同,就可以匹配填充.
    `);a(this,"NoteTag2",` 
  #### 帮助
   - 用户输入关键字点击查询按钮所执行结果返回的数据源.
   - 比如: SELECT No as EmpNo, Name as EmpName, Tel, Email FROM Port_Emp WHERE  Name LIKE '%@Key%' OR No LIKE '%@Key%'
  ##### 说明
  1. @Key 是文本框输入的参数.
  2. 返回的列名于从表的字段ID保持一致.

    `);a(this,"NoteTag3",` 
 
  #### 帮助
 
 
   - 比如For SQLServer: SELECT count(No) FROM Demo_Student WHERE (Name LIKE '%@Key%' OR
     No LIKE '%@Key%') AND FK_BanJi=@FK_BanJi ANND XB=@XB 
   - 比如For Oracle: SELECT count(No) FROM Demo_Student WHERE (Name LIKE '%@Key%' OR No
     LIKE '%@Key%') AND FK_BanJi=@FK_BanJi ANND XB=@XB 
   - 比如For MySQL: SELECT count(No) FROM Demo_Student WHERE (Name LIKE '%@Key%' OR No
     LIKE '%@Key%') AND FK_BanJi=@FK_BanJi ANND XB=@XB 
    `);t&&this.setPKVal(t)}get HisUAC(){const t=new p;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new n("Sys_MapExt","从表导入");return t.AddGroupAttr("数据来源"),t.AddMyPK(),t.AddDDLEntities(o.FK_DBSrc,"local","数据源",new E,!0,null,!1),t.AddTBStringDoc(o.Tag1,null,"初始化列表数据源",!0,!1,!0,this.NoteTag1),t.AddTBStringDoc(o.Tag2,null,"关键字查询数据源",!0,!1,!0,this.NoteTag2),t.AddTBString(o.Tag,null,"数据列名与中文意思对照",!0,!1,0,50,200,!0,this.NoteTag),t.AddGroupAttr("基本信息"),t.AddTBString("Title",null,"标题",!0,!1,0,50,200,!0),t.AddTBString("SearchTip",null,"搜索提示",!0,!1,0,50,200,!0,this.NoteSearchTip),t.AddTBInt(o.H,500,"弹窗高度",!0,!1),t.AddTBInt(o.W,800,"弹窗宽度",!0,!1),t.AddTBAtParas(4e3),t.ParaFields=",Title,SearchTip,",this._enMap=t,this._enMap}}export{W as DtlImpEn1};
