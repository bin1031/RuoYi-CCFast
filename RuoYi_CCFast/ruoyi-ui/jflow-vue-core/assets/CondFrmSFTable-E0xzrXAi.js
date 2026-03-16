import{SM as e,_j as t,fc as n,nM as r,yj as i}from"./mobile-app-B7PGQM-Z.js";var a=class extends t{constructor(e){super(`TS.WF.CondFrmSFTable`),e&&(this.MyPK=e)}get HisUAC(){let t=new e;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!1,t}get EnMap(){let e=new i(`WF_Cond`,`表单条件`);return e.AddMyPK(),e.AddTBString(n.FrmID,``,`表单ID`,!0,!0,0,200,20,!1),e.AddTBString(n.FrmName,``,`表单名称`,!0,!0,0,200,20,!1),e.AddTBString(n.FK_Attr,``,`字段`,!0,!0,0,200,20,!1),e.AddTBString(n.AttrKey,``,`字段`,!0,!0,0,200,20,!1),e.AddTBString(n.AttrName,``,`字段名`,!0,!0,0,200,20,!1),e.AddDDLStringEnum(n.FK_Operator,`=`,`操作符`,`@dengyu=等于
    @budengyu=不等于
    @like=包含
    @notlike=不包含
    @in=在范围内
    @notin=不在范围内
    `,!0,`多个选项，建议使用多个条件。`,!1),e.AddTBString(n.OperatorValue,``,`值`,!0,!1,0,200,20,!0),e.AddTBString(n.Tag1,``,`外键`,!1,!1,0,200,20,!1),e.AddTBAtParas(2e3),e.AddTBString(n.Note,``,`备注`,!1,!1,0,200,20,!1),this._enMap=e,this._enMap}beforeUpdateInsertAction(){let e=this.FrmName,t=this.FK_Attr,n=r.OperName(this.FK_Operator),i=this.OperatorValue;return this.Note=`表单:[${e}]字段: [${t}${this.AttrName}] [${n}] [${i}] `,Promise.resolve(!0)}async beforeInsert(){return Promise.resolve(!0)}};export{a as CondFrmSFTable};