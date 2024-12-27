var s=Object.defineProperty;var a=(t,e,i)=>e in t?s(t,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):t[e]=i;var o=(t,e,i)=>a(t,typeof e!="symbol"?e+"":e,i);class n{}o(n,"Help_PostDoc",`
  ##### POST 内容.
   -  对于Post访问格式有效.
   - 参数格式例如：{"Send":"@WebUser.No","WorkID":@WorkID}
   - 参数的别名:定义过程时参数的名称定义为@JE,@WorkID,当在使用的时候对应参数的名字可能发生变化这时需要使用到参数别名，例如：
   - @JE=JinE,JiaGe@WorkID=OID等
   #### 什么是调用主体？
  - 使用字典的对象就是调用主体, 调用主体大概是:主表填充、从表填充、数据源实体.
  `),o(n,"Help_APISelectStatement",`
  ##### For: Get格式 
   -  输入完整的名称，地址里允许有参数: /xxx.do?userID=@WebUser.No&tike=@Token&workID=@WorkID&ndID=@NodeID&je=@JinE
   -  参数分为系统参与与自定义参数.
   -  系统参数: 登陆人员的信息,比如:@WebUser.No 登陆人员账号,@WebUser.Name 名称,@WebUser.DeptNo 部门编号,@WebUser.OrgNo 组织编号, @Token token.
   -  自定义参数: &je=@JE   金额是自定义参数.
  ##### For: Post 格式
   - 填写格式：/xxx.do
   - 参数是通过Post内容提供的.
  `),o(n,"Help_HeaderDoc",`
    ##### 说明
    - 对 post ,get 都有效.
    #####  格式
     - 填写格式：{key1:'xxxx',key2:'x33xxx'}
     #### 实例
     {
        "Authorization":"@Authorization",
         "md5": "@md5"
    }
    ##### 特别注意
    - 用半角的双引号.
    `),o(n,"Help_ParamAlia",`
  #### 定义
  - 参数的Key是通用的. Key1与Key2 是相等的，
      比如：表达式 SELECT * FROM XXX WHERE MYjE > @JE AND RecNo='@WebUser.No'
      在A场景下传入的参数是JE, 在B场景下是JineE, 为了保持两个参数key的通用性。
      设置格式： JE=JineE,NianLing=Age
    `),o(n,"Help_JsonNode",`
  #### 定义
  - 执行webapi的期间，如果返回的根节点下就是需要获得的数据，那么该属性保持为空.
  - 如果返回的数据在指定的节点下，就需要填写该节点的名字。
  #### 实例
  - 在webApi的字典中返回的结果是  {}  就不需要设置该属性，
  - 若返回的是 contents:{ } 那么数据就在contents节点之下，就需要把 contents 设置到该选项.
    `);export{n as GloDBsrcHelper};
