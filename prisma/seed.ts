import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3'
import { PrismaClient } from '../src/generated/prisma/client'

const adapter = new PrismaBetterSqlite3({ url: 'file:./dev.db' })
const prisma = new PrismaClient({ adapter })

async function main() {
  console.log('Seeding database...')

  // Clean up existing data
  await prisma.order.deleteMany()
  await prisma.menuItem.deleteMany()
  await prisma.category.deleteMany()
  await prisma.restaurant.deleteMany()

  const restaurant = await prisma.restaurant.create({
    data: {
      name: 'The Coastal Kitchen',
      slug: 'coastal-kitchen',
      primaryColor: '#0D9488',
      address: '42 Ocean Drive, Malibu, CA 90265',
      phone: '(310) 555-0187',
      hours: JSON.stringify({
        monday: '7:00 AM – 9:00 PM',
        tuesday: '7:00 AM – 9:00 PM',
        wednesday: '7:00 AM – 9:00 PM',
        thursday: '7:00 AM – 9:00 PM',
        friday: '7:00 AM – 10:00 PM',
        saturday: '8:00 AM – 10:00 PM',
        sunday: '8:00 AM – 8:00 PM',
      }),
    },
  })

  console.log('Created restaurant:', restaurant.name)

  // Breakfast
  const breakfast = await prisma.category.create({
    data: {
      restaurantId: restaurant.id,
      name: 'Breakfast',
      position: 1,
    },
  })

  // Mains
  const mains = await prisma.category.create({
    data: {
      restaurantId: restaurant.id,
      name: 'Mains',
      position: 2,
    },
  })

  // Sides
  const sides = await prisma.category.create({
    data: {
      restaurantId: restaurant.id,
      name: 'Sides',
      position: 3,
    },
  })

  // Drinks
  const drinks = await prisma.category.create({
    data: {
      restaurantId: restaurant.id,
      name: 'Drinks',
      position: 4,
    },
  })

  // Breakfast items (5)
  await prisma.menuItem.createMany({
    data: [
      {
        categoryId: breakfast.id,
        name: 'Avocado Toast',
        description: 'Sourdough toast with smashed avocado, poached egg, cherry tomatoes, and everything bagel seasoning',
        price: 14.5,
        dietaryTags: JSON.stringify(['vegetarian']),
        position: 1,
      },
      {
        categoryId: breakfast.id,
        name: 'Coastal Omelette',
        description: 'Three-egg omelette with shrimp, cheddar, bell peppers, and fresh herbs',
        price: 16.0,
        dietaryTags: JSON.stringify(['gluten-free']),
        position: 2,
      },
      {
        categoryId: breakfast.id,
        name: 'Acai Bowl',
        description: 'Organic acai blend topped with granola, fresh berries, banana, honey, and coconut flakes',
        price: 13.5,
        dietaryTags: JSON.stringify(['vegan', 'gluten-free']),
        position: 3,
      },
      {
        categoryId: breakfast.id,
        name: 'Buttermilk Pancakes',
        description: 'Stack of three fluffy buttermilk pancakes with maple syrup and fresh butter',
        price: 12.0,
        dietaryTags: JSON.stringify(['vegetarian']),
        position: 4,
      },
      {
        categoryId: breakfast.id,
        name: 'Smoked Salmon Bagel',
        description: 'Everything bagel with cream cheese, wild-caught smoked salmon, red onion, capers, and dill',
        price: 17.5,
        dietaryTags: JSON.stringify([]),
        position: 5,
      },
    ],
  })

  // Mains items (5)
  await prisma.menuItem.createMany({
    data: [
      {
        categoryId: mains.id,
        name: 'Grilled Mahi-Mahi',
        description: 'Fresh mahi-mahi fillet with mango salsa, jasmine rice, and seasonal vegetables',
        price: 28.0,
        dietaryTags: JSON.stringify(['gluten-free']),
        position: 1,
      },
      {
        categoryId: mains.id,
        name: 'Lobster Roll',
        description: 'New England style lobster salad on a toasted brioche roll with butter and lemon',
        price: 34.0,
        dietaryTags: JSON.stringify([]),
        position: 2,
      },
      {
        categoryId: mains.id,
        name: 'Veggie Buddha Bowl',
        description: 'Quinoa base with roasted sweet potato, chickpeas, kale, avocado, and tahini dressing',
        price: 19.5,
        dietaryTags: JSON.stringify(['vegan', 'gluten-free']),
        position: 3,
      },
      {
        categoryId: mains.id,
        name: 'Fish Tacos',
        description: 'Three crispy fish tacos with cabbage slaw, chipotle aioli, pico de gallo, and lime',
        price: 18.5,
        dietaryTags: JSON.stringify([]),
        position: 4,
      },
      {
        categoryId: mains.id,
        name: 'Ribeye Steak',
        description: '12oz prime ribeye with herb butter, roasted garlic mashed potatoes, and asparagus',
        price: 42.0,
        dietaryTags: JSON.stringify(['gluten-free']),
        position: 5,
      },
    ],
  })

  // Sides items (4)
  await prisma.menuItem.createMany({
    data: [
      {
        categoryId: sides.id,
        name: 'Sweet Potato Fries',
        description: 'Crispy sweet potato fries seasoned with sea salt, served with chipotle dipping sauce',
        price: 7.5,
        dietaryTags: JSON.stringify(['vegan', 'gluten-free']),
        position: 1,
      },
      {
        categoryId: sides.id,
        name: 'House Salad',
        description: 'Mixed greens, cucumber, cherry tomatoes, shaved parmesan, croutons, and balsamic vinaigrette',
        price: 8.0,
        dietaryTags: JSON.stringify(['vegetarian']),
        position: 2,
      },
      {
        categoryId: sides.id,
        name: 'Garlic Bread',
        description: 'Toasted sourdough with roasted garlic butter and fresh parsley',
        price: 6.0,
        dietaryTags: JSON.stringify(['vegetarian']),
        position: 3,
      },
      {
        categoryId: sides.id,
        name: 'Clam Chowder',
        description: 'New England-style creamy clam chowder served in a sourdough bread bowl',
        price: 11.0,
        dietaryTags: JSON.stringify([]),
        position: 4,
      },
    ],
  })

  // Drinks items (3)
  await prisma.menuItem.createMany({
    data: [
      {
        categoryId: drinks.id,
        name: 'Fresh Pressed Juice',
        description: 'Daily selection of cold-pressed juices — ask your server for today\'s flavors',
        price: 7.0,
        dietaryTags: JSON.stringify(['vegan', 'gluten-free']),
        position: 1,
      },
      {
        categoryId: drinks.id,
        name: 'Coastal Lemonade',
        description: 'House-made lemonade with lavender syrup and fresh mint',
        price: 5.5,
        dietaryTags: JSON.stringify(['vegan', 'gluten-free']),
        position: 2,
      },
      {
        categoryId: drinks.id,
        name: 'Craft Cold Brew',
        description: 'Slow-steeped 24-hour cold brew over ice, served with oat milk on the side',
        price: 6.5,
        dietaryTags: JSON.stringify(['vegan', 'gluten-free']),
        position: 3,
      },
    ],
  })

  console.log('Seed complete! Created 4 categories and 17 menu items.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
