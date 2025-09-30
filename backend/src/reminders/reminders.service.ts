import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, MoreThan } from 'typeorm';
import { Reminder } from './entities/reminder.entity';
import { CreateReminderDto } from './dto/create-reminder.dto';

@Injectable()
export class RemindersService {
  constructor(
    @InjectRepository(Reminder)
    private reminderRepository: Repository<Reminder>,
  ) {}

  async findUserReminders(userId: number) {
    return this.reminderRepository.find({
      where: { userId },
      relations: ['episode', 'episode.show'],
      order: { remindAt: 'ASC' },
    });
  }

  async findOne(id: number, userId: number) {
    const reminder = await this.reminderRepository.findOne({
      where: { id, userId },
      relations: ['episode', 'episode.show'],
    });

    if (!reminder) {
      throw new NotFoundException(`Reminder with ID ${id} not found`);
    }

    return reminder;
  }

  async create(userId: number, createReminderDto: CreateReminderDto) {
    // Check if reminder time is in the future
    const reminderTime = new Date(createReminderDto.remindAt);
    if (reminderTime <= new Date()) {
      throw new ForbiddenException('Reminder time must be in the future');
    }

    const reminder = this.reminderRepository.create({
      userId,
      ...createReminderDto,
    });

    const savedReminder = await this.reminderRepository.save(reminder);

    // Here you could add background job scheduling logic
    // this.scheduleReminderJob(savedReminder);

    return savedReminder;
  }

  async update(id: number, userId: number, updateReminderDto: Partial<CreateReminderDto>) {
    const reminder = await this.findOne(id, userId);

    // Prevent updating past reminders
    if (reminder.sentAt) {
      throw new ForbiddenException('Cannot update reminder that has already been sent');
    }

    Object.assign(reminder, updateReminderDto);
    return this.reminderRepository.save(reminder);
  }

  async remove(id: number, userId: number) {
    const reminder = await this.findOne(id, userId);
    await this.reminderRepository.remove(reminder);
    return { message: 'Reminder deleted successfully' };
  }

  async getUpcomingReminders(userId: number, limit: number = 10) {
    const now = new Date();
    const next24Hours = new Date(now.getTime() + 24 * 60 * 60 * 1000);

    return this.reminderRepository.find({
      where: {
        userId,
        remindAt: MoreThan(now),
        sentAt: null, // Only unsent reminders
      },
      relations: ['episode', 'episode.show'],
      order: { remindAt: 'ASC' },
      take: limit,
    });
  }

  async markAsSent(id: number) {
    const reminder = await this.reminderRepository.findOne({ where: { id } });
    if (reminder) {
      reminder.sentAt = new Date();
      await this.reminderRepository.save(reminder);
    }
  }

  // Method for background job processing
  async getPendingReminders() {
    const now = new Date();
    
    return this.reminderRepository.find({
      where: {
        remindAt: MoreThan(now),
        sentAt: null,
      },
      relations: ['user', 'episode', 'episode.show'],
      order: { remindAt: 'ASC' },
    });
  }
}
