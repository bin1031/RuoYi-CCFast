var s=Object.defineProperty;var c=(r,e,t)=>e in r?s(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var l=(r,e,t)=>(c(r,typeof e!="symbol"?e+"":e,t),t);import{MapFrmReferencePanel as n,MapFrmReferencePanelAttr as i}from"./MapFrmReferencePanel-72a6b6bd.js";import{PageBaseGroupEdit as o}from"./PageBaseGroupEdit-287607fe.js";import"./index-68beeb37.js";class R extends o{constructor(){super("GPE_FrmReferencePanel");l(this,"Desc0",`
 
  #### 帮助
   - 用户在录入表单的时候，需要参考一些数据，这些数据在其他系统里，为了方便客户能查看到这些数据，就可以需要使用这个自定义面板。
   - 参考面板就是为了获取其他系统与当前表单相关联的数据而设计的。
  
  `);l(this,"Desc1",`
  #### 帮助
   - 输入HTML内容
  `);this.PageTitle="参考面板"}Init(){this.entity=new n,this.KeyOfEn="RPWorkModel",this.AddGroup("A","静态展示"),this.Blank("0","禁用",this.Desc0),this.SingleTextArea("Html","静态Html脚本",i.RPDoc,"请输入html内容",this.Desc1),this.SingleTB("Url","静态框架Url",i.RPDoc,this.Desc1,"请输入url."),this.AddGroup("B","动态展示"),this.TextBox2("ActiveUrl","动态Url",i.RPBlurField,"请输入焦点字段",i.RPDoc,"请输入url",this.Desc1),this.TextBox2("ActiveHtml","动态Html脚本",i.RPBlurField,"请输入焦点字段",i.RPDoc,"请输入html内容",this.Desc1)}BtnClick(t,a,h){}AfterSave(t){}}export{R as GPE_FrmReferencePanel};
