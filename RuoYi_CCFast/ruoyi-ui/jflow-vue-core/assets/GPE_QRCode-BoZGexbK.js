var D=Object.defineProperty;var m=(a,e,t)=>e in a?D(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var i=(a,e,t)=>m(a,typeof e!="symbol"?e+"":e,t);var h=(a,e,t)=>new Promise((o,r)=>{var c=s=>{try{p(t.next(s))}catch(n){r(n)}},l=s=>{try{p(t.throw(s))}catch(n){r(n)}},p=s=>s.done?o(s.value):Promise.resolve(s.value).then(c,l);p((t=t.apply(a,e)).next())});import{M as d,a as g}from"./MapExt-BqYiDMSK.js";import{PageBaseGroupEdit as E}from"./PageBaseGroupEdit-XA5NiGIs.js";import"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class k extends E{constructor(){super("GPE_QRCode");i(this,"Desc0",`
  #### 禁用扫码录入
  - 不使用扫码录入功能，字段需要手动输入。
  - 适用于不需要扫码录入的场景。
  #### 扫码录入说明
  - 利用扫描枪或手机扫描功能，把带有识别码的物品信息录入到系统中。
  - **应用场景**：维修工具归还流程中，当工具归还时，可以利用外置扫描枪，扫描工具上的识别码（二维码或条码），把工具的编号、名称等信息自动录入到流程表单中。
  - **优势**：提高录入效率，减少人工输入错误。
  `);i(this,"Desc1",`
  #### 二维码扫描
  - 适用于移动端，扫描二维码获得信息，进行一些操作。
  - 用户通过扫描二维码之后获得一些信息，进行一些操作。
  - 我们把这个场景叫做二维码扫描。
  #### 使用场景
  - 工具管理：扫描工具上的二维码，自动录入工具信息
  - 资产管理：扫描资产标签二维码，自动录入资产信息
  - 产品管理：扫描产品二维码，自动录入产品信息
  #### 注意事项
  - 二维码内容需要符合系统数据格式要求
  - 移动端需要支持二维码扫描功能
  - 建议二维码内容包含必要的识别信息
  `);i(this,"Desc2",`
  #### 条码扫描
  - 适用于移动端，扫描条码获得信息，进行一些操作。
  - 用户通过扫描条码之后获得一些信息，进行一些操作。
  #### 使用场景
  - 商品管理：扫描商品条码，自动录入商品信息
  - 库存管理：扫描库存条码，自动录入库存信息
  - 图书管理：扫描图书条码，自动录入图书信息
  #### 注意事项
  - 条码内容需要符合系统数据格式要求
  - 移动端需要支持条码扫描功能
  - 建议条码内容包含必要的识别信息
  - 条码通常比二维码包含的信息量更少
  `);this.PageTitle="扫码录入"}Init(){return h(this,null,function*(){this.entity=new d,this.KeyOfEn=g.DoWay,yield this.entity.InitDataForMapAttr("QRCode",this.GetRequestVal("PKVal")),this.AddGroup("A","扫码录入"),this.Blank("0","禁用",this.Desc0),this.Blank("1","二维码",this.Desc1),this.Blank("2","条码",this.Desc2)})}AfterSave(t,o){}BtnClick(t,o,r){}}export{k as GPE_QRCode};
