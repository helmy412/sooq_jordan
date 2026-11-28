import { Controller, Get, Param, ParseUUIDPipe } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { LocationsService } from './locations.service';
import { Public } from '../common/decorators/public.decorator';

@ApiTags('Locations (Jordan Governorates & Cities)')
@Public()
@Controller('locations')
export class LocationsController {
  constructor(private readonly locationsService: LocationsService) {}

  @Get('governorates')
  @ApiOperation({ summary: 'List all 12 Jordanian Governorates and their active cities/districts' })
  async getGovernorates() {
    return this.locationsService.findAllGovernorates();
  }

  @Get('governorates/:governorateId/cities')
  @ApiOperation({ summary: 'List cities/districts belonging strictly to a Jordanian Governorate' })
  async getCitiesByGovernorate(
    @Param('governorateId', new ParseUUIDPipe()) governorateId: string,
  ) {
    return this.locationsService.findLocationsByGovernorate(governorateId);
  }
}
