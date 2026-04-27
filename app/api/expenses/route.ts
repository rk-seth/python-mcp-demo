import { NextRequest, NextResponse } from 'next/server'
import { validateExpensePayload } from '../../../src/server/expense-service'

export async function GET() {
  return NextResponse.json({
    success: true,
    message:
      'Expense route handler is available. Client persistence uses localStorage.',
  })
}

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json()
    const expense = validateExpensePayload(payload)
    return NextResponse.json({ success: true, expense })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Invalid expense payload'
    return NextResponse.json({ success: false, message }, { status: 400 })
  }
}
