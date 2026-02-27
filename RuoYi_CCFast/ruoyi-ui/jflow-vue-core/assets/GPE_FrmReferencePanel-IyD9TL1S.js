var H=Object.defineProperty;var U=(i,e,t)=>e in i?H(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var r=(i,e,t)=>U(i,typeof e!="symbol"?e+"":e,t);var o=(i,e,t)=>new Promise((m,a)=>{var D=l=>{try{c(t.next(l))}catch(L){a(L)}},n=l=>{try{c(t.throw(l))}catch(L){a(L)}},c=l=>l.done?m(l.value):Promise.resolve(l.value).then(D,n);c((t=t.apply(i,e)).next())});import{M as p,a as s}from"./MapExt-BqYiDMSK.js";import{PageBaseGroupEdit as h}from"./PageBaseGroupEdit-XA5NiGIs.js";import"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class v extends h{constructor(){super("GPE_FrmReferencePanel");r(this,"Desc0",`
  #### 禁用参考面板
  - 不显示参考面板，表单中不显示参考数据。
  - **特点**：不显示参考信息，节省界面空间。
  - **适用场景**：不需要参考数据的场景。
  #### 参考面板说明
  - **用途**：用户在录入表单的时候，需要参考一些数据，这些数据在其他系统里，为了方便客户能查看到这些数据，就可以需要使用这个自定义面板。
  - **设计目的**：参考面板就是为了获取其他系统与当前表单相关联的数据而设计的。
  - **注意**：此功能正在规划中，可能尚未完全实现。
  `);r(this,"DescHtml",`
  #### 静态Html脚本
  - 使用静态HTML内容展示参考数据。
  - **特点**：内容固定，不支持动态参数。
  - **适用场景**：需要显示固定HTML内容的场景。
  #### 使用说明
  - 输入HTML内容
  - HTML内容会直接显示在参考面板中
  - 支持HTML的所有标签和样式
  #### 注意事项
  - HTML内容必须正确
  - 不支持动态参数
  - 建议使用简洁的HTML内容
  `);r(this,"DescUrl",`
  #### 静态框架Url
  - 使用静态URL框架展示参考数据。
  - **特点**：URL固定，不支持动态参数。
  - **适用场景**：需要显示固定URL页面的场景。
  #### 使用说明
  - 输入URL地址
  - URL会在参考面板中以框架形式显示
  - 支持相对路径和绝对路径
  #### 注意事项
  - URL必须有效且可访问
  - 不支持动态参数
  - 建议使用同域URL
  `);r(this,"DescActiveUrl",`
  #### 动态Url
  - 使用动态URL展示参考数据，支持参数。
  - **特点**：URL可以包含动态参数，根据表单数据动态生成。
  - **适用场景**：需要根据表单数据动态显示参考数据的场景。
  #### 使用说明
  - 输入URL地址，可以包含参数
  - 支持使用@字段名作为参数，如@OID、@No等
  - URL会在参考面板中以框架形式显示
  #### URL示例
  - \`/detail?id=@OID\`
  - \`http://example.com/detail?id=@OID&type=@Type\`
  #### 注意事项
  - URL必须有效且可访问
  - 支持动态参数替换
  - 建议使用相对路径或同域URL
  `);r(this,"DescActiveHtml",`
  #### 动态Html脚本
  - 使用动态HTML脚本展示参考数据，支持参数。
  - **特点**：HTML可以包含动态参数，根据表单数据动态生成。
  - **适用场景**：需要根据表单数据动态显示参考数据的场景。
  #### 使用说明
  - 输入HTML内容，可以包含参数
  - 支持使用@字段名作为参数，如@OID、@No等
  - HTML内容会直接显示在参考面板中
  #### HTML示例
  - \`<div>当前编号：@No</div>\`
  - \`<p>表单ID：@OID</p>\`
  #### 注意事项
  - HTML内容必须正确
  - 支持动态参数替换
  - 建议使用简洁的HTML内容
  `);this.PageTitle="参考面板（规划中）"}Init(){return o(this,null,function*(){this.entity=new p,this.KeyOfEn=s.DoWay,yield this.entity.InitDataForMapData("FrmReferencePanel",this.GetRequestVal("PKVal"),"None"),this.AddGroup("A","静态展示"),this.Blank("None","禁用",this.Desc0),this.SingleTextArea("Html","静态Html脚本",s.Doc,"请输入html内容",this.DescHtml),this.SingleTB("Url","静态框架Url",s.Doc,this.DescUrl,"请输入url."),this.AddGroup("B","动态展示"),this.SingleTB("ActiveUrl","动态Url",s.Doc,this.DescActiveUrl,"请输入url."),this.SingleTB("ActiveHtml","动态Html脚本",s.Doc,this.DescActiveHtml,"请输入html内容.")})}BtnClick(t,m,a){}AfterSave(t){}}export{v as GPE_FrmReferencePanel};
