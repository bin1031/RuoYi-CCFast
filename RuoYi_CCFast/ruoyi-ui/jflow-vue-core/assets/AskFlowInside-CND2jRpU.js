var o=(s,e,d)=>new Promise((t,a)=>{var u=r=>{try{n(d.next(r))}catch(l){a(l)}},A=r=>{try{n(d.throw(r))}catch(l){a(l)}},n=r=>r.done?t(r.value):Promise.resolve(r.value).then(u,A);n((d=d.apply(s,e)).next())});import{p as i,U as m,h as T,i as p,j as f,H as c,o as B}from"./entry/index-BxABNOAN-1767487484436.js";import{G as M,a as D}from"./GPE_Welcome-ClnjjLAP.js";import"./vue-3QyFLXOr.js";import"./antd-D6ttgieH.js";import"./PageBaseGroupEdit-DtM3K1mU.js";import"./Help-D0bDMZWg.js";class S extends i{constructor(e){super("TS.AskFrm.AskFlowInside"),this.setPKVal(e)}get HisUAC(){const e=new m;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new T("Frm_GenerAskFrm","流程内部人员");e.AddGroupAttr("基本设置"),e.AddMyPK(),e.AddTBString("FrmID",null,"单据ID",!0,!0,0,100,10),e.AddTBString("FrmName",null,"单据名称",!0,!0,0,200,10),e.AddTBString("Title",null,"问卷标题",!0,!1,0,300,10),e.AddDDLSysEnum("AskFrmState",0,"状态",!0,!0,"AskFrmState","@0=设计中@1=运行中@2=已完成"),e.AddDDLSysEnum("DBTime",0,"次数模式",!0,!1,"DBTime","@0=单次@1=多次"),e.SetHelperAlert("DBTime",` 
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
    `),e.AddTBString("SaveAfterTodo",null,"保存之后的处理",!1,!1,0,100,100,!0),e.AddTBString("SaveAfterDoc",null,"处理内容",!1,!1,0,100,100,!0),e.AddTBInt("WelcomeModel",0,"欢迎词模式",!1,!1,!1),e.AddTBString("WelcomeDoc",null,"欢迎词",!1,!1,0,100,100,!0),e.AddTBDateTime("DTFrom",null,"日期从",!0,!1),e.AddTBDateTime("DTTo",null,"到",!0,!1),e.AddGroupAttr("运行数据"),e.AddTBInt("NumVisite",0,"访问人数",!0,!0),e.AddTBInt("NumSubmit",0,"提交人数",!0,!0),e.AddTBFloat("AvgCent",0,"平均分值",!0,!0),e.AddGroupAttr("系统信息"),e.AddTBDateTime("RDT",null,"记录日期",!0,!0),e.AddTBString("RecNo",null,"记录人",!1,!1,0,200,150),e.AddTBString("RecName",null,"记录人名称",!0,!0,0,200,150),e.AddTBAtParas(500),e.AddGroupMethod("问卷设置"),e.AddRM_GPE(new M,"icon-drop"),e.AddRM_GPE(new D,"icon-drop"),e.AddGroupMethod("分享方式");const t=new p;return t.Title="微信二维码",t.ClassMethod="WXQRCode",t.RefMethodType=f.Func,t.IsCanBatch=!1,t.IsForEns=!1,e.AddRefMethod(t),e.AddRM_EnOnly("下发","TS.AskFrm.RelToEmp","@MyPK","icon-plane"),this._enMap=e,this._enMap}WXQRCode(){return o(this,null,function*(){const e=new c("BP.CCBill.AskFrm.HttpHandlerFrmAsk");return e.AddPara("MyPK",this.MyPK),e.AddPara("WebUrl","http://wwww:9090/"),yield e.DoMethodReturnString("GenerAskFrm_WXQRCode_Gener")})}}class g extends B{get GetNewEntity(){return new S}constructor(){super()}}export{S as AskFlowInside,g as GenerAskFrms};
