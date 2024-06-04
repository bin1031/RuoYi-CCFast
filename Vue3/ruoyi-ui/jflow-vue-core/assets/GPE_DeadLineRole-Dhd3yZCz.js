var r=Object.defineProperty;var a=(i,e,t)=>e in i?r(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var o=(i,e,t)=>(a(i,typeof e!="symbol"?e+"":e,t),t);import{DeadLineRole1 as n}from"./DeadLineRole1-VnHLP7Xa.js";import{PageBaseGroupEdit as p}from"./PageBaseGroupEdit-CpQYhv2v.js";import{Flow as d}from"./Flow-o0ORj8hh.js";import"./entry/index-DWGGoYRS-1717460562400.js";import"./vue-BELWaG5H.js";import"./antd-CAq2h-hM.js";import"./Help-B-ydULcp.js";class R extends p{constructor(){super("GPE_DeadLineRole");o(this,"Desc0",`
  #### 帮助
   - 不设置，整个流程没有时间限制。
  `);o(this,"Desc1",`
  #### 帮助
   - 该设置，可以为空。
   - 用来限制该流程可以在什么时间段内完成。
   - WF_CH 这个表用于存储时效考核数据,您可以仔细研究该表的结构并做想用的考核数据的使用。
  #### 配置图
   ![输入图片说明](/resource/WF/Admin/AttrFlow/DeadLineRole/Img/DeadLineRole.png "屏幕截图.png")  
  `);this.PageTitle="流程完成时限规则"}Init(){this.entity=new d,this.KeyOfEn="DeadLineRole",this.AddGroup("A","流程完成时限规则"),this.Blank("0","不设置",this.Desc0),this.AddEntity("1","不计算节假日",new n,this.Desc1),this.AddEntity("2","计算节假日",new n,this.Desc1)}BtnClick(t,s,l){}AfterSave(t,s){}}export{R as GPE_DeadLineRole};
