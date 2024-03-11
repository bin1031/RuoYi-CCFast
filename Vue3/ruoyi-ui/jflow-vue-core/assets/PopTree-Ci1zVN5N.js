var p=Object.defineProperty;var i=(a,r,t)=>r in a?p(a,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[r]=t;var o=(a,r,t)=>(i(a,typeof r!="symbol"?r+"":r,t),t);import{UAC as l}from"./UAC-CJnUDkUl.js";import{Map as d}from"./Map-CLwG4W0y.js";import{EntityMyPK as s}from"./EntityMyPK-BnqUziEV.js";import{a as e}from"./MapExt-DHy7bX1T.js";import{SFDBSrc as n}from"./SFDBSrc-iKD5cDmp.js";import"./entry/index-BPOj_xeY-1710129341684.js";import"./vue-B0MSvQD-.js";import"./antd-VpienqVS.js";import"./Attrs-dcm49MEw.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-C5GXGwio.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-8n-EjYlj.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-pupUsr-v.js";import"./RefMethod-CMdZNb9i.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-CR_tcwpR.js";import"./EnMapExt-MUEw1q_z.js";import"./Entities-DavnJT3l.js";import"./MapAttr-BjRgq8GX.js";import"./Events-BFY56zvK.js";import"./SFTable-CcWQpMtW.js";import"./EntityNoName-EBlid65I.js";import"./BSEntity-BTZV6UXd.js";class C extends s{constructor(t){super("TS.MapExt.PopTree");o(this,"NoteSearchTip",` 
 
  #### 帮助


   - 显示在搜索文本框的背景文字，比如:
   - 请输入付款人名称,进行搜索。
   - 输入人员编号,名称，名称全拼,简拼关键字搜索。
   
   `);o(this,"NotTag1",` 
 
  #### 帮助
 
 
   - 点击关键字执行搜索返回的数据源，@Key是关键字,是搜索的关键字.
   - For URL:/DataUser/Handler.ashx?DoType=SearchEmps&Keyword=@Key
   - For SQL: SELECT No,Name FROM Port_Emp WHERE No like '%@Key%' OR Name like '%@Key%'
    
    `);o(this,"NotTag2",` 
 
  #### 帮助
 
 
   -设置一个可以返回json的数据源该数据源有No,Name,ParentNo三个约定的列.
   - For URL:/DataUser/Handler.ashx?DoType=ReqDepts
   - For SQL:SELECT No,Name, ParentNo FROM Port_Dept
     
    `);o(this,"NotDoc",` 
 
  #### 帮助
 
 
   - 支持ccbpm的表达式,比如:@WebUser.DeptNo , @FieldName @WebUser.OrgNo
    
    `);o(this,"NotTag",` 
 
  #### 帮助
 
 
   - 该选项可以为空,在右上角的列表里查询或点树树干的数据源出现的列表,需要用中文显示列头.
   - 例如: No=编号,Name=名称,Addr=地址,Tel=电话,Email=邮件

    `);o(this,"NotTag5",` 
 
  #### 帮助
 
   - 该选项可以为空,弹出框确定后执行的JS，可以直接写方法名或者方法. 

  `);t&&(this.MyPK=t)}get HisUAC(){const t=new l;return t.IsDelete=!1,t.IsUpdate=!0,t.IsInsert=!1,t}get EnMap(){const t=new d("Sys_MapExt","树干弹窗");return t.AddGroupAttr("数据来源"),t.AddMyPK(),t.AddTBString(e.FK_MapData,null,"表单ID",!1,!1,0,50,200),t.AddTBString(e.ExtModel,"Pop","模式(大类)",!1,!1,0,50,200),t.AddTBString(e.ExtType,null,"类型(小类)",!1,!1,0,50,200),t.AddDDLEntities(e.FK_DBSrc,"local","数据源",new n,!0,null,!1),t.AddTBString("SearchTip",null,"搜索提示",!0,!1,0,50,200,!0,this.NoteSearchTip),t.AddTBStringDoc(e.Tag2,null,"树干列表数据源 ",!0,!1,!0,this.NotTag2),t.AddTBString(e.Doc,null,"根目录树编号",!0,!1,0,50,200,!0,this.NotDoc),t.AddTBString(e.Tag,null,"列名中文对照",!0,!1,0,50,200,!0,this.NotTag),t.AddTBString(e.Tag5,null,"确定后执行的JS",!0,!1,0,50,200,!0,this.NotTag5),t.AddGroupAttr("外观"),t.AddRadioBtn("ShowModel",0,"展示方式",!0,!0,"ShowModel","@0=POP弹出窗@1=下拉搜索选择",null,!0),t.AddRadioBtn("PopSelectType",1,"选择类型",!0,!0,"PopSelectType","@0=单选@1=多选",null,!0),t.AddTBString("Title",null,"标题",!0,!1,0,50,200,!0),t.AddTBString("BtnLab","查找","查找按钮标签",!0,!1,0,50,200),t.AddTBInt(e.H,400,"弹窗高度",!0,!1),t.AddTBInt(e.W,500,"弹窗宽度",!0,!1),t.AddTBAtParas(4e3),t.ParaFields=",PopSelectType,Title,BtnLab,SearchTip,ShowModel,PopSelectType,",this._enMap=t,this._enMap}}export{C as PopTree};
