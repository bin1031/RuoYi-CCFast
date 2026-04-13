import{JD as e,YD as t,bF as n,cP as r}from"./mobile-app-CtoiDAbU.js";var i=class{static AlertModel=`AlertModel`;static AlertPlacement=`AlertPlacement`;static AlertIsSound=`AlertIsSound`;static AlertSpace=`AlertSpace`},a=class extends t{constructor(e){super(`TS.WF.NodeMsgAlertRole`),e&&(this.NodeID=e)}get HisUAC(){let e=new n;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){let e=new r(`WF_Node`,`提醒规则`);return e.AddTBIntPK(`NodeID`,0,`节点ID`),e.AddDDLSysEnum(i.AlertModel,0,`提醒模式`,!0,!0,`AlertModel`,`@0=不提醒@1=单次提醒@2=2次提醒@3=3次提醒@4=持续提醒`),e.SetHelperAlert(i.AlertModel,`#### 提醒规则说明

- **不提醒**：不发送任何提醒。
- **单次提醒**：仅提醒一次。
- **2次/3次提醒**：首次提醒后，按“持续间隔”再次提醒 1 或 2 次。
- **持续提醒**：每隔设定时间持续提醒。
- 持续间隔默认30分钟。
- 消息音提示默认为关闭，可手动开启。
`),e.AddDDLSysEnum(i.AlertPlacement,0,`弹出位置`,!0,!0,`AlertPlacement`,`@0=右上角@1=左上角@2=右下角@3=左下角@4=上面@5=下面`),e.SetHelperAlert(i.AlertPlacement,`#### 弹出位置说明

用于配置消息提醒弹窗（通知框）的弹出位置，默认是右上角。
可根据实际需要选择合适的弹出位置。

- **右上角**：在右上角弹出消息提醒。
- **左上角**：在左上角弹出消息提醒。
- **右下角**：在右下角弹出消息提醒。
- **左下角**：在左下角弹出消息提醒。
- **上面**：在上面弹出消息提醒。
- **下面**：在下面弹出消息提醒。`),e.AddBoolean(i.AlertIsSound,!1,`是否播放消息(语音播报)`,!0,!0),e.AddTBInt(i.AlertSpace,30,`持续间隔(分钟)`,!0,!1),e.SetHelperAlert(i.AlertSpace,`#### 持续间隔说明

持续间隔用于设置消息提醒或通知的频率，表示每隔多少分钟进行一次提醒。
例如设置为30分钟，则每30分钟提醒一次。
可根据实际需要配置合适的提醒频率，默认值为30分钟。
`),this._enMap=e,this._enMap}},o=class extends e{get GetNewEntity(){return new a}constructor(){super()}};export{a as NodeMsgAlertRole,i as NodeMsgAlertRoleAttr,o as NodeMsgAlertRoles};