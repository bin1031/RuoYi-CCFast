var h=Object.defineProperty;var p=(s,r,e)=>r in s?h(s,r,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[r]=e;var i=(s,r,e)=>p(s,typeof r!="symbol"?r+"":r,e);var l=(s,r,e)=>new Promise((a,d)=>{var o=n=>{try{t(e.next(n))}catch(c){d(c)}},A=n=>{try{t(e.throw(n))}catch(c){d(c)}},t=n=>n.done?a(n.value):Promise.resolve(n.value).then(o,A);t((e=e.apply(s,r)).next())});import u from"./HttpHandler-BXXYgg3R.js";import{X as w,aC as R,G as P,k as I}from"./entry/index-D1KiW6Ye-1772173619516.js";import"./antd-CUTIsBG-.js";import"./vue-B_nnECRD.js";class y extends w{constructor(){super("GPN_AIRpt");i(this,"SelectedBill_Help",`
#### 依据单据创建AI大屏
- **功能说明**: 选择已存在的单据，系统将使用AI技术自动为该单据生成白色风格的大屏展示页面
- **操作步骤**:
  1. 从单据列表中选择一个单据
  2. 系统会自动分析单据的字段和数据结构
  3. 选择要展示的窗体组件
  4. 系统自动生成大屏配置
- **注意事项**: 
  - 功能目前处于开发阶段
  - 需要确保单据已正确配置
  - 生成的窗体可以根据需要进行调整
`);i(this,"SelectedEntity_Help",`
#### 依据实体创建AI大屏（规划中）
- **功能说明**: 选择已存在的实体，系统将使用AI技术自动为该实体生成白色风格的大屏展示页面
- **状态**: 功能规划中，尚未实现
- **预期功能**: 
  - 自动分析实体的字段结构
  - 智能推荐合适的图表类型
  - 自动生成大屏布局
`);i(this,"AlertCar",`
    我要做一个车辆管理表单。
    基础信息包含车辆编号，名称，车牌号、车辆类型(轿车、工程车、清洁车)等基础字段，请提供.
    从表有如下几个，请给出每个从表的字段。
    车辆配件：
    维修记录：
    出车记录：
    `);i(this,"SearchHelp",`
    我要做一个车辆管理表单。
    基础信息包含车辆编号，名称，车牌号、车辆类型(轿车、工程车、清洁车)等基础字段，请提供.
    从表有如下几个，请给出每个从表的字段。
    车辆配件：
    维修记录：
    出车记录：
    `);this.PageTitle="表单AI白色大屏"}Init(){return l(this,null,function*(){throw new Error("未实现")})}GenerWindows(){return l(this,null,function*(){const e=new u("BP.WF.HttpHandler.WF_Admin_AI");let a=this.RequestVal("tb1","SelectedBill");(a==null||a==null||a||a==""||a==" ")&&(a=this.RequestVal("tb1","SelectedEntity"),yield(yield R.GetEn(a)).Init()),e.AddPara("FrmID",a),e.AddPara("PageID",this.RequestVal("PageID"));const d=yield e.DoMethodReturnJson("WhiteRpt_GenerWindows");return JSON.stringify(d)})}GenerSorts(){return l(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,a,d,o,A){return l(this,null,function*(){if(e.includes("SelectedBill.Windows")==!0){const t=new u("BP.WF.HttpHandler.WF_Admin_AI");t.AddPara("FrmID",this.RequestVal("tb1","SelectedBill")),t.AddPara("PageID",this.RequestVal("PageID")),t.AddPara("Vals",d);const n=yield t.DoMethodReturnString("WhiteRpt_SaveWindows");return new P(I.CloseAndReload,n)}if(e.includes("SelectedEntity.Windows")==!0){const t=new u("BP.WF.HttpHandler.WF_Admin_AI");t.AddPara("FrmID",this.RequestVal("tb1","SelectedEntity")),t.AddPara("PageID",this.RequestVal("PageID")),t.AddPara("Vals",d);const n=yield t.DoMethodReturnString("WhiteRpt_SaveWindows");return new P(I.CloseAndReload,n)}})}}export{y as GPN_AIRpt};
