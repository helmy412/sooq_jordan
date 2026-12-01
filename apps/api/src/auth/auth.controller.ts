import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { CheckRegistrationCodeDto, LoginUserDto, RefreshTokenDto, RegisterUserDto, SendRegistrationCodeDto } from './dto/auth.dto';
import { Throttle } from '@nestjs/throttler';
import { Public } from '../common/decorators/public.decorator';

@ApiTags('Auth (Jordanian Phone +962 / Email + JWT + Argon2id)')
@Public()
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register/send-code')
  @HttpCode(HttpStatus.OK)
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  sendCode(@Body() dto: SendRegistrationCodeDto) {
    return this.authService.sendRegistrationCode(dto.email);
  }

  @Post('register/check-code')
  @HttpCode(HttpStatus.OK)
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  async checkCode(@Body() dto: CheckRegistrationCodeDto) {
    await this.authService.checkRegistrationCode(dto.email, dto.verificationCode);
    return { success: true };
  }

  @Post('register')
  @ApiOperation({ summary: 'Register a new Jordanian user account (+962 phone & email)' })
  async register(@Body() dto: RegisterUserDto) {
    return this.authService.register(dto);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Login with Jordanian phone number (+962) or email' })
  async login(@Body() dto: LoginUserDto) {
    return this.authService.login(dto);
  }

  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Rotate JWT access and refresh tokens' })
  async refresh(@Body() dto: RefreshTokenDto) {
    return this.authService.refreshTokens(dto);
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Revoke user refresh token' })
  async logout(@Body('userId') userId: string) {
    return this.authService.logout(userId);
  }
}
