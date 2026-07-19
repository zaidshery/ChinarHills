const errors = [];

function value(name) {
  return process.env[name]?.trim() ?? "";
}

function requireValue(name) {
  if (!value(name)) errors.push(`${name} is required`);
}

function requireUrl(name, protocols) {
  const raw = value(name);
  if (!raw) {
    errors.push(`${name} is required`);
    return;
  }

  try {
    const url = new URL(raw);
    if (!protocols.includes(url.protocol)) {
      errors.push(`${name} must use ${protocols.join(" or ")}`);
    }
  } catch {
    errors.push(`${name} must be a valid URL`);
  }
}

function requirePhone(name) {
  const raw = value(name);
  const digits = raw.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) {
    errors.push(`${name} must contain 10 to 15 digits`);
  }
}

requireUrl("DATABASE_URL", ["postgres:", "postgresql:"]);

const authSecret = value("AUTH_SECRET") || value("NEXTAUTH_SECRET");
if (authSecret.length < 32) {
  errors.push("AUTH_SECRET or NEXTAUTH_SECRET must be at least 32 characters");
}

requireUrl("NEXTAUTH_URL", ["https:"]);
requireUrl("NEXT_PUBLIC_SITE_URL", ["https:"]);
requireUrl("DIGITALOCEAN_SPACES_ENDPOINT", ["https:"]);
requireValue("DIGITALOCEAN_SPACES_REGION");
requireValue("DIGITALOCEAN_SPACES_BUCKET");
requireValue("DIGITALOCEAN_SPACES_ACCESS_KEY");
requireValue("DIGITALOCEAN_SPACES_SECRET_KEY");
requireUrl("DIGITALOCEAN_SPACES_CDN_URL", ["https:"]);
requirePhone("NEXT_PUBLIC_WHATSAPP_NUMBER");
requirePhone("NEXT_PUBLIC_CONTACT_PHONE");

if (value("ADMIN_PASSWORD")) {
  errors.push("ADMIN_PASSWORD must be removed after the administrator is created");
}

if (value("RELEASE_LEGAL_CONTENT_APPROVED") !== "true") {
  errors.push("RELEASE_LEGAL_CONTENT_APPROVED must be true after legal approval");
}

if (value("RELEASE_EDGE_RATE_LIMITING_CONFIRMED") !== "true") {
  errors.push("RELEASE_EDGE_RATE_LIMITING_CONFIRMED must be true after host-level protection is configured");
}

const analyticsKeys = [
  "NEXT_PUBLIC_GA_MEASUREMENT_ID",
  "NEXT_PUBLIC_META_PIXEL_ID",
  "NEXT_PUBLIC_ANALYTICS_ID",
].filter((name) => value(name));

if (analyticsKeys.length) {
  errors.push("Analytics identifiers must remain unset until consent and privacy requirements are approved");
}

if (errors.length) {
  console.error("Production environment validation failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log("Production environment validation passed without exposing secret values.");
