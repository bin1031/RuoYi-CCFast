package bp.tools;

import microsoft.exchange.webservices.data.core.ExchangeService;
import microsoft.exchange.webservices.data.core.PropertySet;
import microsoft.exchange.webservices.data.core.enumeration.misc.ExchangeVersion;
import microsoft.exchange.webservices.data.core.enumeration.property.time.DayOfTheWeek;
import microsoft.exchange.webservices.data.core.enumeration.property.time.DayOfTheWeekIndex;
import microsoft.exchange.webservices.data.core.enumeration.service.ConflictResolutionMode;
import microsoft.exchange.webservices.data.core.enumeration.service.SendInvitationsMode;
import microsoft.exchange.webservices.data.core.enumeration.service.SendInvitationsOrCancellationsMode;
import microsoft.exchange.webservices.data.core.service.item.Appointment;
import microsoft.exchange.webservices.data.core.service.item.Item;
import microsoft.exchange.webservices.data.core.service.schema.ItemSchema;
import microsoft.exchange.webservices.data.credential.ExchangeCredentials;
import microsoft.exchange.webservices.data.credential.WebCredentials;
import microsoft.exchange.webservices.data.property.complex.ItemId;
import microsoft.exchange.webservices.data.property.complex.MessageBody;
import microsoft.exchange.webservices.data.property.complex.recurrence.pattern.Recurrence;
import microsoft.exchange.webservices.data.property.complex.time.OlsonTimeZoneDefinition;

import javax.mail.*;
import javax.mail.internet.InternetAddress;
import javax.mail.internet.MimeMessage;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;
import java.util.Properties;
import java.util.TimeZone;

public class EmailToOutLookCalendarUtils {
    /**
     * 发送普通邮件
     *
     * https://blog.csdn.net/qqheheqq/article/details/16805195
     */
    public static int sendOrdinaryMail(MessageInfo messageInfo) {

        // 初始化 0 : 成功 ， 1：失败
        int isOk = 0;

        Properties prop = System.getProperties();
        prop.put("mail.smtp.host", "mail.fulscience.com");
        prop.put("mail.smtp.auth", true);
        prop.put("mail.smtp.port", 25);
        prop.put("mail.smtp.starttls.enable", false);

        Session session = Session.getInstance(prop, new Authenticator() {
            protected PasswordAuthentication getPasswordAuthentication() {
                return new PasswordAuthentication(messageInfo.getEmailAccount(), messageInfo.getEmailPassword());
            }
        });

        try {

            Message message = new MimeMessage(session);
            message.setFrom(new InternetAddress(messageInfo.getEmailFrom()));
            // 各一个人发送邮件
            // message.setRecipients(Message.RecipientType.TO, InternetAddress.parse(messageInfo.getEmailTo()));

            // 给一批人发送邮件
            Address[] tos = new InternetAddress[messageInfo.getEmailTo().size()];
            //
            List<String> emailList = messageInfo.getEmailTo();
            for (int ii = 0; ii < emailList.size(); ii++) {
                tos[ii] = new InternetAddress(emailList.get(ii));
            }

            message.setRecipients(Message.RecipientType.TO, tos);
            message.setSubject(messageInfo.getSubject());
            message.setText(messageInfo.getBodyMessage());
            Transport.send(message);

        } catch (Exception e) {
            // e.printStackTrace();
            isOk = 1;
        }
        return isOk;
    }

    /**
     * 发送邮件 到 outlook 日历
     */
    public static String sendEmailToOutLook(MessageInfo messageInfo) {
        // 初始化
        ExchangeService exchangeService = initExchange(messageInfo.getEmailAccount(), messageInfo.getEmailPassword());
        // 发送 outlook 到日历
        String itemId = sendMeetBook(exchangeService, messageInfo);
        //
        return itemId;
    }

    /**
     * 取消 outlook 日历
     */
    public static int cancelEmailToOutLook(String emailAccount, String emailPassword, String itemId, String cancelReason) {
        // 初始化
        ExchangeService exchangeService = initExchange(emailAccount, emailPassword);
        // 取消会议
        int isOK = cancelMeetBook(exchangeService, itemId, cancelReason);
        //
        return isOK;
    }

    /**
     * 发送outlook日历
     *
     * @param userName：发送人邮箱账号
     * @param password：发送人邮箱密码
     * @return
     */
    private static ExchangeService initExchange(String userName, String password) {
        // 与exchange web服务器建立连接
        ExchangeService service = new ExchangeService(ExchangeVersion.Exchange2010_SP2);

        ExchangeCredentials credentials = new WebCredentials(userName, password);
        service.setCredentials(credentials);
        // 这个url可能每个公司不一样，大多数是这个
//		这里后面要恢复
        service.setTraceEnabled(true);
        return service;
    }

    /**
     * 发送邮件到 outlook日历
     */
    private static String sendMeetBook(ExchangeService service, MessageInfo messageInfo) {
        Appointment appointment = null;
        String itemId = "";
        try {
            appointment = new Appointment(service);
            // 主题/标题
            appointment.setSubject(messageInfo.getSubject());
            // 正文内容,设置纯文本正文
            appointment.setBody(MessageBody.getMessageBodyFromText(messageInfo.getBodyMessage()));

            SimpleDateFormat format = new SimpleDateFormat("yyyy-MM-dd HH:mm");
            format.setTimeZone(TimeZone.getTimeZone("Asia/Shanghai"));
            OlsonTimeZoneDefinition timezone = new OlsonTimeZoneDefinition(TimeZone.getTimeZone("Asia/Shanghai"));
            appointment.setEndTimeZone(timezone);
            appointment.setStartTimeZone(timezone);

            // 指定起始和结束时间
            // appointment.setStart(new Date());
            // appointment.setEnd(new Date());
            appointment.setStart(new SimpleDateFormat("yyyy-MM-dd HH:mm:ss").parse(messageInfo.getStartTime()));
            appointment.setEnd(new SimpleDateFormat("yyyy-MM-dd HH:mm:ss").parse(messageInfo.getEndTime()));
            // 会议地点
            appointment.setLocation(messageInfo.getLocation());

            // RequiredAttendees ：必须参加的员工的邮箱, 可以添加多个
            List<String> emailList = messageInfo.getEmailTo();
            for (String email : emailList) {
                appointment.getRequiredAttendees().add(email);
            }
            // appointment.getRequiredAttendees().add("user1@qq.com");
            // appointment.getRequiredAttendees().add("user2@qq.com");

            // OptionalAttendees： 可选参与者， 可选参加的员工的邮箱
            // appointment.getOptionalAttendees().add("abc@123.com");
            // appointment.getOptionalAttendees().add("abc@456.com");

            // 添加文件附件
            // appointment.getAttachments().addFileAttachment(fileName,getFile(fileUrl));
            // appointment.update(ConflictResolutionMode.AlwaysOverwrite, SendInvitationsOrCancellationsMode.SendToAllAndSaveCopy);

            // ReminderMinutesBeforeStart：会议前提醒时间（分钟） ,会议提前15分钟提醒
            appointment.setReminderMinutesBeforeStart(15);
            appointment.save(SendInvitationsMode.SendToAllAndSaveCopy);

            // System.out.println("appointment.getId() ==> " + appointment.getId());

            Item item = Item.bind(service, appointment.getId(), new PropertySet(ItemSchema.Subject));
            // 这里创建一个item之后，如果要修改会议，一定要保存好这个item.getId(),否则找不到会议，不能修改
            // System.out.println("会议创建成功： " + item.getSubject());

            itemId = item.getId().toString();
            appointment.load();

            appointment.setStart(format.parse(format.format(appointment.getStart())));
            appointment.setEnd(format.parse(format.format(appointment.getEnd())));
            appointment.update(ConflictResolutionMode.AlwaysOverwrite, SendInvitationsOrCancellationsMode.SendToAllAndSaveCopy);
        } catch (Exception e) {
            e.printStackTrace();
        }
        return itemId;
    }

    /**
     * 取消 outlook 日历
     */
    private static int cancelMeetBook(ExchangeService service, String itemId, String remark) {
        Appointment appointment = null;
        int isOk = 0;
        try {
            appointment = Appointment.bind(service, ItemId.getItemIdFromString(itemId), new PropertySet());
            appointment.cancelMeeting(remark);
            appointment.update(ConflictResolutionMode.AlwaysOverwrite);
            // appointment.delete(DeleteMode.MoveToDeletedItems, SendCancellationsMode.SendToAllAndSaveCopy);
        } catch (Exception e) {
            isOk = 1;
        }
        return isOk;
    }

    /**
     * 暂时未使用
     */
    public String sendCycleMeetBook(ExchangeService service, MessageInfo messageInfo) {
        Appointment appointment = null;
        String itemId = "";
        try {
            appointment = new Appointment(service);

            // 主题/标题
            appointment.setSubject(messageInfo.getSubject());
            // 正文内容,设置纯文本正文
            appointment.setBody(MessageBody.getMessageBodyFromText(messageInfo.getBodyMessage()));
            SimpleDateFormat format = new SimpleDateFormat("yyyy-MM-dd HH:mm");

            OlsonTimeZoneDefinition timezone = new OlsonTimeZoneDefinition(TimeZone.getTimeZone("Asia/Shanghai"));
            appointment.setEndTimeZone(timezone);
            appointment.setStartTimeZone(timezone);

            // 指定起始和结束时间
            // appointment.setStart(new Date());
            // appointment.setEnd(new Date());
            appointment.setStart(new SimpleDateFormat("yyyy-MM-dd HH:mm:ss").parse(messageInfo.getStartTime()));
            appointment.setEnd(new SimpleDateFormat("yyyy-MM-dd HH:mm:ss").parse(messageInfo.getEndTime()));
            // 会议地点
            appointment.setLocation(messageInfo.getLocation());

            if ("1".equals("")) {
                Recurrence recurrence = new Recurrence.DailyPattern(new Date(), 1);
                recurrence.setNumberOfOccurrences(1);
                appointment.setRecurrence(recurrence);
            } else if ("3".equals("")) {
                Recurrence recurrence = new Recurrence.MonthlyPattern(new Date(), 1, 1);
                recurrence.setNumberOfOccurrences(1);
                appointment.setRecurrence(recurrence);
            } else if ("2".equals("")) {
                String[] weekDayArray = new String[] {};
                DayOfTheWeek[] dayOfTheWeeks = new DayOfTheWeek[weekDayArray.length];
                for (int a = 0; a < weekDayArray.length; a++) {
                    if ("1".equals(weekDayArray[a].toString())) {
                        dayOfTheWeeks[a] = DayOfTheWeek.Monday;
                    } else if ("2".equals(weekDayArray[a].toString())) {
                        dayOfTheWeeks[a] = DayOfTheWeek.Tuesday;
                    } else if ("3".equals(weekDayArray[a].toString())) {
                        dayOfTheWeeks[a] = DayOfTheWeek.Wednesday;
                    } else if ("4".equals(weekDayArray[a].toString())) {
                        dayOfTheWeeks[a] = DayOfTheWeek.Thursday;
                    } else if ("5".equals(weekDayArray[a].toString())) {
                        dayOfTheWeeks[a] = DayOfTheWeek.Friday;
                    } else if ("6".equals(weekDayArray[a].toString())) {
                        dayOfTheWeeks[a] = DayOfTheWeek.Saturday;
                    } else if ("0".equals(weekDayArray[a].toString())) {
                        dayOfTheWeeks[a] = DayOfTheWeek.Sunday;
                    }
                }
                Recurrence recurrence = new Recurrence.WeeklyPattern(new Date(), 1, dayOfTheWeeks);
                recurrence.setNumberOfOccurrences(1);
                appointment.setRecurrence(recurrence);
            } else if ("4".equals("")) {
                String weekDay = "";
                DayOfTheWeek weekday = DayOfTheWeek.Monday;
                if ("1".equals(weekDay)) {
                    weekday = DayOfTheWeek.Monday;
                } else if ("2".equals(weekDay)) {
                    weekday = DayOfTheWeek.Tuesday;
                } else if ("3".equals(weekDay)) {
                    weekday = DayOfTheWeek.Wednesday;
                } else if ("4".equals(weekDay)) {
                    weekday = DayOfTheWeek.Thursday;
                } else if ("5".equals(weekDay)) {
                    weekday = DayOfTheWeek.Friday;
                } else if ("6".equals(weekDay)) {
                    weekday = DayOfTheWeek.Saturday;
                } else if ("0".equals(weekDay)) {
                    weekday = DayOfTheWeek.Sunday;
                }
                DayOfTheWeekIndex monthday = DayOfTheWeekIndex.First;
                if ("0".equals("")) {
                    monthday = DayOfTheWeekIndex.Last;
                } else if ("1".equals("order.getMonthDay()")) {
                    monthday = DayOfTheWeekIndex.First;
                } else if ("2".equals("order.getMonthDay()")) {
                    monthday = DayOfTheWeekIndex.Second;
                } else if ("3".equals("order.getMonthDay()")) {
                    monthday = DayOfTheWeekIndex.Third;
                } else if ("4".equals("order.getMonthDay()")) {
                    monthday = DayOfTheWeekIndex.Fourth;
                }
                Recurrence recurrence = new Recurrence.RelativeMonthlyPattern(new Date(), 1, weekday, monthday);
                recurrence.setNumberOfOccurrences(1);
                appointment.setRecurrence(recurrence);
            }
            // 添加附件
            // appointment.getAttachments().addFileAttachment("fileName,getFile(fileUrl)");

            // 会议提前15分钟提醒
            appointment.setReminderMinutesBeforeStart(15);
            appointment.save(SendInvitationsMode.SendToAllAndSaveCopy);
            System.out.println(appointment.getId());
            Item item = Item.bind(service, appointment.getId(), new PropertySet(ItemSchema.Subject));
            // 这里创建一个item之后，如果要修改会议，一定要保存好这个item.getId(),否则找不到会议，不能修改
            System.out.println("会议创建成功： " + item.getSubject());
            itemId = item.getId().toString();
            appointment.load();
            // 添加邮箱
            appointment.getRequiredAttendees().add("user.getEmail()");
            appointment.setStart(format.parse(format.format(appointment.getStart())));
            appointment.setEnd(format.parse(format.format(appointment.getEnd())));
            appointment.update(ConflictResolutionMode.AlwaysOverwrite, SendInvitationsOrCancellationsMode.SendToAllAndSaveCopy);
        } catch (Exception e) {
            e.printStackTrace();
        }
        return itemId;
    }
}
