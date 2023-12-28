package com.ruoyi;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.jdbc.DataSourceAutoConfiguration;

/**
 * 启动程序
 * 
 * @author ruoyi
 */
@SpringBootApplication(exclude = { DataSourceAutoConfiguration.class })
public class RuoYiApplication
{
    public static void main(String[] args)
    {
        // System.setProperty("spring.devtools.restart.enabled", "false");
        SpringApplication.run(RuoYiApplication.class, args);
        System.out.println("(♥◠‿◠)ﾉﾞ  若依 - jflow - Vue 版启动成功   ლ(´ڡ`ლ)ﾞ  \n" +
                "  _______     __         _ ______ _      ______          __\n" +
                " |  __ \\ \\   / /        | |  ____| |    / __ \\ \\        / /\n" +
                " | |__) \\ \\_/ /_____    | | |__  | |   | |  | \\ \\  /\\  / /\n" +
                " |  _  / \\   /______|   | |  __| | |   | |  | |\\ \\/  \\/ /\n" +
                " | | \\ \\  | |      | |__| | |    | |___| |__| | \\  /\\  /\n" +
                " |_|  \\_\\ |_|       \\____/|_|    |______\\____/   \\/  \\/\n" +
                "\n");
    }
}
