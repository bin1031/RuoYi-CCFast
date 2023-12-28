var a=Object.defineProperty;var r=(i,e,t)=>e in i?a(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var n=(i,e,t)=>(r(i,typeof e!="symbol"?e+"":e,t),t);import{DeadLineRole1 as s}from"./DeadLineRole1-5630b620.js";import{PageBaseGroupEdit as d}from"./PageBaseGroupEdit-287607fe.js";import{Flow as l}from"./Flow-549cb9c8.js";import"./index-68beeb37.js";class A extends d{constructor(){super("GPE_DeadLineRole");n(this,"Desc0",`
  #### 帮助
   - 不设置，整个流程没有时间限制。
  `);n(this,"Desc1",`
  #### 帮助
   - 该设置，可以为空。
   - 用来限制该流程可以在什么时间段内完成。
   - WF_CH 这个表用于存储时效考核数据,您可以仔细研究该表的结构并做想用的考核数据的使用。
  #### 配置图
   ![输入图片说明](/resource/WF/Admin/AttrFlow/DeadLineRole/Img/DeadLineRole.png "屏幕截图.png")  
  `);this.PageTitle="流程完成时限规则"}Init(){this.entity=new l,this.KeyOfEn="DeadLineRole",this.AddGroup("A","流程完成时限规则"),this.Blank("0","不设置",this.Desc0),this.AddEntity("1","不计算节假日",new s,this.Desc1),this.AddEntity("2","计算节假日",new s,this.Desc1)}BtnClick(t,o,p){}AfterSave(t,o){}}export{A as GPE_DeadLineRole};
