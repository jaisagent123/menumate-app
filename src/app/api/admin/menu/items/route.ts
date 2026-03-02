import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  const restaurant = await db.restaurant.findFirst()
  if (!restaurant) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  const categories = await db.category.findMany({
    where: { restaurantId: restaurant.id },
    include: { items: { orderBy: { position: 'asc' } } },
    orderBy: { position: 'asc' },
  })
  return NextResponse.json(categories)
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { categoryId, name, description, price, dietaryTags, available, position } = body
  if (!categoryId || !name || price === undefined) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }
  const item = await db.menuItem.create({
    data: {
      categoryId,
      name,
      description: description || null,
      price: parseFloat(price),
      dietaryTags: JSON.stringify(dietaryTags || []),
      available: available !== false,
      position: position || 0,
    },
  })
  return NextResponse.json(item, { status: 201 })
}
