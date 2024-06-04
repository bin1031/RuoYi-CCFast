var J=Object.defineProperty;var Y=(u,l,o)=>l in u?J(u,l,{enumerable:!0,configurable:!0,writable:!0,value:o}):u[l]=o;var h=(u,l,o)=>(Y(u,typeof l!="symbol"?l+"":l,o),o);var I=(u,l,o)=>new Promise((S,m)=>{var b=f=>{try{d(o.next(f))}catch(w){m(w)}},M=f=>{try{d(o.throw(f))}catch(w){m(w)}},d=f=>f.done?S(f.value):Promise.resolve(f.value).then(b,M);d((o=o.apply(u,l)).next())});import{aX as Z,f as $,au as H,H as ee,aq as P,ar as A}from"./entry/index-DWGGoYRS-1717460562400.js";import{SysEnums as te}from"./SysEnum-CKqPOx9T.js";import O from"./DBAccess-Ddd0_14Y.js";import{X as j}from"./xlsx-CIU_kbuf.js";import{f as K}from"./antd-CAq2h-hM.js";import"./vue-BELWaG5H.js";class fe extends Z{constructor(){super("GPN_ImpTSEntity");h(this,"Help0",`
  #### 清空方式
  - 首先删除现在的数据，把指定的模板的数据导入到数据库.
  - 执行之前需要慎重.
  `);h(this,"Help1",`
  #### 更新方式导入
  - 首先删除现在的数据，把指定的模板的数据导入到数据库.
  - 执行之前需要慎重.
  `);h(this,"Help2",`
  #### 追加方式导入
  - 在现有的数据基础上追加数据, 如果有主键系统将会更新. 没有主键系统将会自动生成.
  `);h(this,"HelpIt",`
  #### 数据制作说明
   - 新建一个Excel文件，比如 AAA.xlsx,
   - 在excel的工具栏中，找到文件另存为命令，选择 (Excel 工作簿(*.xlsx))格式. 
   - 在第一行数据填入如下列 </li>
   - 测试该模版是否可用,如果可用就把该文件放到 DatUser\\TempleteOfImp\\ 
   - 如果不可用：请尝试下载一个AccessDatabaseEngine.exe 文件安装到服务器上试试.
   #### 外键字段列
   - 外键字段列，存储的是外键名称， 比如：班级字段，存储的是 '1年级' 
   - 系统导入进去的则是 001 .
   #### 枚举字段
   - 枚举字段，存储的是标签列  比如：性别字段，存储的是 '女' 
   - 系统导入进去的则是 0.
   #### 外部数据源字段
   - 需要两个列, abc 与 abcT
   - abc 存储的是编号, abcT则是中文名称.
   #### Pop字段字段列
   - 列是Pop模式的列,  需要两个字段abc, 与abcT  abc存储 编号列， abcT存储的名称列.
   - 比如：选修科目字段, 要增加一个影子字段 选修科目T, 
   - '选修科目' 是存储的外键数据, 比如:001,002  
   - '选修科目T' 是存储的外键数据, 比如:语文,数学
  `);this.PageTitle="导入实体数据"}Init(){return I(this,null,function*(){this.AddGroup("A","导入数据"),this.FileUpload("0","清空方式导入","请上传符合格式的模板数据,执行之前阅读帮助.",this.Help0),this.FileUpload("1","更新方式导入","请上传符合格式的模板数据,执行之前阅读帮助.",this.Help1),this.FileUpload("2","追加方式导入","请上传符合格式的模板数据,执行之前阅读帮助.",this.Help2);const o=this.RequestVal("TSEnName"),{VITE_GLOB_API_URL:S}=$(),m=yield H.GetEn(o);yield m.Init(),m.setPKVal("xx"),yield m.RetrieveFromDBSources();const b=S+"/DataUser/TempleteOfImp/组织结构批量导入模板_集团.xlsx";this.AddGroup("B","模板"),this.AddGoToUrl("DownTemplate","下载模板",b),this.AddHelp("Help","模板说明",this.HelpIt)})}GenerSorts(){return I(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(o,S,m,b,M){return I(this,null,function*(){var d,f,w;if(["0","1","2"].includes(o)){try{const N=this.RequestVal("TSEnName"),T=yield H.GetEns(N);if(o==="0"){if(!window.confirm("此模式会清空所有数据并进行导入，是否继续?"))return;try{const e=new ee("BP.WF.HttpHandler.GPMPage");e.AddFile(this.UploadFile);const t=yield e.DoMethodReturnString("Template_SaveGroupIncByClear");K.success(t)}catch(e){K.error(e)}return}const V=yield(e=>new Promise((t,n)=>{const a=new FileReader;a.onload=s=>{var p;const y=(p=s.target)==null?void 0:p.result;if(!y){n("文件读取失败");return}const i=j.read(y,{type:"binary"}),r=i.Sheets[i.SheetNames[0]],c=j.utils.sheet_to_json(r,{header:1});t(c)},a.onerror=s=>{n(s)},a.readAsArrayBuffer(e)}))(this.UploadFile),_=V[0],q=V.slice(1).map(e=>{const t={};return _.forEach((n,a)=>{t[n]=e[a]}),t}),B=[],R=T.GetNewEntity,x=R._enMap.attrs,X=R._enMap.enMapExts,C=x.filter(e=>e.IsFK),g=new Map;for(const e of C){const t=e.HisFKEns;if(!t)continue;const n=yield H.GetEns(t);yield n.RetrieveAll(),g.set(t,n.map(a=>Object.fromEntries(a.Row)))}const k=x.filter(e=>e.IsDBSource),L=new Map;for(const e of k){const t=e.UIBindKey;t&&L.set(e.Key,yield O.RunSQLReturnTable(t))}const Q=x.filter(e=>e.IsEnum),F=new Map;for(const e of Q){const{UITag:t,UIBindKey:n}=e;if(!t){const s=new te;yield s.Retrieve("EnumKey",n),F.set(e.Key,s.map(y=>[y.EnumKey,y.Lab]));continue}if(!(t!=null&&t.includes("@")))continue;const a=t.split("@").filter(s=>!!s).map(s=>s.split("="));F.set(e.Key,a)}const W=X.filter(e=>e.ExtType==="PopList"),G=new Map;for(const e of W){const t=yield O.RunSQLReturnTable(e.Tag2);G.set(e.AttrOfOper,t)}const D={是:1,否:0,true:1,false:0},U=e=>Object.keys(D).includes(e)?D[e]:e;for(const e of q){const t=T.GetNewEntity;for(const n of _){const a=x.find(i=>i.Desc===n);if(!a)continue;const{Key:s,HisFKEns:y}=a;if(a.IsFK){const i=g.get(y);if(!i)continue;const r=i.find(c=>c.Name===e[n]);if(!r)continue;t.SetValByKey(s,r.No);continue}if(a.IsDBSource){const i=L.get(a.Key);if(!i)continue;const r=i.find(c=>c.Name===e[n]);if(!r)continue;t.SetValByKey(s,r.No),t.SetValByKey(s+"T",e[n]);continue}if(a.IsEnum){const r=(d=F.get(s).find(c=>(c==null?void 0:c[1])==e[n]))==null?void 0:d[0];if(!r)continue;t.SetValByKey(s,U(r)),t.SetValByKey(s+"Text",e[n]);continue}if(a.IsBoolean){t.SetValByKey(s,U(e[n]));continue}if(G.has(s)){const i=G.get(s);let r=e[n],c="";if(!r)continue;if(r.includes(",")){r=r.split(",").filter(E=>!!E);const p=[];for(const E of r){const v=(f=i.find(z=>z.Name===E))==null?void 0:f.No;v&&p.push(v)}c=p.join(",")}else{const p=(w=i.find(E=>E.Name===r))==null?void 0:w.No;p&&(c=p)}t.SetValByKey(s,c),t.SetValByKey(s+"T",e[n]);continue}t.SetValByKey(s,e[n])}B.push(t)}if(o==="0"){yield T.RetrieveAll();const e=[];for(const t of T)e.push(t.Delete());return K.info("正在清空数据..."),yield Promise.all(e),K.success("清空成功, 执行导入中..."),yield Promise.all(B.map(t=>t.Insert())),new P(A.Message,"清空导入成功")}if(o==="1")return yield Promise.all(B.map(e=>e.Save())),new P(A.Message,"更新导入成功");if(o==="2"){for(const e of B)e.setPKVal(null),yield e.Insert();return new P(A.Message,"追加导入成功")}}catch(N){K.error(N.toString()||"导入失败")}return}return Promise.resolve(new P(A.Message,"未知操作"))})}}export{fe as GPN_ImpTSEntity};
