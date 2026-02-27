var m=Object.defineProperty;var f=(i,t,e)=>t in i?m(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var p=(i,t,e)=>f(i,typeof t!="symbol"?t+"":t,e);var h=(i,t,e)=>new Promise((u,o)=>{var s=r=>{try{n(e.next(r))}catch(l){o(l)}},a=r=>{try{n(e.throw(r))}catch(l){o(l)}},n=r=>r.done?u(r.value):Promise.resolve(r.value).then(s,a);n((e=e.apply(i,t)).next())});import{B as F,G as w,k as c,p as g}from"./entry/index-D1KiW6Ye-1772173619516.js";import{PageBaseGroupEdit as d}from"./PageBaseGroupEdit-XA5NiGIs.js";import{Flow as A}from"./Flow-TIiSVH0F.js";import{b as D}from"./antd-CUTIsBG-.js";import"./vue-B_nnECRD.js";import"./Help-D0bDMZWg.js";class N extends d{constructor(){super("GPE_FullSA");p(this,"Desc0",`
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

  `);this.PageTitle="计算未来处理人"}Init(){this.entity=new A,this.KeyOfEn="IsFullSA",this.Btns=[{pageNo:"1",list:["检查正确性","生成数据版本号"]}],this.AddGroup("A","工作模式"),this.Blank("0","不计算",this.Desc0),this.Blank("1","自动计算未来处理人",this.Desc1)}BtnClick(e,u,o){return h(this,null,function*(){if(o==="检查正确性"){const s=new F("BP.WF.Flow",this.params.FlowNo);yield s.Retrieve();const a=yield s.DoMethodReturnString("DoCheckFullSA");return typeof a=="string"&&a.startsWith("warn@")?(D.warn(a.replace("warn@","")),new w(c.DoNothing)):new w(c.Message,a)}if(o==="生成数据版本号"){if(window.confirm("您确认要执行吗?")==!1)return;const s=new F("BP.WF.Flow",this.params.FlowNo);return yield s.Retrieve(),s.setPara("SADataVer",g.CurrentDateTime),yield s.Update(),new w(c.Message,"生成成功,在途的流程就会重新计算接受人.")}})}}export{N as GPE_FullSA};
