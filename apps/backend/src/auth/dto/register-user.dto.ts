import { Type } from 'class-transformer';
import {
  IsEmail,
  IsEnum,
  IsOptional,
  IsString,
  IsStrongPassword,
  Length,
  ValidateNested,
} from 'class-validator';
import { PhoneType } from 'generated/prisma/enums';

export class UserPhoneDto {
  @IsEnum(PhoneType)
  type: PhoneType;

  @IsString()
  @Length(5, 10)
  countryCode: string;

  @IsString()
  @Length(10, 30)
  number: string;
}

export class UserAddressDto {
  @IsString()
  @Length(3, 30)
  country: string;

  @IsString()
  @Length(3, 30)
  city: string;

  @IsString()
  @Length(3, 30)
  street: string;

  @IsString()
  @Length(3, 10)
  homeNumber: string;
}

export class RegisterUserDto {
  @IsString()
  @Length(5, 20)
  name: string;

  @IsEmail()
  email: string;

  @IsStrongPassword({
    minLength: 6,
    minLowercase: 1,
    minUppercase: 1,
    minSymbols: 1,
    minNumbers: 3,
  })
  password: string;

  @IsOptional()
  @ValidateNested()
  @Type(() => UserPhoneDto)
  phoneNumber: UserPhoneDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => UserAddressDto)
  address: UserAddressDto;
}
