// Bilingual UI string catalog (EN/TH). Seeded from
// lune-pilates/project/lune-data.jsx (STR). Every user-facing string is keyed —
// no hardcoded copy in components. Extend as screens are built.

export type Lang = "en" | "th";
export type Bilingual = { en: string; th: string };

export const STR = {
  // nav
  nav_home: { en: "Home", th: "หน้าแรก" },
  nav_schedule: { en: "Schedule", th: "ตารางเรียน" },
  nav_bookings: { en: "Bookings", th: "การจอง" },
  nav_buy: { en: "Packages", th: "ซื้อแพ็กเกจ" },
  nav_profile: { en: "Profile", th: "โปรไฟล์" },

  // LINE LIFF login gate (customer)
  liff_loading: { en: "Loading…", th: "กำลังโหลด…" },
  liff_open_in_line_title: { en: "Open in the LINE app", th: "เปิดผ่านแอป LINE" },
  liff_open_in_line_body: {
    en: "This app runs inside the studio's LINE. Please open it from LINE to sign in and book classes.",
    th: "แอปนี้ใช้งานผ่าน LINE ของสตูดิโอ กรุณาเปิดจาก LINE เพื่อเข้าสู่ระบบและจองคลาส",
  },
  liff_open_in_line_button: { en: "Open in LINE", th: "เปิดใน LINE" },
  liff_phone_title: { en: "Confirm your phone number", th: "ยืนยันเบอร์โทรศัพท์" },
  liff_phone_body: {
    en: "Enter the phone number you registered with the studio to link your account and see your classes.",
    th: "กรอกเบอร์โทรที่ลงทะเบียนกับสตูดิโอ เพื่อเชื่อมบัญชีและดูคลาสของคุณ",
  },
  liff_phone_label: { en: "Phone number", th: "เบอร์โทรศัพท์" },
  liff_phone_placeholder: { en: "08XXXXXXXX", th: "08XXXXXXXX" },
  liff_phone_submit: { en: "Confirm", th: "ยืนยัน" },
  liff_phone_invalid: {
    en: "That phone number looks invalid. Please check and try again.",
    th: "เบอร์โทรไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง",
  },
  liff_phone_taken: {
    en: "This number is already linked to another LINE account. Please contact the studio.",
    th: "เบอร์นี้เชื่อมกับบัญชี LINE อื่นแล้ว กรุณาติดต่อสตูดิโอ",
  },
  liff_error: { en: "Something went wrong. Please try again.", th: "เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง" },
  liff_retry: { en: "Try again", th: "ลองอีกครั้ง" },

  // greetings
  greet_morning: { en: "Hello", th: "สวัสดีคุณ" },
  greet_afternoon: { en: "Good afternoon", th: "สวัสดีตอนบ่าย" },
  greet_evening: { en: "Good evening", th: "สวัสดีตอนเย็น" },

  // home
  credits_remaining: { en: "Classes remaining", th: "คลาสคงเหลือ" },
  hours: { en: "classes", th: "คลาส" },
  hour: { en: "class", th: "คลาส" },
  valid_until: { en: "Valid until", th: "หมดอายุ" },
  // Validity counts from the first class (2026-10-14).
  balance_not_started_all: {
    en: "Validity starts from your first class",
    th: "เริ่มนับวันหมดอายุตั้งแต่คลาสแรก",
  },
  balance_not_started_some: {
    en: "+ {n} more — validity starts from their first class",
    th: "อีก {n} คลาส เริ่มนับวันหมดอายุตั้งแต่คลาสแรก",
  },
  member: { en: "Member", th: "สมาชิก" },
  household: { en: "Household", th: "ครัวเรือน" },
  shared_pool: { en: "Shared pool", th: "คลาสรวมของบ้าน" },
  buy_credits: { en: "Buy a package", th: "ซื้อแพ็กเกจ" },
  book_a_class: { en: "Book a class", th: "จองคลาส" },
  next_class: { en: "Your next class", th: "คลาสถัดไปของคุณ" },
  this_week: { en: "This week", th: "สัปดาห์นี้" },
  see_all: { en: "See all", th: "ดูทั้งหมด" },
  today: { en: "Today", th: "วันนี้" },
  tomorrow: { en: "Tomorrow", th: "พรุ่งนี้" },
  view: { en: "View", th: "ดู" },
  with_kru: { en: "with", th: "กับ" },
  // home banner shown when the viewer has a live (`offered`) waitlist hold.
  spot_opened_banner: { en: "A spot opened — confirm now", th: "มีที่ว่าง — ยืนยันเลย" },
  // next-class countdown lead-in (mirrors lune-data.jsx STR.starts_in), followed
  // by the formatted "Xh Ym" / "X ชม. Y นาที" remaining time.
  starts_in: { en: "Starts in", th: "เริ่มในอีก" },

  // schedule
  filter_all: { en: "All", th: "ทั้งหมด" },
  spots_left: { en: "spots left", th: "ที่ว่าง" },
  spot_left: { en: "spot left", th: "ที่ว่าง" },
  full: { en: "Full", th: "เต็ม" },
  class_started: { en: "Started", th: "เริ่มไปแล้ว" },
  waitlist: { en: "Waitlist", th: "จองคิว" },
  morning: { en: "Morning", th: "ช่วงเช้า" },
  afternoon: { en: "Afternoon", th: "ช่วงบ่าย" },
  evening: { en: "Evening", th: "ช่วงเย็น" },
  no_classes: { en: "No classes scheduled", th: "ไม่มีคลาสในวันนี้" },
  min: { en: "min", th: "นาที" },
  prev_week: { en: "Previous week", th: "สัปดาห์ก่อนหน้า" },
  next_week: { en: "Next week", th: "สัปดาห์ถัดไป" },

  // class-type filter labels (mirror TYPES[*].short)
  type_group: { en: "Group", th: "กลุ่ม" },
  type_private: { en: "Private", th: "ส่วนตัว" },
  type_duo: { en: "Duo", th: "ดูโอ" },
  type_trio: { en: "Trio", th: "ทรีโอ" },
  type_rental: { en: "Studio rental", th: "เช่าสตู" },

  // detail
  about_class: { en: "About this class", th: "เกี่ยวกับคลาสนี้" },
  when: { en: "When", th: "เวลา" },
  instructor: { en: "Instructor", th: "ผู้สอน" },
  duration: { en: "Duration", th: "ระยะเวลา" },
  capacity: { en: "Capacity", th: "จำนวนที่รับ" },
  location: { en: "Location", th: "สถานที่" },
  people: { en: "people", th: "คน" },
  reformers: { en: "reformers", th: "เครื่อง" },
  studio_name: { en: "LUNE Studio", th: "LUNE สตูดิโอ" },
  book_now: { en: "Book class", th: "จองคลาส" },
  join_waitlist: { en: "Join waitlist", th: "เข้าคิวรอ" },
  // Private/Duo/Trio are front-desk-only (CUSTOMER_BOOKABLE_TYPES) — the customer CTA
  // is replaced with this contact prompt instead of a Book button.
  book_admin_only: { en: "Contact admin on LINE", th: "ติดต่อแอดมินผ่านทางไลน์" },
  // Less than BOOKING_CUTOFF_MINUTES before the start (2026-10-23).
  book_too_late_hint: {
    en: "Less than {n} minutes until this class starts — please contact our admin on LINE to book.",
    th: "เหลือเวลาไม่ถึง {n} นาทีก่อนคลาสเริ่ม กรุณาติดต่อแอดมินผ่านทางไลน์เพื่อจอง",
  },
  err_too_late_to_book: {
    en: "It's less than 4 hours before the class — please contact our admin on LINE.",
    th: "เหลือเวลาไม่ถึง 4 ชั่วโมงก่อนคลาสเริ่ม กรุณาติดต่อแอดมินผ่านทางไลน์",
  },
  book_admin_only_hint: {
    en: "This class is booked by contacting our admin on LINE.",
    th: "คลาสนี้จองโดยติดต่อแอดมินผ่านทางไลน์",
  },
  // Rental whose monthly booking window hasn't opened yet: locked CTA + open date.
  rental_locked: { en: "Booking not open yet", th: "ยังไม่เปิดให้จอง" },
  rental_opens_on: { en: "Opens {date}", th: "เปิดจอง {date}" },
  costs: { en: "Costs", th: "ใช้" },

  // reformer position picker
  spots_remaining: { en: "Spots remaining", th: "ที่นั่งคงเหลือ" },
  choose_position: { en: "Choose your reformer", th: "เลือกตำแหน่งเครื่อง" },
  open_count: { en: "open", th: "ที่" },
  pos_left: { en: "Left", th: "ซ้าย" },
  pos_middle: { en: "Middle", th: "กลาง" },
  pos_right: { en: "Right", th: "ขวา" },
  pos_taken: { en: "Booked", th: "ถูกจอง" },
  pos_open: { en: "Open", th: "ว่าง" },
  pos_selected: { en: "Selected", th: "ที่เลือก" },

  // booking flow
  confirm_booking: { en: "Confirm booking", th: "ยืนยันการจอง" },
  confirm: { en: "Confirm", th: "ยืนยัน" },
  cancel: { en: "Cancel", th: "ยกเลิก" },
  booked_title: { en: "You’re booked", th: "จองสำเร็จแล้ว" },
  booked_sub: {
    en: "We can’t wait to see you on the reformer.",
    th: "แล้วพบกันที่สตูดิโอนะคะ",
  },
  done: { en: "Done", th: "เสร็จสิ้น" },
  waitlist_title: { en: "You’re on the list", th: "คุณอยู่ในคิวแล้ว" },
  waitlist_sub: {
    en: "We’ll notify you the moment a spot opens. You’ll have 30 minutes to confirm.",
    th: "เราจะแจ้งเตือนทันทีที่มีที่ว่าง คุณจะมีเวลา 30 นาทีในการยืนยัน",
  },
  // FIFO queue position from the backend join result ("Position 2" / "ลำดับที่ 2").
  waitlist_position: { en: "Position {n}", th: "ลำดับที่ {n}" },
  remaining_after: { en: "Balance after booking", th: "คงเหลือหลังจอง" },
  policy_title: { en: "Cancellation policy", th: "นโยบายการยกเลิก" },
  // Success-screen policy notice — the window ({hours}) and cost ({cost}) are
  // interpolated from the bookClass result (freeCancelHours is always 5).
  booked_policy: {
    en: "Cancel at least {hours} before class, or {cost} will be deducted.",
    th: "ยกเลิกอย่างน้อย {hours} ก่อนเริ่มคลาส มิฉะนั้นจะถูกหัก {cost}",
  },

  // booking error states (friendly copy keyed off the action failure code)
  err_generic: {
    en: "Something went wrong. Please try again.",
    th: "เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง",
  },
  err_no_package: {
    en: "You have no active classes for this class type. Buy a package to book.",
    th: "คุณไม่มีคลาสที่ใช้ได้สำหรับคลาสนี้ กรุณาซื้อแพ็กเกจก่อนจอง",
  },
  err_full: {
    en: "This class just filled up. Try joining the waitlist.",
    th: "คลาสนี้เพิ่งเต็ม ลองเข้าคิวรอแทนได้",
  },
  err_already_booked: {
    en: "You’re already booked into this class.",
    th: "คุณจองคลาสนี้ไว้แล้ว",
  },
  err_not_found: {
    en: "This class is no longer available.",
    th: "คลาสนี้ไม่พร้อมให้บริการแล้ว",
  },
  // NOT_VISIBLE — the class is still in its members-only window for this viewer
  // (a guest before public_visible_at). Surfaced on both book and waitlist-join.
  err_not_visible: {
    en: "This class isn’t open for booking yet. Check back closer to the class time.",
    th: "คลาสนี้ยังไม่เปิดให้จอง กรุณากลับมาอีกครั้งเมื่อใกล้เวลาเรียน",
  },
  err_invalid_position: {
    en: "That reformer position isn’t available. Please choose another.",
    th: "ตำแหน่งเครื่องนี้ใช้ไม่ได้ กรุณาเลือกตำแหน่งอื่น",
  },
  // ADMIN_ONLY — a front-desk-only type (private/duo/trio) reached the book action.
  // The CTA is normally replaced before this, but the code is mapped defensively.
  err_admin_only: {
    en: "This class is booked through our admin. Please contact us on LINE to reserve.",
    th: "คลาสนี้จองผ่านแอดมิน กรุณาติดต่อแอดมินผ่านทางไลน์เพื่อจอง",
  },
  // RENTAL_WINDOW_CLOSED — the rental's monthly booking window hasn't opened yet.
  err_rental_window_closed: {
    en: "Booking for this rental isn’t open yet.",
    th: "การจองเช่านี้ยังไม่เปิด",
  },
  // ROOM_CONFLICT — the rental slot now overlaps another class (re-checked on book).
  err_room_conflict: {
    en: "This time is no longer free in the studio. Please pick another slot.",
    th: "ช่วงเวลานี้ในสตูดิโอไม่ว่างแล้ว กรุณาเลือกเวลาอื่น",
  },
  retry: { en: "Try again", th: "ลองใหม่" },

  // join-waitlist error states (keyed off joinWaitlist failure codes)
  err_already_waitlisted: {
    en: "You’re already on the waitlist for this class.",
    th: "คุณอยู่ในคิวรอของคลาสนี้แล้ว",
  },
  // NOT_FULL on join — a seat actually opened up; nudge back to booking.
  err_waitlist_not_full: {
    en: "A spot just opened — try booking instead.",
    th: "เพิ่งมีที่ว่าง ลองจองได้เลย",
  },

  // policy
  policy_body: {
    en: "Free cancellation up to 6 hours before class. Within 6 hours, bookings can’t be cancelled.",
    th: "ยกเลิกได้ฟรีจนถึง 6 ชั่วโมงก่อนคลาส หากเหลือน้อยกว่า 6 ชั่วโมงจะไม่สามารถยกเลิกได้",
  },
  open_hours: { en: "Open daily 8:00–20:00", th: "เปิดทุกวัน 8:00–20:00" },

  // ───────────────────────── customer Profile (lune-extra.jsx ProfileScreen) ─────────────────────────
  // package purchase history list heading
  package_history: { en: "Package history", th: "ประวัติแพ็กเกจ" },
  // household-sharing surface (H1) — who shares the house pool
  shared_with: { en: "Shared with", th: "แบ่งปันกับ" },
  // marks the viewer in the housemates list ("Pim · You")
  you: { en: "You", th: "คุณ" },
  coming_soon: { en: "Coming soon", th: "เร็ว ๆ นี้" },
  // guest (no household) non-sharing state on Profile
  guest_no_household: {
    en: "Guest account — classes are personal and can’t be shared.",
    th: "บัญชีทั่วไป — คลาสเป็นของคุณคนเดียว แบ่งปันไม่ได้",
  },
  // empty package-history state on Profile
  no_purchases: {
    en: "No packages yet. Buy classes to get started.",
    th: "ยังไม่มีแพ็กเกจ ซื้อคลาสเพื่อเริ่มต้นได้เลย",
  },

  // bookings list (My Bookings — lune-extra.jsx)
  my_bookings: { en: "My bookings", th: "การจองของฉัน" },
  upcoming: { en: "Upcoming", th: "กำลังจะถึง" },
  past: { en: "Past", th: "ที่ผ่านมา" },
  no_upcoming_bookings: {
    en: "No upcoming classes. Book your next session.",
    th: "ยังไม่มีคลาสที่จะถึง จองคลาสถัดไปของคุณได้เลย",
  },
  no_past_bookings: {
    en: "No past classes yet.",
    th: "ยังไม่มีคลาสที่ผ่านมา",
  },
  cancelled_label: { en: "Cancelled", th: "ยกเลิกแล้ว" },
  completed_label: { en: "Completed", th: "เรียนแล้ว" },

  // waitlist section on My Bookings (CLAUDE.md §5 invariant 6)
  waitlist_section: { en: "Waitlist", th: "คิวรอ" },
  // status pill on a `waiting` entry — interpolates waitlist_position via {pos}.
  waitlisted_status: { en: "Waitlisted · {pos}", th: "อยู่ในคิว · {pos}" },
  spot_opened: { en: "A spot opened!", th: "มีที่ว่างแล้ว!" },
  confirm_spot: { en: "Confirm your spot", th: "ยืนยันที่นั่งของคุณ" },
  // live hold countdown — {time} is the client mm:ss off the server holdExpiresAt.
  offer_expires_in: { en: "Confirm within {time}", th: "ยืนยันภายใน {time}" },
  offer_expired: { en: "Offer expired", th: "หมดเวลายืนยันแล้ว" },
  // brief in-card confirmation after a successful confirmWaitlistOffer.
  waitlist_booked: { en: "Spot confirmed — you’re booked!", th: "ยืนยันที่นั่งแล้ว — จองสำเร็จ!" },

  // confirm-waitlist error states (keyed off confirmWaitlistOffer failure codes)
  err_offer_expired: {
    en: "This offer has expired. We’ll notify you if another spot opens.",
    th: "หมดเวลายืนยันแล้ว หากมีที่ว่างอีกเราจะแจ้งเตือนคุณ",
  },
  err_offer_lost: {
    en: "That spot was just taken. We’ll let you know if another opens.",
    th: "ที่นั่งนั้นเพิ่งถูกจองไป หากมีที่ว่างอีกเราจะแจ้งให้ทราบ",
  },
  err_offer_no_credits: {
    en: "You have no active classes to confirm this spot.",
    th: "คุณไม่มีคลาสที่ใช้ได้สำหรับยืนยันที่นั่งนี้",
  },

  // cancel (seeded from lune-data.jsx STR). Self-cancel is allowed ONLY ≥6h before
  // class and is then always free/refunded; within 6h it is blocked entirely.
  cancel_class: { en: "Cancel class", th: "ยกเลิกคลาส" },
  cancel_title: { en: "Cancel this class?", th: "ยกเลิกคลาสนี้?" },
  keep_booking: { en: "Keep my booking", th: "เก็บการจองไว้" },
  free_cancel: { en: "Free cancellation", th: "ยกเลิกได้ฟรี" },
  // {cost} is the booking's exact credit cost (e.g. "1 class"), refunded in full
  // on a free cancel (always, since self-cancel only happens ≥6h before class).
  free_cancel_sub: {
    en: "You’re more than 6 hours before class — your {cost} will be refunded to your balance.",
    th: "เหลือเวลามากกว่า 6 ชั่วโมงก่อนคลาส — {cost} จะถูกคืนเข้าบัญชีของคุณ",
  },
  // "too late" verdict shown when the 6h window has closed (cancel is BLOCKED).
  too_late_to_cancel: { en: "Too late to cancel", th: "เลยกำหนดยกเลิกแล้ว" },
  too_late_sub: {
    en: "It’s within 6 hours of class — this booking can no longer be cancelled.",
    th: "เหลือน้อยกว่า 6 ชั่วโมงก่อนคลาส — ไม่สามารถยกเลิกการจองนี้ได้แล้ว",
  },
  // The booking's free window expressed as a unit phrase (used by the admin drawer
  // and the "You're booked" success policy line).
  window_hours: { en: "{n} hours", th: "{n} ชั่วโมง" },
  window_hour: { en: "{n} hour", th: "{n} ชั่วโมง" },
  cancelled_title: { en: "Booking cancelled", th: "ยกเลิกการจองแล้ว" },
  cancelled_free_sub: {
    en: "Returned {cost} to your balance.",
    th: "คืน {cost} เข้าบัญชีของคุณแล้ว",
  },
  time_until_class: { en: "until class", th: "ก่อนเริ่มคลาส" },

  // cancel error states (keyed off cancelBookingAction failure codes)
  err_cancel_not_found: {
    en: "This booking could not be found. It may already be cancelled.",
    th: "ไม่พบการจองนี้ อาจถูกยกเลิกไปแล้ว",
  },
  err_cancel_not_live: {
    en: "This booking can no longer be cancelled.",
    th: "ไม่สามารถยกเลิกการจองนี้ได้แล้ว",
  },
  err_cancel_too_late: {
    en: "It’s within 6 hours of class — this booking can no longer be cancelled.",
    th: "เหลือเวลาน้อยกว่า 6 ชั่วโมงก่อนคลาส — ไม่สามารถยกเลิกการจองนี้ได้แล้ว",
  },
  // hint on a card whose cancel button is disabled (inside the 6h window).
  too_late_to_cancel_hint: {
    en: "Within 6 hours of class — cancellation is closed.",
    th: "เหลือน้อยกว่า 6 ชั่วโมงก่อนคลาส — ปิดการยกเลิกแล้ว",
  },
  // status-badge label on an upcoming booking past the 6h window (cancel closed).
  too_late_hint: { en: "Cancellation closed", th: "ปิดการยกเลิก" },

  // credits / packages (buy-credits screen) — seeded from lune-data.jsx STR
  packages: { en: "Packages", th: "แพ็กเกจ" },
  choose_package: { en: "Choose a package", th: "เลือกแพ็กเกจที่เหมาะกับคุณ" },
  per_hour: { en: "/class", th: "/คลาส" },
  valid_for: { en: "Valid for", th: "ใช้ได้" },
  one_month: { en: "1 month", th: "1 เดือน" },
  two_months: { en: "2 months", th: "2 เดือน" },
  three_months: { en: "3 months", th: "3 เดือน" },
  single_visit: { en: "Single visit", th: "ครั้งเดียว" },
  best_value: { en: "Best value", th: "คุ้มที่สุด" },
  tag_promo: { en: "Trial", th: "ทดลองเล่น" },
  popular: { en: "Most popular", th: "ยอดนิยม" },
  non_transfer: { en: "Non-transferable", th: "โอนสิทธิ์ไม่ได้" },
  non_transfer_note: {
    en: "Hours are non-transferable",
    th: "คลาสในแพ็กเกจโอนสิทธิ์ไม่ได้",
  },
  member_perk_title: {
    en: "Member benefit · Sharable classes",
    th: "สิทธิสมาชิก · แบ่งปันคลาสได้",
  },
  member_perk_body: {
    en: "Members can share unlimited classes with others at the same house number. Non-member packages cannot be shared.",
    th: "สมาชิกสามารถแบ่งปันคลาสได้ไม่จำกัดกับผู้ที่อยู่บ้านเลขที่เดียวกัน แพ็กเกจทั่วไปไม่สามารถแบ่งปันได้",
  },
  house_label: { en: "House", th: "บ้านเลขที่" },
  select: { en: "Select", th: "เลือก" },

  // package category tabs (mirror PACKAGE_CATS labels from the catalog contract)
  cat_group: { en: "Group", th: "กลุ่ม" },
  // Each of these is now its OWN credit pool (2026-09-08), so the buy screen and the
  // home balances name the formats separately rather than lumping them as "Private".
  cat_private: { en: "1:1", th: "1:1" },
  cat_duo: { en: "Duo", th: "ดูโอ" },
  cat_trio: { en: "Trio", th: "ทรีโอ" },
  cat_rental: { en: "Rental", th: "เช่าสตูดิโอ" },

  // trial promo (group only)
  trial_title: { en: "Trial · Buy 1 Get 1", th: "ทดลอง · ซื้อ 1 แถม 1" },
  trial_body: {
    en: "First time at LUNE? Your trial class comes with a second session free.",
    th: "มาครั้งแรกที่ LUNE? รับคลาสทดลองฟรีอีกหนึ่งครั้ง",
  },
  trial_cta: { en: "Claim trial offer", th: "รับสิทธิ์ทดลอง" },

  // PromptPay checkout flow
  pay_promptpay: { en: "Pay with PromptPay", th: "ชำระผ่านพร้อมเพย์" },
  scan_to_pay: { en: "Scan to pay", th: "สแกนเพื่อชำระเงิน" },
  scan_hint: {
    en: "Open your banking app and scan this QR code",
    th: "เปิดแอปธนาคารแล้วสแกน QR นี้",
  },
  qr_alt: {
    en: "PromptPay QR code for {amount}, reference {reference}",
    th: "QR พร้อมเพย์สำหรับ {amount} อ้างอิง {reference}",
  },
  amount: { en: "Amount", th: "จำนวนเงิน" },
  download_qr: { en: "Save QR", th: "บันทึก QR" },
  download_qr_aria: {
    en: "Save the PromptPay QR code as an image",
    th: "บันทึกรหัส QR พร้อมเพย์เป็นรูปภาพ",
  },
  ive_paid: { en: "I’ve paid", th: "ชำระเงินแล้ว" },
  payment_done: { en: "Payment received", th: "รับชำระเงินแล้ว" },
  payment_sub: {
    en: "Your classes have been added to your account.",
    th: "เพิ่มคลาสเข้าบัญชีของคุณเรียบร้อยแล้ว",
  },

  // PromptPay slip upload (Feature 3) — credit is granted only after the front desk
  // verifies the transfer slip, so the customer attaches a slip then waits for review.
  slip_attach: { en: "I’ve transferred — attach slip", th: "โอนแล้ว — แนบสลิป" },
  slip_upload_hint: {
    en: "Attach a screenshot of your transfer slip. We’ll verify it and add your classes.",
    th: "แนบภาพสลิปการโอนเงินของคุณ เราจะตรวจสอบและเพิ่มคลาสให้",
  },
  slip_choose_image: { en: "Choose slip image", th: "เลือกภาพสลิป" },
  slip_change_image: { en: "Choose a different image", th: "เลือกภาพอื่น" },
  slip_submit: { en: "Submit for verification", th: "ส่งเพื่อตรวจสอบ" },
  slip_submitted_title: { en: "Slip received", th: "ได้รับสลิปแล้ว" },
  slip_submitted_sub: {
    en: "We’ve received your slip — we’ll confirm shortly and add your classes.",
    th: "เราได้รับสลิปของคุณแล้ว จะยืนยันในไม่ช้าและเพิ่มคลาสให้คุณ",
  },
  // under-review / rejected surfacing on the Buy screen (so a customer can re-upload).
  slip_under_review: {
    en: "Your latest slip is being verified.",
    th: "กำลังตรวจสอบสลิปล่าสุดของคุณ",
  },
  slip_rejected_reupload: {
    en: "Your last slip couldn’t be verified. Tap to upload a new one.",
    th: "ไม่สามารถตรวจสอบสลิปล่าสุดได้ แตะเพื่ออัปโหลดใหม่",
  },
  status_in_review: { en: "In review", th: "กำลังตรวจสอบ" },
  status_rejected: { en: "Rejected", th: "ถูกปฏิเสธ" },
  total: { en: "Total", th: "รวม" },
  expires: { en: "expires", th: "หมดอายุ" },
  new_balance: { en: "New balance", th: "ยอดคงเหลือใหม่" },
  preparing_qr: { en: "Preparing your QR code…", th: "กำลังเตรียม QR ของคุณ…" },
  checkout_title: { en: "Checkout", th: "ชำระเงิน" },

  // checkout error states (keyed off purchase action failure codes)
  err_checkout: {
    en: "We couldn’t start checkout. Please try again.",
    th: "ไม่สามารถเริ่มการชำระเงินได้ กรุณาลองใหม่อีกครั้ง",
  },
  err_not_paid: {
    en: "We haven’t received your payment yet. Once you’ve paid, tap “I’ve paid”.",
    th: "เรายังไม่ได้รับการชำระเงินของคุณ เมื่อชำระแล้วกรุณากด “ชำระเงินแล้ว”",
  },
  err_unknown_package: {
    en: "This package is no longer available. Please choose another.",
    th: "แพ็กเกจนี้ไม่พร้อมให้บริการแล้ว กรุณาเลือกแพ็กเกจอื่น",
  },
  // slip-upload failures (keyed off uploadPaymentSlip failure codes — Feature 3)
  err_invalid_file: {
    en: "That file isn’t a valid image. Please attach a JPG, PNG, or WebP.",
    th: "ไฟล์นี้ไม่ใช่รูปภาพที่ใช้ได้ กรุณาแนบไฟล์ JPG, PNG หรือ WebP",
  },
  err_too_large: {
    en: "That image is too large. Please attach one under 5 MB.",
    th: "รูปภาพนี้ใหญ่เกินไป กรุณาแนบไฟล์ขนาดไม่เกิน 5 MB",
  },
  err_already_paid: {
    en: "This payment has already been confirmed.",
    th: "การชำระเงินนี้ได้รับการยืนยันแล้ว",
  },
  err_forbidden: {
    en: "You can’t upload a slip for this payment.",
    th: "คุณไม่สามารถอัปโหลดสลิปสำหรับการชำระเงินนี้ได้",
  },

  // slip-review outcome screens — after upload the sheet polls confirmPayment until
  // the studio approves (→ credited "paid", reusing payment_done / payment_sub) or
  // rejects (→ this rejected screen, which lets the customer re-upload).
  slip_rejected_title: { en: "Slip needs another look", th: "สลิปต้องตรวจสอบอีกครั้ง" },
  slip_rejected_sub: {
    en: "Please check your transfer, then upload your slip again.",
    th: "กรุณาตรวจสอบการโอนของคุณ แล้วอัปโหลดสลิปอีกครั้ง",
  },
  slip_reject_reason: { en: "Reason", th: "เหตุผล" },
  slip_upload_again: { en: "Upload again", th: "อัปโหลดใหม่" },

  // ───────────────────────── admin (seeded from admin-data.jsx A) ─────────────────────────
  // admin nav + chrome (own keys so the slightly different Thai from the
  // customer nav — e.g. "ตารางคลาส" vs "ตารางเรียน" — is preserved).
  admin_today: { en: "Today", th: "วันนี้" },
  admin_schedule: { en: "Schedule", th: "ตารางคลาส" },
  admin_bookings: { en: "Bookings", th: "การจอง" },
  admin_members: { en: "Members", th: "สมาชิก" },
  admin_households: { en: "Households", th: "บ้านเลขที่" },
  admin_payments: { en: "Payments", th: "การชำระเงิน" },
  admin_instructors: { en: "Instructors", th: "ผู้สอน" },
  admin_label: { en: "Admin", th: "ผู้ดูแล" },
  admin_greeting: { en: "Studio admin", th: "ผู้ดูแลสตูดิโอ" },
  admin_coming_soon: { en: "Coming soon", th: "เร็ว ๆ นี้" },
  admin_more: { en: "More", th: "เพิ่มเติม" },

  // ───────────────────────── admin Business Dashboard (Feature 4) ─────────────────────────
  // Nav + header
  admin_dashboard: { en: "Dashboard", th: "แดชบอร์ด" },
  // 403 fallback when a non-admin reaches an admin-gated page (v1 mock always grants)
  admin_forbidden: { en: "Admins only.", th: "เฉพาะผู้ดูแลระบบเท่านั้น" },
  // Toast when an instructor tries to check in a booking on a class that isn't theirs
  admin_checkin_forbidden: { en: "Not your class.", th: "ไม่ใช่คลาสของคุณ" },
  biz_overview: { en: "Business Overview", th: "ภาพรวมธุรกิจ" },
  as_of: { en: "As of", th: "ณ วันที่" },
  period_mtd: { en: "Month to date", th: "เดือนนี้" },
  period_today: { en: "Today", th: "วันนี้" },
  // §01 Sales & revenue
  sales_revenue: { en: "Sales & revenue", th: "ยอดขาย & รายได้" },
  sales_top_priority: { en: "top priority", th: "ความสำคัญสูงสุด" },
  sales_revenue_mtd: { en: "Month to date · MTD", th: "เดือนนี้ · MTD" },
  vs_last_month: { en: "vs last month", th: "จากเดือนก่อน" },
  vs_yesterday: { en: "vs yesterday", th: "จากเมื่อวาน" },
  daily_revenue_14d: { en: "Daily revenue · last 14 days", th: "รายได้รายวัน · 14 วันล่าสุด" },
  daily_revenue_month: { en: "Daily revenue · whole month", th: "รายได้รายวัน · ทั้งเดือน" },
  revenue_whole_month: { en: "Revenue · whole month", th: "รายได้ทั้งเดือน" },
  avg_group_month: { en: "Average group-class utilisation · whole month", th: "อัตราการใช้คลาสกลุ่มเฉลี่ย · ทั้งเดือน" },
  dashboard_month: { en: "Month", th: "เลือกเดือน" },
  revenue_mix_plain: { en: "Revenue mix", th: "สัดส่วนรายได้" },
  trials_converted_month: { en: "trials converted that month", th: "รายที่แปลงในเดือนนั้น" },
  as_of_today_note: { en: "as of today", th: "ข้อมูล ณ วันนี้" },
  revenue_mix: { en: "Revenue mix · MTD", th: "สัดส่วนรายได้ · เดือนนี้" },
  mix_group: { en: "Group", th: "กลุ่ม" },
  mix_private: { en: "Privates", th: "ส่วนตัว" },
  mix_rental: { en: "Rentals", th: "เช่า" },
  trial_conversion: { en: "Trial conversion", th: "อัตราแปลงทดลอง" },
  b1g1_note: { en: "Buy 1 Get 1 → paying member", th: "ซื้อ 1 แถม 1 → สมาชิกจ่ายเงิน" },
  trial_of: { en: "of", th: "จาก" },
  trials_converted: { en: "trials converted this month", th: "รายที่แปลงเดือนนี้" },
  package_liability: { en: "Package liability", th: "คลาสคงค้าง" },
  liability_note: { en: "Unredeemed classes on the books", th: "คลาสที่ยังไม่ใช้คงค้าง" },
  hours_outstanding: { en: "outstanding", th: "คงค้าง" },
  pct_of_sold: { en: "of all sold", th: "ของที่ขายทั้งหมด" },
  revenue_per_instructor: { en: "Revenue per instructor", th: "รายได้ต่อผู้สอน" },
  per_instructor_basis: { en: "MTD · privates, duos & trios", th: "เดือนนี้ · ส่วนตัว ดูโอ ทรีโอ" },
  per_instructor_sub: {
    en: "Income generated by each instructor’s booked sessions",
    th: "รายได้จากคลาสที่ผู้สอนแต่ละคนถูกจอง",
  },
  hrs_taught: { en: "h", th: "ชม." },
  // §02 Capacity & operations
  capacity_ops: { en: "Capacity & daily operations", th: "ความจุ & การดำเนินงาน" },
  class_fill_rate: { en: "Class fill rate", th: "อัตราการเต็มคลาส" },
  avg_group_30d: { en: "Average group-class utilisation · last 30 days", th: "อัตราการใช้คลาสกลุ่มเฉลี่ย · 30 วันล่าสุด" },
  pts: { en: "pts", th: "จุด" },
  fill_group: { en: "Group", th: "กลุ่ม" },
  fill_private: { en: "Private 1:1", th: "ส่วนตัว 1:1" },
  fill_duo: { en: "Duo", th: "ดูโอ" },
  fill_trio: { en: "Trio", th: "ทรีโอ" },
  actionable_alerts: { en: "Actionable alerts", th: "แจ้งเตือนที่ต้องจัดการ" },
  next_24_48h: { en: "Classes in the next 24–48 h that need a decision", th: "คลาสใน 24–48 ชม. ที่ต้องตัดสินใจ" },
  booked_lc: { en: "booked", th: "จอง" },
  on_waitlist_n: { en: "on waitlist", th: "ในคิว" },
  demand_exceeds_supply: { en: "demand exceeds supply", th: "ดีมานด์เกินที่นั่ง" },
  low_enrolment: { en: "low enrolment", th: "ผู้จองน้อย" },
  empty_class: { en: "empty", th: "ว่าง" },
  booked_of: { en: "booked /", th: "จอง /" },
  add_class: { en: "Add class", th: "เพิ่มคลาส" },
  promote: { en: "Promote", th: "โปรโมต" },
  alert_cancel: { en: "Cancel", th: "ยกเลิก" },
  // §03 Retention & CRM
  retention_crm: { en: "Retention & CRM", th: "การรักษาลูกค้า" },
  expiring_7d: { en: "Expiring in the next 7 days", th: "หมดอายุใน 7 วัน" },
  tap_to_nudge: { en: "One tap sends a renewal nudge via LINE OA", th: "แตะเพื่อส่งเตือนต่ออายุผ่าน LINE OA" },
  h_left: { en: "h left", th: "ชม. เหลือ" },
  exp_short: { en: "exp", th: "หมด" },
  send_reminder: { en: "Send reminder", th: "ส่งการเตือน" },
  reminder_sent: { en: "Sent", th: "ส่งแล้ว" },
  remind_all: { en: "Remind all", th: "เตือนทั้งหมด" },
  at_once: { en: "at once", th: "พร้อมกัน" },
  house_usage: { en: "House usage", th: "การใช้แพ็กเกจครอบครัว" },
  shared_burn_rate: { en: "How fast shared family packages are being consumed", th: "อัตราการใช้แพ็กเกจครอบครัวรวม" },
  house_word: { en: "House", th: "บ้าน" },
  illustrative_footnote: {
    en: "Figures are illustrative for layout review. Renewal & alert actions are wired to fire through LINE OA / webhooks in production.",
    th: "ตัวเลขเป็นตัวอย่างสำหรับตรวจเลย์เอาต์ การต่ออายุ & แจ้งเตือนจะทำงานผ่าน LINE OA / webhook ในการใช้งานจริง",
  },

  // shared chrome a11y labels (keyed — no hardcoded aria copy). Used by the admin
  // shell (language group, notifications bell) and the Drawer/Sheet close affordances.
  aria_language: { en: "Language", th: "ภาษา" },
  aria_notifications: { en: "Notifications", th: "การแจ้งเตือน" },
  aria_close: { en: "Close", th: "ปิด" },
  back: { en: "Back", th: "ย้อนกลับ" },

  // admin Today overview
  admin_overview: { en: "Today’s overview", th: "ภาพรวมวันนี้" },
  classes_today: { en: "Classes today", th: "คลาสวันนี้" },
  attendees: { en: "Attendees", th: "ผู้เข้าเรียน" },
  checked_in: { en: "Checked in", th: "เช็คอินแล้ว" },
  on_waitlist: { en: "On waitlist", th: "รอคิว" },
  utilisation: { en: "Utilisation", th: "อัตราการใช้" },
  no_classes_today: { en: "No classes scheduled today", th: "ไม่มีคลาสในวันนี้" },

  // roster drawer
  roster: { en: "Roster", th: "รายชื่อ" },
  check_in: { en: "Check in", th: "เช็คอิน" },
  checked: { en: "Checked", th: "เช็คแล้ว" },
  notify: { en: "Notify", th: "แจ้งเตือน" },
  notified: { en: "Notified", th: "แจ้งแล้ว" },
  guest: { en: "Guest", th: "ทั่วไป" },
  loading: { en: "Loading…", th: "กำลังโหลด…" },
  no_attendees: { en: "No one booked yet", th: "ยังไม่มีผู้จอง" },
  // book-for-a-customer flow (admin Bookings screen)
  book_for_customer: { en: "Book for customer", th: "จองให้ลูกค้า" },
  select_customer: { en: "Select customer", th: "เลือกลูกค้า" },
  select_class: { en: "Select class", th: "เลือกคลาส" },
  search_name_phone: { en: "Search name or phone", th: "ค้นหาชื่อหรือเบอร์" },
  change: { en: "Change", th: "เปลี่ยน" },
  no_results: { en: "No results", th: "ไม่พบผลลัพธ์" },
  booked_for_customer: { en: "Booked for the customer", th: "จองให้ลูกค้าแล้ว" },
  // sales-history detail drawer
  sale_detail: { en: "Sale details", th: "รายละเอียดการขาย" },
  sale_datetime: { en: "Sale date & time", th: "วันที่และเวลาขาย" },
  edit_sale_time: { en: "Correct sale date/time", th: "แก้ไขวันที่/เวลาขาย" },
  sale_time_saved: { en: "Sale time updated", th: "บันทึกเวลาขายใหม่แล้ว" },
  cancel_sale: { en: "Cancel sale", th: "ยกเลิกการขาย" },
  cancel_sale_confirm_title: { en: "Cancel this sale?", th: "ยกเลิกการขายนี้?" },
  cancel_sale_confirm_body: {
    en: "The sale will be voided. Any unused classes from this purchase will be removed.",
    th: "รายการขายจะถูกยกเลิก และคลาสที่ยังไม่ได้ใช้จากการซื้อนี้จะถูกดึงคืน",
  },
  cancel_sale_spent_warning: {
    en: "Some classes from this sale have already been used and will stay. Only unused classes are removed.",
    th: "คลาสบางส่วนจากการขายนี้ถูกใช้ไปแล้วและจะยังอยู่ ระบบจะดึงคืนเฉพาะคลาสที่ยังไม่ได้ใช้",
  },
  cancel_sale_reason_label: { en: "Reason (optional)", th: "เหตุผล (ไม่บังคับ)" },
  cancel_sale_reason_ph: { en: "e.g. duplicate, entered by mistake", th: "เช่น รายการซ้ำ, บันทึกผิด" },
  cancel_sale_confirm_btn: { en: "Cancel sale", th: "ยืนยันยกเลิก" },
  cancel_sale_keep_btn: { en: "Keep sale", th: "ไม่ยกเลิก" },
  sale_cancelled_toast: { en: "Sale cancelled", th: "ยกเลิกการขายแล้ว" },
  sale_already_cancelled: { en: "This sale is already cancelled", th: "การขายนี้ถูกยกเลิกไปแล้ว" },
  payment_slip: { en: "Payment slip", th: "สลิปการชำระเงิน" },
  no_slip: { en: "No slip uploaded", th: "ยังไม่มีสลิป" },
  keep: { en: "Keep", th: "เก็บไว้" },
  err_position_taken: { en: "That position is taken.", th: "ตำแหน่งนี้ถูกจองแล้ว" },
  booking_cancelled_refunded: { en: "Cancelled · class refunded", th: "ยกเลิกแล้ว · คืนคลาส" },
  booking_cancelled_kept: { en: "Cancelled · no refund", th: "ยกเลิกแล้ว · ไม่คืนคลาส" },

  // admin Schedule management
  edit: { en: "Edit", th: "แก้ไข" },
  new_class: { en: "New class", th: "สร้างคลาส" },
  edit_class: { en: "Edit class", th: "แก้ไขคลาส" },
  class_type: { en: "Class type", th: "ประเภทคลาส" },
  class_name_label: { en: "Class name", th: "ชื่อคลาส" },
  class_name_ph: { en: "e.g. Morning Flow", th: "เช่น มอร์นิ่งโฟลว์" },
  start_time: { en: "Start time", th: "เวลาเริ่ม" },
  instructor_optional: { en: "optional", th: "เลือกได้" },
  no_instructor: { en: "No instructor", th: "ไม่ระบุผู้สอน" },
  save_class: { en: "Save class", th: "บันทึก" },
  delete_class: { en: "Delete class", th: "ลบคลาส" },
  // cancel_class { en:"Cancel class", th:"ยกเลิกคลาส" } already exists in the customer section above.
  cancel_class_confirm: {
    en: "Cancel this class? Everyone booked gets their class back.",
    th: "ยกเลิกคลาสนี้? ผู้จองทุกคนจะได้รับคลาสคืน",
  },
  class_cancelled_toast: { en: "Class cancelled · {n} refunded", th: "ยกเลิกคลาสแล้ว · คืนคลาส {n} คน" },
  people_max_reformers: { en: "people · max 3 reformers", th: "คน · สูงสุด 3 เครื่อง" },
  booked_label: { en: "booked", th: "จองแล้ว" },
  cls_short: { en: "cls", th: "คลาส" },

  // weekday short labels (week strip), Mon..Sun
  dow_mon: { en: "Mon", th: "จ." },
  dow_tue: { en: "Tue", th: "อ." },
  dow_wed: { en: "Wed", th: "พ." },
  dow_thu: { en: "Thu", th: "พฤ." },
  dow_fri: { en: "Fri", th: "ศ." },
  dow_sat: { en: "Sat", th: "ส." },
  dow_sun: { en: "Sun", th: "อา." },

  // schedule status + publish
  status_draft: { en: "Draft", th: "ฉบับร่าง" },
  status_published: { en: "Published", th: "เผยแพร่แล้ว" },
  status_cancelled: { en: "Cancelled", th: "ยกเลิกแล้ว" },
  publish_week: { en: "Publish week", th: "เผยแพร่สัปดาห์" },
  // {n} draft instances not yet visible to anyone.
  n_unpublished: { en: "{n} unpublished", th: "ยังไม่เผยแพร่ {n}" },
  all_published: { en: "All published", th: "เผยแพร่ครบแล้ว" },
  published_toast: { en: "Week published — members notified", th: "เผยแพร่สัปดาห์แล้ว — แจ้งสมาชิกแล้ว" },

  // changes-vs-baseline diff
  changes_vs_baseline: { en: "Changes vs baseline", th: "เทียบกับเทมเพลต" },
  diff_added: { en: "{n} added", th: "เพิ่ม {n}" },
  diff_removed: { en: "{n} cancelled", th: "ยกเลิก {n}" },
  diff_changed: { en: "{n} changed", th: "แก้ไข {n}" },
  matches_baseline: { en: "Matches baseline", th: "ตรงกับเทมเพลต" },

  // load-from-baseline / empty states
  generate_from_baseline: { en: "Load from baseline", th: "โหลดจากเทมเพลต" },
  empty_week_title: { en: "This week is empty", th: "สัปดาห์นี้ยังว่าง" },
  empty_week_sub: {
    en: "Load the recurring baseline to start, then adjust just what changed.",
    th: "โหลดเทมเพลตประจำเพื่อเริ่ม แล้วปรับเฉพาะที่เปลี่ยน",
  },
  no_classes_day: { en: "No classes this day", th: "ไม่มีคลาสในวันนี้" },

  // schedule action errors
  err_capacity_below_booked: {
    en: "Capacity can’t be below the number already booked.",
    th: "ความจุต้องไม่น้อยกว่าจำนวนที่จองแล้ว",
  },
  err_has_bookings: {
    en: "This class has bookings — cancel those first.",
    th: "คลาสนี้มีการจองอยู่ — ยกเลิกการจองก่อน",
  },
  err_invalid_instructor: {
    en: "Please choose a valid instructor.",
    th: "กรุณาเลือกผู้สอนที่ถูกต้อง",
  },
  err_already_cancelled: {
    en: "This class is already cancelled.",
    th: "คลาสนี้ถูกยกเลิกไปแล้ว",
  },

  // ───────────────────────── admin Schedule template editor (recurring weekly template) ─────────────────────────
  // The "Manage template" control sits next to "Load from baseline" on the Schedule
  // screen and opens a Mon→Sun editor of the recurring template slots.
  manage_template: { en: "Manage template", th: "จัดการเทมเพลต" },
  manage_template_title: { en: "Weekly template", th: "เทมเพลตประจำสัปดาห์" },
  manage_template_sub: {
    en: "The recurring weekly classes that “Load from baseline” generates.",
    th: "คลาสประจำสัปดาห์ที่ “โหลดจากเทมเพลต” จะสร้างให้",
  },
  template_slot: { en: "Template slot", th: "ช่วงคลาสในเทมเพลต" },
  add_slot: { en: "Add slot", th: "เพิ่มช่วงคลาส" },
  add_slot_title: { en: "Add template slot", th: "เพิ่มช่วงคลาสในเทมเพลต" },
  edit_slot: { en: "Edit slot", th: "แก้ไขช่วงคลาส" },
  edit_slot_title: { en: "Edit template slot", th: "แก้ไขช่วงคลาสในเทมเพลต" },
  remove_slot: { en: "Remove slot", th: "ลบช่วงคลาส" },
  remove_slot_confirm: {
    en: "Remove this {time} {type} slot from the weekly template?",
    th: "ลบช่วงคลาส {type} เวลา {time} ออกจากเทมเพลตประจำสัปดาห์หรือไม่?",
  },
  slot_day: { en: "Day", th: "วัน" },
  slot_time: { en: "Time", th: "เวลา" },
  slot_type: { en: "Type", th: "ประเภท" },
  slot_duration: { en: "Duration", th: "ระยะเวลา" },
  slot_capacity: { en: "Capacity", th: "จำนวนที่รับ" },
  slot_instructor: { en: "Instructor", th: "ผู้สอน" },
  instructor_any: { en: "Any instructor", th: "ผู้สอนคนใดก็ได้" },
  template_empty_day: { en: "No slots this day", th: "ไม่มีช่วงคลาสในวันนี้" },
  template_empty: {
    en: "No template slots yet — add one to build the recurring week.",
    th: "ยังไม่มีช่วงคลาสในเทมเพลต — เพิ่มเพื่อสร้างสัปดาห์ประจำ",
  },
  toast_template_added: { en: "Template slot added", th: "เพิ่มช่วงคลาสแล้ว" },
  toast_template_updated: { en: "Template slot updated", th: "แก้ไขช่วงคลาสแล้ว" },
  toast_template_removed: { en: "Template slot removed", th: "ลบช่วงคลาสแล้ว" },
  // copy a slot / a whole day onto other weekdays (saves re-entering each class)
  copy_slot: { en: "Copy", th: "คัดลอก" },
  copy_day: { en: "Copy day", th: "คัดลอกทั้งวัน" },
  copy_slot_title: { en: "Copy class to other days", th: "คัดลอกคลาสไปวันอื่น" },
  copy_day_title: { en: "Copy day to other days", th: "คัดลอกทั้งวันไปวันอื่น" },
  copy_to_days: { en: "Copy to", th: "คัดลอกไปยัง" },
  copy_source_day: { en: "{n} classes from {day}", th: "{n} คลาสจาก{day}" },
  toast_template_copied: { en: "Copied {n} classes", th: "คัดลอก {n} คลาสแล้ว" },
  toast_template_copy_none: {
    en: "Those days already have these classes.",
    th: "วันเหล่านั้นมีคลาสเหล่านี้อยู่แล้ว",
  },
  err_template_invalid: {
    en: "Please check the slot details and try again.",
    th: "กรุณาตรวจสอบรายละเอียดช่วงคลาสแล้วลองใหม่",
  },
  err_template_unknown: {
    en: "This template slot no longer exists.",
    th: "ไม่พบช่วงคลาสนี้ในเทมเพลตแล้ว",
  },
  err_template_unknown_instructor: {
    en: "Please choose a valid instructor.",
    th: "กรุณาเลือกผู้สอนที่ถูกต้อง",
  },
  err_template_save: {
    en: "Couldn’t save this slot. Please try again.",
    th: "บันทึกช่วงคลาสไม่สำเร็จ กรุณาลองใหม่",
  },

  // ───────────────────────── admin Bookings & waitlist control (admin-more.jsx) ─────────────────────────
  // tabs + table headers
  all_bookings: { en: "All bookings", th: "การจองทั้งหมด" },
  status: { en: "Status", th: "สถานะ" },
  schedule_col: { en: "Schedule", th: "ตารางคลาส" },
  // booking status labels (mirror admin-data.jsx A.booked / A.confirmed)
  booked: { en: "Booked", th: "จองแล้ว" },
  confirmed: { en: "Confirmed", th: "ยืนยันแล้ว" },
  // waitlist card — live confirm-window badge ("22m confirm window"); {mins} is
  // the whole minutes left on the live offer (server-derived).
  confirm_window: { en: "confirm window", th: "เวลายืนยัน" },
  // empty states for each tab
  no_bookings: { en: "No bookings to show", th: "ไม่มีการจอง" },
  no_waitlist: { en: "No one is waiting on a full class", th: "ไม่มีคิวรอในคลาสที่เต็ม" },

  // booking detail drawer
  booking_detail: { en: "Booking", th: "การจอง" },
  customer: { en: "Customer", th: "ลูกค้า" },
  class_label: { en: "Class", th: "คลาส" },
  credit_cost: { en: "Class cost", th: "คลาสที่ใช้" },
  checked_in_label: { en: "Checked in", th: "เช็คอินแล้ว" },
  not_checked_in: { en: "Not checked in", th: "ยังไม่เช็คอิน" },
  cancel_booking: { en: "Cancel booking", th: "ยกเลิกการจอง" },
  // cancel eligibility note in the drawer ({hours} = the booking's free window,
  // {cost} = the credits returned/kept). free → refunds; otherwise kept.
  cancel_free_note: {
    en: "Within the free window — cancelling returns {cost} to the pool.",
    th: "อยู่ในช่วงยกเลิกฟรี — ยกเลิกแล้วคืน {cost} เข้าคลาสรวม",
  },
  cancel_keep_note: {
    en: "Past the {hours} window — the {cost} class cost is kept.",
    th: "เลยช่วง {hours} แล้ว — คลาส {cost} จะถูกหัก",
  },
  // admin refund override toggle (goodwill refund / withhold)
  refund_override: { en: "Refund classes anyway", th: "คืนคลาสให้แม้เลยกำหนด" },
  refund_override_hint: {
    en: "Override the policy and return the class cost to the customer.",
    th: "ข้ามนโยบายและคืนคลาสให้ลูกค้า",
  },

  // admin reschedule (front desk moves a customer's booking to another time; not
  // bound by the 6h customer window — atomic refund-old + debit-new server-side)
  reschedule_booking: { en: "Reschedule", th: "เลื่อนเวลา" },
  resched_admin_title: { en: "Reschedule booking", th: "เลื่อนการจอง" },
  resched_admin_pick: {
    en: "Choose a new time for this customer",
    th: "เลือกเวลาใหม่ให้ลูกค้ารายนี้",
  },
  no_other_times: {
    en: "No other times available for this class type.",
    th: "ไม่มีเวลาอื่นสำหรับคลาสประเภทนี้",
  },
  toast_reschedule_done: {
    en: "Booking rescheduled",
    th: "เลื่อนการจองเรียบร้อยแล้ว",
  },
  toast_reschedule_failed: {
    en: "Couldn’t reschedule this booking. Please try again.",
    th: "เลื่อนการจองไม่สำเร็จ กรุณาลองใหม่",
  },
  // toasts after an action
  toast_cancel_refunded: {
    en: "Booking cancelled — {cost} returned",
    th: "ยกเลิกการจองแล้ว — คืน {cost}",
  },
  toast_cancel_kept: {
    en: "Booking cancelled — class kept",
    th: "ยกเลิกการจองแล้ว — หักคลาส",
  },
  toast_cancel_failed: {
    en: "Couldn’t cancel this booking. Please try again.",
    th: "ยกเลิกการจองไม่สำเร็จ กรุณาลองใหม่",
  },
  toast_notified: {
    en: "Notified the next person in the queue",
    th: "แจ้งเตือนคนถัดไปในคิวแล้ว",
  },
  toast_notify_no_head: {
    en: "No one left to notify in this queue",
    th: "ไม่มีคนให้แจ้งเตือนในคิวนี้",
  },
  toast_notify_failed: {
    en: "Couldn’t notify the queue. Please try again.",
    th: "แจ้งเตือนคิวไม่สำเร็จ กรุณาลองใหม่",
  },

  // ───────────────────────── admin Members / Customers & households (admin-more.jsx) ─────────────────────────
  // page header + search
  search_members: { en: "Search members…", th: "ค้นหาสมาชิก…" },
  // PageTitle sub — {n} interpolated with the customer count.
  total_members: { en: "{n} total members", th: "สมาชิกทั้งหมด {n} คน" },
  // table column headers (member/house/sharing reuse existing keys; credits below)
  credits: { en: "Classes", th: "คลาส" },
  sharing: { en: "Sharing", th: "แบ่งปันคลาส" },
  active: { en: "Active", th: "ใช้งาน" },
  expiring: { en: "Expiring soon", th: "ใกล้หมดอายุ" },
  // credits cell — "8 hrs", and the expiry sub line "till 24 Jun".
  hrs: { en: "classes", th: "คลาส" },
  expiring_soon: { en: "Expiring soon", th: "ใกล้หมดอายุ" },
  expires_till: { en: "till {date}", th: "ถึง {date}" },
  // detail drawer
  expires_on: { en: "expires {date}", th: "หมดอายุ {date}" },
  in_house: { en: "{n} in house", th: "{n} คนในบ้าน" },
  shared_group: { en: "Shared group", th: "กลุ่มแบ่งปัน" },
  this_member: { en: "This member", th: "คนนี้" },
  share_note_member: {
    en: "Hours are shared without limit across this house number.",
    th: "สมาชิกแบ่งปันคลาสได้ไม่จำกัดกับคนในบ้านเลขที่เดียวกัน",
  },
  share_note_guest: {
    en: "Guest account — classes are non-transferable and cannot be shared.",
    th: "ลูกค้าทั่วไป — คลาสโอนหรือแบ่งปันไม่ได้",
  },
  // add-customer form
  add_customer: { en: "Add customer", th: "เพิ่มลูกค้า" },
  customer_name: { en: "Name", th: "ชื่อ" },
  phone_label: { en: "Phone", th: "เบอร์โทร" },
  tier_member: { en: "Member", th: "สมาชิก" },
  tier_guest: { en: "Guest", th: "ทั่วไป" },
  house_number: { en: "House number", th: "บ้านเลขที่" },
  // add-customer placeholders + a11y
  ph_customer_name: { en: "e.g. Pim Srisai", th: "เช่น พิม ศรีใส" },
  ph_phone: { en: "e.g. 081 234 5678", th: "เช่น 081 234 5678" },
  ph_house_number: { en: "e.g. A-114", th: "เช่น A-114" },
  tier_label: { en: "Customer type", th: "ประเภทลูกค้า" },
  save_customer: { en: "Save customer", th: "บันทึกลูกค้า" },
  no_members: { en: "No customers match your search", th: "ไม่พบลูกค้าที่ตรงกับการค้นหา" },
  // Admin attaches a transfer slip for the customer (2026-10-08).
  slip_attach_title: { en: "Attach transfer slip", th: "แนบสลิปโอนเงิน" },
  slip_attach_hint: {
    en: "Customer paid but sent the slip another way (e.g. LINE)? Attach it here — the payment is approved and the classes added right away.",
    th: "ลูกค้าโอนแล้วแต่ส่งสลิปมาทางอื่น เช่น LINE แนบสลิปที่นี่ได้เลย ระบบจะอนุมัติและเพิ่มคลาสให้ลูกค้าทันที",
  },
  slip_attach_choose: { en: "Choose slip image", th: "เลือกรูปสลิป" },
  slip_attach_change: { en: "Change image", th: "เปลี่ยนรูป" },
  slip_attach_confirm: { en: "Attach slip & approve", th: "แนบสลิปและอนุมัติ" },
  slip_attached_toast: { en: "Slip attached — classes added", th: "แนบสลิปแล้ว เพิ่มคลาสให้ลูกค้าเรียบร้อย" },
  err_not_payable: { en: "This sale is already paid or cancelled", th: "รายการนี้ชำระแล้วหรือถูกยกเลิกแล้ว" },
  slip_attach_hint_paid: {
    en: "This sale is already paid. Attach the transfer slip to keep it as proof — no classes are added again.",
    th: "รายการนี้ชำระแล้ว แนบสลิปเพื่อเก็บเป็นหลักฐานได้ ระบบจะไม่เพิ่มคลาสซ้ำ",
  },
  slip_attach_save: { en: "Save slip", th: "บันทึกสลิป" },
  slip_saved_toast: { en: "Slip saved", th: "บันทึกสลิปแล้ว" },
  err_has_slip: { en: "This sale already has a slip", th: "รายการนี้มีสลิปแล้ว" },
  // Households screen (2026-10-05) — house-first view of who shares which classes.
  hh_subtitle: { en: "{n} houses", th: "ทั้งหมด {n} บ้าน" },
  hh_search: { en: "Search house number, name or phone…", th: "ค้นหาบ้านเลขที่ ชื่อ หรือเบอร์โทร…" },
  hh_none: { en: "No houses match your search", th: "ไม่พบบ้านเลขที่ที่ตรงกับการค้นหา" },
  hh_members: { en: "People in this house", th: "สมาชิกในบ้าน" },
  hh_no_members_badge: { en: "No members", th: "ไม่มีสมาชิก" },
  hh_no_members: {
    en: "Nobody is in this house, so its classes can't be used. Add someone to this house number on the Members page.",
    th: "ไม่มีใครอยู่ในบ้านเลขที่นี้ คลาสที่เหลือจึงไม่มีใครใช้ได้ เพิ่มลูกค้าเข้าบ้านเลขที่นี้ได้ที่หน้าสมาชิก",
  },
  hh_edit_hint: {
    en: "To add or move someone, edit their house number on the Members page.",
    th: "เพิ่มหรือย้ายคนเข้าบ้าน ให้แก้บ้านเลขที่ของลูกค้าที่หน้าสมาชิก",
  },
  hh_classes_left: { en: "Classes left in this house", th: "คลาสคงเหลือของบ้านนี้" },
  hh_packages: { en: "Packages", th: "แพ็กเกจ" },
  hh_no_classes: { en: "No classes left", th: "ไม่มีคลาสคงเหลือ" },
  hh_not_started: { en: "Not started yet", th: "ยังไม่เริ่มนับวันหมดอายุ" },
  hh_of_total: { en: "{left} of {total} left", th: "เหลือ {left} จาก {total}" },
  hh_people: { en: "{n} people", th: "{n} คน" },
  hh_delete: { en: "Delete this house", th: "ลบบ้านเลขที่นี้" },
  hh_delete_confirm_title: { en: "Delete house {house}?", th: "ลบบ้านเลขที่ {house}?" },
  hh_delete_confirm_classes: {
    en: "The {n} classes left in this house will be written off and can't be used. Past purchases and bookings stay in the records.",
    th: "คลาสที่เหลือ {n} คลาสในบ้านนี้จะถูกตัดออกและใช้ไม่ได้อีก ประวัติการซื้อและการจองเดิมยังเก็บไว้ตามเดิม",
  },
  hh_delete_confirm_empty: {
    en: "This house has no classes left. It will be removed from the list.",
    th: "บ้านนี้ไม่มีคลาสคงเหลือ จะถูกนำออกจากรายการ",
  },
  hh_delete_confirm_btn: { en: "Delete house", th: "ลบบ้าน" },
  hh_delete_has_members: {
    en: "Someone lives in this house now — move them out on the Members page first.",
    th: "มีลูกค้าอยู่ในบ้านนี้ ย้ายลูกค้าออกที่หน้าสมาชิกก่อน",
  },
  // toasts / errors
  toast_customer_added: { en: "Customer added", th: "เพิ่มลูกค้าแล้ว" },
  toast_customer_removed: { en: "Customer removed", th: "ลบลูกค้าแล้ว" },
  toast_customer_updated: { en: "Customer updated", th: "บันทึกข้อมูลลูกค้าแล้ว" },
  // Covers name, phone, customer type and house number (2026-09-08) — the label
  // used to name only the first two.
  edit_customer: { en: "Edit customer details", th: "แก้ไขข้อมูลลูกค้า" },
  remove_customer: { en: "Remove customer", th: "ลบลูกค้า" },
  remove_customer_confirm_title: { en: "Remove this customer?", th: "ลบลูกค้ารายนี้?" },
  remove_customer_confirm_body: {
    en: "Their upcoming bookings will be cancelled and refunded to the pool, their LINE account unlinked, and personal details removed. Payment and class history is kept for the records. This can't be undone.",
    th: "การจองที่กำลังจะมาถึงจะถูกยกเลิกและคืนคลาสเข้าพูล บัญชี LINE จะถูกยกเลิกการเชื่อมต่อ และข้อมูลส่วนตัวจะถูกลบ ประวัติการชำระเงินและคลาสจะถูกเก็บไว้สำหรับบัญชี การกระทำนี้ไม่สามารถย้อนกลับได้",
  },
  remove_customer_confirm_btn: { en: "Remove customer", th: "ยืนยันลบ" },
  remove_customer_already: { en: "This customer is already removed", th: "ลูกค้ารายนี้ถูกลบไปแล้ว" },
  err_phone_taken: {
    en: "That phone number is already registered.",
    th: "เบอร์โทรนี้ถูกใช้ไปแล้ว",
  },
  err_add_customer: {
    en: "Couldn’t add this customer. Please check the details and try again.",
    th: "เพิ่มลูกค้าไม่สำเร็จ กรุณาตรวจสอบข้อมูลแล้วลองใหม่",
  },

  // ───────────────────────── admin customer credit-transaction history (Members drawer) ─────────────────────────
  // section heading below the credits + adjust-credits control
  ledger_title: { en: "Class transactions", th: "ประวัติคลาส" },
  // reason labels (mirror lib/admin/members.ts LedgerReason)
  ledger_booking: { en: "Class booking", th: "จองคลาส" },
  ledger_cancel_refund: { en: "Cancellation refund", th: "คืนคลาสจากการยกเลิก" },
  ledger_purchase: { en: "Package purchase", th: "ซื้อแพ็กเกจ" },
  ledger_adjustment: { en: "Manual adjustment", th: "ปรับด้วยตนเอง" },
  ledger_promo: { en: "Free trial class (1+1)", th: "คลาสทดลองฟรี (1+1)" },
  ledger_purchase_cancelled: { en: "Sale cancelled", th: "ยกเลิกการขาย" },
  // Customer drawer — balance by class type (2026-10-14).
  credits_by_type: { en: "Classes by type", th: "คลาสแยกตามประเภท" },
  starts_at_first_class: { en: "Starts from first class", th: "เริ่มนับวันหมดอายุตั้งแต่คลาสแรก" },
  plus_not_started: { en: "+{n} not started", th: "อีก {n} คลาสยังไม่เริ่มนับ" },
  // running-balance caption + empty state + loading
  ledger_running_balance: { en: "Balance: {n}", th: "คงเหลือ: {n}" },
  ledger_empty: { en: "No transactions yet", th: "ยังไม่มีรายการ" },
  ledger_loading: { en: "Loading transactions…", th: "กำลังโหลดรายการ…" },

  // ───────────────────────── admin Payments & POS (admin-more.jsx PaymentsScreen + admin-mobile-pos.jsx) ─────────────────────────
  // stat tiles
  revenue_mtd: { en: "Revenue · month", th: "รายได้ · เดือนนี้" },
  pkg_sales: { en: "Package sales", th: "ยอดขายแพ็กเกจ" },
  this_month: { en: "this month", th: "เดือนนี้" },
  pending: { en: "Pending", th: "รอชำระ" },
  new_members: { en: "New members", th: "สมาชิกใหม่" },
  // payments table column headers (member/amount/status reuse existing keys)
  pos_method: { en: "Method", th: "วิธีชำระ" },
  // charge status labels (green = paid, amber = pending / in review, rose = rejected)
  paid: { en: "Paid", th: "ชำระแล้ว" },
  // table empty state
  no_payments: { en: "No payments yet", th: "ยังไม่มีการชำระเงิน" },

  // slip verification queue (Feature 3) — admin reviews customer-uploaded slips
  admin_review_queue: { en: "Awaiting verification", th: "รอตรวจสอบ" },
  admin_view_slip: { en: "View slip", th: "ดูสลิป" },
  admin_slip_review_title: { en: "Verify payment slip", th: "ตรวจสอบสลิปการชำระเงิน" },
  admin_approve: { en: "Approve", th: "อนุมัติ" },
  admin_reject: { en: "Reject", th: "ปฏิเสธ" },
  admin_reject_reason: { en: "Reason (optional)", th: "เหตุผล (ไม่บังคับ)" },
  admin_reject_reason_ph: {
    en: "e.g. Amount doesn’t match",
    th: "เช่น ยอดเงินไม่ตรงกัน",
  },
  admin_slip_alt: { en: "Payment slip from {name}", th: "สลิปการชำระเงินจาก {name}" },
  // toasts after an admin review decision
  admin_slip_approved: { en: "Slip approved — classes added", th: "อนุมัติสลิปแล้ว — เพิ่มคลาสแล้ว" },
  admin_slip_rejected: { en: "Slip rejected", th: "ปฏิเสธสลิปแล้ว" },
  admin_slip_review_failed: {
    en: "Couldn’t complete this review. Please try again.",
    th: "ตรวจสอบไม่สำเร็จ กรุณาลองใหม่",
  },
  admin_slip_loading: { en: "Loading slip…", th: "กำลังโหลดสลิป…" },

  // POS flow
  pos_new_sale: { en: "New sale", th: "ขายใหม่" },
  pos_pick_package: { en: "Pick a package", th: "เลือกแพ็กเกจ" },
  pos_assign_customer: { en: "Assign a customer", th: "เลือกลูกค้า" },
  pos_select_customer: { en: "Select customer", th: "เลือกลูกค้า" },
  pos_method_cash: { en: "Cash", th: "เงินสด" },
  pos_method_promptpay: { en: "PromptPay", th: "พร้อมเพย์" },
  pos_complete_sale: { en: "Complete sale", th: "ยืนยันการขาย" },
  pos_receipt: { en: "Sale complete", th: "ขายสำเร็จ" },
  pos_sale_done: { en: "Done", th: "เสร็จสิ้น" },
  // receipt line: "+{hours} classes → {name}" (credits added to the chosen customer)
  pos_credited_to: { en: "+{hours} classes → {name}", th: "+{hours} คลาส → {name}" },

  // POS errors (keyed off the posSellPackage / posConfirmPayment failure codes)
  err_unknown_customer: {
    en: "This customer no longer exists. Please choose another.",
    th: "ไม่พบลูกค้ารายนี้แล้ว กรุณาเลือกใหม่",
  },
  err_pos_sale: {
    en: "Couldn’t complete this sale. Please try again.",
    th: "ทำรายการขายไม่สำเร็จ กรุณาลองใหม่",
  },

  // ───────────────────────── admin Instructors & availability (admin-more.jsx InstructorsScreen + admin-mobile-more.jsx MInstructors / MAvailEditor) ─────────────────────────
  // page header sub (desktop PageTitle sub = A.today_long)
  instr_today_long: { en: "Today’s schedule & availability", th: "ตารางสอน · ตารางว่าง วันนี้" },
  // instructor card subline — "{classes} classes · {attendees} attendees"
  instr_card_sub: { en: "{classes} classes · {attendees} attendees", th: "{classes} คลาส · {attendees} ผู้เข้าเรียน" },
  // availability badges (top-right of the card)
  available: { en: "Available", th: "ว่าง" },
  day_off: { en: "Day off", th: "วันหยุด" },
  // "Today" availability row label + the empty-availability inline note
  avail_today: { en: "Today", th: "วันนี้" },
  // editor entry button + drawer title
  edit_avail: { en: "Edit availability", th: "แก้ไขตารางว่าง" },
  edit_avail_sub: { en: "Weekly availability", th: "ตารางว่างรายสัปดาห์" },
  // editor controls
  add_hours: { en: "Add time slot", th: "เพิ่มช่วงเวลา" },
  remove_range: { en: "Remove time range", th: "ลบช่วงเวลา" },
  day_on_off: { en: "Toggle {day}", th: "เปิด/ปิด {day}" },
  save: { en: "Save", th: "บันทึก" },
  // save error states (keyed off setInstructorAvailability failure codes)
  err_avail_save: {
    en: "Couldn’t save availability. Please try again.",
    th: "บันทึกตารางว่างไม่สำเร็จ กรุณาลองใหม่",
  },
  err_unknown_instructor: {
    en: "This instructor no longer exists.",
    th: "ไม่พบผู้สอนรายนี้แล้ว",
  },
  // overlap warning — names the offending day(s); blocks Save until resolved
  err_avail_overlap: {
    en: "Overlapping time ranges on:",
    th: "ช่วงเวลาซ้อนกันใน:",
  },

  // instructor CRUD (add / edit / remove) — Owner-only
  add_instructor: { en: "Add instructor", th: "เพิ่มผู้สอน" },
  edit_instructor: { en: "Edit instructor", th: "แก้ไขผู้สอน" },
  edit_instructor_a11y: { en: "Edit {name}", th: "แก้ไข {name}" },
  add_instructor_title: { en: "Add instructor", th: "เพิ่มผู้สอน" },
  instr_name_en: { en: "Name (English)", th: "ชื่อ (อังกฤษ)" },
  instr_name_th: { en: "Name (Thai)", th: "ชื่อ (ไทย)" },
  instr_tag: { en: "Tag (optional)", th: "ป้ายกำกับ (ไม่บังคับ)" },
  ph_instr_name_en: { en: "e.g. Kru Mai", th: "เช่น Kru Mai" },
  ph_instr_name_th: { en: "e.g. ครูใหม่", th: "เช่น ครูใหม่" },
  ph_instr_tag: { en: "e.g. Reformer specialist", th: "เช่น ผู้เชี่ยวชาญรีฟอร์มเมอร์" },
  save_instructor: { en: "Save instructor", th: "บันทึกผู้สอน" },
  remove_instructor: { en: "Remove", th: "ลบ" },
  remove_instructor_a11y: { en: "Remove {name}", th: "ลบ {name}" },
  remove_instructor_confirm: {
    en: "Remove {name}? Their past classes & availability are kept.",
    th: "ลบ {name} ใช่ไหม คลาสที่ผ่านมาและตารางว่างจะยังถูกเก็บไว้",
  },
  confirm_remove: { en: "Remove", th: "ลบ" },
  // toasts
  toast_instructor_added: { en: "Instructor added", th: "เพิ่มผู้สอนแล้ว" },
  toast_instructor_updated: { en: "Instructor updated", th: "อัปเดตผู้สอนแล้ว" },
  toast_instructor_removed: { en: "Instructor removed", th: "ลบผู้สอนแล้ว" },
  // CRUD errors
  err_instr_id_taken: {
    en: "That name is already taken. Please use a different one.",
    th: "ชื่อนี้ถูกใช้ไปแล้ว กรุณาใช้ชื่ออื่น",
  },
  err_instr_invalid: {
    en: "Please check the details and try again.",
    th: "กรุณาตรวจสอบข้อมูลแล้วลองใหม่",
  },
  err_instr_save: {
    en: "Couldn’t save this instructor. Please try again.",
    th: "บันทึกผู้สอนไม่สำเร็จ กรุณาลองใหม่",
  },
  err_instr_remove: {
    en: "Couldn’t remove this instructor. Please try again.",
    th: "ลบผู้สอนไม่สำเร็จ กรุณาลองใหม่",
  },

  // full weekday names for the availability editor (EN short Mon..Sun; TH from DAYS_TH)
  day_mon: { en: "Mon", th: "จันทร์" },
  day_tue: { en: "Tue", th: "อังคาร" },
  day_wed: { en: "Wed", th: "พุธ" },
  day_thu: { en: "Thu", th: "พฤหัส" },
  day_fri: { en: "Fri", th: "ศุกร์" },
  day_sat: { en: "Sat", th: "เสาร์" },
  day_sun: { en: "Sun", th: "อาทิตย์" },

  // ───────────────────────── admin Sales history & CSV export (Group D #1, Owner-only) ─────────────────────────
  admin_sales: { en: "Sales", th: "ยอดขาย" },
  sales_history: { en: "Sales history", th: "ประวัติการขาย" },
  sales_range_from: { en: "From", th: "ตั้งแต่" },
  sales_range_to: { en: "To", th: "ถึง" },
  sales_download_csv: { en: "Download CSV", th: "ดาวน์โหลด CSV" },
  sales_col_customer: { en: "Customer", th: "ลูกค้า" },
  sales_col_package: { en: "Package", th: "แพ็กเกจ" },
  sales_col_method: { en: "Method", th: "วิธีชำระ" },
  sales_col_amount: { en: "Amount", th: "จำนวนเงิน" },
  sales_col_status: { en: "Status", th: "สถานะ" },
  sales_empty: {
    en: "No sales in this date range",
    th: "ไม่มีการขายในช่วงวันที่นี้",
  },
  // quick-pick range presets
  range_today: { en: "Today", th: "วันนี้" },
  range_week: { en: "This week", th: "สัปดาห์นี้" },
  range_month: { en: "This month", th: "เดือนนี้" },
  range_year: { en: "This year", th: "ปีนี้" },

  // ───────────────────────── admin Adjust credits (Group D #8, Owner-only, in the Members drawer) ─────────────────────────
  adjust_credits: { en: "Adjust classes", th: "ปรับคลาส" },
  adjust_amount: { en: "Amount (classes)", th: "จำนวน (คลาส)" },
  adjust_add: { en: "Add", th: "เพิ่ม" },
  adjust_subtract: { en: "Subtract", th: "ลด" },
  adjust_note: { en: "Note", th: "หมายเหตุ" },
  adjust_confirm: { en: "Apply adjustment", th: "ยืนยันการปรับ" },
  adjust_select_package: { en: "Package", th: "แพ็กเกจ" },
  adjust_no_packages: {
    en: "This customer has no adjustable packages.",
    th: "ลูกค้ารายนี้ไม่มีแพ็กเกจที่ปรับได้",
  },
  adjust_note_ph: {
    en: "e.g. Goodwill class for a cancelled class",
    th: "เช่น คลาสชดเชยจากคลาสที่ยกเลิก",
  },
  toast_credit_adjusted: { en: "Classes adjusted", th: "ปรับคลาสแล้ว" },
  err_negative_balance: {
    en: "That would take the balance below zero.",
    th: "การปรับนี้จะทำให้ยอดคลาสติดลบ",
  },
  err_adjust_credits: {
    en: "Couldn’t adjust classes. Please try again.",
    th: "ปรับคลาสไม่สำเร็จ กรุณาลองใหม่",
  },

  // ───────── admin · package catalog management (owner-only CRUD) ─────────
  admin_packages: { en: "Packages", th: "แพ็กเกจ" },
  admin_visibility: { en: "Booking windows", th: "ช่วงเวลาเปิดจอง" },
  cat_title: { en: "Packages", th: "แพ็กเกจ" },
  cat_subtitle: { en: "What customers can buy", th: "แพ็กเกจที่ลูกค้าซื้อได้" },
  cat_add: { en: "Add package", th: "เพิ่มแพ็กเกจ" },
  cat_edit: { en: "Edit package", th: "แก้ไขแพ็กเกจ" },
  cat_active: { en: "On sale", th: "เปิดขาย" },
  cat_archived: { en: "Archived", th: "เก็บถาวร" },
  cat_show_archived: { en: "Show archived", th: "แสดงที่เก็บถาวร" },
  cat_archive: { en: "Archive", th: "เก็บถาวร" },
  cat_restore: { en: "Put back on sale", th: "นำกลับมาขาย" },
  // Delete is a DIFFERENT affordance from Archive: it removes the package entirely
  // when it was never sold; if it has past purchases the server archives it instead.
  cat_delete: { en: "Delete", th: "ลบ" },
  cat_delete_confirm: {
    en: "Delete this package for good? If it has past purchases it will be archived instead, so nothing sold breaks.",
    th: "ลบแพ็กเกจนี้อย่างถาวรหรือไม่? หากมีการซื้อที่ผ่านมา ระบบจะเก็บถาวรแทนเพื่อไม่ให้กระทบสิ่งที่ขายไปแล้ว",
  },
  cat_id: { en: "Package ID", th: "รหัสแพ็กเกจ" },
  cat_id_hint: {
    en: "Permanent — used by every past purchase. Cannot be changed later.",
    th: "ถาวร — ใช้อ้างอิงการซื้อทั้งหมดที่ผ่านมา แก้ไขภายหลังไม่ได้",
  },
  cat_category: { en: "Class type", th: "ประเภทคลาส" },
  cat_category_hint: {
    en: "Decides which class balance this tops up. Cannot be changed later.",
    th: "กำหนดว่าจะเติมคลาสประเภทใด แก้ไขภายหลังไม่ได้",
  },
  cat_hours: { en: "Classes granted", th: "คลาสที่ได้รับ" },
  cat_price: { en: "Price (THB)", th: "ราคา (บาท)" },
  cat_per_hour: { en: "Per class", th: "ต่อคลาส" },
  cat_validity: { en: "Validity", th: "อายุการใช้งาน" },
  // Structured-validity unit labels (2026-07-23) for the number + unit picker.
  validity_unit_day: { en: "days", th: "วัน" },
  validity_unit_month: { en: "months", th: "เดือน" },
  cat_tag: { en: "Badge (optional)", th: "ป้ายกำกับ (ไม่บังคับ)" },
  cat_tag_none: { en: "No badge", th: "ไม่มีป้าย" },
  cat_tag_popular: { en: "Popular", th: "ยอดนิยม" },
  cat_tag_best_value: { en: "Best value", th: "คุ้มที่สุด" },
  cat_tag_promo: { en: "Trial", th: "ทดลองเล่น" },
  cat_label_en: { en: "Name (English)", th: "ชื่อ (อังกฤษ)" },
  cat_label_th: { en: "Name (Thai)", th: "ชื่อ (ไทย)" },
  ph_cat_id: { en: "e.g. p20", th: "เช่น p20" },
  ph_cat_label_en: { en: "e.g. 20 classes", th: "เช่น 20 classes" },
  ph_cat_label_th: { en: "e.g. 20 คลาส", th: "เช่น 20 คลาส" },
  cat_archive_confirm: {
    en: "Archived packages stop being sold, but past purchases keep working.",
    th: "แพ็กเกจที่เก็บถาวรจะหยุดขาย แต่การซื้อที่ผ่านมายังใช้งานได้ตามปกติ",
  },
  cat_promo_warning: {
    en: "This package powers the 1+1 free-trial offer. Archiving it turns the offer off.",
    th: "แพ็กเกจนี้ผูกกับโปรโมชั่นทดลอง 1 แถม 1 หากเก็บถาวรโปรโมชั่นจะปิดลง",
  },
  toast_cat_created: { en: "Package added", th: "เพิ่มแพ็กเกจแล้ว" },
  toast_cat_updated: { en: "Package updated", th: "อัปเดตแพ็กเกจแล้ว" },
  toast_cat_archived: { en: "Package archived", th: "เก็บแพ็กเกจถาวรแล้ว" },
  toast_cat_restored: { en: "Package back on sale", th: "นำแพ็กเกจกลับมาขายแล้ว" },
  // deleteCatalogItem outcomes: hard-deleted vs archived-instead (had references).
  toast_cat_deleted: { en: "Package deleted", th: "ลบแพ็กเกจแล้ว" },
  toast_cat_archived_instead: {
    en: "Package archived — it has past purchases, so it can't be deleted.",
    th: "เก็บแพ็กเกจถาวรแทน — มีการซื้อที่ผ่านมา จึงลบไม่ได้",
  },
  err_cat_id_taken: {
    en: "That package ID is already used. Pick another.",
    th: "รหัสแพ็กเกจนี้ถูกใช้แล้ว กรุณาเลือกรหัสอื่น",
  },
  err_cat_id_invalid: {
    en: "Use lowercase letters, numbers and hyphens only (e.g. p20).",
    th: "ใช้ได้เฉพาะตัวอักษรพิมพ์เล็ก ตัวเลข และขีดกลาง (เช่น p20)",
  },
  err_cat_labels_required: {
    en: "Both the English and Thai names are required.",
    th: "ต้องกรอกชื่อทั้งภาษาอังกฤษและภาษาไทย",
  },
  err_cat_numbers: {
    en: "Classes must be a whole number above zero, and price a whole number.",
    th: "จำนวนคลาสต้องเป็นจำนวนเต็มมากกว่าศูนย์ และราคาต้องเป็นจำนวนเต็ม",
  },
  // {max} → the ceiling for the CURRENTLY SELECTED unit (days vs months differ).
  err_cat_validity_range: {
    en: "Validity must be a whole number between 1 and {max} for the unit you picked.",
    th: "อายุการใช้งานต้องเป็นจำนวนเต็มระหว่าง 1 ถึง {max} ตามหน่วยที่เลือก",
  },
  // ───────── admin: promo codes ─────────
  // The studio's booking rules, shown when booking (2026-09-27).
  // Studio rental head-count (2026-09-29).
  party_size_n: { en: "{n} people", th: "{n} คน" },
  party_size_one: { en: "1 person", th: "1 คน" },
  rental_capacity: { en: "Up to {n} people", th: "สูงสุด {n} คน" },
  rental_whole_studio: { en: "Whole studio", th: "เหมาทั้งสตู" },
  rental_party_title: { en: "How many people?", th: "มากี่คน" },
  rental_party_hint: {
    en: "The whole studio is yours for this slot. Use a rental credit of the same size.",
    th: "เหมาทั้งสตูดิโอในช่วงเวลานี้ ใช้เครดิตเช่าตามจำนวนคนที่มา",
  },
  rental_party_have: { en: "{n} left", th: "เหลือ {n}" },
  rental_party_none: { en: "No credit", th: "ไม่มีเครดิต" },
  err_party_size_required: {
    en: "Choose how many people the studio is for.",
    th: "กรุณาเลือกจำนวนคน",
  },
  err_wrong_party_size: {
    en: "That rental credit is for a different number of people. Each size can only be used for itself.",
    th: "เครดิตเช่านี้เป็นของจำนวนคนอื่น แต่ละขนาดใช้ได้เฉพาะขนาดนั้น",
  },
  err_rental_no_waitlist: {
    en: "This studio slot is already hired. Please choose another time.",
    th: "ช่วงเวลานี้มีผู้เช่าสตูแล้ว กรุณาเลือกเวลาอื่น",
  },
  book_another_seat: { en: "Book another seat", th: "จองเพิ่มอีกที่" },
  booking_terms_title: { en: "Before you book", th: "ข้อกำหนดและเงื่อนไข" },
  booking_terms_intro: {
    en: "Please read the studio’s class rules and tick to accept before booking.",
    th: "กรุณาอ่านข้อกำหนดของสตูดิโอ และติ๊กยอมรับก่อนจองคลาส",
  },
  booking_terms_reminder: {
    en: "A quick reminder of the studio’s class rules.",
    th: "ทบทวนข้อกำหนดของสตูดิโอก่อนจองคลาส",
  },
  booking_terms_agree: {
    en: "I have read and accept the class rules",
    th: "ฉันได้อ่านและยอมรับข้อกำหนดและเงื่อนไข",
  },
  booking_terms_confirm: { en: "Confirm booking", th: "ยืนยันการจอง" },
  err_booking_terms_outdated: {
    en: "The studio has just updated its class rules. Please read them again.",
    th: "สตูดิโอเพิ่งปรับข้อกำหนดใหม่ กรุณาอ่านอีกครั้ง",
  },
  err_booking_terms_required: {
    en: "Please accept the class rules to book.",
    th: "กรุณายอมรับข้อกำหนดก่อนจองคลาส",
  },
  booking_terms_editor_note: {
    en: "Publishing saves a new version, and every customer is asked to read and accept it again on their next booking. Bookings already made are not affected.",
    th: "การเผยแพร่จะบันทึกเป็นเวอร์ชันใหม่ และลูกค้าทุกคนจะต้องอ่านและยอมรับใหม่อีกครั้งในการจองครั้งถัดไป การจองที่ทำไปแล้วไม่ได้รับผลกระทบ",
  },
  settings_booking_terms_title: { en: "Booking terms", th: "ข้อกำหนดการจองคลาส" },
  settings_booking_terms_desc: {
    en: "The class rules customers accept when they book.",
    th: "ข้อกำหนดที่ลูกค้ายอมรับตอนจองคลาส",
  },
  // Class difficulty (2026-09-21). Shown on the schedule card and the class screen;
  // a class with no level shows nothing at all.
  level_basic: { en: "Basic", th: "พื้นฐาน" },
  level_intermediate: { en: "Intermediate", th: "ระดับกลาง" },
  level_advance: { en: "Advance", th: "ระดับสูง" },
  level_label: { en: "Level", th: "ระดับ" },
  level_none: { en: "Not stated", th: "ไม่ระบุ" },
  class_desc_label: { en: "About this class (optional)", th: "เกี่ยวกับคลาสนี้ (เลือกได้)" },
  class_desc_ph: {
    en: "What customers read on the class page",
    th: "ข้อความที่ลูกค้าจะเห็นในหน้ารายละเอียดคลาส",
  },
  class_desc_hint_week: {
    en: "For this class only. Leave blank to use the weekly template's text.",
    th: "ใช้เฉพาะคลาสนี้ ถ้าเว้นว่างจะใช้ข้อความจากตารางประจำสัปดาห์",
  },
  class_desc_hint_from_template: {
    en: "The grey text is this class's weekly template text — customers see it. Type here only to change it for this class.",
    th: "ข้อความสีเทาคือข้อความจากตารางประจำสัปดาห์ ลูกค้าเห็นข้อความนี้อยู่แล้ว พิมพ์ในช่องนี้เฉพาะเมื่อต้องการเปลี่ยนสำหรับคลาสนี้",
  },
  class_desc_hint_template: {
    en: "Shown on every class of this slot, including weeks already on the timetable. Leave blank for the standard text.",
    th: "แสดงในทุกคลาสของช่วงเวลานี้ รวมถึงสัปดาห์ที่สร้างไว้แล้ว ถ้าเว้นว่างจะใช้ข้อความมาตรฐาน",
  },
  level_hint: {
    en: "Shown to customers when they pick this class. Leave unstated and nothing is shown.",
    th: "แสดงให้ลูกค้าเห็นตอนเลือกคลาส ถ้าไม่ระบุจะไม่แสดงอะไร",
  },
  // Settings → Links & images (2026-09-17). The LINE rich menu points its buttons at
  // URLs, so the owner needs the addresses and somewhere to host artwork.
  settings_links_title: { en: "Links & images", th: "ลิงก์และรูปภาพ" },
  settings_links_desc: {
    en: "Addresses to paste into your LINE rich menu, and images to link to.",
    th: "ลิงก์สำหรับใส่ใน LINE rich menu และรูปภาพที่ต้องการลิงก์ถึง",
  },
  links_pages_title: { en: "Customer screens", th: "หน้าจอลูกค้า" },
  links_pages_hint: {
    en: "Paste one of these into a rich-menu button so the button opens that screen.",
    th: "คัดลอกไปใส่ในปุ่มของ rich menu เพื่อให้ปุ่มนั้นเปิดหน้าจอที่ต้องการ",
  },
  links_schedule: { en: "Class schedule", th: "ตารางคลาส" },
  links_schedule_desc: {
    en: "The week's classes — what most menus point at",
    th: "ตารางคลาสทั้งสัปดาห์ — ปุ่มส่วนใหญ่ชี้มาที่นี่",
  },
  links_buy: { en: "Buy packages", th: "ซื้อแพ็กเกจ" },
  links_buy_desc: { en: "Packages and promotions", th: "แพ็กเกจและโปรโมชั่น" },
  links_bookings: { en: "My bookings", th: "การจองของฉัน" },
  links_bookings_desc: { en: "What the customer has booked", th: "คลาสที่ลูกค้าจองไว้" },
  links_home: { en: "Home", th: "หน้าแรก" },
  links_home_desc: { en: "Balance and next class", th: "คลาสคงเหลือและคลาสถัดไป" },
  links_profile: { en: "Profile", th: "โปรไฟล์" },
  links_profile_desc: { en: "Account and household", th: "บัญชีและบ้านเลขที่" },
  links_images_title: { en: "Images", th: "รูปภาพ" },
  links_images_hint: {
    en: "Upload an image to get a link for it. Anyone with the link can view it, so don’t put anything private here.",
    th: "อัปโหลดรูปเพื่อรับลิงก์ ใครที่มีลิงก์ก็เปิดดูได้ จึงไม่ควรใส่รูปที่เป็นความลับ",
  },
  links_upload: { en: "Upload an image", th: "อัปโหลดรูป" },
  links_images_empty: { en: "No images yet", th: "ยังไม่มีรูป" },
  links_copy: { en: "Copy", th: "คัดลอก" },
  links_copied: { en: "Copied", th: "คัดลอกแล้ว" },
  links_uploaded: { en: "Image uploaded", th: "อัปโหลดรูปแล้ว" },
  links_delete: { en: "Delete", th: "ลบ" },
  links_deleted: { en: "Image deleted", th: "ลบรูปแล้ว" },
  links_delete_confirm: {
    en: "Delete this image for good? Anything already pointing at its link — a rich-menu button, a printed code — will stop working.",
    th: "ลบรูปนี้ถาวรหรือไม่? สิ่งที่ชี้ไปยังลิงก์นี้อยู่ เช่น ปุ่มใน rich menu หรือโค้ดที่พิมพ์ไปแล้ว จะใช้ไม่ได้",
  },
  err_upload_invalid: {
    en: "That file isn’t an image we can use. Try a PNG, JPG or WEBP.",
    th: "ไฟล์นี้ไม่ใช่รูปที่ใช้ได้ กรุณาใช้ PNG, JPG หรือ WEBP",
  },
  err_upload_too_large: {
    en: "That image is too large. The limit is 2 MB.",
    th: "รูปใหญ่เกินไป จำกัดไม่เกิน 2 MB",
  },
  err_upload_save: {
    en: "Could not save the image. Please try again.",
    th: "บันทึกรูปไม่สำเร็จ กรุณาลองใหม่อีกครั้ง",
  },
  err_copy_failed: {
    en: "Could not copy. Select the link and copy it by hand.",
    th: "คัดลอกไม่สำเร็จ กรุณาเลือกลิงก์แล้วคัดลอกเอง",
  },
  settings_promos_title: { en: "Promo codes", th: "โค้ดส่วนลด" },
  settings_promos_desc: {
    en: "Event discounts for pre-opening, soft opening and grand opening.",
    th: "ส่วนลดสำหรับงานเปิดร้าน พรีโอเพนนิ่ง ซอฟต์โอเพนนิ่ง และแกรนด์โอเพนนิ่ง",
  },
  promo_new: { en: "New code", th: "สร้างโค้ด" },
  promo_edit: { en: "Edit code", th: "แก้ไขโค้ด" },
  promo_code_label: { en: "Code", th: "โค้ด" },
  promo_code_hint: {
    en: "Letters, numbers and dashes, e.g. GRANDOPEN. Not case-sensitive for customers.",
    th: "ตัวอักษร ตัวเลข และขีดกลาง เช่น GRANDOPEN ลูกค้าพิมพ์ตัวเล็กหรือใหญ่ก็ได้",
  },
  promo_name_en: { en: "Name (English)", th: "ชื่อ (อังกฤษ)" },
  promo_name_th: { en: "Name (Thai)", th: "ชื่อ (ไทย)" },
  promo_kind: { en: "Discount", th: "ประเภทส่วนลด" },
  promo_kind_percent: { en: "Percent off", th: "ลดเป็นเปอร์เซ็นต์" },
  promo_kind_fixed: { en: "Baht off", th: "ลดเป็นบาท" },
  promo_value: { en: "Amount", th: "จำนวน" },
  // The window is checked against the moment of PURCHASE, so say so.
  promo_starts: { en: "Can be used from", th: "ใช้ซื้อได้ตั้งแต่" },
  promo_ends: { en: "Can be used until", th: "ใช้ซื้อได้ถึง" },
  promo_window_hint: {
    en: "The date the customer buys. Leave empty for no limit; the last day counts in full.",
    th: "นับจากวันที่ลูกค้าซื้อ เว้นว่างหากไม่จำกัด วันสุดท้ายใช้ได้ทั้งวัน",
  },
  promo_max_total: { en: "Total uses", th: "จำนวนครั้งทั้งหมด" },
  promo_max_total_hint: {
    en: "0 = unlimited. Use this for “first 30 people”.",
    th: "0 = ไม่จำกัด ใช้สำหรับ “30 คนแรก”",
  },
  promo_max_per_customer: { en: "Uses per customer", th: "ต่อลูกค้าหนึ่งคน" },
  promo_rules_title: { en: "Discount per class type", th: "ส่วนลดตามประเภทคลาส" },
  promo_rules_hint: {
    en: "Set an amount for each type this code covers. Leave a type blank and the code won’t work on it.",
    th: "ใส่จำนวนสำหรับประเภทที่โค้ดนี้ใช้ได้ เว้นว่างไว้หากไม่ต้องการให้ใช้กับประเภทนั้น",
  },
  promo_applies_to: { en: "Limit to one package", th: "จำกัดเฉพาะแพ็กเกจเดียว" },
  promo_applies_hint: {
    en: "Optional. Narrows the code to a single package within the types above.",
    th: "ไม่บังคับ จำกัดโค้ดให้ใช้ได้กับแพ็กเกจเดียวภายในประเภทด้านบน",
  },
  promo_item_rules_toggle: { en: "Set per package", th: "ตั้งแยกรายแพ็กเกจ" },
  promo_item_rules_hint: {
    en: "An amount here replaces the type’s amount for that package only.",
    th: "จำนวนตรงนี้จะใช้แทนจำนวนของประเภท เฉพาะแพ็กเกจนั้น",
  },
  promo_item_uses_type: { en: "type’s amount", th: "ตามประเภท" },
  promo_delete: { en: "Delete", th: "ลบ" },
  promo_delete_confirm: {
    en: "Delete this code for good? Customers who type it will be told it doesn’t exist.",
    th: "ลบโค้ดนี้ถาวรหรือไม่? ลูกค้าที่พิมพ์โค้ดนี้จะได้รับแจ้งว่าไม่มีโค้ดนี้",
  },
  promo_deleted: { en: "Code deleted", th: "ลบโค้ดแล้ว" },
  err_promo_has_redemptions: {
    en: "This code has been used, so it can’t be deleted. Turn it off instead — the record of who received it stays.",
    th: "โค้ดนี้ถูกใช้ไปแล้ว จึงลบไม่ได้ กรุณาปิดการใช้งานแทน เพื่อเก็บประวัติว่าใครได้รับส่วนลดไว้",
  },
  err_promo_gone: { en: "That code no longer exists.", th: "ไม่พบโค้ดนี้แล้ว" },
  err_wrong_class_day: {
    en: "Those credits are only good for the special classes they were bought for. Buy a class to book this one.",
    th: "เครดิตที่มีใช้ได้เฉพาะคลาสพิเศษที่ซื้อไว้ กรุณาซื้อคลาสเพิ่มเพื่อจองคลาสนี้",
  },
  balance_pending_bonus: {
    en: "+{n} free waiting — starts once you take your first class",
    th: "+{n} คลาสแถม รอเริ่มนับหลังเรียนคลาสแรก",
  },
  balance_event_days: {
    en: "{n} only for classes on {days}",
    th: "{n} คลาส ใช้ได้เฉพาะคลาสวันที่ {days}",
  },
  // A bundle's two clocks, said on the buy card (2026-09-13). The unit is days for
  // every promotional bundle so far; a month-long part would need its own key.
  buy_part_from_purchase: {
    en: "use within {n} days of buying",
    th: "ใช้ภายใน {n} วันหลังซื้อ",
  },
  buy_part_after_first: {
    en: "use within {n} days of your first class",
    th: "ใช้ภายใน {n} วันหลังเรียนคลาสแรก",
  },
  err_limit_reached: {
    en: "You’ve already taken this offer. It’s one per customer.",
    th: "คุณใช้สิทธิ์ข้อเสนอนี้ไปแล้ว จำกัด 1 สิทธิ์ต่อ 1 ท่าน",
  },
  err_not_eligible: {
    en: "This offer is for first-time customers.",
    th: "ข้อเสนอนี้สำหรับลูกค้าใหม่เท่านั้น",
  },
  buy_use_until: { en: "Use until", th: "ใช้ได้ถึง" },
  buy_sale_ends: { en: "On sale until", th: "ซื้อได้ถึง" },
  err_not_on_sale: {
    en: "This offer isn’t on sale right now.",
    th: "ข้อเสนอนี้ยังไม่เปิดขาย หรือปิดการขายแล้ว",
  },
  buy_limit_one: { en: "One per customer", th: "1 สิทธิ์ต่อ 1 ท่าน" },
  buy_already_bought: { en: "Already bought", th: "ซื้อไปแล้ว" },
  cat_promo: { en: "Promotions", th: "โปรโมชั่น" },
  buy_class_days: { en: "Only for classes on", th: "ใช้ได้เฉพาะคลาสวันที่" },
  // Event days on a package (2026-09-12).
  cat_party_size: { en: "Number of people", th: "จำนวนคน" },
  cat_party_size_hint: {
    en: "A studio rental is the whole studio for one slot. This package's credit can only hire it for exactly this many people.",
    th: "เช่าสตูคือเหมาทั้งสตูใน 1 ช่วงเวลา เครดิตจากแพ็กนี้ใช้เช่าได้เฉพาะจำนวนคนนี้เท่านั้น",
  },
  cat_sale_starts: { en: "On sale from", th: "เริ่มขายวันที่" },
  cat_sale_ends: { en: "On sale until", th: "ขายถึงวันที่" },
  cat_sale_window_hint: {
    en: "Leave empty to sell until you archive it. The last day counts in full.",
    th: "เว้นว่างไว้เพื่อขายจนกว่าจะเก็บถาวร วันสุดท้ายขายได้ทั้งวัน",
  },
  err_cat_expiry_past: {
    en: "That expiry date has already passed — credits sold with it would be expired the moment they are granted.",
    th: "วันหมดอายุนี้ผ่านไปแล้ว เครดิตที่ขายจะหมดอายุทันทีที่ได้รับ",
  },
  err_cat_date_order: {
    en: "Check the dates: the sale must open before it closes, and credits must not expire before the sale ends.",
    th: "กรุณาตรวจวันที่: วันเริ่มขายต้องมาก่อนวันสิ้นสุด และเครดิตต้องไม่หมดอายุก่อนวันปิดการขาย",
  },
  cat_expires_on: { en: "Credits expire on", th: "เครดิตหมดอายุวันที่" },
  cat_expires_on_hint: {
    en: "A fixed date, whatever day it was bought — use it for a campaign with a published end date. Leave empty to use the validity above.",
    th: "วันหมดอายุตายตัว ไม่ว่าจะซื้อวันไหน เหมาะกับแคมเปญที่ประกาศวันสิ้นสุดไว้ เว้นว่างไว้เพื่อใช้อายุการใช้งานด้านบน",
  },
  cat_promo_shelf: { en: "Show on the Promotions tab", th: "แสดงในแท็บโปรโมชั่น" },
  cat_promo_shelf_hint: {
    en: "Gives the offer its own tab instead of listing it with the ordinary packs. The credits it grants keep their own class type.",
    th: "ย้ายข้อเสนอนี้ไปอยู่แท็บของตัวเอง แทนที่จะปนกับแพ็กเกจปกติ เครดิตที่ได้ยังเป็นประเภทคลาสเดิม",
  },
  cat_max_per_customer: { en: "Purchases per customer", th: "ซื้อได้กี่ครั้งต่อคน" },
  cat_max_per_customer_hint: {
    en: "0 = unlimited. Set 1 for a one-per-customer offer.",
    th: "0 = ไม่จำกัด ใส่ 1 สำหรับข้อเสนอที่ซื้อได้คนละครั้งเดียว",
  },
  cat_class_days: { en: "Only for classes on", th: "ใช้ได้เฉพาะคลาสวันที่" },
  cat_class_days_hint: {
    en: "Leave empty and the credits work on any day. Add days to sell a special-priced class: the credits then only open those days’ classes, whenever they are bought.",
    th: "เว้นว่างไว้ เครดิตจะใช้ได้ทุกวัน ใส่วันที่เมื่อต้องการขายคลาสราคาพิเศษ เครดิตจะใช้จองได้เฉพาะคลาสของวันนั้น ไม่ว่าจะซื้อเมื่อไหร่",
  },
  cat_class_days_add: { en: "Add day", th: "เพิ่มวัน" },
  promo_applies_none: {
    en: "Set a discount above first, then you can pin the code to one package.",
    th: "ตั้งส่วนลดด้านบนก่อน จึงจะจำกัดโค้ดให้ใช้ได้กับแพ็กเกจเดียว",
  },
  err_promo_item_not_covered: {
    en: "That package’s class type has no discount in this code.",
    th: "โค้ดนี้ยังไม่มีส่วนลดสำหรับประเภทคลาสของแพ็กเกจนั้น",
  },
  err_promo_no_rules: {
    en: "Set a discount for at least one class type.",
    th: "กรุณาตั้งส่วนลดอย่างน้อยหนึ่งประเภทคลาส",
  },
  promo_applies_all: { en: "Any package", th: "ทุกแพ็กเกจ" },
  promo_first_only: { en: "First-time customers only", th: "ลูกค้าใหม่เท่านั้น" },
  promo_active: { en: "Available to customers", th: "เปิดให้ลูกค้าใช้" },
  promo_used_count: { en: "{used} used", th: "ใช้แล้ว {used}" },
  promo_used_of: { en: "{used} of {max} used", th: "ใช้แล้ว {used} จาก {max}" },
  promo_retire: { en: "Turn off", th: "ปิดใช้งาน" },
  promo_restore: { en: "Turn on", th: "เปิดใช้งาน" },
  promo_none: { en: "No codes yet.", th: "ยังไม่มีโค้ด" },
  promo_saved: { en: "Code saved", th: "บันทึกโค้ดแล้ว" },
  err_promo_code_shape: {
    en: "Use 2–24 letters, numbers or dashes, starting with a letter or number.",
    th: "ใช้ตัวอักษร ตัวเลข หรือขีดกลาง 2–24 ตัว โดยขึ้นต้นด้วยตัวอักษรหรือตัวเลข",
  },
  err_promo_percent: {
    en: "A percentage can’t be more than 100.",
    th: "เปอร์เซ็นต์ต้องไม่เกิน 100",
  },
  err_promo_window: {
    en: "The end date is before the start date.",
    th: "วันสิ้นสุดอยู่ก่อนวันเริ่ม",
  },
  err_promo_save: {
    en: "Couldn’t save the code. Please try again.",
    th: "บันทึกโค้ดไม่สำเร็จ กรุณาลองใหม่",
  },

  // ───────── promo codes (event discounts, 2026-09-12) ─────────
  promo_have_code: { en: "Discount code", th: "โค้ดส่วนลด" },
  promo_placeholder: { en: "Enter code", th: "กรอกโค้ด" },
  promo_apply: { en: "Apply", th: "ใช้โค้ด" },
  promo_remove: { en: "Remove", th: "นำออก" },
  promo_checking: { en: "Checking…", th: "กำลังตรวจสอบ…" },
  /** {discount} → the amount taken off, already formatted as ฿. */
  promo_applied: { en: "−{discount}", th: "−{discount}" },
  promo_was: { en: "Was {amount}", th: "จาก {amount}" },
  // Refusals are specific on purpose: "invalid code" for all of these is what
  // generates front-desk phone calls.
  err_promo_not_found: {
    en: "We don’t recognise that code. Check the spelling and try again.",
    th: "ไม่พบโค้ดนี้ กรุณาตรวจสอบตัวสะกดแล้วลองใหม่",
  },
  err_promo_inactive: {
    en: "That code isn’t available any more.",
    th: "โค้ดนี้ไม่เปิดให้ใช้แล้ว",
  },
  err_promo_not_started: {
    en: "That code isn’t active yet.",
    th: "โค้ดนี้ยังไม่เริ่มใช้งาน",
  },
  err_promo_expired: {
    en: "That code has expired.",
    th: "โค้ดนี้หมดอายุแล้ว",
  },
  err_promo_exhausted: {
    en: "That code has been fully claimed.",
    th: "โค้ดนี้ถูกใช้ครบจำนวนแล้ว",
  },
  err_promo_already_used: {
    en: "You’ve already used that code.",
    th: "คุณใช้โค้ดนี้ไปแล้ว",
  },
  err_promo_not_applicable: {
    en: "That code doesn’t apply to this package.",
    th: "โค้ดนี้ใช้กับแพ็กเกจนี้ไม่ได้",
  },
  err_promo_first_purchase: {
    en: "That code is for first-time customers only.",
    th: "โค้ดนี้สำหรับลูกค้าใหม่เท่านั้น",
  },

  // ───────── admin: instructor profile photo (2026-09-10) ─────────
  instr_photo_change: { en: "Change photo", th: "เปลี่ยนรูปโปรไฟล์" },
  // {name} → the instructor's name.
  instr_photo_change_a11y: {
    en: "Change {name}’s profile photo",
    th: "เปลี่ยนรูปโปรไฟล์ของ {name}",
  },
  instr_photo_remove: { en: "Remove", th: "ลบรูป" },
  err_photo_invalid: {
    en: "That file isn’t a usable image.",
    th: "ไฟล์นี้ไม่ใช่รูปภาพที่ใช้ได้",
  },
  err_photo_too_large: {
    en: "That image is too large.",
    th: "รูปภาพมีขนาดใหญ่เกินไป",
  },
  err_photo_save: {
    en: "Couldn’t save the photo. Please try again.",
    th: "บันทึกรูปภาพไม่สำเร็จ กรุณาลองใหม่",
  },

  // ───────── admin: customer edit — tier, household, expiry (2026-09-08) ─────────
  edit_tier: { en: "Customer type", th: "ประเภทลูกค้า" },
  edit_house: { en: "House number", th: "บ้านเลขที่" },
  edit_house_hint: {
    en: "Members with the same house number share their classes.",
    th: "สมาชิกที่ใช้บ้านเลขที่เดียวกันจะแบ่งปันคลาสร่วมกัน",
  },
  // Shown when the owner is about to change tier or house — the consequence is not
  // obvious and is immediately visible to the customer.
  edit_tier_warning: {
    en: "Making a guest a member moves the classes they already bought into that house. Moving a member to another house takes the old house's classes along only if nobody else is left there; otherwise they stay with the house. Changing a member back to guest leaves the classes with the house.",
    th: "เมื่อเปลี่ยนลูกค้าทั่วไปเป็นสมาชิก คลาสที่ซื้อไว้แล้วจะย้ายเข้าบ้านเลขที่นั้นด้วย การย้ายสมาชิกไปบ้านเลขที่อื่น คลาสของบ้านเดิมจะย้ายตามไปเฉพาะเมื่อไม่มีใครเหลืออยู่ในบ้านเดิม ถ้ายังมีคนอยู่ คลาสจะอยู่กับบ้านเดิม และการเปลี่ยนสมาชิกกลับเป็นลูกค้าทั่วไป คลาสจะอยู่กับบ้านเดิม",
  },
  expiry_edit: { en: "Change expiry", th: "แก้ไขวันหมดอายุ" },
  expiry_label: { en: "Last day it can be used", th: "วันสุดท้ายที่ใช้ได้" },
  expiry_saved: { en: "Expiry updated", th: "อัปเดตวันหมดอายุแล้ว" },
  expiry_terms_warning: {
    en: "The published terms say expiry can’t be extended. Use this to correct a mistake, or update the terms first.",
    th: "ข้อกำหนดที่เผยแพร่ระบุว่าไม่ขยายอายุการใช้งาน ใช้ปุ่มนี้เพื่อแก้ไขข้อผิดพลาด หรือแก้ข้อกำหนดก่อน",
  },
  expiry_not_activated: {
    en: "This part hasn’t started yet — its clock begins when the paid class is used.",
    th: "ส่วนนี้ยังไม่เริ่มนับ — จะเริ่มเมื่อใช้คลาสที่ชำระเงินแล้ว",
  },
  err_expiry_save: {
    en: "Couldn’t update the expiry. Please try again.",
    th: "อัปเดตวันหมดอายุไม่สำเร็จ กรุณาลองใหม่",
  },
  // Global refresh in the admin top bar.
  admin_refresh: { en: "Refresh", th: "รีเฟรช" },
  admin_refreshed: { en: "Updated", th: "อัปเดตแล้ว" },

  // ───────── customer: per-format class balances (2026-09-08) ─────────
  // Each class format has its OWN balance and they are not interchangeable, so Home
  // lists them separately rather than showing one misleading total.
  balances_title: { en: "Your classes", th: "คลาสของคุณ" },
  balances_note: {
    en: "Each type is used only for its own classes.",
    th: "แต่ละประเภทใช้ได้เฉพาะคลาสประเภทนั้น",
  },
  balances_empty_title: { en: "No classes yet", th: "ยังไม่มีคลาส" },
  balances_empty_body: {
    en: "Buy a package to start booking.",
    th: "ซื้อแพ็กเกจเพื่อเริ่มจองคลาส",
  },
  // {date} → the soonest expiry among that format's packages.
  balance_expires: { en: "Use by {date}", th: "ใช้ได้ถึง {date}" },
  balance_pool_shared: { en: "Shared with your house", th: "แบ่งปันในบ้านเดียวกัน" },

  // ───────── admin: bundle components (2026-09-08) ─────────
  cat_bundle_title: { en: "What this package grants", th: "สิ่งที่แพ็กเกจนี้ให้" },
  cat_bundle_desc: {
    en: "Leave empty for a normal package — one balance, using the credits and validity above. Add parts to grant several balances, each with its own clock (e.g. a 1:1 class valid 14 days, plus a free group class valid 7 days after that class).",
    th: "เว้นว่างไว้สำหรับแพ็กเกจปกติ — หนึ่งยอด ใช้จำนวนคลาสและอายุการใช้งานด้านบน เพิ่มส่วนย่อยเพื่อให้หลายยอด แต่ละยอดมีอายุของตัวเอง (เช่น คลาส 1:1 ใช้ได้ 14 วัน และคลาสกลุ่มฟรีใช้ได้ 7 วันหลังคลาสนั้น)",
  },
  cat_bundle_none: { en: "Normal package — one balance", th: "แพ็กเกจปกติ — ยอดเดียว" },
  cat_bundle_add: { en: "Add a part", th: "เพิ่มส่วนย่อย" },
  cat_bundle_remove: { en: "Remove", th: "ลบ" },
  cat_bundle_save: { en: "Save parts", th: "บันทึกส่วนย่อย" },
  cat_bundle_saved: { en: "Parts saved", th: "บันทึกส่วนย่อยแล้ว" },
  comp_label_en: { en: "Name (English)", th: "ชื่อ (อังกฤษ)" },
  comp_label_th: { en: "Name (Thai)", th: "ชื่อ (ไทย)" },
  comp_key: { en: "Reference", th: "รหัสอ้างอิง" },
  comp_key_hint: {
    en: "Lowercase id used to link parts together, e.g. private. Cannot be changed once sold.",
    th: "รหัสตัวพิมพ์เล็กสำหรับเชื่อมส่วนย่อยเข้าด้วยกัน เช่น private เปลี่ยนไม่ได้หลังเริ่มขาย",
  },
  comp_category: { en: "Class type", th: "ประเภทคลาส" },
  comp_credits: { en: "Classes", th: "จำนวนคลาส" },
  comp_credits_hint: {
    en: "How many classes this part grants. One unit is one class, of any type.",
    th: "จำนวนคลาสที่ส่วนนี้ให้ · 1 หน่วย = 1 คลาส ไม่ว่าประเภทใด",
  },
  comp_validity: { en: "Valid for", th: "ใช้ได้นาน" },
  comp_starts: { en: "Clock starts", th: "เริ่มนับเมื่อ" },
  comp_starts_purchase: { en: "At payment", th: "เมื่อชำระเงิน" },
  // {name} → the name of the part this one waits for.
  comp_starts_after: { en: "After “{name}” is used", th: "หลังใช้ “{name}”" },
  cat_first_purchase_only: { en: "First purchase only", th: "เฉพาะการซื้อครั้งแรก" },
  cat_first_purchase_hint: {
    en: "A trial offer: only customers who have never bought before can see and buy this.",
    th: "ข้อเสนอทดลอง: เฉพาะลูกค้าที่ยังไม่เคยซื้อเท่านั้นที่จะเห็นและซื้อได้",
  },
  err_bundle_set: {
    en: "Couldn’t save the parts. Please try again.",
    th: "บันทึกส่วนย่อยไม่สำเร็จ กรุณาลองใหม่",
  },
  err_bundle_no_root: {
    en: "At least one part must start at payment — otherwise nothing would ever unlock.",
    th: "ต้องมีอย่างน้อยหนึ่งส่วนที่เริ่มนับเมื่อชำระเงิน มิฉะนั้นจะไม่มีส่วนใดถูกปลดล็อกเลย",
  },
  err_bundle_cycle: {
    en: "These parts wait on each other in a loop, so none could ever unlock.",
    th: "ส่วนย่อยเหล่านี้รอกันเป็นวงกลม ทำให้ไม่มีส่วนใดถูกปลดล็อกได้",
  },
  err_bundle_duplicate: {
    en: "Two parts share the same reference. Each needs its own.",
    th: "มีส่วนย่อยที่ใช้รหัสอ้างอิงซ้ำกัน แต่ละส่วนต้องมีรหัสของตัวเอง",
  },
  err_bundle_unknown_anchor: {
    en: "A part waits on something that isn’t in this list.",
    th: "มีส่วนย่อยที่รอส่วนซึ่งไม่ได้อยู่ในรายการนี้",
  },
  err_bundle_labels: {
    en: "Every part needs a name in both languages, whole credits above zero, and a validity.",
    th: "ทุกส่วนย่อยต้องมีชื่อทั้งสองภาษา จำนวนคลาสเต็มมากกว่าศูนย์ และอายุการใช้งาน",
  },
  err_cat_category_immutable: {
    en: "The credit type can’t be changed after a package is created.",
    th: "เปลี่ยนประเภทคลาสหลังสร้างแพ็กเกจแล้วไม่ได้",
  },
  err_cat_unknown: {
    en: "That package no longer exists.",
    th: "ไม่พบแพ็กเกจนี้แล้ว",
  },
  // Demo/mock-data mode: the edit validated but there is no database behind it, so
  // nothing was written. Distinct from an error — the owner must not think it saved.
  err_cat_mock_no_db: {
    en: "Demo mode — this change wasn’t saved.",
    th: "โหมดตัวอย่าง — การเปลี่ยนแปลงนี้ไม่ได้ถูกบันทึก",
  },
  err_cat_save: {
    en: "Couldn’t save the package. Please try again.",
    th: "บันทึกแพ็กเกจไม่สำเร็จ กรุณาลองใหม่",
  },
  err_cat_forbidden: {
    en: "Only the studio owner can manage packages.",
    th: "เฉพาะเจ้าของสตูดิโอเท่านั้นที่จัดการแพ็กเกจได้",
  },
  cat_empty: { en: "No packages yet.", th: "ยังไม่มีแพ็กเกจ" },
  cat_move_up: { en: "Move up", th: "เลื่อนขึ้น" },
  cat_move_down: { en: "Move down", th: "เลื่อนลง" },

  // ───────────────────────── visibility windows (owner settings) ─────────────────────────
  // Admin "Booking window" / tiered-visibility settings screen (CLAUDE.md §5
  // invariant 4): per-class-type, per-tier lead time before a class becomes
  // visible/bookable. Backed by app/actions/admin-visibility.ts.
  vis_title: { en: "Booking windows", th: "ช่วงเวลาเปิดจอง" },
  vis_subtitle: {
    en: "How far before a class starts it becomes visible and bookable, per class type and per customer tier.",
    th: "กำหนดว่าก่อนคลาสเริ่มกี่นาน จึงจะมองเห็นและจองได้ แยกตามประเภทคลาสและระดับสมาชิก",
  },
  vis_member_lead: { en: "Members can book from", th: "สมาชิกจองได้ตั้งแต่" },
  vis_guest_lead: { en: "Guests can book from", th: "บุคคลทั่วไปจองได้ตั้งแต่" },
  vis_amount: { en: "Amount", th: "จำนวน" },
  vis_unit: { en: "Unit", th: "หน่วย" },
  // Unit picker labels — day/month already exist as validity_unit_*; week is new.
  validity_unit_week: { en: "weeks", th: "สัปดาห์" },
  vis_before_start: { en: "before the class starts", th: "ก่อนคลาสเริ่ม" },
  vis_save: { en: "Save", th: "บันทึก" },
  vis_saved_toast: { en: "Booking window updated", th: "อัปเดตช่วงเวลาเปิดจองแล้ว" },
  vis_saved_restamped: {
    en: "Booking window updated — {n} upcoming classes now follow it",
    th: "อัปเดตช่วงเวลาเปิดจองแล้ว — ปรับคลาสที่จะมาถึง {n} คลาสตามการตั้งค่าใหม่",
  },
  vis_no_retro_note: {
    en: "Saving applies to every upcoming class of that type straight away, including classes already on the timetable. Past classes and bookings already made are not affected.",
    th: "เมื่อบันทึก จะมีผลกับคลาสที่จะมาถึงของประเภทนั้นทันที รวมถึงคลาสที่จัดตารางไว้แล้ว คลาสที่ผ่านไปแล้วและการจองที่ทำไว้แล้วไม่ได้รับผลกระทบ",
  },
  err_vis_forbidden: {
    en: "Only the studio owner can manage booking windows.",
    th: "เฉพาะเจ้าของสตูดิโอเท่านั้นที่จัดการช่วงเวลาเปิดจองได้",
  },
  err_vis_numbers: {
    en: "Enter a whole number greater than zero for both amounts.",
    th: "กรอกจำนวนเต็มมากกว่าศูนย์สำหรับทั้งสองช่อง",
  },
  err_vis_mock_no_db: {
    en: "Demo mode — this change wasn’t saved.",
    th: "โหมดตัวอย่าง — การเปลี่ยนแปลงนี้ไม่ได้ถูกบันทึก",
  },
  err_vis_save: {
    en: "Couldn’t save the booking window. Please try again.",
    th: "บันทึกช่วงเวลาเปิดจองไม่สำเร็จ กรุณาลองใหม่",
  },
  // Gentle, non-blocking hint — members normally get early access, but the owner
  // is allowed to set it the other way around on purpose.
  vis_guest_ge_member_hint: {
    en: "Guests would see this class as early as (or earlier than) members. Usually members get early access — this may be intentional, but double-check.",
    th: "บุคคลทั่วไปจะเห็นคลาสนี้เร็วเท่ากับ (หรือเร็วกว่า) สมาชิก โดยปกติสมาชิกจะเห็นก่อน — หากตั้งใจก็ไม่เป็นไร แต่ลองตรวจสอบอีกครั้ง",
  },
  vis_edit: { en: "Edit booking window", th: "แก้ไขช่วงเวลาเปิดจอง" },

  // ───────── terms & conditions: customer consent gate (2026-09-07) ─────────
  terms_title: { en: "Terms & Conditions", th: "ข้อกำหนดและเงื่อนไข" },
  terms_intro: {
    en: "Please read and accept the studio’s terms before paying.",
    th: "กรุณาอ่านและยอมรับข้อกำหนดของสตูดิโอก่อนชำระเงิน",
  },
  terms_agree_label: {
    en: "I have read and agree to the Terms & Conditions.",
    th: "ฉันได้อ่านและยอมรับข้อกำหนดและเงื่อนไขแล้ว",
  },
  terms_accept_continue: { en: "Agree & continue", th: "ยอมรับและดำเนินการต่อ" },
  terms_decline: { en: "Not now", th: "ยังไม่ตอนนี้" },
  // {version} → the active T&C version number the customer is accepting.
  terms_version_label: { en: "Terms version {version}", th: "ข้อกำหนดเวอร์ชัน {version}" },
  err_terms_outdated: {
    en: "The studio just updated its terms. Please review and accept the new version.",
    th: "สตูดิโอเพิ่งปรับปรุงข้อกำหนด กรุณาอ่านและยอมรับเวอร์ชันใหม่อีกครั้ง",
  },

  // ───────── admin: Settings section ─────────
  admin_settings: { en: "Settings", th: "ตั้งค่า" },
  settings_subtitle: {
    en: "Studio policy, details, and booking configuration.",
    th: "นโยบาย ข้อมูลสตูดิโอ และการตั้งค่าการจอง",
  },
  settings_terms_title: { en: "Terms & Conditions", th: "ข้อกำหนดและเงื่อนไข" },
  settings_terms_desc: {
    en: "The terms every customer must accept before buying credits.",
    th: "ข้อกำหนดที่ลูกค้าทุกคนต้องยอมรับก่อนซื้อคลาส",
  },
  settings_studio_title: { en: "Studio info", th: "ข้อมูลสตูดิโอ" },
  settings_studio_desc: {
    en: "Name, address, phone, and opening hours.",
    th: "ชื่อ ที่อยู่ เบอร์โทร และเวลาทำการ",
  },
  settings_windows_desc: {
    en: "How far ahead members and guests can see and book each class type.",
    th: "ระยะเวลาที่สมาชิกและบุคคลทั่วไปเห็นและจองคลาสแต่ละประเภทได้ล่วงหน้า",
  },
  settings_packages_desc: {
    en: "Packages, prices, classes, and validity.",
    th: "แพ็กเกจ ราคา จำนวนคลาส และอายุการใช้งาน",
  },

  // ───────── admin: Terms & Conditions editor ─────────
  terms_editor_note: {
    en: "Publishing saves a new version. Past purchases keep the exact terms their customer accepted — editing here never changes them.",
    th: "การเผยแพร่จะบันทึกเป็นเวอร์ชันใหม่ การซื้อที่ผ่านมาจะยังคงผูกกับข้อกำหนดเวอร์ชันที่ลูกค้ายอมรับไว้ การแก้ไขที่นี่ไม่กระทบย้อนหลัง",
  },
  terms_body_en: { en: "Terms (English)", th: "ข้อกำหนด (อังกฤษ)" },
  terms_body_th: { en: "Terms (Thai)", th: "ข้อกำหนด (ไทย)" },
  terms_publish: { en: "Publish new version", th: "เผยแพร่เวอร์ชันใหม่" },
  terms_publishing: { en: "Publishing…", th: "กำลังเผยแพร่…" },
  terms_published: { en: "Published", th: "เผยแพร่แล้ว" },
  terms_active_version: { en: "Active version", th: "เวอร์ชันที่ใช้งาน" },
  terms_history: { en: "Version history", th: "ประวัติเวอร์ชัน" },
  terms_history_empty: { en: "No versions published yet.", th: "ยังไม่มีเวอร์ชันที่เผยแพร่" },
  err_terms_unchanged: {
    en: "Nothing changed — edit the text before publishing.",
    th: "ไม่มีการเปลี่ยนแปลง กรุณาแก้ไขข้อความก่อนเผยแพร่",
  },
  err_terms_empty: {
    en: "Both the English and Thai terms are required.",
    th: "ต้องกรอกข้อกำหนดทั้งภาษาอังกฤษและภาษาไทย",
  },
  err_terms_save: {
    en: "Couldn’t publish the terms. Please try again.",
    th: "เผยแพร่ข้อกำหนดไม่สำเร็จ กรุณาลองใหม่",
  },

  // ───────── admin: Studio info editor ─────────
  studio_name_en: { en: "Studio name (English)", th: "ชื่อสตูดิโอ (อังกฤษ)" },
  studio_name_th: { en: "Studio name (Thai)", th: "ชื่อสตูดิโอ (ไทย)" },
  studio_address_en: { en: "Address (English)", th: "ที่อยู่ (อังกฤษ)" },
  studio_address_th: { en: "Address (Thai)", th: "ที่อยู่ (ไทย)" },
  studio_phone: { en: "Phone", th: "เบอร์โทรศัพท์" },
  studio_map_url: { en: "Map link", th: "ลิงก์แผนที่" },
  studio_map_url_hint: {
    en: "An https:// link to the studio on Google Maps. Leave empty for none.",
    th: "ลิงก์ https:// ไปยังสตูดิโอบน Google Maps เว้นว่างได้หากไม่มี",
  },
  studio_hours_en: { en: "Opening hours (English)", th: "เวลาทำการ (อังกฤษ)" },
  studio_hours_th: { en: "Opening hours (Thai)", th: "เวลาทำการ (ไทย)" },
  studio_save: { en: "Save studio info", th: "บันทึกข้อมูลสตูดิโอ" },
  studio_saved: { en: "Saved", th: "บันทึกแล้ว" },
  err_studio_invalid: {
    en: "Check the highlighted fields — a studio name is required and the map link must start with https://.",
    th: "กรุณาตรวจสอบช่องที่ระบุ — ต้องกรอกชื่อสตูดิโอ และลิงก์แผนที่ต้องขึ้นต้นด้วย https://",
  },
  err_studio_save: {
    en: "Couldn’t save the studio info. Please try again.",
    th: "บันทึกข้อมูลสตูดิโอไม่สำเร็จ กรุณาลองใหม่",
  },
  err_settings_mock_no_db: {
    en: "Demo mode — this change wasn’t saved.",
    th: "โหมดตัวอย่าง — การเปลี่ยนแปลงนี้ไม่ได้ถูกบันทึก",
  },
  err_settings_unauthorized: {
    en: "Only the studio owner can change these settings.",
    th: "เฉพาะเจ้าของสตูดิโอเท่านั้นที่เปลี่ยนการตั้งค่านี้ได้",
  },
} as const;

export type StrKey = keyof typeof STR;
