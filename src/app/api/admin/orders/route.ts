import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  const restaurant = await db.restaurant.findFirst()
  if (!restaurant) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  const orders = await db.order.findMany({
    where: { restaurantId: restaurant.id },
    orderBy: { createdAt: 'desc' },
  })
  return NextResponse.json(orders)
}
