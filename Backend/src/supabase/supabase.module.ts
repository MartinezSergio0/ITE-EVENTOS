import { Global, Module } from '@nestjs/common';
import { SupabaseService } from './supabase.service';

//Registra y exporta el servicio de Supabase para que esté disponible en toda la aplicación NestJS.
@Global()
@Module({
  providers: [SupabaseService],
  exports: [SupabaseService],
})
export class SupabaseModule {}