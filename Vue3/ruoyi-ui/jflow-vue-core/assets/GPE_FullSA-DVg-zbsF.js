var F=Object.defineProperty;var f=(r,i,t)=>i in r?F(r,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[i]=t;var l=(r,i,t)=>(f(r,typeof i!="symbol"?i+"":i,t),t);var w=(r,i,t)=>new Promise((s,p)=>{var o=e=>{try{m(t.next(e))}catch(n){p(n)}},a=e=>{try{m(t.throw(e))}catch(n){p(n)}},m=e=>e.done?s(e.value):Promise.resolve(e.value).then(o,a);m((t=t.apply(r,i)).next())});import{D as d}from"./entry/index-BSHCvnYS-1715227668914.js";import{PageBaseGroupEdit as A}from"./PageBaseGroupEdit-Bitqs7Cb.js";import{GPNReturnObj as c,GPNReturnType as u}from"./PageBaseGroupNew-C1f2Dqas.js";import h from"./BSEntity-BjZ0MsOq.js";import{Flow as g}from"./Flow-BNdN0sVk.js";import"./vue-BELWaG5H.js";import"./antd-CNeq-Lum.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-BJaEdL3h.js";import"./Help-B-ydULcp.js";import"./EntityNoName-0NWMTgM7.js";import"./Entities-CcpKESzn.js";import"./UAC-BLq0l7mQ.js";import"./Map-DaJJGl-W.js";import"./Attrs-B3EJItRE.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-5-n6SgZE.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-BCt6vpgE.js";import"./EnMapExt-DiN_7kQJ.js";import"./EntityMyPK-CjrjYcEL.js";import"./Events-D9tOL1Ad.js";class z extends A{constructor(){super("GPE_FullSA");l(this,"Desc0",`
  #### 帮助
  - 自动计算未来处理人，是指在流程发起的时候，自动计算出来流程要走的方向以及每个节点的抄送人员、处理人员。
  - 不计算：是一个默认的模式，是指每次发送的时候计算下一步的接受人.
  - 自动计算：在开始节点填写表单之后，就执行计算每个节点的接受人，抄送人。
  #### 应用场景
   - 适合不同的客户需求，计算未来接收人，能够让发起人，或者中间节点的处理人清楚的知道未来处理人。
   - 更多帮助: https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=3661875&doc_id=31094
  `);l(this,"Desc1",`
  
  #### 帮助 
  - 自动计算：在开始节点填写表单之后，就执行计算每个节点的接受人,抄送人.
  - 该模式应用场景较少.
  - 如下图:
  - ![输入图片说明](/resource/WF/Admin/AttrFlow/FullSA/FullSA.png);

  #### 生成数据版本号
  - 发起人启动起来流程以后，系统就会计算运动路径以及处理人，如果流程模板在中途变更了(主要是方向条件与接受人规则发生变化了),也不影响流程运行.
  - 如果需要对运行的流程实例，接受变更后的影响，就需要生成数据版本编号.
  - 每个流程实例启动后，就记录了当前流程模板的数据版本好, 在流程运行过程中，如果版本号变化了，就会重新计算接受人.
  #### 其他
  - 如果流程发生减少节点、减少表单字段信息变更，就需要创建流程模板。
  - 如果接受人规则、抄送规则、方向条件等变更，则不需要创建流程模板版本。

  `);this.PageTitle="计算未来处理人"}AfterSave(t,s){if(t===s)throw new Error("Method not implemented.")}Init(){this.entity=new g,this.KeyOfEn="IsFullSA",this.Btns=[{pageNo:"1",list:["检查正确性","生成数据版本号"]}],this.AddGroup("A","工作模式"),this.Blank("0","不计算",this.Desc0),this.Blank("1","自动计算未来处理人",this.Desc1)}BtnClick(t,s,p){return w(this,null,function*(){if(p==="检查正确性"){const o=new h("BP.WF.Flow",this.params.FlowNo);yield o.Retrieve();const a=yield o.DoMethodReturnString("DoCheckFullSA");return new c(u.Message,a)}if(p==="生成数据版本号"){if(window.confirm("您确认要执行吗?")==!1)return;const o=new h("BP.WF.Flow",this.params.FlowNo);return yield o.Retrieve(),o.setPara("SADataVer",d.CurrentDateTime),yield o.Update(),new c(u.Message,"生成成功,在途的流程就会重新计算接受人.")}})}}export{z as GPE_FullSA};
