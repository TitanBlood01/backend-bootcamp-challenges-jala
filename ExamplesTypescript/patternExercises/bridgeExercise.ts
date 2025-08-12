interface NotificationChannel{
    sendNotification(message: string): string;
}

class EmailChannel implements NotificationChannel{
    sendNotification(message: string): string {
        return `You have a message "${message}" sended by Email`;  
    }
}

class SmsChannel implements NotificationChannel{
    sendNotification(message: string): string {
        return `You have a message "${message}" sended by message`;  
    }
}
class PushChannel implements NotificationChannel{
    sendNotification(message: string): string {
        return `You have a message "${message}" sended by notificationPush`;  
    }
}

class BasicNotification {
    protected channel: NotificationChannel;

    constructor(channel: NotificationChannel) {
        this.channel = channel;
    }

    send(message: string): string {
        const result = this.channel.sendNotification(message);
        return `Basic Notification: ${result}`;
    }
}

class UrgentNotification extends BasicNotification {
    send(message: string): string {
        const urgentMessage = `¡Urgent! ${message}`;
        return this.channel.sendNotification(urgentMessage);
    }
}

function userReceiveNotification(notification: BasicNotification){
    console.log(notification.send("You have a backend test this afternoon"))
}

let emailNotification = new EmailChannel();
let basicNotification = new BasicNotification(emailNotification);
userReceiveNotification(basicNotification);

let smsNotification = new SmsChannel();
basicNotification = new BasicNotification(smsNotification);
userReceiveNotification(basicNotification);

let pushNotification = new PushChannel();
basicNotification = new BasicNotification(pushNotification);
userReceiveNotification(basicNotification);

let urgentNotification = new EmailChannel();
basicNotification = new UrgentNotification(urgentNotification);
userReceiveNotification(basicNotification);