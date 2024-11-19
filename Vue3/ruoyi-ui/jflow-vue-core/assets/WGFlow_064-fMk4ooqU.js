var e=(i,r,o)=>new Promise((c,x)=>{var p=s=>{try{n(o.next(s))}catch(m){x(m)}},F=s=>{try{n(o.throw(s))}catch(m){x(m)}},n=s=>s.done?c(s.value):Promise.resolve(s.value).then(p,F);n((o=o.apply(i,r)).next())});import{WaiGuaBaseFlow as g}from"./WaiGuaBaseFlow-DGSgfEbu.js";import{W as t}from"./entry/index-CfdZBBFB-1731986039578.js";import"./WaiGuaBaseFrm-DUCSechu.js";import"./vue-Cp3CQV_d.js";import"./antd-1i707usv.js";class l extends g{constructor(){super("WGFlow_064","064")}GenerInfo(){return e(this,null,function*(){return`
    %%%%% 环境信息 %%%%%
    1.获得表单数据:
      日期从：${this.FrmBodyJson.RiQiCong} 到 ${this.FrmBodyJson.Dao} 
      请假类型ID: ${this.FrmBodyJson.QingJiaLeiXing}, 请假类型ID: ${this.FrmBodyJson.QingJiaLeiXingT}
    2.流程信息:
       流程编号: ${this.FlowNo},WorkID: ${this.WorkID}, 停留节点ID:${this.NodeID}. 
    3. 当前操作员信息:
       登陆人员账号: ${t.No}, 名称: ${t.Name}, 部门编号: ${t.DeptNo}, 部门名称: ${t.DeptName}
    `})}FrmLoadBefore(){return`
    ##### 提示信息
    1. 成功激活了/src/App/Demo/WGFlow_064.ts 的 FrmLoadBefore 事件.
    2. 在该时间里可以改变  this.FrmBodyJson['xxxxxx'] 的值用于显示在表单上.
    `}FrmLoadAfter(){return`
    ##### 提示信息
    1. 成功激活了/src/App/Demo/WGFlow_064.ts 的 FrmLoadAfter 事件.
    `}ReturnBefore(){return`
    ##### 提示信息
    1. 成功激活了/src/App/Demo/WGFlow_064.ts 的 ReturnBefore 事件.
    2. 如果返回 err@xxxxxxx , 则系统提示错误信息，并阻止退回.
    `}ReturnAfter(){return`
  ##### 提示信息
  1. 成功激活了/src/App/Demo/WGFlow_064.ts 的 ReturnAfter 事件.
  `}SendWhen(){return e(this,null,function*(){return this.NodeID==6401?`
      ##### 提示信息
      1. 成功激活了/src/App/Demo/WGFlow_064.ts 的 SendWhen事件.
      2. 如果return err@xxxxxxx 则流程不向下发送.
      3. 可以在该方法里写ts事件阻止发送动作.
      `+this.GenerInfo():"err@xxxxxxx"})}SendSuccess(){return e(this,null,function*(){return`
      1. 成功激活了/src/App/Demo/WGFlow_064.ts 的 SendSuccess 事件.
      2. 可以在该事件里调用api接口，实现更改状态、执行过程能业务操作.
      `+this.GenerInfo()})}FlowOverAfter(){return e(this,null,function*(){return`
      1. 成功激活了/src/App/Demo/WGFlow_064.ts 的 FlowOverAfter 事件.
      2. 可以编写业务逻辑实现对
      `})}}export{l as WGFlow_064};
