var u=Object.defineProperty;var E=(r,e,t)=>e in r?u(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var m=(r,e,t)=>E(r,typeof e!="symbol"?e+"":e,t);var p=(r,e,t)=>new Promise((o,i)=>{var l=s=>{try{a(t.next(s))}catch(n){i(n)}},c=s=>{try{a(t.throw(s))}catch(n){i(n)}},a=s=>s.done?o(s.value):Promise.resolve(s.value).then(l,c);a((t=t.apply(r,e)).next())});import{aC as h}from"./entry/index-D1KiW6Ye-1772173619516.js";import{EnCfg as f}from"./EnCfg-DdAQihpK.js";import{PageBaseGroupEdit as g}from"./PageBaseGroupEdit-XA5NiGIs.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./GL_UIContralSetting-BrlX8eyI.js";import"./PageBaseGenerList-BdgZ5cNc.js";import"./FrmAttachment-BZKq_RtW.js";import"./AttrString-oxhu3Lq_.js";import"./AttrNum-Bjmv6xiR.js";import"./EnSearchCol-DIE2Nuhn.js";import"./MapExt-BqYiDMSK.js";import"./DBRole-B6JKZcY7.js";import"./Help-D0bDMZWg.js";class _ extends g{constructor(){super("GPE_EnumColorField");m(this,"Desc0",`
  #### 不启用颜色显示
  - 枚举字段按默认样式显示，不进行颜色区分。
  - 适用于不需要视觉区分的场景。
  `);m(this,"Desc1",`
  #### 启用颜色显示
  - 为枚举字段启用颜色显示功能，不同枚举值会以不同颜色显示。
  - **字段选择**：勾选一个或多个枚举类型字段作为颜色显示的目标。
  - **自动配色**：系统会自动为不同的枚举值分配不同的颜色。
  - **显示效果**：在实体列表页面，选中的枚举字段会以颜色标签的形式显示。
  #### 使用场景
  - 状态字段：待审核（黄色）、已通过（绿色）、已拒绝（红色）
  - 优先级字段：高（红色）、中（橙色）、低（绿色）
  - 类型字段：需要视觉区分的任何枚举字段
  #### 注意事项
  - 仅对枚举类型字段有效
  - 可以同时为多个枚举字段启用颜色显示
  - 颜色由系统自动分配，确保不同值有不同的颜色
  `);this.PageTitle="枚举字段颜色"}Init(){return p(this,null,function*(){this.entity=new f,this.KeyOfEn="IsEnableEnumColor",this.AddGroup("A","枚举字段颜色设置"),this.Blank("0","不启用",this.Desc0),this.SelectItemsByList("1","选择颜色枚举字段",this.Desc1,!0,yield this.GenerAttrs(),"EnumColorField")})}GenerAttrs(){return p(this,null,function*(){const o=(yield h.GetEn(this.PKVal))._enMap.attrs.filter(i=>i.IsEnum==!0).map(i=>({Name:i.Desc,No:i.Key}));return JSON.stringify(o)})}AfterSave(t,o){}BtnClick(t,o,i){}}export{_ as GPE_EnumColorField};
