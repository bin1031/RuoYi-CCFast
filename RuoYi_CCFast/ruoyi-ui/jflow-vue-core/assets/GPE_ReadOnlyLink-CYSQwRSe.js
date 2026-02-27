var x=Object.defineProperty;var L=(e,i,t)=>i in e?x(e,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[i]=t;var o=(e,i,t)=>L(e,typeof i!="symbol"?i+"":i,t);var U=(e,i,t)=>new Promise((l,a)=>{var h=n=>{try{p(t.next(n))}catch(r){a(r)}},R=n=>{try{p(t.throw(n))}catch(r){a(r)}},p=n=>n.done?l(n.value):Promise.resolve(n.value).then(h,R);p((t=t.apply(e,i)).next())});import{M as m,a as s}from"./MapExt-BqYiDMSK.js";import{PageBaseGroupEdit as E}from"./PageBaseGroupEdit-XA5NiGIs.js";import{LinkAttr as d}from"./LinkAttr-Bq7OOVxs.js";import"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class I extends E{constructor(){super("GPE_ReadOnlyLink");o(this,"Desc0",`
  #### 禁用字段值链接
  - 不添加链接功能，字段值按普通方式显示。
  - 适用于不需要链接功能的场景。
  #### 字段值链接说明
  - **定义**：对输入的字段进行详尽的描述，文字特别多，就需要此功能。
  - **应用场景**：比如项目申报流程中，对项目的预期效益进行描述。
  - **功能**：点击字段值时，可以弹出帮助信息或打开URL页面。
  `);o(this,"HelpInfo",`
  #### 弹出帮助信息
  - 点击字段值时，弹出帮助信息窗口。
  - **输入格式**：请输入该字段的详细描述信息。
  - **格式支持**：支持Markdown语法，支持HTML。
  #### 使用场景
  - 字段说明：为字段添加详细的帮助信息
  - 项目描述：对项目进行详细描述
  - 任何需要显示详细信息的场景
  #### Markdown示例
  \`\`\`markdown
  # 项目预期效益
  
  ## 经济效益
  - 预计年收入：1000万元
  - 投资回报率：15%
  
  ## 社会效益
  - 提供就业岗位：50个
  - 促进当地经济发展
  \`\`\`
  #### HTML示例
  \`\`\`html
  <h2>项目预期效益</h2>
  <p>预计年收入：<strong>1000万元</strong></p>
  <p>投资回报率：<strong>15%</strong></p>
  \`\`\`
  `);o(this,"UrlRightOpen",`
  #### 侧滑弹出URL
  - 点击字段值时，从右侧滑出URL页面。
  - **输入格式**：请输入URL地址。
  - **URL格式**：支持完整URL或相对路径。
  #### 使用场景
  - 外部系统链接：链接到外部系统页面
  - 详情页面：打开字段相关的详情页面
  - 任何需要侧滑显示页面的场景
  #### URL示例
  - 完整URL：\`http://example.com/detail?id=123\`
  - 相对路径：\`/detail?id=123\`
  - 支持参数：\`/detail?id=@OID&type=@Type\`
  `);o(this,"UrlOpen",`
  #### 模态弹窗
  - 点击字段值时，以模态窗口方式打开URL页面。
  - **URL格式**：\`http://11.112.11.2/xx.do?DoType=xx&JinE=@JinE&BianHao=@BillNo\`
  - **解析后的格式**：\`http://11.112.11.2/xx.do?DoType=xx&JinE=123.99&BianHao=100-02\`
  - **解析说明**：@BillNo、@JinE 就是字段名，解析的时候，会把字段名替换为实际值。
  #### URL参数支持
  - **字段变量**：@字段名，如 @JinE、@BillNo
  - **环境变量**：@WebUser.No、@OID、@RDT 等
  - **自动替换**：系统会自动将变量替换为实际值
  #### 使用场景
  - 详情查看：以模态窗口方式查看详情
  - 外部系统：以模态窗口方式打开外部系统页面
  - 任何需要模态窗口显示的场景
  #### URL示例
  - \`http://example.com/detail?amount=@JinE&no=@BillNo\`
  - \`/detail?id=@OID&user=@WebUser.No\`
  `);o(this,"UrlWinOpen",`
  #### 新窗口弹出URL
  - 点击字段值时，在新窗口中打开URL页面。
  - **URL格式**：\`http://11.112.11.2/xx.do?DoType=xx&JinE=@JinE&BianHao=@BillNo\`
  - **解析后的格式**：\`http://11.112.11.2/xx.do?DoType=xx&JinE=123.99&BianHao=100-02\`
  - **解析说明**：@BillNo、@JinE 就是字段名，解析的时候，会把字段名替换为实际值。
  #### URL参数支持
  - **字段变量**：@字段名，如 @JinE、@BillNo
  - **环境变量**：@WebUser.No、@OID、@RDT 等
  - **自动替换**：系统会自动将变量替换为实际值
  #### 使用场景
  - 外部系统：在新窗口中打开外部系统页面
  - 详情查看：在新窗口中查看详情
  - 任何需要新窗口显示的场景
  #### URL示例
  - \`http://example.com/detail?amount=@JinE&no=@BillNo\`
  - \`/detail?id=@OID&user=@WebUser.No\`
  #### 注意事项
  - 新窗口可能会被浏览器拦截
  - 建议使用相对路径或同域URL
  `);this.PageTitle="字段值链接"}Init(){return U(this,null,function*(){this.entity=new m,this.KeyOfEn=s.DoWay,yield this.entity.InitDataForMapAttr("ReadOnlyLink",this.GetRequestVal("PKVal")),this.AddGroup("A","字段值链接"),this.Blank("0","禁用",this.Desc0),this.SingleTextArea("HelpInfo","弹出帮助信息",s.Doc,"请按照格式输入内容",this.HelpInfo),this.SingleTB("UrlRightOpen","侧滑弹出url",s.Doc,this.UrlRightOpen,"请输入url"),this.AddEntity("UrlOpen","模态弹窗",new d,this.UrlOpen,""),this.AddEntity("UrlWinOpen","新窗口弹出url",new d,this.UrlWinOpen,"")})}AfterSave(t,l){}BtnClick(t,l,a){}}export{I as GPE_ReadOnlyLink};
