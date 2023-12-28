var l=Object.defineProperty;var r=(i,t,e)=>t in i?l(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var s=(i,t,e)=>(r(i,typeof t!="symbol"?t+"":t,e),e);import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-287607fe.js";import{MapDtl as p,MapDtlAttr as n}from"./MapDtl-427ad2c8.js";import"./index-68beeb37.js";import"./BSEntity-04e1e554.js";class L extends a{constructor(){super("GPE_ListShowModel");s(this,"Desc0",`
  #### 帮助
  - 定义: 从表展示方式为表格的形式。
  #### 表格模式效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/ListShowModelBiaoge.png "省份城市从表.png")  
  `);s(this,"Desc1",`
  #### 帮助
  - 定义: 从表展示方式为卡片的形式。
  #### 卡片模式效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapDtl/ListShowModel/Img/ListShowModelkapian.png "省份城市从表.png")  

  `);s(this,"Desc2",`
  #### 帮助
  - 定义: 从表展示方式为自定义URL。
  #### 效果图
  - 暂无
  `);this.PageTitle="展示模式"}Init(){this.entity=new p,this.KeyOfEn="ListShowModel",this.AddGroup("A","展示模式"),this.Blank("0","表格",this.Desc0),this.Blank("1","卡片模式",this.Desc1),this.SingleTB("2","自定义URL",n.UrlDtl,this.Desc2,"请输入自定义的url")}BtnClick(e,o,h){}AfterSave(e,o){}}export{L as GPE_ListShowModel};
