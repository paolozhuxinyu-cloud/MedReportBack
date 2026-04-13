import { Body, Controller, Get, Post, Req, UnauthorizedException } from '@nestjs/common';
import { UserService } from './user.service';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('userInfo')
  getUserInfo(@Req() req: any) {
    const user = this.userService.findById(req.user.userId);
    if (!user) throw new UnauthorizedException();
    const { password, ...safe } = user;
    return safe;
  }

  @Post('updateUser')
  async updateUser(@Req() req: any, @Body() dto: UpdateUserDto) {
    const updated = await this.userService.updateUser(req.user.userId, dto);
    if (!updated) throw new UnauthorizedException();
    const { password, ...safe } = updated;
    return safe;
  }
}
