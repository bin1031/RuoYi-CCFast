import{VP as e,bF as t,cP as n,db as r,gj as i,iF as a,iP as o,rP as s}from"./mobile-app-CtoiDAbU.js";var c=class extends r{constructor(){super(`GPE_SaveAfterTodo`),this.PageTitle=`保存后做什么?`}Init(){this.entity=new l,this.KeyOfEn=`SaveAfterTodo`,this.AddGroup(`A`,`处理方式`),this.SingleRichTxt(`0`,`提示信息`,`SaveAfterDoc`,`请输入提示的信息`,this.Desc0)}AfterSave(e,t){}BtnClick(e,t,n){}Desc0=`
  #### 提示信息
  - 用户保存后，显示提示信息。
  - **示例**：感谢您的参与!!!
  - **特点**：支持富文本格式，可以显示丰富的提示内容。
  #### 使用场景
  - 调查表单：保存后提示"感谢您的参与"
  - 活动表单：保存后提示"报名成功"
  - 任何需要在保存后显示提示信息的场景
  #### 注意事项
  - 支持富文本格式
  - 建议内容简洁明了
  - 提示信息会在保存成功后立即显示
  `},l=class extends o{constructor(e){super(`TS.CCBill.GenerAskFrm`),this.setPKVal(e)}get HisUAC(){let e=new t;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){let t=new n(`Frm_GenerAskFrm`,`活动`);t.AddGroupAttr(`基本设置`),t.AddMyPK(),t.AddTBString(`FrmID`,null,`单据ID`,!0,!0,0,100,10),t.AddTBString(`FrmName`,null,`单据名称`,!0,!0,0,200,10),t.AddTBString(`FlowNo`,null,`流程编号`,!0,!0,0,100,10),t.AddTBString(`FlowName`,null,`流程名称`,!0,!0,0,200,10),t.AddDDLStringEnum(`AskFrmApp`,null,`应用类型`,`@AskBill=信息采集@AskExam=考卷测评@AskFlow=流程`,!1),t.AddDDLStringEnum(`UserType`,null,`用户类型`,`@Outside=外部用户@Inside=内部用户`,!1),t.AddDDLSysEnum(`DBTime`,0,`填写次数`,!0,!1,`DBTime`,`@0=单次@1=多次`),t.AddTBString(`Title`,null,`问卷标题`,!0,!1,0,200,10),t.AddDDLSysEnum(`AskFrmState`,0,`状态`,!1,!1,`AskFrmState`,`@0=设计中@1=运行中@2=已完成`),t.AddTBString(`SaveAfterTodo`,null,`保存之后的处理`,!1,!1,0,100,100,!0),t.AddTBString(`SaveAfterDoc`,null,`处理内容`,!1,!1,0,100,100,!0),t.AddTBInt(`WelcomeModel`,0,`欢迎词模式`,!1,!1,!1),t.AddTBString(`WelcomeDoc`,null,`欢迎词`,!1,!1,0,100,100,!0),t.AddTBDateTime(`DTFrom`,null,`日期从`,!0,!1),t.AddTBDateTime(`DTTo`,null,`到`,!0,!1),t.AddGroupAttr(`运行数据`),t.AddTBInt(`NumRelEmp`,0,`下发人数`,!0,!0),t.AddTBInt(`NumVisite`,0,`访问人数`,!0,!0),t.AddTBInt(`NumSubmit`,0,`提交人数`,!0,!0),t.AddTBFloat(`AvgCent`,0,`平均分值`,!0,!0),t.AddGroupAttr(`系统信息`),t.AddTBDateTime(`RDT`,null,`记录日期`,!0,!0),t.AddTBString(`RecNo`,null,`记录人`,!1,!1,0,200,150),t.AddTBString(`RecName`,null,`记录人名称`,!0,!0,0,200,150),t.AddGroupMethod(`问卷设置`),t.AddRM_GPE(new d,`icon-drop`),t.AddRM_GPE(new c,`icon-drop`),t.AddGroupMethod(`分享方式`);let r=new e;return r.Title=`微信二维码`,r.ClassMethod=`WXQRCode`,r.RefMethodType=a.Func,r.IsCanBatch=!1,r.IsForEns=!1,t.AddRefMethod(r),t.AddTBAtParas(500),this._enMap=t,this._enMap}async WXQRCode(){let e=new i(`BP.CCBill.AskFrm.HttpHandlerFrmAsk`);return e.AddPara(`MyPK`,this.MyPK),e.AddPara(`WebUrl`,`http://127.0.0.1`),await e.DoMethodReturnString(`GenerAskFrm_WXQRCode_Gener`)}async UrlShare(){return`http://localhost:3000/XX?AskFrmMyPK=`+this.MyPK}},u=class extends s{get GetNewEntity(){return new l}constructor(){super()}},d=class extends r{constructor(){super(`GPE_Welcome`),this.PageTitle=`欢迎词`}Init(){this.entity=new l,this.KeyOfEn=`WelcomeModel`,this.AddGroup(`A`,`欢迎词`),this.Blank(`0`,`无欢迎词,直接进入`,this.Desc0),this.SingleTextArea(`1`,`欢迎词信息`,`WelcomeDoc`,`请输入欢迎的信息`,this.Desc1),this.SingleRichTxt(`2`,`接受协议`,`WelcomeDoc`,`请输入协议内容`,this.Desc2),this.SingleRichTxt(`3`,`需要支付费用`,`WelcomeDoc`,`请输入欢迎的信息`,this.Desc3)}AfterSave(e,t){}BtnClick(e,t,n){}Desc0=`
  #### 无欢迎词，直接进入
  - 不显示欢迎信息，用户直接进入表单填写。
  - **特点**：简洁快速，无需额外步骤。
  - **适用场景**：不需要欢迎信息的场景。
  `;Desc1=`
  #### 欢迎词信息
  - 用户进入表单时，显示欢迎信息。
  - **示例**：欢迎您参与调查。
  - **特点**：简单的文本信息，可以引导用户。
  #### 使用场景
  - 调查表单：引导用户参与调查
  - 活动表单：欢迎用户参与活动
  - 任何需要显示欢迎信息的场景
  #### 注意事项
  - 支持多行文本
  - 建议内容简洁明了
  `;Desc2=`
  #### 接受协议
  - 需要用户接受协议才能进入表单。
  - **特点**：用户必须阅读并接受协议，才能继续填写表单。
  - **适用场景**：需要用户同意协议的场景。
  #### 使用场景
  - 隐私协议：需要用户同意隐私协议
  - 服务协议：需要用户同意服务协议
  - 任何需要用户确认的场景
  #### 注意事项
  - 支持富文本格式
  - 协议内容应该清晰明确
  - 用户必须接受协议才能继续
  `;Desc3=`
  #### 需要支付费用
  - 需要支付费用才能进入表单。
  - **特点**：用户必须完成支付，才能填写表单。
  - **适用场景**：需要付费才能填写的表单。
  #### 使用场景
  - 付费调查：需要支付费用才能参与调查
  - 付费活动：需要支付费用才能参与活动
  - 任何需要付费的场景
  #### 注意事项
  - 支持富文本格式
  - 需要配置支付接口
  - 用户必须完成支付才能继续
  `};export{c as i,l as n,u as r,d as t};