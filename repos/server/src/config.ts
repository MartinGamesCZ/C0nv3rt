export class AppConfig {
  static environment = {
    isDev: process.env.NODE_ENV == 'development',
    isProd: process.env.NODE_ENV != 'development',

    get isValid() {
      return AppConfig.#allConditionsMet(
        typeof AppConfig.environment.isDev == 'boolean',
        typeof AppConfig.environment.isProd == 'boolean',
        AppConfig.environment.isDev != AppConfig.environment.isProd,
      );
    },
  };

  static addresses = {
    publicFrontend: process.env.FRONTEND_URL!,
    publicApi: process.env.API_URL!,

    get isValid() {
      return AppConfig.#allConditionsMet(
        typeof AppConfig.addresses.publicFrontend == 'string',
        typeof AppConfig.addresses.publicApi == 'string',
      );
    },
  };

  static database = {
    type: 'postgres' as const,
    host: 'database',
    port: 5432,
    user: process.env.POSTGRES_USER!,
    password: process.env.POSTGRES_PASSWORD!,
    database: process.env.POSTGRES_DB!,

    get isValid() {
      return AppConfig.#allConditionsMet(
        typeof AppConfig.database.type == 'string',
        typeof AppConfig.database.host == 'string',
        typeof AppConfig.database.port == 'number',
        typeof AppConfig.database.user == 'string',
        typeof AppConfig.database.password == 'string',
        typeof AppConfig.database.database == 'string',
        AppConfig.database.type == 'postgres',
        AppConfig.database.host?.trim().length > 0,
        Number.isInteger(AppConfig.database.port),
        AppConfig.database.port > 0,
        AppConfig.database.port < 65536,
        AppConfig.database.user?.trim()?.length > 0,
        AppConfig.database.password?.trim()?.length > 0,
        AppConfig.database.database?.trim()?.length > 0,
      );
    },
  };

  static get isValid() {
    return this.#allConditionsMet(
      ...Object.values(AppConfig).map((configField: any[]) =>
        'isValid' in configField ? !!configField.isValid : true,
      ),
    );
  }

  static #allConditionsMet(...conditions: boolean[]) {
    return conditions.every((c) => c);
  }
}
