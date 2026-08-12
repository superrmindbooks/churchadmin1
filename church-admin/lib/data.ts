import { getDb } from "./db";

export type Settings = {
  id: 1;
  church_name: string;
  tagline: string;
  address: string;
  map_embed_url: string;
  service_times: string;
  whats_expected: string;
  parking_info: string;
  dress_code: string;
  childrens_info: string;
  about_text: string;
  beliefs_text: string;
  livestream_embed_url: string;
  giving_url: string;
  contact_email: string;
  contact_phone: string;
};

export type EventItem = {
  id: number;
  title: string;
  description: string;
  starts_at: string;
  location: string;
  category: string;
};

export type Sermon = {
  id: number;
  title: string;
  speaker: string;
  series: string;
  sermon_date: string;
  media_url: string;
  media_type: string;
  description: string;
};

export type StaffMember = {
  id: number;
  name: string;
  role: string;
  bio: string;
  photo_url: string;
  email: string;
  sort_order: number;
};

export type Ministry = {
  id: number;
  name: string;
  category: string;
  description: string;
  contact_info: string;
};

export type PrayerRequest = {
  id: number;
  name: string;
  email: string;
  message: string;
  is_private: number;
  status: string;
  created_at: string;
};

// ----- Settings (singleton) -----
export async function getSettings(): Promise<Settings> {
  const db = await getDb();
  const row = await db.prepare("SELECT * FROM settings WHERE id = 1").first<Settings>();
  return row as Settings;
}

export async function updateSettings(data: Omit<Settings, "id">) {
  const db = await getDb();
  await db
    .prepare(
      `UPDATE settings SET
        church_name = ?, tagline = ?, address = ?, map_embed_url = ?,
        service_times = ?, whats_expected = ?, parking_info = ?, dress_code = ?,
        childrens_info = ?, about_text = ?, beliefs_text = ?, livestream_embed_url = ?,
        giving_url = ?, contact_email = ?, contact_phone = ?
      WHERE id = 1`
    )
    .bind(
      data.church_name,
      data.tagline,
      data.address,
      data.map_embed_url,
      data.service_times,
      data.whats_expected,
      data.parking_info,
      data.dress_code,
      data.childrens_info,
      data.about_text,
      data.beliefs_text,
      data.livestream_embed_url,
      data.giving_url,
      data.contact_email,
      data.contact_phone
    )
    .run();
}

// ----- Events -----
export async function listEvents(): Promise<EventItem[]> {
  const db = await getDb();
  const { results } = await db.prepare("SELECT * FROM events ORDER BY starts_at ASC").all<EventItem>();
  return results;
}
export async function listUpcomingEvents(limit = 6): Promise<EventItem[]> {
  const db = await getDb();
  const { results } = await db
    .prepare(
      "SELECT * FROM events WHERE starts_at >= datetime('now', '-1 day') ORDER BY starts_at ASC LIMIT ?"
    )
    .bind(limit)
    .all<EventItem>();
  return results;
}
export async function getEvent(id: number): Promise<EventItem | undefined> {
  const db = await getDb();
  const row = await db.prepare("SELECT * FROM events WHERE id = ?").bind(id).first<EventItem>();
  return row ?? undefined;
}
export async function createEvent(data: Omit<EventItem, "id">) {
  const db = await getDb();
  await db
    .prepare(
      `INSERT INTO events (title, description, starts_at, location, category)
       VALUES (?, ?, ?, ?, ?)`
    )
    .bind(data.title, data.description, data.starts_at, data.location, data.category)
    .run();
}
export async function updateEvent(id: number, data: Omit<EventItem, "id">) {
  const db = await getDb();
  await db
    .prepare(
      `UPDATE events SET title=?, description=?, starts_at=?, location=?, category=? WHERE id=?`
    )
    .bind(data.title, data.description, data.starts_at, data.location, data.category, id)
    .run();
}
export async function deleteEvent(id: number) {
  const db = await getDb();
  await db.prepare("DELETE FROM events WHERE id = ?").bind(id).run();
}

// ----- Sermons -----
export async function listSermons(): Promise<Sermon[]> {
  const db = await getDb();
  const { results } = await db.prepare("SELECT * FROM sermons ORDER BY sermon_date DESC").all<Sermon>();
  return results;
}
export async function getSermon(id: number): Promise<Sermon | undefined> {
  const db = await getDb();
  const row = await db.prepare("SELECT * FROM sermons WHERE id = ?").bind(id).first<Sermon>();
  return row ?? undefined;
}
export async function createSermon(data: Omit<Sermon, "id">) {
  const db = await getDb();
  await db
    .prepare(
      `INSERT INTO sermons (title, speaker, series, sermon_date, media_url, media_type, description)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      data.title,
      data.speaker,
      data.series,
      data.sermon_date,
      data.media_url,
      data.media_type,
      data.description
    )
    .run();
}
export async function updateSermon(id: number, data: Omit<Sermon, "id">) {
  const db = await getDb();
  await db
    .prepare(
      `UPDATE sermons SET title=?, speaker=?, series=?, sermon_date=?,
       media_url=?, media_type=?, description=? WHERE id=?`
    )
    .bind(
      data.title,
      data.speaker,
      data.series,
      data.sermon_date,
      data.media_url,
      data.media_type,
      data.description,
      id
    )
    .run();
}
export async function deleteSermon(id: number) {
  const db = await getDb();
  await db.prepare("DELETE FROM sermons WHERE id = ?").bind(id).run();
}

// ----- Staff -----
export async function listStaff(): Promise<StaffMember[]> {
  const db = await getDb();
  const { results } = await db
    .prepare("SELECT * FROM staff ORDER BY sort_order ASC, id ASC")
    .all<StaffMember>();
  return results;
}
export async function getStaffMember(id: number): Promise<StaffMember | undefined> {
  const db = await getDb();
  const row = await db.prepare("SELECT * FROM staff WHERE id = ?").bind(id).first<StaffMember>();
  return row ?? undefined;
}
export async function createStaffMember(data: Omit<StaffMember, "id">) {
  const db = await getDb();
  await db
    .prepare(
      `INSERT INTO staff (name, role, bio, photo_url, email, sort_order)
       VALUES (?, ?, ?, ?, ?, ?)`
    )
    .bind(data.name, data.role, data.bio, data.photo_url, data.email, data.sort_order)
    .run();
}
export async function updateStaffMember(id: number, data: Omit<StaffMember, "id">) {
  const db = await getDb();
  await db
    .prepare(
      `UPDATE staff SET name=?, role=?, bio=?, photo_url=?, email=?, sort_order=? WHERE id=?`
    )
    .bind(data.name, data.role, data.bio, data.photo_url, data.email, data.sort_order, id)
    .run();
}
export async function deleteStaffMember(id: number) {
  const db = await getDb();
  await db.prepare("DELETE FROM staff WHERE id = ?").bind(id).run();
}

// ----- Ministries -----
export async function listMinistries(): Promise<Ministry[]> {
  const db = await getDb();
  const { results } = await db
    .prepare("SELECT * FROM ministries ORDER BY category ASC, name ASC")
    .all<Ministry>();
  return results;
}
export async function getMinistry(id: number): Promise<Ministry | undefined> {
  const db = await getDb();
  const row = await db.prepare("SELECT * FROM ministries WHERE id = ?").bind(id).first<Ministry>();
  return row ?? undefined;
}
export async function createMinistry(data: Omit<Ministry, "id">) {
  const db = await getDb();
  await db
    .prepare(
      `INSERT INTO ministries (name, category, description, contact_info)
       VALUES (?, ?, ?, ?)`
    )
    .bind(data.name, data.category, data.description, data.contact_info)
    .run();
}
export async function updateMinistry(id: number, data: Omit<Ministry, "id">) {
  const db = await getDb();
  await db
    .prepare(
      `UPDATE ministries SET name=?, category=?, description=?, contact_info=? WHERE id=?`
    )
    .bind(data.name, data.category, data.description, data.contact_info, id)
    .run();
}
export async function deleteMinistry(id: number) {
  const db = await getDb();
  await db.prepare("DELETE FROM ministries WHERE id = ?").bind(id).run();
}

// ----- Prayer requests -----
export async function listPrayerRequests(): Promise<PrayerRequest[]> {
  const db = await getDb();
  const { results } = await db
    .prepare("SELECT * FROM prayer_requests ORDER BY created_at DESC")
    .all<PrayerRequest>();
  return results;
}
export async function createPrayerRequest(data: {
  name: string;
  email: string;
  message: string;
  is_private: boolean;
}) {
  const db = await getDb();
  await db
    .prepare(
      `INSERT INTO prayer_requests (name, email, message, is_private)
       VALUES (?, ?, ?, ?)`
    )
    .bind(data.name, data.email, data.message, data.is_private ? 1 : 0)
    .run();
}
export async function markPrayerRequestStatus(id: number, status: "new" | "read") {
  const db = await getDb();
  await db.prepare("UPDATE prayer_requests SET status = ? WHERE id = ?").bind(status, id).run();
}
export async function deletePrayerRequest(id: number) {
  const db = await getDb();
  await db.prepare("DELETE FROM prayer_requests WHERE id = ?").bind(id).run();
}
