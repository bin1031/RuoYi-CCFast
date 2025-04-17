var i=Object.defineProperty;var p=(s,t,e)=>t in s?i(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var D=(s,t,e)=>p(s,typeof t!="symbol"?t+"":t,e);import{MapDtl as r}from"./MapDtl-COisd0k8.js";import{PageBaseGroupEdit as l}from"./PageBaseGroupEdit-CMX21smB.js";import"./entry/index-UPvV1eud-1744855712139.js";import"./vue-DEq9IAYv.js";import"./antd-CuKVyN6-.js";import"./Help-D0bDMZWg.js";class k extends l{constructor(){super("GPE_DtlOpenType");D(this,"Desc0",`
  #### Help
- 只能查看自己的数据。
  `);D(this,"Desc1",`
   #### Help
   - 查询格式  @DtlOpenField = @WorkID.
   -   @DtlOpenField 默认为 RefPK , 通常情况下  RefPK=@WorkID.

  - 场景1: 在线性流程节点中， 第1个节点的数据，能被其他节点所能看到，但是要保障存储表表名一致。
  - 场景2：在父子流程中，父流程如果是分合流，子线程上启动的子流程填写的从表， 父流程的干流程节点需要看到子流程的从表数据。 就需要配置 @PFID = @WorkID.  既: 要查询的字段设置为PFID.  在从表里，需要手工的增加PFID的隐藏字段，请参考实例流程。 079，080
 
  `);D(this,"Desc2",`
   #### 帮助
- 场景：在同一个流程中，子线程节点可以看到分流节点的数据.  比如：分流节点有一个从表，
     子线程要看到分流节点的从表数据， 如果子线程需要新增数据，新增的数据也会汇总到干流程上去.
   `);D(this,"Desc4",`
#### 帮助
- 场景1：对于工单类的流程，一批任务分配给不同的人员，下一个节点每个维修人员都只能看到自己的任务数据。DtlOpenPara 是从表的字段。
  `);D(this,"Desc3",`
    #### 帮助
- 场景1：子流程的发起是从非子线程(干流程节点)上发起的，子流程需要看到父流程的从表数据，比如：父流程上干流程节点有一个从表，子流程需要看到， 就配置这种模式.
- 场景2：子流程的发起是从子线程上发起的，子流程看到的，父流程的子线程上填写的数据。
      `);this.PageTitle="数据开放规则"}Init(){this.entity=new r,this.KeyOfEn="DtlOpenType",this.AddGroup("A","数据开放规则"),this.Blank("0","操作员可以查看自己的数据",this.Desc0),this.Blank("1","按照WorkID-计算",this.Desc0);const e=`SELECT KeyOfEn AS No,Name From Sys_MapAttr WHERE FK_MapData='${this.RefPKVal}' `;this.SelectItemsByList("2","按照WorkID-计算并指定查询的字段",this.Desc1,!0,e,"DtlOpenPara"),this.Blank("3","按照：FID-干流程ID 计算.",this.Desc2),this.Blank("4","PWorkID-父流程",this.Desc3);const a=`SELECT KeyOfEn AS No,Name From Sys_MapAttr WHERE FK_MapData='${this.RefPKVal}' `;this.SelectItemsByList("5","WorkID+指定人员账号字段.",this.Desc4,!0,a,"DtlOpenPara")}BtnClick(e,a,o){}AfterSave(e,a){}}export{k as GPE_DtlOpenType};
