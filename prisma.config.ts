import 'dotenv/config';
import { defineConfig as ormConfig } from '@prisma/orm-postgres/config';
import { definePrismaConfig } from 'prisma/config';

export default definePrismaConfig({
  skills:{
    agent: [],
    check: false
  },
  orm: ormConfig({
    contract: "./src/prisma/contract.prisma",
    migrations: { dir: "./prisma/migrations" },
    db: {
      connection: process.env['DATABASE_URL']!,
    },
  }),
});
