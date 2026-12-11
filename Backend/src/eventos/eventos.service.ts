import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';


@Injectable()
export class EventosService {
  constructor(private prisma: PrismaService) {}

  //obtiene las categorias de un slug
  async listarCategorias() {
    return this.prisma.tipo_evento.findMany({
        where: { slug: { not: null } },
        orderBy: { id: 'asc' },
    });
  }
  //busca slug de la categoria por id
  private async slugPorTipoId(tipoId: number): Promise<string> {
    const tipo = await this.prisma.tipo_evento.findUnique({ where: { id: tipoId } });
    return tipo?.slug ?? '';
  }
    
  //busca id de categoria por slug
  private async tipoIdPorSlug(slug: string): Promise<number | null> {
    const tipo = await this.prisma.tipo_evento.findFirst({ where: { slug } });
    return tipo?.id ?? null;
  }

  //obtiene los eventos de una categoria  
    async listarPorCategoria(slug: string) {
    const tipoId = await this.tipoIdPorSlug(slug);
    if (!tipoId) return [];

    const eventos = await this.prisma.evento.findMany({
        where: { tipo: tipoId },
        orderBy: { inicio: 'asc' },
    });

    //formatea
    return Promise.all(eventos.map((e) => this.mapListado(e)));
    }

    // busca las actividades de un evento (ocupa id)
    async obtenerPorId(id: number) {
    const evento = await this.prisma.evento.findUnique({
        where: { id },
        include: {
        actividad_actividad_eventoToevento: { orderBy: { inicio: 'asc' } },
        },
    });

    if (!evento) throw new NotFoundException('Evento no encontrado');

    return this.mapDetalle(evento);
    }

    private async mapListado(e: any) {
    return {
        id: e.id,
        category: await this.slugPorTipoId(e.tipo),
        title: e.nombre,
        description: e.descripcion,
        image: e.banner ?? e.logo,
        date: this.formatearFecha(e.inicio, e.final),
        place: e.lugar,
        capacity: e.capacidad,
        website: e.sitio_web,
    };
    }

    private async mapDetalle(e: any) {
    const costo = e.costo ? Number(e.costo) : 0;

    return {
        id: e.id,
        category: await this.slugPorTipoId(e.tipo),
        title: e.nombre,
        shortDescription: e.descripcion,
        description: e.descripcion,
        banner: e.banner,
        logo: e.logo,
        date: this.formatearFecha(e.inicio, e.final),
        time: this.formatearHora(e.inicio),
        place: e.lugar,
        capacity: e.capacidad ? `${e.capacidad} participantes` : '',
        cost: costo > 0 ? `$${costo} MXN` : 'Gratuito',
        costoNumero: costo,  
        tienePago: Number(e.validacion) === 2,
        registerRoute: this.registerRouteFor(e.id),
        website: e.sitio_web,
        activities: e.actividad_actividad_eventoToevento?.map((a: any) => a.nombre) ?? [],
        schedule: e.actividad_actividad_eventoToevento?.map((a: any) => ({
        time: this.formatearHora(a.inicio),
        activity: a.nombre,
        })) ?? [],
    };
    }
  // ruta dependiendo del ID (temp: hay formularios especificos)
  private registerRouteFor(id: number): string {
    if (id === 4) return '/registro-escala';
    else if (id === 5) return '/registro-argos';
    return '';
  }

  private formatearFecha(inicio: Date, final: Date): string {
    const meses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
    const i = new Date(inicio);
    const f = new Date(final);

    if (i.toDateString() === f.toDateString()) {
      return `${i.getDate()} de ${meses[i.getMonth()]}`;
    }
    if (i.getMonth() === f.getMonth()) {
      return `${i.getDate()} al ${f.getDate()} de ${meses[i.getMonth()]}`;
    }
    return `${i.getDate()} de ${meses[i.getMonth()]} al ${f.getDate()} de ${meses[f.getMonth()]}`;
  }
  // formatea 12 horas
  private formatearHora(fecha: Date): string {
    return new Date(fecha).toLocaleTimeString('es-MX', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
        timeZone: 'UTC',
    });
  }
}