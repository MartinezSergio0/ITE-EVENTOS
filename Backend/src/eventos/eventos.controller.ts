import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { EventosService } from './eventos.service';

//ruta principal /eventos
@Controller('eventos')
export class EventosController {
  constructor(private readonly service: EventosService) {}

  // Obtiene eventos de una categoria - parametro ?categoria=
  @Get()
  listar(@Query('categoria') categoria: string) {
    return this.service.listarPorCategoria(categoria);
  }

  /// Obtiene los detalles de un evento por su ID
  @Get(':id')
  obtener(@Param('id', ParseIntPipe) id: number) {
    return this.service.obtenerPorId(id);
  }
  
  // Obtiene el listado de categorias disponibles
  @Get('categorias/listado')
  listarCategorias() {
    return this.service.listarCategorias();
  }
}