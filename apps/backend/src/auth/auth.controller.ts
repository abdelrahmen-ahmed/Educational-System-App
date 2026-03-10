import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LocalAuthGuard } from './guards/local-auth.guard';
import { RegisterUserDto } from './dto/register-user.dto';
import { ApiResponse } from 'src/lib/types/apiResponse';
import { JwtAuthGuard } from './guards/jwt.guard';
import type { JWTPayload } from 'src/lib/types/payload';
import type { Request } from 'express';

@Controller('v1/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('create/role')
  async createRole() {
    return this.authService.createRole();
  }

  @Post('register')
  public async register(@Body() registerDto: RegisterUserDto) {
    return this.authService.registerUser(registerDto);
  }

  @UseGuards(LocalAuthGuard)
  @Post('signin')
  public async signin(
    @Req() req: Request,
    // @Res({ passthrough: true }) res: Response,
  ): Promise<ApiResponse<{ access_token: string }>> {
    const { access_token } = await this.authService.signinUser(
      req.user as unknown as JWTPayload,
    );

    // res.cookie('access_token', access_token, {
    //   httpOnly: true,
    //   sameSite: 'lax',
    //   path: '/',
    //   maxAge: 7 * 24 * 60 * 60 * 1000,
    // });

    return new ApiResponse({ access_token }).addMeta(
      'message',
      'Signed in successfully',
    );
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  // eslint-disable-next-line @typescript-eslint/require-await
  public async getProfile(@Req() req: Request) {
    return req.user;
  }
}
