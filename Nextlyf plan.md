# Nextlyf — $0 MVP Technical PRD & Infrastructure Plan

**Product:** Nextlyf  
**Product type:** SaaS / Social Proof & Testimonial Platform  
**MVP goal:** Build, launch, and validate the core testimonial collection → approval → public wall → sharing loop at **$0/month in infrastructure costs** during the initial MVP phase.

---

# 1. Executive Decision

The MVP must be designed so that no paid infrastructure service is required to build and validate the product.

## Required architecture

```text
                         NEXTLYF
                            │
              ┌─────────────┴─────────────┐
              │                           │
           Render                      Supabase
              │                           │
       Next.js application        PostgreSQL Database
       Server/API                 Authentication
       SSR/Public Pages            Storage
                                  Row Level Security
```

## Core infrastructure decisions

| Service | Purpose | MVP Plan | Required |
|---|---|---|---|
| GitHub | Source control | Free | Yes |
| Render | Application hosting | Free | Yes |
| Supabase | Backend platform | Free | Yes |
| Supabase PostgreSQL | Persistent database | Free | Yes |
| Supabase Auth | Authentication | Free | Yes |
| Supabase Storage | Business logos / limited files | Free | Yes |
| Supabase RLS | Database security | Free | Yes |
| Email provider | Notifications | Not required | No |
| Render PostgreSQL | Database | **Do not use** | No |
| Redis | Cache / queues | Not required | No |
| AWS/S3 | Storage | Not required | No |
| Paid analytics | Analytics | Not required | No |
| AI APIs | AI features | Not required | No |
| SMS | Notifications | Not required | No |
| WhatsApp API | Notifications | Not required | No |
| Payment provider | Billing | Post-MVP | No |
| Custom domain | Branding | Optional paid item | No |

---

# 2. Critical Infrastructure Rule

## DO NOT use Render PostgreSQL

Render's free PostgreSQL offering is not appropriate for persistent MVP customer data because free Render Postgres instances are temporary and expire after 30 days.

Therefore:

> **Render PostgreSQL must NOT be used for Nextlyf application data.**

The persistent database must be:

> **Supabase PostgreSQL Free Plan**

Render should only host the application.

---

# 3. Supabase Free Plan

Supabase is the primary backend service.

Use Supabase for:

- PostgreSQL
- Authentication
- Storage
- Row Level Security
- Database migrations
- Backend data access

The free tier is sufficient for the initial MVP and early validation.

The target architecture should remain within free-tier limits while Nextlyf is being built and tested.

---

# 4. $0 MVP Philosophy

The purpose of the first version is not to build the final infrastructure.

The purpose is to prove:

```text
Businesses want testimonial walls
        ↓
Businesses can collect testimonials
        ↓
Customers submit testimonials
        ↓
Businesses approve testimonials
        ↓
Visitors view testimonials
        ↓
Businesses share walls
        ↓
Visitors click business CTAs
```

Do not introduce paid infrastructure before the product demonstrates meaningful usage.

---

# 5. Product Definition

Nextlyf allows businesses, freelancers, creators, and social-commerce sellers to:

1. Create a business profile.
2. Create a public testimonial wall.
3. Generate a testimonial collection link.
4. Send the link to customers.
5. Customers submit testimonials without creating an account.
6. Customers optionally provide a social media profile.
7. Customers choose whether their name is publicly displayed.
8. Customers separately choose whether their social profile is publicly displayed.
9. Business owners review testimonials.
10. Approved testimonials appear on the public wall.
11. Businesses share the wall with prospects.
12. Nextlyf tracks wall and engagement activity.

---

# 6. MVP Scope

## Included

### Business

- Registration
- Login
- Logout
- Password reset
- Business profile
- Business name
- Business description
- Logo
- Website
- Social links
- Public wall
- Testimonial collection link
- Dashboard
- Testimonial management
- Approve
- Reject
- Archive
- Delete
- Feature testimonial
- Basic wall customization
- Basic analytics

### Testimonial

- Customer name
- Testimonial text
- Star rating
- Optional social profile
- Social platform
- Show-name toggle
- Show-social-profile toggle
- Consent
- Submission timestamp

### Public wall

- Business branding
- Testimonials
- Ratings
- Anonymous display
- Optional social profile link
- Featured testimonials
- CTA
- Responsive design
- SEO metadata

---

# 7. Explicitly Out of Scope

Do NOT implement these during MVP:

- Existing testimonial importing
- Facebook review importing
- Instagram review importing
- Google review importing
- Scraping
- Automatic review synchronization
- Video testimonials
- AI-generated testimonials
- AI rewriting
- WhatsApp API
- SMS
- CRM integrations
- Shopify integration
- WooCommerce integration
- Zapier
- Make
- Custom domains
- Multiple testimonial walls
- Team accounts
- Advanced permissions
- Advanced billing
- Affiliate system
- Advanced email automation

These may be considered after product validation.

---

# 8. Recommended Technology Stack

## Frontend

- Next.js
- TypeScript
- Tailwind CSS
- Reusable component system

## Backend

Prefer:

- Next.js Server Actions
- Next.js API routes where appropriate
- Supabase

Avoid creating an unnecessarily complicated standalone backend for MVP.

## Database

- Supabase PostgreSQL

## Authentication

- Supabase Auth

## File storage

- Supabase Storage

## Hosting

- Render Free Web Service

## Source control

- GitHub

## Analytics

- Custom PostgreSQL event tracking

## Email

- No external email service required for MVP

## Payments

- No payment provider required until monetization is implemented

---

# 9. Architecture

```text
                         ┌─────────────────┐
                         │     GitHub      │
                         └────────┬────────┘
                                  │
                                  ↓
                         ┌─────────────────┐
                         │     Render      │
                         │  Next.js App    │
                         └────────┬────────┘
                                  │
                    ┌─────────────┴─────────────┐
                    │                           │
                    ↓                           ↓
             Server Actions                 Public Pages
                    │
                    ↓
              ┌───────────┐
              │ Supabase  │
              └─────┬─────┘
                    │
       ┌────────────┼────────────┐
       ↓            ↓            ↓
   PostgreSQL     Auth        Storage
       │
       ↓
   Application
      Data
```

---

# 10. Supabase Responsibilities

Supabase is the persistent backend.

Use it for:

```text
users
businesses
testimonials
events
sessions/auth
file storage
```

Do not duplicate these databases elsewhere.

---

# 11. Database Models

Minimum tables:

```text
users
businesses
testimonials
events
```

Potential authentication/session tables are managed by Supabase Auth.

Potential future tables:

```text
notification_preferences
reports
admin_audit_logs
subscriptions
```

Do not create future tables unless required by an active feature.

---

# 12. Business Model

Suggested fields:

```text
businesses

id
user_id
business_name
slug
description
logo_url
website
facebook_url
instagram_url
linkedin_url
x_url
primary_color
secondary_color
wall_template
cta_text
cta_url
created_at
updated_at
```

---

# 13. Testimonial Model

Suggested fields:

```text
testimonials

id
business_id

customer_name
testimonial_text
rating

social_platform
social_url
show_social_profile

show_name

consent_given
consent_timestamp

status
is_featured

submitted_at
approved_at
updated_at
```

### Status values

```text
PENDING
APPROVED
REJECTED
ARCHIVED
```

---

# 14. Important Privacy Architecture

The customer has two independent privacy choices.

## Name

```text
show_name = true / false
```

## Social profile

```text
show_social_profile = true / false
```

These must never be combined into one setting.

Possible combinations:

| Name | Social | Public result |
|---|---|---|
| Yes | Yes | John + Instagram |
| Yes | No | John |
| No | Yes | Anonymous + Instagram |
| No | No | Anonymous |

---

# 15. Privacy Enforcement

Privacy must be enforced at the backend/API/database level.

It must NOT simply be hidden with frontend CSS.

If:

```text
show_name = false
```

the public response should contain:

```text
display_name: "Anonymous Customer"
```

and should not expose the original name unnecessarily.

If:

```text
show_social_profile = false
```

the public API must not return the social URL.

---

# 16. Supabase Row Level Security

RLS must be enabled on all private application tables.

Example:

```text
User A
  ↓
Business A
  ↓
Testimonials A
```

User A must not be able to read or modify:

```text
Business B
Testimonials B
```

even if User A manually changes an ID in a request.

Every protected database operation must enforce ownership.

---

# 17. Public Data Security

The public wall should expose only information required for public display.

Allowed:

```text
business_name
business_logo
business_description

testimonial_text
rating
display_name
social_platform
social_url
```

But only when permitted.

Never expose unnecessarily:

```text
internal IDs
private customer name
private social URL
consent metadata
moderation notes
user IDs
private business information
```

---

# 18. Public Collection URL

Recommended:

```text
/t/business-slug
```

Example:

```text
/t/johns-designs
```

The customer does not need an account.

---

# 19. Public Wall URL

Recommended:

```text
/w/business-slug
```

Example:

```text
/w/johns-designs
```

---

# 20. Customer Testimonial Form

Required:

```text
Customer name

Testimonial

Rating
```

Optional:

```text
Social platform
Social URL
```

Privacy controls:

```text
[x] Show my name

[ ] Show my social profile
```

Consent:

```text
[x] I give permission for this testimonial
    to be displayed publicly.
```

Button:

```text
Submit Testimonial
```

---

# 21. Social Profile Feature

Supported initial platforms:

```text
Facebook
Instagram
LinkedIn
X
Other
```

The social profile is optional.

Providing a social URL does not automatically make it public.

The customer explicitly controls visibility.

---

# 22. Important Trust Rule

Do not call social-profile-linked testimonials:

> Verified testimonials

unless Nextlyf actually verifies the customer's identity or customer relationship.

Use language such as:

> Social profile

or:

> Public social profile

This avoids making unsupported trust claims.

---

# 23. Testimonial Approval Workflow

```text
Customer submits
       ↓
PENDING
       ↓
Business reviews
       ↓
APPROVED
       ↓
Public wall
```

Alternative:

```text
PENDING
  ↓
REJECTED
```

Approved testimonials can later become:

```text
ARCHIVED
```

---

# 24. Dashboard

The dashboard should show:

```text
Total Testimonials
Published
Pending
Archived
Average Rating
Wall Views
```

Primary action:

```text
Get Testimonial Link
```

---

# 25. No Email Dependency in MVP

Do not make email notifications a required infrastructure component.

Instead of:

```text
Customer submits
      ↓
Email service
      ↓
Business receives email
```

use:

```text
Customer submits
      ↓
Supabase
      ↓
Dashboard
      ↓
Pending: 7
```

The business sees pending testimonials when they log in.

---

# 26. Optional MVP Email

If email is desired during testing, it should be treated as an optional enhancement.

The application must still function correctly if email is disabled.

Email must never be required for:

- testimonial submission
- testimonial approval
- public wall
- dashboard
- analytics

---

# 27. Analytics

Do not use a paid analytics platform for MVP.

Build first-party analytics.

Event model:

```text
events

id
business_id
testimonial_id nullable
event_type
metadata
created_at
```

Event types:

```text
wall_view
collection_view
testimonial_submit
social_click
cta_click
```

---

# 28. Product Metrics

Track:

### Acquisition

```text
Landing visitors
Signups
```

### Activation

```text
Signups
Profile created
Wall created
First testimonial
First approved testimonial
```

### Engagement

```text
Testimonials received
Testimonials approved
Wall views
Social clicks
CTA clicks
```

### Retention

```text
7-day active businesses
30-day active businesses
```

---

# 29. North Star Metric

Recommended North Star Metric:

> **Businesses with at least 3 published testimonials.**

This is better than simply tracking signups.

A signup does not prove value.

A business with multiple published testimonials has started building a real social-proof asset.

---

# 30. Infrastructure Cost Strategy

## $0 during MVP

The following should remain free:

```text
GitHub
Render hosting
Supabase database
Supabase authentication
Supabase storage
Custom analytics
```

---

# 31. Storage Strategy

Supabase Free Storage should initially be used only for:

- Business logos
- Small application assets

To keep the MVP comfortably within free limits:

> **Do not implement customer-uploaded testimonial photos in the first MVP.**

The testimonial should support:

- Name
- Text
- Rating
- Social profile

without requiring image uploads.

Customer photos can be added later.

---

# 32. Image Upload Rules

Business logo:

- Validate file type
- Limit file size
- Resize/optimize where possible
- Store in Supabase Storage
- Store only the resulting URL/path in PostgreSQL

Do not store binary image data directly in PostgreSQL.

---

# 33. No Redis

Do not introduce Redis for MVP.

Use:

- PostgreSQL
- Application-level caching where useful
- Browser caching
- Render/server caching where appropriate

Redis can be added later if actual traffic requires it.

---

# 34. No Separate Backend Server

Do not build:

```text
Next.js
+
Node API
+
Express
+
Separate database API
```

unless a concrete requirement appears.

Prefer:

```text
Next.js
+
Supabase
```

This reduces:

- Cost
- Deployment complexity
- Maintenance
- AI coding complexity
- Security surface

---

# 35. Hosting

Render Free Web Service should host the Next.js application.

Expected behavior:

- Free hosting
- Automatic deployments from GitHub
- HTTPS
- Environment variables

Important:

Free Render services can sleep after inactivity.

This is acceptable for MVP validation.

Do not design the product around zero-downtime infrastructure at this stage.

---

# 36. Production Upgrade Trigger

Only move away from Render Free when there is a business reason.

Examples:

- Users complain about cold starts.
- Traffic becomes meaningful.
- SLA requirements appear.
- Revenue can support hosting.
- Background jobs require persistent workers.

Do not upgrade infrastructure simply because the product is called "production."

---

# 37. Custom Domain

A custom domain is not free.

Example:

```text
nextlyf.com
```

Domain registration will require payment.

However, it is not required to build or validate the application.

During development use:

```text
Render-provided domain
```

Later connect:

```text
nextlyf.com
```

---

# 38. Billing

Do not implement paid subscriptions during the first development phase unless monetization testing is specifically required.

The product can initially operate as:

```text
Free MVP
```

Then introduce:

```text
Free
Pro
Business
```

after product validation.

---

# 39. Application URL Structure

```text
/
 /pricing
 /login
 /signup
 /forgot-password

 /dashboard
 /dashboard/profile
 /dashboard/testimonials
 /dashboard/testimonials/:id
 /dashboard/wall
 /dashboard/settings
 /dashboard/analytics

 /t/:businessSlug
 /w/:businessSlug
```

---

# 40. API Structure

Suggested:

```text
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout

GET /api/business
PATCH /api/business

GET /api/testimonials
GET /api/testimonials/:id

POST /api/testimonials
PATCH /api/testimonials/:id

POST /api/testimonials/:id/approve
POST /api/testimonials/:id/reject
POST /api/testimonials/:id/archive
POST /api/testimonials/:id/feature

GET /api/analytics
```

Public:

```text
GET /api/public/wall/:slug
POST /api/public/testimonial/:slug
POST /api/public/events
```

---

# 41. Security Requirements

Implement:

- Supabase RLS
- Server-side validation
- Authentication
- Authorization
- Input sanitization
- URL validation
- Rate limiting
- XSS protection
- Safe file upload handling
- Secure session management

Never trust frontend validation.

---

# 42. URL Validation

Only permit:

```text
http://
https://
```

Reject:

```text
javascript:
data:
file:
```

Social URLs must be validated before storage.

---

# 43. Spam Protection

The public form must include:

- Honeypot field
- Rate limiting
- Server-side validation
- Basic abuse prevention

CAPTCHA should not be required initially.

If spam becomes a problem, introduce CAPTCHA later.

---

# 44. Public Wall

The public wall should contain:

```text
Business logo

Business name

Description

Average rating

Testimonials

Featured testimonials

CTA
```

Example:

```text
              [LOGO]

          John's Designs

       ⭐ 4.9/5 from customers

--------------------------------

        What customers say

--------------------------------

★★★★★

"Absolutely amazing service."

Sarah M.
Instagram ↗

--------------------------------

★★★★★

"Would definitely recommend."

Michael R.
```

---

# 45. Wall Customization

MVP supports:

- Logo
- Primary color
- Secondary color
- Three templates

Templates:

```text
Classic
Modern
Minimal
```

Do not build a drag-and-drop page builder.

---

# 46. SEO

Public walls should be indexable.

Title:

```text
John's Designs — Customer Testimonials
```

Description:

```text
See what customers are saying about John's Designs.
```

Add:

- Open Graph metadata
- Twitter/X metadata where appropriate
- Canonical URLs

Structured review data must only be implemented in accordance with current search-engine guidelines.

---

# 47. Performance

Target:

> Public wall should feel fast on a normal mobile connection.

Requirements:

- Optimized images
- Minimal JavaScript
- Server rendering where useful
- Caching
- Lazy loading where appropriate
- Small bundle size

---

# 48. Mobile First

The testimonial collection form must be designed primarily for mobile.

Customer traffic will likely come from:

- WhatsApp
- Facebook
- Instagram
- Messenger
- Direct links

Requirements:

- Large tap targets
- Easy star selection
- Clear form validation
- Fast loading
- No unnecessary fields

---

# 49. Landing Page

Hero:

> **Turn happy customers into your best marketing.**

Subtitle:

> Collect genuine testimonials, showcase them beautifully, and share your customer love anywhere.

CTA:

```text
Create Your Free Wall
```

Secondary:

```text
See an Example
```

---

# 50. Landing Page Structure

```text
Hero
 ↓
Example testimonial wall
 ↓
How it works
 ↓
Social-profile feature
 ↓
Use cases
 ↓
Features
 ↓
Pricing
 ↓
FAQ
 ↓
CTA
```

---

# 51. Onboarding

After signup:

```text
Step 1
What's your business name?

Step 2
Tell customers what you do.

Step 3
Add your logo.

Step 4
Your testimonial wall is ready!
```

Then show:

```text
Your testimonial link:

nextlyf.com/t/business-name

[Copy Link]
```

---

# 52. Core Customer Journey

```text
Customer receives link
        ↓
Opens form
        ↓
Writes testimonial
        ↓
Selects rating
        ↓
Optionally adds social profile
        ↓
Chooses name visibility
        ↓
Chooses social visibility
        ↓
Accepts consent
        ↓
Submits
        ↓
Success
```

---

# 53. Core Business Journey

```text
Signup
 ↓
Create Profile
 ↓
Wall Created
 ↓
Copy Collection Link
 ↓
Send To Customer
 ↓
Customer Submits
 ↓
Dashboard Shows Pending
 ↓
Business Approves
 ↓
Wall Updated
 ↓
Business Shares Wall
```

---

# 54. Core Prospect Journey

```text
Prospect receives wall link
        ↓
Views business
        ↓
Sees average rating
        ↓
Reads testimonials
        ↓
Sees optional social profiles
        ↓
Builds trust
        ↓
Clicks CTA
```

---

# 55. Development Tasklist

## PHASE 0 — Project Setup

- [ ] TASK-001 — Initialize GitHub repository.
- [ ] TASK-002 — Initialize Next.js project.
- [ ] TASK-003 — Configure TypeScript.
- [ ] TASK-004 — Configure Tailwind CSS.
- [ ] TASK-005 — Configure linting.
- [ ] TASK-006 — Configure formatting.
- [ ] TASK-007 — Configure environment variables.
- [ ] TASK-008 — Create Supabase project using Free Plan.
- [ ] TASK-009 — Configure Supabase PostgreSQL.
- [ ] TASK-010 — Configure Supabase Auth.
- [ ] TASK-011 — Configure Supabase Storage.
- [ ] TASK-012 — Configure Supabase RLS.
- [ ] TASK-013 — Configure database migrations.
- [ ] TASK-014 — Configure local development environment.
- [ ] TASK-015 — Connect Render Free Web Service.
- [ ] TASK-016 — Connect GitHub to Render.
- [ ] TASK-017 — Create staging/development environment strategy.
- [ ] TASK-018 — Configure error logging.
- [ ] TASK-019 — Configure test framework.
- [ ] TASK-020 — Configure CI.

---

# 56. PHASE 1 — Design System

- [ ] TASK-021 — Typography system.
- [ ] TASK-022 — Spacing system.
- [ ] TASK-023 — Button components.
- [ ] TASK-024 — Input components.
- [ ] TASK-025 — Textarea components.
- [ ] TASK-026 — Select components.
- [ ] TASK-027 — Modal.
- [ ] TASK-028 — Toast notifications.
- [ ] TASK-029 — Avatar.
- [ ] TASK-030 — Star rating.
- [ ] TASK-031 — Testimonial card.
- [ ] TASK-032 — Loading states.
- [ ] TASK-033 — Empty states.
- [ ] TASK-034 — Error states.
- [ ] TASK-035 — Responsive navigation.

---

# 57. PHASE 2 — Authentication

- [ ] TASK-036 — Registration.
- [ ] TASK-037 — Login.
- [ ] TASK-038 — Logout.
- [ ] TASK-039 — Password reset.
- [ ] TASK-040 — Session handling.
- [ ] TASK-041 — Protected routes.
- [ ] TASK-042 — Authorization middleware.
- [ ] TASK-043 — Authentication tests.

---

# 58. PHASE 3 — Business Profile

- [ ] TASK-044 — Business database migration.
- [ ] TASK-045 — Profile setup flow.
- [ ] TASK-046 — Slug generation.
- [ ] TASK-047 — Slug uniqueness.
- [ ] TASK-048 — Profile editing.
- [ ] TASK-049 — Logo upload through Supabase Storage.
- [ ] TASK-050 — Social links.
- [ ] TASK-051 — Business description.
- [ ] TASK-052 — Website URL.
- [ ] TASK-053 — Profile validation.
- [ ] TASK-054 — Business RLS policies.

---

# 59. PHASE 4 — Testimonial Collection

- [ ] TASK-055 — Testimonial database migration.
- [ ] TASK-056 — Public testimonial route.
- [ ] TASK-057 — Mobile-first testimonial form.
- [ ] TASK-058 — Rating input.
- [ ] TASK-059 — Customer name.
- [ ] TASK-060 — Testimonial text.
- [ ] TASK-061 — Social platform selector.
- [ ] TASK-062 — Social URL validation.
- [ ] TASK-063 — Show-name toggle.
- [ ] TASK-064 — Show-social-profile toggle.
- [ ] TASK-065 — Consent checkbox.
- [ ] TASK-066 — Server-side validation.
- [ ] TASK-067 — Honeypot.
- [ ] TASK-068 — Rate limiting.
- [ ] TASK-069 — Testimonial submission.
- [ ] TASK-070 — Success state.
- [ ] TASK-071 — Error states.
- [ ] TASK-072 — Privacy tests.

---

# 60. PHASE 5 — Testimonial Management

- [ ] TASK-073 — Testimonial dashboard.
- [ ] TASK-074 — Pending view.
- [ ] TASK-075 — Published view.
- [ ] TASK-076 — Archived view.
- [ ] TASK-077 — Search.
- [ ] TASK-078 — Approve.
- [ ] TASK-079 — Reject.
- [ ] TASK-080 — Archive.
- [ ] TASK-081 — Feature.
- [ ] TASK-082 — Edit.
- [ ] TASK-083 — Delete.
- [ ] TASK-084 — Ownership authorization tests.

---

# 61. PHASE 6 — Public Wall

- [ ] TASK-085 — Public wall route.
- [ ] TASK-086 — Wall header.
- [ ] TASK-087 — Business profile.
- [ ] TASK-088 — Rating summary.
- [ ] TASK-089 — Testimonial grid.
- [ ] TASK-090 — Testimonial cards.
- [ ] TASK-091 — Anonymous display.
- [ ] TASK-092 — Social profile display.
- [ ] TASK-093 — Featured testimonials.
- [ ] TASK-094 — CTA.
- [ ] TASK-095 — Responsive layout.
- [ ] TASK-096 — Classic template.
- [ ] TASK-097 — Modern template.
- [ ] TASK-098 — Minimal template.
- [ ] TASK-099 — SEO metadata.
- [ ] TASK-100 — Open Graph metadata.
- [ ] TASK-101 — Public API privacy tests.

---

# 62. PHASE 7 — Wall Customization

- [ ] TASK-102 — Customization interface.
- [ ] TASK-103 — Logo settings.
- [ ] TASK-104 — Color settings.
- [ ] TASK-105 — Template selection.
- [ ] TASK-106 — Live preview.
- [ ] TASK-107 — Save customization.
- [ ] TASK-108 — Mobile rendering tests.

---

# 63. PHASE 8 — Analytics

- [ ] TASK-109 — Event database migration.
- [ ] TASK-110 — Wall-view tracking.
- [ ] TASK-111 — Collection-view tracking.
- [ ] TASK-112 — Testimonial submission tracking.
- [ ] TASK-113 — Social click tracking.
- [ ] TASK-114 — CTA click tracking.
- [ ] TASK-115 — Analytics dashboard.
- [ ] TASK-116 — Average rating calculation.
- [ ] TASK-117 — Published testimonial count.
- [ ] TASK-118 — Funnel calculations.

---

# 64. PHASE 9 — Notifications

## MVP requirement

No external email provider is required.

Implement:

- [ ] TASK-119 — Dashboard pending count.
- [ ] TASK-120 — Notification badge.
- [ ] TASK-121 — Recent testimonial indicator.

## Post-MVP

Do NOT implement unless explicitly approved:

- Email infrastructure
- Email templates
- Email delivery service
- Automated reminders
- SMS
- WhatsApp

---

# 65. PHASE 10 — Security

- [ ] TASK-122 — Audit Supabase RLS.
- [ ] TASK-123 — Audit authorization.
- [ ] TASK-124 — Audit public API exposure.
- [ ] TASK-125 — Audit XSS protection.
- [ ] TASK-126 — Audit URL validation.
- [ ] TASK-127 — Audit rate limiting.
- [ ] TASK-128 — Audit file uploads.
- [ ] TASK-129 — Audit authentication.
- [ ] TASK-130 — Dependency security audit.
- [ ] TASK-131 — Privacy test suite.
- [ ] TASK-132 — Unauthorized access tests.

---

# 66. PHASE 11 — Admin

- [ ] TASK-133 — Admin authentication.
- [ ] TASK-134 — User list.
- [ ] TASK-135 — Business list.
- [ ] TASK-136 — Testimonial moderation.
- [ ] TASK-137 — Abuse reports.
- [ ] TASK-138 — Account suspension.
- [ ] TASK-139 — Admin audit log.

Admin may initially be simple and internal.

---

# 67. PHASE 12 — Marketing Website

- [ ] TASK-140 — Landing page.
- [ ] TASK-141 — Example wall.
- [ ] TASK-142 — Feature section.
- [ ] TASK-143 — How-it-works section.
- [ ] TASK-144 — Social profile feature.
- [ ] TASK-145 — Use cases.
- [ ] TASK-146 — Pricing placeholder.
- [ ] TASK-147 — FAQ.
- [ ] TASK-148 — Signup CTA.
- [ ] TASK-149 — SEO.
- [ ] TASK-150 — Basic analytics.

---

# 68. PHASE 13 — Testing

- [ ] TASK-151 — Unit tests.
- [ ] TASK-152 — Authentication tests.
- [ ] TASK-153 — Business profile tests.
- [ ] TASK-154 — Testimonial submission tests.
- [ ] TASK-155 — Privacy tests.
- [ ] TASK-156 — Approval workflow tests.
- [ ] TASK-157 — Public wall tests.
- [ ] TASK-158 — Analytics tests.
- [ ] TASK-159 — Security tests.
- [ ] TASK-160 — Mobile tests.
- [ ] TASK-161 — Cross-browser tests.
- [ ] TASK-162 — End-to-end core journey.

---

# 69. PHASE 14 — Deployment

- [ ] TASK-163 — Production Supabase project.
- [ ] TASK-164 — Production environment variables.
- [ ] TASK-165 — Render production service.
- [ ] TASK-166 — HTTPS.
- [ ] TASK-167 — Storage configuration.
- [ ] TASK-168 — Database backup strategy.
- [ ] TASK-169 — Error monitoring.
- [ ] TASK-170 — Deployment pipeline.
- [ ] TASK-171 — Production smoke tests.
- [ ] TASK-172 — Launch checklist.

---

# 70. Definition of Done

A task is complete only when:

```text
[ ] Implementation complete
[ ] TypeScript passes
[ ] Lint passes
[ ] Tests pass
[ ] Build passes
[ ] Mobile behavior verified
[ ] Loading state handled
[ ] Error state handled
[ ] Authorization verified
[ ] Privacy verified
[ ] Accessibility considered
[ ] No console errors
[ ] Documentation updated
```

---

# 71. AI Coding Agent Rules

Codex must follow these rules.

1. Do not invent features outside this PRD.
2. Do not silently change product behavior.
3. Do not introduce paid infrastructure without explicit approval.
4. Do not use Render PostgreSQL.
5. Use Supabase PostgreSQL for persistent data.
6. Use Supabase Auth for authentication.
7. Use Supabase Storage for MVP file storage.
8. Do not introduce Redis unless explicitly approved.
9. Do not introduce an external email provider unless explicitly approved.
10. Do not introduce AI APIs.
11. Do not introduce WhatsApp/SMS APIs.
12. Never expose private testimonial information through public APIs.
13. Never rely solely on frontend authorization.
14. Use Supabase RLS for database-level protection.
15. Never claim a social profile is verified unless an actual verification mechanism exists.
16. Do not implement testimonial importing in MVP.
17. Every meaningful feature requires tests.
18. Every feature needs loading and error states.
19. Every database change requires a migration.
20. Keep the architecture simple.

---

# 72. Repository Structure

Recommended:

```text
/docs
    PRD.md
    ARCHITECTURE.md
    DATABASE.md
    API.md
    DESIGN_SYSTEM.md
    SECURITY.md
    ANALYTICS.md
    TESTING.md
    DEPLOYMENT.md
    FREE_TIER.md

/tasks
    TASKS.md

PROJECT_STATUS.md
CHANGELOG.md
```

---

# 73. FREE_TIER.md

The repository must contain a `FREE_TIER.md` file documenting:

```text
Service
Purpose
Free tier used
Current usage
Approximate limit
What happens when limit is reached
Upgrade trigger
```

This prevents an AI coding agent from accidentally introducing paid infrastructure.

---

# 74. Project Status Tracking

Maintain:

```text
PROJECT_STATUS.md
```

Example:

```text
# Nextlyf Development Status

## Overall Progress

37%

## Current Phase

Phase 4 — Testimonial Collection

## Current Task

TASK-066

## Completed Tasks

65

## Remaining Tasks

107

## Build

PASS

## Tests

142 passing
3 failing

## Blockers

None

## Infrastructure

Render Free
Supabase Free

## Paid Services

None

## Next Task

TASK-067
```

---

# 75. AI Development Loop

Codex should follow:

```text
Read PRD
 ↓
Read PROJECT_STATUS
 ↓
Read relevant architecture documentation
 ↓
Select next incomplete task
 ↓
Inspect existing implementation
 ↓
Create implementation plan
 ↓
Implement
 ↓
Run tests
 ↓
Run lint
 ↓
Run build
 ↓
Fix failures
 ↓
Check privacy/security
 ↓
Update documentation
 ↓
Update PROJECT_STATUS
 ↓
Mark task complete
 ↓
Move to next task
```

---

# 76. No Paid-Service Drift

Before adding a dependency, Codex must ask:

```text
1. Is this dependency necessary?
2. Can Next.js handle it?
3. Can Supabase handle it?
4. Can PostgreSQL handle it?
5. Can an open-source/free alternative handle it?
6. Does it introduce a recurring cost?
7. Does the free tier have a meaningful limit?
```

If a paid service is proposed, document:

```text
Service:
Reason:
Why current stack is insufficient:
Expected cost:
Free alternative:
Why free alternative is insufficient:
```

Do not install it automatically.

---

# 77. Infrastructure Upgrade Triggers

Only upgrade when actual product usage justifies it.

## Supabase upgrade trigger

Consider paid Supabase when:

- Database approaches free storage limits
- Storage approaches free limits
- API usage becomes meaningful
- Authentication usage approaches limits
- Production reliability requires paid features

## Render upgrade trigger

Consider paid Render when:

- Cold starts negatively affect users
- Traffic becomes meaningful
- Always-on service becomes necessary
- Revenue can justify it

## Email provider trigger

Introduce email when:

- User feedback shows notifications are needed
- Dashboard-only notifications reduce activation
- Testimonial collection needs reminders

## Payment provider trigger

Introduce billing when:

- Product has demonstrated demand
- Pricing is validated
- There is a real paid feature set

---

# 78. MVP Cost Target

The target infrastructure cost is:

```text
$0/month
```

excluding:

- Optional custom domain
- Optional paid development tools
- Optional third-party services added intentionally
- Personal developer hardware/internet costs

The application itself must not require a paid SaaS subscription to operate during MVP validation.

---

# 79. Expected Free MVP Stack

```text
┌─────────────────────────────────────────────┐
│                 NEXTLYF                     │
├─────────────────────────────────────────────┤
│ Frontend                                    │
│ Next.js + TypeScript + Tailwind             │
├─────────────────────────────────────────────┤
│ Hosting                                     │
│ Render Free                                 │
├─────────────────────────────────────────────┤
│ Backend                                     │
│ Next.js Server Actions / API                │
├─────────────────────────────────────────────┤
│ Database                                    │
│ Supabase PostgreSQL Free                    │
├─────────────────────────────────────────────┤
│ Authentication                              │
│ Supabase Auth Free                          │
├─────────────────────────────────────────────┤
│ Storage                                     │
│ Supabase Storage Free                       │
├─────────────────────────────────────────────┤
│ Security                                    │
│ Supabase Row Level Security                 │
├─────────────────────────────────────────────┤
│ Analytics                                   │
│ PostgreSQL event tracking                   │
├─────────────────────────────────────────────┤
│ Source Control                              │
│ GitHub Free                                 │
├─────────────────────────────────────────────┤
│ Email                                       │
│ None required                               │
├─────────────────────────────────────────────┤
│ Redis                                       │
│ None                                        │
├─────────────────────────────────────────────┤
│ AI                                          │
│ None                                        │
├─────────────────────────────────────────────┤
│ SMS / WhatsApp                              │
│ None                                        │
└─────────────────────────────────────────────┘
```

---

# 80. Final MVP Acceptance Test

The MVP is ready when the following works from beginning to end:

```text
User visits Nextlyf
        ↓
Creates account
        ↓
Creates business
        ↓
Gets testimonial link
        ↓
Opens link on mobile
        ↓
Customer submits testimonial
        ↓
Customer optionally adds Instagram/Facebook/etc.
        ↓
Customer chooses name visibility
        ↓
Customer chooses social visibility
        ↓
Customer accepts consent
        ↓
Submission enters PENDING
        ↓
Business sees pending testimonial
        ↓
Business approves
        ↓
Testimonial appears on public wall
        ↓
Visitor sees testimonial
        ↓
Visitor sees social profile only if permitted
        ↓
Visitor clicks business CTA
        ↓
Analytics records activity
```

If this works reliably, Nextlyf has a valid MVP.

---

# 81. Post-MVP Roadmap

Only after validating the core loop:

## V1.1

- QR codes
- Better analytics
- More wall templates
- Customer photos
- Better social sharing
- Shareable testimonial graphics

## V1.5

- Video testimonials
- Email requests
- Automated reminders
- Embeddable widgets
- Multiple testimonial collections

## V2

- Shopify
- WooCommerce
- WordPress
- Webflow
- Zapier
- Make
- CRM integrations

## V3

- AI summaries
- AI social posts
- AI testimonial graphics
- AI categorization
- Automated campaigns

## V4

Potential verified-testimonial system.

---

# 82. Final Product Definition

> **Nextlyf is a mobile-first SaaS that lets a business create a branded public testimonial wall, generate a customer submission link, collect customer testimonials with optional social-profile links and independent name/social visibility controls, review and approve submissions, publish approved testimonials, share the wall publicly, and measure wall/testimonial engagement — using a $0/month MVP infrastructure based on Render Free + Supabase Free.**

The core product loop is:

```text
Collection
    ↓
Approval
    ↓
Wall
    ↓
Sharing
    ↓
Trust
    ↓
Conversion
```

The first objective is not to build every possible testimonial feature.

The first objective is to prove that this loop works.
