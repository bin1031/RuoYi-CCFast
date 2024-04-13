var p=Object.defineProperty;var s=(i,o,t)=>o in i?p(i,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[o]=t;var r=(i,o,t)=>(s(i,typeof o!="symbol"?o+"":o,t),t);import{PageBaseGroupEdit as c}from"./PageBaseGroupEdit-DMFJHAQk.js";import{Flow as n}from"./Flow-D0TBTmod.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./entry/index-DYiKYbb9-1712995621163.js";import"./vue-D_JyjWda.js";import"./antd-BpIQzwDt.js";import"./DataType-Co6YmCWq.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-D34y_6Wk.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-BTQWhsy5.js";import"./Help-B-ydULcp.js";import"./EntityNoName-BwMautX2.js";import"./Entities-Cvq59Y9g.js";import"./UAC-VFI77870.js";import"./Map-CV7g1c7m.js";import"./Attrs-BJGdUTzy.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-DcpvuTNZ.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D_U-k6Wz.js";import"./EnMapExt-CZrMjlo3.js";import"./EntityMyPK-CRo-VxAb.js";import"./BSEntity-DPXERJ0s.js";import"./Events-D9tOL1Ad.js";class g extends c{constructor(){super("GPE_SyncRole");r(this,"Desc0",`
  #### 帮助
  - 数据同步，就是在流程运动过程过程中向他系统读写数据.
  - 默认为不同步.
  - 根据应用系统的需求，设置同步时间与同步方式.
  - 使用ccbpm的数据同步功能可能定期的向指定的系统推送数据.
  - 推送什么数据，在同步内容里定义。
  ##### 应用场景
  - 请假流程中，请假信息需要写入到HR系统中去.
  - 订单流程需要写入到ERP，进销存系统中去.
  ##### 其他
  - 流程都有一个业务数据表,默认名字NDxxxRpt,此表的名字可以自定义.
  - ccbpm在运行过程中，都把业务数据写入到这个表里，该表的数据是流程数据+业务数据组成.
  - 二次开发人员可以通过访问该表定期的获取数据,也可以使用触发器来完成数据同步.
`);r(this,"Desc1",`
  #### 帮助
  - 当用户执行发送的时候执行数据同步
  - 任何节点执行发送,都执行同步.
  #### 其它
  - 如果数据量太大,就会导致发送变慢.
`);r(this,"Desc2",`
  #### 帮助
  - 在流程的结束事件里执行同步.
`);r(this,"Desc3",`
  #### 帮助
  - 在指定的节点发送的事件里执行同步.
  - 请选择要执行的节点.
`);this.PageTitle="同步数据规则"}Init(){this.entity=new n,this.KeyOfEn="DTSWay",this.AddGroup("A","数据同步规则"),this.Blank("0","不执行同步",this.Desc0),this.Blank("1","任何节点发送后都执行同步",this.Desc1);const t=`SELECT NodeID as No,Name FROM WF_Node WHERE FK_Flow='${this.PKVal}' `;this.SelectItemsByList("3","指定的节点发送后",this.Desc3,!0,t,"DTSSpecNodes",""),this.Blank("2","流程结束时",this.Desc2)}AfterSave(t,e){if(t==e)throw new Error("Method not implemented.")}BtnClick(t,e,m){if(t==e||t===m)throw new Error("Method not implemented.")}}export{g as GPE_SyncRole};
