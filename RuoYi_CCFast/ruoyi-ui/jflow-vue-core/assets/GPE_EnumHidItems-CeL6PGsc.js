var h=Object.defineProperty;var D=(r,e,t)=>e in r?h(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var l=(r,e,t)=>D(r,typeof e!="symbol"?e+"":e,t);var u=(r,e,t)=>new Promise((m,a)=>{var n=s=>{try{o(t.next(s))}catch(p){a(p)}},i=s=>{try{o(t.throw(s))}catch(p){a(p)}},o=s=>s.done?m(s.value):Promise.resolve(s.value).then(n,i);o((t=t.apply(r,e)).next())});import{PageBaseGroupEdit as I}from"./PageBaseGroupEdit-XA5NiGIs.js";import{M as d,a as x}from"./MapExt-BqYiDMSK.js";import{r as E,G as y,k as c}from"./entry/index-D1KiW6Ye-1772173619516.js";import{EnumHidItem as G}from"./EnumHidItem-DXA1dyHd.js";import"./Help-D0bDMZWg.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class T extends I{constructor(){super("GPE_EnumHidItems");l(this,"Desc0",`
  #### 禁用选项隐藏
  - 不启用选项隐藏功能，所有枚举选项都显示。
  - 适用于不需要动态隐藏选项的场景。
  `);l(this,"Desc1",`
  #### 启用选项隐藏
  - 根据当前选择的值，动态隐藏其他枚举选项。
  - **设置格式**：
    - \`@0=1,2,3\`：当选项是0的时候，隐藏枚举值1,2,3
    - \`@1=4,5\`：当选项是1的时候，隐藏枚举值4,5
  #### 配置说明
  - 格式：@选项值=要隐藏的枚举值列表（用逗号分隔）
  - 可以配置多个规则，每行一个
  - 当用户选择某个选项时，对应的隐藏选项会自动隐藏
  #### 枚举值查看
  - 请打开枚举库查看，对应的IntKey
  - 也可以通过SQL查询：\`SELECT * FROM sys_enum WHERE EnumKey='xxxxx'\` 查看枚举的键值
  #### 使用场景
  - 根据当前选择的值，动态隐藏不相关的选项
  - 简化用户选择，提高表单可用性
  - 减少用户选择错误
  #### 注意事项
  - 枚举值使用IntKey（整数键值），不是枚举文本
  - 隐藏的选项不会在界面上显示，但仍存在于数据中
  - 配置格式必须正确，否则不会生效
  `);this.PageTitle="点击事件隐藏选项"}Init(){return u(this,null,function*(){this.entity=new d,this.KeyOfEn=x.DoWay,yield this.entity.InitDataForMapAttr("EnumHidItems",this.GetRequestVal("PKVal")),this.AddGroup("A","点击事件隐藏选项"),this.Blank("0","禁用",this.Desc0),this.AddEntity("1","启用",new G,this.Desc1)})}AfterSave(t,m){}BtnClick(t,m,a){var n;if(a=="字典维护"){const i=E.UrlSearch("TS.FrmUI.SFTable");return new y(c.OpenUrlByDrawer75,i)}if(a==="落值填充"||a==="填充"){const i=E.UrlEn("TS.MapExt.FullData",(n=this.entity)==null?void 0:n.MyPK);return new y(c.OpenUrlByDrawer75,i)}}}export{T as GPE_EnumHidItems};
