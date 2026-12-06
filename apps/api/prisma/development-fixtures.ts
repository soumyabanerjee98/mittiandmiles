import { Role } from "@prisma/client";

/**
 * Development-only identities. Emails use the reserved example.com domain.
 * There are no passwords, documents, payment credentials, or real people.
 */
export type DevelopmentRoleGrant = {
  role: Role;
  scope: string;
};

export type DevelopmentUserFixture = {
  id: string;
  email: string;
  authProvider: "development";
  password: string;
  authSubject: string;
  locale: string;
  roles: readonly DevelopmentRoleGrant[];
  traveller?: { displayName: string };
  host?: { id: string; publicName: string };
};

export const developmentUsers: readonly DevelopmentUserFixture[] = [
  {
    id: "11111111-1111-4111-8111-111111111111",
    email: "dev.traveller@example.com",
    password: "123456",
    authProvider: "development",
    authSubject: "dev-traveller",
    locale: "en",
    roles: [{ role: Role.TRAVELLER, scope: "" }],
    traveller: { displayName: "Dev Traveller" },
  },
  {
    id: "22222222-2222-4222-8222-222222222222",
    email: "dev.host@example.com",
    password: "123456",
    authProvider: "development",
    authSubject: "dev-host",
    locale: "en",
    roles: [{ role: Role.HOST, scope: "" }],
    host: {
      id: "22222222-2222-4222-8222-222222222223",
      publicName: "Dev Host",
    },
  },
  {
    id: "88888888-8888-4888-8888-888888888888",
    email: "dev.other@example.com",
    password: "123456",
    authProvider: "development",
    authSubject: "dev-other",
    locale: "en",
    roles: [{ role: Role.TRAVELLER, scope: "" }],
    traveller: { displayName: "Dev Other" },
  },
  {
    id: "33333333-3333-4333-8333-333333333333",
    email: "dev.operations@example.com",
    password: "123456",
    authProvider: "development",
    authSubject: "dev-operations",
    locale: "en",
    roles: [{ role: Role.OPERATIONS, scope: "" }],
  },
  {
    id: "66666666-6666-4666-8666-666666666666",
    email: "dev.support@example.com",
    password: "123456",
    authProvider: "development",
    authSubject: "dev-support",
    locale: "en",
    roles: [{ role: Role.SUPPORT, scope: "" }],
  },
  {
    id: "55555555-5555-4555-8555-555555555555",
    email: "dev.verification@example.com",
    password: "123456",
    authProvider: "development",
    authSubject: "dev-verification",
    locale: "en",
    roles: [{ role: Role.VERIFICATION, scope: "" }],
  },
  {
    id: "44444444-4444-4444-8444-444444444444",
    email: "dev.finance@example.com",
    password: "123456",
    authProvider: "development",
    authSubject: "dev-finance",
    locale: "en",
    roles: [{ role: Role.FINANCE, scope: "" }],
  },
  {
    id: "77777777-7777-4777-8777-777777777777",
    email: "dev.super@example.com",
    password: "123456",
    authProvider: "development",
    authSubject: "dev-super",
    locale: "en",
    roles: [{ role: Role.SUPER_ADMIN, scope: "" }],
  },
];

export function assertDevelopmentSeed(nodeEnv: string | undefined): void {
  if (nodeEnv !== "development") {
    throw new Error("Refusing to seed: NODE_ENV must be development.");
  }
}

/**
 * Development-only catalogue. Nothing here is a verified host, a published
 * listing, or evidence that a city is approved for production.
 */
export const developmentCatalogue = {
  marker: "development-only" as const,
  languages: [
    {
      code: "en",
      name: "English",
      active: true,
      createdAt: "2026-01-01T00:00:00.000Z",
    },
    {
      code: "hi",
      name: "Hindi",
      active: true,
      createdAt: "2026-01-01T00:00:01.000Z",
    },
  ],
  categories: [
    {
      slug: "dev-walk",
      name: "Dev Walk",
      active: true,
      createdAt: "2026-01-01T00:00:02.000Z",
    },
  ],
  cities: [
    {
      id: "10000000-0000-4000-8000-000000000001",
      slug: "dev-city",
      name: "Dev City",
      state: "Dev State",
      countryCode: "IN",
      timezone: "Asia/Kolkata",
      status: "ACTIVE" as const,
      createdAt: "2026-01-01T00:00:03.000Z",
    },
    {
      id: "10000000-0000-4000-8000-000000000002",
      slug: "dev-city-inactive",
      name: "Dev City Inactive",
      state: "Dev State",
      countryCode: "IN",
      timezone: "Asia/Kolkata",
      status: "INACTIVE" as const,
      createdAt: "2026-01-01T00:00:04.000Z",
    },
  ],
  experiences: [
    {
      id: "10000000-0000-4000-8000-000000000010",
      hostId: "22222222-2222-4222-8222-222222222223",
      cityId: "10000000-0000-4000-8000-000000000001",
      category: "dev-walk",
      title: "Dev Walk Draft",
      description: "Development-only draft listing.",
      durationMinutes: 120,
      basePriceMinor: 150000,
      currency: "INR",
      capacity: 4,
      listingStatus: "DRAFT" as const,
      inclusions: "Development-only notes",
      exclusions: "",
      meetingArea: "Dev meeting area",
      accessibilityNotes: "",
      safetyNotes: "",
      cancellationPolicy: "Development-only policy. No booking is offered.",
      languageCodes: ["en"],
      createdAt: "2026-01-01T00:00:05.000Z",
    },
  ],
};
