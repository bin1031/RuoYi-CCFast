var p=Object.defineProperty;var s=(e,r,t)=>r in e?p(e,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[r]=t;var o=(e,r,t)=>(s(e,typeof r!="symbol"?r+"":r,t),t);import{UAC as m}from"./UAC-C7rnFDyS.js";import{e as i,M as a}from"./Map-DG7CJ33j.js";import{EntityMyPK as n}from"./EntityMyPK-BTNpWrZP.js";import"./entry/index-BPbEso6l-1713150479245.js";import"./vue-D_JyjWda.js";import"./antd-7b27jOKk.js";import"./Attrs-CcIn2p-a.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DrcXN9Uj.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-DOusMqy6.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-6XSs2Vfb.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D8AjsWgR.js";import"./EnMapExt-D0WXSP1-.js";import"./EntityNoName-C1d3eDmu.js";import"./Entities-CpY6kRvo.js";import"./BSEntity-tVmykP0k.js";import"./Events-D9tOL1Ad.js";class O extends n{constructor(t){super("TS.MapExt.GPERadioBtns");o(this,"JSDesc",` 
  #### 说明
  计算后要触发的脚本函数(比如:求和以后要激活的function)，该脚本要求写入到:DataUserJSLabMyFromID_Self.js
   `);o(this,"DescTag1",` 
   #### 说明
   - zhoupeng 补充
    `);o(this,"DescDoc",` 
  #### 说明
  - SQL格式为:
  - SELECT No,Name FROM Port_Emp WHERE PinYin LIKE '@Key%' OR No LIKE '%@Key%' OR Name LIKE '%@Key%' 
  - SELECT No,Name FROM CN_City WHERE PinYin LIKE '%@Key%' OR Name LIKE '%@Key%'
  - URL格式为:
  - /DataUser/Handler.ashx?xxx=sss 
  - 方法的格式为:
  - MyFunName
   `);t&&(this.MyPK=t)}get HisUAC(){const t=new m;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new a("Sys_MapExt","");return t.AddGroupAttr("未完成"),t.AddMyPK(),t.AddTBString(i.Tag1,null,"执行JS脚本(可以为空)",!0,!0,0,50,200,!0,this.JSDesc),t.AddTBString(i.Tag2,null,"Tip 提示信息(可以为空)",!0,!0,0,50,200,!0,this.DescDoc),this._enMap=t,this._enMap}}export{O as GPERadioBtns};
