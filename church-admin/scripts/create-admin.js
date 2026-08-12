// This script creates (or resets) your admin login in the Cloudflare D1 database.
// Run it with:  npm run create-admin -- --remote     (to set it on the live site)
//           or:  npm run create-admin                 (to set it on your local dev database)
//
// It reads ADMIN_EMAIL and ADMIN_PASSWORD from your .env file, so edit those two
// lines in .env before running this. Under the hood it hashes the password locally
// (your plain password never leaves your computer) and runs the resulting SQL
// against D1 with `wrangler d1 execute`.

require("dotenv").config();
const bcrypt = require("bcryptjs");
const { spawnSync } = require("child_process");

const email = (process.env.ADMIN_EMAIL || "").toLowerCase().trim();
const password = process.env.ADMIN_PASSWORD || "";
const remote = process.argv.includes("--remote");

if (!email || !password) {
  console.error(
    "\n❌ Please set ADMIN_EMAIL and ADMIN_PASSWORD in your .env file first, then run this again.\n"
  );
  process.exit(1);
}

if (password.length < 8) {
  console.error("\n❌ ADMIN_PASSWORD should be at least 8 characters long.\n");
  process.exit(1);
}

const hash = bcrypt.hashSync(password, 12);
const escapedEmail = email.replace(/'/g, "''");
const escapedHash = hash.replace(/'/g, "''");

// Single-admin site: clear any existing account, then insert the new one.
const sql = `DELETE FROM admin_users; INSERT INTO admin_users (email, password_hash) VALUES ('${escapedEmail}', '${escapedHash}');`;

console.log(`\nRunning against ${remote ? "your LIVE Cloudflare D1 database" : "your LOCAL dev database"}...\n`);

const args = [
  "wrangler",
  "d1",
  "execute",
  "church-admin-db",
  remote ? "--remote" : "--local",
  "--command",
  sql,
];

const result = spawnSync("npx", args, { stdio: "inherit" });

if (result.status !== 0) {
  console.error("\n❌ Something went wrong running wrangler. See the output above.\n");
  process.exit(result.status ?? 1);
}

console.log(`\n✅ Admin account set for ${email}.`);
console.log("You can now log in at /login with that email and password.\n");
