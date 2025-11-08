var s=(a,r,e)=>new Promise((n,c)=>{var l=o=>{try{m(e.next(o))}catch(i){c(i)}},p=o=>{try{m(e.throw(o))}catch(i){c(i)}},m=o=>o.done?n(o.value):Promise.resolve(o.value).then(l,p);m((e=e.apply(a,r)).next())});import{t as F,G as u,k as D,W as t}from"./entry/index-HS4fR-_V-1762592299580.js";import{WaiGuaBaseFlow as x}from"./WaiGuaBaseFlow-BJHJIbDr.js";import"./vue-DTi-L95t.js";import"./antd-DI4oMVqw.js";import"./WaiGuaBaseFrm-CYKqoOGe.js";class B extends x{constructor(){super("WGFlow_064","064")}Init(){this.NodeID==6401&&(this.ToolbarMyFlow="MyFlowBtn",this.ToolbarMyView="MyViewBtn",this.ToolbarMyCC="MyCCBtn"),this.ToolbarSearchFlow="SearchFlowBtn"}BtnClick(r,e){alert(`Button Name:${r}, WorkID:${this.WorkID} NodeID:${this.NodeID} SelectIDs:${e}`);const n=F.UrlGenerList("GL_Todolist");return new u(D.OpenIframeByDrawer40,n)}ReturnAfter(){return`
  ##### 提示信息
  1. 成功激活了/src/App/Demo/WGFlow_064.ts 的 ReturnAfter 事件.
  `}SendWhen(){return s(this,null,function*(){return this.NodeID==6401?`
      ##### 提示信息
      1. 成功激活了/src/App/Demo/WGFlow_064.ts 的 SendWhen事件.
      2. 如果return err@xxxxxxx 则流程不向下发送.
      3. 可以在该方法里写ts事件阻止发送动作.
      `:""})}SendSuccess(){return s(this,null,function*(){return`
      1. 成功激活了/src/App/Demo/WGFlow_064.ts 的 SendSuccess 事件.
      2. 可以在该事件里调用api接口，实现更改状态、执行过程能业务操作.
      `})}ReturnBefore(){return`
    ##### 提示信息
    1. 成功激活了/src/App/Demo/WGFlow_064.ts 的 ReturnBefore 事件.
    2. 如果返回 err@xxxxxxx , 则系统提示错误信息，并阻止退回.
    `}FlowOverAfter(){return s(this,null,function*(){return`
      1. 成功激活了/src/App/Demo/WGFlow_064.ts 的 FlowOverAfter 事件.
      2. 可以编写业务逻辑实现对
      `})}FrmLoadBefore(){return`
    ##### 提示信息
    1. 成功激活了/src/App/Demo/WGFlow_064.ts 的 FrmLoadBefore 事件.
    2. 在该时间里可以改变  this.FrmBodyJson['xxxxxx'] 的值用于显示在表单上.
    `}FrmLoadAfter(){return`
    ##### 提示信息
    1. 成功激活了/src/App/Demo/WGFlow_064.ts 的 FrmLoadAfter 事件.
    `}GenerInfo(){return s(this,null,function*(){return`
    %%%%% 环境信息 %%%%%
    1.获得表单数据:
      日期从：${this.FrmBodyJson.RiQiCong} 到 ${this.FrmBodyJson.Dao} 
      请假类型ID: ${this.FrmBodyJson.QingJiaLeiXing}, 请假类型ID: ${this.FrmBodyJson.QingJiaLeiXingT}
    2.流程信息:
       流程编号: ${this.FlowNo},WorkID: ${this.WorkID}, 停留节点ID:${this.NodeID}. 
    3. 当前操作员信息:
       登录人员账号: ${t.No}, 名称: ${t.Name}, 部门编号: ${t.DeptNo}, 部门名称: ${t.DeptName}
    `})}}export{B as WGFlow_064};
