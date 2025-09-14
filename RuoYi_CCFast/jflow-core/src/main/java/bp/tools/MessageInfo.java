package bp.tools;

import java.util.List;

public class MessageInfo {

    /**
     * 邮箱账号
     */
    private String emailAccount;

    /**
     * 邮箱密码
     */
    private String emailPassword;

    /**
     * 主题
     */
    private String subject;

    /**
     * body 内容
     */
    private String bodyMessage;

    /**
     * 开始时间
     */
    private String startTime;

    /**
     * 结束时间
     */
    private String endTime;

    /**
     * 地点
     */
    private String location;

    /**
     * 发件人邮箱
     */
    private String emailFrom;
    /**
     * 抄送人邮箱
     */
    private List<String> ccEmailTo;
    /**
     * 收件人信息 【可选人员邮箱】
     */
    private List<String> optionalEmailTo;
    /**
     * 收件人邮箱
     */
    private List<String> emailTo;

    public String getEmailFrom() {
        return emailFrom;
    }

    public void setEmailFrom(String emailFrom) {
        this.emailFrom = emailFrom;
    }

    public List<String> getEmailTo() {
        return emailTo;
    }

    public void setEmailTo(List<String> emailTo) {
        this.emailTo = emailTo;
    }

    public String getEmailAccount() {
        return emailAccount;
    }

    public void setEmailAccount(String emailAccount) {
        this.emailAccount = emailAccount;
    }

    public String getEmailPassword() {
        return emailPassword;
    }

    public void setEmailPassword(String emailPassword) {
        this.emailPassword = emailPassword;
    }

    public List<String> getCcEmailTo() {
        return ccEmailTo;
    }

    public void setCcEmailTo(List<String> ccEmailTo) {
        this.ccEmailTo = ccEmailTo;
    }

    public String getSubject() {
        return subject;
    }

    public void setSubject(String subject) {
        this.subject = subject;
    }

    public String getBodyMessage() {
        return bodyMessage;
    }

    public void setBodyMessage(String bodyMessage) {
        this.bodyMessage = bodyMessage;
    }

    public String getStartTime() {
        return startTime;
    }

    public void setStartTime(String startTime) {
        this.startTime = startTime;
    }

    public String getEndTime() {
        return endTime;
    }

    public void setEndTime(String endTime) {
        this.endTime = endTime;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public List<String> getOptionalEmailTo() {
        return optionalEmailTo;
    }

    public void setOptionalEmailTo(List<String> optionalEmailTo) {
        this.optionalEmailTo = optionalEmailTo;
    }
}
