var s=Object.defineProperty;var p=(e,r,t)=>r in e?s(e,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[r]=t;var o=(e,r,t)=>(p(e,typeof r!="symbol"?r+"":r,t),t);import{UAC as a}from"./UAC-CtO-Z2jb.js";import{e as i,M as m}from"./Map-C1mETfYf.js";import{EntityMyPK as n}from"./EntityMyPK-CJBtjYGl.js";import"./entry/index-Dg1RUsML-1713602805609.js";import"./vue-D_JyjWda.js";import"./antd-CCCkxUT9.js";import"./Attrs-CcdPU7qp.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-FvxxhqPB.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-DLF_axCP.js";import"./EnMapExt-D6goHrh-.js";import"./EntityNoName-B1jB5WXN.js";import"./Entities-Cernt-Oe.js";import"./BSEntity-BTaLRCNS.js";import"./Events-D9tOL1Ad.js";class h extends n{constructor(t){super("TS.MapExt.GPERadioBtns");o(this,"JSDesc",` 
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
   `);t&&(this.MyPK=t)}get HisUAC(){const t=new a;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new m("Sys_MapExt","");return t.AddGroupAttr("未完成"),t.AddMyPK(),t.AddTBString(i.Tag1,null,"执行JS脚本(可以为空)",!0,!0,0,50,200,!0,this.JSDesc),t.AddTBString(i.Tag2,null,"Tip 提示信息(可以为空)",!0,!0,0,50,200,!0,this.DescDoc),this._enMap=t,this._enMap}}export{h as GPERadioBtns};
