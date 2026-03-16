import{Fk as e,_A as t,aM as n,xj as r}from"./mobile-app-B7PGQM-Z.js";import{WaiGuaBaseFlow as i}from"./WaiGuaBaseFlow-DJj8TnPo.js";var a=class extends i{constructor(){super(`WGFlow_064`,`064`)}Init(){this.NodeID==6401&&(this.ToolbarMyFlow=`MyFlowBtn`,this.ToolbarMyView=`MyViewBtn`,this.ToolbarMyCC=`MyCCBtn`),this.ToolbarSearchFlow=`SearchFlowBtn`}BtnClick(e,i){alert(`Button Name:${e}, WorkID:${this.WorkID} NodeID:${this.NodeID} SelectIDs:${i}`);let a=t.UrlGenerList(`GL_Todolist`);return new r(n.OpenIframeByDrawer40,a)}ReturnAfter(){return`
  ##### 提示信息
  1. 成功激活了/src/App/Demo/WGFlow_064.ts 的 ReturnAfter 事件.
  `}async SendWhen(){return this.NodeID==6401?`
      ##### 提示信息
      1. 成功激活了/src/App/Demo/WGFlow_064.ts 的 SendWhen事件.
      2. 如果return err@xxxxxxx 则流程不向下发送.
      3. 可以在该方法里写ts事件阻止发送动作.
      `:``}SendError(){return null}async SendSuccess(){return`
      1. 成功激活了/src/App/Demo/WGFlow_064.ts 的 SendSuccess 事件.
      2. 可以在该事件里调用api接口，实现更改状态、执行过程能业务操作.
      `}ReturnBefore(){return`
    ##### 提示信息
    1. 成功激活了/src/App/Demo/WGFlow_064.ts 的 ReturnBefore 事件.
    2. 如果返回 err@xxxxxxx , 则系统提示错误信息，并阻止退回.
    `}async FlowOverAfter(){return`
      1. 成功激活了/src/App/Demo/WGFlow_064.ts 的 FlowOverAfter 事件.
      2. 可以编写业务逻辑实现对
      `}FrmLoadBefore(){return`
    ##### 提示信息
    1. 成功激活了/src/App/Demo/WGFlow_064.ts 的 FrmLoadBefore 事件.
    2. 在该时间里可以改变  this.FrmBodyJson['xxxxxx'] 的值用于显示在表单上.
    `}FrmLoadAfter(){return`
    ##### 提示信息
    1. 成功激活了/src/App/Demo/WGFlow_064.ts 的 FrmLoadAfter 事件.
    `}async GenerInfo(){return`
    %%%%% 环境信息 %%%%%
    1.获得表单数据:
      日期从：${this.FrmBodyJson.RiQiCong} 到 ${this.FrmBodyJson.Dao} 
      请假类型ID: ${this.FrmBodyJson.QingJiaLeiXing}, 请假类型ID: ${this.FrmBodyJson.QingJiaLeiXingT}
    2.流程信息:
       流程编号: ${this.FlowNo},WorkID: ${this.WorkID}, 停留节点ID:${this.NodeID}. 
    3. 当前操作员信息:
       登录人员账号: ${e.No}, 名称: ${e.Name}, 部门编号: ${e.DeptNo}, 部门名称: ${e.DeptName}
    `}};export{a as WGFlow_064};