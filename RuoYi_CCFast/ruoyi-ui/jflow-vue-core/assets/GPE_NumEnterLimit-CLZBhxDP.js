var h=Object.defineProperty;var l=(i,e,t)=>e in i?h(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var u=(i,e,t)=>l(i,typeof e!="symbol"?e+"":e,t);var c=(i,e,t)=>new Promise((n,a)=>{var s=r=>{try{o(t.next(r))}catch(p){a(p)}},m=r=>{try{o(t.throw(r))}catch(p){a(p)}},o=r=>r.done?n(r.value):Promise.resolve(r.value).then(s,m);o((t=t.apply(i,e)).next())});import{bj as E}from"./entry/index-D1KiW6Ye-1772173619516.js";import{M as f,a as y}from"./MapExt-BqYiDMSK.js";import{PageBaseGroupEdit as A}from"./PageBaseGroupEdit-XA5NiGIs.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class G extends A{constructor(){super("GPE_NumEnterLimit");u(this,"Desc1",`
  #### 禁用输入值限制
  - 不对输入值进行限制，用户可以输入任意数值。
  - 适用于不需要限制数值范围的场景。
  #### 输入值限制说明
  - **启用限制**：请按照格式输入值，比如：您的输入在18岁到40岁，请输入18-40。
  - **限制效果**：用户只能输入指定范围内的数值，超出范围会提示错误。
  `);u(this,"Desc2",`
  #### 启用输入值限制
  - 设置数值范围，限制用户只能输入指定范围内的数值。
  - **格式要求**：最小值-最大值（用半角减号连接，中间不要有空格）
  - **格式示例**：18-40、0-100、1-1000等
  #### 配置规则
  1. 请按照格式输入值，比如：您的输入在18岁到40岁，请输入18-40。
  2. 中间不要有空格，区分大小写，不能用全角的减号。
  3. 如果您会写正则表达式，您也可以使用绑定函数正则来实现。
  #### 使用示例
  - **年龄限制**：18-65（限制输入18到65之间的数值）
  - **数量限制**：1-100（限制输入1到100之间的数值）
  - **金额限制**：0-10000（限制输入0到10000之间的数值）
  #### 注意事项
  - 最小值必须小于最大值
  - 支持整数和小数
  - 超出范围的输入会被拒绝并提示错误
  - 限制值会保存到字段的参数字段中
  `);this.PageTitle="输入值限制"}Init(){this.entity=new f,this.KeyOfEn=y.DoWay,this.AddGroup("A","数值输入值限制"),this.Blank("0","禁用",this.Desc1),this.SingleTB("1","启用限制","",this.Desc2,"格式:0-18")}AfterSave(t,n){return c(this,null,function*(){var m;if(this.entity==null)return;const a=(m=this.entity)==null?void 0:m.AttrOfOper,s=new E(a);yield s.Retrieve(),t==="0"?s.SetPara("NumEnterLimit",""):s.SetPara("NumEnterLimit",this.entity.Tag),n!=null})}BtnClick(t,n,a){}}export{G as GPE_NumEnterLimit};
