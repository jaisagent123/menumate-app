import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  const restaurant = await db.restaurant.findFirst()
  if (!restaurant) return NextResponse.json([], { status: 200 })
  const categories = await db.category.findMany({
    where: { restaurantId: restaurant.id },
    orderBy: { position: 'asc' },
  })
  return NextResponse.json(categories)
}

export async function POST(req: NextRequest) {
  const { name, position } = await req.json()
  if (!name) return NextResponse.json({ error: 'Name required' }, { status: 400 })
  const restaurant = await db.restaurant.findFirst()
  if (!restaurant) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  const category = await db.category.create({
    data: { restaurantId: restaurant.id, name, position: position || 0 },
  })
  return NextResponse.json(category, { status: 201 })
}
