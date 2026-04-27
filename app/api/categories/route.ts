import { NextResponse } from 'next/server'
import { getCategories } from '../../../src/server/categories'

export function GET() {
  return NextResponse.json({ categories: getCategories() })
}
