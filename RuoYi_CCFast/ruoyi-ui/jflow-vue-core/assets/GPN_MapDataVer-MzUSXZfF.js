import{Sj as e,aM as t,rj as n,xj as r}from"./mobile-app-B7PGQM-Z.js";var i=class extends e{constructor(){super(`GPN_MapDataVer`),this.PageTitle=`新建表单版本`,this.ForEntityClassID=`TS.FrmUI.MapDataVer`}Init(){this.AddGroup(`A`,`新建表单版本`),this.AddBlank(`0`,`新建表单版本`,this.Docs0)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(e,i,a,o,s){if(window.confirm(`您确定要创建新版本吗？`)==0)return;let c=new n(`BP.Sys.MapData`,this.RequestVal(`RefPKVal`));await c.Init();let l=await c.DoMethodReturnString(`CreateMapDataVer`);return new r(t.Message,l)}Docs0=`
  #### 帮助
  - 表单版本.
  - 记录表单目前的版本号。包括创建人，创新时间等信息。
  - 当表单增加了字段后，可以创建新的版本，而再运行此表单时，所运行的版本号就为新的版本号。
  - 在一个时间内只有一个运行的版本，所运行的版本不一定是最新的版本。
  
  #### 应用场景
  - 比如出库流程，当运行一段时间后，需要增加出库商品批号。当在表单中增加这个字段后，就可以在表单属性中增加一个新的版本号。
  - 那么再进行出库操作时，就运行新版本的表单。

  #### 数据结构

  - 新增数据版本后，数据信息存入到AtPara字段里.

`};export{i as GPN_MapDataVer};