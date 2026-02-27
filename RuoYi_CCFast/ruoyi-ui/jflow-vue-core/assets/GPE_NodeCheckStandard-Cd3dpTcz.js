var l=Object.defineProperty;var m=(i,e,t)=>e in i?l(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var n=(i,e,t)=>m(i,typeof e!="symbol"?e+"":e,t);var p=(i,e,t)=>new Promise((o,a)=>{var c=s=>{try{r(t.next(s))}catch(d){a(d)}},h=s=>{try{r(t.throw(s))}catch(d){a(d)}},r=s=>s.done?o(s.value):Promise.resolve(s.value).then(c,h);r((t=t.apply(i,e)).next())});import{N as y}from"./BtnLab-B_NsLuN3.js";import{PageBaseGroupEdit as D}from"./PageBaseGroupEdit-XA5NiGIs.js";import{p as E}from"./entry/index-D1KiW6Ye-1772173619516.js";import{M as g,a as u}from"./MapExt-BqYiDMSK.js";import"./EntityNodeID-BY6_fOZc.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class W extends D{constructor(){super("GPE_NodeCheckStandard");n(this,"Desc0",`
    
  #### 帮助
   - 默认为不考核，当前节点不设置任何形式的考核。
   #### 其它
   - ccbpm把考核分为:时效考核、工作量考核、质量考核三种类型.
   - 时效考核,就是按照指定时间范围内考核,比如:一件工作需要3天完成.
   - 工作量考核:就类似于计件工资.
   - 质量考核:就是工作处理的内容完成的结果由下一步的工作人员(领导)进行打分考核.
   ##### 质量考核存储表
   - 质量考核的数据存储在 WF_CHEval 表里.  
   ![输入图片说明](./resource/WF/Admin/AttrNode/EvaluationRole/Img/WF_CH.png "屏幕截图")
   #### 时效考核存储表.
   ![输入图片说明](./resource/WF/Admin/AttrNode/EvaluationRole/Img/WF_CH.png "屏幕截图")

    `);n(this,"Desc1",`
  #### 帮助
   - 按时间点计算，或者说按照设置的时间区间计算。
   - 这个方式有：
   - 1. 设置天数，比如设置应该在几天几小时完成。
   - 2. 按表单的表单字段，选择时间字段，按其设置的时间计算。
   - 3. 流转自定义。 
  
 
      `);n(this,"Desc2",`
  #### 帮助
   - 按照处理工作的多少进行考核。 
   - 这样的节点，一般都是多人处理的节点。
   `);n(this,"Desc3",`
  #### 帮助
   - 质量考核，是当前节点对上一步的工作进行一个工作好坏的一个考核。
   - 考核的方式是对上一个节点进行打分，该分值记录到WF_CHEval的表里，开发人员对WF_CHEval的数据根据用户的需求进行二次处理。
   `);this.PageTitle="审核标准"}Init(){return p(this,null,function*(){this.entity=new g,this.KeyOfEn=u.DoWay;const t=this.GetRequestVal("PKVal"),o=t+"_NodeCheckStandard";this.entity.setPKVal(o);const a=yield this.entity.RetrieveFromDBSources();this.entity.ExtType="NodeCheckStandard",this.entity.ExtModel="NodeCheckStandard",this.entity.FK_MapData=t,this.entity.AttrOfOper="",a==0?(this.entity.DoWay="0",yield this.entity.DirectInsert()):yield this.entity.DirectUpdate(),this.AddGroup("A","审核标准"),this.Blank("0","不设置",this.Desc0),this.SingleTB("1","关联链接","Doc","","输入一个http,https的链接",E.AppString),this.SingleRichTxt("2","大块文本","Doc","输入审核规则的内容","")})}AfterSave(t,o){return p(this,null,function*(){const a=new y;a.NodeID=this.GetRequestVal("RefPKVal"),yield a.Retrieve(),a.SetPara("NodeCheckStandard",t),yield a.Update()})}BtnClick(t,o,a){}}export{W as GPE_NodeCheckStandard};
