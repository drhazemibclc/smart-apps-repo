// admin.ts (seed)
import 'dotenv/config';
import { faker } from '@faker-js/faker';
import { auth } from '@smart/auth';
import { JOBTYPE, Prisma, PrismaClient, Role } from '../generated/prisma';

const db = new PrismaClient();
async function seed() {
	console.log('Starting seed process...');
	try {
		// Clear data
		await db.$transaction([db.doctor.deleteMany(), db.user.deleteMany()]);

		// Create user via external auth
		const adminEmail = process.env['ADMIN_EMAIL'] || 'clinysmar@gmail.com';
		const adminPassword = process.env['ADMIN_PASSWORD'] || 'Health24';
		const adminName = process.env['ADMIN_NAME'] || 'Hazem Ali';
		const adminPhone = '01003497579';

		const signUp = await auth.api.signUpEmail({
			body: { email: adminEmail, password: adminPassword, name: adminName },
		});
		if (!signUp?.user?.id) throw new Error('Auth signup failed');

		const { id: adminUserId, email: adminUserEmail } = signUp.user;
		console.log(
			`Admin user created via auth: ${adminUserId} ${adminUserEmail}`
		);

		// Make the DB changes that must be atomic inside a transaction
		await db.$transaction(
			async (tx) => {
				await tx.user.update({
					where: { id: adminUserId },
					data: { role: Role.ADMIN },
				});

				await tx.doctor.create({
					data: {
						id: adminUserId,
						user: { connect: { id: adminUserId } },
						email: adminEmail,
						name: adminName,
						specialization: 'Pediatrician',
						licenseNumber: 'HAZEM12345',
						phone: adminPhone,
						address: faker.location.streetAddress(),
						department: 'Pediatrics',
						img: faker.image.avatar(),
						colorCode: faker.color.rgb(),
						availabilityStatus: 'Available',
						type: JOBTYPE.FULL,
					},
				});

				// If you want the user to end up DOCTOR, do it inside same tx
				await tx.user.update({
					where: { id: adminUserId },
					data: { role: Role.DOCTOR },
				});
			},
			{
				// Optional: raise isolation level and rely on retry-on-P2034
				isolationLevel: Prisma.TransactionIsolationLevel.Serializable,
			}
		); // Docs recommend Serializable + retry on P2034 (P2034 = conflict/deadlock) (https://www.prisma.io/docs/orm/prisma-client/queries/transactions#transaction-timing-issues)
	} catch (err) {
		console.error('Seed process failed:', err);
		process.exit(1);
	} finally {
		await db.$disconnect();
		console.log('Seed process finished.');
	}
}

seed();
