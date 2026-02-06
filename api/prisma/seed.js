require('dotenv').config();
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  // Clean existing data
  await prisma.event.deleteMany();
  await prisma.room.deleteMany();
  await prisma.user.deleteMany();

  console.log('Seeding database...');

  // Create users
  const user1 = await prisma.user.create({
    data: {
      name: 'John Doe',
      email: 'john.doe@coworkoholics.com',
      imageUrl: 'https://i.pravatar.cc/150?img=12',
    },
  });

  const user2 = await prisma.user.create({
    data: {
      name: 'Jane Smith',
      email: 'jane.smith@coworkoholics.com',
      imageUrl: 'https://i.pravatar.cc/150?img=23',
    },
  });

  const user3 = await prisma.user.create({
    data: {
      name: 'Bob Johnson',
      email: 'bob.johnson@coworkoholics.com',
      imageUrl: 'https://i.pravatar.cc/150?img=33',
    },
  });

  console.log('Created users:', { user1: user1.name, user2: user2.name, user3: user3.name });

  // Create rooms
  const room1 = await prisma.room.create({
    data: {
      name: 'Room01',
      capacity: 4,
      description: 'Small meeting room perfect for team huddles',
    },
  });

  const room2 = await prisma.room.create({
    data: {
      name: 'Room02',
      capacity: 6,
      description: 'Medium conference room with video equipment',
    },
  });

  const room3 = await prisma.room.create({
    data: {
      name: 'Room03',
      capacity: 8,
      description: 'Large meeting space with presentation screen',
    },
  });

  const room4 = await prisma.room.create({
    data: {
      name: 'Room04',
      capacity: 10,
      description: 'Executive boardroom with premium amenities',
    },
  });

  const room5 = await prisma.room.create({
    data: {
      name: 'Room05',
      capacity: 12,
      description: 'Conference hall for large presentations',
    },
  });

  const room6 = await prisma.room.create({
    data: {
      name: 'Room06',
      capacity: 20,
      description: 'Main event space for workshops and seminars',
    },
  });

  console.log('Created rooms:', { 
    room1: room1.name, 
    room2: room2.name, 
    room3: room3.name,
    room4: room4.name,
    room5: room5.name,
    room6: room6.name
  });

  // Create sample events
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const nextWeek = new Date(now);
  nextWeek.setDate(nextWeek.getDate() + 7);

  await prisma.event.create({
    data: {
      title: 'Team Standup',
      start: new Date(now.setHours(9, 0, 0, 0)),
      end: new Date(now.setHours(9, 30, 0, 0)),
      room: 'Room01',
      roomId: room1.id,
      userId: user1.id,
      zoom: 'https://zoom.us/j/123456789',
    },
  });

  await prisma.event.create({
    data: {
      title: 'Client Presentation',
      start: new Date(tomorrow.setHours(14, 0, 0, 0)),
      end: new Date(tomorrow.setHours(15, 30, 0, 0)),
      room: 'Room04',
      roomId: room4.id,
      userId: user2.id,
      zoom: 'https://zoom.us/j/987654321',
    },
  });

  await prisma.event.create({
    data: {
      title: 'Development Sprint Planning',
      start: new Date(nextWeek.setHours(10, 0, 0, 0)),
      end: new Date(nextWeek.setHours(12, 0, 0, 0)),
      room: 'Room03',
      roomId: room3.id,
      userId: user3.id,
    },
  });

  await prisma.event.create({
    data: {
      title: 'Workshop: Agile Methodologies',
      start: new Date(nextWeek.setHours(15, 0, 0, 0)),
      end: new Date(nextWeek.setHours(17, 0, 0, 0)),
      room: 'Room06',
      roomId: room6.id,
      userId: user1.id,
    },
  });

  console.log('Created sample events');
  console.log('✅ Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
