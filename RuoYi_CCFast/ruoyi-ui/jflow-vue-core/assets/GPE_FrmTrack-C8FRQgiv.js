import{Wv as e,vA as t}from"./mobile-app-B7PGQM-Z.js";var n=class extends e{constructor(){super(`GPE_FrmTrack`),this.PageTitle=`轨迹组件`}Init(){this.entity=new t,this.KeyOfEn=`FrmTrackSta`,this.AddGroup(`A`,`组件状态`),this.Blank(`0`,`禁用`,this.Desc0),this.AddEntity(`1`,`显示轨迹图`,new t,this.Desc1),this.AddEntity(`2`,`显示轨迹表`,new t,this.Desc2)}BtnClick(e,t,n){}AfterSave(e,t){}Desc0=`
  #### 禁用轨迹组件
  - 不显示轨迹组件，表单中不显示操作轨迹。
  - **特点**：不显示轨迹信息，节省界面空间。
  - **适用场景**：不需要显示操作轨迹的场景。
  `;Desc1=`
  #### 显示轨迹图
  - 以图形形式显示操作轨迹，直观展示操作流程。
  - **特点**：图形化展示，视觉效果更好。
  - **适用场景**：需要直观展示操作流程的场景。
  #### 使用场景
  - 操作记录：记录表单的操作历史
  - 审计追踪：追踪表单的修改历史
  - 流程展示：展示表单的操作流程
  #### 注意事项
  - 轨迹图会显示所有操作记录
  - 可以点击查看详细信息
  `;Desc2=`
  #### 显示轨迹表
  - 以表格形式显示操作轨迹，详细展示操作信息。
  - **特点**：表格形式展示，信息更详细。
  - **适用场景**：需要详细展示操作信息的场景。
  #### 使用场景
  - 操作记录：详细记录表单的操作历史
  - 审计追踪：详细追踪表单的修改历史
  - 数据查询：查询表单的操作记录
  #### 注意事项
  - 轨迹表会显示所有操作记录的详细信息
  - 可以排序、筛选操作记录
  - 支持导出操作记录
  `};export{n as GPE_FrmTrack};