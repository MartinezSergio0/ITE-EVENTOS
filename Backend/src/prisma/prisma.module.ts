import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

//es el modulo que permite utilizar prismaService
@Global()
@Module({
  providers: [PrismaService], //regista prisma como proveedor
  exports: [PrismaService], //permite que otros modulos lo utilicen
})
export class PrismaModule {}