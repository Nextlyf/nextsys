# Nextlyf MVP Task List

This task list is derived from the MVP technical PRD and infrastructure plan in `Nextlyf plan.md`. It is organized by area, includes subtasks, and is designed for tracking progress through implementation.

> Status values:
> - `not started`
> - `in progress`
> - `done`

## 1. Infrastructure & Platform Setup

### 1.1 Repository and Hosting
- [ ] Setup GitHub repository and branch strategy `not started`
- [ ] Confirm default branch is `main` and enable branch protection if applicable `not started`
- [ ] Configure Render free web service for deployment `not started`
- [ ] Connect Render to GitHub repository for automatic deploys `not started`

### 1.2 Supabase Backend
- [ ] Create Supabase project on free tier `not started`
- [ ] Configure Supabase Auth `not started`
- [ ] Configure Supabase Storage for business logos and attachments `not started`
- [ ] Configure Supabase database and Row Level Security (RLS) `not started`
- [ ] Add Supabase API keys / env variables to Render `not started`

### 1.3 Infrastructure Rules
- [ ] Ensure Render PostgreSQL is NOT used for application data `not started`
- [ ] Confirm all persistent data is stored in Supabase PostgreSQL `not started`
- [ ] Document infrastructure boundaries and free-tier limits `not started`

## 2. Database Design & Migrations

### 2.1 Schema Design
- [ ] Define `businesses` table `not started`
- [ ] Define `testimonials` table `not started`
- [ ] Define `users` / `business_users` if needed for login `not started`
- [ ] Define `reviews`, `activities`, or `analytics` tables as required `not started`

### 2.2 MVP Fields
- [ ] Add business profile fields: name, description, logo, website, social links `not started`
- [ ] Add testimonial fields: customer name, text, star rating, social profile, visibility toggles, consent, timestamp `not started`
- [ ] Add status fields: submitted, approved, rejected, archived, featured `not started`
- [ ] Add business wall / branding fields: CTA, public wall settings, customization controls `not started`

### 2.3 Migrations and RLS
- [ ] Implement Supabase migrations for schema creation `not started`
- [ ] Implement RLS policies for business owners and public access `not started`
- [ ] Test RLS policies for testimonial submission and admin review flows `not started`

## 3. Authentication

- [ ] Implement business registration flow with Supabase Auth `in progress`
- [ ] Implement business login flow `in progress`
- [ ] Implement logout `in progress`
- [ ] Implement password reset `not started`
- [ ] Validate authentication flows on the dashboard and API side `not started`

## 4. Business Onboarding & Profile

- [ ] Build business registration page `done`
- [ ] Build business login page `done`
- [ ] Build dashboard home for authenticated business users `done`
- [ ] Build business profile edit page `not started`
- [ ] Add business profile fields: name, description, logo, website, social links `not started`
- [ ] Save business profile data to Supabase `not started`

## 5. Testimonial Collection Flow

- [ ] Build public testimonial collection link generator `not started`
- [ ] Build customer submission form without requiring login `not started`
- [ ] Add fields: customer name, testimonial text, star rating, social profile, consent `not started`
- [ ] Add toggles for show name and show social profile `not started`
- [ ] Persist submissions as `submitted` in the database `not started`
- [ ] Handle validation, spam prevention, and UX for the form `not started`

## 6. Business Review & Moderation

- [ ] Build testimonial management list in dashboard `not started`
- [ ] Show status, customer name, text, rating, social profile, timestamp `not started`
- [ ] Add Approve action `not started`
- [ ] Add Reject action `not started`
- [ ] Add Archive action `not started`
- [ ] Add Delete action `not started`
- [ ] Add Feature testimonial action `not started`
- [ ] Implement state transitions and update database status `not started`

## 7. Public Wall Experience

- [ ] Build responsive public testimonial wall page `not started`
- [ ] Show business branding and public profile fields `not started`
- [ ] Display approved testimonials only `not started`
- [ ] Render star ratings, anonymous names, and optional social profile links `not started`
- [ ] Highlight featured testimonials `not started`
- [ ] Add call-to-action (CTA) to encourage prospects to engage `not started`
- [ ] Add SEO metadata for public wall pages `not started`

## 8. Basic Analytics

- [ ] Track wall visits and engagement activity `not started`
- [ ] Capture testimonial submission counts and approval rates `not started`
- [ ] Display simple dashboard analytics to business users `not started`
- [ ] Store analytics data in Supabase if needed `not started`

## 9. UI / UX and Frontend

- [ ] Setup Next.js project with TypeScript `done`
- [ ] Setup Tailwind CSS `done`
- [ ] Create reusable component system for forms, cards, buttons, layout `in progress`
- [ ] Build responsive pages for mobile and desktop `in progress`
- [ ] Ensure accessible form labels and interactions `in progress`

## 10. Testing and Validation

- [ ] Perform manual end-to-end validation for signup, submission, approval, and wall viewing `not started`
- [ ] Verify authentication and authorization flows `not started`
- [ ] Verify Supabase RLS policies for public and private data access `not started`
- [ ] Confirm deployment on Render and environment variables `not started`
- [ ] Document areas for follow-up after MVP launch `not started`

## 11. Out-of-Scope / Post-MVP Notes

These items are explicitly excluded from the MVP and should not be implemented at this stage:
- Existing testimonial importing
- Facebook review importing
- Instagram review importing
- Google review importing
- Scraping or automatic review sync
- Video testimonials
- AI-generated testimonials or AI rewriting
- WhatsApp API / SMS
- CRM, Shopify, WooCommerce, Zapier, Make integrations
- Custom domains
- Multiple testimonial walls
- Team accounts and advanced permissions
- Advanced billing, affiliate system, advanced email automation

## 12. Progress Tracking

Use this section for tracking work in progress and notes.

### Current sprint / focus
- [ ] Infrastructure and Supabase setup `not started`
- [ ] Core schema and authentication `not started`
- [ ] Business profile and testimonial submission `not started`
- [ ] Review workflow and public wall `not started`

### Notes
- Keep MVP within free-tier Supabase and Render limits.
- Prioritize the core testimonial collection → approval → public wall loop.
