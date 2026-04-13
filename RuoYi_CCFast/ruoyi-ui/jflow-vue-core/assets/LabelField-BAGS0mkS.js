import{XM as e,YP as t,bF as n,cP as r,iP as i,mj as a,oB as o,rP as s}from"./mobile-app-CtoiDAbU.js";var c=class extends i{get HisUAC(){let e=new n;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}constructor(e){super(`TS.Sys.Printer.LabelField`),e&&(this.MyPK=e)}get EnMap(){let e=new r(`Sys_LabelField`,`标签字段`);return e.AddMyPK(),e.AddTBString(`FieldNo`,null,`字段编号`,!0,!1,1,60,120,!0),e.AddTBString(`FieldName`,null,`字段名称`,!0,!1,0,60,120,!0),e.AddDDLStringEnum(`FieldType`,`Text`,`字段类型`,`@Text=表单字段@SQL=SQL语句@Func=函数@Proc=过程`,!0),e.AddBoolean(`IsJson`,!1,`是否JSON`,!0,!0),e.AddTBString(`FuncNo`,null,`函数名称`,!0,!1,0,300,200,!0),e.AddTBStringDoc(`Doc`,null,`函数表达式`,!0,!1,!0,`
      Text.开头表示表单字段
      SQL.开头表示SQL语句
      FN.开头表示数据库函数
      Def.开头表示默认值
      例如
      Text.WenBen1
      SQL.SELECT FK_Dept From Port_Emp WHERE No='@WebUser.No'
      FN.Func_Year()
      Def.'ABC'
    `),e.AddTBStringDoc(`Remark`,null,`备注`,!0,!1,!0),e.AddTBString(`CreateNo`,null,`创建人编号`,!1,!1,0,60,60),e.AddTBString(`CreateName`,null,`创建人名称`,!1,!1,0,60,60),e.AddTBDateTime(`RDT`,null,`创建日期`,!1,!1),this._enMap=e,this._enMap}async beforeInsert(){return this.MyPK=e.GenerGUID(),this.CreateNo=a.No,this.CreateName=a.Name,this.RDT=t.CurrentDateTime,!this.FieldNo||!this.FieldName?(o.error(`字段编号/字段名称不能为空`),Promise.resolve(!1)):this.FileType===`Func`&&(!this.FuncNo||!this.Doc)?(o.error(`字段类型为函数时,函数名/函数表达式不能为空`),Promise.resolve(!1)):await new l().Retrieve(`FieldNo`,this.FieldNo)>0?(o.error(`字段[`+this.FiledNo+`]已经存在`),Promise.resolve(!1)):Promise.resolve(!0)}},l=class extends s{get GetNewEntity(){return new c}constructor(){super()}};export{c as LabelField,l as LabelFields};