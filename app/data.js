// HomeLedger sample data: the Alvarez household, November 2026.
// Every figure is realistic sample data for a family of four. Nothing here
// is fetched from anywhere: the site ships its own content in this file.

export const HOUSEHOLD = {
  name: 'The Alvarez Family',
  members: [
    { name: 'Maya Alvarez', role: 'Mum · teacher', income: 3900 },
    { name: 'Daniel Alvarez', role: 'Dad · electrician', income: 2750 },
    { name: 'Sofia Alvarez', role: 'Daughter · 9' },
    { name: 'Leo Alvarez', role: 'Son · 6' },
  ],
  payday: 1,
  currency: '$',
};

// Budget categories: planned amount for the month, a colour for charts and
// a short note the household actually uses when deciding.
export const CATEGORIES = [
  { id: 'housing', label: 'Housing', planned: 1850, color: '#2f6f6a', note: 'Mortgage + home insurance' },
  { id: 'groceries', label: 'Groceries', planned: 720, color: '#7a9a3f', note: 'Weekly shop, market on Saturdays' },
  { id: 'transport', label: 'Transport', planned: 420, color: '#4a7fb5', note: 'Fuel, bus passes, car service fund' },
  { id: 'utilities', label: 'Utilities', planned: 310, color: '#c98a2b', note: 'Electricity, water, internet, phones' },
  { id: 'dining', label: 'Dining out', planned: 260, color: '#b5546e', note: 'One family meal out a week' },
  { id: 'kids', label: 'Kids & school', planned: 340, color: '#6a5fb0', note: 'Lunches, clubs, school supplies' },
  { id: 'health', label: 'Health', planned: 220, color: '#3f8f7a', note: 'Pharmacy, dentist, glasses fund' },
  { id: 'entertainment', label: 'Entertainment', planned: 180, color: '#a86a3f', note: 'Films, books, streaming' },
  { id: 'clothing', label: 'Clothing', planned: 150, color: '#7d6b8f', note: 'Seasonal clothes for the kids' },
  { id: 'personal', label: 'Personal', planned: 250, color: '#8a7d5c', note: 'Haircuts, gifts, pocket money' },
  { id: 'pets', label: 'Pets', planned: 90, color: '#5c7a52', note: 'Biscuit the dog: food + vet fund' },
  { id: 'savings', label: 'Savings', planned: 900, color: '#2f6f6a', note: 'Moved to savings on payday' },
];

export const INCOME = [
  { id: 'inc-1', source: "Maya's salary", amount: 3900, day: 1, note: 'Paid monthly, 1st of the month' },
  { id: 'inc-2', source: "Daniel's salary", amount: 2750, day: 1, note: 'Paid monthly, 1st of the month' },
  { id: 'inc-3', source: 'Weekend call-outs', amount: 200, day: 15, note: "Daniel's extra electrical jobs" },
];

// Transactions for the current month. `month` is YYYY-MM so the month
// switcher can show October too. Amounts are spending (positive numbers).
export const TRANSACTIONS = [
  // November 2026
  { id: 't-1101', month: '2026-11', date: '2026-11-01', merchant: 'GreenBank Mortgage', category: 'housing', amount: 1850.00, note: 'Monthly mortgage payment' },
  { id: 't-1101s', month: '2026-11', date: '2026-11-01', merchant: 'Transfer to Emergency Fund', category: 'savings', amount: 900.00, note: 'Payday savings, moved on the 1st' },
  { id: 't-1102', month: '2026-11', date: '2026-11-01', merchant: 'FreshMart Supermarket', category: 'groceries', amount: 148.20, note: 'Weekly shop: fruit, veg, pantry' },
  { id: 't-1103', month: '2026-11', date: '2026-11-02', merchant: 'City Fuel Station', category: 'transport', amount: 52.40, note: 'Full tank, family car' },
  { id: 't-1104', month: '2026-11', date: '2026-11-03', merchant: 'Sunrise Bakery', category: 'dining', amount: 24.50, note: 'Breakfast out with the kids' },
  { id: 't-1105', month: '2026-11', date: '2026-11-04', merchant: 'BrightSmile Dentist', category: 'health', amount: 85.00, note: "Sofia's check-up" },
  { id: 't-1106', month: '2026-11', date: '2026-11-05', merchant: 'StreamBox', category: 'entertainment', amount: 15.99, note: 'Monthly streaming' },
  { id: 't-1107', month: '2026-11', date: '2026-11-06', merchant: 'Paws & Claws Pet Store', category: 'pets', amount: 38.75, note: 'Dog food + treats for Biscuit' },
  { id: 't-1108', month: '2026-11', date: '2026-11-07', merchant: 'FreshMart Supermarket', category: 'groceries', amount: 132.60, note: 'Weekly shop + school lunch items' },
  { id: 't-1109', month: '2026-11', date: '2026-11-08', merchant: 'Little Chefs Pizzeria', category: 'dining', amount: 46.80, note: 'Saturday family pizza night' },
  { id: 't-1110', month: '2026-11', date: '2026-11-09', merchant: 'Metro Bus Pass', category: 'transport', amount: 64.00, note: "Maya's monthly bus pass" },
  { id: 't-1111', month: '2026-11', date: '2026-11-10', merchant: 'Pharmacy Plus', category: 'health', amount: 27.30, note: 'Vitamins + cold medicine' },
  { id: 't-1112', month: '2026-11', date: '2026-11-11', merchant: 'Kids Corner Toys', category: 'kids', amount: 42.00, note: "Leo's birthday present fund" },
  { id: 't-1113', month: '2026-11', date: '2026-11-12', merchant: 'PowerGrid Electric', category: 'utilities', amount: 141.85, note: 'October electricity bill' },
  { id: 't-1114', month: '2026-11', date: '2026-11-13', merchant: 'FreshMart Supermarket', category: 'groceries', amount: 118.45, note: 'Weekly shop' },
  { id: 't-1115', month: '2026-11', date: '2026-11-14', merchant: 'Cinema City', category: 'entertainment', amount: 38.00, note: 'Family film, Saturday matinee' },
  { id: 't-1116', month: '2026-11', date: '2026-11-15', merchant: 'City Fuel Station', category: 'transport', amount: 48.90, note: 'Fuel top-up' },
  { id: 't-1117', month: '2026-11', date: '2026-11-16', merchant: 'School Lunch Program', category: 'kids', amount: 86.00, note: 'November school lunches, both kids' },
  { id: 't-1118', month: '2026-11', date: '2026-11-17', merchant: 'Hairdresser Rosa', category: 'personal', amount: 54.00, note: "Maya's haircut" },
  { id: 't-1119', month: '2026-11', date: '2026-11-18', merchant: 'FreshMart Supermarket', category: 'groceries', amount: 141.30, note: 'Weekly shop + baking supplies' },
  { id: 't-1120', month: '2026-11', date: '2026-11-19', merchant: 'NetLink Internet', category: 'utilities', amount: 79.00, note: 'Monthly broadband' },
  { id: 't-1121', month: '2026-11', date: '2026-11-20', merchant: 'Golden Wok Restaurant', category: 'dining', amount: 58.40, note: 'Friday dinner out' },
  { id: 't-1122', month: '2026-11', date: '2026-11-21', merchant: 'Shoe Palace', category: 'clothing', amount: 67.50, note: 'Winter boots for Sofia' },
  { id: 't-1123', month: '2026-11', date: '2026-11-22', merchant: 'City Fuel Station', category: 'transport', amount: 44.75, note: 'Fuel top-up' },
  { id: 't-1124', month: '2026-11', date: '2026-11-23', merchant: 'FreshMart Supermarket', category: 'groceries', amount: 126.90, note: 'Weekly shop' },
  { id: 't-1125', month: '2026-11', date: '2026-11-24', merchant: 'Book Nook', category: 'entertainment', amount: 32.40, note: 'Two bedtime story books' },
  { id: 't-1126', month: '2026-11', date: '2026-11-25', merchant: 'VetCare Clinic', category: 'pets', amount: 45.00, note: "Biscuit's annual vaccination" },
  // October 2026
  { id: 't-1001', month: '2026-10', date: '2026-10-01', merchant: 'GreenBank Mortgage', category: 'housing', amount: 1850.00, note: 'Monthly mortgage payment' },
  { id: 't-1001s', month: '2026-10', date: '2026-10-01', merchant: 'Transfer to Emergency Fund', category: 'savings', amount: 900.00, note: 'Payday savings, moved on the 1st' },
  { id: 't-1002', month: '2026-10', date: '2026-10-02', merchant: 'FreshMart Supermarket', category: 'groceries', amount: 152.10, note: 'Weekly shop' },
  { id: 't-1003', month: '2026-10', date: '2026-10-03', merchant: 'City Fuel Station', category: 'transport', amount: 55.20, note: 'Full tank, family car' },
  { id: 't-1004', month: '2026-10', date: '2026-10-05', merchant: 'PowerGrid Electric', category: 'utilities', amount: 128.40, note: 'September electricity bill' },
  { id: 't-1005', month: '2026-10', date: '2026-10-07', merchant: 'Little Chefs Pizzeria', category: 'dining', amount: 44.60, note: 'Saturday family pizza night' },
  { id: 't-1006', month: '2026-10', date: '2026-10-09', merchant: 'FreshMart Supermarket', category: 'groceries', amount: 139.85, note: 'Weekly shop' },
  { id: 't-1007', month: '2026-10', date: '2026-10-11', merchant: 'Cinema City', category: 'entertainment', amount: 41.00, note: 'Family film, Sunday matinee' },
  { id: 't-1008', month: '2026-10', date: '2026-10-13', merchant: 'School Lunch Program', category: 'kids', amount: 86.00, note: 'October school lunches, both kids' },
  { id: 't-1009', month: '2026-10', date: '2026-10-15', merchant: 'NetLink Internet', category: 'utilities', amount: 79.00, note: 'Monthly broadband' },
  { id: 't-1010', month: '2026-10', date: '2026-10-16', merchant: 'FreshMart Supermarket', category: 'groceries', amount: 147.30, note: 'Weekly shop + Halloween treats' },
  { id: 't-1011', month: '2026-10', date: '2026-10-18', merchant: 'City Fuel Station', category: 'transport', amount: 49.60, note: 'Fuel top-up' },
  { id: 't-1012', month: '2026-10', date: '2026-10-20', merchant: 'Pharmacy Plus', category: 'health', amount: 31.20, note: 'Allergy medicine for Leo' },
  { id: 't-1013', month: '2026-10', date: '2026-10-22', merchant: 'Golden Wok Restaurant', category: 'dining', amount: 52.75, note: 'Friday dinner out' },
  { id: 't-1014', month: '2026-10', date: '2026-10-24', merchant: 'FreshMart Supermarket', category: 'groceries', amount: 133.40, note: 'Weekly shop' },
  { id: 't-1015', month: '2026-10', date: '2026-10-26', merchant: 'Kids Corner Toys', category: 'kids', amount: 35.00, note: 'Craft set for Sofia' },
  { id: 't-1016', month: '2026-10', date: '2026-10-28', merchant: 'Paws & Claws Pet Store', category: 'pets', amount: 36.90, note: 'Dog food for Biscuit' },
  { id: 't-1017', month: '2026-10', date: '2026-10-30', merchant: 'City Fuel Station', category: 'transport', amount: 51.30, note: 'Fuel top-up' },
  { id: 't-1018', month: '2026-10', date: '2026-10-31', merchant: 'FreshMart Supermarket', category: 'groceries', amount: 128.60, note: 'Weekly shop' },
];

// Recurring bills: due day of month, amount, category, paid state for November.
export const BILLS = [
  { id: 'b-1', name: 'Mortgage — GreenBank', category: 'housing', amount: 1850.00, dueDay: 1, autopay: true, paid: true, note: 'Direct debit on the 1st' },
  { id: 'b-2', name: 'Electricity — PowerGrid', category: 'utilities', amount: 141.85, dueDay: 12, autopay: false, paid: true, note: 'Pay online before the 12th' },
  { id: 'b-3', name: 'Internet — NetLink', category: 'utilities', amount: 79.00, dueDay: 15, autopay: true, paid: true, note: 'Direct debit on the 15th' },
  { id: 'b-4', name: 'Water — City Water', category: 'utilities', amount: 64.20, dueDay: 18, autopay: false, paid: false, note: 'Due 18 Nov — pay this week' },
  { id: 'b-5', name: 'Car insurance', category: 'transport', amount: 132.00, dueDay: 21, autopay: true, paid: false, note: 'Direct debit on the 21st' },
  { id: 'b-6', name: 'Phones — MobilePlus', category: 'utilities', amount: 96.00, dueDay: 25, autopay: true, paid: false, note: 'Two lines, direct debit' },
  { id: 'b-7', name: 'Gym — FitLife', category: 'health', amount: 45.00, dueDay: 8, autopay: true, paid: true, note: 'Family membership' },
  { id: 'b-8', name: 'Streaming — StreamBox', category: 'entertainment', amount: 15.99, dueDay: 5, autopay: true, paid: true, note: 'Monthly streaming' },
];

// Savings goals: saved so far against a target, with a monthly contribution.
export const GOALS = [
  { id: 'g-1', name: 'Emergency fund', saved: 4200, target: 6000, monthly: 300, note: 'Three months of essential bills' },
  { id: 'g-2', name: 'Family holiday', saved: 1150, target: 2500, monthly: 250, note: 'Seaside trip next summer' },
  { id: 'g-3', name: 'New family car', saved: 3800, target: 12000, monthly: 350, note: 'Replace the old hatchback in 2028' },
  { id: 'g-4', name: 'Home renovation', saved: 650, target: 3000, monthly: 100, note: 'New kitchen worktop + paint' },
];

// Monthly totals for the six-month trend chart (spending, excluding savings
// transfers, so the trend shows what the household actually spent).
export const MONTHLY_TOTALS = [
  { month: '2026-06', label: 'Jun', spent: 3410, income: 6850 },
  { month: '2026-07', label: 'Jul', spent: 3580, income: 6850 },
  { month: '2026-08', label: 'Aug', spent: 3720, income: 6850 },
  { month: '2026-09', label: 'Sep', spent: 3390, income: 6850 },
  { month: '2026-10', label: 'Oct', spent: 3242, income: 6850 },
  { month: '2026-11', label: 'Nov', spent: 0, income: 6850 }, // Nov fills in from transactions
];

export const MONTHS = [
  { id: '2026-11', label: 'November 2026' },
  { id: '2026-10', label: 'October 2026' },
];
