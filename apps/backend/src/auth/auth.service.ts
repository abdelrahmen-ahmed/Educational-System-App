import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Nullable } from 'src/lib/types/nullable';
import { JWTPayload } from 'src/lib/types/payload';
import * as bcrypt from 'bcrypt';
import { ConfigService } from '@nestjs/config';
import { Prisma, Role, User } from 'generated/prisma/client';
import { RegisterUserDto } from './dto/register-user.dto';
import { JwtService } from '@nestjs/jwt';
import { ApiResponse } from 'src/lib/types/apiResponse';

@Injectable()
export class AuthService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly configService: ConfigService,
    private readonly jwtService: JwtService,
  ) {}

  async createRole() {
    return this.prismaService.role.create({
      data: {
        name: 'STUDENT',
      },
    });
  }

  public async registerUser(
    registerDto: RegisterUserDto,
  ): Promise<ApiResponse<undefined>> {
    const hashedPassword = await bcrypt.hash(
      registerDto.password,
      parseInt(this.configService.get<string>('SALT_OR_ROUND') as string),
    );

    try {
      await this.prismaService.$transaction(async (tx) => {
        const defaultRole = await tx.role.findUniqueOrThrow({
          where: { name: 'STUDENT' },
        });

        const user = await tx.user.create({
          data: {
            name: registerDto.name,
            email: registerDto.email,
            password: hashedPassword,
            roleId: defaultRole.id,
          },
        });

        if (registerDto.phoneNumber)
          await tx.phoneNumber.create({
            data: {
              countryCode: registerDto.phoneNumber.countryCode,
              number: registerDto.phoneNumber.number,
              type: registerDto.phoneNumber.type,
              userId: user.id,
            },
          });

        if (registerDto.address)
          await tx.address.create({
            data: {
              country: registerDto.address.country,
              city: registerDto.address.city,
              street: registerDto.address.street,
              homeNumber: registerDto.address.homeNumber,
              isDefault: true,
              userId: user.id,
            },
          });
      });

      return new ApiResponse(undefined).addMeta(
        'message',
        'User registered successfully',
      );
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      )
        throw new BadRequestException('User already existed');
      else throw error;
    }
  }

  public async signinUser(
    payload: JWTPayload,
  ): Promise<{ access_token: string }> {
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }

  public async validateUser(
    email: string,
    password: string,
  ): Promise<Nullable<JWTPayload>> {
    const user: Nullable<
      Pick<User, 'id' | 'email' | 'password'> & { role: Pick<Role, 'name'> }
    > = await this.prismaService.user.findUnique({
      where: { email },
      select: {
        password: true,
        id: true,
        email: true,
        role: {
          select: { name: true },
        },
      },
    });

    if (user && (await bcrypt.compare(password, user.password))) {
      return {
        id: user.id,
        email: user.email,
        role: user.role.name,
      } satisfies JWTPayload;
    } else {
      return null;
    }
  }
}
