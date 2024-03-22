var p=Object.defineProperty;var i=(a,r,t)=>r in a?p(a,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[r]=t;var o=(a,r,t)=>(i(a,typeof r!="symbol"?r+"":r,t),t);import{UAC as l}from"./UAC-CQQW0w-B.js";import{Map as d}from"./Map-B3DQZdLL.js";import{EntityMyPK as s}from"./EntityMyPK-mZ7_lwI_.js";import{a as e}from"./MapExt-lF73L-GZ.js";import{SFDBSrc as n}from"./SFDBSrc-DogFmeGs.js";import"./entry/index-B8LV66Yq-1711106914228.js";import"./vue-DQhlw3Fp.js";import"./antd-bxgYqXvL.js";import"./Attrs-BA5LgYJz.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DAH1XG6G.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-BIkSBShB.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-DeGrIgTa.js";import"./RefMethod-pkK99_Sa.js";import"./Config-B_WBn3-T.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Cc8NRwXN.js";import"./EnMapExt-25wET449.js";import"./Entities-B_wY8bsy.js";import"./MapAttr-D95kUl-i.js";import"./Events-BFY56zvK.js";import"./SFTable-C-uGSGg9.js";import"./EntityNoName-BfU375Wb.js";import"./BSEntity-NhA5yziU.js";class I extends s{constructor(t){super("TS.MapExt.PopTreeEns");o(this,"NoteSearchTip",`
  #### 帮助
   - 显示在搜索文本框的背景文字，比如:
   - 请输入付款人名称,进行搜索.
   - 输入人员编号,名称，名称全拼,简拼关键字搜索
  `);o(this,"NoteTag1",`
  #### 帮助
   - 点击关键字执行搜索返回的数据源，@Key是关键字,是搜索的关键字.
   - For URL:/DataUser/Handler.ashx?DoType=SearchEmps&Keyword=@Key
   - For SQL: SELECT No,Name FROM Port_Emp WHERE No like '%@Key%' OR Name like '%@Key%'
  `);o(this,"NoteTag2",`
  #### 帮助
   - 设置一个可以返回json的数据源该数据源有No,Name,ParentNo三个约定的列.
   - For URL:/DataUser/Handler.ashx?DoType=ReqDepts
   - For SQL:SELECT No,Name, ParentNo FROM Port_Dept
  `);o(this,"NoteDoc",`
  #### 帮助
   - 支持ccbpm的表达式,比如:@WebUser.DeptNo , @FieldName ,@WebUser.OrgNo 
  `);o(this,"NoteTag3",`
  #### 帮助
   - 选择右边的树返回的详细信息列表数据源 ， @Key是关键字,是选择的树节点编号.
   - For URL:/DataUser/Handler.ashx?DoType=ReqEmpsByDeptNo&DeptNo=@Key
   - For SQL:SELECT No,Name FROM Port_Emp WHERE FK_Dept='@Key'
  `);o(this,"NoteTag",`
  #### 帮助
   - 该选项可以为空,在右上角的列表里查询或点树树干的数据源出现的列表,需要用中文显示列头.
   - 例如: No=编号,Name=名称,Addr=地址,Tel=电话,Email=邮件
  `);o(this,"NoteTag5",`
  #### 帮助
   - 该选项可以为空,弹出框确定后执行的JS，可以直接写方法名或者方法. 
  `);t&&(this.MyPK=t)}get HisUAC(){const t=new l;return t.IsUpdate=!0,t}get EnMap(){const t=new d("Sys_MapExt","树干叶子弹窗");return t.AddGroupAttr("数据来源"),t.AddMyPK(),t.AddTBString(e.FK_MapData,null,"表单ID",!1,!1,0,50,200),t.AddTBString(e.ExtModel,"Pop","模式(大类)",!1,!1,0,50,200),t.AddTBString(e.ExtType,null,"类型(小类)",!1,!1,0,50,200),t.AddDDLEntities(e.FK_DBSrc,"local","数据源",new n,!0,null,!1),t.AddTBString("SearchTip",null,"搜索提示",!0,!1,0,50,200,!0,this.NoteSearchTip),t.AddTBStringDoc(e.Tag1,null,"搜索数据源",!0,!1,!0,this.NoteTag1),t.AddTBStringDoc(e.Tag2,null,"左侧树列表数据源",!0,!1,!0,this.NoteTag2),t.AddTBString(e.Doc,null,"根节点树编号",!0,!1,0,50,200,!0,this.NotDoc),t.AddTBStringDoc(e.Tag3,null,"实体数据源",!0,!1,!0,this.NoteTag3),t.AddTBString(e.Tag,null,"数据列名与中文意思对照",!0,!1,0,50,200,!0,this.NoteTag),t.AddTBString(e.Tag5,null,"确定后执行的JS",!0,!1,0,50,200,!0,this.NoteTag5),t.AddGroupAttr("外观"),t.AddRadioBtn("ShowModel",0,"展示方式",!0,!1,"ShowModel","@0=POP弹出窗@1=下拉搜索选择",null,!0),t.AddRadioBtn("PopSelectType",1,"选择类型",!0,!0,"PopSelectType","@0=单选@1=多选",null,!0),t.AddTBString("Title",null,"标题",!0,!1,0,50,200,!0),t.AddTBString("BtnLab","查找","查找按钮标签",!0,!1,0,50,200),t.AddTBInt(e.H,400,"弹窗高度",!0,!1),t.AddTBInt(e.W,500,"弹窗宽度",!0,!1),t.AddTBAtParas(4e3),t.ParaFields=",Title,BtnLab,SearchTip,ShowModel,PopSelectType,",this._enMap=t,this._enMap}}export{I as PopTreeEns};
