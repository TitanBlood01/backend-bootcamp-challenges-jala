class Singleton {
    static dbInstance: Singleton;

    private constructor() {}

    public static get instance(): Singleton {
        if(!Singleton.dbInstance) {
            Singleton.dbInstance = new Singleton();
        }

        return Singleton.dbInstance
    }

    //Add some business Logic
    public someBusinessLogic() {

    }
}

//ClientCode
function clientCode() {
    const db1 = Singleton.instance;
    const db2 = Singleton.instance;

    if (db1 === db2) {
        console.log(
            'Singleton works, both variables contain the same instance.'
        );
    } else {
        console.log('singleton failed, variables conatin different instances.')
    }
}

clientCode();