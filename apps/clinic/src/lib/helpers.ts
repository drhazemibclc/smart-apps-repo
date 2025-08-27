export const formatCurrency = (amount: number | string) => {
	const parsedAmount =
		typeof amount === 'string' ? Number.parseFloat(amount) : amount;
	return new Intl.NumberFormat('en-US', {
		style: 'currency',
		currency: 'USD',
	}).format(parsedAmount);
};

export const formatDate = (date: Date) => {
	return new Intl.DateTimeFormat('en-US', {
		year: 'numeric',
		month: 'long',
		day: 'numeric',
		hour: '2-digit',
		minute: '2-digit',
		hour12: false,
	}).format(date);
};
