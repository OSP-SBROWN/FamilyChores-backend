import { PrismaClient } from '@prisma/client';
import { hashPassword } from '../src/utils/encryption';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // Create default day types
  const workingDay = await prisma.dayType.create({
    data: {
      name: 'working_day',
      displayName: 'Working Day'
    }
  });

  const schoolDay = await prisma.dayType.create({
    data: {
      name: 'school_day',
      displayName: 'School Day'
    }
  });

  const weekendDay = await prisma.dayType.create({
    data: {
      name: 'weekend_day',
      displayName: 'Weekend Day'
    }
  });

  const awayFromHome = await prisma.dayType.create({
    data: {
      name: 'away_from_home',
      displayName: 'Away From Home'
    }
  });

  console.log('✅ Day types created:', [workingDay, schoolDay, weekendDay, awayFromHome].map(dt => dt.displayName));

  // Create default timezones
  const beforeBreakfast = await prisma.timezone.create({
    data: {
      name: 'Before Breakfast',
      displayOrder: 1,
      description: 'Early morning tasks before breakfast'
    }
  });

  const afterBreakfast = await prisma.timezone.create({
    data: {
      name: 'After Breakfast',
      displayOrder: 2,
      description: 'Morning tasks after breakfast'
    }
  });

  const beforeLunch = await prisma.timezone.create({
    data: {
      name: 'Before Lunch',
      displayOrder: 3,
      description: 'Late morning tasks before lunch'
    }
  });

  const afterLunch = await prisma.timezone.create({
    data: {
      name: 'After Lunch',
      displayOrder: 4,
      description: 'Afternoon tasks after lunch'
    }
  });

  const beforeDinner = await prisma.timezone.create({
    data: {
      name: 'Before Dinner',
      displayOrder: 5,
      description: 'Evening tasks before dinner'
    }
  });

  const afterDinner = await prisma.timezone.create({
    data: {
      name: 'After Dinner',
      displayOrder: 6,
      description: 'Evening tasks after dinner'
    }
  });

  const bedtime = await prisma.timezone.create({
    data: {
      name: 'Bedtime',
      displayOrder: 7,
      description: 'End of day tasks before bed'
    }
  });

  const timezones = [beforeBreakfast, afterBreakfast, beforeLunch, afterLunch, beforeDinner, afterDinner, bedtime];
  console.log('✅ Timezones created:', timezones.map(tz => tz.name));

  // Create admin user
  const hashedPassword = await hashPassword('admin123');
  const adminUser = await prisma.user.create({
    data: {
      username: 'admin',
      email: 'admin@familychores.com',
      passwordHash: hashedPassword,
      role: 'admin'
    }
  });

  console.log('✅ Admin user created:', adminUser.username);

  // Create sample people
  const mom = await prisma.person.create({
    data: {
      name: 'Mom',
      colorCode: '#FF6B6B',
      workloadWeighting: 1.20,
      createdBy: adminUser.id
    }
  });

  const dad = await prisma.person.create({
    data: {
      name: 'Dad',
      colorCode: '#4ECDC4',
      workloadWeighting: 1.15,
      createdBy: adminUser.id
    }
  });

  const alice = await prisma.person.create({
    data: {
      name: 'Alice',
      dateOfBirth: new Date('2010-03-15'),
      colorCode: '#45B7D1',
      workloadWeighting: 0.80,
      createdBy: adminUser.id
    }
  });

  const bob = await prisma.person.create({
    data: {
      name: 'Bob',
      dateOfBirth: new Date('2012-07-22'),
      colorCode: '#96CEB4',
      workloadWeighting: 0.70,
      createdBy: adminUser.id
    }
  });

  const people = [mom, dad, alice, bob];
  console.log('✅ People created:', people.map(p => p.name));

  // Create sample chores
  const dishwashing = await prisma.chore.create({
    data: {
      name: 'Dishwashing',
      description: 'Load and unload dishwasher, wash dishes by hand',
      estimatedDuration: 15,
      maxOccurrencesPerDay: 2,
      workloadWeight: 1.00,
      enableRotation: true,
      active: true
    }
  });

  const vacuuming = await prisma.chore.create({
    data: {
      name: 'Vacuuming',
      description: 'Vacuum living areas and bedrooms',
      estimatedDuration: 30,
      maxOccurrencesPerDay: 1,
      workloadWeight: 1.20,
      enableRotation: true,
      active: true
    }
  });

  const trash = await prisma.chore.create({
    data: {
      name: 'Take Out Trash',
      description: 'Empty trash bins and take to curb',
      estimatedDuration: 10,
      maxOccurrencesPerDay: 1,
      workloadWeight: 0.80,
      enableRotation: true,
      active: true
    }
  });

  const chores = [dishwashing, vacuuming, trash];
  console.log('✅ Chores created:', chores.map(c => c.name));

  // Set up chore timezones (when chores can be done)
  await prisma.choreTimezone.createMany({
    data: [
      { choreId: dishwashing.id, timezoneId: afterBreakfast.id },
      { choreId: dishwashing.id, timezoneId: afterDinner.id },
      { choreId: vacuuming.id, timezoneId: beforeLunch.id },
      { choreId: vacuuming.id, timezoneId: beforeDinner.id },
      { choreId: trash.id, timezoneId: beforeBreakfast.id },
      { choreId: trash.id, timezoneId: afterDinner.id }
    ]
  });

  console.log('✅ Chore timezones configured');

  // Set up person abilities for chores
  await prisma.chorePersonAbility.createMany({
    data: [
      // Everyone can do dishes
      { choreId: dishwashing.id, personId: mom.id, canDo: true, canHelp: true, skillLevel: 5 },
      { choreId: dishwashing.id, personId: dad.id, canDo: true, canHelp: true, skillLevel: 4 },
      { choreId: dishwashing.id, personId: alice.id, canDo: true, canHelp: true, skillLevel: 3 },
      { choreId: dishwashing.id, personId: bob.id, canDo: false, canHelp: true, skillLevel: 2 },
      
      // Adults can vacuum, kids can help
      { choreId: vacuuming.id, personId: mom.id, canDo: true, canHelp: true, skillLevel: 5 },
      { choreId: vacuuming.id, personId: dad.id, canDo: true, canHelp: true, skillLevel: 4 },
      { choreId: vacuuming.id, personId: alice.id, canDo: true, canHelp: true, skillLevel: 2 },
      { choreId: vacuuming.id, personId: bob.id, canDo: false, canHelp: true, skillLevel: 1 },
      
      // Everyone can take out trash
      { choreId: trash.id, personId: mom.id, canDo: true, canHelp: true, skillLevel: 5 },
      { choreId: trash.id, personId: dad.id, canDo: true, canHelp: true, skillLevel: 5 },
      { choreId: trash.id, personId: alice.id, canDo: true, canHelp: true, skillLevel: 4 },
      { choreId: trash.id, personId: bob.id, canDo: true, canHelp: true, skillLevel: 3 }
    ]
  });

  console.log('✅ Person abilities configured');

  console.log('🎉 Database seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
