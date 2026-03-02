import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const body = await req.json()
  const { name, description, price, categoryId, dietaryTags, available, position } = body
  const item = await db.menuItem.update({
    where: { id },
    data: {
      ...(name && { name }),
      ...(description !== undefined && { description }),
      ...(price !== undefined && { price: parseFloat(price) }),
      ...(categoryId && { categoryId }),
      ...(dietaryTags !== undefined && { dietaryTags: JSON.stringify(dietaryTags) }),
      ...(available !== undefined && { available }),
      ...(position !== undefined && { position }),
    },
  })
  return NextResponse.json(item)
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  await db.menuItem.delete({ where: { id } })
  return NextResponse.json({ success: true })
}
