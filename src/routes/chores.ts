import { Router } from 'express';
import prisma from '@/utils/database';
import Joi from 'joi';
import { validateBody } from '@/middleware/validation';

const router = Router();

// Validation schemas
const createChoreSchema = Joi.object({
  name: Joi.string().min(1).required(),
  description: Joi.string().optional(),
  frequency: Joi.string().valid('daily', 'multiple_daily', 'weekdays_only', 'weekend', 'weekly', 'monthly', 'quarterly', 'twice_yearly', 'annually', 'ad_hoc').required(),
  estimatedMinutes: Joi.number().min(1).optional(),
  timezoneIds: Joi.array().items(Joi.string()).default([])
});

const updateChoreSchema = Joi.object({
  name: Joi.string().min(1).optional(),
  description: Joi.string().optional(),
  frequency: Joi.string().valid('daily', 'multiple_daily', 'weekdays_only', 'weekend', 'weekly', 'monthly', 'quarterly', 'twice_yearly', 'annually', 'ad_hoc').optional(),
  estimatedMinutes: Joi.number().min(1).optional(),
  timezoneIds: Joi.array().items(Joi.string()).optional()
});

// GET /api/chores - Get all chores
router.get('/', async (req, res) => {
  try {
    const chores = await prisma.chore.findMany({
      include: {
        assignments: {
          include: {
            assignedTo: { select: { id: true, name: true } },
            helper: { select: { id: true, name: true } }
          },
          orderBy: { scheduledDate: 'desc' },
          take: 5
        },
        timezones: {
          include: {
            timezone: true
          }
        },
        _count: {
          select: { assignments: true }
        }
      },
      orderBy: { name: 'asc' }
    });

    res.json({
      success: true,
      data: chores,
      count: chores.length
    });
  } catch (error) {
    console.error('Error fetching chores:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch chores'
    });
  }
});

// GET /api/chores/:id - Get chore by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const chore = await prisma.chore.findUnique({
      where: { id },
      include: {
        assignments: {
          include: {
            assignedTo: { select: { id: true, name: true, colorCode: true } },
            helper: { select: { id: true, name: true, colorCode: true } },
            timezone: true
          },
          orderBy: { scheduledDate: 'desc' }
        },
        personAbilities: {
          include: {
            person: { select: { id: true, name: true, colorCode: true } }
          }
        }
      }
    });

    if (!chore) {
      return res.status(404).json({
        success: false,
        error: 'Chore not found'
      });
    }

    res.json({
      success: true,
      data: chore
    });
  } catch (error) {
    console.error('Error fetching chore:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch chore'
    });
  }
});

// POST /api/chores - Create a new chore
router.post('/', validateBody(createChoreSchema), async (req, res) => {
  try {
    const { timezoneIds, ...choreData } = req.body;
    
    const newChore = await prisma.chore.create({
      data: {
        ...choreData,
        timezones: timezoneIds && timezoneIds.length > 0 ? {
          create: timezoneIds.map((timezoneId: string) => ({
            timezoneId
          }))
        } : undefined
      },
      include: {
        assignments: {
          include: {
            assignedTo: { select: { id: true, name: true } },
            helper: { select: { id: true, name: true } }
          }
        },
        timezones: {
          include: {
            timezone: true
          }
        },
        _count: {
          select: { assignments: true }
        }
      }
    });

    res.status(201).json({
      success: true,
      data: newChore
    });
  } catch (error) {
    console.error('Error creating chore:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create chore'
    });
  }
});

// PUT /api/chores/:id - Update an existing chore
router.put('/:id', validateBody(updateChoreSchema), async (req, res) => {
  try {
    const { id } = req.params;
    const { timezoneIds, ...choreData } = req.body;

    // First, update the chore basic data
    const updatedChore = await prisma.chore.update({
      where: { id },
      data: choreData,
      include: {
        timezones: true
      }
    });

    // If timezoneIds are provided, update the timezone associations
    if (timezoneIds !== undefined) {
      // Remove existing timezone associations
      await prisma.choreTimezone.deleteMany({
        where: { choreId: id }
      });

      // Add new timezone associations
      if (timezoneIds.length > 0) {
        await prisma.choreTimezone.createMany({
          data: timezoneIds.map((timezoneId: string) => ({
            choreId: id,
            timezoneId
          }))
        });
      }
    }

    // Fetch the updated chore with all relationships
    const choreWithRelations = await prisma.chore.findUnique({
      where: { id },
      include: {
        assignments: {
          include: {
            assignedTo: { select: { id: true, name: true } },
            helper: { select: { id: true, name: true } }
          }
        },
        timezones: {
          include: {
            timezone: true
          }
        },
        _count: {
          select: { assignments: true }
        }
      }
    });

    res.json({
      success: true,
      data: choreWithRelations
    });
  } catch (error) {
    console.error('Error updating chore:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update chore'
    });
  }
});

// DELETE /api/chores/:id - Delete a chore
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Check if chore exists
    const existingChore = await prisma.chore.findUnique({
      where: { id },
      include: {
        assignments: true,
        timezones: true
      }
    });

    if (!existingChore) {
      return res.status(404).json({
        success: false,
        error: 'Chore not found'
      });
    }

    // Delete related data first
    await prisma.choreTimezone.deleteMany({
      where: { choreId: id }
    });

    await prisma.choreAssignment.deleteMany({
      where: { choreId: id }
    });

    // Delete the chore
    await prisma.chore.delete({
      where: { id }
    });

    res.json({
      success: true,
      message: 'Chore deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting chore:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete chore'
    });
  }
});

// POST /api/chores/:id/timezones - Add timezone to chore (for drag-and-drop)
router.post('/:id/timezones', async (req, res) => {
  try {
    const { id } = req.params;
    const { timezoneId } = req.body;

    if (!timezoneId) {
      return res.status(400).json({
        success: false,
        error: 'Timezone ID is required'
      });
    }

    // Check if association already exists
    const existingAssociation = await prisma.choreTimezone.findUnique({
      where: {
        choreId_timezoneId: {
          choreId: id,
          timezoneId
        }
      }
    });

    if (existingAssociation) {
      return res.status(409).json({
        success: false,
        error: 'Chore is already assigned to this timezone'
      });
    }

    // Create the association
    const choreTimezone = await prisma.choreTimezone.create({
      data: {
        choreId: id,
        timezoneId
      },
      include: {
        chore: true,
        timezone: true
      }
    });

    res.status(201).json({
      success: true,
      data: choreTimezone
    });
  } catch (error) {
    console.error('Error adding timezone to chore:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to add timezone to chore'
    });
  }
});

// DELETE /api/chores/:id/timezones/:timezoneId - Remove timezone from chore
router.delete('/:id/timezones/:timezoneId', async (req, res) => {
  try {
    const { id, timezoneId } = req.params;

    const deletedAssociation = await prisma.choreTimezone.deleteMany({
      where: {
        choreId: id,
        timezoneId
      }
    });

    if (deletedAssociation.count === 0) {
      return res.status(404).json({
        success: false,
        error: 'Chore-timezone association not found'
      });
    }

    res.json({
      success: true,
      message: 'Timezone removed from chore successfully'
    });
  } catch (error) {
    console.error('Error removing timezone from chore:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to remove timezone from chore'
    });
  }
});

export default router;
