Project Requirement Document (PRD)

Project Title: GymBuddy – Daily Gym Motivation & Accountability Tracker

1. Overview

Problem Statement:People often fail to consistently go to the gym due to lack of motivation, accountability, and structure. A simple mobile-accessible web app can help a small group (friends) stay consistent with discipline, by tracking attendance, issuing reminders, and adding light gamification.

Goal:To build a lightweight website that allows users to:

Log daily gym attendance

Track their gym streaks

View leaderboard (optional)

Get reminders and motivational nudges

Participate in group accountability and challenges

2. User Roles

a. Normal User

Register/login

Join or create a group

Log gym attendance

View personal and group stats

Set goals (e.g. 5 days/week)

View motivation quotes/challenges

b. Admin (Group Owner)

Create a group

Approve members

Set weekly/monthly challenges

Reset or edit attendance manually

View all members’ stats

3. Core Features

Authentication

Signup/Login (email, phone or Google OAuth)

Forgot password

Persistent login (JWT)

Group Management

Create a group

Join group via code or link

Remove members (admin)

Daily Check-in

One-tap check-in for gym attendance (once per day)

Add optional note (e.g., “leg day”)

Can only mark attendance on same day (no past/future)

Progress & Streak Tracking

Track daily/weekly attendance

Show streak count (e.g. 7-day streak)

Weekly and monthly goal progress

Leaderboard (Optional)

Compare group members based on attendance or streaks

Reminders & Notifications

Daily reminder to check-in (Email, browser notification or SMS)

Motivational quote or gym tip of the day

Challenges & Rewards

Weekly or Monthly goals (e.g., 20 check-ins/month)

Group challenges (e.g., no skip week)

Reward or badge system

Social Touch (Optional Phase 2)

Comment on member’s check-in (“Nice work!”)

Reaction emojis (👍🔥💪)

4. UI Pages

Landing Page

App intro, signup/login

Dashboard

Daily check-in

Today’s status

Streak tracker

Group stats (top members)

Group Page

Group members

Leaderboard

Challenges

Admin panel (if applicable)

Profile Page

Edit profile

Personal stats

Past attendance log

Settings

Notifications

Group settings

Account preferences

5. Tech Stack Suggestions

Layer



Tech Suggestions

Frontend
Make new repo in my github called GymBuddy

React.js, Tailwind CSS

Backend (API)
Node.js + Express / Django REST API

Database

MongoDB / PostgreSQL

Auth

Firebase Auth / JWT

Notifications

Email (SendGrid), Web Push, SMS (Twilio)

Hosting

Github pages (Frontend), Render (Backend)

