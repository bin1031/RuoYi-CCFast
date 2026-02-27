var m=Object.defineProperty;var G=(i,e,t)=>e in i?m(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var s=(i,e,t)=>G(i,typeof e!="symbol"?e+"":e,t);var n=(i,e,t)=>new Promise((a,o)=>{var D=r=>{try{p(t.next(r))}catch(l){o(l)}},L=r=>{try{p(t.throw(r))}catch(l){o(l)}},p=r=>r.done?a(r.value):Promise.resolve(r.value).then(D,L);p((t=t.apply(i,e)).next())});import{FieldPopShowDtl as h}from"./FieldPopShowDtl-BZSZkwuR.js";import{M as P,a as c}from"./MapExt-BqYiDMSK.js";import{PageBaseGroupEdit as A}from"./PageBaseGroupEdit-XA5NiGIs.js";import"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class u extends A{constructor(){super("GPE_FieldPopShowDtl");s(this,"Desc0",`
  #### 不启用数据pop展示
  - 不使用数据pop展示功能，字段值按普通方式显示。
  - 适用于不需要数据下钻的场景。
  #### 数据pop展示说明
  - **定义**：数据pop展示，也称为数据挖掘或者说数据下钻，数据抓取。
  - **应用场景**：一般用于数值类型的字段，比如：费用，点击费用数值显示费用的组成。
  - **显示位置**：显示在Search列表上或者单实体数据主表字段里。
  #### 运行图例
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFullDtlField/Img/AutoFull.png "屏幕截图.png") 
  `);s(this,"Desc1",`
  #### 内置GenerList
  - 使用系统内置的GenerList，通过配置数据源即可使用，无需编写代码。
  - **内置GenerList**：是指系统自定义的 GL_FieldPopShowDtl.ts
  - **优势**：通过读取配置项，生成简单的列表，让实施人员不用开发代码就可以完成。
  - **配置要求**：仅仅需要配置一个数据源。
  #### 使用场景
  - 适用于简单的数据展示场景
  - 适用于不需要复杂逻辑的场景
  - 适用于快速实施的场景
  #### 配置步骤
  1. 选择"内置的GenerList"选项
  2. 配置数据源（SQL或WebApi）
  3. 保存配置
  #### 注意事项
  - 需要先了解什么是GenerList
  - 数据源必须返回有效的列表数据
  - 系统会自动处理FrmID、PKVal、AttrKey参数
  `);s(this,"Desc2GL",`
  #### 自定义的GenerList
  - 使用自定义的GenerList类，适合比较复杂的应用场景。
  - **优势**：对数据安全、效率比较高，可以自定义复杂的业务逻辑。
  - **配置方式**：自己写一个GenerList类，然后把类名配置到这里。
  #### 使用场景
  - 适用于复杂的业务逻辑场景
  - 适用于需要数据安全控制的场景
  - 适用于需要高性能的场景
  #### 编写注意事项
  - 系统向GenerList实体类写入 FrmID, PKVal, AttrKey 参数
  - GenerList可以通过这些参数获取数据
  - 类名必须完整，包括命名空间
  #### 配置示例
  - 类名：\`MyProject.GenerList.MyFieldPopShowDtl\`
  - 系统会自动实例化该类并调用
  #### 注意事项
  - 需要先了解什么是GenerList
  - 类必须继承自GenerList基类
  - 类必须实现必要的方法
  `);s(this,"DescSelf",`
  #### 按照自定义URL设置
  - 使用自定义URL，系统自动带入FrmID、PKVal、AttrKey三个参数。
  - **配置方式**：自己写一个URL，系统自动带入参数。
  #### 使用场景
  - 适用于需要自定义页面的场景
  - 适用于需要外部系统集成的场景
  - 适用于需要特殊处理的场景
  #### URL参数
  - **FrmID**：表单ID
  - **PKVal**：主键值
  - **AttrKey**：字段键
  #### URL示例
  - \`/MyPage/Detail?FrmID=@FrmID&PKVal=@PKVal&AttrKey=@AttrKey\`
  - \`http://example.com/detail?FrmID=@FrmID&PKVal=@PKVal&AttrKey=@AttrKey\`
  #### 注意事项
  - URL必须有效且可访问
  - 系统会自动替换参数值
  - 建议使用相对路径或同域URL
  `);this.PageTitle="数据pop展示"}Init(){return n(this,null,function*(){this.entity=new P,this.KeyOfEn=c.DoWay,yield this.entity.InitDataForMapAttr("FieldPopShowDtl",this.GetRequestVal("PKVal")),this.AddGroup("A","数据pop展示"),this.Blank("0","不启用",this.Desc0),this.AddEntity("1","内置的GenerList.",new h,this.Desc1),this.SingleTextArea("2","自定义的GenerList.","Doc","请输入GenerList类名:",this.Desc2GL),this.SingleTextArea("3","按照自定义URL设置.","Doc","请输入URL",this.DescSelf)})}AfterSave(t,a){}BtnClick(t,a,o){}}export{u as GPE_FieldPopShowDtl};
