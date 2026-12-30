---
name: input-otp
title: Input OTP
type: registry:ui
group: ui
description: "A field for one-time codes, one box per character."
use_for: "Sign-in and verification codes sent by email or text. Say under it where the code went."
never:
  - "Passwords or keys"
  - "Cells that move focus on their own: it is one field"
  - "A glowing cell for the one being typed: it takes the blue line"
source: "shadcn's component, drawn in Init's tokens: square corners with one cut corner on the site (init.inc), round corners and glass in the product (the Init app), DM Sans."
files:
  - react/components/ui/InputOtp.tsx
examples:
  - "Verify | Signing in | center"
  - "States | Invalid and disabled | center"
---
