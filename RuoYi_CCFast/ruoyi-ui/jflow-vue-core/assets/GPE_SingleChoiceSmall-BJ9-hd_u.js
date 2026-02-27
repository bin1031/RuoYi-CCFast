var r=Object.defineProperty;var p=(l,i,e)=>i in l?r(l,i,{enumerable:!0,configurable:!0,writable:!0,value:e}):l[i]=e;var t=(l,i,e)=>p(l,typeof i!="symbol"?i+"":i,e);var s=(l,i,e)=>new Promise((g,n)=>{var c=a=>{try{m(e.next(a))}catch(o){n(o)}},S=a=>{try{m(e.throw(a))}catch(o){n(o)}},m=a=>a.done?g(a.value):Promise.resolve(a.value).then(c,S);m((e=e.apply(l,i)).next())});import{M as h,a as u}from"./MapExt-BqYiDMSK.js";import{PageBaseGroupEdit as C}from"./PageBaseGroupEdit-XA5NiGIs.js";import{SysEnumMains as D}from"./SysEnumMain-DmWjZSJe.js";import{y as E}from"./entry/index-D1KiW6Ye-1772173619516.js";import"./Help-D0bDMZWg.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./SysEnum-COPXk5Gf.js";class y extends C{constructor(){super("GPE_SingleChoiceSmall");t(this,"Desc0",`
  #### 不设置小范围单选
  - 不使用小范围单选功能，字段按普通方式处理。
  - 适用于不需要单选功能的场景。
  #### 小范围单选说明
  - **定义**：就是用户录入相对固定的文本时，在文本框里提前输入相关的选项，可以直接进行单项选择。
  - **应用场景**：请假类型、出行方式等需要单选的场景。
  #### 效果图
  - 按文本输入的值
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/SingleChoiceSmall/Img/SingleChouceSmall1.png "屏幕截图.png")
  - 按系统外键表计算
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/SingleChoiceSmall/Img/SingleChouceSmall.png "屏幕截图.png")
  `);t(this,"Desc1",`
  #### 按文本输入的值
  - 手动输入选项列表，值用逗号分开。
  - **格式示例**：飞机,火车,轮船,火箭,其他
  - **配置方式**：在文本框中输入选项，用逗号分隔，不要有空格。
  #### 配置图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/SingleChoiceSmall/Img/SingleChouceSmallPeizhi.png "屏幕截图.png") 
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/SingleChoiceSmall/Img/SingleChouceSmall1.png "屏幕截图.png")
  #### 注意事项
  - 选项之间用逗号分隔，不要有空格
  - 建议选项数量不超过20个
  - 选项内容应该简洁明了
  `);t(this,"Desc2",`
  #### 按照枚举值
  - 系统用枚举值作为该字段的单选选项。
  - 从系统枚举中选择一个枚举类型，该枚举的所有值将作为单选选项。
  #### 使用场景
  - 适用于选项相对固定，且需要在多个表单中共享的场景
  - 适用于需要统一管理选项数据的场景
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/SingleChoiceSmall/Img/SingleChouceSmall.png "屏幕截图.png")
  #### 注意事项
  - 需要先在系统中创建枚举类型
  - 枚举值会作为单选选项显示
  - 枚举值修改后，选项会自动更新
  `);t(this,"Desc3",`
  #### 按照系统外键表计算
  - 系统用系统外键表作为该字段的单选选项数据源。
  - 从系统外键表中选择数据，作为单选选项。
  #### 使用场景
  - 适用于选项数据来自系统基础表的场景
  - 适用于需要动态获取选项数据的场景
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/SingleChoiceSmall/Img/SingleChouceSmall.png "屏幕截图.png")
  #### 注意事项
  - 外键表必须包含No和Name字段
  - 系统会自动从外键表获取数据作为选项
  - 数据更新后，选项会自动更新
  `);this.PageTitle="小范围单选"}Init(){return s(this,null,function*(){this.entity=new h,this.KeyOfEn=u.DoWay,yield this.entity.InitDataForMapAttr("SingleChoiceSmall",this.GetRequestVal("PKVal")),this.AddGroup("A","小范围单选"),this.Blank("0","不设置",this.Desc0),this.SingleTB("1","按文本输入的值","Tag1",this.Desc1,""),this.SingleDDLEntities("2","按照枚举值","Tag1",this.Desc2,new D,!1),this.SingleDDLSQL("3","按照系统外键表计算","Tag1",this.Desc3,E.SQLOfChoiceSmall,!1),this.SingleTBSQL("4","按照SQL计算","Tag4","查询sql返回No,Name两列")})}AfterSave(e,g){}BtnClick(e,g,n){}}export{y as GPE_SingleChoiceSmall};
