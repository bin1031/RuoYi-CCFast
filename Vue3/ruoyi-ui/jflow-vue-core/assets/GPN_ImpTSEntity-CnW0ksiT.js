var J=Object.defineProperty;var Z=(u,l,o)=>l in u?J(u,l,{enumerable:!0,configurable:!0,writable:!0,value:o}):u[l]=o;var K=(u,l,o)=>Z(u,typeof l!="symbol"?l+"":l,o);var I=(u,l,o)=>new Promise((S,m)=>{var B=f=>{try{w(o.next(f))}catch(h){m(h)}},_=f=>{try{w(o.throw(f))}catch(h){m(h)}},w=f=>f.done?S(f.value):Promise.resolve(f.value).then(B,_);w((o=o.apply(u,l)).next())});import{aY as $,f as ee,au as H,H as O,aq as x,ar as A}from"./entry/index-tRmWMWwT-1719280569339.js";import{SysEnums as te}from"./SysEnum-CzY8BDe7.js";import j from"./DBAccess-CwDGanXL.js";import{X as q}from"./xlsx-DjDd3F-K.js";import{f as d}from"./antd-DrG0JCrJ.js";import"./vue-C-gSZsqJ.js";class fe extends ${constructor(){super("GPN_ImpTSEntity");K(this,"Help0",`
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
  `);this.PageTitle="导入实体数据"}Init(){return I(this,null,function*(){this.AddGroup("A","导入数据"),this.FileUpload("0","清空方式导入","请上传符合格式的模板数据,执行之前阅读帮助.",this.Help0),this.FileUpload("1","更新追加方式导入","请上传符合格式的模板数据,执行之前阅读帮助.",this.Help1);const o=this.RequestVal("TSEnName"),{VITE_GLOB_API_URL:S}=ee(),m=yield H.GetEn(o);yield m.Init(),m.setPKVal("xx"),yield m.RetrieveFromDBSources();const B=S+"/DataUser/TempleteOfImp/组织结构批量导入模板_集团.xlsx";this.AddGroup("B","模板"),this.AddGoToUrl("DownTemplate","下载模板",B),this.AddHelp("Help","模板说明",this.HelpIt)})}GenerSorts(){return I(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(o,S,m,B,_){return I(this,null,function*(){var w,f,h;if(["0","1","2"].includes(o)){try{const F=this.RequestVal("TSEnName"),T=yield H.GetEns(F);if(o==="0"){if(!window.confirm("此模式会清空所有数据并进行导入，是否继续?"))return;try{const e=new O("BP.WF.HttpHandler.GPMPage");e.AddFile(this.UploadFile);const t=yield e.DoMethodReturnString("Template_SaveGroupIncByClear");d.success(t)}catch(e){d.error(e)}return}if(o==="1"){if(!window.confirm("此模式会以追加或更新方式进行导入，是否继续?"))return;try{const e=new O("BP.WF.HttpHandler.GPMPage");e.AddFile(this.UploadFile);const t=yield e.DoMethodReturnString("Template_SaveGroupIncByAppend");d.success(t)}catch(e){d.error(e)}return}const N=yield(e=>new Promise((t,s)=>{const r=new FileReader;r.onload=n=>{var p;const y=(p=n.target)==null?void 0:p.result;if(!y){s("文件读取失败");return}const i=q.read(y,{type:"binary"}),a=i.Sheets[i.SheetNames[0]],c=q.utils.sheet_to_json(a,{header:1});t(c)},r.onerror=n=>{s(n)},r.readAsArrayBuffer(e)}))(this.UploadFile),R=N[0],C=N.slice(1).map(e=>{const t={};return R.forEach((s,r)=>{t[s]=e[r]}),t}),b=[],V=T.GetNewEntity,P=V._enMap.attrs,X=V._enMap.enMapExts,k=P.filter(e=>e.IsFK),g=new Map;for(const e of k){const t=e.HisFKEns;if(!t)continue;const s=yield H.GetEns(t);yield s.RetrieveAll(),g.set(t,s.map(r=>Object.fromEntries(r.Row)))}const Q=P.filter(e=>e.IsDBSource),L=new Map;for(const e of Q){const t=e.UIBindKey;t&&L.set(e.Key,yield j.RunSQLReturnTable(t))}const W=P.filter(e=>e.IsEnum),G=new Map;for(const e of W){const{UITag:t,UIBindKey:s}=e;if(!t){const n=new te;yield n.Retrieve("EnumKey",s),G.set(e.Key,n.map(y=>[y.EnumKey,y.Lab]));continue}if(!(t!=null&&t.includes("@")))continue;const r=t.split("@").filter(n=>!!n).map(n=>n.split("="));G.set(e.Key,r)}const Y=X.filter(e=>e.ExtType==="PopList"),M=new Map;for(const e of Y){const t=yield j.RunSQLReturnTable(e.Tag2);M.set(e.AttrOfOper,t)}const D={是:1,否:0,true:1,false:0},v=e=>Object.keys(D).includes(e)?D[e]:e;for(const e of C){const t=T.GetNewEntity;for(const s of R){const r=P.find(i=>i.Desc===s);if(!r)continue;const{Key:n,HisFKEns:y}=r;if(r.IsFK){const i=g.get(y);if(!i)continue;const a=i.find(c=>c.Name===e[s]);if(!a)continue;t.SetValByKey(n,a.No);continue}if(r.IsDBSource){const i=L.get(r.Key);if(!i)continue;const a=i.find(c=>c.Name===e[s]);if(!a)continue;t.SetValByKey(n,a.No),t.SetValByKey(n+"T",e[s]);continue}if(r.IsEnum){const a=(w=G.get(n).find(c=>(c==null?void 0:c[1])==e[s]))==null?void 0:w[0];if(!a)continue;t.SetValByKey(n,v(a)),t.SetValByKey(n+"Text",e[s]);continue}if(r.IsBoolean){t.SetValByKey(n,v(e[s]));continue}if(M.has(n)){const i=M.get(n);let a=e[s],c="";if(!a)continue;if(a.includes(",")){a=a.split(",").filter(E=>!!E);const p=[];for(const E of a){const U=(f=i.find(z=>z.Name===E))==null?void 0:f.No;U&&p.push(U)}c=p.join(",")}else{const p=(h=i.find(E=>E.Name===a))==null?void 0:h.No;p&&(c=p)}t.SetValByKey(n,c),t.SetValByKey(n+"T",e[s]);continue}t.SetValByKey(n,e[s])}b.push(t)}if(o==="0"){yield T.RetrieveAll();const e=[];for(const t of T)e.push(t.Delete());return d.info("正在清空数据..."),yield Promise.all(e),d.success("清空成功, 执行导入中..."),yield Promise.all(b.map(t=>t.Insert())),new x(A.Message,"清空导入成功")}if(o==="1")return yield Promise.all(b.map(e=>e.Save())),new x(A.Message,"更新导入成功");if(o==="2"){for(const e of b)e.setPKVal(null),yield e.Insert();return new x(A.Message,"追加导入成功")}}catch(F){d.error(F.toString()||"导入失败")}return}return Promise.resolve(new x(A.Message,"未知操作"))})}}export{fe as GPN_ImpTSEntity};
