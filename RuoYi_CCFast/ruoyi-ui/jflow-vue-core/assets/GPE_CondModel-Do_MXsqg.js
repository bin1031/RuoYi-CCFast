var p=Object.defineProperty;var c=(t,e,o)=>e in t?p(t,e,{enumerable:!0,configurable:!0,writable:!0,value:o}):t[e]=o;var s=(t,e,o)=>c(t,typeof e!="symbol"?e+"":e,o);import{r as h,G as l,k as m}from"./entry/index-D1KiW6Ye-1772173619516.js";import{N as a,a as n}from"./BtnLab-B_NsLuN3.js";import{PageBaseGroupEdit as g}from"./PageBaseGroupEdit-XA5NiGIs.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./EntityNodeID-BY6_fOZc.js";import"./Help-D0bDMZWg.js";class N extends g{constructor(){super("GPE_CondModel");s(this,"Desc0",` 
  #### 自动计算模式
  - **定义**：该模式需要为每一根连接线设置方向条件，系统在发送时会检查这些条件，如果条件成立就转向对应的节点
  - **特点**：由ccbpm自动计算要发送到的节点，无需人工干预
  - **配置要求**：必须在右边要到达的节点设置方向条件
  - **适用场景**：
    - 条件分支流程：根据表单数据自动选择审批路径
    - 金额审批：不同金额范围走不同的审批流程
    - 部门审批：不同部门走不同的审批路径
  #### 配置步骤
  1. 选择"由连接线条件控制"模式
  2. 为每根连接线设置方向条件（如：@金额>10000）
  3. 系统发送时自动检查条件并转向对应节点
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/Img/CondModel0.png "屏幕截图.png")
  - 请在右边要到达的节点设置方向条件
   `);s(this,"Desc1",`
  #### 下拉框模式
  - **定义**：用户发送时，在发送按钮旁边显示一个下拉框，下拉框中是系统计算出来的可以发送到的节点列表
  - **特点**：由操作者从下拉框中选择要发送到的节点，系统会显示可选节点供操作者选择
  - **视频教程**：https://drive.weixin.qq.com/s?k=AOsAZQczAAYgmfqbFS
  - **适用场景**：
    - 需要操作者根据实际情况选择审批路径
    - 多个可选节点，由操作者判断选择
  - **注意事项**：
    - 如果选择的节点的接收人规则是由上一步发送人员来选择的，系统会弹出接收人选择按钮
    - 下拉框中只显示满足条件的节点
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/Img/CondModel1.png "屏幕截图.png") 
  `);s(this,"Desc2",`
  #### 手工选择模式
  - **定义**：发送后弹出页面，由操作者手动选择要到达的节点和接收人
  - **特点**：该模式多用于分合流节点，操作者可以灵活选择审批路径和接收人
  - **适用场景**：
    - 分合流节点：在异表单的合流节点上配置该模式，合流节点的操作员发送后，转到选择页面选择到达的节点
    - 协作模式：协作模式下的节点，到达的节点需要最后一个人审核，由最后一个人选择到达的节点与接收人
  - **配置方式**：
    1. 选择"发送后手工选择到达节点与接受人"模式
    2. 操作者发送后会弹出选择页面
    3. 操作者从可选节点中选择，并选择接收人
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/Img/CondModel2.png "屏幕截图.png") 
  `);s(this,"Desc3",`
  #### 按钮模式
  - **定义**：用户发送时，在发送按钮旁边显示选择按钮，点击后显示系统计算出来的可以发送到的节点列表
  - **特点**：由操作者点击按钮后选择要发送到的节点，系统会显示可选节点供操作者选择
  - **适用场景**：
    - 需要操作者根据实际情况选择审批路径
    - 多个可选节点，由操作者判断选择
  - **注意事项**：
    - 如果选择的节点的接收人规则是由上一步发送人员来选择的，系统会弹出接收人选择按钮
    - 按钮模式下，节点列表通过点击按钮显示，界面更简洁
  - **与下拉框模式的区别**：
    - 下拉框模式：节点列表直接显示在下拉框中
    - 按钮模式：节点列表通过点击按钮后显示
  `);this.PageTitle="转向规则"}Init(){this.entity=new a,this.KeyOfEn="CondModel",this.Icon="icon-directions",this.Btns=[{pageNo:"0",list:["优先级"]}],this.AddGroup("A","自动计算"),this.Blank("0","由连接线条件控制",this.Desc0),this.AddGroup("B","主观选择"),this.SingleCheckBox("2","下拉框模式","退回节点是否现在工具栏?",n.IsShowReturnNodeInToolbar,this.Desc1),this.SingleCheckBox("3","按钮模式","退回节点是否现在工具栏?",n.IsShowReturnNodeInToolbar,this.Desc3),this.Blank("1"," 发送后手工选择到达节点与接受人",this.Desc2)}AfterSave(o,i){}BtnClick(o,i,r){if(r=="优先级"){this.RefPKVal;const d=h.UrlEn("TS.WF.Template.NodeDir",this.entity.NodeID);return new l(m.OpenUrlByDrawer75,d)}if(o==i||o===r)throw new Error("Method not implemented.")}}export{N as GPE_CondModel};
