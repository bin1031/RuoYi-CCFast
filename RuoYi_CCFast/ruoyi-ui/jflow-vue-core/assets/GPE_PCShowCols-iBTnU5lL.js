var o=Object.defineProperty;var r=(t,e,i)=>e in t?o(t,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):t[e]=i;var l=(t,e,i)=>r(t,typeof e!="symbol"?e+"":e,i);import{MapDtl as p,MapDtlAttr as s}from"./MapDtl-Cv0K0k9Z.js";import{PageBaseGroupEdit as m}from"./PageBaseGroupEdit-XA5NiGIs.js";import"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class E extends m{constructor(){super("GPE_PCShowCols");l(this,"Desc0",`
  #### 显示全部字段
  - 显示所有可见的字段，按照字段在从表中的顺序显示。
  - **特点**：自动显示所有可见字段，无需手动配置。
  - **适用场景**：需要显示所有字段的场景。
  #### 注意事项
  - 只显示可见字段（UIVisible为true的字段）
  - 显示顺序按照字段在从表中的顺序
  `);l(this,"Desc1",`
  #### 显示部分字段
  - 手动选择要显示的字段，多个字段用逗号分开。
  - **特点**：可以精确控制显示哪些字段，提高PC端列表可读性。
  - **适用场景**：只需要显示部分字段的场景。
  #### 使用说明
  - 多个字段用逗号分开
  - **示例**：\`File1,File2\`
  - 字段名必须是从表中存在的字段
  #### 格式示例
  - \`File1,File2\`：显示File1和File2两个字段
  - \`Name,Age,Email\`：显示Name、Age、Email三个字段
  #### 注意事项
  - 字段名必须正确，否则不会显示
  - 多个字段用逗号分隔，不要有空格
  - 字段显示顺序按照输入的顺序
  - 未输入的字段不会在PC端从表中显示
  `);this.PageTitle="字段展现模式"}Init(){this.entity=new p,this.KeyOfEn=s.EditModel,this.AddGroup("A","展示模式"),this.Blank("0","显示全部",this.Desc0),this.SingleTextArea("1","显示部分字段",s.ShowCols,"多个字段用逗号分开",this.Desc1)}BtnClick(i,a,h){}AfterSave(i,a){}}export{E as GPE_PCShowCols};
