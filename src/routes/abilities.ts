import { Router } from 'express';
import prisma from '@/utils/database';
import Joi from 'joi';
import { validateBody } from '@/middleware/validation';

const router = Router();

// Validation schemas
const updateAbilitySchema = Joi.object({
  choreId: Joi.string().required(),
  personId: Joi.string().required(),
  abilityLevel: Joi.string().valid('alone', 'with_help', 'cannot_do').required()
});

const batchUpdateAbilitiesSchema = Joi.object({
  choreId: Joi.string().required(),
  abilities: Joi.array().items(
    Joi.object({
      personId: Joi.string().required(),
      abilityLevel: Joi.string().valid('alone', 'with_help', 'cannot_do').required()
    })
  ).required()
});

// GET /api/abilities/chore/:choreId - Get all abilities for a chore
router.get('/chore/:choreId', async (req, res) => {
  try {
    const { choreId } = req.params;

    // First verify the chore exists
    const chore = await prisma.chore.findUnique({
      where: { id: choreId }
    });

    if (!chore) {
      return res.status(404).json({
        success: false,
        error: 'Chore not found'
      });
    }

    // Get all people and their abilities for this chore
    const people = await prisma.person.findMany({
      include: {
        choreAbilities: {
          where: { choreId },
          select: {
            id: true,
            abilityLevel: true
          }
        }
      },
      orderBy: { name: 'asc' }
    });

    // Format the response to include ability level for each person
    const peopleWithAbilities = people.map((person: any) => {
      const ability = person.choreAbilities[0]; // Should be at most one per person per chore
      return {
        id: person.id,
        name: person.name,
        colorCode: person.colorCode,
        photoUrl: person.photoUrl,
        abilityLevel: ability?.abilityLevel || 'cannot_do' // Default to cannot_do if no record
      };
    });

    res.json({
      success: true,
      data: peopleWithAbilities
    });
  } catch (error) {
    console.error('Error fetching chore abilities:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch chore abilities'
    });
  }
});

// PUT /api/abilities - Update a person's ability for a chore
router.put('/', validateBody(updateAbilitySchema), async (req, res) => {
  try {
    const { choreId, personId, abilityLevel } = req.body;

    // Verify chore and person exist
    const [chore, person] = await Promise.all([
      prisma.chore.findUnique({ where: { id: choreId } }),
      prisma.person.findUnique({ where: { id: personId } })
    ]);

    if (!chore) {
      return res.status(404).json({
        success: false,
        error: 'Chore not found'
      });
    }

    if (!person) {
      return res.status(404).json({
        success: false,
        error: 'Person not found'
      });
    }

    // If abilityLevel is 'cannot_do', delete the record (we'll default to cannot_do when no record exists)
    if (abilityLevel === 'cannot_do') {
      await prisma.chorePersonAbility.deleteMany({
        where: {
          choreId,
          personId
        }
      });
    } else {
      // Upsert the ability record
      await prisma.chorePersonAbility.upsert({
        where: {
          choreId_personId: {
            choreId,
            personId
          }
        },
        update: {
          abilityLevel
        },
        create: {
          choreId,
          personId,
          abilityLevel
        }
      });
    }

    res.json({
      success: true,
      message: 'Ability updated successfully'
    });
  } catch (error) {
    console.error('Error updating ability:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update ability'
    });
  }
});

// PUT /api/abilities/batch - Update multiple abilities for a chore
router.put('/batch', validateBody(batchUpdateAbilitiesSchema), async (req, res) => {
  try {
    const { choreId, abilities } = req.body;

    // Verify chore exists
    const chore = await prisma.chore.findUnique({
      where: { id: choreId }
    });

    if (!chore) {
      return res.status(404).json({
        success: false,
        error: 'Chore not found'
      });
    }

    // Process all ability updates in a transaction
    await prisma.$transaction(async (tx: any) => {
      for (const ability of abilities) {
        const { personId, abilityLevel } = ability;

        if (abilityLevel === 'cannot_do') {
          // Delete the record for 'cannot_do'
          await tx.chorePersonAbility.deleteMany({
            where: {
              choreId,
              personId
            }
          });
        } else {
          // Upsert for 'alone' or 'with_help'
          await tx.chorePersonAbility.upsert({
            where: {
              choreId_personId: {
                choreId,
                personId
              }
            },
            update: {
              abilityLevel
            },
            create: {
              choreId,
              personId,
              abilityLevel
            }
          });
        }
      }
    });

    res.json({
      success: true,
      message: 'Abilities updated successfully'
    });
  } catch (error) {
    console.error('Error updating abilities:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update abilities'
    });
  }
});

// GET /api/abilities/person/:personId - Get all abilities for a person
router.get('/person/:personId', async (req, res) => {
  try {
    const { personId } = req.params;

    const abilities = await prisma.chorePersonAbility.findMany({
      where: { personId },
      include: {
        chore: {
          select: {
            id: true,
            name: true,
            frequency: true,
            estimatedMinutes: true
          }
        }
      },
      orderBy: {
        chore: {
          name: 'asc'
        }
      }
    });

    res.json({
      success: true,
      data: abilities
    });
  } catch (error) {
    console.error('Error fetching person abilities:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch person abilities'
    });
  }
});

export default router;
