# Academy Attendance

Attendance and fee tracking for a coaching academy, built for sharing on WhatsApp.

| Who | How they get in | What they can do |
|---|---|---|
| **Head coach** | User ID + password | Everything: students, batches, coaches, attendance for any date, fees with amounts, settings |
| **Assistant coach** | User ID + password (made by a head coach) | Mark attendance for their own batches only, for today and the last few days (set in Settings). No fee information at all. |
| **Parent** | A private link per child, sent on WhatsApp. No sign-in. | See their own child's attendance calendar and "Fees cleared" / "Fees due: Nov, Dec". Never amounts. |

## Daily use

- **Attendance:** Coach opens the site → *Attendance* → picks the batch → taps P / A / E (or "Mark unmarked as present") → *Save*.
- **Fees:** A parent posts a UPI screenshot in the group with the student number in the note. The head coach opens *Fees*, types the number, checks the money arrived in the bank app, and taps **Mark paid**. The parent's page shows "Fees cleared" right away. Use *Other…* for cash, a different amount, a UPI reference or a waiver.
- **Sending parent links:** *Students* → open a student → **Send on WhatsApp**. This opens WhatsApp with the parent's number and a message that has the link in it. If a link gets forwarded, tap **Reset link** to stop the old one working and send the new one.

## Fee rules

- Every student owes one payment per month, from their "Fees count from" month onwards.
- Until the **due day** (Settings, default the 10th), an unpaid current month shows as "due by the 10th". After that it shows as overdue.
- A month counts as paid once any payment, or a waiver, is recorded for it. Amounts are for the head coach's own records.

## Put it online (free tier, about 15 minutes)

You need a GitHub account, a [Neon](https://neon.tech) account (free Postgres database) and a [Vercel](https://vercel.com) account (free hosting).

1. **Database:** In Neon, create a project and copy its connection string (`postgresql://…`).
2. **Code:** Push this folder to a GitHub repository.
3. **Hosting:** In Vercel, choose *Add New → Project*, import the repository, and add these **Environment Variables**:
   - `DATABASE_URL`: the Neon connection string
   - `SESSION_SECRET`: a long random string, for example the output of
     `node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"`
   - `SETUP_CODE`: any secret word. You type it once to create the first head coach.
   - `APP_URL` (optional): your final address, e.g. `https://sunrise-academy.vercel.app`. Parent links use it.
4. Deploy, open the site, and fill in the **first-time setup** form. The tables are created automatically.
5. In the app: add **Batches** → **Coaches** (assistants, with their batches) → **Students** → send parent links.

Any host that runs Node.js 20+ and Postgres works too (Railway, Render, a VPS): `npm install && npm run build && npm start`.

## Try it on your computer

```bash
npm install
npm run dev
```

Open http://localhost:3000. With no `DATABASE_URL`, data is kept in a local `.data/` folder. This is for trying it out only, not for hosting.

## Security notes

- Passwords are hashed with bcrypt. Sign-in cookies are signed and http-only. Changing or resetting a password signs that person out everywhere, and so does deactivating a coach.
- Every server action checks the role again, so an assistant can't record fees or mark another batch even with a hand-made request.
- Parent links are random 22-character tokens that can't be guessed. They work like passwords: anyone holding one can view that child's page. Pages carry `noindex` and `no-referrer`.
- Children's data: in India the DPDP Act 2023 requires parents' consent before processing a child's data. Tell parents what is stored (name, attendance, fee status) when you share their link.

## Not built yet (Phase 2 ideas)

- Payments that confirm themselves, through a payment gateway (Razorpay or Cashfree) with a link or QR per student carrying the student number.
- Monthly attendance report export (CSV or PDF).
- Bulk WhatsApp reminders for overdue fees.
