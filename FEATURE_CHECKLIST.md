# MCA Study Helper - Feature Checklist

This file tracks implemented, partially implemented and planned features.
Update the checkbox and status whenever a feature is completed.

## Status Legend

- `[x]` Completed
- `[ ]` Not started
- `[-]` Partially completed or prototype only

## Current Summary

- Current stage: Static frontend prototype
- Final architecture: Modular Monolith with separate frontend and backend
- Backend status: Not started
- Database status: Not started
- Last updated: June 22, 2026

---

## 1. Existing Study Resources

- [x] Home page
- [x] Semester-wise subject sections
- [x] Theory subject cards
- [x] Practical subject cards
- [x] Previous-year question papers
- [x] Study-material PDF collection
- [x] Automatic resource-card generation
- [x] PDF gallery
- [x] PDF gallery search
- [x] PDF cover previews
- [x] Dedicated PDF viewer
- [-] English/Hindi PDF switching
- [x] About page
- [x] User guide page

## 2. Theme and Interface

- [x] Responsive page layouts
- [x] Light theme
- [x] Dark theme
- [x] Sepia theme
- [x] Pink theme
- [x] Sky Blue theme
- [x] Save selected theme in localStorage
- [x] Collapsible study-material blocks
- [ ] Final accessibility audit
- [ ] Keyboard navigation audit
- [ ] Screen-reader labels audit
- [ ] Fix all broken links
- [ ] Fix remaining text/emoji encoding issues

## 3. Question Bank

- [x] Subject-based question loading
- [x] Question list and detail view
- [x] Question search
- [x] Marks filter
- [x] Difficulty filter
- [x] Most-repeated questions view
- [x] Sort by repetition
- [x] Sort by marks
- [x] Sort by latest paper
- [x] Sort by oldest paper
- [x] Previous-paper appearance history
- [x] Related questions
- [x] English answers
- [x] Hinglish answers
- [x] Short answer mode
- [x] Exam answer mode
- [x] Detailed answer mode
- [x] Question images and diagrams
- [x] Tables and code blocks
- [x] Bookmark questions using localStorage
- [x] Revision list using localStorage
- [x] Mark questions as completed
- [x] Completion progress
- [-] Question data available for selected subjects only
- [ ] Add question banks for all subjects
- [ ] Move bookmarks and progress to student accounts

## 4. Authentication and Users

- [-] Prototype browser-side login
- [-] Prototype Admin, Editor and Student roles
- [-] Prototype protected pages
- [x] Logout action in the prototype
- [x] Access-denied page
- [ ] Remove hardcoded frontend credentials
- [ ] Create secure backend registration
- [ ] Create secure backend login
- [ ] Password hashing
- [ ] JWT access tokens
- [ ] Refresh-token flow
- [ ] Forgot-password flow
- [ ] Email verification
- [ ] Role-based backend authorization
- [ ] Student profile
- [ ] Profile photo
- [ ] Semester and enrolled-subject settings
- [ ] Blocked-users list
- [ ] Cloud-synced preferences

## 5. Backend Foundation

- [ ] Create the `backend` project
- [ ] Add Node.js and TypeScript configuration
- [ ] Add environment-variable validation
- [ ] Create modular backend structure
- [ ] Add request validation
- [ ] Add centralized error handling
- [ ] Add API response conventions
- [ ] Add API documentation
- [ ] Add application logging
- [ ] Add unit-test setup
- [ ] Add integration-test setup
- [ ] Add Docker Compose
- [ ] Add development and production configuration

## 6. Database and Storage

- [ ] Set up PostgreSQL
- [ ] Set up Prisma ORM
- [ ] Create Prisma schema
- [ ] Create migrations
- [ ] Create seed data
- [ ] Users table
- [ ] Subjects table
- [ ] Questions and answers tables
- [ ] Papers and PDFs tables
- [ ] Bookmarks table
- [ ] Notes table
- [ ] Progress table
- [ ] Discussions and comments tables
- [ ] Chat and messages tables
- [ ] Notifications table
- [ ] Moderation and reports tables
- [ ] File-upload metadata
- [ ] Cloud file storage
- [ ] Database backup plan

## 7. Real Admin Panel

- [-] Basic Admin information page
- [-] Local contributor-management prototype
- [ ] Admin dashboard statistics
- [ ] Add/edit/delete semesters
- [ ] Add/edit/delete subjects
- [ ] Add/edit/delete study materials
- [ ] Upload and manage PDFs
- [ ] Add/edit/delete questions
- [ ] Add/edit/delete answers
- [ ] Manage assignments
- [ ] Manage students and roles
- [ ] Review reports
- [ ] Suspend or ban accounts
- [ ] Content publishing workflow
- [ ] Audit log

## 8. Discussion and Doubt Board

- [ ] Subject-wise discussion rooms
- [ ] Create a discussion post
- [ ] Question-specific discussion threads
- [ ] PDF-specific discussion threads
- [ ] Comments and replies
- [ ] Nested replies
- [ ] Answer upvotes
- [ ] Mark a doubt as solved
- [ ] Mention students using `@username`
- [ ] Reactions
- [ ] Anonymous academic doubts
- [ ] Sort discussions by latest/popular/unanswered
- [ ] Search discussions
- [ ] Edit and delete own posts
- [ ] Report a post or comment

## 9. Real-Time Chat

- [ ] Configure Socket.IO
- [ ] One-to-one chat
- [ ] Group chat
- [ ] Subject chat rooms
- [ ] Study-group chat rooms
- [ ] Typing indicators
- [ ] Online/offline status
- [ ] Last-seen status
- [ ] Message delivery status
- [ ] Message read status
- [ ] Unread-message count
- [ ] Edit/delete own messages
- [ ] Share images, notes and PDFs
- [ ] Block and mute chat users
- [ ] Chat rate limiting

## 10. Notifications

- [ ] In-app notifications
- [ ] Reply notifications
- [ ] Mention notifications
- [ ] Upvote notifications
- [ ] Solved-doubt notifications
- [ ] Group invitation notifications
- [ ] Study-session reminders
- [ ] Unread-notification count
- [ ] Mark notifications as read
- [ ] Real-time notification delivery
- [ ] Email notifications
- [ ] Notification preferences

## 11. Study Groups and Peer Learning

- [ ] Create public study groups
- [ ] Create private study groups
- [ ] Invite students
- [ ] Join-request approval
- [ ] Owner, moderator and member roles
- [ ] Group resource sharing
- [ ] Group announcements
- [ ] Schedule peer study sessions
- [ ] Add meeting links
- [ ] Session reminders
- [ ] Leave or remove group members

## 12. Learning and Progress Features

- [ ] Mock Test Mode
- [ ] Random question selection
- [ ] Test timer
- [ ] Automatic scoring
- [ ] Final score and answer review
- [ ] Test-attempt history
- [ ] Topic-wise performance
- [ ] Topic-wise completion progress
- [ ] Study Planner
- [ ] Exam-date-based daily targets
- [ ] Daily task completion
- [ ] Study streak
- [ ] Smart Revision
- [ ] Weak-topic suggestions
- [ ] Frequently-asked-question suggestions
- [ ] Flashcards
- [ ] MCQ quizzes
- [ ] Personal notes
- [ ] Notes attached to questions
- [ ] Notes attached to PDFs
- [ ] Continue Reading
- [ ] Last-opened question tracking
- [ ] Last-opened PDF/page tracking

## 13. Search

- [ ] Global search
- [ ] Search subjects
- [ ] Search questions
- [ ] Search question papers
- [ ] Search study-material PDFs
- [ ] Search personal notes
- [ ] Search discussions
- [ ] Search students and groups
- [ ] Search filters and sorting
- [ ] Search-history suggestions

## 14. PDF and Export Features

- [x] Basic PDF viewing
- [x] PDF gallery and preview
- [ ] PDF page bookmarks
- [ ] PDF text highlights
- [ ] PDF annotations
- [ ] Save the last-read page
- [ ] Search text inside PDFs
- [ ] Export selected questions and answers
- [ ] Generate printable study PDFs
- [ ] Print-friendly question layouts
- [ ] Background PDF processing queue

## 15. Assignments

- [ ] Assignment section
- [ ] Subject-wise assignments
- [ ] Submission dates
- [ ] Assignment status
- [ ] Available solutions
- [ ] Assignment reminders
- [ ] Admin assignment management
- [ ] Student submission support
- [ ] Submission review and feedback

## 16. PWA and Offline Mode

- [ ] Web app manifest
- [ ] Service worker
- [ ] Installable mobile experience
- [ ] Offline application shell
- [ ] Download selected study materials
- [ ] Offline question-bank access
- [ ] Offline progress queue
- [ ] Sync offline changes when online
- [ ] Cache-version management

## 17. AI Study Assistant

- [ ] Explain a selected question
- [ ] Generate a short explanation
- [ ] Generate an exam-style answer
- [ ] Summarize study material
- [ ] Generate practice questions
- [ ] Generate flashcards
- [ ] Suggest revision topics
- [ ] Add AI usage limits
- [ ] Add safety controls
- [ ] Prevent answers from being treated as official without review

## 18. Moderation and Safety

- [ ] Community rules
- [ ] Report users
- [ ] Report posts, comments and messages
- [ ] Block users
- [ ] Mute users and groups
- [ ] Spam detection
- [ ] Rate limiting
- [ ] Profanity/abuse filtering
- [ ] Moderator review queue
- [ ] Warning, suspension and ban actions
- [ ] Appeal process
- [ ] Moderation audit log

## 19. Performance and Scaling

- [ ] Configure Redis
- [ ] Cache frequently requested data
- [ ] Store online presence in Redis
- [ ] Configure Socket.IO Redis adapter
- [ ] Configure BullMQ
- [ ] Notification queue
- [ ] Email queue
- [ ] PDF-processing queue
- [ ] Image optimization
- [ ] API pagination
- [ ] Database indexing
- [ ] Monitoring and health checks
- [ ] Error tracking

## 20. Future Mobile Application

- [ ] Finalize reusable REST APIs
- [ ] Finalize reusable Socket.IO events
- [ ] Create React Native project
- [ ] Mobile authentication
- [ ] Mobile study resources
- [ ] Mobile question bank
- [ ] Mobile discussions and chat
- [ ] Push notifications
- [ ] Mobile offline access

---

## Recommended Implementation Order

1. Fix broken links, encoding and accessibility issues
2. Create backend foundation
3. Add PostgreSQL and Prisma
4. Replace prototype authentication
5. Build the real Admin Panel
6. Move subjects, papers and question-bank data to the backend
7. Build discussion rooms and the doubt board
8. Add notifications and moderation
9. Add real-time chat
10. Add learning, progress and PDF tools
11. Add PWA/offline support
12. Add the AI Study Assistant

## Update Record

| Date | Feature/Area | Status | Notes |
| --- | --- | --- | --- |
| June 22, 2026 | Initial checklist | Completed | Recorded existing and planned features |

