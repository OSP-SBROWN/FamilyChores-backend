import { PrismaClient } from '@prisma/client';
import { hashPassword } from '../utils/encryption';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create default day types
  const dayTypes = await prisma.dayType.createMany({
    data: [
      { name: 'working_day', displayName: 'Working Day' },
      { name: 'school_day', displayName: 'School Day' },
      { name: 'weekend_day', displayName: 'Weekend Day' },
      { name: 'away_from_home', displayName: 'Away from Home' },
    ],
    skipDuplicates: true,
  });

  console.log(`✅ Created ${dayTypes.count} day types`);

  // Create default timezones
  const timezones = await prisma.timezone.createMany({
    data: [
      { name: 'Before Breakfast', displayOrder: 1, description: 'Early morning tasks' },
      { name: 'Morning', displayOrder: 2, description: 'Morning routine' },
      { name: 'Afternoon', displayOrder: 3, description: 'Afternoon activities' },
      { name: 'Evening', displayOrder: 4, description: 'Evening tasks' },
      { name: 'Before Bed', displayOrder: 5, description: 'Bedtime routine' },
    ],
    skipDuplicates: true,
  });

  console.log(`✅ Created ${timezones.count} timezones`);

  // Create default admin user
  const hashedPassword = await hashPassword('Hobnobs1');
  
  const adminUser = await prisma.user.upsert({
    where: { email: 'shaun.d.brown@gmail.com' },
    update: {},
    create: {
      username: 'admin',
      email: 'shaun.d.brown@gmail.com',
      passwordHash: hashedPassword,
      role: 'admin',
    },
  });

  console.log(`✅ Created admin user: ${adminUser.email}`);

  // Create some sample chores
  const chores = await prisma.chore.createMany({
    data: [
      {
        name: 'Make Bed',
        description: 'Tidy up bedroom and make bed',
        frequency: 'daily',
        estimatedMinutes: 5,
      },
      {
        name: 'Load Dishwasher',
        description: 'Load dirty dishes into dishwasher',
        frequency: 'daily',
        estimatedMinutes: 10,
      },
      {
        name: 'Take Out Trash',
        description: 'Collect and take out household trash',
        frequency: 'weekly',
        estimatedMinutes: 15,
      },
      {
        name: 'Vacuum Living Room',
        description: 'Vacuum the main living area',
        frequency: 'weekly',
        estimatedMinutes: 20,
      },
    ],
    skipDuplicates: true,
  });

  console.log(`✅ Created ${chores.count} sample chores`);

  console.log('🎉 Database seeding completed!');
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
