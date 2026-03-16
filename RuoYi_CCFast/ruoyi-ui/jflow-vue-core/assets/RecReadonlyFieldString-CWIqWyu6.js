import{SM as e,_j as t,yj as n}from"./mobile-app-B7PGQM-Z.js";var r=class extends t{constructor(e){super(`TS.CCBill.RecReadonlyFieldString`),e&&(this.MyPK=e)}get HisUAC(){let t=new e;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!1,t}get EnMap(){let e=new n(`Frm_DBRole`,`表单条件`);return e.AddMyPK(),e.AddTBString(`AttrID`,``,`字段ID`,!0,!0,0,200,20,!1),e.AddTBString(`AttrKey`,``,`字段`,!0,!0,0,200,20,!1),e.AddTBString(`AttrName`,``,`字段名`,!0,!0,0,200,20,!1),e.AddDDLStringEnum(`OperatorMark`,`=`,`操作符`,`@dengyu=等于
    @budengyu=不等于
    @like=包含
    @notlike=不包含
    @in=在范围内
    @notin=不在范围内
    `,!0,``,!1),e.AddTBString(`OperatorValue`,``,`值`,!0,!1,0,200,20,!0),e.AddTBAtParas(2e3),e.AddBoolean(`IsEnable`,!0,`是否启用？`,!0,!0,!0),e.ParaFields=`,AttrID,AttrKey,AttrName,OperatorMark,OperatorValue,`,e.AddTBString(`Docs`,``,`值`,!1,!1,0,200,20,!1),this._enMap=e,this._enMap}beforeUpdateInsertAction(){return this.Docs=`字段: [${this.AttrKey}${this.AttrName}] [${this.OperatorMark}] [${this.OperatorValue}] `,Promise.resolve(!0)}async beforeInsert(){return Promise.resolve(!0)}};export{r as RecReadonlyFieldString};