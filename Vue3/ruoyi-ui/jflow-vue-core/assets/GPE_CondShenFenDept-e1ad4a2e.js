var g=Object.defineProperty;var S=(s,t,e)=>t in s?g(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var l=(s,t,e)=>(S(s,typeof t!="symbol"?t+"":t,e),e);var h=(s,t,e)=>new Promise((n,o)=>{var p=r=>{try{a(e.next(r))}catch(d){o(d)}},m=r=>{try{a(e.throw(r))}catch(d){o(d)}},a=r=>r.done?n(r.value):Promise.resolve(r.value).then(p,m);a((e=e.apply(s,t)).next())});import{eX as F}from"./index-68beeb37.js";import{Cond as c,CondAttr as i}from"./Cond-3de29932.js";import{PageBaseGroupEdit as A}from"./PageBaseGroupEdit-287607fe.js";import"./Node-f6973868.js";import"./EntityNodeID-63d9a7e3.js";class w extends A{constructor(){super("GPE_CondShenFenDept");l(this,"Desc0",`
  #### 说明
   - 默认为该模式。
   - 提交人员登陆部门就是，条件的判断参数.
    `);l(this,"Desc1",`
  #### 说明
   - 指定节点的处理人作为本步骤的身份。
   - 如下图，设备维修申请人，为公司不同部门，当设备部人员检查后，认定该设备可以维护并给出报价，这时审批权就交还给申请部门的领导。
   - 那么在转向条件就设置为按角色选择，也就是把各部门领导角色的人选择出来，再确认申请人的部门，这样，具有审批权的接收人就是申请人的部门领导。
  #### 流程图
  ![输入图片说明](/resource/WF/Admin/Cond2020/Img/CondShenFenModel.png "屏幕截图")
  #### 配置图
  - 选择新增方向条件
  ![输入图片说明](/resource/WF/Admin/Cond2020/Img/CondShenFenModelSetting.png "屏幕截图")
  - 选择人员身份
  ![输入图片说明](/resource/WF/Admin/Cond2020/Img/CondShenFenModelSetting2.png "屏幕截图")
      `);l(this,"Desc2",`
  #### 说明
  - 选择的字段存储的是作为人员身份(该字段里存储的是账号)
  - 指定节点表单的字段作为本步骤的本步骤的身份。
  - 需要选择一个节点ID.
  #### 流程图
  ![输入图片说明](/resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingFlow2.png "屏幕截图")
  #### 表单图
  ![输入图片说明](/resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingBiaodan2.png "屏幕截图")
  #### 配置图
  ![输入图片说明](/resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingPeizhi2.png "屏幕截图")
      `);this.PageTitle="人员身份"}Init(){return h(this,null,function*(){this.entity=new c,this.KeyOfEn=i.SpecOperWay;const e=new c(this.PKVal);yield e.Retrieve(),this.AddGroup("A","按发送节点提交人计算"),this.Blank("0"," 发送人登陆的部门",this.HelpUn),this.Blank("1"," 发送人的所有部门",this.HelpUn),this.Blank("2"," 发送人使用的部门",this.HelpUn),this.AddGroup("B","按指定节点提交人计算");const n=`SELECT NodeID No,Name FROM WF_Node WHERE FK_Flow='${e.FK_Flow}'`;this.SelectItemsByList("10","指定节点提交人的使用部门",this.HelpUn,!1,n,i.SpecOperPara,"Tag1"),this.SelectItemsByList("11","指定节点提交人的所有部门",this.HelpUn,!1,n,i.SpecOperPara,"Tag1"),this.SelectItemsByList("12","指定节点提交人的主部门",this.HelpUn,!1,n,i.SpecOperPara,"Tag1"),this.AddGroup("C","按表单字段人员计算");const o="ND"+parseInt(e.FK_Flow)+"Rpt",p=F.SQLOfMapAttrsGener(o);this.SelectItemsByList("20","字段(参数)值是人员编号-主部门",this.HelpUn,!1,p,i.SpecOperPara,"Tag1"),this.SelectItemsByList("21","字段(参数)值是人员编号-所有部门",this.HelpUn,!1,p,i.SpecOperPara,"Tag1"),this.SelectItemsByList("22","字段(参数)值是部门编号",this.HelpUn,!1,p,i.SpecOperPara,"Tag1")})}AfterSave(e,n){if(e==n)throw new Error("Method not implemented.")}BtnClick(e,n,o){if(e==n||e===o)throw new Error("Method not implemented.")}}export{w as GPE_CondShenFenDept};
