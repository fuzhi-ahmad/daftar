const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seeding...')

  // Create categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: 'programming' },
      update: {},
      create: {
        name: 'Programming',
        slug: 'programming',
        description: 'Learn programming languages and frameworks',
        icon: '💻'
      }
    }),
    prisma.category.upsert({
      where: { slug: 'design' },
      update: {},
      create: {
        name: 'Design',
        slug: 'design',
        description: 'UI/UX Design and graphic design courses',
        icon: '🎨'
      }
    }),
    prisma.category.upsert({
      where: { slug: 'data-science' },
      update: {},
      create: {
        name: 'Data Science',
        slug: 'data-science',
        description: 'Data analysis, machine learning, and AI',
        icon: '📊'
      }
    }),
    prisma.category.upsert({
      where: { slug: 'business' },
      update: {},
      create: {
        name: 'Business',
        slug: 'business',
        description: 'Business skills and entrepreneurship',
        icon: '💼'
      }
    })
  ])

  console.log('✅ Categories created')

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 12)
  
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@myskill-clone.com' },
    update: {},
    create: {
      name: 'Admin User',
      email: 'admin@myskill-clone.com',
      password: hashedPassword,
      role: 'ADMIN',
      isEmailVerified: true
    }
  })

  console.log('✅ Admin user created')

  // Create mentor user
  const mentorUser = await prisma.user.upsert({
    where: { email: 'mentor@myskill-clone.com' },
    update: {},
    create: {
      name: 'John Mentor',
      email: 'mentor@myskill-clone.com',
      password: hashedPassword,
      role: 'MENTOR',
      isEmailVerified: true,
      bio: 'Experienced software engineer with 10+ years in the industry'
    }
  })

  console.log('✅ Mentor user created')

  // Create sample course
  const sampleCourse = await prisma.course.create({
    data: {
      title: 'Complete React Development Course',
      slug: 'complete-react-development',
      description: 'Learn React from basics to advanced concepts with real-world projects',
      price: 299000,
      level: 'BEGINNER',
      status: 'PUBLISHED',
      duration: 2400, // 40 hours
      instructorId: mentorUser.id,
      categoryId: categories[0].id, // Programming
      modules: {
        create: [
          {
            title: 'React Fundamentals',
            description: 'Learn the basics of React',
            order: 1,
            lessons: {
              create: [
                {
                  title: 'Introduction to React',
                  description: 'What is React and why use it?',
                  content: 'React is a JavaScript library for building user interfaces...',
                  duration: 1800, // 30 minutes
                  order: 1,
                  isFree: true
                },
                {
                  title: 'JSX and Components',
                  description: 'Understanding JSX syntax and creating components',
                  content: 'JSX allows you to write HTML-like syntax in JavaScript...',
                  duration: 2400, // 40 minutes
                  order: 2
                }
              ]
            }
          },
          {
            title: 'State and Props',
            description: 'Managing state and passing data with props',
            order: 2,
            lessons: {
              create: [
                {
                  title: 'Understanding State',
                  description: 'How to manage component state',
                  content: 'State is a way to store and manage data in React components...',
                  duration: 2100, // 35 minutes
                  order: 1
                },
                {
                  title: 'Props and Data Flow',
                  description: 'Passing data between components',
                  content: 'Props are a way to pass data from parent to child components...',
                  duration: 1800, // 30 minutes
                  order: 2
                }
              ]
            }
          }
        ]
      }
    }
  })

  console.log('✅ Sample course created')

  // Create sample bootcamp
  const sampleBootcamp = await prisma.bootcamp.create({
    data: {
      title: 'Full-Stack Web Development Bootcamp',
      slug: 'fullstack-web-development-bootcamp',
      description: 'Intensive 12-week bootcamp to become a full-stack web developer',
      price: 2500000,
      startDate: new Date('2024-02-01'),
      endDate: new Date('2024-04-26'),
      maxParticipants: 30,
      currentParticipants: 0,
      status: 'PUBLISHED',
      syllabus: JSON.stringify([
        'HTML & CSS Fundamentals',
        'JavaScript ES6+',
        'React & Redux',
        'Node.js & Express',
        'Database Design',
        'API Development',
        'Deployment & DevOps'
      ]),
      requirements: JSON.stringify([
        'Basic computer skills',
        'Commitment to full-time study',
        'Laptop with internet connection'
      ]),
      benefits: JSON.stringify([
        'Job placement assistance',
        'Portfolio development',
        'Industry mentorship',
        'Certificate of completion'
      ]),
      instructorId: mentorUser.id,
      categoryId: categories[0].id
    }
  })

  console.log('✅ Sample bootcamp created')

  console.log('🎉 Database seeding completed!')
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })