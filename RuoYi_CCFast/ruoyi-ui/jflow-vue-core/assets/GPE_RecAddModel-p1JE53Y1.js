var i=Object.defineProperty;var r=(t,s,a)=>s in t?i(t,s,{enumerable:!0,configurable:!0,writable:!0,value:a}):t[s]=a;var e=(t,s,a)=>r(t,typeof s!="symbol"?s+"":s,a);import{c}from"./GPE_Welcome-DslC2H8X.js";import{PageBaseGroupEdit as h}from"./PageBaseGroupEdit-XA5NiGIs.js";import"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class B extends h{constructor(){super("GPE_RecAddModel");e(this,"Desc0",`
  #### 增加一次
  - 一个微信ID只能增加一次记录。
  - **特点**：最严格的限制，每个微信ID只能填写一次。
  - **适用场景**：需要确保每个用户只能填写一次的场景。
  #### 注意事项
  - 一旦填写，该微信ID无法再次填写
  - 适用于一次性调查、投票等场景
  `);e(this,"DescDay",`
  #### 每天1次
  - 一个微信ID，每天可以填写一次。
  - **特点**：按天限制，每天可以重新填写。
  - **适用场景**：需要每天收集数据的场景。
  #### 注意事项
  - 限制周期为24小时
  - 每天0点重置限制
  `);e(this,"DescWeek",`
  #### 每周1次
  - 一个微信ID，每周可以填写一次。
  - **特点**：按周限制，每周可以重新填写。
  - **适用场景**：需要每周收集数据的场景。
  #### 注意事项
  - 限制周期为一周（7天）
  - 每周一重置限制
  `);e(this,"DescWeek2",`
  #### 每2周
  - 一个微信ID，每2周可以填写一次。
  - **特点**：按2周限制，每2周可以重新填写。
  - **适用场景**：需要每2周收集数据的场景。
  #### 注意事项
  - 限制周期为2周（14天）
  - 每2周重置限制
  `);e(this,"DescMonth",`
  #### 每月
  - 一个微信ID，每月可以填写一次。
  - **特点**：按月限制，每月可以重新填写。
  - **适用场景**：需要每月收集数据的场景。
  #### 注意事项
  - 限制周期为一个月
  - 每月1号重置限制
  `);e(this,"DescQuarter",`
  #### 每季度
  - 一个微信ID，每季度可以填写一次。
  - **特点**：按季度限制，每季度可以重新填写。
  - **适用场景**：需要每季度收集数据的场景。
  #### 注意事项
  - 限制周期为一个季度（3个月）
  - 每季度初重置限制
  `);e(this,"DescHalfYear",`
  #### 半年
  - 一个微信ID，每半年可以填写一次。
  - **特点**：按半年限制，每半年可以重新填写。
  - **适用场景**：需要每半年收集数据的场景。
  #### 注意事项
  - 限制周期为半年（6个月）
  - 每半年重置限制
  `);e(this,"DescYear",`
  #### 年度
  - 一个微信ID，每年可以填写一次。
  - **特点**：按年限制，每年可以重新填写。
  - **适用场景**：需要每年收集数据的场景。
  #### 注意事项
  - 限制周期为一年（12个月）
  - 每年1月1日重置限制
  `);this.PageTitle="记录增加模式"}Init(){this.entity=new c,this.KeyOfEn="RecAddModel",this.AddGroup("A","按照微信"),this.Blank("0","增加一次",this.Desc0),this.Blank("Day","每天1次",this.DescDay),this.Blank("Week","每周1次",this.DescWeek),this.Blank("Week2","每2周",this.DescWeek2),this.Blank("M","每月",this.DescMonth),this.Blank("JD","每季度",this.DescQuarter),this.Blank("HalfYear","半年",this.DescHalfYear),this.Blank("Year","年度",this.DescYear)}AfterSave(a,D){}BtnClick(a,D,l){}}export{B as GPE_RecAddModel};
