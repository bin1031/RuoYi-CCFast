var s=Object.defineProperty;var l=(o,r,t)=>r in o?s(o,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[r]=t;var a=(o,r,t)=>(l(o,typeof r!="symbol"?r+"":r,t),t);import{UAC as p}from"./UAC-DLBlKWjS.js";import{Map as i}from"./Map-BkyVcPMS.js";import{EntityMyPK as n}from"./EntityMyPK-D0wMUuTS.js";import{a as e}from"./MapExt-ID8szAKf.js";import{SFDBSrc as d}from"./SFDBSrc-CKRtQrV8.js";import"./entry/index-BvRMAq0p-1712492094059.js";import"./vue-D_JyjWda.js";import"./antd-DOCjsV4W.js";import"./Attrs-W9NDTQLV.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DpTs4Ny-.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-N-n8JtmH.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-DYBneIdb.js";import"./RefMethod-D-Xns3Pa.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Dka5PQlu.js";import"./EnMapExt-BT0shwX0.js";import"./Entities-4-e8iIgz.js";import"./MapAttr-6nat0CLV.js";import"./Events-D9tOL1Ad.js";import"./SFTable-CgYldYQk.js";import"./EntityNoName-C09S8NE-.js";import"./BSEntity-Bv1K2Onq.js";class Q extends n{constructor(t){super("TS.MapExt.PopGroupList");a(this,"DescTag1",` 
  ### 说明
  1. 设置一个可以返回json的数据源该数据源有No,Name,ParentNo三个约定的列. 
  1. SQL事例1: SELECT No,Name FROM Demo_BanJi
  1. SQL事例2: SELECT No,Name FROM Port_Dept
  1. Url事例: /DataUser/Handler.ashx?DoType=ReqDepts
   `);a(this,"DescTag2",` 
   ### 说明
   1. 设置一个可以返回json的数据源该数据源有No,Name, 关联外键列 三个约定的列.  
   1. 比如:Url事例: /DataUser/Handler.ashx?DoType=Demo_Students
   1. SQL事例: SELECT No,Name,FK_BanJi FROM Demo_Student
   1. SQL事例: SELECT No,Name,FK_Dept FROM Port_Emp
    `);a(this,"DescTag5",` 
 
  #### 帮助
   - 该选项可以为空,弹出框确定后执行的JS，可以直接写方法名或者方法. 
   `);t&&(this.MyPK=t)}get HisUAC(){const t=new p;return t.IsDelete=!1,t.IsUpdate=!0,t.IsInsert=!1,t}get EnMap(){const t=new i("Sys_MapExt","分组列表弹窗");return t.AddMyPK(),t.AddTBString(e.FK_MapData,null,"表单ID",!1,!1,0,50,200),t.AddTBString(e.ExtModel,"Pop","模式(大类)",!1,!1,0,50,200),t.AddTBString(e.ExtType,null,"类型(小类)",!1,!1,0,50,200),t.AddDDLEntities(e.FK_DBSrc,"local","数据源",new d,!0,null,!1),t.AddTBInt("ShowCol",3,"设置显示列数",!0,!1),t.AddTBString(e.Tag1,null,"分组数据源",!0,!1,0,50,200,!0,this.DescTag1),t.AddTBString(e.Tag2,null,"实体数据源 ",!0,!1,0,50,200,!0,this.DescTag2),t.AddTBString(e.Tag5,null,"确定后执行的JS",!0,!1,0,50,200,!0,this.DescTag5),t.AddGroupAttr("外观"),t.AddRadioBtn("ShowModel",0,"展示方式",!0,!1,"ShowModel","@0=POP弹出窗@1=下拉搜索选择",null,!0),t.AddRadioBtn("PopSelectType",1,"选择类型",!0,!0,"PopSelectType","@0=单选@1=多选",null,!0),t.AddTBString("Title",null,"标题",!0,!1,0,50,200,!0),t.AddTBString("BtnLab","查找","查找按钮标签",!0,!1,0,50,200),t.AddTBInt(e.H,400,"弹窗高度",!0,!1),t.AddTBInt(e.W,500,"弹窗宽度",!0,!1),t.AddBoolean("IsEnter",!1,"是否允许手工输入",!0,!0),t.AddTBAtParas(4e3),t.ParaFields=",ShowCol,IsEnter,Title,BtnLab,ShowModel,PopSelectType,",this._enMap=t,this._enMap}}export{Q as PopGroupList};
