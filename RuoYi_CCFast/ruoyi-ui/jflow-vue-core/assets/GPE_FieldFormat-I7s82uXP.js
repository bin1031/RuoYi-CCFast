var p=Object.defineProperty;var D=(s,e,t)=>e in s?p(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var i=(s,e,t)=>D(s,typeof e!="symbol"?e+"":e,t);var d=(s,e,t)=>new Promise((r,l)=>{var h=a=>{try{o(t.next(a))}catch(n){l(n)}},c=a=>{try{o(t.throw(a))}catch(n){l(n)}},o=a=>a.done?r(a.value):Promise.resolve(a.value).then(h,c);o((t=t.apply(s,e)).next())});import{M as m}from"./MapExt-BqYiDMSK.js";import{PageBaseGroupEdit as y}from"./PageBaseGroupEdit-XA5NiGIs.js";import"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class u extends y{constructor(){super("GPE_FieldFormat");i(this,"Desc0",`
  #### 字段格式说明
  - **定义**：字段格式是指输入的格式与呈现的格式。
  - **输入格式**：在文本输入时，用特定的风格固定格式，比如：身份证格式、关键字格式。
  - **呈现格式**：在只读模式下，呈现出来的样式，比如：电话、邮件、地址、事件点击后能够呈现出来的效果。
  `);i(this,"DescTel",`
  #### 电话格式
  - 移动端点击时直接启动电话拨打功能。
  - 适用于联系电话、手机号码等字段。
  - **使用场景**：在移动端查看表单时，点击电话号码可直接拨打。
  - **格式要求**：字段值应为有效的电话号码格式。
  `);i(this,"DescEmail",`
  #### 邮件格式
  - 点击时启动邮件程序，可以发送邮件。
  - 适用于邮箱地址字段。
  - **使用场景**：点击邮箱地址可直接打开邮件客户端发送邮件。
  - **格式要求**：字段值应为有效的邮箱地址格式。
  `);i(this,"DescAddr",`
  #### 地址格式
  - 移动端点击时弹出地址导航。
  - 适用于地址、位置等字段。
  - **使用场景**：在移动端查看表单时，点击地址可打开地图导航。
  - **格式要求**：字段值应为有效的地址信息。
  `);i(this,"DescCalendar",`
  #### 事件格式
  - 点击时弹出日历，可以将事件加入到日历。
  - 适用于日期时间、事件等字段。
  - **使用场景**：点击日期时间字段可将事件添加到系统日历。
  - **格式要求**：字段值应为有效的日期时间格式。
  `);i(this,"DescKeyWords",`
  #### 关键字输入格式
  - 输入时呈现气泡文字提示。
  - 适用于标签、关键词等字段。
  - **使用场景**：输入关键字时，系统会显示相关提示信息。
  - **特点**：提供更好的输入体验，支持关键字联想。
  `);this.PageTitle="字段格式"}Init(){return d(this,null,function*(){this.entity=new m,this.KeyOfEn="DoWay",yield this.entity.InitDataForMapAttr("FieldFormat",this.GetRequestVal("PKVal"),"None"),this.AddGroup("A","字段格式"),this.Blank("None","不启用",this.Desc0),this.Blank("Tel","电话-启动电话链接(移动端)",this.DescTel),this.Blank("Email","邮件-启动邮件程序",this.DescEmail),this.Blank("Addr","地址-打开导航",this.DescAddr),this.Blank("Calendar","事件-加入到日历",this.DescCalendar),this.Blank("KeyWords","关键字输入",this.DescKeyWords)})}AfterSave(t,r){}BtnClick(t,r,l){}}export{u as GPE_FieldFormat};
