const MAGIC_NUMBER_1 = 10;
const MAGIC_NUMBER_2 = 200;
const MAGIC_NUMBER_3 = 500;

import type { Prisma } from '@prisma/client';

import { db } from '@/server/db';

export async function getMedicalRecords({
	page,
	limit,
	search,
}: {
	page: number | string;
	limit?: number | string;
	search?: string;
}) {
	try {
		const PAGE_NUMBER = Number(page) <= 0 ? 1 : Number(page);
		const LIMIT = Number(limit) || MAGIC_NUMBER_1;

		const SKIP = (PAGE_NUMBER - 1) * LIMIT;

		const where: Prisma.MedicalRecordsWhereInput = {
			OR: [
				{
					patient: {
						firstName: { contains: search, mode: 'insensitive' },
					},
				},
				{
					patient: {
						lastName: { contains: search, mode: 'insensitive' },
					},
				},
				{ patientId: { contains: search, mode: 'insensitive' } },
			],
		};

		const [data, totalRecords] = await Promise.all([
			db.medicalRecords.findMany({
				where,
				include: {
					patient: {
						select: {
							firstName: true,
							lastName: true,
							dateOfBirth: true,
							img: true,
							colorCode: true,
							gender: true,
						},
					},

					diagnosis: {
						include: {
							doctor: {
								select: {
									name: true,
									specialization: true,
									img: true,
									colorCode: true,
								},
							},
						},
					},
					labTest: true,
				},
				skip: SKIP,
				take: LIMIT,
				orderBy: { createdAt: 'desc' },
			}),
			db.medicalRecords.count({
				where,
			}),
		]);

		const totalPages = Math.ceil(totalRecords / LIMIT);

		return {
			success: true,
			data,
			totalRecords,
			totalPages,
			currentPage: PAGE_NUMBER,
			status: MAGIC_NUMBER_2,
		};
	} catch (error) {
		console.log(error);
		return {
			success: false,
			message: 'Internal Server Error',
			status: MAGIC_NUMBER_3,
		};
	}
}
