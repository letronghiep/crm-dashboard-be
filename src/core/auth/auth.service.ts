import { BadRequestException, ConflictException, Inject, Injectable } from '@nestjs/common';
import { ConfigType } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { randomUUID } from 'crypto';
import { User } from './../../modules/users/schemas/user.schema';

import jwtConfig from '../config/jwt.config';
import { RedisService } from '../redis/redis.service';
// import { UserSchema } from '@/modules/users/schemas/user.schema';
import { BcryptService } from './bcrypt.service';
import { SignInDto } from './dto/sign-in.dto';
import { SignUpDto } from './dto/sign-up.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { ActiveUserData } from '@/common/interface/active-user-data.interface';

@Injectable()
export class AuthService {
  constructor(
    @Inject(jwtConfig.KEY)
    private readonly jwtConfiguration: ConfigType<typeof jwtConfig>,
    private readonly bcryptService: BcryptService,
    private readonly jwtService: JwtService,
    @InjectModel(User.name) private readonly userModel: Model<User>,
    // @InjectRepository(User)
    // private readonly userRepository: Repository<UserSchema>,
    private readonly redisService: RedisService,
  ) {}

  async signUp(signUpDto: SignUpDto): Promise<void> {
    const { username, phoneNumber, email, password } = signUpDto;

    try {
      const user = new User();
      user.name = username;
      user.phone = phoneNumber;
      user.email = email;
      user.password = await this.bcryptService.hash(password);
      user.role = new Types.ObjectId('69d931ea44d130526802d2c1')
      await this.userModel.create(user);
    } catch (error) {
      //   if (error.code === MongooseError.) {
      // throw new ConflictException(`User [${email}] already exist`);
      //   }
      throw error;
    }
  }

  async signIn(signInDto: SignInDto): Promise<{ accessToken: string }> {
    const { username, password } = signInDto;

    const user = await this.userModel.findOne({

      $or: [{ name: username }, { phoneNumber: username }],
    });
    if (!user) {
      throw new BadRequestException('Invalid username or phone number');
    }

    const isPasswordMatch = await this.bcryptService.compare(password, user.password);
    if (!isPasswordMatch) {
      throw new BadRequestException('Invalid password');
    }

    return await this.generateAccessToken(user);
  }

  async signOut(userId: string): Promise<void> {
    this.redisService.delete(`user-${userId}`);
  }

  async generateAccessToken(user: Partial<User>): Promise<{ accessToken: string }> {
    const tokenId = randomUUID();

    await this.redisService.insert(`user-${user.phone}`, tokenId);
    const expires = process.env.JWT_EXPIRES_IN;
    const accessToken = await this.jwtService.signAsync(
      {
        id: user.phone,
        email: user.email,
        tokenId,
      } as ActiveUserData,
      {
        secret: this.jwtConfiguration.secret,
        expiresIn: expires ? Number(expires) : 3600,
      },
    );

    return { accessToken };
  }
}
