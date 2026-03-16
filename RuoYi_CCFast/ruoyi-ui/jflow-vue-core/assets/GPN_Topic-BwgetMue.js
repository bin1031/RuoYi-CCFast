import{Ik as e,Sj as t,aM as n,xj as r}from"./mobile-app-B7PGQM-Z.js";import"./InfoType-BrhYUr-9.js";import{t as i}from"./Info-DzicemT-.js";var a=class extends t{constructor(){super(`GPN_Topic`),this.PageTitle=`新建专题`,this.ForEntityClassID=`TS.CCOA.CCInfo.Topic`}Init(){this.AddGroup(`A`,`输入专题`),this.Table(`Topic`,`确认文章标题内容`,this.Topic_Help,!0,this.GenerDtls)}async GenerSorts(){return Promise.resolve([])}async GenerDtls(){let t=new e(`BP.WF.HttpHandler.WF_Admin_AI`),n=this.RequestVal(`tb1`,`Topic`);t.AddPara(`Words`,n);let r=await t.DoMethodReturnString(`Info_GenerInfos`);return r.includes(`err@`)==1?JSON.stringify([]):JSON.stringify(r)}async Save_TextBox_X(e,t,a,o,s){if(e==`Topic`){let e=o.split(`,`);for(let t=0;t<e.length;t++){let n=e[t],r=new i;r.Name=n,r.TopicNo=this.RefPKVal,await r.Insert()}return new r(n.Message,`插入成功.`)}}Desc1=`
  #### 帮助
  - 专题是指生成一类的文章的统称, 首先通过专题生成标题列表.
  - 比如: 对工作流宣传的专题,

  #### Demo1:
  我想编写一批驰骋BPM，工作流引擎方面的软文，该软件的特点请搜集网络知识，要求标题具有一定的吸引人阅读。

  我想做关于驰骋低代码方面的软文，请你给我一些软文标题，要求能够吸引人去点击阅读，充满技术特征。

  #### Demo2:
  我想编写一批驰骋BPM，工作流引擎方面的软文，该软件的特点请搜集网络知识，要求标题具有一定的吸引人阅读。

    `;Topic_Help=`
#### 确认文章标题内容
- **功能说明**: 通过AI生成专题相关的文章标题列表，然后确认要创建的文章
- **操作步骤**:
  1. 输入专题描述或提示词
  2. 系统会通过AI生成相关的文章标题列表
  3. 从列表中选择要创建的文章标题
  4. 系统会自动创建选中的文章
- **适用场景**: 
  - 需要批量创建相关文章
  - 需要AI辅助生成文章标题
- **注意事项**: 
  - 需要配置AI服务
  - 生成的标题可以根据需要进行调整
  - 可以多选文章标题进行批量创建
`};export{a as GPN_Topic};