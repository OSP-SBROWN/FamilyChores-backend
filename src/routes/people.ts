import { Router } from 'express';
import prisma from '@/utils/database';

const router = Router();

// GET /api/people - Get all people
router.get('/', async (req, res) => {
  try {
    const people = await prisma.person.findMany({
      include: {
        creator: {
          select: { id: true, username: true, email: true }
        }
      },
      orderBy: { name: 'asc' }
    });

    res.json({
      success: true,
      data: people,
      count: people.length
    });
  } catch (error) {
    console.error('Error fetching people:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch people'
    });
  }
});

// GET /api/people/:id - Get person by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const person = await prisma.person.findUnique({
      where: { id },
      include: {
        creator: {
          select: { id: true, username: true, email: true }
        },
        assignments: {
          include: {
            chore: true,
            timezone: true
          },
          orderBy: { scheduledDate: 'desc' },
          take: 10
        }
      }
    });

    if (!person) {
      return res.status(404).json({
        success: false,
        error: 'Person not found'
      });
    }

    res.json({
      success: true,
      data: person
    });
  } catch (error) {
    console.error('Error fetching person:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch person'
    });
  }
});

export default router;
