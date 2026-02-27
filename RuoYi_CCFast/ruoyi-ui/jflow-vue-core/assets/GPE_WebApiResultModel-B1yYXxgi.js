var u=Object.defineProperty;var m=(s,t,e)=>t in s?u(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var p=(s,t,e)=>m(s,typeof t!="symbol"?t+"":t,e);var l=(s,t,e)=>new Promise((n,a)=>{var c=i=>{try{r(e.next(i))}catch(o){a(o)}},d=i=>{try{r(e.throw(i))}catch(o){a(o)}},r=i=>i.done?n(i.value):Promise.resolve(i.value).then(c,d);r((e=e.apply(s,t)).next())});import{Y as A,H as b}from"./entry/index-D1KiW6Ye-1772173619516.js";import{PageBaseGroupEdit as h}from"./PageBaseGroupEdit-XA5NiGIs.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class R extends h{constructor(){super("GPE_WebApiResultModel");p(this,"Desc0",`
  #### 不转换，采用标准格式
  - 外部系统返回的数据已经是标准格式，不需要转换。
  - **特点**：直接使用外部系统的数据，无需转换。
  - **适用场景**：外部系统的数据格式已经是标准格式的场景。
  #### 标准格式
  \`\`\`json
  {
    "code": 200,
    "message": "执行成功",
    "data": "xxxxx"
  }
  \`\`\`
  #### 状态码说明
  - **code=200**：执行成功
  - **code=500**：执行失败
  - **code=404**：标识配置错误，没有连接
  #### 使用说明
  - 如果外部系统按照这个格式返回的数据，就不需要转换
  - 系统会直接使用返回的数据
  #### 请参考
  - ![输入图片说明](./resource/Admin/DBSrc/Dbsrc_resultObj.png "屏幕截图.png")  
  `);p(this,"Desc1",`
  #### 使用业务单元转换
  - 使用业务单元类将外部系统的数据格式转换为标准格式。
  - **特点**：可以自定义转换逻辑，灵活强大。
  - **适用场景**：外部系统的数据格式与标准格式不一致的场景。
  #### 使用说明
  - 要写一个BuessUnit类
  - 请参考：\`BP.App.Demo.WebApi.BuessUnit_LocalWebApi_ResultObj\`
  - 在这个类里，把您的格式转换为驰骋的格式返回数据
  #### 实现步骤
  1. 创建一个业务单元类
  2. 实现数据格式转换逻辑
  3. 将外部系统的数据格式转换为标准格式
  4. 返回标准格式的数据
  #### 注意事项
  - 业务单元类必须存在且可访问
  - 必须实现数据格式转换逻辑
  - 返回的数据必须是标准格式
  `);this.PageTitle="数据标准转换模式"}Init(){return l(this,null,function*(){this.entity=new A,this.KeyOfEn="WebApiResultModel",this.AddGroup("A","数据标准转换模式"),this.Blank("0","不转换,采用标准格式.",this.Desc0),this.SelectItemsByList("1","使用业务单元转换",this.Desc1,!1,yield this.GenerBuessUnit(),"WebApiResultObjEnName","WebApiResultObjEnNameT")})}GenerBuessUnit(){return l(this,null,function*(){const n=yield new b("BP.WF.HttpHandler.WF_Admin_AttrNode").DoMethodReturnJson("ActionDtl_Init");return JSON.stringify(n)})}BtnClick(e,n,a){}AfterSave(e,n){}}export{R as GPE_WebApiResultModel};
