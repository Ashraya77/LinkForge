backend/
├── src/
│   ├── config/
│   │   ├── env.ts
│   │   ├── db.ts
│   │   ├── redis.ts
│   │   └── cors.ts
│   │
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── auth.routes.ts
│   │   │   ├── auth.validation.ts
│   │   │   └── auth.types.ts
│   │   │
│   │   ├── urls/
│   │   │   ├── url.controller.ts
│   │   │   ├── url.service.ts
│   │   │   ├── url.repository.ts
│   │   │   ├── url.routes.ts
│   │   │   ├── url.validation.ts
│   │   │   └── url.types.ts
│   │   │
│   │   ├── analytics/
│   │   │   ├── analytics.controller.ts
│   │   │   ├── analytics.service.ts
│   │   │   ├── analytics.repository.ts
│   │   │   ├── analytics.routes.ts
│   │   │   ├── analytics.socket.ts
│   │   │   └── analytics.types.ts
│   │   │
│   │   └── users/
│   │       ├── user.controller.ts
│   │       ├── user.service.ts
│   │       ├── user.repository.ts
│   │       ├── user.routes.ts
│   │       └── user.types.ts
│   │
│   ├── middlewares/
│   │   ├── auth.middleware.ts
│   │   ├── error.middleware.ts
│   │   ├── rateLimit.middleware.ts
│   │   ├── validate.middleware.ts
│   │   └── requestLogger.middleware.ts
│   │
│   ├── socket/
│   │   ├── index.ts
│   │   └── events.ts
│   │
│   ├── jobs/
│   │   ├── analyticsFlush.job.ts
│   │   ├── urlExpiry.job.ts
│   │   └── cleanup.job.ts
│   │
│   ├── queues/
│   │   ├── analytics.queue.ts
│   │   └── email.queue.ts
│   │
│   ├── utils/
│   │   ├── generateShortCode.ts
│   │   ├── AppError.ts
│   │   ├── asyncHandler.ts
│   │   ├── logger.ts
│   │   └── geoIp.ts
│   │
│   ├── constants/
│   │   ├── httpStatus.ts
│   │   └── roles.ts
│   │
│   ├── types/
│   │   ├── express.d.ts
│   │   └── index.ts
│   │
│   ├── app.ts
│   ├── server.ts
│   └── routes.ts
│
├── prisma/
│   ├── schema.prisma
│   └── migrations/
│
├── tests/
│   ├── integration/
│   └── unit/
│
├── .env
├── .env.example
├── package.json
├── tsconfig.json
└── README.md