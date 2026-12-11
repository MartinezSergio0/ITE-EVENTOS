import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';


@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  //Configura el adaptador de PostgreSQL utilizando la URL de conexion
  constructor() {
    const adapter = new PrismaPg({
      connectionString: process.env.DATABASE_URL,
    });

    super({ adapter });
  }

  // conexion a la BD
  async onModuleInit() {
    await this.$connect();
  }

  //cierra la conexion
  async onModuleDestroy() {
    await this.$disconnect();
  }
}