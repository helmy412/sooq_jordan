import { Controller, Get, Param, ParseUUIDPipe, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { VehiclesService } from './vehicles.service';
import { FilterVehicleListingsDto } from './dto/filter-vehicles.dto';
import { Public } from '../common/decorators/public.decorator';

@ApiTags('Vehicles (Jordanian Brands, Models & Search Filters)')
@Public()
@Controller('vehicles')
export class VehiclesController {
  constructor(private readonly vehiclesService: VehiclesService) {}

  @Get('brands')
  @ApiOperation({ summary: 'List all 42 Jordanian vehicle brands and their models' })
  async getBrands() {
    return this.vehiclesService.findAllBrands();
  }

  @Get('brands/:brandId/models')
  @ApiOperation({ summary: 'List models belonging strictly to a selected vehicle brand' })
  async getModelsByBrand(@Param('brandId', new ParseUUIDPipe()) brandId: string) {
    return this.vehiclesService.findModelsByBrand(brandId);
  }

  @Get('categories')
  @ApiOperation({ summary: 'List the 13 Jordanian vehicle categories (Sedan, SUV, Pickup, etc.)' })
  async getVehicleCategories() {
    return this.vehiclesService.findVehicleCategories();
  }

  @Get('attributes')
  @ApiOperation({ summary: 'List vehicle filter attributes (Fuel, Transmission, Origin, Customs)' })
  async getVehicleAttributes() {
    return this.vehiclesService.findVehicleAttributes();
  }

  @Get('listings')
  @ApiOperation({ summary: 'Filter vehicle listings using database-backed Jordanian criteria in JOD' })
  async searchVehicleListings(@Query() filters: FilterVehicleListingsDto) {
    return this.vehiclesService.filterVehicleListings(filters);
  }
}
