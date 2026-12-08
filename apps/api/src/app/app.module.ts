import { Module } from '@nestjs/common';
import { DatabaseModule } from '../db/database.module';
import { PropertiesModule } from './properties/properties.module';

@Module({
    imports: [DatabaseModule, PropertiesModule],
})
export class AppModule {}
