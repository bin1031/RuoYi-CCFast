import{Sj as e,aM as t,kA as n,nM as r,xj as i}from"./mobile-app-B7PGQM-Z.js";var a=class extends e{constructor(){super(`GPN_Int2Enum`),this.PageTitle=`转成枚举字段`}async Init(){this.AddGroup(`A`,`转成枚举字段`),this.SelectItemsByList(`Dict`,`选择枚举`,this.Dict_Help,!1,r.srcEnums)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(e,r,a,o,s){let c=new n(this.RequestVal(`PKVal`));return await c.Retrieve(),c.LGType=1,c.UIContralType=1,c.UIBindKey=a,await c.Update(),new i(t.CloseAndReload)}Dict_Help=`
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
`};export{a as GPN_Int2Enum};