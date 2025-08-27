const MAGIC_NUMBER_1 = 200;
const MAGIC_NUMBER_2 = 500;
const MAGIC_NUMBER_3 = 5;
const MAGIC_NUMBER_4 = 10;
const MAGIC_NUMBER_5 = 3;

import { getSession } from '@/lib/auth'; // your BetterAuth instance
import { db } from '@/server/db';
import { processAppointments } from '@/types/helper';

import { daysOfWeek } from '../';

export async function getDoctors() {
	try {
		const data = await db.doctor.findMany();

		return { success: true, data, status: MAGIC_NUMBER_1 };
	} catch (error) {
		console.log(error);
		return {
			success: false,
			message: 'Internal Server Error',
			status: MAGIC_NUMBER_2,
		};
	}
}
export async function getDoctorDashboardStats() {
	try {
		const sessiom = await getSession();
		const userId = sessiom?.user.id;
		const todayDate = new Date().getDay();
		const today = daysOfWeek[todayDate];

		const [totalPatient, totalNurses, appointments, doctors] =
			await Promise.all([
				db.patient.count(),
				db.staff.count({ where: { role: 'STAFF' } }),
				db.appointment.findMany({
					where: {
						doctorId: userId ?? 'N/A',
						appointmentDate: { lte: new Date() },
					},
					include: {
						patient: {
							select: {
								id: true,
								firstName: true,
								lastName: true,
								gender: true,
								dateOfBirth: true,
								colorCode: true,
								img: true,
							},
						},
						doctor: {
							select: {
								id: true,
								name: true,
								specialization: true,
								img: true,
								colorCode: true,
							},
						},
					},
					orderBy: { appointmentDate: 'desc' },
				}),
				db.doctor.findMany({
					where: {
						workingDays: {
							some: { day: { equals: today, mode: 'insensitive' } },
						},
					},
					select: {
						id: true,
						name: true,
						specialization: true,
						img: true,
						colorCode: true,
						workingDays: true,
					},
					take: MAGIC_NUMBER_3,
				}),
			]);

		const { appointmentCounts, monthlyData } =
			await processAppointments(appointments);

		const last5Records = appointments.slice(0, MAGIC_NUMBER_3);
		// const availableDoctors = doctors.slice(0, MAGIC_NUMBER_3);

		return {
			totalNurses,
			totalPatient,
			appointmentCounts,
			last5Records,
			availableDoctors: doctors,
			totalAppointment: appointments?.length,
			monthlyData,
		};
	} catch (error) {
		console.log(error);
		return {
			success: false,
			message: 'Internal Server Error',
			status: MAGIC_NUMBER_2,
		};
	}
}

export async function getDoctorById(id: string) {
	try {
		const [doctor, totalAppointment] = await Promise.all([
			db.doctor.findUnique({
				where: { id },
				include: {
					workingDays: true,
					appointments: {
						include: {
							patient: {
								select: {
									id: true,
									firstName: true,
									lastName: true,
									gender: true,
									img: true,
									colorCode: true,
								},
							},
							doctor: {
								select: {
									name: true,
									specialization: true,
									img: true,
									colorCode: true,
								},
							},
						},
						orderBy: { appointmentDate: 'desc' },
						take: MAGIC_NUMBER_4,
					},
				},
			}),
			db.appointment.count({
				where: { doctorId: id },
			}),
		]);

		return { data: doctor, totalAppointment };
	} catch (error) {
		console.log(error);
		return {
			success: false,
			message: 'Internal Server Error',
			status: MAGIC_NUMBER_2,
		};
	}
}

export async function getRatingById(id: string) {
	try {
		const data = await db.rating.findMany({
			where: { staffId: id },
			include: {
				patient: { select: { lastName: true, firstName: true } },
			},
		});

		const totalRatings = data?.length;
		const sumRatings = data?.reduce(
			(sum: number, el: { rating: number }) => sum + el.rating,
			0
		);

		const averageRating = totalRatings > 0 ? sumRatings / totalRatings : 0;
		const formattedRatings = (
			Math.round(averageRating * MAGIC_NUMBER_4) / MAGIC_NUMBER_4
		).toFixed(1);

		return {
			totalRatings,
			averageRating: formattedRatings,
			ratings: data,
		};
	} catch (error) {
		console.log(error);
		return {
			success: false,
			message: 'Internal Server Error',
			status: MAGIC_NUMBER_2,
		};
	}
}

export async function getAllDoctors({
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
		const LIMIT = Number(limit) || MAGIC_NUMBER_4;

		const SKIP = (PAGE_NUMBER - 1) * LIMIT;

		const [doctors, totalRecords] = await Promise.all([
			db.doctor.findMany({
				where: {
					OR: [
						{ name: { contains: search, mode: 'insensitive' } },
						{ specialization: { contains: search, mode: 'insensitive' } },
						{ email: { contains: search, mode: 'insensitive' } },
					],
				},
				include: { workingDays: true },
				skip: SKIP,
				take: LIMIT,
			}),
			db.doctor.count(),
		]);

		const totalPages = Math.ceil(totalRecords / LIMIT);

		return {
			success: true,
			data: doctors,
			totalRecords,
			totalPages,
			currentPage: PAGE_NUMBER,
			status: MAGIC_NUMBER_1,
		};
	} catch (error) {
		console.log(error);
		return {
			success: false,
			message: 'Internal Server Error',
			status: MAGIC_NUMBER_2,
		};
	}
}

export async function getAvailableDoctors() {
	try {
		const todayDate = new Date().getDay();
		const today = daysOfWeek[todayDate];

		const doctors = await db.doctor.findMany({
			where: {
				workingDays: {
					some: { day: { equals: today, mode: 'insensitive' } },
				},
				availabilityStatus: 'available',
			},
			select: {
				id: true,
				name: true,
				specialization: true,
				img: true,
				colorCode: true,
				workingDays: true,
			},
			take: MAGIC_NUMBER_5,
		});

		return { success: true, data: doctors, status: MAGIC_NUMBER_1 };
	} catch (error) {
		console.log(error);
		return {
			success: false,
			message: 'Internal Server Error',
			status: MAGIC_NUMBER_2,
		};
	}
}
