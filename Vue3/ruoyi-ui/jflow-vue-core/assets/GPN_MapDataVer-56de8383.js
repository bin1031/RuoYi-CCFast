var D=Object.defineProperty;var i=(t,F,u)=>F in t?D(t,F,{enumerable:!0,configurable:!0,writable:!0,value:u}):t[F]=u;var s=(t,F,u)=>(i(t,typeof F!="symbol"?F+"":F,u),u);var e=(t,F,u)=>new Promise((a,r)=>{var o=E=>{try{C(u.next(E))}catch(B){r(B)}},A=E=>{try{C(u.throw(E))}catch(B){r(B)}},C=E=>E.done?a(E.value):Promise.resolve(E.value).then(o,A);C((u=u.apply(t,F)).next())});import{PageBaseGroupNew as n,GPNReturnObj as p,GPNReturnType as m}from"./PageBaseGroupNew-ce9e7eba.js";import c from"./BSEntity-ef077e23.js";import"./Group-ab70f402.js";import"./Page-b6f6a824.js";import"./EnumLab-bbec08b6.js";import"./index-4c6da1f8.js";import"./ParamsUtils-3cbc5822.js";import"./ParamUtils-cdc24dd6.js";class y extends n{constructor(){super("GPN_MapDataVer");s(this,"Docs0",`
  #### \u5E2E\u52A9
  - \u8868\u5355\u7248\u672C.
  - \u8BB0\u5F55\u8868\u5355\u76EE\u524D\u7684\u7248\u672C\u53F7\u3002\u5305\u62EC\u521B\u5EFA\u4EBA\uFF0C\u521B\u65B0\u65F6\u95F4\u7B49\u4FE1\u606F\u3002
  - \u5F53\u8868\u5355\u589E\u52A0\u4E86\u5B57\u6BB5\u540E\uFF0C\u53EF\u4EE5\u521B\u5EFA\u65B0\u7684\u7248\u672C\uFF0C\u800C\u518D\u8FD0\u884C\u6B64\u8868\u5355\u65F6\uFF0C\u6240\u8FD0\u884C\u7684\u7248\u672C\u53F7\u5C31\u4E3A\u65B0\u7684\u7248\u672C\u53F7\u3002
  - \u5728\u4E00\u4E2A\u65F6\u95F4\u5185\u53EA\u6709\u4E00\u4E2A\u8FD0\u884C\u7684\u7248\u672C\uFF0C\u6240\u8FD0\u884C\u7684\u7248\u672C\u4E0D\u4E00\u5B9A\u662F\u6700\u65B0\u7684\u7248\u672C\u3002
  
  #### \u5E94\u7528\u573A\u666F
  - \u6BD4\u5982\u51FA\u5E93\u6D41\u7A0B\uFF0C\u5F53\u8FD0\u884C\u4E00\u6BB5\u65F6\u95F4\u540E\uFF0C\u9700\u8981\u589E\u52A0\u51FA\u5E93\u5546\u54C1\u6279\u53F7\u3002\u5F53\u5728\u8868\u5355\u4E2D\u589E\u52A0\u8FD9\u4E2A\u5B57\u6BB5\u540E\uFF0C\u5C31\u53EF\u4EE5\u5728\u8868\u5355\u5C5E\u6027\u4E2D\u589E\u52A0\u4E00\u4E2A\u65B0\u7684\u7248\u672C\u53F7\u3002
  - \u90A3\u4E48\u518D\u8FDB\u884C\u51FA\u5E93\u64CD\u4F5C\u65F6\uFF0C\u5C31\u8FD0\u884C\u65B0\u7248\u672C\u7684\u8868\u5355\u3002

  #### \u6570\u636E\u7ED3\u6784

  - \u65B0\u589E\u6570\u636E\u7248\u672C\u540E\uFF0C\u6570\u636E\u4FE1\u606F\u5B58\u5165\u5230AtPara\u5B57\u6BB5\u91CC.

`);this.PageTitle="\u65B0\u5EFA\u8868\u5355\u7248\u672C",this.ForEntityClassID="TS.FrmUI.MapDataVer"}Init(){this.AddGroup("A","\u65B0\u5EFA\u8868\u5355\u7248\u672C"),this.AddBlank("0","\u65B0\u5EFA\u8868\u5355\u7248\u672C",this.Docs0)}GenerSorts(){return e(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(u,a,r,o,A){return e(this,null,function*(){if(window.confirm("\u60A8\u786E\u5B9A\u8981\u521B\u5EFA\u65B0\u7248\u672C\u5417\uFF1F")==!1)return;const C=this.RequestVal("RefPKVal"),E=new c("BP.Sys.MapData",C);yield E.Init();const B=yield E.DoMethodReturnString("CreateMapDataVer");return new p(m.Message,B)})}}export{y as GPN_MapDataVer};
