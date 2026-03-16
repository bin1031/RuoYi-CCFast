import{BT as e,VT as t,Wv as n,tM as r}from"./mobile-app-B7PGQM-Z.js";var i=class extends n{constructor(){super(`GPE_EndLabEnum`),this.PageTitle=`后置枚举选项`}async Init(){this.entity=new e,this.KeyOfEn=t.DoWay,await this.entity.InitDataForMapAttr(`EndLabEnum`,this.GetRequestVal(`PKVal`)),this.AddGroup(`A`,`后置枚举选项`),this.Blank(`0`,`不启用`,this.Desc0),this.SingleTB(`1`,`启用`,t.Doc,this.Desc1,`人民币,美元,欧元`,r.AppString)}AfterSave(e,t){}BtnClick(e,t,n){}Desc0=`
  #### 不启用后置枚举选项
  - 不显示后置枚举选项，字段值后面不显示后缀标签。
  - 适用于不需要显示单位的字段。
  `;Desc1=`
  #### 启用后置枚举选项
  - 在字段值后面显示可选的后缀标签，用逗号分隔多个选项。
  - **配置格式**：选项1,选项2,选项3（用逗号分隔，不要有空格）
  - **配置项存储**：存储在 Sys_MapExt 表中
  - **数据存储**：存储在 AtPara 参数字段中
  #### 使用示例
  - **货币单位**：人民币,美元,欧元
  - **重量单位**：吨,公斤,千克,克
  - **数量单位**：个,件,箱,包
  - **长度单位**：米,千米,厘米,毫米
  #### 配置说明
  - 输入多个选项，用逗号分隔
  - 选项会在字段值后面以下拉框形式显示
  - 用户可以选择其中一个选项作为后缀
  #### 注意事项
  - 选项之间用逗号分隔，不要有空格
  - 选项数量建议不超过10个
  - 适用于需要显示单位的数值字段
  `};export{i as GPE_EndLabEnum};