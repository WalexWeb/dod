import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from './prisma/prisma.service';

@Injectable()
export class AppService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
  ) {}

  private async getOrCreateDod() {
    let dod = await this.prisma.dod.findFirst({
      include: {
        program: { orderBy: { sortOrder: 'asc' } },
        specializations: { orderBy: { sortOrder: 'asc' } },
        photos: { orderBy: { sortOrder: 'asc' } },
      },
    });

    if (!dod) {
      dod = await this.prisma.dod.create({
        data: {
          date: '',
          time: '',
        },
        include: {
          program: { orderBy: { sortOrder: 'asc' } },
          specializations: { orderBy: { sortOrder: 'asc' } },
          photos: { orderBy: { sortOrder: 'asc' } },
        },
      });
    }

    return dod;
  }

  async getContent() {
    const dod = await this.getOrCreateDod();
    return {
      date: dod.date,
      time: dod.time,
      program: dod.program.map((item) => ({
        time: item.time,
        title: item.title,
        place: item.place,
        description: item.description,
      })),
      specializations: dod.specializations.map((item) => ({
        id: item.id,
        short: item.short,
        title: item.title,
        desc: item.desc,
        code: item.code,
        specialty: item.specialty,
      })),
      photos: dod.photos.map((item) => ({
        src: item.src,
        cap: item.caption,
      })),
    };
  }

  async updateContent(content: any) {
    const dod = await this.getOrCreateDod();

    await this.prisma.$transaction([
      this.prisma.dod.update({
        where: { id: dod.id },
        data: {
          date: content.date,
          time: content.time,
        },
      }),
      this.prisma.programItem.deleteMany({ where: { dodId: dod.id } }),
      this.prisma.specialization.deleteMany({ where: { dodId: dod.id } }),
      this.prisma.photo.deleteMany({ where: { dodId: dod.id } }),
    ]);

    await this.prisma.programItem.createMany({
      data: (content.program ?? []).map((item: any, index: number) => ({
        dodId: dod.id,
        time: item.time,
        title: item.title,
        place: item.place,
        description: item.description,
        sortOrder: index,
      })),
    });
    await this.prisma.specialization.createMany({
      data: (content.specializations ?? []).map((item: any, index: number) => ({
        id: item.id,
        dodId: dod.id,
        short: item.short,
        title: item.title,
        desc: item.desc,
        code: item.code,
        specialty: item.specialty,
        sortOrder: index,
      })),
    });
    await this.prisma.photo.createMany({
      data: (content.photos ?? []).map((item: any, index: number) => ({
        dodId: dod.id,
        src: item.src,
        caption: item.cap,
        sortOrder: index,
      })),
    });

    return this.getContent();
  }

  async getRegistrations() {
    const dod = await this.getOrCreateDod();
    const registrations = await this.prisma.registration.findMany({
      where: { dodId: dod.id },
      orderBy: { createdAt: 'asc' },
    });
    return registrations.map((item) => item.name);
  }

  async clearRegistrations() {
    const dod = await this.getOrCreateDod();
    const result = await this.prisma.registration.deleteMany({
      where: { dodId: dod.id },
    });
    return { deletedCount: result.count };
  }

  async createRegistration(registration: any) {
    const dod = await this.getOrCreateDod();
    const participantType =
      registration.participantType === 'PARENT'
        ? 'PARENT'
        : registration.participantType === 'TEACHER'
          ? 'TEACHER'
          : 'APPLICANT';

    return this.prisma.registration.create({
      data: {
        dodId: dod.id,
        name: String(registration.name).trim(),
        participantType,
      },
    });
  }

  login(password?: string) {
    const adminPassword =
      this.configService.get<string>('ADMIN_PASSWORD') ?? 'admin';
    return { authorized: password === adminPassword };
  }
}
