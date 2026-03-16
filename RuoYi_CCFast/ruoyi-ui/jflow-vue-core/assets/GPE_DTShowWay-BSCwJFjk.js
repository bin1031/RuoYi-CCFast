import{Fs as e,Wv as t}from"./mobile-app-B7PGQM-Z.js";var n=class extends t{constructor(){super(`GPE_DTShowWay`),this.PageTitle=`日期展示方式`}Init(){this.entity=new e,this.KeyOfEn=`DTShowWay`,this.AddGroup(`A`,`日期查询格式`),this.Blank(`0`,`字段方式（日期从，到）`,this.DescFieldWay),this.Blank(`1`,`日期Tab页（月份、季度、年度）`,this.DescTabWay),this.Blank(`2`,`日期Tab页（月份、季度、年度、自定义）(未解析)`,this.DescTabWay)}AfterSave(e,t){if(e==t)return null}BtnClick(e,t,n){}DescFieldWay=`
  #### 字段方式（日期从，到）
  - 使用"日期从"和"日期到"两个字段进行日期范围查询。
  - 用户需要手动选择开始日期和结束日期。
  - 在报表中根据日期字段值进行范围查询。
  #### 使用场景
  - 需要精确的日期范围查询
  - 需要查询任意日期范围
  - 适用于需要灵活选择日期的场景
  #### 效果图
  ![输入图片说明](./resource/CCBill/SearchCond/SearchKeyData.png "屏幕截图.png")  
  `;DescTabWay=`
  #### 日期Tab页（月份、季度、年度）
  - 使用Tab页快速选择常用的日期范围。
  - 支持快速选择：本月、本季度、本年等。
  - 按照选择的日期型字段进行查询。
  - 在报表中根据日期字段值进行查询。
  #### Tab页选项
  - **月份**：本月、上月、近3个月等
  - **季度**：本季度、上季度、近2个季度等
  - **年度**：本年、上年、近3年等
  #### 使用场景
  - 需要快速选择常用日期范围
  - 适用于报表查询、统计分析等场景
  - 提高用户操作效率
  #### 效果图
  ![输入图片说明](./resource/CCBill/SearchCond/SearchKeyData.png "屏幕截图.png")  
  `};export{n as GPE_DTShowWay};