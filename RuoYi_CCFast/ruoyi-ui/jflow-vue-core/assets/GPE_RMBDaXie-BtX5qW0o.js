var c=Object.defineProperty;var B=(a,i,e)=>i in a?c(a,i,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[i]=e;var g=(a,i,e)=>B(a,typeof i!="symbol"?i+"":i,e);var o=(a,i,e)=>new Promise((r,p)=>{var D=t=>{try{s(e.next(t))}catch(n){p(n)}},M=t=>{try{s(e.throw(t))}catch(n){p(n)}},s=t=>t.done?r(t.value):Promise.resolve(t.value).then(D,M);s((e=e.apply(a,i)).next())});import{y as R}from"./entry/index-D1KiW6Ye-1772173619516.js";import{M as X,a as m}from"./MapExt-BqYiDMSK.js";import{PageBaseGroupEdit as F}from"./PageBaseGroupEdit-XA5NiGIs.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class I extends F{constructor(){super("GPE_RMBDaXie");g(this,"Desc0",`
  #### 人民币大写功能
  - **定义**：当前输入金额类型的数据，要实现对其他只读的文本框进行大写输出（在一个金额类型或者数值类型的字段输入时自动在另外一个文本框上显示该输入值的人民币大写）。
  - **设置过程**：
    1. 创建一个大写输出的文本框
    2. 设置只读状态
    3. 在需要转大小写的字段上点击属性
    4. 设置人民币大写，选择输出人民币大写的字段
  - **示例**：**合同付款金额**需要转人民币大写，就可以在**合同付款金额**的字段属性中 => 基本设置 => 人民币大写 => 选择只读的人民币大写字段，选择输出人民币大写的字段点击保存即可。
  - **应用场景**：银行、单位和个人在填写各种票据和结算凭证时必须遵守严格的标准和规范。
  #### 配置步骤
  1. 创建一个文本类型字段，用于显示人民币大写（如：合同付款金额大写）
  2. 将该字段设置为只读状态
  3. 在需要转换的金额字段上，进入属性设置
  4. 选择"人民币大写"选项
  5. 选择刚才创建的只读字段作为输出字段
  6. 保存配置
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/RMBDaXie/Img/RMBDaXieyanshi.png "屏幕截图.png") 
  #### 配置图
  - 配置图例1
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/RMBDaXie/Img/RMBDaXie2.png "屏幕截图.png") 
  - 配置图例2
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/RMBDaXie/Img/RMBDaXie1.png "屏幕截图.png") 
  - 配置图例3
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/RMBDaXie/Img/RMBDaXie.png "屏幕截图.png") 
  - 运行图例
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/RMBDaXie/Img/RMBDaXieyanshi.png "屏幕截图.png") 
  #### 转换规则
  - 系统会自动将阿拉伯数字转换为中文大写
  - 支持整数和小数的转换
  - 符合银行票据填写规范
  `);g(this,"Desc1",`
  #### 帮助
   - 不启用：不对其他文本框实现大写转换.
   - 人民币大写：当前输入金额类型的数据，要实现对其他只读的文本框进行大写输出。
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/RMBDaXie/Img/RMBDaXieyanshi.png "屏幕截图.png") 
  `);this.PageTitle="人民币大写"}Init(){return o(this,null,function*(){this.entity=new X,this.KeyOfEn=m.DoWay,yield this.entity.InitDataForMapAttr("RMBDaXie",this.GetRequestVal("PKVal")),this.AddGroup("A","人民币大写"),this.Blank("0","不启用",this.Desc0),this.SingleDDLSQL("1","选择只读的人民币大写字段",m.Tag,this.Desc0,R.SQLOfRMBDaXie,!1)})}AfterSave(e,r){}BtnClick(e,r,p){}}export{I as GPE_RMBDaXie};
