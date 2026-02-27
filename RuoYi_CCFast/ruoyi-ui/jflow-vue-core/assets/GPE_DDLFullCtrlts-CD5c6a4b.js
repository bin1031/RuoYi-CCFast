var g=Object.defineProperty;var m=(l,r,t)=>r in l?g(l,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):l[r]=t;var o=(l,r,t)=>m(l,typeof r!="symbol"?r+"":r,t);var u=(l,r,t)=>new Promise((s,a)=>{var i=e=>{try{p(t.next(e))}catch(D){a(D)}},n=e=>{try{p(t.throw(e))}catch(D){a(D)}},p=e=>e.done?s(e.value):Promise.resolve(e.value).then(i,n);p((t=t.apply(l,r)).next())});import{M as c,a as F}from"./MapExt-BqYiDMSK.js";import{r as h,G as E,k as L}from"./entry/index-D1KiW6Ye-1772173619516.js";import{PageBaseGroupEdit as y}from"./PageBaseGroupEdit-XA5NiGIs.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class I extends y{constructor(){super("GPE_DDLFullCtrlts");o(this,"Desc0",`
  #### 不填充
  - 对控件没有填充要求，下拉框选择变化后，其他控件不会自动变化。
  - 适用于不需要自动填充的场景。
  #### 下拉框填充说明
  - **定义**：当选项发生变化后，同表单的其他控件的数据需要变化，我们把这样的行为称为其他控件填充。
  - **应用场景**：比如下拉框的人员变化后，其他的字段就跟着变化。
  - **示例**：如下图，当人员选择变化时，Email自动变化。
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DDLFullCtrl/Img/DDLFullCtrl.png "屏幕截图.png") 
  `);o(this,"Desc1",`
  #### 启用填充
  - 当选项发生变化后，同表单的其他控件的数据需要变化，我们把这样的行为称为其他控件填充。
  - 点击"填充"按钮进入详细设置页面。
  #### 应用场景
  - **选择操作员**：需要把操作员的电话、邮件填充到主表其他字段里面，需要把操作员的角色显示到下拉框里面。
  - **人员选择**：人员是一个下拉框，人员变动的时候，其他的控件也在跟着变动。
  - **产品选择**：选择产品后，自动填充产品的价格、规格等信息。
  #### 配置步骤
  1. 选择"启用填充"选项
  2. 点击"填充"按钮进入配置页面
  3. 配置数据源和填充规则
  4. 设置目标字段和填充字段的映射关系
  5. 保存配置
  #### 配置图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DDLFullCtrl/Img/DDLFullCtrlSetting.png "屏幕截图.png") 
  #### 运行图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DDLFullCtrl/Img/DDLFullCtrl.png "屏幕截图.png") 
  #### 功能说明
  - 设置下拉框在值变化后，填充其他控件与从表
  - 支持填充主表字段和从表字段
  - 支持多个字段的联动填充
  #### 注意事项
  - 需要配置数据源，数据源必须包含填充所需的字段
  - 填充字段的名称必须与目标字段名称匹配
  - 下拉框值变化时，会自动触发填充
  `);this.PageTitle="下拉框填充"}Init(){return u(this,null,function*(){this.entity=new c,this.KeyOfEn=F.DoWay,this.Btns=[{pageNo:"1",list:["填充"]}],this.entity=yield this.entity.InitDataForMapAttr("DDLFullCtrl",this.GetRequestVal("PKVal")),this.AddGroup("A","下拉框填充"),this.Blank("0","不填充",this.Desc0),this.Blank("1","启用填充",this.Desc1)})}BtnClick(t,s,a){return u(this,null,function*(){var i;if(a==="落值填充"||a==="填充"){const n=h.UrlEn("TS.MapExt.FullData",(i=this.entity)==null?void 0:i.MyPK);return new E(L.OpenUrlByDrawer75,n)}})}AfterSave(t,s){}}export{I as GPE_DDLFullCtrlts};
