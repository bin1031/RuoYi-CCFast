import{BT as e,VT as t,Wv as n}from"./mobile-app-B7PGQM-Z.js";var r=class extends n{constructor(){super(`GPE_FieldInputStyle`),this.PageTitle=`数值输入样式`}async Init(){this.entity=new e,this.KeyOfEn=t.DoWay,await this.entity.InitDataForMapAttr(`FieldInputStyle`,this.GetRequestVal(`PKVal`)),this.AddGroup(`A`,`数值输入样式`),this.Blank(`0`,`手动输入`,this.DescManual),this.Blank(`1`,`左右增减`,this.DescLeftRight),this.Blank(`2`,`上下按钮增减`,this.DescUpDown)}AfterSave(e,t){}BtnClick(e,t,n){}Desc0=`
  #### 数值输入样式说明
  - **功能**：提供两种输入样式，上下按钮增减和左右加减。
  - **适用字段**：一般用于数值类型的字段，比如：请假天数、采购数量等的处理字段。
  - **限制**：此功能金额类型字段除外。
  #### 运行图例
  - 上下按钮增减：光标移到当前字段时，显示上下按钮增减
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/FieldInputStyle/Img/FieldInputStyle1.png "屏幕截图.png") 
  - 左右增减
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/FieldInputStyle/Img/FieldInputStyle2.png "屏幕截图.png") 
  `;DescManual=`
  #### 手动输入
  - 标准的文本输入框，需要用户手动输入数值。
  - 适用于需要精确输入数值的场景。
  - **特点**：完全由用户控制输入，不提供快捷按钮。
  `;DescLeftRight=`
  #### 左右增减
  - 在输入框左右显示+/-按钮，点击可增减数值。
  - **特点**：按钮始终显示，方便快速调整。
  - **适用场景**：采购数量、库存数量等需要频繁调整的字段。
  #### 运行图例
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/FieldInputStyle/Img/FieldInputStyle2.png "屏幕截图.png") 
  `;DescUpDown=`
  #### 上下按钮增减
  - 光标移到当前字段时，显示上下按钮增减数值。
  - **特点**：按钮在鼠标移入时显示，节省界面空间。
  - **适用场景**：请假天数、工作时长等需要调整的字段。
  #### 运行图例
  - 上下按钮增减：光标移到当前字段时，显示上下按钮增减
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/FieldInputStyle/Img/FieldInputStyle1.png "屏幕截图.png") 
  `};export{r as GPE_FieldInputStyle};