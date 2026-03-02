import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  const restaurant = await db.restaurant.findFirst()
  if (!restaurant) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(restaurant)
}

export async function PATCH(req: NextRequest) {
  const body = await req.json()
  const { name, address, phone, primaryColor, hours } = body
  const restaurant = await db.restaurant.findFirst()
  if (!restaurant) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  const updated = await db.restaurant.update({
    where: { id: restaurant.id },
    data: {
      ...(name && { name }),
      ...(address !== undefined && { address }),
      ...(phone !== undefined && { phone }),
      ...(primaryColor && { primaryColor }),
      ...(hours !== undefined && { hours: typeof hours === 'string' ? hours : JSON.stringify(hours) }),
    },
  })
  return NextResponse.json(updated)
}
