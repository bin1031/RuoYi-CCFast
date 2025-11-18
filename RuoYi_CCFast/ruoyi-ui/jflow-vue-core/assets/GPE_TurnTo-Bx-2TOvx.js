var c=Object.defineProperty;var m=(r,o,e)=>o in r?c(r,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[o]=e;var t=(r,o,e)=>m(r,typeof o!="symbol"?o+"":o,e);import{PageBaseGroupEdit as T}from"./PageBaseGroupEdit-CLMTjP9h.js";import{Node as p,NodeAttr as i}from"./Node-C1DQI_xo.js";import"./entry/index-DY8n7aG7-1763381859104.js";import"./vue-D0O2LKXO.js";import"./antd-BlWSGu0I.js";import"./Help-D0bDMZWg.js";import"./EntityNodeID-YbvEcpvC.js";class D extends T{constructor(){super("GPE_TurnTo");t(this,"Desc0",`
  #### 帮助
   - 默认为不设置，按照机器自动生成的语言提示，这是标准的信息提示。
   - 比如：您的当前的工作已经处理完成。下一步工作自动启动，已经提交给xxx处理。 
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/AttrNode/TurnTo/Img/Turn.png "屏幕截图.png")
 `);t(this,"Desc1",`
  #### 帮助
   - 按照您定义的信息格式，提示给已经操作完成的用户。
   - 比如：您的申请已经发送至XXX 进行审批。 
   - 该自定义信息支持ccbpm的表达式，具体可参考右侧帮助文档。
   - 发送后系统变量如下:
   - 您可以设置为: 当前工作提交给:【 @VarAcceptersName 】处理。
   - 例如：您的请假申请单，已经提交给 @VarAcceptersName ，提交到： @VarToNodeName , 请假了@QingJiaTianTianShu天。
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/AttrNode/TurnTo/Img/TurnTo.png "屏幕截图.png")
`);t(this,"Desc2",`
  #### 帮助
   - 按照您定义的url转向，可处理较为复杂的业务逻辑处理。
   - 比如：URL为MyFlow.htm页面或www.baidu.com。
   - 该URL支持ccbpm参数形式，具体传值参考右侧帮助。
   - 启动子流程实例: /WF/MyFlow.htm?FK_Flow=003&PFlowNo=002
  `);t(this,"Desc3",`
  #### 帮助
  - 发送成功后直接关闭
  `);t(this,"Desc5",`
#### 帮助
 - 发送完毕ccflow默认提示信息，点击关闭按钮后转到MyView，即当前流程的查看页面。
#### 效果图
![输入图片说明](./resource/WF/Admin/AttrNode/TurnTo/Img/PCClosePage.png "屏幕截图.png")
![输入图片说明](./resource/WF/Admin/AttrNode/TurnTo/Img/PCMyView.png "屏幕截图.png")
![输入图片说明](./resource/WF/Admin/AttrNode/TurnTo/Img/MobileClosePage.png "屏幕截图.png")
![输入图片说明](./resource/WF/Admin/AttrNode/TurnTo/Img/MobileMyView.png "屏幕截图.png")
`);this.PageTitle="发送后转向"}Init(){this.entity=new p,this.Icon="icon-directions",this.KeyOfEn=i.TurnToDeal,this.AddGroup("A","+转向规则"),this.Blank("0","提示ccflow默认信息",this.Desc0),this.SingleTB("1","提示指定信息",i.TurnToDealDoc,this.Desc1,"请输入提示信息"),this.SingleTB("2","转向指定的URL",i.TurnToDealDoc,this.Desc2,"请输入转向URL"),this.Blank("3","发送完毕就关闭，不提示任何信息",this.Desc3),this.Blank("5","发送完毕提示信息，点击关闭按钮后跳转到MyView",this.Desc5)}AfterSave(e,n){if(e==n)throw new Error("Method not implemented.")}BtnClick(e,n,s){if(e==n||e===s)throw new Error("Method not implemented.")}}export{D as GPE_TurnTo};
