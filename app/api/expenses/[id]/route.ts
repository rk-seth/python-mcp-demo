import { NextResponse } from 'next/server'
import { validateExpenseId } from '../../../../src/server/expense-service'

export async function DELETE(_request: Request, context: any) {
  const { id } = context.params as { id: string }
  try {
    validateExpenseId(id)
    return NextResponse.json({ success: true, id })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Invalid id'
    return NextResponse.json({ success: false, message }, { status: 400 })
  }
}
