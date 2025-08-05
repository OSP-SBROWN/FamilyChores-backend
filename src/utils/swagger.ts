import swaggerJsdoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Family Chores API',
      version: '1.0.0',
      description: 'API for managing family chores, timezones, people, and assignments',
      contact: {
        name: 'Family Chores Support',
        email: 'support@familychores.com'
      }
    },
    servers: [
      {
        url: 'http://localhost:4001',
        description: 'Development server'
      }
    ],
    components: {
      schemas: {
        Timezone: {
          type: 'object',
          required: ['name', 'displayOrder'],
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
              description: 'Unique identifier for the timezone'
            },
            name: {
              type: 'string',
              description: 'Name of the timezone (e.g., "Before Breakfast")',
              example: 'Before Breakfast'
            },
            description: {
              type: 'string',
              nullable: true,
              description: 'Optional description of the timezone',
              example: 'Tasks to complete before breakfast'
            },
            displayOrder: {
              type: 'integer',
              description: 'Order in which timezone should be displayed',
              example: 1
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'When the timezone was created'
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'When the timezone was last updated'
            }
          }
        },
        TimezoneInput: {
          type: 'object',
          required: ['name', 'displayOrder'],
          properties: {
            name: {
              type: 'string',
              description: 'Name of the timezone',
              example: 'Before Breakfast'
            },
            description: {
              type: 'string',
              nullable: true,
              description: 'Optional description of the timezone',
              example: 'Tasks to complete before breakfast'
            },
            displayOrder: {
              type: 'integer',
              description: 'Display order (1-based)',
              example: 1
            }
          }
        },
        Person: {
          type: 'object',
          required: ['name'],
          properties: {
            id: {
              type: 'string',
              format: 'uuid'
            },
            name: {
              type: 'string',
              example: 'Alice'
            },
            dateOfBirth: {
              type: 'string',
              format: 'date',
              nullable: true
            },
            colorCode: {
              type: 'string',
              example: '#FF6B6B'
            },
            workloadWeighting: {
              type: 'number',
              format: 'decimal',
              example: 1.0
            },
            createdAt: {
              type: 'string',
              format: 'date-time'
            },
            updatedAt: {
              type: 'string',
              format: 'date-time'
            }
          }
        },
        Chore: {
          type: 'object',
          required: ['name', 'frequency'],
          properties: {
            id: {
              type: 'string',
              format: 'uuid'
            },
            name: {
              type: 'string',
              example: 'Load Dishwasher'
            },
            description: {
              type: 'string',
              nullable: true,
              example: 'Load dirty dishes into dishwasher and start cycle'
            },
            frequency: {
              type: 'string',
              enum: ['daily', 'multiple_daily', 'weekdays_only', 'weekend', 'weekly', 'monthly', 'quarterly', 'twice_yearly', 'annually', 'ad_hoc'],
              example: 'daily'
            },
            estimatedMinutes: {
              type: 'integer',
              nullable: true,
              example: 15
            },
            createdAt: {
              type: 'string',
              format: 'date-time'
            },
            updatedAt: {
              type: 'string',
              format: 'date-time'
            }
          }
        },
        ApiResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean'
            },
            data: {
              type: 'object'
            },
            error: {
              type: 'string',
              nullable: true
            },
            count: {
              type: 'integer',
              nullable: true
            }
          }
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false
            },
            error: {
              type: 'string',
              example: 'Resource not found'
            }
          }
        }
      }
    }
  },
  apis: ['./src/routes/*.ts', './src/app.ts'] // Path to the API files
};

export const specs = swaggerJsdoc(options);
