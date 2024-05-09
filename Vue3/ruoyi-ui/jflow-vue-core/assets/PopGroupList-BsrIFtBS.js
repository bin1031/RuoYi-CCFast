var s=Object.defineProperty;var l=(a,r,e)=>r in a?s(a,r,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[r]=e;var o=(a,r,e)=>(l(a,typeof r!="symbol"?r+"":r,e),e);import{UAC as n}from"./UAC-BLq0l7mQ.js";import{e as t,S as d,M as p}from"./Map-DaJJGl-W.js";import{EntityMyPK as i}from"./EntityMyPK-CjrjYcEL.js";import"./entry/index-BSHCvnYS-1715227668914.js";import"./vue-BELWaG5H.js";import"./antd-CNeq-Lum.js";import"./Attrs-B3EJItRE.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-5-n6SgZE.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-BCt6vpgE.js";import"./EnMapExt-DiN_7kQJ.js";import"./EntityNoName-0NWMTgM7.js";import"./Entities-CcpKESzn.js";import"./BSEntity-BjZ0MsOq.js";import"./Events-D9tOL1Ad.js";class I extends i{constructor(e){super("TS.MapExt.PopGroupList");o(this,"DescTag1",` 
  ### 说明
  1. 设置一个可以返回json的数据源该数据源有No,Name,ParentNo三个约定的列. 
  1. SQL事例1: SELECT No,Name FROM Demo_BanJi
  1. SQL事例2: SELECT No,Name FROM Port_Dept
  1. Url事例: /DataUser/Handler.ashx?DoType=ReqDepts
   `);o(this,"DescTag2",` 
   ### 说明
   1. 设置一个可以返回json的数据源该数据源有No,Name, 关联外键列 三个约定的列.  
   1. 比如:Url事例: /DataUser/Handler.ashx?DoType=Demo_Students
   1. SQL事例: SELECT No,Name,FK_BanJi FROM Demo_Student
   1. SQL事例: SELECT No,Name,FK_Dept FROM Port_Emp
    `);o(this,"DescTag5",` 
 
  #### 帮助
   - 该选项可以为空,弹出框确定后执行的JS，可以直接写方法名或者方法. 
   `);e&&(this.MyPK=e)}get HisUAC(){const e=new n;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new p("Sys_MapExt","分组列表弹窗");return e.AddMyPK(),e.AddTBString(t.FK_MapData,null,"表单ID",!1,!1,0,50,200),e.AddTBString(t.ExtModel,"Pop","模式(大类)",!1,!1,0,50,200),e.AddTBString(t.ExtType,null,"类型(小类)",!1,!1,0,50,200),e.AddDDLEntities(t.FK_DBSrc,"local","数据源",new d,!0,null,!1),e.AddTBInt("ShowCol",3,"设置显示列数",!0,!1),e.AddTBString(t.Tag1,null,"分组数据源",!0,!1,0,50,200,!0,this.DescTag1),e.AddTBString(t.Tag2,null,"实体数据源 ",!0,!1,0,50,200,!0,this.DescTag2),e.AddTBString(t.Tag5,null,"确定后执行的JS",!0,!1,0,50,200,!0,this.DescTag5),e.AddGroupAttr("外观"),e.AddRadioBtn("ShowModel",0,"展示方式",!0,!1,"ShowModel","@0=POP弹出窗@1=下拉搜索选择",null,!0),e.AddRadioBtn("PopSelectType",1,"选择类型",!0,!0,"PopSelectType","@0=单选@1=多选",null,!0),e.AddTBString("Title",null,"标题",!0,!1,0,50,200,!0),e.AddTBString("BtnLab","查找","查找按钮标签",!0,!1,0,50,200),e.AddTBInt(t.H,400,"弹窗高度",!0,!1),e.AddTBInt(t.W,500,"弹窗宽度",!0,!1),e.AddBoolean("IsEnter",!1,"是否允许手工输入",!0,!0),e.AddTBAtParas(4e3),e.ParaFields=",ShowCol,IsEnter,Title,BtnLab,ShowModel,PopSelectType,",this._enMap=e,this._enMap}}export{I as PopGroupList};
