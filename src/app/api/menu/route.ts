import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  const restaurant = await db.restaurant.findFirst()
  if (!restaurant) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const categories = await db.category.findMany({
    where: { restaurantId: restaurant.id, active: true },
    include: {
      items: {
        where: { available: true },
        orderBy: { position: 'asc' },
      },
    },
    orderBy: { position: 'asc' },
  })

  return NextResponse.json({ restaurant, categories })
}
