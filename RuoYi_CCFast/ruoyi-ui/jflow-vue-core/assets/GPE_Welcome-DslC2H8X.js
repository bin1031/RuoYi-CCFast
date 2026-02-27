var f=Object.defineProperty;var h=(r,e,t)=>e in r?f(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var l=(r,e,t)=>h(r,typeof e!="symbol"?e+"":e,t);var i=(r,e,t)=>new Promise((n,a)=>{var T=s=>{try{o(t.next(s))}catch(u){a(u)}},p=s=>{try{o(t.throw(s))}catch(u){a(u)}},o=s=>s.done?n(s.value):Promise.resolve(s.value).then(T,p);o((t=t.apply(r,e)).next())});import{o as D,U as S,h as g,i as B,j as y,H as M,n as P}from"./entry/index-D1KiW6Ye-1772173619516.js";import{PageBaseGroupEdit as A}from"./PageBaseGroupEdit-XA5NiGIs.js";class c extends A{constructor(){super("GPE_SaveAfterTodo");l(this,"Desc0",`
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
  `);this.PageTitle="保存后做什么?"}Init(){this.entity=new d,this.KeyOfEn="SaveAfterTodo",this.AddGroup("A","处理方式"),this.SingleRichTxt("0","提示信息","SaveAfterDoc","请输入提示的信息",this.Desc0)}AfterSave(t,n){}BtnClick(t,n,a){}}const I=Object.freeze(Object.defineProperty({__proto__:null,GPE_SaveAfterTodo:c},Symbol.toStringTag,{value:"Module"}));class d extends D{constructor(e){super("TS.CCBill.GenerAskFrm"),this.setPKVal(e)}get HisUAC(){const e=new S;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new g("Frm_GenerAskFrm","活动");e.AddGroupAttr("基本设置"),e.AddMyPK(),e.AddTBString("FrmID",null,"单据ID",!0,!0,0,100,10),e.AddTBString("FrmName",null,"单据名称",!0,!0,0,200,10),e.AddTBString("FlowNo",null,"流程编号",!0,!0,0,100,10),e.AddTBString("FlowName",null,"流程名称",!0,!0,0,200,10),e.AddDDLStringEnum("AskFrmApp",null,"应用类型","@AskBill=信息采集@AskExam=考卷测评@AskFlow=流程",!1),e.AddDDLStringEnum("UserType",null,"用户类型","@Outside=外部用户@Inside=内部用户",!1),e.AddDDLSysEnum("DBTime",0,"填写次数",!0,!1,"DBTime","@0=单次@1=多次"),e.AddTBString("Title",null,"问卷标题",!0,!1,0,200,10),e.AddDDLSysEnum("AskFrmState",0,"状态",!1,!1,"AskFrmState","@0=设计中@1=运行中@2=已完成"),e.AddTBString("SaveAfterTodo",null,"保存之后的处理",!1,!1,0,100,100,!0),e.AddTBString("SaveAfterDoc",null,"处理内容",!1,!1,0,100,100,!0),e.AddTBInt("WelcomeModel",0,"欢迎词模式",!1,!1,!1),e.AddTBString("WelcomeDoc",null,"欢迎词",!1,!1,0,100,100,!0),e.AddTBDateTime("DTFrom",null,"日期从",!0,!1),e.AddTBDateTime("DTTo",null,"到",!0,!1),e.AddGroupAttr("运行数据"),e.AddTBInt("NumRelEmp",0,"下发人数",!0,!0),e.AddTBInt("NumVisite",0,"访问人数",!0,!0),e.AddTBInt("NumSubmit",0,"提交人数",!0,!0),e.AddTBFloat("AvgCent",0,"平均分值",!0,!0),e.AddGroupAttr("系统信息"),e.AddTBDateTime("RDT",null,"记录日期",!0,!0),e.AddTBString("RecNo",null,"记录人",!1,!1,0,200,150),e.AddTBString("RecName",null,"记录人名称",!0,!0,0,200,150),e.AddGroupMethod("问卷设置"),e.AddRM_GPE(new m,"icon-drop"),e.AddRM_GPE(new c,"icon-drop"),e.AddGroupMethod("分享方式");const t=new B;return t.Title="微信二维码",t.ClassMethod="WXQRCode",t.RefMethodType=y.Func,t.IsCanBatch=!1,t.IsForEns=!1,e.AddRefMethod(t),e.AddTBAtParas(500),this._enMap=e,this._enMap}WXQRCode(){return i(this,null,function*(){const e=new M("BP.CCBill.AskFrm.HttpHandlerFrmAsk");return e.AddPara("MyPK",this.MyPK),e.AddPara("WebUrl","http://127.0.0.1"),yield e.DoMethodReturnString("GenerAskFrm_WXQRCode_Gener")})}UrlShare(){return i(this,null,function*(){return"http://localhost:3000/XX?AskFrmMyPK="+this.MyPK})}}class G extends P{get GetNewEntity(){return new d}constructor(){super()}}const k=Object.freeze(Object.defineProperty({__proto__:null,GenerAskFrm:d,GenerAskFrms:G},Symbol.toStringTag,{value:"Module"}));class m extends A{constructor(){super("GPE_Welcome");l(this,"Desc0",`
  #### 无欢迎词，直接进入
  - 不显示欢迎信息，用户直接进入表单填写。
  - **特点**：简洁快速，无需额外步骤。
  - **适用场景**：不需要欢迎信息的场景。
  `);l(this,"Desc1",`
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
  `);l(this,"Desc2",`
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
  `);l(this,"Desc3",`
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
  `);this.PageTitle="欢迎词"}Init(){this.entity=new d,this.KeyOfEn="WelcomeModel",this.AddGroup("A","欢迎词"),this.Blank("0","无欢迎词,直接进入",this.Desc0),this.SingleTextArea("1","欢迎词信息","WelcomeDoc","请输入欢迎的信息",this.Desc1),this.SingleRichTxt("2","接受协议","WelcomeDoc","请输入协议内容",this.Desc2),this.SingleRichTxt("3","需要支付费用","WelcomeDoc","请输入欢迎的信息",this.Desc3)}AfterSave(t,n){}BtnClick(t,n,a){}}const R=Object.freeze(Object.defineProperty({__proto__:null,GPE_Welcome:m},Symbol.toStringTag,{value:"Module"}));export{m as G,c as a,G as b,d as c,I as d,k as e,R as f};
