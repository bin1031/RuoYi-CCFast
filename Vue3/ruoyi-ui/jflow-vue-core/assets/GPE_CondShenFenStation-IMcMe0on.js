var m=Object.defineProperty;var g=(i,n,e)=>n in i?m(i,n,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[n]=e;var l=(i,n,e)=>(g(i,typeof n!="symbol"?n+"":n,e),e);var h=(i,n,e)=>new Promise((t,s)=>{var p=r=>{try{a(e.next(r))}catch(d){s(d)}},c=r=>{try{a(e.throw(r))}catch(d){s(d)}},a=r=>r.done?t(r.value):Promise.resolve(r.value).then(p,c);a((e=e.apply(i,n)).next())});import{ay as F}from"./entry/index-DWGGoYRS-1717460562400.js";import{Cond as S,CondAttr as o}from"./Cond-BVBOdwk9.js";import{PageBaseGroupEdit as A}from"./PageBaseGroupEdit-CpQYhv2v.js";import"./vue-BELWaG5H.js";import"./antd-CAq2h-hM.js";import"./DBAccess-Ddd0_14Y.js";import"./Node-DVdA4eYr.js";import"./EntityNodeID-Di1ZNnOH.js";import"./Help-B-ydULcp.js";class O extends A{constructor(){super("GPE_CondShenFenStation");l(this,"Desc0",`
  #### 说明
   - 默认为该模式。
   - 提交人员登录部门就是，条件的判断参数.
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
      `);this.PageTitle="岗位条件人员身份"}Init(){return h(this,null,function*(){this.entity=new S,this.KeyOfEn=o.SpecOperWay;const e=new S(this.PKVal);yield e.Retrieve(),this.AddGroup("A","按发送节点提交人计算"),this.Blank("0","发送人登录部门下所有岗位",this.HelpUn),this.Blank("1","发送人的所有部门的岗位",this.HelpUn),this.Blank("2","发送人选择部门+岗位",this.HelpUn),this.AddGroup("B","按指定节点提交人计算");const t=`SELECT NodeID No,Name FROM WF_Node WHERE FK_Flow='${e.FK_Flow}'`;this.SingleDDLSQL("10","指定节点提交人的使用部门下所有岗位",o.SpecOperPara,this.HelpUn,t,!1),this.SingleDDLSQL("11","指定节点提交人的所有部门的岗位",o.SpecOperPara,this.HelpUn,t,!1),this.SingleDDLSQL("24","指定节点提交人的使用部门所使用的岗位",o.SpecOperPara,this.HelpUn,t,!1);const s="ND"+parseInt(e.FK_Flow)+"Rpt",p=F.SQLOfMapAttrsGener(s);this.AddGroup("C","按表单字段人员计算"),this.SingleDDLSQL("20","字段(参数)人员的主部门下所有的岗位",o.SpecOperPara,this.HelpUn,p,!1),this.SingleDDLSQL("21","字段(参数)人员的所有部门的岗位",o.SpecOperPara,this.HelpUn,p,!1),this.SingleDDLSQL("22","字段(参数)就是岗位编号",o.SpecOperPara,this.HelpUn,p,!1)})}AfterSave(e,t){if(e==t)throw new Error("Method not implemented.")}BtnClick(e,t,s){if(e==t||e===s)throw new Error("Method not implemented.")}}export{O as GPE_CondShenFenStation};
