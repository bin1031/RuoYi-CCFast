var u=Object.defineProperty;var d=(r,e,t)=>e in r?u(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var i=(r,e,t)=>(d(r,typeof e!="symbol"?e+"":e,t),t);import{UAC as S}from"./UAC-CQQW0w-B.js";import{Map as p}from"./Map-B3DQZdLL.js";import{EntityNoName as c}from"./EntityNoName-BfU375Wb.js";import{SFDBSrcAttr as n}from"./SFDBSrc-DogFmeGs.js";import{PageBaseGroupEdit as T}from"./PageBaseGroupEdit-BS6iQcqG.js";class s extends c{constructor(e){super("TS.Sys.SFDBSrcWebApi"),e&&this.setPKVal(e)}get HisUAC(){const e=new S;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new p("Sys_SFDBSrc","webApi数据源");return e.AddTBStringPK(n.No,null,"编号",!0,!0,1,20,20),e.AddTBString(n.Name,null,"名称",!0,!1,0,30,20),e.AddTBString(n.DBSrcType,"WebApi","类型",!0,!0,0,30,20),e.AddTBString(n.ConnString,null,"连接",!0,!1,0,300,20,!0),e.AddTBString("TokenGetWay","None","Token获取方式",!1,!1,0,300,20,!0),e.AddTBString("TokenPara",null,"TokenPara",!1,!1,0,300,20,!0),e.AddRM_GPE(new a,"icon-user"),this._enMap=e,this._enMap}TestConn(){return"测试成功."}}const h=Object.freeze(Object.defineProperty({__proto__:null,SFDBSrcWebApi:s},Symbol.toStringTag,{value:"Module"}));class a extends T{constructor(){super("GPE_TokenGetWay");i(this,"Desc0",`
  #### 帮助
   - 不需要token 直接可以访问.

 `);i(this,"FixValue",`

  #### 说明
  - 访问数据固定的一个Key值.
  - 这是一个简单的加密模式.

 `);this.PageTitle="token获取方式"}Init(){this.entity=new s,this.KeyOfEn="TokenGetWay",this.AddGroup("A","token获取方式"),this.Blank("None","不需要Token",this.Desc0),this.SingleTB("FixValue","固定的参数值","TokenPara",this.FixValue,"请输入双方约定的值.")}AfterSave(t,o){if(t==o)throw new Error("Method not implemented.")}BtnClick(t,o,l){if(t==o||t===l)throw new Error("Method not implemented.")}}const k=Object.freeze(Object.defineProperty({__proto__:null,GPE_TokenGetWay:a},Symbol.toStringTag,{value:"Module"}));export{k as G,h as S};
