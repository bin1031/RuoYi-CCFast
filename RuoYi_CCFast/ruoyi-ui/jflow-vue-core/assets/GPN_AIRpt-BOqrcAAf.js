import{Dl as e,Sj as t,aM as n,xA as r,xj as i}from"./mobile-app-B7PGQM-Z.js";var a=class extends t{constructor(){super(`GPN_AIRpt`),this.PageTitle=`表单AI白色大屏`}async Init(){throw Error(`未实现`)}async GenerWindows(){let t=new e(`BP.WF.HttpHandler.WF_Admin_AI`),n=this.RequestVal(`tb1`,`SelectedBill`);(n==null||n==null||n||n==``||n==` `)&&(n=this.RequestVal(`tb1`,`SelectedEntity`),await(await r.GetEn(n)).Init()),t.AddPara(`FrmID`,n),t.AddPara(`PageID`,this.RequestVal(`PageID`));let i=await t.DoMethodReturnJson(`WhiteRpt_GenerWindows`);return JSON.stringify(i)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(t,r,a,o,s){if(t.includes(`SelectedBill.Windows`)==1){let t=new e(`BP.WF.HttpHandler.WF_Admin_AI`);t.AddPara(`FrmID`,this.RequestVal(`tb1`,`SelectedBill`)),t.AddPara(`PageID`,this.RequestVal(`PageID`)),t.AddPara(`Vals`,a);let r=await t.DoMethodReturnString(`WhiteRpt_SaveWindows`);return new i(n.CloseAndReload,r)}if(t.includes(`SelectedEntity.Windows`)==1){let t=new e(`BP.WF.HttpHandler.WF_Admin_AI`);t.AddPara(`FrmID`,this.RequestVal(`tb1`,`SelectedEntity`)),t.AddPara(`PageID`,this.RequestVal(`PageID`)),t.AddPara(`Vals`,a);let r=await t.DoMethodReturnString(`WhiteRpt_SaveWindows`);return new i(n.CloseAndReload,r)}}SelectedBill_Help=`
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
`;SelectedEntity_Help=`
#### 依据实体创建AI大屏（规划中）
- **功能说明**: 选择已存在的实体，系统将使用AI技术自动为该实体生成白色风格的大屏展示页面
- **状态**: 功能规划中，尚未实现
- **预期功能**: 
  - 自动分析实体的字段结构
  - 智能推荐合适的图表类型
  - 自动生成大屏布局
`;AlertCar=`
    我要做一个车辆管理表单。
    基础信息包含车辆编号，名称，车牌号、车辆类型(轿车、工程车、清洁车)等基础字段，请提供.
    从表有如下几个，请给出每个从表的字段。
    车辆配件：
    维修记录：
    出车记录：
    `;SearchHelp=`
    我要做一个车辆管理表单。
    基础信息包含车辆编号，名称，车牌号、车辆类型(轿车、工程车、清洁车)等基础字段，请提供.
    从表有如下几个，请给出每个从表的字段。
    车辆配件：
    维修记录：
    出车记录：
    `};export{a as GPN_AIRpt};