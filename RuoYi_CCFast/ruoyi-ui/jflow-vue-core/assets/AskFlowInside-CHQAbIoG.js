import{VP as e,bF as t,cP as n,gj as r,iF as i,iP as a,rP as o}from"./mobile-app-CtoiDAbU.js";import{i as s,t as c}from"./GPE_Welcome-CJBuu4ig.js";var l=class extends a{constructor(e){super(`TS.AskFrm.AskFlowInside`),this.setPKVal(e)}get HisUAC(){let e=new t;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){let t=new n(`Frm_GenerAskFrm`,`流程内部人员`);t.AddGroupAttr(`基本设置`),t.AddMyPK(),t.AddTBString(`FrmID`,null,`单据ID`,!0,!0,0,100,10),t.AddTBString(`FrmName`,null,`单据名称`,!0,!0,0,200,10),t.AddTBString(`Title`,null,`问卷标题`,!0,!1,0,300,10),t.AddDDLSysEnum(`AskFrmState`,0,`状态`,!0,!0,`AskFrmState`,`@0=设计中@1=运行中@2=已完成`),t.AddDDLSysEnum(`DBTime`,0,`次数模式`,!0,!1,`DBTime`,`@0=单次@1=多次`),t.SetHelperAlert(`DBTime`,` 
    ##### 单次
    - 说明:一个账号一个活动仅填写一次.
    - 比如:
    - 1. 员工家庭信息采集表
    - 2. 关于xxx的征集意见.
    - 3. 年度绩效考核自评
    - 4. 员工满意度调查
    ##### 多次
    - 说明：一个账号可以填写多次.
    - 比如:
    - 1.内部建议箱.
    - 2.项目进度更新
    - 3.日常工作汇报.
    `),t.AddTBString(`SaveAfterTodo`,null,`保存之后的处理`,!1,!1,0,100,100,!0),t.AddTBString(`SaveAfterDoc`,null,`处理内容`,!1,!1,0,100,100,!0),t.AddTBInt(`WelcomeModel`,0,`欢迎词模式`,!1,!1,!1),t.AddTBString(`WelcomeDoc`,null,`欢迎词`,!1,!1,0,100,100,!0),t.AddTBDateTime(`DTFrom`,null,`日期从`,!0,!1),t.AddTBDateTime(`DTTo`,null,`到`,!0,!1),t.AddGroupAttr(`运行数据`),t.AddTBInt(`NumVisite`,0,`访问人数`,!0,!0),t.AddTBInt(`NumSubmit`,0,`提交人数`,!0,!0),t.AddTBFloat(`AvgCent`,0,`平均分值`,!0,!0),t.AddGroupAttr(`系统信息`),t.AddTBDateTime(`RDT`,null,`记录日期`,!0,!0),t.AddTBString(`RecNo`,null,`记录人`,!1,!1,0,200,150),t.AddTBString(`RecName`,null,`记录人名称`,!0,!0,0,200,150),t.AddTBAtParas(500),t.AddGroupMethod(`问卷设置`),t.AddRM_GPE(new c,`icon-drop`),t.AddRM_GPE(new s,`icon-drop`),t.AddGroupMethod(`分享方式`);let r=new e;return r.Title=`微信二维码`,r.ClassMethod=`WXQRCode`,r.RefMethodType=i.Func,r.IsCanBatch=!1,r.IsForEns=!1,t.AddRefMethod(r),t.AddRM_EnOnly(`下发`,`TS.AskFrm.RelToEmp`,`@MyPK`,`icon-plane`),this._enMap=t,this._enMap}async WXQRCode(){let e=new r(`BP.CCBill.AskFrm.HttpHandlerFrmAsk`);return e.AddPara(`MyPK`,this.MyPK),e.AddPara(`WebUrl`,`http://wwww:9090/`),await e.DoMethodReturnString(`GenerAskFrm_WXQRCode_Gener`)}},u=class extends o{get GetNewEntity(){return new l}constructor(){super()}};export{l as AskFlowInside,u as GenerAskFrms};