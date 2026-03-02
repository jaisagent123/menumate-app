import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { customerName, customerPhone, type, address, items, total } = body

  if (!customerName || !customerPhone || !items?.length) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  const restaurant = await db.restaurant.findFirst()
  if (!restaurant) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const order = await db.order.create({
    data: {
      restaurantId: restaurant.id,
      customerName,
      customerPhone,
      type: type || 'PICKUP',
      address: address || null,
      items: JSON.stringify(items),
      total,
    },
  })

  return NextResponse.json(order, { status: 201 })
}
