var W=Object.defineProperty;var Y=(u,l,o)=>l in u?W(u,l,{enumerable:!0,configurable:!0,writable:!0,value:o}):u[l]=o;var K=(u,l,o)=>(Y(u,typeof l!="symbol"?l+"":l,o),o);var x=(u,l,o)=>new Promise((h,m)=>{var S=f=>{try{d(o.next(f))}catch(w){m(w)}},R=f=>{try{d(o.throw(f))}catch(w){m(w)}},d=f=>f.done?h(f.value):Promise.resolve(f.value).then(S,R);d((o=o.apply(u,l)).next())});import{aX as Z,f as $,au as G,aq as I,ar as P}from"./entry/index-BMprQAxk-1716860382361.js";import{SysEnums as ee}from"./SysEnum-C5LeLorZ.js";import O from"./DBAccess-CX4JAwUY.js";import{X as j}from"./xlsx-Da1aldCG.js";import{f as M}from"./antd-Bp9C0Vyj.js";import"./vue-BELWaG5H.js";class le extends Z{constructor(){super("GPN_ImpTSEntity");K(this,"Help0",`
  #### 清空方式
  - 首先删除现在的数据，把指定的模板的数据导入到数据库.
  - 执行之前需要慎重.
  `);K(this,"Help1",`
  #### 更新方式导入
  - 首先删除现在的数据，把指定的模板的数据导入到数据库.
  - 执行之前需要慎重.
  `);K(this,"Help2",`
  #### 追加方式导入
  - 在现有的数据基础上追加数据, 如果有主键系统将会更新. 没有主键系统将会自动生成.
  `);K(this,"HelpIt",`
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
  `);this.PageTitle="导入实体数据"}Init(){return x(this,null,function*(){this.AddGroup("A","导入数据"),this.FileUpload("0","清空方式导入","请上传符合格式的模板数据,执行之前阅读帮助.",this.Help0),this.FileUpload("1","更新方式导入","请上传符合格式的模板数据,执行之前阅读帮助.",this.Help1),this.FileUpload("2","追加方式导入","请上传符合格式的模板数据,执行之前阅读帮助.",this.Help2);const o=this.RequestVal("TSEnName"),{VITE_GLOB_API_URL:h}=$(),m=yield G.GetEn(o);yield m.Init(),m.setPKVal("xx"),yield m.RetrieveFromDBSources();const S=h+"/DataUser/TempleteOfImp/"+o+".xls";this.AddGroup("B","模板"),this.AddGoToUrl("DownTemplate","下载模板",S),this.AddHelp("Help","模板说明",this.HelpIt)})}GenerSorts(){return x(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(o,h,m,S,R){return x(this,null,function*(){var d,f,w;if(["0","1","2"].includes(o)){try{const A=this.RequestVal("TSEnName"),b=yield G.GetEns(A);if(o==="0"&&!window.confirm("此模式会清空所有数据并进行导入，是否继续?"))return;const _=yield(e=>new Promise((t,n)=>{const i=new FileReader;i.onload=s=>{var p;const y=(p=s.target)==null?void 0:p.result;if(!y){n("文件读取失败");return}const r=j.read(y,{type:"binary"}),a=r.Sheets[r.SheetNames[0]],c=j.utils.sheet_to_json(a,{header:1});t(c)},i.onerror=s=>{n(s)},i.readAsArrayBuffer(e)}))(this.UploadFile),F=_[0],q=_.slice(1).map(e=>{const t={};return F.forEach((n,i)=>{t[n]=e[i]}),t}),T=[],L=b.GetNewEntity,B=L._enMap.attrs,X=L._enMap.enMapExts,k=B.filter(e=>e.IsFK),g=new Map;for(const e of k){const t=e.HisFKEns;if(!t)continue;const n=yield G.GetEns(t);yield n.RetrieveAll(),g.set(t,n.map(i=>Object.fromEntries(i.Row)))}const C=B.filter(e=>e.IsDBSource),H=new Map;for(const e of C){const t=e.UIBindKey;t&&H.set(e.Key,yield O.RunSQLReturnTable(t))}const Q=B.filter(e=>e.IsEnum),N=new Map;for(const e of Q){const{UITag:t,UIBindKey:n}=e;if(!t){const s=new ee;yield s.Retrieve("EnumKey",n),N.set(e.Key,s.map(y=>[y.EnumKey,y.Lab]));continue}if(!(t!=null&&t.includes("@")))continue;const i=t.split("@").filter(s=>!!s).map(s=>s.split("="));N.set(e.Key,i)}const z=X.filter(e=>e.ExtType==="PopList"),V=new Map;for(const e of z){const t=yield O.RunSQLReturnTable(e.Tag2);V.set(e.AttrOfOper,t)}const D={是:1,否:0,true:1,false:0},U=e=>Object.keys(D).includes(e)?D[e]:e;for(const e of q){const t=b.GetNewEntity;for(const n of F){const i=B.find(r=>r.Desc===n);if(!i)continue;const{Key:s,HisFKEns:y}=i;if(i.IsFK){const r=g.get(y);if(!r)continue;const a=r.find(c=>c.Name===e[n]);if(!a)continue;t.SetValByKey(s,a.No);continue}if(i.IsDBSource){const r=H.get(i.Key);if(!r)continue;const a=r.find(c=>c.Name===e[n]);if(!a)continue;t.SetValByKey(s,a.No),t.SetValByKey(s+"T",e[n]);continue}if(i.IsEnum){const a=(d=N.get(s).find(c=>(c==null?void 0:c[1])==e[n]))==null?void 0:d[0];if(!a)continue;t.SetValByKey(s,U(a)),t.SetValByKey(s+"Text",e[n]);continue}if(i.IsBoolean){t.SetValByKey(s,U(e[n]));continue}if(V.has(s)){const r=V.get(s);let a=e[n],c="";if(!a)continue;if(a.includes(",")){a=a.split(",").filter(E=>!!E);const p=[];for(const E of a){const v=(f=r.find(J=>J.Name===E))==null?void 0:f.No;v&&p.push(v)}c=p.join(",")}else{const p=(w=r.find(E=>E.Name===a))==null?void 0:w.No;p&&(c=p)}t.SetValByKey(s,c),t.SetValByKey(s+"T",e[n]);continue}t.SetValByKey(s,e[n])}T.push(t)}if(o==="0"){yield b.RetrieveAll();const e=[];for(const t of b)e.push(t.Delete());return M.info("正在清空数据..."),yield Promise.all(e),M.success("清空成功, 执行导入中..."),yield Promise.all(T.map(t=>t.Insert())),new I(P.Message,"清空导入成功")}if(o==="1")return yield Promise.all(T.map(e=>e.Save())),new I(P.Message,"更新导入成功");if(o==="2"){for(const e of T)e.setPKVal(null),yield e.Insert();return new I(P.Message,"追加导入成功")}}catch(A){M.error(A.toString()||"导入失败")}return}return Promise.resolve(new I(P.Message,"未知操作"))})}}export{le as GPN_ImpTSEntity};
