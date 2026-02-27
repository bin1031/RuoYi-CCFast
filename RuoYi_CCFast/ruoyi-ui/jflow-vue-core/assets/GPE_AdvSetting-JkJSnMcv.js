var a=Object.defineProperty;var s=(e,t,i)=>t in e?a(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i;var o=(e,t,i)=>s(e,typeof t!="symbol"?t+"":t,i);import{PageBaseGroupEdit as p}from"./PageBaseGroupEdit-XA5NiGIs.js";import{N as n,a as l}from"./BtnLab-B_NsLuN3.js";import"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";import"./EntityNodeID-BY6_fOZc.js";class E extends p{constructor(){super("GPE_AdvSetting");o(this,"Desc1",`
  #### 帮助
   - 发送阻塞，就是让当前节点不能向下运动的规则。
   - 如果满足一定的条件，就不能让其向下运动。
   - 不向下运行的时候根据配置的内容提示。
`);this.PageTitle="发送阻塞高级设置"}Init(){this.entity=new n,this.KeyOfEn=l.BlockModel,this.SingleTextArea("4","阻塞信息","BlockAlert",this.Desc1,"请输入阻塞后的信息提示...")}AfterSave(i,r){}BtnClick(i,r,m){}}export{E as GPE_AdvSetting};
