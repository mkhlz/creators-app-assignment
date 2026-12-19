# Creators.app: login and booking flows (PurpleMerit assignment)

React + TypeScript + Vite, built from the Figma file in the assignment email. Front end only: all data is mocked in the browser.

```
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
```

## What is built

**Creator registration and login** (Figma section 01)
- 3a Sign in or sign up: email, or mobile number via "Use Mobile Number"; Google and Apple buttons skip ahead.
- 3b existing account (`aanya@example.com`, password `Creators@123`): password, "Incorrect password" error, forgot password, reset request and check-your-inbox screens (recovery-1 and recovery-2).
- 3c new account (any other email): create-password step with the weak-password error.
- 3e OTP: six boxes with auto-advance and paste, resend countdown, "Incorrect code" error. Demo code `482916`.
- 3f profile completion: photo upload, first and last name, username check (`priya`, `rohan`, `admin`, `creators` are taken).
- 3g "Here's your website": live preview with colour and font pickers, "Complete Building the Website" and "Skip to Dashboard".

**Bookings** (Figma section "Bookings")
- Calls landing: stat tiles, Brands/Fans switch, needs-your-response cards, upcoming list, next-call card, AI agent card, booking link card.
- View details side panel, Accept, and the Decline modal (reason chips, optional note, send-booking-link checkbox).
- After a decline: the "refunded" toast with Undo, plus the extra summary cards from the "After Decline" frame.
- Cancel all upcoming calls (confirmation).
- Manage availability and pricing: weekly hours, add unavailable days modal, unsaved-changes modal, "Changes saved" toast.

## Not covered
Figma has about 40 frames, including many error and edge states. The screens above were built from the main frames. The crop-photo step, Brands tab content, and Past calls are not built.
