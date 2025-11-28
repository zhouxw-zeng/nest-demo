import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { UserService } from '../../user/user.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly userService: UserService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: 'your-secret-key', // 在生产环境中应从环境变量获取
    });
  }

  async validate(payload: any) {
    // 从payload中获取用户信息，这里假设payload包含userId
    const user = await this.userService.getUserById(payload.userId);
    
    if (!user) {
      throw new UnauthorizedException('用户不存在');
    }
    
    return user; // 这个返回的用户对象会被附加到request对象上
  }
}
