import { DataSource } from 'typeorm';

import { AppConfig } from '@/config';

export const Entities = [];

export const Database = new DataSource(
  process.env.IS_TESTING == 'true'
    ? {
        type: 'better-sqlite3',
        database: ':memory:',
        entities: Entities,
        synchronize: true,
        dropSchema: true,
      }
    : {
        type: AppConfig.database.type,
        host: AppConfig.database.host,
        port: AppConfig.database.port,
        username: AppConfig.database.user,
        password: AppConfig.database.password,
        database: AppConfig.database.database,
        synchronize: true, // TODO: Turn off in production
        entities: Entities,
      },
);

export const Repositories = {};
