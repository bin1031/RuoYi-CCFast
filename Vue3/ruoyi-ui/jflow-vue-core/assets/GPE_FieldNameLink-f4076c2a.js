var h=Object.defineProperty;var s=(e,i,t)=>i in e?h(e,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[i]=t;var n=(e,i,t)=>(s(e,typeof i!="symbol"?i+"":i,t),t);import{a as m,M as o}from"./MapExt-1de51b77.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-287607fe.js";import{LinkAttr as p}from"./LinkAttr-0d52ca29.js";import"./index-68beeb37.js";import"./MapAttr-b9cf931d.js";import"./Events-141c34ea.js";import"./SFTable-39daafd0.js";import"./SFDBSrc-b5a81cac.js";import"./BSEntity-04e1e554.js";class u extends a{constructor(){super("GPE_FieldNameLink");n(this,"Desc0",`
  #### 帮助
  - 定义: 对输入的字段进行详尽的描述，文字特别多，就需要此功能.
  - 比如: 项目申报流程中，对项目的预期效益进行描述.
  #### 效果图
  - 暂无
  `);n(this,"HelpInfo",`
  #### 帮助 
  - 请输入该字段的详细描述信息.
  - 支持markdown 语法, 支持html.
  #### 图例
  - 暂无
  #### 运行图
  - 暂无
  `);n(this,"UrlRightOpen",`
  #### 帮助 
  - 请输入该字段的详细描述信息.
  - 格式: http://11.112.11.2/xx.do?DoType=xx&JinE=@JinE&BianHao=@BillNo
  - 解析后的格式: http://11.112.11.2/xx.do?DoType=xx&JinE=123.99&BianHao=100-02
  - 解析说明, @BillNo,@JinE 就是字段名. 解析的时候，会把字段名替换掉.
  #### 图例
  - 暂无
  #### 运行图
  - 暂无
  `);this.PageTitle="字段名链接"}Init(){this.entity=new m,this.KeyOfEn=o.DoWay,this.AddGroup("A","字段名链接"),this.Blank("0","禁用",this.Desc0),this.SingleTextArea("HelpInfo","弹出帮助信息",o.Doc,"请按照格式输入内容",this.HelpInfo),this.SingleTB("UrlRightOpen","侧滑弹出url",o.Doc,this.UrlRightOpen,"请输入url"),this.AddEntity("UrlOpen","模态弹窗",new p,this.UrlRightOpen,""),this.AddEntity("UrlWinOpen","新窗口弹出url",new p,this.UrlRightOpen,"")}AfterSave(t,r){if(t==r)throw new Error("Method not implemented.")}BtnClick(t,r,l){if(t==r||t===l)throw new Error("Method not implemented.")}}export{u as GPE_FieldNameLink};
