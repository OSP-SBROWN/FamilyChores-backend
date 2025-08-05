const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const choresData = [
  // Morning Tasks
  {
    name: "Kids Showers (as necessary)",
    description: "Help kids shower when needed",
    frequency: "daily",
    estimatedMinutes: 15,
    category: "morning"
  },
  {
    name: "Get dressed",
    description: "Help kids get dressed for the day",
    frequency: "daily",
    estimatedMinutes: 10,
    category: "morning"
  },
  {
    name: "Unload Dishwasher",
    description: "Unload clean dishes from dishwasher",
    frequency: "daily",
    estimatedMinutes: 5,
    category: "morning"
  },
  {
    name: "Prepare breakfast",
    description: "Prepare breakfast for family",
    frequency: "daily",
    estimatedMinutes: 20,
    category: "morning"
  },
  {
    name: "Clear and set table for breakfast",
    description: "Clear table and set up for breakfast",
    frequency: "daily",
    estimatedMinutes: 5,
    category: "morning"
  },
  {
    name: "Florence dressed",
    description: "Get Florence dressed",
    frequency: "daily",
    estimatedMinutes: 10,
    category: "morning"
  },
  {
    name: "Clear Table (not water cups)",
    description: "Clear breakfast table except water cups",
    frequency: "daily",
    estimatedMinutes: 5,
    category: "morning"
  },
  {
    name: "Wipe Table, Highchair and Mat",
    description: "Clean table, highchair and placemat after breakfast",
    frequency: "daily",
    estimatedMinutes: 5,
    category: "morning"
  },
  {
    name: "Sweep Floor/Vacuum",
    description: "Sweep or vacuum floor after breakfast",
    frequency: "daily",
    estimatedMinutes: 10,
    category: "morning"
  },
  {
    name: "Scrape plates",
    description: "Scrape food remnants from plates",
    frequency: "daily",
    estimatedMinutes: 3,
    category: "morning"
  },
  {
    name: "Dishes into Dishwasher & Turn on Dishwasher",
    description: "Load dishwasher and start cycle",
    frequency: "daily",
    estimatedMinutes: 10,
    category: "morning"
  },
  {
    name: "Handwash remaining items",
    description: "Wash items that can't go in dishwasher",
    frequency: "daily",
    estimatedMinutes: 8,
    category: "morning"
  },
  {
    name: "Put away ingredients and leftovers from meal",
    description: "Store leftover food and ingredients",
    frequency: "daily",
    estimatedMinutes: 5,
    category: "morning"
  },
  {
    name: "Clean Kitchen surfaces, stove and sink",
    description: "Wipe down kitchen surfaces, stove and sink",
    frequency: "daily",
    estimatedMinutes: 10,
    category: "morning"
  },
  {
    name: "Dry clothes in dryer",
    description: "Move clothes to dryer or hang to dry",
    frequency: "daily",
    estimatedMinutes: 5,
    category: "morning"
  },
  {
    name: "Hang other clothes to dry",
    description: "Hang delicate clothes on line or rack",
    frequency: "daily",
    estimatedMinutes: 10,
    category: "morning"
  },

  // Lunch Tasks
  {
    name: "Prepare lunch",
    description: "Prepare lunch for family",
    frequency: "daily",
    estimatedMinutes: 15,
    category: "lunch"
  },
  {
    name: "Clear and set table for lunch",
    description: "Clear table and set up for lunch",
    frequency: "daily",
    estimatedMinutes: 5,
    category: "lunch"
  },

  // Afternoon Tasks
  {
    name: "Prepare Afternoon snack",
    description: "Prepare afternoon snack for family",
    frequency: "daily",
    estimatedMinutes: 10,
    category: "afternoon"
  },
  {
    name: "Clear and set table for snack",
    description: "Clear table and set up for snack",
    frequency: "daily",
    estimatedMinutes: 3,
    category: "afternoon"
  },
  {
    name: "Bring laundry in, fold and put away",
    description: "Collect, fold and put away dry laundry",
    frequency: "daily",
    estimatedMinutes: 20,
    category: "afternoon"
  },
  {
    name: "Prepare dinner",
    description: "Prepare dinner for family",
    frequency: "daily",
    estimatedMinutes: 30,
    category: "afternoon"
  },

  // After Dinner Tasks
  {
    name: "Clear and set table for dinner",
    description: "Clear table and set up for dinner",
    frequency: "daily",
    estimatedMinutes: 5,
    category: "evening"
  },
  {
    name: "Clear Table Inc Water Cups",
    description: "Clear entire dinner table including water cups",
    frequency: "daily",
    estimatedMinutes: 5,
    category: "evening"
  },
  {
    name: "Bath Florence",
    description: "Give Florence a bath",
    frequency: "daily",
    estimatedMinutes: 20,
    category: "evening"
  },
  {
    name: "Tidy living room",
    description: "Tidy up the living room",
    frequency: "daily",
    estimatedMinutes: 15,
    category: "evening"
  },
  {
    name: "Dress for Bed",
    description: "Help kids get into pajamas",
    frequency: "daily",
    estimatedMinutes: 10,
    category: "evening"
  },
  {
    name: "Kids Teeth & Face wash",
    description: "Help kids brush teeth and wash face",
    frequency: "daily",
    estimatedMinutes: 10,
    category: "evening"
  },
  {
    name: "Kids clothes on landing",
    description: "Collect kids clothes and put on landing",
    frequency: "daily",
    estimatedMinutes: 5,
    category: "evening"
  },
  {
    name: "Empty bins (as needed)",
    description: "Empty household bins when full",
    frequency: "daily",
    estimatedMinutes: 10,
    category: "evening"
  },
  {
    name: "Sort dirty laundry",
    description: "Sort dirty clothes for washing",
    frequency: "daily",
    estimatedMinutes: 8,
    category: "evening"
  },
  {
    name: "Iron clothes (as needed)",
    description: "Iron clothes that need pressing",
    frequency: "weekdays_only",
    estimatedMinutes: 20,
    category: "evening"
  },
  {
    name: "Put laundry on to wash",
    description: "Start washing machine with dirty clothes",
    frequency: "daily",
    estimatedMinutes: 5,
    category: "evening"
  },
  {
    name: "Set porridge for next day",
    description: "Prepare porridge for next morning",
    frequency: "daily",
    estimatedMinutes: 5,
    category: "evening"
  },
  {
    name: "Make sandwiches for Lunch",
    description: "Prepare sandwiches for next day lunch",
    frequency: "weekdays_only",
    estimatedMinutes: 15,
    category: "evening"
  },
  {
    name: "Check Meal Plan for Dinner time",
    description: "Review meal plan for next day's dinner",
    frequency: "daily",
    estimatedMinutes: 3,
    category: "evening"
  },

  // Miscellaneous Tasks
  {
    name: "Hang up towels in bathroom",
    description: "Hang up towels properly in bathroom",
    frequency: "daily",
    estimatedMinutes: 3,
    category: "misc"
  },
  {
    name: "Rinse shower",
    description: "Rinse shower after use",
    frequency: "daily",
    estimatedMinutes: 3,
    category: "misc"
  },
  {
    name: "Vacuum downstairs (upstairs as needed)",
    description: "Vacuum downstairs and upstairs when needed",
    frequency: "weekly",
    estimatedMinutes: 30,
    category: "misc"
  },
  {
    name: "Tidy and sweep yard",
    description: "Clean up and sweep outdoor area",
    frequency: "weekly",
    estimatedMinutes: 20,
    category: "misc"
  }
];

async function loadChores() {
  try {
    console.log('📝 Starting to load chores from Chores.md...');
    
    let createdCount = 0;
    
    for (const choreData of choresData) {
      const { category, ...choreFields } = choreData;
      
      const chore = await prisma.chore.create({
        data: choreFields
      });
      
      createdCount++;
      console.log(`✅ Created chore: ${chore.name} (${choreData.frequency})`);
    }
    
    console.log(`🎉 Successfully loaded ${createdCount} chores!`);
    
    // Show summary by category
    const categoryCounts = {};
    choresData.forEach(chore => {
      categoryCounts[chore.category] = (categoryCounts[chore.category] || 0) + 1;
    });
    
    console.log('\n📊 Chores by category:');
    Object.entries(categoryCounts).forEach(([category, count]) => {
      console.log(`   ${category}: ${count} chores`);
    });
    
  } catch (error) {
    console.error('❌ Error loading chores:', error);
  } finally {
    await prisma.$disconnect();
  }
}

loadChores();
