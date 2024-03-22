var m=Object.defineProperty;var p=(o,e,t)=>e in o?m(o,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[e]=t;var i=(o,e,t)=>(p(o,typeof e!="symbol"?e+"":e,t),t);import{PageBaseGroupEdit as n}from"./PageBaseGroupEdit-BS6iQcqG.js";import{Node as h}from"./Node-CAUAMIBI.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-VNcEBa-D.js";import"./entry/index-B8LV66Yq-1711106914228.js";import"./vue-DQhlw3Fp.js";import"./antd-bxgYqXvL.js";import"./DataType-DAH1XG6G.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-BIkSBShB.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Help-B-ydULcp.js";import"./UAC-CQQW0w-B.js";import"./Map-B3DQZdLL.js";import"./Attrs-BA5LgYJz.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-DeGrIgTa.js";import"./RefMethod-pkK99_Sa.js";import"./Config-B_WBn3-T.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Cc8NRwXN.js";import"./EnMapExt-25wET449.js";import"./EntityNodeID-DXloSGM-.js";import"./Entities-B_wY8bsy.js";class U extends n{constructor(){super("GPE_OvertimeRole");i(this,"Desc0",`
  #### 帮助
   - 超时的时候一直处理超时的状态。

 `);i(this,"Desc1",`
  #### 帮助
   
   - 超时了当前节点自动运动到下一个环节，如果要控制特定的条件下不向下运动，就需要在当前节点的发送前事件里编写相关的业务逻辑。
   - 自动向下运动需要明确下一个节点的接受人，与到达的节点，所以一下两种行为不能自动向下运动。
   - 当前节点的方向条件控制规则是选择的模式.
   - 到达的节点的接受人规则是上一个节点选择的.
   
 `);i(this,"Desc2",`
  #### 帮助
   - 超时自动跳转到指定的节点。

 
 `);i(this,"Desc3",`
  #### 帮助
   - 接受输入的必须是人员的工作帐号。
   - 如果有多个人元用半角的逗号分开，比如: zhangsan,lisi。
   - 超时后就自动的把工作移交给指定的人员。
  
  `);i(this,"Desc4",`
  #### 帮助
   - 接受输入的必须是人员的工作帐号。
   - 如果有多个人元用半角的逗号分开，比如: zhangsan,lisi。
   - 超时后，系统就会向这些人员发送消息提醒。
  
  `);i(this,"Desc5",`
  #### 帮助
   - 超时后就自动删除当前的流程。
     
  `);i(this,"ExecSQL",`
  #### 帮助
   - 当前的的sql支持ccbpm的表达式.比如:@WebUser.No,@WebUser.Name,@WebUser.DeptNo,@WebUser.OrgNo
   - 执行SQL,处理业务逻辑.
  `);this.PageTitle="超时处理规则"}Init(){this.entity=new h,this.KeyOfEn="OutTimeDeal",this.AddGroup("A","超时处理规则"),this.Blank("0","不处理",this.Desc0),this.Blank("1","自动向下运动",this.Desc1),this.SingleDDLSQL("2","跳转到指定的节点","DoOutTime",this.Desc2,"SELECT NodeID as No,CONCAT(NodeID,'-',Name) AS Name FROM WF_Node WHERE FK_Flow='@FK_Flow'",!1),this.SingleTB("3","移交给指定的人员","DoOutTime",this.Desc3,"输入人员编号"),this.SingleTB("4","给指定的人员发送消息.","DoOutTime",this.Desc4,"输入人员编号"),this.Blank("5","删除流程",this.Desc5),this.SingleTBSQL("6","按SQL","DoOutTime",this.ExecSQL)}AfterSave(t,r){if(t==r)throw new Error("Method not implemented.")}BtnClick(t,r,s){if(t==r||t===s)throw new Error("Method not implemented.")}}export{U as GPE_OvertimeRole};
