var o=Object.defineProperty;var i=(e,r,t)=>r in e?o(e,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[r]=t;var a=(e,r,t)=>(i(e,typeof r!="symbol"?r+"":r,t),t);import{EntityNoName as s}from"./EntityNoName-Dlr8WPKc.js";import{UAC as m}from"./UAC-CDxo8lnT.js";import{M as p}from"./Map-R7LKWN_C.js";import"./DataType-D4WUbkqR.js";import"./entry/index-CQmH7rRW-1713343369009.js";import"./vue-D_JyjWda.js";import"./antd-CCCkxUT9.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-Dz9IKQHU.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-CewCwZkY.js";import"./Entities-Dh922teF.js";import"./Attrs-BfoAXiGu.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-BHMeXQ49.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-5S60Bf7R.js";import"./EnMapExt-CUbHpOJ7.js";import"./EntityMyPK-DhpZMrPv.js";import"./BSEntity-BP3vbkx3.js";import"./Events-D9tOL1Ad.js";class E extends s{constructor(t){super("TS.WF.Template.FlowTestParaSetting");a(this,"DescTestSysPara",`
  #### 帮助
  - 流程系统参数是流程实例在运行过程中，由外部接口传递写入的参数。
  - 参数存储在WF_GenerWorkFlow表的 AtPara字段里面，格式为 @Key1=Val1@Key2=Val2
  - 调用接口 Flow_SaveParas(workID, paras) 可以保存或者更改系统参数. 
  - 该参数可以用到，方向条件、接受人规则、表单的url参数.
  #### 填写示例
  @QingJiaTianShu=14
  #### 常见的固定参数约定.
  - 发起流程传入的嵌入模式的表单url参数. 参数键值:  
  - 示例: 

  #### 嵌入嵌入式表单url地址参数
  - 参数键值: FrmUrl
  - 示例:

  `);a(this,"TestFrmPara",`
  #### 帮助
  - 表单参数是测试的时候，为了避免重复录入在发起之前设置的默认字段值.
  - 启动流程的时候，系统自动按照设置的数据填充到节点表单，然后启动流程.
  #### 参数示例
  @XMMC=驰骋BPM工作流引擎项目
  @XMJE=100
  @XMDZ=山东济南高新区.碧桂园凤凰中心.A座1903
  
  
  `);t&&this.setPKVal(t)}get HisUAC(){const t=new m;return t.IsDelete=!1,t.IsUpdate=!0,t.IsInsert=!1,t}get EnMap(){const t=new p("WF_Flow","测试参数");return t.AddTBStringPK("No",null,"编号",!0,!0,1,3,50),t.AddTBString("Name",null,"名称",!0,!0,0,50,500),t.AddTBStringDoc("TestSysPara",null,"流程系统参数",!0,!1,!0,this.DescTestSysPara),t.AddTBStringDoc("TestFrmPara",null,"表单填充数据",!0,!1,!0,this.TestFrmPara),this._enMap=t,this._enMap}}export{E as FlowTestParaSetting};
