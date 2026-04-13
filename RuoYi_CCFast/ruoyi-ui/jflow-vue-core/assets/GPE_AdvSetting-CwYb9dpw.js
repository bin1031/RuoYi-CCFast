import{HD as e,UD as t,db as n}from"./mobile-app-CtoiDAbU.js";var r=class extends n{constructor(){super(`GPE_AdvSetting`),this.PageTitle=`发送阻塞高级设置`}Init(){this.entity=new e,this.KeyOfEn=t.BlockModel,this.SingleTextArea(`4`,`阻塞信息`,`BlockAlert`,this.Desc1,`请输入阻塞后的信息提示...`)}AfterSave(e,t){}BtnClick(e,t,n){}Desc1=`
  #### 帮助
   - 发送阻塞，就是让当前节点不能向下运动的规则。
   - 如果满足一定的条件，就不能让其向下运动。
   - 不向下运行的时候根据配置的内容提示。
`};export{r as GPE_AdvSetting};