var s=Object.defineProperty;var p=(e,t,a)=>t in e?s(e,t,{enumerable:!0,configurable:!0,writable:!0,value:a}):e[t]=a;var i=(e,t,a)=>p(e,typeof t!="symbol"?t+"":t,a);import{p as o}from"./entry/index-D1KiW6Ye-1772173619516.js";import{PageBaseGroupEdit as n}from"./PageBaseGroupEdit-XA5NiGIs.js";import{Flow as c}from"./Flow-TIiSVH0F.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class u extends n{constructor(){super("GPE_BatchStart");i(this,"Desc0",` 
  #### 不启用
  - **定义**：不启动流程的批量发起功能，用户只能一次发起一个流程实例
  - **特点**：默认模式，每次只能发起一个流程
  - **适用场景**：单个流程发起，不需要批量处理的场景
  - **注意事项**：选择此选项后，用户无法批量发起流程
    `);i(this,"Desc1",` 
  #### 启用批量发起
  - **定义**：启用批量发起功能，允许用户一次批量发起多个流程实例
  - **配置方式**：设置一次发起的记录数（如：10条），用户可以选择多条数据一次发起
  - **特点**：提高发起效率，适合批量处理场景
  - **适用场景**：
    - 批量审批：需要批量处理多个相同类型的业务
    - 数据导入：从数据源批量导入并发起流程
    - 批量操作：需要同时处理多个流程实例
  - **注意事项**：
    - 需要设置一次发起的记录数，避免一次发起过多导致系统负载过高
    - 批量发起的流程实例是独立的，互不影响
    `);this.PageTitle="批量发起"}Init(){this.entity=new c,this.KeyOfEn="BatStartRole",this.AddGroup("A","批量发起"),this.Blank("0","不启用",this.Desc0),this.SingleTB("1","启用批量发起","BatchListCount",this.Desc1,"一次发起多少条记录",o.AppString)}AfterSave(a,r){}BtnClick(a,r,h){}}export{u as GPE_BatchStart};
