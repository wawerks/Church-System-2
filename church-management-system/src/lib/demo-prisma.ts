type Row = Record<string, unknown>;

const day = 24 * 60 * 60 * 1000;
const now = new Date();
const atDay = (offset: number, hour = 10) => {
  const date = new Date(now.getTime() + offset * day);
  date.setHours(hour, 0, 0, 0);
  return date;
};

const families = [
  { id: "family-1", familyName: "Garcia Family" },
  { id: "family-2", familyName: "Santos Family" },
  { id: "family-3", familyName: "Reyes Family" },
];

const members = [
  {
    id: "member-1",
    firstName: "Juan",
    lastName: "Garcia",
    gender: "MALE",
    birthdate: new Date("1988-04-12T00:00:00.000Z"),
    contactNumber: "+1 555 0101",
    address: "18 Cedar Lane",
    familyGroupId: "family-1",
    createdAt: atDay(-35),
    updatedAt: atDay(-2),
  },
  {
    id: "member-2",
    firstName: "Maria",
    lastName: "Santos",
    gender: "FEMALE",
    birthdate: new Date("1992-09-03T00:00:00.000Z"),
    contactNumber: "+1 555 0102",
    address: "24 Oak Street",
    familyGroupId: "family-2",
    createdAt: atDay(-28),
    updatedAt: atDay(-4),
  },
  {
    id: "member-3",
    firstName: "Pedro",
    lastName: "Reyes",
    gender: "MALE",
    birthdate: new Date("1979-01-21T00:00:00.000Z"),
    contactNumber: "+1 555 0103",
    address: "6 Maple Avenue",
    familyGroupId: "family-3",
    createdAt: atDay(-23),
    updatedAt: atDay(-1),
  },
  {
    id: "member-4",
    firstName: "Ana",
    lastName: "Garcia",
    gender: "FEMALE",
    birthdate: new Date("2001-06-15T00:00:00.000Z"),
    contactNumber: "+1 555 0104",
    address: "18 Cedar Lane",
    familyGroupId: "family-1",
    createdAt: atDay(-18),
    updatedAt: atDay(-3),
  },
  {
    id: "member-5",
    firstName: "David",
    lastName: "Cruz",
    gender: "MALE",
    birthdate: new Date("1985-11-07T00:00:00.000Z"),
    contactNumber: "+1 555 0105",
    address: "91 Hill Road",
    familyGroupId: null,
    createdAt: atDay(-12),
    updatedAt: atDay(-5),
  },
];

const events = [
  {
    id: "event-1",
    title: "Sunday Worship Service",
    description: "Weekly worship and fellowship.",
    date: atDay(0, 9),
    createdAt: atDay(-20),
    updatedAt: atDay(-1),
  },
  {
    id: "event-2",
    title: "Midweek Prayer Gathering",
    description: "An evening of prayer and encouragement.",
    date: atDay(-4, 18),
    createdAt: atDay(-25),
    updatedAt: atDay(-4),
  },
  {
    id: "event-3",
    title: "Community Outreach",
    description: "Serving neighbors together.",
    date: atDay(-10, 11),
    createdAt: atDay(-30),
    updatedAt: atDay(-10),
  },
  {
    id: "event-4",
    title: "Sunday Worship Service",
    description: "Weekly worship and fellowship.",
    date: atDay(7, 9),
    createdAt: atDay(-5),
    updatedAt: atDay(-2),
  },
];

const demoUser = {
  id: "demo-user",
  name: "Demo Viewer",
  email: "demo@example.org",
  role: "PASTOR",
  phoneNumber: null,
  address: null,
  birthdate: null,
  passwordHash: "",
  createdAt: atDay(-100),
  updatedAt: atDay(-1),
};

const records: Record<string, Row[]> = {
  user: [demoUser],
  familyGroup: families,
  member: members,
  event: events,
  attendance: [
    ...members.slice(0, 4).map((member, index) => ({
      id: `attendance-today-${index + 1}`,
      memberId: member.id,
      eventId: "event-1",
      date: events[0].date,
      status: index === 3 ? "ABSENT" : "PRESENT",
      createdAt: atDay(0),
      updatedAt: atDay(0),
    })),
    ...members.slice(0, 3).map((member, index) => ({
      id: `attendance-prayer-${index + 1}`,
      memberId: member.id,
      eventId: "event-2",
      date: events[1].date,
      status: index === 2 ? "ABSENT" : "PRESENT",
      createdAt: events[1].date,
      updatedAt: events[1].date,
    })),
    ...members.slice(1, 5).map((member, index) => ({
      id: `attendance-outreach-${index + 1}`,
      memberId: member.id,
      eventId: "event-3",
      date: events[2].date,
      status: index === 3 ? "ABSENT" : "PRESENT",
      createdAt: events[2].date,
      updatedAt: events[2].date,
    })),
  ],
  donation: [
    { id: "donation-1", memberId: "member-1", amount: 150, type: "DONATION", date: atDay(0), isDeleted: false, voidReason: null, voidedAt: null, voidedBy: null, createdAt: atDay(0), updatedAt: atDay(0) },
    { id: "donation-2", memberId: "member-2", amount: 75, type: "OTHERS", date: atDay(-3), isDeleted: false, voidReason: null, voidedAt: null, voidedBy: null, createdAt: atDay(-3), updatedAt: atDay(-3) },
    { id: "donation-3", memberId: "member-3", amount: 250, type: "DONATION", date: atDay(-9), isDeleted: false, voidReason: null, voidedAt: null, voidedBy: null, createdAt: atDay(-9), updatedAt: atDay(-9) },
    { id: "donation-4", memberId: "member-4", amount: 100, type: "DONATION", date: atDay(-15), isDeleted: false, voidReason: null, voidedAt: null, voidedBy: null, createdAt: atDay(-15), updatedAt: atDay(-15) },
  ],
  serviceIncome: [
    { id: "income-1", serviceDate: atDay(0), amount: 820, isDeleted: false, voidReason: null, voidedAt: null, voidedBy: null, createdAt: atDay(0), updatedAt: atDay(0) },
    { id: "income-2", serviceDate: atDay(-7), amount: 760, isDeleted: false, voidReason: null, voidedAt: null, voidedBy: null, createdAt: atDay(-7), updatedAt: atDay(-7) },
    { id: "income-3", serviceDate: atDay(-14), amount: 910, isDeleted: false, voidReason: null, voidedAt: null, voidedBy: null, createdAt: atDay(-14), updatedAt: atDay(-14) },
  ],
  expense: [
    { id: "expense-1", type: "Church Maintenance", claimedBy: "Jordan Lee", receivedBy: "Morgan Bell", date: atDay(-1), amount: 185, isDeleted: false, voidReason: null, voidedAt: null, voidedBy: null, allocationPercentUsed: null, serviceIncomeMonthTotalUsed: null, createdAt: atDay(-1), updatedAt: atDay(-1) },
    { id: "expense-2", type: "Youth Fellowship", claimedBy: "Taylor Reed", receivedBy: "Morgan Bell", date: atDay(-5), amount: 240, isDeleted: false, voidReason: null, voidedAt: null, voidedBy: null, allocationPercentUsed: null, serviceIncomeMonthTotalUsed: null, createdAt: atDay(-5), updatedAt: atDay(-5) },
    { id: "expense-3", type: "Electricity", claimedBy: "Jordan Lee", receivedBy: "Casey Gray", date: atDay(-12), amount: 130, isDeleted: false, voidReason: null, voidedAt: null, voidedBy: null, allocationPercentUsed: null, serviceIncomeMonthTotalUsed: null, createdAt: atDay(-12), updatedAt: atDay(-12) },
  ],
  expenseType: [
    { id: "expense-type-1", name: "Church Maintenance", allocationPercent: 3, isAllocatedFromServiceIncome: true, createdAt: atDay(-100), updatedAt: atDay(-10) },
    { id: "expense-type-2", name: "Youth Fellowship", allocationPercent: 3, isAllocatedFromServiceIncome: true, createdAt: atDay(-100), updatedAt: atDay(-10) },
    { id: "expense-type-3", name: "Electricity", allocationPercent: 2.5, isAllocatedFromServiceIncome: true, createdAt: atDay(-100), updatedAt: atDay(-10) },
  ],
  voidRequest: [],
  actionLog: [],
};

const relationModels: Record<string, Record<string, string | { model: string; many: true }>> = {
  member: {
    familyGroup: "familyGroup",
    attendance: { model: "attendance", many: true },
    donations: { model: "donation", many: true },
  },
  familyGroup: { members: { model: "member", many: true } },
  event: { attendance: { model: "attendance", many: true } },
  attendance: { member: "member", event: "event" },
  donation: { member: "member" },
};

function valueAt(row: Row, key: string): unknown {
  return key.split(".").reduce<unknown>((value, part) => {
    if (!value || typeof value !== "object") return undefined;
    return (value as Row)[part];
  }, row);
}

function compare(actual: unknown, condition: unknown): boolean {
  if (condition === null || typeof condition !== "object" || condition instanceof Date) {
    return actual instanceof Date && condition instanceof Date
      ? actual.getTime() === condition.getTime()
      : actual === condition;
  }

  const expected = condition as Record<string, unknown>;
  if ("equals" in expected && !compare(actual, expected.equals)) return false;
  if ("in" in expected && !(expected.in as unknown[]).includes(actual)) return false;
  if ("notIn" in expected && (expected.notIn as unknown[]).includes(actual)) return false;
  if ("not" in expected && compare(actual, expected.not)) return false;
  if ("contains" in expected) {
    const text = String(actual ?? "");
    const query = String(expected.contains ?? "");
    if (
      expected.mode === "insensitive"
        ? !text.toLocaleLowerCase().includes(query.toLocaleLowerCase())
        : !text.includes(query)
    ) return false;
  }
  if ("startsWith" in expected && !String(actual ?? "").startsWith(String(expected.startsWith))) return false;
  if ("endsWith" in expected && !String(actual ?? "").endsWith(String(expected.endsWith))) return false;
  for (const [operator, passes] of [
    ["gt", (a: number, b: number) => a > b],
    ["gte", (a: number, b: number) => a >= b],
    ["lt", (a: number, b: number) => a < b],
    ["lte", (a: number, b: number) => a <= b],
  ] as const) {
    if (operator in expected) {
      const actualNumber = actual instanceof Date ? actual.getTime() : Number(actual);
      const expectedValue = expected[operator];
      const expectedNumber = expectedValue instanceof Date ? expectedValue.getTime() : Number(expectedValue);
      if (!passes(actualNumber, expectedNumber)) return false;
    }
  }
  return true;
}

function matches(row: Row, where?: Row): boolean {
  if (!where) return true;
  for (const [key, condition] of Object.entries(where)) {
    if (key === "AND") {
      const conditions = Array.isArray(condition) ? condition : [condition];
      if (!conditions.every((entry) => matches(row, entry as Row))) return false;
    } else if (key === "OR") {
      const conditions = Array.isArray(condition) ? condition : [condition];
      if (!conditions.some((entry) => matches(row, entry as Row))) return false;
    } else if (key === "NOT") {
      const conditions = Array.isArray(condition) ? condition : [condition];
      if (conditions.some((entry) => matches(row, entry as Row))) return false;
    } else if (!compare(valueAt(row, key), condition)) {
      return false;
    }
  }
  return true;
}

function sortRows(rows: Row[], orderBy?: Row | Row[]) {
  const sortFields = Array.isArray(orderBy) ? orderBy : orderBy ? [orderBy] : [];
  return [...rows].sort((a, b) => {
    for (const sortField of sortFields) {
      for (const [key, direction] of Object.entries(sortField)) {
        const left = valueAt(a, key);
        const right = valueAt(b, key);
        const leftValue = left instanceof Date ? left.getTime() : left;
        const rightValue = right instanceof Date ? right.getTime() : right;
        if (leftValue === rightValue) continue;
        const order = leftValue === undefined || leftValue === null
          ? -1
          : rightValue === undefined || rightValue === null
            ? 1
            : leftValue < rightValue ? -1 : 1;
        return direction === "desc" ? -order : order;
      }
    }
    return 0;
  });
}

function project(model: string, row: Row, args: Row = {}): Row {
  const selected = args.select as Row | undefined;
  const include = args.include as Row | undefined;
  const result: Row = selected
    ? Object.fromEntries(
        Object.entries(selected)
          .filter(([, enabled]) => enabled === true)
          .map(([key]) => [key, row[key]]),
      )
    : { ...row };

  const requested = selected ?? include;
  if (!requested) return result;
  for (const [name, option] of Object.entries(requested)) {
    if (!option || !(name in (relationModels[model] ?? {}))) continue;
    const relationArgs = option === true ? {} : option as Row;
    const relation = relationModels[model][name];
    if (typeof relation === "string") {
      const related = (records[relation] ?? []).find((item) => item.id === row[`${name}Id`]);
      result[name] = related ? project(relation, related, relationArgs) : null;
      continue;
    }
    const relatedRows = (records[relation.model] ?? []).filter((item) => item[`${model}Id`] === row.id);
    result[name] = queryRows(relation.model, relatedRows, relationArgs);
  }
  return result;
}

function queryRows(model: string, source: Row[], args: Row = {}): Row[] {
  const where = args.where as Row | undefined;
  let rows = sortRows(source.filter((row) => matches(row, where)), args.orderBy as Row | Row[] | undefined);
  const skip = Number(args.skip ?? 0);
  const take = args.take === undefined ? undefined : Number(args.take);
  rows = rows.slice(skip, take === undefined ? undefined : skip + take);
  return rows.map((row) => project(model, row, args));
}

function aggregate(model: string, rows: Row[], args: Row): Row {
  const result: Row = {};
  for (const operation of ["_sum", "_avg", "_min", "_max"] as const) {
    const fields = args[operation] as Row | undefined;
    if (!fields) continue;
    const values: Row = {};
    for (const field of Object.keys(fields)) {
      const numbers = rows.map((row) => Number(row[field])).filter(Number.isFinite);
      if (operation === "_sum") values[field] = numbers.reduce((sum, value) => sum + value, 0);
      if (operation === "_avg") values[field] = numbers.length ? numbers.reduce((sum, value) => sum + value, 0) / numbers.length : null;
      if (operation === "_min") values[field] = numbers.length ? Math.min(...numbers) : null;
      if (operation === "_max") values[field] = numbers.length ? Math.max(...numbers) : null;
    }
    result[operation] = values;
  }
  if (args._count) {
    result._count = args._count === true
      ? rows.length
      : Object.fromEntries(Object.keys(args._count as Row).map((field) => [
          field,
          field === "_all"
            ? rows.length
            : rows.filter((row) => row[field] !== null && row[field] !== undefined).length,
        ]));
  }
  return result;
}

const readMethods = new Set(["findMany", "findFirst", "findFirstOrThrow", "findUnique", "findUniqueOrThrow", "count", "aggregate", "groupBy"]);
const writeMethods = new Set(["create", "createMany", "update", "updateMany", "upsert", "delete", "deleteMany"]);

function delegate(model: string) {
  return new Proxy({}, {
    get(_target, method: string) {
      if (readMethods.has(method)) {
        return async (args: Row = {}) => {
          const source = records[model] ?? [];
          const filtered = source.filter((row) => matches(row, args.where as Row | undefined));
          if (method === "count") return filtered.length;
          if (method === "aggregate") return aggregate(model, filtered, args);
          if (method === "groupBy") return [];
          const result = queryRows(model, source, args);
          if (method === "findMany") return result;
          const first = result[0] ?? null;
          if (!first && method.endsWith("OrThrow")) {
            throw new Error(`Demo record not found for ${model}.${method}.`);
          }
          return first;
        };
      }
      if (writeMethods.has(method)) {
        return async () => {
          throw new Error("Demo mode is read-only. No changes were saved.");
        };
      }
      return undefined;
    },
  });
}

export function createDemoPrisma() {
  return new Proxy({}, {
    get(_target, property: string) {
      if (property.startsWith("$")) {
        if (property === "$connect" || property === "$disconnect") return async () => {};
        if (property === "$transaction") {
          return async (operations: unknown) => {
            if (typeof operations === "function") return operations(createDemoPrisma());
            if (Array.isArray(operations)) return Promise.all(operations);
            throw new Error("Unsupported transaction in demo mode.");
          };
        }
        return undefined;
      }
      return delegate(property);
    },
  });
}
