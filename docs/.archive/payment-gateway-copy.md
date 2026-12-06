# Archived copy: payment gateway & "0% commission" wording

Removed from the live site on 2026-12-06 at the CEO's request ("remove for now, keep for later").
This folder is hidden (dot-prefixed), so static hosts such as GitHub Pages do not publish it.
To restore a line, paste its **Original** text back in place of its **Live now** text.

## Solution pages

| Page | Block | Original | Live now |
|---|---|---|---|
| `solutions/schools/` | "Admissions built in" | Collect fees through Razorpay straight into the school’s own account and enrol without a separate CRM. | Run admissions from registration link to enrolment without a separate CRM. |
| `solutions/coaching/` | "Enquiry-to-enrolment CRM" | Registration link → verified contact → Razorpay fee into your account → in-browser assessment call → enrolled. | Registration link → verified contact → fee recorded → in-browser assessment call → enrolled. |
| `solutions/general/` | "Fees or compliance" | Razorpay into your own account, or internal completion tracking with certificates. | Paid programmes through registration links, or internal completion tracking with certificates. |
| `solutions/general/` | "Works with your tools" | Razorpay, WhatsApp, Google Drive, Canva and Google Sign-In. | WhatsApp, Google Drive, Canva and Google Sign-In. |

## Demo portal (`sandbox.js`, Admissions view)

- Next-step button for "Awaiting payment" leads
  - Original: `Mark paid (Razorpay) →`
  - Live now: `Mark fee received →`
- Note under the leads table
  - Original: `Fees go through Razorpay straight into ${esc(o.name)}’s own account.`
  - Live now: `Each lead moves from enquiry to enrolment in one place, with the next step for your team on every row.`

## Terms of Service (`terms/`, "Subscriptions, fees and trial" list)

Original bullet (removed):

```html
<li>Learner fees collected through the Platform’s integrated payment gateways (for example, Razorpay) settle directly into the Organization’s own account. Edubate charges <strong>0% commission</strong> on these fees. Gateway charges, if any, are governed by the gateway’s own terms.</li>
```

## Privacy Policy (`privacy/`)

"Information we collect":
- Original:
  ```html
  <li><strong>Payments</strong> — subscription and learner fee payments are processed by payment gateways such as Razorpay (card, UPI, net banking, NEFT). Edubate does not store full card numbers.</li>
  ```
- Live now:
  ```html
  <li><strong>Payments</strong> — subscription payments are processed by our payment partners (card, UPI, net banking, NEFT). Edubate does not store full card numbers.</li>
  ```

"How we share information":
- Original:
  ```html
  <li>with trusted service providers for infrastructure, payments and communication — for example Razorpay, WhatsApp, and Google Drive / Google Sign-In — under appropriate confidentiality and security obligations;</li>
  ```
- Live now: the same text with "Razorpay, " removed.
