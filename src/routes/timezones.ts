import { Router } from 'express';
import prisma from '@/utils/database';

const router = Router();

/**
 * @swagger
 * /api/timezones:
 *   get:
 *     summary: Get all timezones
 *     description: Retrieve a list of all timezones ordered by display order
 *     tags: [Timezones]
 *     responses:
 *       200:
 *         description: List of timezones retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Timezone'
 *                     count:
 *                       type: integer
 *                       example: 7
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
// GET /api/timezones - Get all timezones
router.get('/', async (req, res) => {
  try {
    const timezones = await prisma.timezone.findMany({
      orderBy: { displayOrder: 'asc' }
    });

    res.json({
      success: true,
      data: timezones,
      count: timezones.length
    });
  } catch (error) {
    console.error('Error fetching timezones:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch timezones'
    });
  }
});

/**
 * @swagger
 * /api/timezones/{id}:
 *   get:
 *     summary: Get timezone by ID
 *     description: Retrieve a specific timezone by its ID
 *     tags: [Timezones]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: UUID of the timezone to retrieve
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Timezone retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Timezone'
 *       404:
 *         description: Timezone not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
// GET /api/timezones/:id - Get timezone by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const timezone = await prisma.timezone.findUnique({
      where: { id },
      include: {
        assignments: {
          include: {
            chore: { select: { id: true, name: true } },
            assignedTo: { select: { id: true, name: true } }
          },
          take: 10,
          orderBy: { scheduledDate: 'desc' }
        }
      }
    });

    if (!timezone) {
      return res.status(404).json({
        success: false,
        error: 'Timezone not found'
      });
    }

    res.json({
      success: true,
      data: timezone
    });
  } catch (error) {
    console.error('Error fetching timezone:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch timezone'
    });
  }
});

/**
 * @swagger
 * /api/timezones:
 *   post:
 *     summary: Create a new timezone
 *     description: Create a new timezone with name, description, and display order
 *     tags: [Timezones]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - displayOrder
 *             properties:
 *               name:
 *                 type: string
 *                 description: Name of the timezone
 *                 example: "Before Breakfast"
 *               description:
 *                 type: string
 *                 description: Optional description of the timezone
 *                 example: "Early morning time before breakfast"
 *               displayOrder:
 *                 type: integer
 *                 description: Order in which timezone appears (lower numbers first)
 *                 example: 1
 *     responses:
 *       201:
 *         description: Timezone created successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Timezone'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
// POST /api/timezones - Create a new timezone
router.post('/', async (req, res) => {
  try {
    const { name, description, displayOrder } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        error: 'Name is required'
      });
    }

    const timezone = await prisma.timezone.create({
      data: {
        name,
        description: description || null,
        displayOrder: displayOrder || 0
      }
    });

    res.status(201).json({
      success: true,
      data: timezone
    });
  } catch (error) {
    console.error('Error creating timezone:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create timezone'
    });
  }
});

/**
 * @swagger
 * /api/timezones/{id}:
 *   put:
 *     summary: Update a timezone
 *     description: Update an existing timezone's name, description, or display order
 *     tags: [Timezones]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: UUID of the timezone to update
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: Name of the timezone
 *                 example: "Before Breakfast"
 *               description:
 *                 type: string
 *                 description: Optional description of the timezone
 *                 example: "Early morning time before breakfast"
 *               displayOrder:
 *                 type: integer
 *                 description: Order in which timezone appears (lower numbers first)
 *                 example: 1
 *     responses:
 *       200:
 *         description: Timezone updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Timezone'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Timezone not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
// PUT /api/timezones/:id - Update timezone
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, displayOrder } = req.body;

    const existingTimezone = await prisma.timezone.findUnique({
      where: { id }
    });

    if (!existingTimezone) {
      return res.status(404).json({
        success: false,
        error: 'Timezone not found'
      });
    }

    const timezone = await prisma.timezone.update({
      where: { id },
      data: {
        name: name || existingTimezone.name,
        description: description !== undefined ? description : existingTimezone.description,
        displayOrder: displayOrder !== undefined ? displayOrder : existingTimezone.displayOrder
      }
    });

    res.json({
      success: true,
      data: timezone
    });
  } catch (error) {
    console.error('Error updating timezone:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update timezone'
    });
  }
});

/**
 * @swagger
 * /api/timezones/{id}:
 *   delete:
 *     summary: Delete a timezone
 *     description: Delete an existing timezone. This will also cascade delete any associated assignments.
 *     tags: [Timezones]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: UUID of the timezone to delete
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Timezone deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     message:
 *                       type: string
 *                       example: "Timezone deleted successfully"
 *       404:
 *         description: Timezone not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
// DELETE /api/timezones/:id - Delete timezone
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const existingTimezone = await prisma.timezone.findUnique({
      where: { id },
      include: {
        assignments: true,
        choreTimezones: true
      }
    });

    if (!existingTimezone) {
      return res.status(404).json({
        success: false,
        error: 'Timezone not found'
      });
    }

    // Check if timezone is being used in assignments or chore timezones
    if (existingTimezone.assignments.length > 0) {
      return res.status(400).json({
        success: false,
        error: 'Cannot delete timezone that is being used in chore assignments'
      });
    }

    if (existingTimezone.choreTimezones.length > 0) {
      return res.status(400).json({
        success: false,
        error: 'Cannot delete timezone that is being used by chores'
      });
    }

    await prisma.timezone.delete({
      where: { id }
    });

    res.json({
      success: true,
      message: 'Timezone deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting timezone:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete timezone'
    });
  }
});

export default router;
