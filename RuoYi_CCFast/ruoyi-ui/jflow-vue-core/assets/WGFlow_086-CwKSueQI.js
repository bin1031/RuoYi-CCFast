var e=(i,o,s)=>new Promise((t,c)=>{var a=r=>{try{n(s.next(r))}catch(m){c(m)}},F=r=>{try{n(s.throw(r))}catch(m){c(m)}},n=r=>r.done?t(r.value):Promise.resolve(r.value).then(a,F);n((s=s.apply(i,o)).next())});import{WaiGuaBaseFlow as l}from"./WaiGuaBaseFlow-Bhep7TV9.js";import"./WaiGuaBaseFrm-lv3f7JOu.js";import"./entry/index-LSLZDryC-1760315960165.js";import"./vue-DTi-L95t.js";import"./antd-Dt_EHnxm.js";class W extends l{constructor(){super("WGFlow_086","086")}Init(){this.NodeID==8601,this.ToolbarMyFlow="Btn1",this.ToolbarMyView="Btn1",this.ToolbarMyCC="Btn1",this.ToolbarSearchFlow="Btn1",this.SearchFlowRowBtns="Btn1,Btn2"}BtnClick(o,s,t){alert(`srcEvent${o} Button Name:${s}, WorkID:${this.WorkID} NodeID:${this.NodeID} SelectIDs:${t}`)}ReturnAfter(){return`
  ##### 提示信息
  1. 成功激活了/src/App/Demo/WGFlow_064.ts 的 ReturnAfter 事件.
  `}SendWhen(){return e(this,null,function*(){return this.NodeID==6401?`
      ##### 提示信息
      1. 成功激活了/src/App/Demo/WGFlow_064.ts 的 SendWhen事件.
      2. 如果return err@xxxxxxx 则流程不向下发送.
      3. 可以在该方法里写ts事件阻止发送动作.
      `:""})}SendSuccess(){return e(this,null,function*(){return`
      1. 成功激活了/src/App/Demo/WGFlow_064.ts 的 SendSuccess 事件.
      2. 可以在该事件里调用api接口，实现更改状态、执行过程能业务操作.
      `})}ReturnBefore(){return`
    ##### 提示信息
    1. 成功激活了/src/App/Demo/WGFlow_064.ts 的 ReturnBefore 事件.
    2. 如果返回 err@xxxxxxx , 则系统提示错误信息，并阻止退回.
    `}FlowOverAfter(){return e(this,null,function*(){return`
      1. 成功激活了/src/App/Demo/WGFlow_064.ts 的 FlowOverAfter 事件.
      2. 可以编写业务逻辑实现对
      `})}FrmLoadBefore(){return`
    ##### 提示信息
    1. 成功激活了/src/App/Demo/WGFlow_064.ts 的 FrmLoadBefore 事件.
    2. 在该时间里可以改变  this.FrmBodyJson['xxxxxx'] 的值用于显示在表单上.
    `}FrmLoadAfter(){return`
    ##### 提示信息
    1. 成功激活了/src/App/Demo/WGFlow_064.ts 的 FrmLoadAfter 事件.
    `}GenerInfo(){return e(this,null,function*(){return`
    %%%%% 环境信息 %%%%%
    1.获得表单数据:
      日期从：${this.FrmBodyJson.RiQiCong} 到 ${this.FrmBodyJson.Dao} 
      请假类型ID: ${this.FrmBodyJson.QingJiaLeiXing}, 请假类型ID: ${this.FrmBodyJson.QingJiaLeiXingT}
    2.流程信息:
       流程编号: ${this.FlowNo},WorkID: ${this.WorkID}, 停留节点ID:${this.NodeID}. 
    3. 当前操作员信息:
       登录人员账号: ${WebUser.No}, 名称: ${WebUser.Name}, 部门编号: ${WebUser.DeptNo}, 部门名称: ${WebUser.DeptName}
    `})}}export{W as WGFlow_086};
