var N=Object.defineProperty;var F=(I,T,t)=>T in I?N(I,T,{enumerable:!0,configurable:!0,writable:!0,value:t}):I[T]=t;var o=(I,T,t)=>F(I,typeof T!="symbol"?T+"":T,t);var c=(I,T,t)=>new Promise((E,r)=>{var m=e=>{try{i(t.next(e))}catch(a){r(a)}},f=e=>{try{i(t.throw(e))}catch(a){r(a)}},i=e=>e.done?E(e.value):Promise.resolve(e.value).then(m,f);i((t=t.apply(I,T)).next())});import{V as h,O as M,G as l,k as p,bc as S,q as u,av as w,ay as D}from"./entry/index-DY8n7aG7-1763381859104.js";import{FrmAttachment as A}from"./FrmAttachment-jPG-OUlQ.js";import{GPN_NewDDL as U}from"./GPN_NewDDL-ChVnM_dJ.js";import{SysEnumMain as d}from"./SysEnumMain-Mj0UY1hH.js";import"./vue-D0O2LKXO.js";import"./antd-BlWSGu0I.js";import"./SysEnum-C6nCVNMU.js";class O extends h{constructor(){super("GPN_EnTableField");o(this,"HelpString",`
  #### 帮助
   - 文本类型的字段.
   - 比如:姓名、编号、地址、电话、邮件.
  `);o(this,"HelpInt",`
  #### 帮助
   - 整数类型数据.
  `);o(this,"HelpNumber",`
  #### 帮助
  - 数值类型数据.
  `);o(this,"HelpEnumDDL",`
    #### 帮助
    - 枚举类型数据: 枚举值,枚举标签; 
    `);o(this,"HelpEnumNew",`
        #### 帮助
        - 填写格式: 枚举值,枚举标签; 
        - 例如: ty,团员;dy=党员;qz,群众;
        - 系统解析为: ty是团员, dy是党员, qz是群众.
      
        #### 数据存储.
        - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
        - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
        - abc字段存储的是标记, abcT存储的是标签.
        `);o(this,"Blank",`
  #### 帮助
  - 空白的字段: 用于加载表单的时候，他的数据源是通过，由参数的字典获得的.
  - 比如：表单里由，片区、省份、地市、区县四个下拉框字段. 当表单加载的时候，在没有确定片区其他的三个字段都无法确定值。
  - 省份、地区、区县就需要绑定空白数据源外键.
  - 使用级联关系，把其他的字段数据实现数据级联查询.
  `);o(this,"HelpBoolean",`
    #### 帮助
    - 填写格式:开关类型数据.
    `);o(this,"HelpJE",`
  #### 帮助
  - 金额类型数据; 
  `);o(this,"HelpTime",`
  #### 帮助
  - 时间类型数据.
  `);o(this,"HelpDT",`
  #### 帮助
  - 日期类型数据; 
  `);o(this,"FieldAth",`
  #### 帮助
  - 字段附件，附件以字段名的形式在页面中显示; 
  #### 图例
  ![输入图片说明](./resource/WF/Admin/FrmLogic/SFTable/Img/Ath1.png "屏幕截图.png") 
  #### 数据存储
  - 附件的默认保存在web服务器上。
  - 可以保存到ftp服务器上, ftp的服务器的连接配置在全局的配置文件中。
  - 如果需要保存到数据库，就需要考虑数据库的存储与备份的问题，文件将会存储在 Sys_FrmAttachmentDB 表中。
 
    `);this.ForEntityClassID="TS.FrmUI.EnTableMapAttr"}Init(){this.PageTitle="新建参数",this.ForEntityClassID="TS.FrmUI.EnTableMapAttr",this.AddGroup("Nurel","参数"),this.TextBox2_NameNo("String","文本",this.HelpString,"Str","字段名","中文名",""),this.TextBox2_NameNo("Int","整数",this.HelpInt,"Int","字段名","中文名",""),this.TextBox2_NameNo("Number","数值",this.HelpNumber,"Num","字段名","中文名",""),this.TextBox2_NameNo("JE","金额",this.HelpJE,"JE","字段名","中文名",""),this.TextBox2_NameNo("Time","日期时间",this.HelpTime,"DT","字段名","中文名",""),this.TextBox2_NameNo("DT","日期",this.HelpDT,"DT","字段名","中文名",""),this.TextBox2_NameNo("Boolean","开关",this.HelpBoolean,"Is","字段名","中文名",""),this.AddGroup("Enum","枚举字段");const t=M.SQLEnumMain;this.SelectItemsByList("SelectedEnum","新建枚举字段",U.SelectedEnum,!1,t),this.AddFunction("AdminEnum","枚举库维护",this.AdminEnum),this.AddGroup("FK","外键字段"),this.SelectItemsByList("SelectedDict","新建外键字段",this.HelpEnumDDL,!1,M.SQLSFTable),this.TextBox1_Name("SelectedDict.Name","输入字段ID",this.HelpEnumDDL,"字段ID",()=>this.RequestVal("tb1","SelectedDict"),"英文字母或者下划线开头."),this.AddFunction("AdminDict","外键库维护",this.AdminDict)}AdminEnum(){const t="/@/WF/Comm/Search.vue?EnName=TS.FrmUI.SysEnumMain";return new l(p.GoToUrl,t)}AdminDict(){const t="/@/WF/Comm/Search.vue?EnName=TS.FrmUI.SFTable";return new l(p.GoToUrl,t)}GenerSorts(){return c(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,E,r,m,f){return c(this,null,function*(){const i=this.RefPKVal;if(t==="String"||t==="Int"||t==="Number"||t==="DT"||t==="Boolean"||t==="JE"||t==="Time"){const e=new S;if(e.MyPK=i+"_"+m,e.FK_MapData=i,e.GroupID=0,e.KeyOfEn=m,(yield e.IsExits())==!0)return new l(p.Error,"字段已经存在");e.KeyOfEn=m,e.Name=r;let a="";return t==="String"&&(e.MyDataType=u.AppString,e.MaxLen=50,a="TS.FrmUI.MapAttrString",e.SetPara("EnName",a),yield e.Insert()),t==="Int"&&(e.MyDataType=u.AppInt,a="TS.FrmUI.MapAttrNum",e.SetPara("EnName",a),yield e.Insert()),t==="Number"&&(e.MyDataType=u.AppFloat,a="TS.FrmUI.MapAttrNum",e.SetPara("EnName",a),yield e.Insert()),t==="JE"&&(e.MyDataType=u.AppMoney,a="TS.FrmUI.MapAttrNum",e.SetPara("EnName",a),yield e.Insert()),t==="DT"&&(e.MyDataType=u.AppDate,e.IsSupperText="0",a="TS.FrmUI.MapAttrDT",e.SetPara("EnName",a),yield e.Insert()),t==="Time"&&(e.MyDataType=u.AppDateTime,e.IsSupperText="1",a="TS.FrmUI.MapAttrDT",e.SetPara("EnName",a),yield e.Insert()),t==="Boolean"&&(e.MyDataType=u.AppBoolean,a="TS.FrmUI.MapAttrBoolean",e.SetPara("EnName",a),yield e.Insert()),new l(p.Message,"创建成功")}if(t==="SelectedEnum"){if(!r)return;const a=r,y=m,n=new d(a);n.No=a,yield n.Retrieve(),n.EnumKey===""&&(n.EnumKey=r);const s=new S;return s.MyPK=i+"_"+r,(yield s.IsExits())==!0?new l(p.Error,"字段在表单已经存在"+r):(s.GroupID=0,s.Name=y,s.KeyOfEn=r,s.FK_MapData=i,s.UIVisible=1,s.UIIsEnable=1,s.LGType=1,s.MyDataType=n.EnumType===0?2:1,s.SetPara("RBShowModel",3),s.UIContralType=1,s.UIBindKey=n.EnumKey,s.DefVal=0,s.SetPara("EnName","TS.FrmUI.MapAttrEnum"),yield s.Insert(),new l(p.Message,"创建成功"))}if(t==="SelectedDict.Name"){if(!r)return;const a=this.RequestVal("tb1","SelectedDict"),y=new w(a);y.No=a,yield y.Retrieve();const n=new S;if(n.MyPK=i+"_"+r,(yield n.IsExits())==!0)return new l(p.Error,"字段在表单已经存在"+r);n.Name=y.Name,n.KeyOfEn=r,n.FK_MapData=i,n.GroupID=0,n.UIVisible=1,n.UIIsEnable=1,n.LGType=0,n.MyDataType=1,n.UIContralType=D.DDL,n.UIBindKey=y.No,n.SetPara("SrcType",y.DBSrcType),yield n.Insert(),n.UIVisible=0,n.UIContralType=D.TB,n.MyPK=i+"_"+r+"T",n.KeyOfEn=r+"T",yield n.Insert();const s="/@/WF/Comm/En.vue?EnName=TS.FrmUI.MapAttrSFSQL&PKVal="+n.MyPK;return new l(p.GoToUrl,s)}if(t==="AthField"){const e=new S;if(e.FK_MapData=i,e.MyPK=i+"_"+m,e.KeyOfEn=m,e.Name=r,e.GroupID=0,(yield e.IsExits())==!0)return new l(p.Error,"附件ID["+e.MyPK+"]已存在");const a=new A;a.MyPK=e.MyPK,(yield e.IsExits())==!1&&(a.FK_MapData=i,a.NoOfObj=m,a.Name=r,a.IsDtlAth=1,e.UploadType=1,yield a.Insert()),e.UIContralType=D.AthShow,e.SetPara("EnName","TS.FrmUI.FrmAttachmentExt"),yield e.Insert()}})}InitDDL(t,E,r){return c(this,null,function*(){const m=this.RequestVal("FrmID");if(!t)return;const i=new w(r);i.No=r,yield i.Retrieve();const e=new S;if(e.MyPK=m+"_"+t,(yield e.IsExits())==!0)return new l(p.Error,"字段在表单已经存在"+t);E?e.Name=E:e.Name=i.Name,e.KeyOfEn=t,e.FK_MapData=m,e.UIVisible=1,e.UIIsEnable=1,e.LGType=0,e.MyDataType=1,e.UIContralType=D.DDL,e.UIBindKey=i.No,e.SetPara("SrcType",i.DBSrcType),yield e.Insert(),e.UIVisible=0,e.MyPK=m+"_"+t+"T",e.KeyOfEn=t+"T",e.UIContralType=D.TB,yield e.Insert();const a="/@/WF/Comm/En.vue?EnName=TS.FrmUI.MapAttrSFSQL&PKVal="+e.MyPK;return new l(p.GoToUrl,a)})}}export{O as GPN_EnTableField};
