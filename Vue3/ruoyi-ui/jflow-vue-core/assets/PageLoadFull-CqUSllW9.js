var p=Object.defineProperty;var m=(o,r,t)=>r in o?p(o,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[r]=t;var e=(o,r,t)=>(m(o,typeof r!="symbol"?r+"":r,t),t);import{UAC as s}from"./UAC-CQQW0w-B.js";import{Map as a}from"./Map-B3DQZdLL.js";import{EntityMyPK as n}from"./EntityMyPK-mZ7_lwI_.js";import{a as i}from"./MapExt-lF73L-GZ.js";import{SFDBSrc as l}from"./SFDBSrc-DogFmeGs.js";import"./entry/index-B8LV66Yq-1711106914228.js";import"./vue-DQhlw3Fp.js";import"./antd-bxgYqXvL.js";import"./Attrs-BA5LgYJz.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DAH1XG6G.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-BIkSBShB.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-DeGrIgTa.js";import"./RefMethod-pkK99_Sa.js";import"./Config-B_WBn3-T.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Cc8NRwXN.js";import"./EnMapExt-25wET449.js";import"./Entities-B_wY8bsy.js";import"./MapAttr-D95kUl-i.js";import"./Events-BFY56zvK.js";import"./SFTable-C-uGSGg9.js";import"./EntityNoName-BfU375Wb.js";import"./BSEntity-NhA5yziU.js";class b extends n{constructor(t){super("TS.MapExt.PageLoadFull");e(this,"Desc0",`
  #### 执行内容
   - 首先要选择数据源,根据数据源填写执行内容.
   - 执行内容后返回的是数据源，对数据源要要求是一行一列数据.
  #### SQL格式
   - SQL填写帮助.
   - 必须返回一行数据的 SQL或者数据源.
   - 返回的列名要与字段名进行对应，如果匹配的不管控件类型系统就会自动赋值。
   - 实例： SELECT Name as MingCheng, Tel as DianHua, Email FROM WF_EMP WHERE No='@WebUser.No'
   - @WebUser.No 系统约定的标记。
   - @WorkID 替换流程中的数据
  #### URL格式
   - 必须返回一行数据的的json格式的数据源。
   - 返回的列名要与字段名进行对应，如果匹配的不管控件类型系统就会自动赋值。
   - 实例： /App/Handler.ashx?DoType=EmpFull&Key=@Key
   - @Key 就是指选择的主键. 是系统约定的标记。
  `);e(this,"Desc1",`
  #### 帮助
   - 该选项可以为空,弹出框确定后执行的JS，可以直接写方法名或者方法()。
   - 用户数据返回填充后，对数据的处理。
   `);t&&(this.MyPK=t)}get HisUAC(){const t=new s;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new a("Sys_MapExt","装载填充主表");return t.AddGroupAttr("填充主表"),t.AddMyPK(),t.AddDDLEntities(i.FK_DBSrc,"local","数据源",new l,!0,null,!1),t.AddTBStringDoc(i.Doc,null,"执行内容",!0,!1,!0,this.Desc0),t.AddTBStringDoc(i.Tag2,null,"确定后执行的JS",!0,!1,!0,this.Desc1),this._enMap=t,this._enMap}}export{b as PageLoadFull};
