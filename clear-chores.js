const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function clearChores() {
  try {
    console.log('🧹 Starting to clear chores data...');
    
    // Delete in order due to foreign key constraints
    
    // 1. Delete chore assignments first
    const deletedAssignments = await prisma.choreAssignment.deleteMany({});
    console.log(`✅ Deleted ${deletedAssignments.count} chore assignments`);
    
    // 2. Delete chore timezones
    const deletedChoreTimezones = await prisma.choreTimezone.deleteMany({});
    console.log(`✅ Deleted ${deletedChoreTimezones.count} chore timezones`);
    
    // 3. Delete chore person abilities
    const deletedAbilities = await prisma.chorePersonAbility.deleteMany({});
    console.log(`✅ Deleted ${deletedAbilities.count} chore person abilities`);
    
    // 4. Delete workload history
    const deletedWorkload = await prisma.workloadHistory.deleteMany({});
    console.log(`✅ Deleted ${deletedWorkload.count} workload history entries`);
    
    // 5. Finally delete chores
    const deletedChores = await prisma.chore.deleteMany({});
    console.log(`✅ Deleted ${deletedChores.count} chores`);
    
    console.log('🎉 All chores data cleared successfully!');
    
  } catch (error) {
    console.error('❌ Error clearing chores:', error);
  } finally {
    await prisma.$disconnect();
  }
}

clearChores();
