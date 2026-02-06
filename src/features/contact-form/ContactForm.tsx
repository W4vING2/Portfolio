'use client'

import {
	submitContact,
	type ContactPayload,
	type ContactResult,
} from '@/app/actions/contact'
import { cn } from '@/shared/lib/cn'
import { m } from 'framer-motion'
import { useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'

const fieldStyles =
	'w-full rounded-2xl border border-white/30 bg-white/40 px-4 py-3 text-sm text-foreground outline-none backdrop-blur transition placeholder:text-muted/70 focus:border-brand-400 focus:ring-2 focus:ring-brand-400/40 dark:border-white/10 dark:bg-white/5'

export default function ContactForm() {
	const [isPending, startTransition] = useTransition()
	const [status, setStatus] = useState<ContactResult | null>(null)
	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
	} = useForm<ContactPayload>({
		defaultValues: { name: '', email: '', message: '' },
	})

	const onSubmit = (data: ContactPayload) => {
		setStatus(null)
		startTransition(async () => {
			const result = await submitContact(data)
			setStatus(result)
			if (result.ok) {
				reset()
			}
		})
	}

	return (
		<form onSubmit={handleSubmit(onSubmit)} className='grid gap-5' noValidate>
			<label className='grid gap-2 text-sm'>
				<span className='text-foreground/80'>Name</span>
				<input
					{...register('name', { required: 'Your name is required.' })}
					className={cn(fieldStyles, errors.name && 'border-rose-400')}
					placeholder='Enter your name'
				/>
				{errors.name && (
					<span className='text-xs text-rose-500'>{errors.name.message}</span>
				)}
			</label>
			<label className='grid gap-2 text-sm'>
				<span className='text-foreground/80'>Email</span>
				<input
					type='email'
					{...register('email', {
						required: 'Email is required.',
						pattern: {
							value: /\S+@\S+\.\S+/,
							message: 'Please enter a valid email.',
						},
					})}
					className={cn(fieldStyles, errors.email && 'border-rose-400')}
					placeholder='you@email.com'
				/>
				{errors.email && (
					<span className='text-xs text-rose-500'>{errors.email.message}</span>
				)}
			</label>
			<label className='grid gap-2 text-sm'>
				<span className='text-foreground/80'>Message</span>
				<textarea
					rows={5}
					{...register('message', {
						required: 'Message is required.',
						minLength: { value: 12, message: 'Minimum 12 characters.' },
					})}
					className={cn(fieldStyles, errors.message && 'border-rose-400')}
					placeholder='Tell me about your project'
				/>
				{errors.message && (
					<span className='text-xs text-rose-500'>
						{errors.message.message}
					</span>
				)}
			</label>

			<m.button
				type='submit'
				whileTap={{ scale: 0.98 }}
				className='inline-flex items-center justify-center gap-3 rounded-2xl bg-brand-500 px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-brand-600'
				disabled={isPending}
			>
				{isPending ? (
					<span className='flex items-center gap-2'>
						<span className='h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white' />
						Sending...
					</span>
				) : (
					'Send message'
				)}
			</m.button>

			{status && !isPending && (
				<m.p
					initial={{ opacity: 0, y: 8 }}
					animate={{ opacity: 1, y: 0 }}
					className={
						status.ok ? 'text-sm text-emerald-500' : 'text-sm text-rose-500'
					}
				>
					{status.message}
				</m.p>
			)}
		</form>
	)
}
