import{Wv as e,ch as t,xA as n}from"./mobile-app-B7PGQM-Z.js";var r=class extends e{constructor(){super(`GPE_EnumColorField`),this.PageTitle=`枚举字段颜色`}async Init(){this.entity=new t,this.KeyOfEn=`IsEnableEnumColor`,this.AddGroup(`A`,`枚举字段颜色设置`),this.Blank(`0`,`不启用`,this.Desc0),this.SelectItemsByList(`1`,`选择颜色枚举字段`,this.Desc1,!0,await this.GenerAttrs(),`EnumColorField`)}async GenerAttrs(){let e=(await n.GetEn(this.PKVal))._enMap.attrs.filter(e=>e.IsEnum==1).map(e=>({Name:e.Desc,No:e.Key}));return JSON.stringify(e)}AfterSave(e,t){}BtnClick(e,t,n){}Desc0=`
  #### 不启用颜色显示
  - 枚举字段按默认样式显示，不进行颜色区分。
  - 适用于不需要视觉区分的场景。
  `;Desc1=`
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
  `};export{r as GPE_EnumColorField};