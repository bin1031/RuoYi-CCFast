import{E as r,U as n,h as a,ak as s}from"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class o extends r{constructor(e){super("TS.CCFast.Windows.WinTargetView"),e&&this.setPKVal(e)}get HisUAC(){const e=new n;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new a("GPM_WindowTemplate","详情窗体配置");return e.GroupBarShowModel=0,e.AddGroupAttr("基本信息"),e.AddTBStringPK("No",null,"编号",!0,!1,1,50,200),e.AddTBString("Name",null,"名称",!0,!1,0,100,200,!0),e.AddTBString("TargetModel",null,"详情模式",!0,!1,0,100,200),e.AddGroupAttr("打开方式"),e.AddDDLSysEnum("OpenModel",1,"打开方式",!0,!1,"OpenModel","@0=不设置@1=Drawer(抽屉)@2=Modal(弹窗)@3=NewWindow(新窗口)@4=IFrame(内嵌框架)"),e.SetHelperAlert("OpenModel",`
#### 打开方式说明
- **Drawer(抽屉)**：从右侧滑出，宽度可配置百分比
- **Modal(弹窗)**：中央弹出对话框，宽高可配置像素值
- **NewWindow(新窗口)**：打开新的浏览器标签页
- **IFrame(内嵌框架)**：在抽屉内使用IFrame加载页面
    `),e.AddTBInt("WinW",60,"宽度",!0,!1),e.SetHelperAlert("WinW","Drawer模式为百分比(如60表示60%)，Modal模式为像素(如800)"),e.AddTBInt("WinH",500,"高度",!0,!1),e.SetHelperAlert("WinH","仅对Modal弹窗模式有效，单位为像素"),this._enMap=e,this._enMap}}class p extends s{get GetNewEntity(){return new o}constructor(){super()}}export{o as WinTargetView,p as WinTargetViews};
