const FIRST_NAMES = [
  'Aarav', 'Maya', 'Daniel', 'Chloe', 'Liam', 'Sophia', 'Noah', 'Elena',
  'Ethan', 'Priya', 'Lucas', 'Olivia', 'Mateo', 'Hannah', 'Owen', 'Nora',
];
const LAST_NAMES = [
  'Patel', 'Lin', 'Kim', 'Bennett', 'Garcia', 'Nguyen', 'Rostova', 'Brooks',
];
const DEPARTMENTS = ['Engineering', 'Design', 'Product', 'QA', 'Operations'];
const STATUSES = ['Active', 'Active', 'Active', 'On Leave', 'Remote'];

export const EMPLOYEES = Array.from({ length: 32 }, (_, idx) => {
  const num = idx + 1;
  const first = FIRST_NAMES[idx % FIRST_NAMES.length];
  const last = LAST_NAMES[Math.floor(idx / 2) % LAST_NAMES.length];
  return {
    id: `EMP-${String(num).padStart(3, '0')}`,
    name: `${first} ${last}`,
    department: DEPARTMENTS[idx % DEPARTMENTS.length],
    level: idx % 3 === 0 ? 'Senior' : idx % 3 === 1 ? 'Mid' : 'Junior',
    status: STATUSES[idx % STATUSES.length],
    salary: 68000 + (idx % 9) * 7500,
  };
});
