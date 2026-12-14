import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
  Query,
  Request,
  UseGuards,
} from '@nestjs/common';
import type { User } from '../../generated/prisma/client.js';
import { JwtOptionalGuard } from '../auth/jwt-optional.guard.js';
import { EventService } from './event.service.js';
import { CreateEventDto } from './dto/create-event.dto.js';
import { UpdateEventDto } from './dto/update-event.dto.js';
import { SetContributionsDto } from './dto/set-contribution.dto.js';
import { CreateDonationDto } from './dto/create-donation.dto.js';
import { UpdateDonationDto } from './dto/update-donation.dto.js';
import { SaveDonationsDto } from './dto/save-donations.dto.js';
import { FeatureMutateGuard } from '../standard-features/feature-mutate.guard.js';
import { RequireFeature } from '../standard-features/require-feature.decorator.js';

type AuthedRequest = { user?: User | null };
type MutateRequest = { user: User };

@Controller('event')
export class EventController {
  constructor(private readonly eventService: EventService) {}

  @Get()
  @UseGuards(JwtOptionalGuard)
  findAll(@Request() req: AuthedRequest, @Query('orgToken') orgToken?: string) {
    return this.eventService.findAll(req.user, orgToken);
  }

  @Get(':id')
  @UseGuards(JwtOptionalGuard)
  findOne(
    @Request() req: AuthedRequest,
    @Param('id') id: string,
    @Query('orgToken') orgToken?: string,
  ) {
    return this.eventService.findOneForViewer(+id, req.user, orgToken);
  }

  @UseGuards(FeatureMutateGuard)
  @RequireFeature('editEvents')
  @Post()
  create(
    @Request() req: MutateRequest,
    @Body() dto: CreateEventDto,
    @Query('orgToken') orgToken?: string,
  ) {
    return this.eventService.create(req.user, dto, orgToken);
  }

  @UseGuards(FeatureMutateGuard)
  @RequireFeature('editEvents')
  @Patch(':id')
  update(
    @Request() req: MutateRequest,
    @Param('id') id: string,
    @Body() dto: UpdateEventDto,
  ) {
    return this.eventService.update(req.user, +id, dto);
  }

  @UseGuards(FeatureMutateGuard)
  @RequireFeature('editEvents')
  @Delete(':id')
  remove(@Request() req: MutateRequest, @Param('id') id: string) {
    return this.eventService.remove(req.user, +id);
  }

  @UseGuards(FeatureMutateGuard)
  @RequireFeature('editEvents')
  @Put(':id/contribution')
  setContributions(
    @Request() req: MutateRequest,
    @Param('id') id: string,
    @Body() dto: SetContributionsDto,
  ) {
    return this.eventService.setContributions(req.user, +id, dto.contributions);
  }

  @UseGuards(FeatureMutateGuard)
  @RequireFeature('editEvents')
  @Put(':id/donation')
  setDonations(
    @Request() req: MutateRequest,
    @Param('id') id: string,
    @Body() dto: SaveDonationsDto,
  ) {
    return this.eventService.setDonations(req.user, +id, dto);
  }

  @UseGuards(FeatureMutateGuard)
  @RequireFeature('editEvents')
  @Post(':id/donation')
  addDonation(
    @Request() req: MutateRequest,
    @Param('id') id: string,
    @Body() dto: CreateDonationDto,
  ) {
    return this.eventService.addDonation(req.user, +id, dto);
  }

  @UseGuards(FeatureMutateGuard)
  @RequireFeature('editEvents')
  @Patch(':id/donation/:donationId')
  updateDonation(
    @Request() req: MutateRequest,
    @Param('id') id: string,
    @Param('donationId') donationId: string,
    @Body() dto: UpdateDonationDto,
  ) {
    return this.eventService.updateDonation(req.user, +id, +donationId, dto);
  }

  @UseGuards(FeatureMutateGuard)
  @RequireFeature('editEvents')
  @Delete(':id/donation/:donationId')
  removeDonation(
    @Request() req: MutateRequest,
    @Param('id') id: string,
    @Param('donationId') donationId: string,
  ) {
    return this.eventService.removeDonation(req.user, +id, +donationId);
  }
}
