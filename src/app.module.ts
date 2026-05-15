import {
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod,
} from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { CountriesModule } from './countries/countries.module';
import { TravelPlansModule } from './travel-plans/travel-plans.module';
import { UsersModule } from './users/users.module';
import { AuditMiddleware } from './common/middleware/audit.middleware';

@Module({
  imports: [
    MongooseModule.forRoot(
      'mongodb://root:secret@localhost:27017/travel-plans-db?authSource=admin',
    ),
    CountriesModule,
    TravelPlansModule,
    UsersModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuditMiddleware).forRoutes(
      {
        path: 'travel-plans',
        method: RequestMethod.ALL,
      },
      {
        path: 'travel-plans/(.*)',
        method: RequestMethod.ALL,
      },
      {
        path: 'users',
        method: RequestMethod.ALL,
      },
      {
        path: 'users/(.*)',
        method: RequestMethod.ALL,
      },
    );
  }
}
