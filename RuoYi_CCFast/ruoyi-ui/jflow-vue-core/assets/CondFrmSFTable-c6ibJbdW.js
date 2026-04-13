import{ZP as e,bF as t,cP as n,iP as r,ol as i}from"./mobile-app-CtoiDAbU.js";var a=class extends r{constructor(e){super(`TS.WF.CondFrmSFTable`),e&&(this.MyPK=e)}get HisUAC(){let e=new t;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){let e=new n(`WF_Cond`,`表单条件`);return e.AddMyPK(),e.AddTBString(i.FrmID,``,`表单ID`,!0,!0,0,200,20,!1),e.AddTBString(i.FrmName,``,`表单名称`,!0,!0,0,200,20,!1),e.AddTBString(i.FK_Attr,``,`字段`,!0,!0,0,200,20,!1),e.AddTBString(i.AttrKey,``,`字段`,!0,!0,0,200,20,!1),e.AddTBString(i.AttrName,``,`字段名`,!0,!0,0,200,20,!1),e.AddDDLStringEnum(i.FK_Operator,`=`,`操作符`,`@dengyu=等于
    @budengyu=不等于
    @like=包含
    @notlike=不包含
    @in=在范围内
    @notin=不在范围内
    `,!0,`多个选项，建议使用多个条件。`,!1),e.AddTBString(i.OperatorValue,``,`值`,!0,!1,0,200,20,!0),e.AddTBString(i.Tag1,``,`外键`,!1,!1,0,200,20,!1),e.AddTBAtParas(2e3),e.AddTBString(i.Note,``,`备注`,!1,!1,0,200,20,!1),this._enMap=e,this._enMap}beforeUpdateInsertAction(){let t=this.FrmName,n=this.FK_Attr,r=e.OperName(this.FK_Operator),i=this.OperatorValue;return this.Note=`表单:[${t}]字段: [${n}${this.AttrName}] [${r}] [${i}] `,Promise.resolve(!0)}async beforeInsert(){return Promise.resolve(!0)}};export{a as CondFrmSFTable};