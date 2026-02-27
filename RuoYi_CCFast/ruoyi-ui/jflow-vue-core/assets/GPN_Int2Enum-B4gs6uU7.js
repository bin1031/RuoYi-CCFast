var m=Object.defineProperty;var G=(a,t,e)=>t in a?m(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var u=(a,t,e)=>G(a,typeof t!="symbol"?t+"":t,e);var o=(a,t,e)=>new Promise((p,n)=>{var l=r=>{try{s(e.next(r))}catch(i){n(i)}},c=r=>{try{s(e.throw(r))}catch(i){n(i)}},s=r=>r.done?p(r.value):Promise.resolve(r.value).then(l,c);s((e=e.apply(a,t)).next())});import{X as y,y as P,bj as d,G as N,k as I}from"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class R extends y{constructor(){super("GPN_Int2Enum");u(this,"Dict_Help",`
#### 选择枚举
- **功能说明**: 从枚举库中选择一个枚举，将当前字段转换为该枚举类型
- **操作步骤**:
  1. 从枚举列表中选择一个枚举
  2. 系统会自动将字段类型转换为枚举类型
  3. 字段会显示为下拉框，选项来自选择的枚举
- **注意事项**: 
  - 只能转换整数类型的字段
  - 字段的现有值必须与枚举值匹配
  - 转换后字段会显示为下拉框
`);this.PageTitle="转成枚举字段"}Init(){return o(this,null,function*(){this.AddGroup("A","转成枚举字段"),this.SelectItemsByList("Dict","选择枚举",this.Dict_Help,!1,P.srcEnums)})}GenerSorts(){return o(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,p,n,l,c){return o(this,null,function*(){const s=new d(this.RequestVal("PKVal"));return yield s.Retrieve(),s.LGType=1,s.UIContralType=1,s.UIBindKey=n,yield s.Update(),new N(I.CloseAndReload)})}}export{R as GPN_Int2Enum};
