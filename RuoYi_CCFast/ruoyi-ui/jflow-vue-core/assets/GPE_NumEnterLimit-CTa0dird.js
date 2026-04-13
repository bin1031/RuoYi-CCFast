import{cN as e,db as t,hD as n,mD as r}from"./mobile-app-CtoiDAbU.js";var i=class extends t{constructor(){super(`GPE_NumEnterLimit`),this.PageTitle=`输入值限制`}Init(){this.entity=new r,this.KeyOfEn=n.DoWay,this.AddGroup(`A`,`数值输入值限制`),this.Blank(`0`,`禁用`,this.Desc1),this.SingleTB(`1`,`启用限制`,``,this.Desc2,`格式:0-18`)}async AfterSave(t,n){if(this.entity==null)return;let r=this.entity?.AttrOfOper,i=new e(r);await i.Retrieve(),t===`0`?i.SetPara(`NumEnterLimit`,``):i.SetPara(`NumEnterLimit`,this.entity.Tag)}BtnClick(e,t,n){}Desc1=`
  #### 禁用输入值限制
  - 不对输入值进行限制，用户可以输入任意数值。
  - 适用于不需要限制数值范围的场景。
  #### 输入值限制说明
  - **启用限制**：请按照格式输入值，比如：您的输入在18岁到40岁，请输入18-40。
  - **限制效果**：用户只能输入指定范围内的数值，超出范围会提示错误。
  `;Desc2=`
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
  `};export{i as GPE_NumEnterLimit};