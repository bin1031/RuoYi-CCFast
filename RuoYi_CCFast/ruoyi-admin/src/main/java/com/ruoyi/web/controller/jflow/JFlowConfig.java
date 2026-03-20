package com.ruoyi.web.controller.jflow;

import bp.difference.ContextHolderUtils;
import bp.difference.SystemConfig;
import org.redisson.api.RedissonClient;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.ApplicationContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;
import org.springframework.core.env.Environment;

import javax.sql.DataSource;
import java.util.Hashtable;

@Configuration
@ComponentScan(basePackages = {"bp.difference"})
public class JFlowConfig {
	private static ApplicationContext applicationContext;

	private Environment env;
	@Autowired
	public void setEnv(Environment env) {
		this.env = env;
	}

	/**
	 * 属性文件jflow.properties配置
	 * @return
	 */
  /*  @Bean
    public static GvtvPropertyPlaceholderConfigurer propertyConfigurer() {
        GvtvPropertyPlaceholderConfigurer propertyConfigurer = new GvtvPropertyPlaceholderConfigurer();
        ResourceLoader resourceLoader = new DefaultResourceLoader();
        Resource resource = resourceLoader.getResource("classpath:jflow.properties");
        propertyConfigurer.setLocation(resource);
        return propertyConfigurer;
    }*/

	/**
	 * 配置JFlow数据库属性
	 */
	public void loadJFlowDatabaseConfig() {
		//配置jflow属性
		Hashtable<String, Object> props = SystemConfig.getCS_AppSettings();

		String url = env.getProperty("spring.datasource.druid.master.url");

		String platform = "MySQL";
		String schema =getDatabaseName(url);
		String username = env.getProperty("spring.datasource.druid.master.username");
		String password = env.getProperty("spring.datasource.druid.master.password");
		String testQuery = env.getProperty("spring.datasource.druid.validationQuery");
		props.put("AppCenterDSN", url);
		props.put("AppCenterDBType", platform);
		props.put("AppCenterDBDatabase", schema);
		props.put("JflowUser", username);
		props.put("JflowPassword", password);
		props.put("JflowTestSql", testQuery);
		props.put("RedisIsEnable",env.getProperty("spring.data.redis.repositories.enabled").equals("true")?1:0);
	}



	/**
	 * JFlow集成上下文工具类
	 * @param dataSource 数据源
	 * @return
	 */
	@Primary
	@Bean
	public ContextHolderUtils jflowContextHolderUtils(DataSource dataSource) {
		loadJFlowDatabaseConfig();
		ContextHolderUtils contextHolderUtils = new ContextHolderUtils();
		contextHolderUtils.setDataSource(dataSource);
		if(applicationContext != null) {
			contextHolderUtils.setApplicationContext(applicationContext);
		}

		return contextHolderUtils;
	}
	/**
	 * JFlow集成上下文工具类
	 * @return
	 */
	@Bean
	@ConditionalOnProperty(name="spring.data.redis.repositories.enabled", havingValue="true", matchIfMissing=false)
	public ContextHolderUtils jflowRedissionContextHolderUtils(RedissonClient redisson) {
		ContextHolderUtils contextHolderUtils = new ContextHolderUtils();
		System.err.println("redis 启动！");
		contextHolderUtils.setRedisson(redisson);
		if(applicationContext != null) {
			contextHolderUtils.setApplicationContext(applicationContext);
		}
		return contextHolderUtils;
	}

	public static ApplicationContext getApplicationContext() {
		return applicationContext;
	}

	public static void setApplicationContext(ApplicationContext applicationContext) {
		JFlowConfig.applicationContext = applicationContext;
	}





	//获取数据库名称
	private String getDatabaseName(String url) {
		if (url == null) {
			return "";
		}
		// 根据数据库类型解析
		//类型1
//		mysql:jdbc:mysql://localhost:3306/jflow_xzd
//		KingBaseR6:jdbc:kingbase8://localhost:54321/JFLOW
//		highgo:jdbc:highgo://localhost:5866/highgo
//		PostgreSQL:jdbc:postgresql://localhost:5432/ccflow_test
//		DM:jdbc:dm://127.0.0.1:5236/JFLOW
//		GBASE8CByOracle:jdbc:opengauss://localhost:15400/ccflow
//		GBASE8A:jdbc:gbase://localhost:5258/ccflow
		//类型2
//		oracle:jdbc:oracle:thin:@//localhost:1522/XE
		//类型3
//		MSSQL:jdbc:jtds:sqlserver://localhost:1433/ccflowdb1;DatabaseName=ccflowdb1;
//		MSSQL:jdbc:sqlserver://localhost\\MIS_CSDB;DatabaseName=ccFullCycleManagement

		if (url.startsWith("jdbc:oracle:")) {
			return extractFrom2(url);
		} else if (url.startsWith("jdbc:sqlserver:") || url.startsWith("jdbc:jtds:sqlserver")) {
			return extractFrom3(url);
		} else {
			return extractFrom1(url);
		}
	}

	private String extractFrom1(String url) {
		// 去除前缀 jdbc:mysql://
		String withoutPrefix = url.substring(url.indexOf("://") + 3);
		// 找到第一个斜杠后的路径
		int slashIndex = withoutPrefix.indexOf('/');
		if (slashIndex == -1) return null;
		String path = withoutPrefix.substring(slashIndex + 1);
		// 去除参数部分（? 之后）
		int paramIndex = path.indexOf('?');
		if (paramIndex != -1) {
			return path.substring(0, paramIndex);
		}
		return path;
	}

	private String extractFrom2(String url) {
		// Oracle 的两种格式：
		// 1. jdbc:oracle:thin:@host:port:SID   -> SID 是数据库名
		// 2. jdbc:oracle:thin:@//host:port/service -> service 可能是数据库名
		if (url.contains(":@//")) {
			// 服务名格式，如 @//host:port/service
			String afterAt = url.substring(url.indexOf("@//") + 3);
			int colon = afterAt.indexOf(':');
			int slash = afterAt.indexOf('/');
			if (slash != -1) {
				String service = afterAt.substring(slash + 1);
				int paramIndex = service.indexOf('?');
				return paramIndex != -1 ? service.substring(0, paramIndex) : service;
			}
		} else {
			// SID 格式，如 @host:port:SID
			String afterAt = url.substring(url.indexOf('@') + 1);
			int lastColon = afterAt.lastIndexOf(':');
			if (lastColon != -1) {
				String sid = afterAt.substring(lastColon + 1);
				int paramIndex = sid.indexOf('?');
				return paramIndex != -1 ? sid.substring(0, paramIndex) : sid;
			}
		}
		return null;
	}

	private String extractFrom3(String url) {
		// 格式: jdbc:sqlserver://host:port;databaseName=dbname;...
		int dbNameIndex = url.indexOf("databaseName=");
		if (dbNameIndex == -1) return null;
		String after = url.substring(dbNameIndex + "databaseName=".length());
		int endIndex = after.indexOf(';');
		if (endIndex != -1) {
			return after.substring(0, endIndex);
		}
		return after;
	}
}
