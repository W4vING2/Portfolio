import { projects } from '@/entities/project/data'
import { NextResponse } from 'next/server'

export async function GET() {
	return NextResponse.json({ projects })
}
