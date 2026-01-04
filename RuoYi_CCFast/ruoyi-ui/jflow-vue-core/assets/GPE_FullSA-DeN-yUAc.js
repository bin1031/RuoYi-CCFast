var f=Object.defineProperty;var F=(r,e,t)=>e in r?f(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var p=(r,e,t)=>F(r,typeof e!="symbol"?e+"":e,t);var h=(r,e,t)=>new Promise((n,o)=>{var i=s=>{try{l(t.next(s))}catch(w){o(w)}},a=s=>{try{l(t.throw(s))}catch(w){o(w)}},l=s=>s.done?n(s.value):Promise.resolve(s.value).then(i,a);l((t=t.apply(r,e)).next())});import{B as m,G as c,k as u,q as d}from"./entry/index-BxABNOAN-1767487484436.js";import{PageBaseGroupEdit as g}from"./PageBaseGroupEdit-DtM3K1mU.js";import{Flow as A}from"./Flow-CJob2iik.js";import{b as D}from"./antd-D6ttgieH.js";import"./vue-3QyFLXOr.js";import"./Help-D0bDMZWg.js";class N extends g{constructor(){super("GPE_FullSA");p(this,"Desc0",`
  #### 帮助
  - 自动计算未来处理人，是指在流程发起的时候，自动计算出来流程要走的方向以及每个节点的抄送人员、处理人员。
  - 不计算：是一个默认的模式，是指每次发送的时候计算下一步的接受人.
  - 自动计算：在开始节点填写表单之后，就执行计算每个节点的接受人，抄送人。
  #### 应用场景
   - 适合不同的客户需求，计算未来接收人，能够让发起人，或者中间节点的处理人清楚的知道未来处理人。
   - 更多帮助: https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3661875&doc_id=31094
  `);p(this,"Desc1",`
  
  #### 帮助 
  - 自动计算：在开始节点填写表单之后，就执行计算每个节点的接受人,抄送人.
  - 该模式应用场景较少.
  - 如下图:
  - ![输入图片说明](./resource/WF/Admin/AttrFlow/FullSA/FullSA.png);

  #### 生成数据版本号
  - 发起人启动起来流程以后，系统就会计算运动路径以及处理人，如果流程模板在中途变更了(主要是方向条件与接受人规则发生变化了),也不影响流程运行.
  - 如果需要对运行的流程实例，接受变更后的影响，就需要生成数据版本编号.
  - 每个流程实例启动后，就记录了当前流程模板的数据版本好, 在流程运行过程中，如果版本号变化了，就会重新计算接受人.
  #### 其他
  - 如果流程发生减少节点、减少表单字段信息变更，就需要创建流程模板。
  - 如果接受人规则、抄送规则、方向条件等变更，则不需要创建流程模板版本。

  `);this.PageTitle="计算未来处理人"}AfterSave(t,n){if(t===n)throw new Error("Method not implemented.")}Init(){this.entity=new A,this.KeyOfEn="IsFullSA",this.Btns=[{pageNo:"1",list:["检查正确性","生成数据版本号"]}],this.AddGroup("A","工作模式"),this.Blank("0","不计算",this.Desc0),this.Blank("1","自动计算未来处理人",this.Desc1)}BtnClick(t,n,o){return h(this,null,function*(){if(o==="检查正确性"){const i=new m("BP.WF.Flow",this.params.FlowNo);yield i.Retrieve();const a=yield i.DoMethodReturnString("DoCheckFullSA");return typeof a=="string"&&a.startsWith("warn@")?(D.warn(a.replace("warn@","")),new c(u.DoNothing)):new c(u.Message,a)}if(o==="生成数据版本号"){if(window.confirm("您确认要执行吗?")==!1)return;const i=new m("BP.WF.Flow",this.params.FlowNo);return yield i.Retrieve(),i.setPara("SADataVer",d.CurrentDateTime),yield i.Update(),new c(u.Message,"生成成功,在途的流程就会重新计算接受人.")}})}}export{N as GPE_FullSA};
