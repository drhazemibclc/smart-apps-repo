import { env } from '@smart/validators/env';
import { Resend } from 'resend';

import * as email from './emails';

const resend = new Resend(env.RESEND_TOKEN);

export interface SendEmailParams {
	email: keyof typeof email;
	to: string;
	subject: string;
	text: string;
	data?: Record<string, unknown>;
}

async function sendEmail(params: SendEmailParams) {
	let reactComponent;

	switch (params.email) {
		case 'Auth':
			reactComponent = email.Auth(params as never);
			break;
		case 'Contact':
			reactComponent = email.Contact(params as never);
			break;
		case 'Invoice':
			reactComponent = email.Invoice(params as never);
			break;
		default:
			reactComponent = null; // or throw an error
	}

	if (!reactComponent) {
		throw new Error(`Email component not found for key: ${params.email}`);
	}

	const res = await resend.emails.send({
		from: 'smart@tiesen.id.vn',
		to: params.to,
		subject: params.subject,
		text: params.text,
		react: reactComponent,
	});

	if (env.NODE_ENV === 'development') console.log('Email sent:', res);
}

export { resend, sendEmail };
