'use server'

export interface ContactPayload {
	name: string
	email: string
	message: string
}

export interface ContactResult {
	ok: boolean
	message: string
}

export async function submitContact(
	payload: ContactPayload,
): Promise<ContactResult> {
	const isValid =
		payload.name.trim().length > 1 &&
		payload.email.includes('@') &&
		payload.message.trim().length > 10

	if (!isValid) {
		return {
			ok: false,
			message: 'Please check the form fields and try again.',
		}
	}

	return {
		ok: true,
		message: 'Thanks! Your message has been received.',
	}
}
