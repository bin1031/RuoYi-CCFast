var o=(r,e,t)=>new Promise((m,s)=>{var B=a=>{try{n(t.next(a))}catch(i){s(i)}},N=a=>{try{n(t.throw(a))}catch(i){s(i)}},n=a=>a.done?m(a.value):Promise.resolve(a.value).then(B,N);n((t=t.apply(r,e)).next())});import{Student as c,Students as w}from"./Student-071c685e.js";import"./index-68beeb37.js";import"./Resume-d281fa6d.js";import"./BanJi-a4162a1a.js";import"./StudentKeMu-698e3c09.js";import"./KeMu-b74e5caa.js";class v{static TestEntityDemo(){return o(this,null,function*(){const e=new c;e.No="zhangsan",e.setPKVal("zhangsan"),e.Name="张三",e.Age=19,e.XB=0,e.BirthDT="2023-01-01",yield e.Insert();const t=new c;if(t.No="zhangsan",(yield t.RetrieveFromDBSources())==0){alert("没有查询到编号"+t.No+"的数据.");return}yield t.Retrieve();const s=`
        编号:${t.No};
        名称:${t.Name};
        年龄:${t.Age};
        性别:${t.XB};
        性别:${t.XBText};
        `;alert("编号:["+t.No+"],名称:["+t.Name+"]Age:["+t.Age+"]性别:["+t.XB+"]性别Text["+t.XBText+"]"),alert(s),t.Name="张三1",yield t.Update(),yield t.Delete()})}static TestEntitiesDemo(){return o(this,null,function*(){yield new w().Retrieve("XB",1);const t=new w;yield t.Retrieve("XB",1,"BDT"),yield t.Retrieve("XB",1,"BDT DESC")})}}export{v as TestCase};
