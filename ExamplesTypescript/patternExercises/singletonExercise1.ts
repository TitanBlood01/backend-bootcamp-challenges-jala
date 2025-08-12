type AppConfig = {
    appName: string;
    port: number;
    environment: 'development' | 'production';
};

class ConfigManager {
    private static instance: ConfigManager;
    private config: AppConfig;

    private constructor() {
        this.config = {
            appName: 'MyApp',
            port: 3000,
            environment: 'development',
        };
    }

    public static getInstance(): ConfigManager {
        if(!ConfigManager.instance) {
            ConfigManager.instance = new ConfigManager();
        }
        return ConfigManager.instance;
    }

    public getConfig(): AppConfig{
        return this.config;
    }
}

function main() {
    const cfg1 = ConfigManager.getInstance();
    const cfg2 = ConfigManager.getInstance();

    console.log(cfg1.getConfig());
    console.log(cfg1 === cfg2);
}

main();