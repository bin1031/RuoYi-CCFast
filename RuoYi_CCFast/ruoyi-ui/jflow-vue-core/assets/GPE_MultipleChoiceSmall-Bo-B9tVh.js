var n=Object.defineProperty;var h=(l,i,e)=>i in l?n(l,i,{enumerable:!0,configurable:!0,writable:!0,value:e}):l[i]=e;var a=(l,i,e)=>h(l,typeof i!="symbol"?i+"":i,e);var c=(l,i,e)=>new Promise((p,m)=>{var r=t=>{try{o(e.next(t))}catch(s){m(s)}},g=t=>{try{o(e.throw(t))}catch(s){m(s)}},o=t=>t.done?p(t.value):Promise.resolve(t.value).then(r,g);o((e=e.apply(l,i)).next())});import{M as u,a as M}from"./MapExt-BqYiDMSK.js";import{PageBaseGroupEdit as S}from"./PageBaseGroupEdit-XA5NiGIs.js";import{SysEnumMains as C}from"./SysEnumMain-DmWjZSJe.js";import{y as D}from"./entry/index-D1KiW6Ye-1772173619516.js";import"./Help-D0bDMZWg.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./SysEnum-COPXk5Gf.js";class y extends S{constructor(){super("GPE_MultipleChoiceSmall");a(this,"Desc0",`
  #### 不设置小范围多选
  - 不使用小范围多选功能，字段按普通方式处理。
  - 适用于不需要多选功能的场景。
  #### 小范围多选说明
  - **定义**：就是用户录入相对固定的文本时，在文本框里提前输入相关的选项，可以直接进行多选操作。
  - **应用场景**：请假类型、出行方式等需要多选的场景。
  #### 效果图
  - 按文本输入的值
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmall1.png "屏幕截图.png")
  - 按系统外键表计算
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmall.png "屏幕截图.png")
  `);a(this,"Desc1",`
  #### 按文本输入的值
  - 手动输入选项列表，值用逗号分开。
  - **格式示例**：飞机,火车,轮船,火箭,其他
  - **配置方式**：在文本框中输入选项，用逗号分隔，不要有空格。
  #### 配置图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmallPeizhi.png "屏幕截图.png")
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmall1.png "屏幕截图.png")
  #### 注意事项
  - 选项之间用逗号分隔，不要有空格
  - 建议选项数量不超过20个
  - 选项内容应该简洁明了
  `);a(this,"Desc2",`
  #### 按照枚举值
  - 系统用枚举值作为该字段的多选选项。
  - 从系统枚举中选择一个枚举类型，该枚举的所有值将作为多选选项。
  #### 使用场景
  - 适用于选项相对固定，且需要在多个表单中共享的场景
  - 适用于需要统一管理选项数据的场景
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmall.png "屏幕截图.png")
  #### 注意事项
  - 需要先在系统中创建枚举类型
  - 枚举值会作为多选选项显示
  - 枚举值修改后，选项会自动更新
  `);a(this,"Desc3",`
  #### 按照系统外键表计算
  - 系统用系统外键表作为该字段的多选选项数据源。
  - 从系统外键表中选择数据，作为多选选项。
  #### 使用场景
  - 适用于选项数据来自系统基础表的场景
  - 适用于需要动态获取选项数据的场景
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmall.png "屏幕截图.png")
  #### 注意事项
  - 外键表必须包含No和Name字段
  - 系统会自动从外键表获取数据作为选项
  - 数据更新后，选项会自动更新
  `);this.PageTitle="小范围多选"}Init(){return c(this,null,function*(){this.entity=new u,this.KeyOfEn=M.DoWay,yield this.entity.InitDataForMapAttr("MultipleChoiceSmall",this.GetRequestVal("PKVal")),this.AddGroup("A","小范围多选"),this.Blank("0","不设置",this.Desc0),this.SingleTB("1","按文本输入的值","Tag1",this.Desc1,""),this.SingleDDLEntities("2","按照枚举值","Tag1",this.Desc2,new C,!1),this.SingleDDLSQL("3","按照系统外键表计算","Tag1",this.Desc3,D.SQLOfChoiceSmall,!1),this.SingleTBSQL("4","按照SQL计算","Tag4","查询sql返回No,Name两列")})}AfterSave(e,p){}BtnClick(e,p,m){}}export{y as GPE_MultipleChoiceSmall};
