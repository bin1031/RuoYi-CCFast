var o=(s,e,r)=>new Promise((d,a)=>{var c=t=>{try{l(r.next(t))}catch(n){a(n)}},f=t=>{try{l(r.throw(t))}catch(n){a(n)}},l=t=>t.done?d(t.value):Promise.resolve(t.value).then(c,f);l((r=r.apply(s,e)).next())});import{o as m,U as p,h as F,D as N,W as u,p as T,n as D}from"./entry/index-D1KiW6Ye-1772173619516.js";import{b as i}from"./antd-CUTIsBG-.js";import"./vue-B_nnECRD.js";class S extends m{get HisUAC(){const e=new p;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}constructor(e){super("TS.Sys.Printer.LabelField"),e&&(this.MyPK=e)}get EnMap(){const e=new F("Sys_LabelField","标签字段");return e.AddMyPK(),e.AddTBString("FieldNo",null,"字段编号",!0,!1,1,60,120,!0),e.AddTBString("FieldName",null,"字段名称",!0,!1,0,60,120,!0),e.AddDDLStringEnum("FieldType","Text","字段类型","@Text=表单字段@SQL=SQL语句@Func=函数@Proc=过程",!0),e.AddBoolean("IsJson",!1,"是否JSON",!0,!0),e.AddTBString("FuncNo",null,"函数名称",!0,!1,0,300,200,!0),e.AddTBStringDoc("Doc",null,"函数表达式",!0,!1,!0,`
      Text.开头表示表单字段
      SQL.开头表示SQL语句
      FN.开头表示数据库函数
      Def.开头表示默认值
      例如
      Text.WenBen1
      SQL.SELECT FK_Dept From Port_Emp WHERE No='@WebUser.No'
      FN.Func_Year()
      Def.'ABC'
    `),e.AddTBStringDoc("Remark",null,"备注",!0,!1,!0),e.AddTBString("CreateNo",null,"创建人编号",!1,!1,0,60,60),e.AddTBString("CreateName",null,"创建人名称",!1,!1,0,60,60),e.AddTBDateTime("RDT",null,"创建日期",!1,!1),this._enMap=e,this._enMap}beforeInsert(){return o(this,null,function*(){return this.MyPK=N.GenerGUID(),this.CreateNo=u.No,this.CreateName=u.Name,this.RDT=T.CurrentDateTime,!this.FieldNo||!this.FieldName?(i.error("字段编号/字段名称不能为空"),Promise.resolve(!1)):this.FileType==="Func"&&(!this.FuncNo||!this.Doc)?(i.error("字段类型为函数时,函数名/函数表达式不能为空"),Promise.resolve(!1)):(yield new h().Retrieve("FieldNo",this.FieldNo))>0?(i.error("字段["+this.FiledNo+"]已经存在"),Promise.resolve(!1)):Promise.resolve(!0)})}}class h extends D{get GetNewEntity(){return new S}constructor(){super()}}export{S as LabelField,h as LabelFields};
