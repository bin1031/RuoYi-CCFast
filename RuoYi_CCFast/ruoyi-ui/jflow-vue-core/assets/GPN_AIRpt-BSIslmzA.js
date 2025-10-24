var w=Object.defineProperty;var R=(s,r,e)=>r in s?w(s,r,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[r]=e;var c=(s,r,e)=>R(s,typeof r!="symbol"?r+"":r,e);var i=(s,r,e)=>new Promise((a,d)=>{var l=n=>{try{t(e.next(n))}catch(o){d(o)}},P=n=>{try{t(e.throw(n))}catch(o){d(o)}},t=n=>n.done?a(n.value):Promise.resolve(n.value).then(l,P);t((e=e.apply(s,r)).next())});import u from"./HttpHandler-B--pHkab.js";import{V as I,az as p,G as A,k as h}from"./entry/index-CAik1gEW-1761303463927.js";import"./antd-COCqnrzr.js";import"./vue-DTi-L95t.js";class g extends I{constructor(){super("GPN_AIRpt");c(this,"AlertCar",`
    我要做一个车辆管理表单。
    基础信息包含车辆编号，名称，车牌号、车辆类型(轿车、工程车、清洁车)等基础字段，请提供.
    从表有如下几个，请给出每个从表的字段。
    车辆配件：
    维修记录：
    出车记录：
    `);c(this,"SearchHelp",`
    我要做一个车辆管理表单。
    基础信息包含车辆编号，名称，车牌号、车辆类型(轿车、工程车、清洁车)等基础字段，请提供.
    从表有如下几个，请给出每个从表的字段。
    车辆配件：
    维修记录：
    出车记录：
    `);this.PageTitle="表单AI白色大屏"}Init(){return i(this,null,function*(){throw new Error("未实现")})}GenerWindows(){return i(this,null,function*(){const e=new u("BP.WF.HttpHandler.WF_Admin_AI");let a=this.RequestVal("tb1","SelectedBill");(a==null||a==null||a||a==""||a==" ")&&(a=this.RequestVal("tb1","SelectedEntity"),yield(yield p.GetEn(a)).Init()),e.AddPara("FrmID",a),e.AddPara("PageID",this.RequestVal("PageID"));const d=yield e.DoMethodReturnJson("WhiteRpt_GenerWindows");return JSON.stringify(d)})}GenerSorts(){return i(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,a,d,l,P){return i(this,null,function*(){if(e.includes("SelectedBill.Windows")==!0){const t=new u("BP.WF.HttpHandler.WF_Admin_AI");t.AddPara("FrmID",this.RequestVal("tb1","SelectedBill")),t.AddPara("PageID",this.RequestVal("PageID")),t.AddPara("Vals",d);const n=yield t.DoMethodReturnString("WhiteRpt_SaveWindows");return new A(h.CloseAndReload,n)}if(e.includes("SelectedEntity.Windows")==!0){const t=new u("BP.WF.HttpHandler.WF_Admin_AI");t.AddPara("FrmID",this.RequestVal("tb1","SelectedEntity")),t.AddPara("PageID",this.RequestVal("PageID")),t.AddPara("Vals",d);const n=yield t.DoMethodReturnString("WhiteRpt_SaveWindows");return new A(h.CloseAndReload,n)}})}}export{g as GPN_AIRpt};
