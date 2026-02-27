var l=Object.defineProperty;var m=(a,e,t)=>e in a?l(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var i=(a,e,t)=>m(a,typeof e!="symbol"?e+"":e,t);var o=(a,e,t)=>new Promise((r,n)=>{var D=s=>{try{p(t.next(s))}catch(c){n(c)}},h=s=>{try{p(t.throw(s))}catch(c){n(c)}},p=s=>s.done?r(s.value):Promise.resolve(s.value).then(D,h);p((t=t.apply(a,e)).next())});import{M as B,a as k}from"./MapExt-BqYiDMSK.js";import{PageBaseGroupEdit as d}from"./PageBaseGroupEdit-XA5NiGIs.js";import"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class K extends d{constructor(){super("GPE_KeepSecret");i(this,"Desc0",`
  #### 不设置保密格式
  - 不进行保密处理，字段值完整显示。
  - 适用于非敏感信息字段。
  - **注意**：对于敏感信息，建议设置相应的保密格式以保护用户隐私。
  `);i(this,"DescIDCard",`
  #### 身份证格式
  - 在只读模式下，隐藏身份证号码的中间部分，只显示前几位和后几位。
  - **显示格式**：110101********1234（前6位 + 星号 + 后4位）
  - **使用场景**：身份证号码、证件号码等敏感字段。
  - **保护效果**：防止身份证号码被完整查看，保护用户隐私。
  #### 注意事项
  - 仅在只读模式下生效，编辑模式下显示完整内容。
  - 适用于18位身份证号码格式。
  `);i(this,"DescTel",`
  #### 手机号格式
  - 在只读模式下，隐藏手机号码的中间部分，只显示前3位和后4位。
  - **显示格式**：138****5678（前3位 + 星号 + 后4位）
  - **使用场景**：手机号码、联系电话等敏感字段。
  - **保护效果**：防止手机号码被完整查看，保护用户隐私。
  #### 注意事项
  - 仅在只读模式下生效，编辑模式下显示完整内容。
  - 适用于11位手机号码格式。
  `);i(this,"DescBank",`
  #### 银行卡号格式
  - 在只读模式下，隐藏银行卡号的中间部分，只显示前4位和后4位。
  - **显示格式**：6222****1234（前4位 + 星号 + 后4位）
  - **使用场景**：银行卡号、账户号码等敏感字段。
  - **保护效果**：防止银行卡号被完整查看，保护用户隐私。
  #### 注意事项
  - 仅在只读模式下生效，编辑模式下显示完整内容。
  - 适用于各种长度的银行卡号格式。
  `);this.PageTitle="保密格式"}Init(){return o(this,null,function*(){this.entity=new B,this.KeyOfEn=k.DoWay,yield this.entity.InitDataForMapAttr("KeepSecret",this.GetRequestVal("PKVal"),"None"),this.AddGroup("A","保密格式"),this.Blank("None","不设置",this.Desc0),this.Blank("IDCard","身份证格式",this.DescIDCard),this.Blank("Tel","手机号格式",this.DescTel),this.Blank("Bank","银行卡号格式",this.DescBank)})}BtnClick(t,r,n){}AfterSave(t,r){return o(this,null,function*(){})}}export{K as GPE_KeepSecret};
