import { Controller, DefaultValuePipe, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { DEFAULT_PAGE_SIZE, Paginated, Property, PropertySummary } from '@crexi/shared/models';
import { PropertiesService } from './properties.service';
import { normalizeSearchQuery } from './property-search';

@Controller('properties')
export class PropertiesController {
    constructor(private readonly propertiesService: PropertiesService) {}

    @Get()
    search(
        @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
        @Query('pageSize', new DefaultValuePipe(DEFAULT_PAGE_SIZE), ParseIntPipe) pageSize: number,
    ): Paginated<PropertySummary> {
        return this.propertiesService.search(normalizeSearchQuery(page, pageSize));
    }

    @Get(':id')
    findById(@Param('id', ParseIntPipe) id: number): Property {
        return this.propertiesService.findById(id);
    }
}
