import{BT as e,VT as t,Wv as n,kA as r}from"./mobile-app-B7PGQM-Z.js";var i=class extends n{constructor(){super(`GPE_NumSteplength`),this.PageTitle=`步长输入`}Init(){this.entity=new e,this.KeyOfEn=t.DoWay,this.AddGroup(`A`,`数值输入值限制`),this.Blank(`0`,`禁用步长`,this.Desc1),this.SingleTB(`1`,`启用步长输入`,t.Tag,this.Desc2,`格式:0.5`)}BtnClick(e,t,n){}async AfterSave(e,t){if(this.entity==null)return;let n=this.entity?.AttrOfOper,i=new r(n);await i.Retrieve(),e===`0`?i.SetPara(`NumSteplength`,``):i.SetPara(`NumSteplength`,this.entity.Tag)}Desc1=`
  #### 禁用步长输入
  - 不使用步长输入功能，文本框不显示+/-图标，需要手动输入数值。
  - 适用于需要精确输入数值的场景。
  #### 步长输入说明
  - **定义**：为了方便用户数据采集，使用+/-符号来完成文本框的数值数据录入，点击+/-一次的增量或者减量数据。
  - **示例**：设置步长为10，每点击一次+，文本框的数值就在原来的数据上增加10。
  - **禁用步长**：文本框不使用+/-图标，不启用步长功能。
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/NumSteplength/Img/NumSteplength.png "屏幕截图.png")
  `;Desc2=`
  #### 启用步长输入
  - 设置步长值，文本框显示+/-图标，点击时按步长增减数值。
  - **步长格式**：请输入步长参数，不能为0或负数。
  - **格式示例**：0.5、1、10、100等
  #### 使用示例
  - **步长为1**：点击+，数值增加1；点击-，数值减少1
  - **步长为10**：点击+，数值增加10；点击-，数值减少10
  - **步长为0.5**：点击+，数值增加0.5；点击-，数值减少0.5
  #### 注意事项
  - 步长值不能为0或负数
  - 支持整数和小数
  - 步长值会保存到字段的参数字段中
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/NumSteplength/Img/NumSteplength.png "屏幕截图.png")
  `};export{i as GPE_NumSteplength};