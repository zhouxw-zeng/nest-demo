import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-jwt';
import { UserService } from '../../user/user.service';
import type { Request } from 'express';
import type { StrategyOptions } from 'passport-jwt';

// 定义JWT payload的类型
interface JwtPayload {
  userId: number;
  username: string;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly userService: UserService) {
    // 直接实现token提取逻辑，避免ExtractJwt的类型问题
    const options: StrategyOptions = {
      jwtFromRequest: (req: Request) => {
        // 明确类型断言
        const authorizationHeader = String(
          (req.headers as Record<string, string>).authorization,
        );
        if (authorizationHeader && authorizationHeader.startsWith('Bearer ')) {
          return authorizationHeader.slice(7);
        }
        return null;
      },
      ignoreExpiration: false,
      secretOrKey: 'your-secret-key', // 在生产环境中应从环境变量获取
    };
    // 明确调用super，禁用ESLint检查因为PassportStrategy存在类型定义问题
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call
    super(options as any);
  }

  async validate(payload: JwtPayload) {
    // 从payload中获取用户信息
    const user = await this.userService.getUserById(payload.userId);

    if (!user) {
      throw new UnauthorizedException('用户不存在');
    }

    return user; // 这个返回的用户对象会被附加到request对象上
  }
}
