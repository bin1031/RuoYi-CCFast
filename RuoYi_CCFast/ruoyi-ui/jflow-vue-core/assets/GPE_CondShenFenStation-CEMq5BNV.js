var g=Object.defineProperty;var D=(r,i,e)=>i in r?g(r,i,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[i]=e;var l=(r,i,e)=>D(r,typeof i!="symbol"?i+"":i,e);var S=(r,i,e)=>new Promise((n,s)=>{var o=p=>{try{a(e.next(p))}catch(h){s(h)}},c=p=>{try{a(e.throw(p))}catch(h){s(h)}},a=p=>p.done?n(p.value):Promise.resolve(p.value).then(o,c);a((e=e.apply(r,i)).next())});import{K as d}from"./entry/index-BYomc_Fl-1749084528906.js";import{Cond as m,CondAttr as t}from"./Cond-DoXRugJc.js";import{PageBaseGroupEdit as A}from"./PageBaseGroupEdit-Bp-0uC5s.js";import"./vue-DEq9IAYv.js";import"./antd-KleDYVtK.js";import"./DBAccess-rs0SUkLF.js";import"./SFTable-Tn99I9ym.js";import"./SFDBSrc-W835P7Ex.js";import"./SFPara-fwfsBtAu.js";import"./SFColumn-BJFOoRkU.js";import"./DataBankBase-Cb4k_geI.js";import"./MapAttr-D8CQNjNz.js";import"./Events-D9tOL1Ad.js";import"./form-pA-UwV0J.js";import"./GloDBSrcHelper-By3LKfe3.js";import"./Node-BPIg5wm7.js";import"./EntityNodeID-D6oILKJa.js";import"./Help-D0bDMZWg.js";class N extends A{constructor(){super("GPE_CondShenFenStation");l(this,"Desc0",`
  #### 说明
   - 默认为该模式。
   - 提交人员登录部门就是，条件的判断参数.
    `);l(this,"Desc1",`
  #### 说明
   - 指定节点的处理人作为本步骤的身份。
   - 如下图，设备维修申请人，为公司不同部门，当设备部人员检查后，认定该设备可以维护并给出报价，这时审批权就交还给申请部门的领导。
   - 那么在转向条件就设置为按角色选择，也就是把各部门领导角色的人选择出来，再确认申请人的部门，这样，具有审批权的接收人就是申请人的部门领导。
  #### 流程图
  ![输入图片说明](./resource/WF/Admin/Cond2020/Img/CondShenFenModel.png "屏幕截图")
  #### 配置图
  - 选择新增方向条件
  ![输入图片说明](./resource/WF/Admin/Cond2020/Img/CondShenFenModelSetting.png "屏幕截图")
  - 选择人员身份
  ![输入图片说明](./resource/WF/Admin/Cond2020/Img/CondShenFenModelSetting2.png "屏幕截图")
  
  `);l(this,"Desc2",`
  #### 说明
  - 选择的字段存储的是作为人员身份(该字段里存储的是账号)
  - 指定节点表单的字段作为本步骤的本步骤的身份。
  - 需要选择一个节点ID.
  #### 流程图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingFlow2.png "屏幕截图")
  #### 表单图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingBiaodan2.png "屏幕截图")
  #### 配置图
  ![输入图片说明](./resource/WF/Admin/AttrNode/AccepterRole/Img/ShengqingPeizhi2.png "屏幕截图")
      `);this.PageTitle="岗位条件人员身份"}Init(){return S(this,null,function*(){this.entity=new m,this.KeyOfEn=t.SpecOperWay;const e=new m(this.PKVal);yield e.Retrieve(),this.AddGroup("A","按发送节点提交人计算"),this.Blank("0","发送人登录部门下所有岗位",this.HelpUn),this.Blank("1","发送人的所有部门的岗位",this.HelpUn),this.Blank("2","发送人选择部门+岗位",this.HelpUn),this.AddGroup("B","按指定节点提交人计算");const n=d.SQLOfNodesOfFlow(e.FK_Flow);this.SingleDDLSQL("10","指定节点提交人的使用部门下所有岗位",t.SpecOperPara,this.HelpUn,n,!1),this.SingleDDLSQL("11","指定节点提交人的所有部门的岗位",t.SpecOperPara,this.HelpUn,n,!1),this.SingleDDLSQL("24","指定节点提交人的使用部门所使用的岗位",t.SpecOperPara,this.HelpUn,n,!1);const s="ND"+parseInt(e.FK_Flow)+"Rpt",o=d.SQLOfMapAttrsGener(s);this.AddGroup("C","按表单字段人员计算"),this.SingleDDLSQL("20","字段(参数)人员的主部门下所有的岗位",t.SpecOperPara,this.HelpUn,o,!1),this.SingleDDLSQL("21","字段(参数)人员的所有部门的岗位",t.SpecOperPara,this.HelpUn,o,!1),this.SingleDDLSQL("22","字段(参数)就是岗位编号",t.SpecOperPara,this.HelpUn,o,!1),this.AddGroup("D","按表单字段/系统参数部门计算"),this.SingleDDLSQL("30","字段部门下当前提交人的所有岗位",t.SpecOperPara,this.HelpUn,o,!1),this.SingleDDLSQL("31","字段部门下所有人员的所有部门的岗位",t.SpecOperPara,this.HelpUn,o,!1),this.SingleTB("32","系统参数部门下当前提交人的所有岗位",t.SpecOperPara,this.HelpUn,"请输入系统参数"),this.SingleTB("33","系统参数部门下所有人员的所有部门的岗位",t.SpecOperPara,this.HelpUn,"请输入系统参数")})}AfterSave(e,n){if(e==n)throw new Error("Method not implemented.")}BtnClick(e,n,s){if(e==n||e===s)throw new Error("Method not implemented.")}}export{N as GPE_CondShenFenStation};
