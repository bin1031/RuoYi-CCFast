var c=Object.defineProperty;var F=(e,a,t)=>a in e?c(e,a,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[a]=t;var o=(e,a,t)=>F(e,typeof a!="symbol"?a+"":a,t);var g=(e,a,t)=>new Promise((p,i)=>{var m=s=>{try{n(t.next(s))}catch(r){i(r)}},u=s=>{try{n(t.throw(s))}catch(r){i(r)}},n=s=>s.done?p(s.value):Promise.resolve(s.value).then(m,u);n((t=t.apply(e,a)).next())});import{M as I,a as h}from"./MapExt-BqYiDMSK.js";import{PageBaseGroupEdit as l}from"./PageBaseGroupEdit-XA5NiGIs.js";import"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class y extends l{constructor(){super("GPE_FastInput");o(this,"Desc0",`
  #### 不启用快速录入
  - 不使用快速录入功能，需要用户手动输入完整内容。
  - 适用于不需要快速选择常用内容的场景。
  #### 快速录入说明
  - **目的**：快速录入是为了解决重复数据相同内容的填写。
  - **优势**：能够减轻输入人员的劳动，并大幅度提高使用体验。
  - **原理**：快速录入是对用户可能要输入的内容，预先存储到数据库中，在用户录入的时候进行选择。
  - **应用场景**：审核意见、法律法规、请假原因等。
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/FastInput/Img/FastInput.png "屏幕截图.png")
  `);o(this,"Desc1",`
  #### 启用快速录入
  - 配置常用内容列表，用户在输入时可以直接选择，避免重复输入。
  - **配置格式**：快速输入内容，多行用@分开。
  - **格式示例**：\`@同意@不同意@需修改@退回\`
  #### 配置说明
  - 每个选项用@符号开头
  - 多个选项连续写，不需要换行
  - 选项会在用户输入时以下拉列表形式显示
  #### 使用示例
  - **审核意见**：\`@同意@不同意@需修改@退回\`
  - **请假原因**：\`@病假@事假@年假@调休\`
  - **法律法规**：\`@劳动法@合同法@公司法\`
  #### 配置图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/FastInput/Img/FastInputPeizhi.png "屏幕截图.png")
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/FastInput/Img/FastInput.png "屏幕截图.png")
  #### 注意事项
  - 选项之间用@符号分隔，不要有空格
  - 建议选项数量不超过20个
  - 选项内容应该简洁明了
  `);this.PageTitle="快速录入"}Init(){return g(this,null,function*(){this.entity=new I,this.KeyOfEn="DoWay",yield this.entity.InitDataForMapAttr("FastInput",this.GetRequestVal("PKVal"),"0"),this.AddGroup("A","快速录入"),this.Blank("0","不启用",this.Desc0),this.SingleTextArea("1","启用快速录入",h.Doc,"@同意",this.Desc1)})}AfterSave(t,p){}BtnClick(t,p,i){}}export{y as GPE_FastInput};
