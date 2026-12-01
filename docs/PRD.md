Smarter Buddy — Product Requirements Document (PRD)

## Document details

| Field | Answer |
| --- | --- |
| Product name | Smarter Buddy |
| Author(s) | Thandokuhle Maphanga |
| Course code and | Melsoft AI-Augmented Full-Stack Developer Programme – SNPL |
| cohort | Cohort |
| Facilitator / reviewer | Mnelisi Maswanganyi |
| Link to original app idea | Smarter Buddy app concept document (Milestone M0) |
| GitHub repository | - |
| Version | v0.3 |
| Status | In review |
| Date | 28 Oct 2026 |

## 1. Product overview

### 1.1 Product name

Smarter Buddy

### 1.2 One-line pitch

Smarter Buddy helps Grade 8–12 learners to find weak topics and explore careers so that they improve with confidence. (19 words)

### 1.3 Problem statement

Learners in Grades 8–12 often do not know which topics they have not understood, so they do not know where to start revising. At the end of Grade 9, usually at about age 15, they must choose subjects that shape their options for the last three years of school, often without clear information about the careers those subjects lead to. Private tutoring and career guidance cost money that many families cannot spare, so learners rely on general online searches that do not show them where to begin. This assumption will be tested with at least 10 Grade 8–12 learners (Section 13.1).

### 1.4 Solution

A learner takes a short 10-question quiz on one topic and sees a topic level that shows how well they know it. If the level is below Strong, the app recommends a short lesson on that topic. After the lesson, the learner retakes the quiz and sees their previous and latest scores side by side. They can set a goal, such as “reach 80% in a topic by a date”, and explore careers to see which subjects and study routes lead to them. Learners under 18 can use the app once their guardian has given consent by email.

### 1.5 Platform

Web app (works in a browser). The first design target is a phone screen of 360 × 800 px. The app must also work on desktop browsers. A native Android or iPhone app is a future feature, not part of this project.

### 1.6 Vision

To make personalised learning and career guidance accessible to every South African learner, regardless of their family’s income.

### 1.7 Key terms

| Term | Exact meaning in this app |
| --- | --- |

Learner  A person aged 13 or older, in Grades 8–12, who has an account

Guardian The parent or legal guardian who gives consent for a learner aged 13 to 17

One part of a school subject for one grade, e.g. “Solving linear equations” (Grade 10 Topic Mathematics)

## 10 multiple-choice questions on one topic. A learner can take the same quiz many

Quiz times (BR4)

| Term | Exact meaning in this app |
| --- | --- |

Topic A label from the latest quiz score: Needs practice, Developing or Strong (BR5) level

Short stored study material for one topic, with a worked example and a practice Lesson question (BR6)

| Goal | A target score on one topic by a chosen date (BR9) |
| --- | --- |
| Career | A page about one job, with its school subjects, study routes and source (BR10) |

## 2. Users, personas and roles

### 2.1 Primary user

South African learners in Grades 8–12, aged 13–18, who want to improve at school and understand their career options. They use Android phones on prepaid data, shared family devices or school computers. Tech comfort ranges from Low to High, so the app uses plain English and short sentences.

### 2.2 Secondary users

Guardians. A guardian has no account. They open a one-time link in an email to give or decline consent for a learner aged 13 to 17 (S5). There are no teacher users in v1.

### 2.3 Personas

The personas below are fictional examples of the target users.

| Field | Persona 1 | Persona 2 | Persona 3 |
| --- | --- | --- | --- |

Name and

| Naledi Khumalo, 15 | Sipho Dlamini, 17 | Lerato Khumalo, 40 age |
| --- | --- | --- |
| Role | Learner | Learner | Guardian |

Grade 11 learner Grade 10 learner who enjoys interested in technology,  Naledi’s mother, a

| Situation | Life Sciences but struggles unsure which careers and shop assistant with Mathematics qualifications exist |
| --- | --- |

School computers and

| Device and | Android phone, Android phone, prepaid data  his mother’s phone, Wi-Fi |
| --- | --- |
| connectivity | prepaid data at school |
| Tech comfort Medium | Medium | Low |
| Language(s) | English, isiZulu | English, isiXhosa | isiZulu, English |
| Field | Persona 1 | Persona 2 | Persona 3 |

Give her child extra Find out which

| Improve her Mathematics | learning support |
| --- | --- |
| Goal | technology careers exist |
| marks | without paying for and what they require tutoring |

Does not know which earlier

| Knows a few popular | Paid tutoring is concepts to revise. Online |
| --- | --- |
| Frustrations | careers but not their entry unaffordable. Cannot searches give too much |
| today | requirements or other | tell whether online information with no starting |
| routes | resources help point |

Shows careers with their

| Shows her weak topics, gives | Free to use. She gives |
| --- | --- |
| How the app | subjects and study |
| a short lesson, and shows | consent in one tap |
| helps | routes, and lets him set |
| her score going up | from her email goals |

“I want my child to

| “I want to know what I am | “I know what I am learn, even when I |
| --- | --- |
| Quote | getting wrong and what to do  interested in, but not all cannot pay for extra |
| about it.” | my options.” lessons.” |

### 2.4 Roles and permissions

How someone gets

| Role | Can do | Cannot do this role |
| --- | --- | --- |

Change own grade; take quizzes;

| Signs up, verifies | See or change another open lessons; mark lessons |
| --- | --- |
| their email and, if | learner’s records; see correct complete; see own progress; |
| Learner  aged 13 to 17, has | answers before submitting; create and cancel own goals; |
| guardian consent | change a score; change explore careers; log out; delete |
| (BR2) | published content own account |
| Receives a one-time | Log in; see the learner’s Give or decline consent for one |
| Guardian consent link by | results; use the link again learner |
| email. No account | after it is used or expired |

Use learner records for

| The project owner, | Add, edit and publish topics, anything other than support using the Supabase  questions, lessons and careers; |
| --- | --- |
| Admin | or deletion requests (a policy |
| dashboard. Not an | delete accounts on request; help rule; dashboard access is |
| app account | with consent problems limited to the project owner) |

Every “Cannot do” for learners and guardians is enforced by the database or server functions (Section 11.4), not only hidden on screen.

### 2.5 Admin

Admin work is done directly in the Supabase dashboard. There are no admin screens in v1.

## 3. Goals, success metrics and non-goals

### 3.1 Goals

The test group is at least 10 learners in Grades 8–12. Learners under 18 take part only after their guardian has given consent through the app (BR2).

| ID Goal | Metric (what you count) | Target How you will check it |
| --- | --- | --- |
| Help learners find % of test participants who submit | Count participants with a |
| G1 | 80% |
| their weak topics | at least 1 quiz and see a topic level | QuizAttempt row |
| % of participants with two quiz | Compare first and latest Show measurable |
| G2 | attempts on the same topic whose 60% | QuizAttempt scores per improvement |
| later score is higher than their first | participant and topic |

Count participants with a Connect learning % of test participants who save at

| G3 | 60% | Goal row where career_id is |
| --- | --- | --- |
| to careers | least one goal linked to a career filled |
| Make the app easy Participants who finish sign-up, | 8 out | Observed usability test G4 |
| to use | quiz, lesson and goal without help  of 10 | with a checklist |

These are starting targets, not proven results.

### 3.2 Non-goals

## 1. No AI tutor or AI-generated lessons. Answers could be wrong. All content is written

and reviewed in advance (BR15).

## 2. No offline downloads. They need storage and syncing beyond this project.

## 3. No teacher or guardian dashboards. The guardian only gives consent through a link.

## 4. No university applications. The app explains requirements but never submits

applications or handles fees.

## 5. No paid features, ads or selling of learner data (BR13).

## 6. No users under 13, and no camera or microphone monitoring, or mental-health

inference. These raise safeguarding and privacy risks outside this project.

## 4. Features, business rules and notifications

### 4.1 Features

Feature

| ID | What the user can do | Priority Goal Stories Screens name |
| --- | --- | --- |
| Account, | Sign up; verify email; guardian gives or |
| US1– | S1–S6, M1, F1 consent and  declines consent; log in; reset password; Must  G4 |
| US5 | M2, M3, M5 |
| profile | change grade; log out; delete account |

Pick a topic; take a quiz; see score and

| Quizzes and | G1,  US6, |
| --- | --- |
| F2 | topic level; open the recommended | Must | S6–S9, M4 |
| lessons | G2  US7 lesson; mark it complete; retake the quiz |

See latest and previous scores and

| Progress and | US8, |
| --- | --- |
| F3 | completed lessons; create, see and | Must  G2 | S6, S10 |
| goals | US9 cancel goals |

Search and browse careers; read Career

| F4 | subjects, study routes, source and last-  Must  G3  US10 | S11, S12 explorer verified date |
| --- | --- | --- |

Career-linked

| F5 | Create a goal from a career page | Should G3  US11 | S12, S10 goals |
| --- | --- | --- | --- |

F5 is built straight after F4 because Goal G3 depends on it.

### 4.2 MVP definition

A learner can sign up (with guardian consent if under 18), complete the topic lesson before taking a 10-question quiz, see their topic level, study the lesson again after a result below 80%, retake the quiz to see their progress, set a goal and explore a career. “Up next” shows the topic whose latest attempt is below 80% and whose lesson was not completed after it. The MVP loop is: study the lesson, take the quiz, study again if below 80%, and retake.

### 4.3 Future features

| • | Offline downloadable lessons |
| --- | --- |

•  More subjects, topics and South African languages

| • | Teacher and guardian dashboards |
| --- | --- |

•  Answer explanations after each quiz

| • | AI tutor that uses approved content only |
| --- | --- |

### 4.4 Business rules

| ID | Rule | Used by |
| --- | --- | --- |
| Grades. Only Grades 8 to 12 are supported. The learner chooses one grade | F1, F2, F3; BR1 on S2 and can change it in M1. Topics, lessons and goals only offer topics for  S2, S6, |
| the learner’s current grade. Changing grade never deletes results. | S10, M1 |

Age and consent. The minimum age is 13. A learner aged 13 to 17 has

| F1; S2, S5, | consent_status Pending until the guardian approves, and can use quizzes,BR2 |
| --- | --- |
| S6, M3 | lessons, progress, goals and careers only when it is Approved. A learner aged |

18. or older has consent_status Not needed. The consent link is emailed to

| ID | Rule | Used by |
| --- | --- | --- |

the guardian at sign-up, works once, and expires after 7 days. Only the newest link works. A learner can send at most 3 consent emails per day (the first one counts). After Declined or Expired, the learner can send a new request (M3). The guardian’s email must differ from the learner’s email.

| BR3  Display name. 1 to 40 characters. | F1; S2 |
| --- | --- |

Quiz. A quiz has exactly 10 multiple-choice questions on one topic. Each question has 4 options and 1 correct answer. Questions appear in random BR4  order. All 10 must be answered before submitting. Score = correct answers ÷  F2; S7, S8

## 10 × 100, so scores are 0, 10, 20 … 100. The server calculates the score. A

topic is published only when it has exactly 10 questions.

Topic level. Below 60% = “Needs practice”. 60% to 79% = “Developing”. 80% F2, F3; S6, BR5  to 100% = “Strong”. The label describes quiz performance only, not the S8, S10 learner’s ability.

Lesson recommendation. After a quiz scoring below 80%, S8 recommends the lesson for that topic if it is published. At 80% or more, no lesson is recommended. If no published lesson exists, S8 shows “We do not have a

| BR6 | F2; S6, S8 lesson for this topic yet. Try another topic.” Each topic has at most one lesson in v1. The “Up next” card on S6 shows the lesson from the learner’s most recent quiz below 80% whose lesson is not yet completed. |
| --- | --- |

Lesson completion. A lesson counts as complete only when the learner BR7  taps “Mark as complete”. Opening a lesson does not count. A learner has at  F2; S9 most one completion per lesson.

Progress. For each topic with at least one quiz, S10 shows the latest score

| BR8 and level, and the previous score when there are two or more. Scores are | F3; S10 never averaged. |
| --- | --- |

Goals. A goal has a title (1 to 100 characters), a topic from the learner’s grade, a target score (10 to 100, in steps of 10) and a target date. The target score must be above the learner’s latest score for that topic. The target date F3, F5; BR9  is today or later and at most 365 days away. A learner can have at most 5 S10, S12 active goals. A goal becomes Completed automatically when a quiz on its topic, taken after the goal was created, scores at or above the target. The learner can cancel an active goal.

Career information. Every career has a source link and a last-verified date. A career is “recently verified” if the date is within the last 12 months. Otherwise F4, F5; BR10 S12 shows “Some requirements have not been verified recently. Confirm S11, S12 them with the institution before making a decision.” Only published careers are shown.

| ID | Rule | Used by |
| --- | --- | --- |

Career guidance wording. S12 always shows “Requirements vary between

| BR11 institutions. Smarter Buddy cannot promise admission or a job.” The app | F4; S12 never tells a learner they are unsuitable for a career, whatever their scores. |
| --- | --- |
| Privacy. A learner can read only their own profile, quiz attempts, lesson | All; |
| BR12 completions and goals. Published topics, lessons and careers are visible to | Section |
| learners whose consent is Approved or Not needed. | 11.4 |

No ads, no selling data. The app shows no advertising and never sells or

| BR13 | All shares learner data. |
| --- | --- |

No duplicate quizzes. Every quiz submission carries a unique submission BR14 ID. Submitting the same ID twice (double tap or retry) saves one attempt only. F2; S7 After a failed submission the learner’s answers stay on screen.

Approved content only. Every question, lesson and career is written or F2, F4; S7, BR15 checked by the author before published is set to Yes. v1 shows no AI- S9, S12 generated content.

Quiz limit. A learner can submit at most 20 quizzes per day (SAST). Message:

| BR16 | F2; S7 “You have reached today’s quiz limit. Try again tomorrow.” |
| --- | --- |

**v0.3 rule changes (C1–C4):**

| ID | Rule | Used by |
| --- | --- | --- |
| BR4 (amended) | A topic is published only with exactly 10 questions and a published lesson. | F2; S7 |
| BR7 (amended) | One completion row is kept per lesson; completing again replaces `completed_at`. | F2; S9 |
| BR17 | **Lesson first.** A learner can start or submit a quiz on a topic only if its lesson is completed, and, if the latest attempt on the topic scored below 80%, the lesson was completed after that attempt. Enforced by the database, `get-quiz` and `submit-quiz`. | F2; S6, S7 |
| BR18 | **Study checks.** “Mark as complete” works only after the learner submitted a non-empty answer to the practice question and at least `min_study_seconds` (default 120, 30 to 1800, set per lesson) have passed since the lesson was opened, measured by the server. The practice answer is shown only after the learner submits their answer. | F2; S9 |
| BR19 | A guardian email can receive at most 3 consent emails per SAST day across all learners. | F1; S5, S6 |

### 4.5 Notifications

In-app messages and account emails only. There are no push notifications, SMS or marketing emails in v1.

Who Tapping

| Trigger | receives Channel Exact text it opens it |
| --- | --- |

Subject: “Verify your Smarter Buddy account”.

| Learner signs up Learner | Email | Body: “Tap the link to verify your email | S3 address.” |
| --- | --- | --- | --- |

Subject: “Your child asked to join Smarter

| Learner aged 13 | Buddy”. Body: “Hello [guardian name], [learner |
| --- | --- |
| to 17 signs up, | display name] wants to use Smarter Buddy, a |
| or resends or | Guardian Email | free learning app for Grades 8–12. We need | S5 |
| sends a new | your permission because they are under 18. |
| request | Read the Privacy Notice and give or decline consent here: [link]. This link works for 7 days.” |

Subject: “Reset your Smarter Buddy Password reset

| Learner | Email | password”. Body: “Tap the link to choose a | S4 requested new password. The link works for 1 hour.” |
| --- | --- | --- | --- |

Who Tapping

| Trigger | receives Channel Exact text it opens it |
| --- | --- |
| In-app | “Quiz complete. Here is what you can work on |
| Quiz submitted  Learner | S8 |
| toast | next.” |
| Lesson marked | In-app | “Lesson completed. Take the quiz again to see |
| Learner | S9 |
| complete | toast | how much you have improved.” |

In-app

| Goal saved | Learner | “Your goal has been saved.” | S10 toast |
| --- | --- | --- | --- |

In-app

| Goal cancelled  Learner | “Goal cancelled.” | S10 toast |
| --- | --- | --- |

In-app

| Grade saved | Learner | “Grade updated.” | M1 toast |
| --- | --- | --- | --- |
| Consent email | In-app |
| Learner | “Consent email sent.” | S6 |
| sent | toast |
| Consent request | In-app |
| Learner | “Consent request sent.” | S6 |
| sent | toast |

In-app  “We could not save your changes. Check your  Stays on

| Save fails | Learner |
| --- | --- |
| toast | connection and try again.” | screen |

## 5. Accounts and sign-in

| Decision | Answer |
| --- | --- |

Sign-up Email and password only methods

Who may sign Anyone aged 13 or older with an email address, in Grades 8–12. Learners aged

| up | 13 to 17 must also give a guardian’s name and email |
| --- | --- |

## 13. S2 asks for an age group (“13 to 17”, “18 or older”, “Under 13”). “Under 13”

Minimum age shows “You must be 13 or older to use Smarter Buddy.” and blocks sign-up

Required for ages 13 to 17 (BR2). Consent is recorded with the date and time. Guardian POPIA requires a guardian’s consent for a child’s personal information (Section consent 12.4)

| Email | Required. After sign-up the learner goes to S3 with the banner “Check your |
| --- | --- |
| verification | email and tap the link to verify your account.” Log-in is refused until verified |
| Decision | Answer |
| Password | At least 8 characters, including at least 1 number. Eye icon shows or hides the |
| rules | password |
| Forgot | “Forgot password?” on S3 opens S4. The reset link works for 1 hour. The |
| password | message never reveals whether an account exists |

Failed log-in After 5 wrong passwords: “Too many attempts. Try again in 15 minutes.” attempts

Stay logged in  7 days, then the learner must log in again (shared devices are common)

| Log out | Account icon → M1 → “Log out”. No confirmation. Goes to S1 |
| --- | --- |

Account icon → M1 → “Delete account” → M2. Immediately and permanently Delete deletes the profile, guardian details, consent record, quiz attempts, lesson account completions and goals. Nothing is kept

Change email  Not in v1

**v0.3 account changes (C10):** The `log-in` server function enforces the 15-minute lock after five wrong passwords. The app checks the 7-day session limit. The verification link lands on S3.

## 6. User stories, acceptance criteria and edge cases

### 6.1 Stories

US1 (F1) As a learner, I want to create an account so that my progress is saved.

| • | T-US1-1: Given I am on S2, when I complete every field correctly, choose age group “13 to 17”, enter my guardian’s name and email, tick the Privacy Notice box and tap “Create account”, then my account is created, a verification email goes to me, a consent email goes to my guardian, and I go to S3 with the banner “Check your email and tap the link to verify your account.” |
| --- | --- |

•  T-US1-2 (unhappy): Given the email already has an account, when I tap “Create account”, then I see “This email already has an account. Log in instead?” with a “Log in” link.

•  T-US1-3 (unhappy): Given I choose age group “Under 13”, then I see “You must be 13 or older to use Smarter Buddy.” and “Create account” stays greyed out.

•  T-US1-4 (unhappy): Given my password has fewer than 8 characters or no number, when I leave the password field, then it shows a red border and “At least 8 characters, including a number.”

US2 (F1) As a guardian, I want to give or decline consent so that I decide whether my child may use the app.

| • | T-US2-1: Given I opened a valid link on S5 and ticked the consent box, when I tap “Give consent”, then I see “Thank you. Consent has been recorded.” and the learner’s consent_status becomes Approved. |
| --- | --- |
| • | T-US2-2: Given I opened a valid link on S5, when I tap “Decline”, then I see “You have declined. The learner will not be able to use Smarter Buddy.” and the learner’s consent_status becomes Declined. |

•  T-US2-3 (unhappy): Given the link is older than 7 days, was already used, or was replaced by a newer link, when I open it, then I see “This link has expired or has already been used. Ask the learner to send a new request.”

US3 (F1) As a learner aged 13 to 17, I want to see my consent status and ask again so that I can start using the app.

•  T-US3-1 (unhappy): Given my consent_status is Pending, when I log in, then S6 shows “Waiting for your guardian” and I cannot open quizzes, lessons, progress or careers.

| • | T-US3-2: Given my consent is Pending, when I tap “Resend email”, then I see “Consent email sent.” and a new link is emailed to my guardian. |
| --- | --- |

•  T-US3-3 (unhappy): Given I have already sent 3 consent emails today, when I tap “Resend email”, then I see “You can send 3 consent emails per day. Try again tomorrow.”

| • | T-US3-4: Given my guardian has given consent, when I open S6, then I see the normal Dashboard. |
| --- | --- |

US4 (F1) As a learner, I want to log in and reset my password so that I can get back into my account.

| • | T-US4-1: Given my email is verified and my consent_status is Approved or Not needed, when I enter the correct email and password and tap “Log in”, then I go to S6. |
| --- | --- |

•  T-US4-2 (unhappy): Given my email is not verified, when I tap “Log in”, then I see “Please verify your email first.” with a “Resend email” link.

| • | T-US4-3: Given I am on S4, when I enter my email and tap “Send link”, then I always see “If an account exists for this email, we have sent a reset link.” |
| --- | --- |

•  T-US4-4 (unhappy): Given my reset link is older than 1 hour, when I open it, then I see “This link has expired. Request a new one.” with a “Request new link” button.

US5 (F1) As a learner, I want to manage my account so that I stay in control of my information.

| • | T-US5-1: Given M1 is open, when I choose a different grade and tap “Save grade”, then I see “Grade updated.” and S6 shows topics for my new grade. |
| --- | --- |
| • | T-US5-2: Given M1 is open, when I tap “Log out”, then I go to S1 and need to log in to see any app screen. |
| • | T-US5-3: Given M2 is open, when I tap “Delete account”, then all my data is deleted and I go to S1 with the toast “Your account has been deleted.” |

•  T-US5-4 (unhappy): Given I am offline and M2 is open, when I tap “Delete account”, then I see “You are offline. Check your connection and try again.” and nothing is deleted.

US6 (F2) As a learner, I want to take a quiz so that I can find out which topics I need to practise.

| • | T-US6-1: Given I am on S6 with consent Approved or Not needed, when I tap “Start quiz” on a topic for my grade, then S7 opens at “Question 1 of 10” with one question and four options. |
| --- | --- |
| • | T-US6-2: Given I answered all 10 questions, when I tap “Submit quiz”, then my score is calculated and saved (BR4), I go to S8, and I see the toast “Quiz complete. Here is what you can work on next.” |

•  T-US6-3 (unhappy): Given I left one or more questions unanswered, when I tap “Submit quiz”, then I see “Please answer the remaining questions before submitting.” with the unanswered question numbers, and no attempt is saved.

•  T-US6-4 (unhappy): Given my connection drops while submitting, then I see “We could not submit your quiz. Try again.” with a “Try again” button, my answers are kept, and after retrying only one attempt is saved (BR14).

US7 (F2) As a learner, I want a lesson matched to my result so that I know what to study next.

| • | T-US7-1: Given my score is below 80% and the topic has a published lesson, when S8 opens, then I see the topic level, a lesson card and a “Start lesson” button that opens S9. |
| --- | --- |
| • | T-US7-2: Given my score is 80% or higher, when S8 opens, then I see the level “Strong”, the text “Great work! You know this topic well.” and no lesson card. |

•  T-US7-3 (unhappy): Given the topic has no published lesson, when S8 opens, then I see “We do not have a lesson for this topic yet. Try another topic.” and a “Choose another topic” button.

| • | T-US7-4: Given I am on S9, when I tap “Mark as complete”, then one completion is saved (BR7), I see “Lesson completed. Take the quiz again to see how much you have improved.”, and a “Retake quiz” button appears. |
| --- | --- |

US8 (F3) As a learner, I want to see my previous and latest results so that I can see my improvement.

| • | T-US8-1: Given I have taken a quiz on a topic twice, when I open S10, then I see the latest score with its topic level and the previous score (BR8). |
| --- | --- |
| • | T-US8-2: Given I completed a lesson, when I open S10, then “Completed lessons” lists its title and completion date. |

•  T-US8-3 (unhappy): Given I have taken no quizzes, when I open S10, then I see “Complete your first quiz to see your progress.” and a “Go to topics” button that opens S6.

US9 (F3) As a learner, I want to set a goal so that I have a target to work towards.

| • | T-US9-1: Given I enter a title, topic, target score above my latest score and a target date between today and 365 days away, when I tap “Save goal”, then the goal appears in my active goals and I see “Your goal has been saved.” |
| --- | --- |

•  T-US9-2 (unhappy): Given I choose a past date, when I tap “Save goal”, then I see “Choose today’s date or a later date.” and nothing is saved.

•  T-US9-3 (unhappy): Given I already have 5 active goals, when I tap “Save goal”, then I see “You can have up to 5 active goals. Cancel or complete one first.” and nothing is saved.

| • | T-US9-4: Given I have an active goal with a target of 80%, when I submit a quiz on that topic scoring 80% or more, then the goal shows “Completed”. |
| --- | --- |

US10 (F4) As a learner, I want to explore careers so that I can make informed subject and study choices.

| • | T-US10-1: Given careers are published, when I open S11, then I see career cards, and typing in the search field filters them by title or related field. |
| --- | --- |

•  T-US10-2 (unhappy): Given my search matches nothing, then I see “No careers found. Try another search.”

| • | T-US10-3: Given I tap “Learn more” on a card, when S12 opens, then I see the description, responsibilities, relevant subjects, typical study routes, source link, last- verified date and the guidance wording from BR11. |
| --- | --- |

•  T-US10-4 (unhappy): Given the career was last verified more than 12 months ago, when S12 opens, then I see “Some requirements have not been verified recently. Confirm them with the institution before making a decision.”

US11 (F5) As a learner, I want to create a goal from a career so that my studying is linked to my future.

| • | T-US11-1: Given I am on S12 for “Software Developer”, when I tap “Create goal”, then S10 opens with the goal form and the title “Prepare for Software Developer”. |
| --- | --- |
| • | T-US11-2: Given I complete and save that form, then the goal card shows “Career: Software Developer”. |

•  T-US11-3 (unhappy): Given I already have 5 active goals, when I tap “Save goal”, then I see “You can have up to 5 active goals. Cancel or complete one first.” and nothing is saved.

US12 (F2) As a learner, I want to complete the lesson and its practice checks before a quiz so that I study the topic first.

- T-US12-1: No completed lesson → the topic card shows “Start lesson”, not “Start quiz”.
- T-US12-2: Opening a locked quiz address → “Study the lesson before taking this quiz.”
- T-US12-3: Study checks keep “Show answer” and “Mark as complete” locked until met.
- T-US12-4: Completing early through the API is rejected.
- T-US12-5: Below 80% → “Study lesson again” before the next try.
- T-US12-6: 80% or more → “Retake quiz” with no study step.

### 6.2 Edge cases

| Situation | What the user sees | What the app does |
| --- | --- | --- |
| No internet when | “You are offline. Check your connection and Nothing is saved |
| logging in | try again.” |

“We could not sign you in. Check your

| Wrong email or | details and try again.” After 5 wrong Counts failed attempts |
| --- | --- |
| password | passwords: “Too many attempts. Try again in 15 minutes.” |

If “Leave” is tapped, Learner leaves a quiz  M4: “Leave this quiz? Your answers will not answers are discarded

| before submitting | be saved.” and no attempt is saved |
| --- | --- |
| Situation | What the user sees | What the app does |

Quiz submitted twice

| Results appear once | Saves one attempt (BR14) (double tap or retry) |
| --- | --- |
| Topic has no complete “This quiz is not available yet. Choose | Returns the learner to S6 |
| quiz | another topic.” | on “Back to topics” |
| Daily quiz limit | “You have reached today’s quiz limit. Try Saves nothing (BR16) |
| reached | again tomorrow.” |
| Session expires while  “Your session has expired. Please sign in | Opens S3. Unsaved input |
| saving | again.” | is not kept |

Guardian declines or  S6 shows “Your guardian declined consent” Learner can send a new

| link expires | or “The consent link has expired” | request (M3) |
| --- | --- | --- |

Lesson unpublished Does not save a

| while the learner is | “This lesson is not available.” completion reading it |
| --- | --- |
| Account deleted on | “Your session has expired. Please sign in Opens S3 |
| another device | again.” |

**v0.3 edge cases (C11):**

| ID | Situation | What the app does |
| --- | --- | --- |
| T-EDGE-11 | A learner opens a locked quiz by address or submits after a score below 80% without studying again. | Refuse the quiz with N4. |
| T-EDGE-12 | A guardian taps “Give consent” twice at once. | Record one consent decision only. |
| T-EDGE-13 | The guardian email fails at sign-up. | The account is still created; S6 Pending offers “Resend email”. |

## 7. User flows and navigation map

### 7.1 Flows

Flow 1 — First-time learner (F1, F2) Starts when: Naledi opens the app for the first time.

## 1. S1 Welcome: taps “Create account” → S2 Sign Up.

## 2.  S2: fills in the form and taps “Create account” → S3 Log In with the verify-email banner. If

she chooses “Under 13” she cannot continue. If she chooses “18 or older” the guardian fields are hidden.

## 3. She taps the verification link in her email, returns and logs in on S3 → S6 Dashboard.

## 4.   If her consent is not yet Approved → S6 shows “Waiting for your guardian” (Flow 2

continues). Otherwise → normal S6.

## 5.  S6: taps “Start quiz” on “Solving linear equations” → S7 Quiz.

## 6.  S7: answers 10 questions and taps “Submit quiz”. If some are unanswered → the

message appears and she goes back to them. If the upload fails → “Try again”.

## 7. → S8 Quiz Results.

Ends when: she sees her score, topic level and a recommended next step.

Flow 2 — Guardian consent (F1) Starts when: Lerato receives the consent email.

## 1. Opens the link → S5 Guardian Consent. If the link is expired or used → the expired

message appears and the flow ends.

## 2.  Optionally taps “Read the Privacy Notice” → M5, then “Close”.

## 3.  Ticks the consent box and taps “Give consent”. Or taps “Decline”.

Ends when: Lerato sees “Thank you. Consent has been recorded.” (or the decline message). Naledi sees the normal S6 the next time she opens it.

Flow 3 — Learn and track progress (F2, F3) Starts when: Naledi is on S8 with 50%, “Needs practice”.

## 1.  S8: taps “Start lesson” → S9 Lesson. If no lesson exists, S8 shows the unavailable

message and she taps “Choose another topic” → S6.

## 2.  S9: reads the lesson, taps “Mark as complete” → “Retake quiz” appears.

## 3.  Taps “Retake quiz” → S7, submits → S8 now shows “Previous score: 50%”.

## 4.  Taps “View progress” → S10 Progress and Goals.

## 5.  Taps “Create goal”, fills in the form and taps “Save goal”. If the date is in the past or she

has 5 active goals, an error appears and she corrects it.

Ends when: S10 shows both scores, the completed lesson and the new goal.

Flow 4 — Explore a career and set a goal (F4, F5) Starts when: Sipho is on S6 and wants to explore careers.

## 1.  S6: taps “Explore careers” → S11 Career Explorer.

## 2.  S11: types “software” in search. If nothing matches → “No careers found. Try another

search.” Otherwise taps “Learn more” → S12 Career Details.

## 3.  S12: reads the career. If it was last verified more than 12 months ago → the unverified

warning shows.

## 4.  Taps “Create goal” → S10 with the form prefilled “Prepare for Software Developer”.

## 5. Chooses a topic, target score and date, taps “Save goal”.

Ends when: the goal appears in “Your goals” on S10 with “Career: Software Developer”.

**v0.3 lesson-first flow changes (C5, C7):** In Flows 1 and 3, the learner studies the lesson before the quiz. S6 topic cards show “Study the lesson first.” with “Start lesson”, “Study the lesson again before your next try.” with “Study lesson again”, or “Start quiz” / “Retake quiz”. S7 has a locked state. S8’s lesson card button is “Study lesson again”. S9 has the practice field and study checks. S10 shows the latest completion date.

### 7.2 Navigation map

Tabs (bottom bar on phones, top menu on desktop): Home (S6), Progress (S10), Careers (S11). The tab bar shows on S6, S8, S9, S10, S11 and S12. It is hidden on S1–S5 and S7 (and while the S6 consent-waiting state shows). The account icon in the header of every app screen opens M1.

| From | Button or link | To |
| --- | --- | --- |
| S1 Welcome | Create account | S2 |
| S1 | Log in | S3 |
| S1, S2 | Privacy Notice | M5 |
| From | Button or link | To |
| S2 Sign Up | Create account | S3 |
| S2 | Log in | S3 |
| S3 Log In | Log in | S6 |
| S3 | Forgot password? | S4 |
| S3 | Create account | S2 |

S4 Forgot and Reset

| Save password / Back to log in | S3 Password |
| --- | --- |
| Guardian’s email | Link in email | S5 Guardian Consent |
| S5 | Read the Privacy Notice | M5 |
| S6 Dashboard | Start quiz / Retake quiz | S7 |
| S6 | Continue learning | S9 |

Create goal / See all goals / Progress

| S6 | S10 tab |
| --- | --- |
| S6 | Explore careers / Careers tab | S11 |
| S6 | Resend email (consent) | stays on S6 |

Change guardian details / Send a new

| S6 | M3 request |
| --- | --- |
| S7 Quiz | Submit quiz | S8 |
| S7 | Back arrow | M4 |
| M4 Leave Quiz | Leave | S6 |
| M4 | Stay | S7 |
| S8 Quiz Results | Start lesson | S9 |
| S8 | Choose another topic | S6 |
| S8 | View progress | S10 |
| S9 Lesson | Retake quiz | S7 |
| S9 | Back to home | S6 |
| S11 Career Explorer | Learn more | S12 |
| From | Button or link | To |
| S12 Career Details | Create goal | S10 |
| S12 | Back arrow | S11 |
| Any app screen | Account icon | M1 Account Menu |
| M1 | Privacy Notice | M5 |
| M1 | Log out | S1 |
| M1 | Delete account | M2 |
| M2 Delete Account | Delete account | S1 |

back to the screen

| M2 | Keep account underneath |
| --- | --- |
| M3 Guardian Details | Send request / Cancel | S6 |

Diagram source (Mermaid, for GitHub):

Create accountLog inPrivacy NoticeCreate accountForgot password?Back to log inLink in emailRead the Privacy NoticeLog inStart quizContinue learningProgress tabCareers tabChange guardian detailsBack arrowLeaveSubmit quizStart lessonChoose another topicView progressRetake quizLearn moreCreate goalAccount iconDelete accountDelete accountLog outS1 WelcomeS2 Sign UpS3 Log InM5 Privacy NoticeS4 Forgot and ResetPasswordGuardian's emailS5 Guardian ConsentS6 Dashboard (tab: Home)S7 QuizS9 LessonS10 Progress and Goals(tab: Progress)S11 Career Explorer (tab:Careers)M3 Guardian DetailsM4 Leave QuizS8 Quiz ResultsS12 Career DetailsM1 Account MenuM2 Delete Account

## 8. Screens

### 8.1 Screen inventory

Tab

| ID  Screen name Type | Who can open it | Purpose | Stories bar? |
| --- | --- | --- | --- |

Introduce the app;

| S1 Welcome | Full screen  Logged out | “Create account” and  No  US1 “Log in” |
| --- | --- | --- |

Create an account; start

| S2  Sign Up | Full screen  Logged out | No  US1 guardian consent |
| --- | --- | --- |

Log in; shows verify-

| S3  Log In | Full screen  Logged out | No | US1, US4 email banner |
| --- | --- | --- | --- |

Tab

| ID  Screen name Type | Who can open it | Purpose | Stories bar? |
| --- | --- | --- | --- |

Forgot and Request a reset link; set

| S4  Reset | Full screen  Logged out | No  US4 a new password Password |
| --- | --- | --- |
| Guardian | Anyone with a valid Guardian gives or |
| S5 | Full screen | No  US2 |
| Consent | consent link | declines consent |

Next step, topics, goals, US3,

| S6  Dashboard | Tab | Logged-in learner | careers; consent- | Yes US6, US9 waiting state |
| --- | --- | --- | --- | --- |

Logged-in learner,

| S7  Quiz | Full screen  consent Approved  Answer 10 questions | No  US6 or Not needed |
| --- | --- | --- |

Score, topic level,

| S8  Quiz Results | Full screen  Same | Yes  US6, US7 recommended lesson |
| --- | --- | --- |

Read lesson; mark

| S9  Lesson | Full screen  Same | Yes  US7 complete |
| --- | --- | --- |

US8,

| Progress and | Scores, completed |
| --- | --- |
| S10 | Tab | Same | Yes  US9, |
| Goals | lessons, goals US11 |
| Career | Search and browse |
| S11 | Tab | Same | Yes  US10 |
| Explorer | careers |
| Read one career; create | US10, |
| S12 Career Details Full screen  Same | Yes |
| goal | US11 |
| Bottom | Grade, Privacy Notice, |
| M1 Account Menu | Logged-in learner | n/a  US5 |
| sheet | log out, delete account |
| Delete | Confirm permanent |
| M2 | Modal | Logged-in learner | n/a  US5 |
| Account | deletion |

Learner with Guardian

| M3 | Modal | consent not | Send a consent request n/a  US3 Details Approved |
| --- | --- | --- | --- |
| M4 Leave Quiz | Modal | Learner on S7 | Confirm leaving a quiz | n/a  US6 |

Modal

| M5 Privacy Notice | Anyone | Read the Privacy Notice n/a | US1, US2 (scrollable) |
| --- | --- | --- | --- |

Not needed as separate screens: Onboarding or profile setup, because grade and name are collected on S2. Profile and settings, because they live in M1.

### 8.2 Screen specifications

Shared rules for all specs: All screens use the shared Offline banner (8.3) when offline: “You are offline. Check your connection and try again.” Save and submit buttons are disabled while it shows. Every screen, including S1, shows the “Error” text “Something went wrong. Try again.” with a “Try again” button if it cannot load.

S1 Welcome

•  Purpose: Explain the app in one glance.

•  Who can open it: Logged out. Comes from / goes to: direct link, M1 log out, M2 → S1 → S2, S3, M5.

| • | Layout: 1. Public header (wordmark). 2. Heading “Learn smarter. Grow further.” 3. Text “Find what you need to practise, build your skills and explore your future.” 4. Primary button “Create account”. 5. Secondary button “Log in”. 6. Text link “Privacy Notice”. |
| --- | --- |
| • | Buttons: “Create account” → S2. “Log in” → S3. “Privacy Notice” → M5. |
| • | States: Normal as above. Empty, Loading: not needed because the screen has no data. Error and Offline: as in the shared rules. Success: after account deletion the toast “Your account has been deleted.” |

•  Sample content: Not needed because the screen has no data.

S2 Sign Up

•  Purpose: Create an account and start guardian consent. Who: Logged out. From / to: S1, S3 → S2 → S3, M5.

| • | Layout: 1. Public header. 2. Heading “Create your account”. 3. Form (below). 4. Consent checkbox. 5. Primary button “Create account”. 6. Link “Log in”. |
| --- | --- |
| Field label Type | Required? Placeholder | Rules | Error message |

“Enter a name 1–40 characters

| Name | text | Yes | “Your first name” | of 1 to 40 (BR3) characters.” |
| --- | --- | --- | --- | --- |

“Enter a valid

| Email | email | Yes | “name@example.com” | Valid email email address.” |
| --- | --- | --- | --- | --- |

“At least 8 8+ characters,  characters,

| Password  password Yes | “At least 8 characters” |
| --- | --- |

## 1 number       including a

number.”

| Confirm | “Passwords do |
| --- | --- |
| password Yes | “Type it again” | Must match |
| password | not match.” |
| 8, 9, 10, 11 or | “Choose your |
| Grade | dropdown Yes | “Choose your grade” |

## 12              grade.”

| Field label Type | Required? Placeholder | Rules | Error message |
| --- | --- | --- | --- |

“You must be “13 to 17”, “18  13 or older to

| Age group  dropdown Yes | “Choose your age group”  or older”, | use Smarter |
| --- | --- | --- |
| “Under 13” | Buddy.” (for “Under 13”) |

“Enter your

| Guardian’s | Yes, only if “Your guardian’s full |
| --- | --- |
| text | 1–60 characters guardian’s full |
| full name | “13 to 17” name” name.” |

“Enter a valid email address for your

| Guardian’s | Yes, only if | Valid; different  guardian.” or |
| --- | --- | --- |
| email | “guardian@example.com” |
| email | “13 to 17” | from my email  “Use your guardian’s email, not your own.” |

Label: “I have read the Privacy Notice and

| Privacy | checkbox | agree to the | “Tick the box to |
| --- | --- | --- | --- |
| Yes | n/a |
| checkbox  (unticked) | processing of | continue.” my personal information as described in it.” |
| • | Buttons: “Create account” (greyed out until valid) → creates the account, sends emails (4.5) → S3 with the banner “Check your email and tap the link to verify your account.” “Log in” → S3. “Privacy Notice” (in the checkbox label) → M5. |
| • | States: Normal. Empty: not needed because it is a form. Loading: button shows “Creating…” and is disabled. Error: “This email already has an account. Log in instead?” with a “Log in” link; or “Something went wrong. Try again.” Offline: shared banner. Success: moves to S3. |

•  Sample content: Name “Naledi K.”; email naledi.k@example.com; Grade 10; Age group “13 to 17”; guardian “Lerato Khumalo”, lerato.khumalo@example.com.

S3 Log In

•  Purpose: Log in. Who: Logged out. From / to: S1, S2, S4 → S3 → S6, S4, S2.

| • | Layout: 1. Public header. 2. Banner area (verify-email, password-changed or session- expired). 3. Heading “Log in”. 4. Email field (“name@example.com”). 5. Password field. |
| --- | --- |

## 6. Primary button “Log in”. 7. Link “Forgot password?”. 8. Link “Create account”.

| • | Buttons: “Log in” → S6. “Forgot password?” → S4. “Create account” → S2. “Resend email” (shown only after the unverified error) resends the verification email. |
| --- | --- |
| • | States: Normal. Empty: not needed because it is a form. Loading: “Logging in…”. Error: wrong details “We could not sign you in. Check your details and try again.”; unverified “Please verify your email first.”; locked “Too many attempts. Try again in 15 minutes.” Offline: shared banner. Success: S6. Banners: “Check your email and tap the link to verify your account.”; “Your password has been changed. Log in with your new password.”; “Your session has expired. Please sign in again.” |

•  Sample content: naledi.k@example.com (password in the seed README only).

S4 Forgot and Reset Password

•  Purpose: Request a reset link, or set a new password from the emailed link. Who: Logged out. From / to: S3 or email link → S4 → S3.

•  Mode A (from S3): 1. Heading “Reset your password”. 2. Email field. 3. Primary button “Send link”. 4. Link “Back to log in” → S3. Success: “If an account exists for this email, we have sent a reset link.”

•  Mode B (from email link, valid 1 hour): 1. Heading “Choose a new password”. 2. Fields “New password” and “Confirm new password” (same rules and errors as S2). 3. Primary button “Save password” → S3 with the banner “Your password has been changed. Log in with your new password.”

| • | States: Normal as above. Empty: not needed because it is a form. Loading: button shows “Sending…” or “Saving…”. Error: expired link “This link has expired. Request a new one.” with a “Request new link” button (opens Mode A); other errors “Something went wrong. Try again.” Offline: shared banner. Success: as above. |
| --- | --- |

•  Sample content: Email naledi.k@example.com.

S5 Guardian Consent

•  Purpose: The guardian gives or declines consent. Who: Anyone with a valid link (no account). From / to: guardian’s email → S5 → M5.

| • | Layout: 1. Public header. 2. Heading “Guardian consent”. 3. Text “[Display name] has asked to use Smarter Buddy.” 4. Text “Smarter Buddy is a free learning app for Grades 8– |
| --- | --- |

## 12. We store your child’s email, name, grade, quiz results, lesson progress and goals. We

never show ads or sell information.” 5. Link “Read the Privacy Notice” → M5. 6. Checkbox (unticked): “I am the parent or legal guardian of this learner and I consent to the processing of their personal information as described in the Privacy Notice.” 7. Primary button “Give consent” (greyed out until ticked). 8. Secondary button “Decline”.

| • | States: Normal. Empty: not needed because the page is opened with a link. Loading: grey placeholders while the link is checked. Error: invalid, expired or used link “This link has expired or has already been used. Ask the learner to send a new request.” Offline: shared banner. Success: “Thank you. Consent has been recorded.” or “You have declined. The learner will not be able to use Smarter Buddy.” |
| --- | --- |

•  Sample content: “Naledi K. has asked to use Smarter Buddy.” Guardian Lerato Khumalo.

S6 Dashboard

•  Purpose: Show what to do next. Who: Logged-in learner. From / to: S3, S8, S9, M4 → S6 → S7, S9, S10, S11, M1, M3.

•  Layout (consent Approved or Not needed): 1. App header with account icon. 2. Greeting “Hello, [display name]!”. 3. “Up next” card (BR6): lesson title, topic, button “Continue learning” → S9. If none: “Your learning journey starts here. Pick a topic below and take your first quiz.” 4. Section “Your topics”: Topic cards for the learner’s grade. 5. Section “Your goals”: up to 2 active Goal cards and link “See all goals” → S10. 6. Section “Explore careers”: card with button “Explore careers” → S11. 7. Tab bar (Home active).

| • | Topic card: subject, topic title, topic level badge or “Not started”, button “Start quiz” (or “Retake quiz” if taken). |
| --- | --- |

•  Goal card: title, “Target: 80% by 30 Nov 2026”, “Now: 70%”.

•  Consent-waiting states (replace items 3–7; tab bar hidden; header stays):

o  Pending: heading “Waiting for your guardian”, text “We emailed l***@example.com. Your guardian must give consent before you can use Smarter Buddy.”, buttons “Resend email” and “Change guardian details” (→ M3).

o  Declined: heading “Your guardian declined consent”, text “You cannot use Smarter Buddy with this account unless your guardian gives consent.”, button “Send a new request” (→ M3).

o  Expired: heading “The consent link has expired”, text “Ask your guardian to use the new link we send.”, button “Send a new request” (→ M3).

| • | States: Normal as above. Empty (no topics for the grade): “No quizzes for your grade yet. Check back later.” Empty goals: “You have no goals yet.” with “Create goal” → S10. Loading: grey placeholders for the Up next card, 2 topic cards and 1 goal card. Error: “We could not load your dashboard. Try again.” with “Try again”. Offline: shared banner; “Start quiz” still opens S7 only if the questions are already loaded, otherwise it is disabled. Success: toasts “Consent email sent.” and “Consent request sent.” |
| --- | --- |

•  Sample content:

o  Naledi (Grade 10): Up next “Understanding linear equations”; topics “Mathematics · Solving linear equations — Developing” and “Life Sciences · Cells: structure and function — Strong”; goal “Reach 80% in linear equations — Target: 80% by 30 Nov 2026 — Now: 70%”.

o  Sipho: the Pending state. Thando (Grade 12): the empty topics message.

S7 Quiz

•  Purpose: Answer 10 questions on one topic. Who: Learner with consent Approved or Not needed. From / to: S6, S8, S9 → S7 → S8, M4.

| • | Layout: 1. Quiz header: back arrow (opens M4) and the title “[Subject] · [Topic]”. 2. “Question 3 of 10” with a progress bar. 3. Question text. 4. Four answer options (radio buttons, one selectable). 5. Buttons “Previous” (hidden on question 1) and “Next” (on question 10 it becomes the primary button “Submit quiz”). |
| --- | --- |
| • | Rules: The learner can move back and forth. Answers are kept while the page is open and lost if the learner leaves (M4) or closes the page. The question order is random (BR4). |
| • | States: Normal. Empty: topic without 10 questions: “This quiz is not available yet. Choose another topic.” with “Back to topics” → S6. Loading: grey placeholder for the question and 4 options. Error: loading fails “We could not load this quiz. Try again.”; submit fails “We could not submit your quiz. Try again.” with “Try again” (answers kept). Unanswered: “Please answer the remaining questions before submitting.” and the unanswered question numbers as tappable links. Limit: “You have reached today’s quiz limit. Try again tomorrow.” Offline: shared banner; “Submit quiz” disabled; answers kept. Success: S8 with the toast “Quiz complete. Here is what you can work on next.” |

•  Sample content: “Mathematics · Solving linear equations”. Question 3 of 10: “Solve 2x +

## 4 = 12. What is x?” Options: “x = 2”, “x = 4”, “x = 6”, “x = 8”. Correct answer: “x = 4”.

S8 Quiz Results

•  Purpose: Explain the result and the next step. Who: Learner (after submitting). From / to: S7 → S8 → S9, S6, S10.

| • | Layout: 1. App header. 2. Heading “Your results”. 3. “[Subject] · [Topic]”. 4. Score “50%” and “5 out of 10 correct”. 5. Topic level badge (icon and text). 6. One sentence by level: Needs practice “This topic needs more practice. A short lesson can help.”; Developing “You are getting there. A short lesson can help you improve.”; Strong “Great work! You know this topic well.” 7. “Previous score: 50%” (only if there is one). 8. Lesson card (title, topic) if BR6 applies, with primary button “Start lesson” → S9. If Strong: primary button “Choose another topic” → S6. If no lesson: “We do not have a lesson for this topic yet. Try another topic.” and “Choose another topic”. 9. Link “View progress” → S10. 10. Tab bar. |
| --- | --- |
| • | States: Normal as above. Empty: not needed because the screen opens only after a submitted quiz; an invalid link shows “We could not find these results.” with “Back to home”. Loading: grey placeholders for the score and the card. Error: “We could not load your results. Try again.” Offline: shared banner. Success: toast “Quiz complete. Here is what you can work on next.” |

•  Sample content: 5 out of 10, 50%, “Needs practice”; lesson card “Understanding linear equations”.

S9 Lesson

•  Purpose: Teach one topic. Who: Learner. From / to: S6, S8 → S9 → S7, S6.

| • | Layout: 1. App header with a back arrow. 2. “[Subject] · [Topic]” and the lesson title. 3. Section “What to know” (readable paragraphs). 4. Section “Worked example”. 5. Section “Try it yourself”: a practice question and a button “Show answer” that reveals the answer (not scored). 6. Primary button “Mark as complete”. After completing, it changes to a disabled “Completed” and a primary button “Retake quiz” → S7 appears. 7. Link “Back to home” → S6. 8. Tab bar. |
| --- | --- |
| • | States: Normal. Empty: not needed because a lesson always has content. Loading: grey placeholders for the title and 3 paragraphs. Error: “We could not save your lesson progress. Try again.”; lesson unavailable “This lesson is not available.” with “Back to |

home”. Offline: shared banner; “Mark as complete” disabled. Success: toast “Lesson completed. Take the quiz again to see how much you have improved.”

•  Sample content: “Understanding linear equations”. Worked example: “Solve 2x + 4 =

## 12. Subtract 4 from both sides: 2x = 8. Divide both sides by 2: x = 4.” Practice: “Solve 3x −

## 5 = 10.” Answer: “x = 5”.

S10 Progress and Goals

•  Purpose: See improvement and manage goals. Who: Learner. From / to: tab, S6, S8, S12 → S10 → S6.

| • | Layout: 1. App header. 2. Heading “Your progress”. 3. Section “Topic results”: a Result card per topic (subject, topic, latest score, level badge, “Previous: 50%”). 4. Section “Completed lessons”: lesson title and date. 5. Section “Your goals”: Goal cards and button “Create goal” that opens the goal form below the list. 6. Tab bar (Progress active). |
| --- | --- |

•  Goal card: title; topic; “Target: 80% by 30 Nov 2026”; “Now: 70%”; status “Active” or “Completed” (icon and text); “Career: [title]” if linked; “Date passed” if the date has passed; link “Cancel goal” on active goals. Cancelled goals are hidden.

•  Goal form fields:

Field

| Type | Required? Placeholder | Rules | Error message label |
| --- | --- | --- | --- |

“e.g. Reach 80%

| Goal | 1–100 | “Enter a title of 1 to 100 |
| --- | --- | --- |
| text | Yes | in linear |
| title | characters | characters.” equations” |

Topics for my

| Topic  dropdown Yes | “Choose a topic” | “Choose a topic.” grade |
| --- | --- | --- |

10, 20 … 100;

| Target | “Choose a target | “Choose a target above |
| --- | --- | --- |
| dropdown Yes | above my latest |
| score | score” | your latest score of 70%.” score |

“Choose today’s date or a

| Target | Today to 365 |
| --- | --- |
| date | Yes | “Choose a date” | later date.” or “Choose a |
| date | days ahead date within the next year.” |
| • | Buttons: “Save goal” saves and closes the form. “Cancel” closes the form. “Cancel goal” sets the goal to Cancelled. The form opens prefilled when coming from S12 (title “Prepare for [career]”). |
| • | States: Normal. Empty: results “Complete your first quiz to see your progress.” with “Go to topics” → S6; goals “You have no goals yet. Create your first goal.” Loading: grey placeholders. Error: “We could not load your progress. Try again.”; goal save fails “We could not save your goal. Try again.” (values kept); limit “You can have up to 5 active goals. Cancel or complete one first.” Offline: shared banner; “Save goal” disabled. Success: “Your goal has been saved.” and “Goal cancelled.” |

•  Sample content: Maths: Latest 70%, Developing, Previous 50%. Life Sciences: Latest 80%, Strong. Completed lesson “Understanding linear equations — 14 Oct 2026”. Goal “Reach 80% in linear equations — Target: 80% by 30 Nov 2026 — Now: 70%”.

S11 Career Explorer

•  Purpose: Discover careers. Who: Learner. From / to: tab, S6 → S11 → S12.

| • | Layout: 1. App header. 2. Heading “Explore careers”. 3. Search field with placeholder “Search careers or interests” (filters by title or related field as the learner types). 4. Career cards: title, related field, 2-line description, link “Learn more” → S12. 5. Tab bar (Careers active). |
| --- | --- |
| • | States: Normal. Empty: search “No careers found. Try another search.”; no careers at all “There are no careers to show yet. Check back later.” Loading: 3 grey placeholder cards. Error: “We could not load careers. Try again.” Offline: shared banner. Success: not needed because nothing is saved here. |

•  Sample content: “Software Developer — Technology — Designs and builds computer programs and apps.”; “Registered Nurse — Health — Cares for patients in hospitals and clinics.”; “Civil Engineer — Engineering — Plans and builds roads, bridges and water systems.”

S12 Career Details

•  Purpose: Explain one career and its study routes. Who: Learner. From / to: S11 → S12 → S10, S11.

| • | Layout: 1. App header with back arrow. 2. Career title and related field. 3. Description. |
| --- | --- |

## 4. “What you would do”. 5. “School subjects that help”. 6. “Typical qualifications and

study routes”. 7. “Other routes” (shown only if filled in). 8. “Source: [link]” and “Last verified: 20 Oct 2026”. 9. Guidance text “Requirements vary between institutions. Smarter Buddy cannot promise admission or a job.” 10. Warning (BR10) if not recently verified. 11. Primary button “Create goal” → S10. 12. Tab bar (Careers active).

| • | States: Normal. Empty: not needed because a published career always has content. Loading: grey placeholders. Error: “We could not load this career. Try again.”; removed career “This career is no longer available.” with “Back to careers”. Offline: shared banner. Success: not needed because nothing is saved here. |
| --- | --- |

•  Sample content: Software Developer. Subjects “Mathematics; Information Technology (where offered)”. Study routes “A relevant certificate, diploma or degree. Requirements depend on the institution.” Source: the institution’s published admission requirements page. Last verified “20 Oct 2026”.

M1 Account Menu (bottom sheet on phones, small pop-up on desktop)

| • | Layout: 1. Name and email (e.g. “Naledi K.”, “naledi.k@example.com”). 2. Dropdown “Grade” and button “Save grade” (greyed out until changed). 3. Link “Privacy Notice” → M5. 4. Button “Log out” → S1. 5. Danger text button “Delete account” → M2. 6. “Close” icon. |
| --- | --- |
| • | States: Normal. Empty, Loading: not needed because the data is already loaded. Error: “We could not save your changes. Check your connection and try again.” Offline: shared banner; “Save grade” disabled. Success: toast “Grade updated.” |

•  Sample content: “Naledi K.”, naledi.k@example.com, Grade 10.

M2 Delete Account

| • | Text: Heading “Delete your account?” Body “Your profile, guardian consent record, quiz results, lesson progress and goals will be deleted immediately and permanently. This cannot be undone.” Buttons: secondary “Keep account”, danger “Delete account”. |
| --- | --- |
| • | States: Normal. Empty: not needed. Loading: button shows “Deleting…”. Error: “We could not delete your account. Try again.” Offline: “You are offline. Check your connection and try again.” Success: S1 with the toast “Your account has been deleted.” |

•  Sample content: Not needed because the text is fixed.

M3 Guardian Details

| • | Text: Heading “Guardian details”, text “We will email this guardian a link to give consent.” Fields “Guardian’s full name” and “Guardian’s email” (same rules as S2, prefilled). Buttons: primary “Send request”, secondary “Cancel”. |
| --- | --- |
| • | States: Normal. Empty: not needed because fields are prefilled. Loading: “Sending…”. Error: “You can send 3 consent emails per day. Try again tomorrow.”; “Something went wrong. Try again.” Offline: shared banner. Success: closes with the toast “Consent request sent.” |

•  Sample content: Lerato Khumalo, lerato.khumalo@example.com.

M4 Leave Quiz

| • | Text: “Leave this quiz? Your answers will not be saved.” Buttons: primary “Stay”, secondary “Leave”. |
| --- | --- |
| • | States: Normal only. Empty, Loading, Error, Offline, Success: not needed because it saves nothing. “Leave” opens S6. |

•  Sample content: Not needed because the text is fixed.

M5 Privacy Notice (scrollable pop-up)

| • | Layout: Heading “Privacy Notice”. Sections: “What we collect” (email, name, grade, age group, guardian name and email, consent record, quiz results, lesson progress, goals, sign-in times); “Why we collect it” (to run your account, show your progress and ask your guardian for consent); “Who can see it” (you, and the administrator only for support or deletion requests); “Where it is stored” (Supabase, South Africa (Cape Town); emails pass through our email service outside South Africa); “How long we keep it” (until you delete your account, or 12 months after your last log-in); “Children” (learners aged 13 to |
| --- | --- |

17. need guardian consent); “How to delete your data” (account menu → “Delete

account”, or a guardian can ask the administrator through the contact address below); “No ads, no selling” (we never sell or share your data); “Contact” (the app owner’s email address, shown here before the first learner is invited). Button “Close”.

| • | States: Normal only. Empty, Loading, Error, Offline, Success: not needed because the text is stored in the app. |
| --- | --- |

•  Sample content: Not needed because the text is fixed.

### 8.3 Shared components

| Component  Used on  What it contains | How it behaves |
| --- | --- |

Wordmark “Smarter

| Public header S1–S5 | No buttons Buddy” |
| --- | --- |

Wordmark on the left;

| S6, S8– | account icon (label | Icon opens M1. S9 and S12 add a back App header |
| --- | --- | --- |
| S12 | “Account menu”) on the | arrow right |

Back arrow, “[Subject] ·

| Quiz header  S7 | Back arrow opens M4 [Topic]” |
| --- | --- |

Active tab filled, in primary colour, label

| S6, S8– | 3 tabs with icon and label:  bold. On desktop it becomes a top Tab bar |
| --- | --- |
| S12 | Home, Progress, Careers | menu. Hidden while consent is not approved |

Primary

| All | Label | Primary colour, white text, 44 px high button |
| --- | --- | --- |

Secondary

| All | Label | White, 1 px primary border, primary text button |
| --- | --- | --- |
| Danger button M2 | Label | Error colour background, white text |

Normal, focused (2 px focus ring), error S2, S3, S4, Label above, input, helper

| Text field | (red border and message, never colour |
| --- | --- |
| S10, M3 | or error text below alone) |

Subject, topic title, level

| Topic card | S6 | Whole card tappable badge, button |
| --- | --- | --- |

Topic, latest score, level

| Result card | S10 | Not tappable badge, previous score |
| --- | --- | --- |

Title, topic, target and date,

| Goal card | S6, S10 | As described in S10 status, “Cancel goal” |
| --- | --- | --- |

Title, field, description,

| Career card | S11 | Whole card tappable “Learn more” |
| --- | --- | --- |
| Component  Used on  What it contains | How it behaves |

Icon and text: “Needs S6, S8,

| Level badge | practice”, “Developing” or | Text always shown, never colour alone S10 “Strong” |
| --- | --- | --- |

All app

| Toast | One line of text | Disappears after 3 seconds screens |
| --- | --- | --- |

Stays until the learner leaves the

| Banner | S3 | Info text screen |
| --- | --- | --- |
| Empty-state | S6, S10, | Line illustration, message, Tells the learner what to do next |
| block | S11 | optional button |
| Loading | All app | Grey shapes matching the Shown until content loads |
| placeholder | screens | content |
| All | “You are offline. Check your Grey bar below the header; save Offline banner |
| screens | connection and try again.”  actions disabled |

### 8.4 Sample data set (used on every screen and in the seed data)

**v0.3 seed additions (C12):** Sipho’s guardian is Nomsa Dlamini (`nomsa.dlamini@example.com`). Naledi has a used consent request. Add a Cells lesson completion dated 13 Oct 2026 with the title “TEST ONLY Understanding cells” so her history respects lesson-first.








Learners

| Age | Consent |
| --- | --- |
| Name | Grade | Used to test |
| group | status |

Naledi Khumalo (display name “Naledi K.”,

## 10    13 to 17 Approved   Main flows

naledi.k@example.com)

| Sipho Dlamini (“Sipho D.”, | Consent- |
| --- | --- |

## 11    13 to 17 Pending

| sipho.d@example.com) | waiting state |
| --- | --- |
| Thando Mokoena (“Thando M.”, | 18 or | Empty topics |

## 12           Not needed

| thando.m@example.com) | older | state |
| --- | --- | --- |

Guardian: Lerato Khumalo, lerato.khumalo@example.com (Naledi’s guardian).

Topics (Grade 10): Mathematics · Solving linear equations; Life Sciences · Cells: structure and function.

Naledi’s quiz attempts: Linear equations 50% (12 Oct 2026) and 70% (19 Oct 2026); Cells 80% (15 Oct 2026).

Lesson: “Understanding linear equations”, completed 14 Oct 2026.

Goal: “Reach 80% in linear equations”: topic Solving linear equations, target 80%, target date

30. Nov 2026, Active.

Careers (5 in the seed data): Software Developer, Registered Nurse, Civil Engineer, Chartered Accountant, Teacher.

## 9. Design direction

This version uses its own simple colours and wordmark.

### 9.1 Look and brand

| Item | Choice |
| --- | --- |

Look and feel (3 Welcoming, calm, focused words)

| Primary colour | Sage green #526849 (white text on it: about 6.1:1) |
| --- | --- |
| Secondary / accent | Muted gold #B8805F, for decoration only (icons, highlights), never for |
| colour | text on white. Dark text #20251F on gold is allowed (about 6:1) |
| Background colour | Warm cream #FAF8F2 (cards: white #FFFFFF) |
| Main text colour | Dark charcoal #20251F (on cream: about 14.7:1) |

Secondary text colour Dark grey #5F665D (on cream: about 5.6:1)

| Error / success / | #B42318 (about 6.6:1 on white) / #246B45 (about 6.4:1 on white) / |
| --- | --- |
| warning colours | #8A5A00 for warning text, with the gold accent for the warning icon |

#DADFD5 for cards and dividers. Input borders #6F7A6B (about 4.5:1 on

Border and divider white)

| Focus ring | 2 px solid #526849 with a 2 px offset |
| --- | --- |
| Disabled | Background #DADFD5, text #5F665D |
| Dark mode | No (v1) |
| Font | Inter, with a sans-serif fallback |

Page heading 24 px bold; section heading 20 px semibold; body 16 px Text sizes regular; supporting text 14 px regular; button text 16 px semibold

| Spacing unit | 4 px; common gaps 8, 12, 16 and 24 px |
| --- | --- |
| Screen side margin | 16 px on phones |
| Corner radius | Cards 12 px; buttons and inputs 10 px |
| Shadows | None; borders are used instead |
| Button height | 44 px minimum |
| Icon set | Lucide, outline style |

Wordmark “Smarter Buddy” in Inter bold, primary colour. No mascot in Logo v1

| Item | Choice |
| --- | --- |
| Images and | No photos. Empty states use simple line illustrations in the primary |
| illustrations | colour. No avatars |

Khan Academy (clear lessons and visible progress); Duolingo Reference apps (encouraging tone and progress feedback without looking childish)

The accent colour is bronze rose-gold `#B8805F`, replacing `#B8805F`; badge, toast, offline and hover tokens follow Section 7.1 of the implementation plan.

### 9.2 Tone of voice

Friendly, encouraging and plain. Short sentences. Example: “Nice work! Here is what to practise next.” rather than “Assessment completed successfully.”

### 9.3 Platform rules

•  Designed first for: phone at 360 × 800 px. Keep content clear of the browser bars and put main buttons at the bottom within thumb reach.

•  Phone (under 640 px): one column, bottom tab bar.

| • | Tablet (640–1024 px): one centred column, maximum width 720 px, bottom tab bar. |
| --- | --- |

•  Desktop (over 1024 px): the tab bar becomes a top menu under the header. Content is centred, maximum width 960 px. S6 uses two columns (topics on the left; goals and careers on the right). Every clickable item has a hover look and a visible keyboard-focus look.

| • | All other screens look the same on every size except for the width rules above. |
| --- | --- |

### 9.4 Accessibility

•  Body text is at least 16 px and supporting text at least 14 px.

| • | Every text colour passes 4.5:1 on its background (Section 9.1). |
| --- | --- |
| • | Everything tappable is at least 44 × 44 px. |

•  Colour is never the only signal. Topic levels have an icon and a word, and errors have a red border and a message.

| • | Every icon-only button and every image has a text label for screen readers. |
| --- | --- |

•  The whole app can be used with a keyboard, and the focus ring is always visible.

| • | Text stays readable when zoomed to 200%. |
| --- | --- |

## 10. Data model

Email addresses and passwords are held only by Supabase Auth.

### 10.1 Entities and fields

Learner: one person with an account.

If linked

| Field | Type | Required? Default | Unique? Rules deleted |
| --- | --- | --- | --- |

Same as the Delete

| id | ID | Yes | Auto | Yes | login account this too ID |
| --- | --- | --- | --- | --- | --- |

1–40

| display_name  Text (40) | Yes | none | No | characters | n/a (BR3) |
| --- | --- | --- | --- | --- | --- |
| grade | Whole number | Yes | none | No | 8 to 12 (BR1)  n/a |

“Under 13” Choice (13 to 17,

| age_group | Yes | none | No | cannot sign | n/a |
| --- | --- | --- | --- | --- | --- |

18. or older)

up

Choice (Not Pending (13 needed, Pending, to 17) or Not

| consent_status Approved, | Yes | No | BR2 | n/a needed (18 or Declined, older) Expired) |
| --- | --- | --- | --- | --- |
| created_at | Date-time | Yes | Now | No | none | n/a |

Updated when the

| updated_at | Date-time | Yes | Now | No | n/a grade changes |
| --- | --- | --- | --- | --- | --- |

ConsentRequest: one email sent to a guardian.

If linked

| Field | Type | Required? Default | Unique? Rules deleted |
| --- | --- | --- | --- |
| id | ID | Yes | Auto | Yes | none | n/a |
| Link to | Delete |
| learner_id | Yes | none | No | none |
| Learner | this too |
| guardian_name Text (60)  Yes | none | No | 1–60 characters | n/a |

Different from the

| guardian_email Email | Yes | none | No | n/a learner’s email |
| --- | --- | --- | --- | --- |

Fingerprint of the one-

| token_hash | Text (64)  Yes | none | Yes | time token; the token | n/a itself is never stored |
| --- | --- | --- | --- | --- | --- |
| Date- | created_at + |
| expires_at | Yes | No | BR2 | n/a |
| time | 7 days |

If linked

| Field | Type | Required? Default | Unique? Rules deleted |
| --- | --- | --- | --- |
| Date- | Set when the guardian |
| used_at | No | none | No | n/a |
| time | responds |

Date-

| created_at | Yes | Now | No | none | n/a time |
| --- | --- | --- | --- | --- | --- |

Topic: one part of a subject for one grade.

If linked

| Field | Type | Required? Default Unique? Rules deleted |
| --- | --- | --- |
| id | ID | Yes | Auto | Yes | none | n/a |

Choice

| subject | (Mathematics, Life | Yes | none  No | none | n/a Sciences) |
| --- | --- | --- | --- | --- | --- |

Unique with subject

| title | Text (80) | Yes | none  No | n/a and grade |
| --- | --- | --- | --- | --- |
| grade | Whole number | Yes | none  No | 8 to 12 | n/a |
| description Long text (300) | Yes | none  No | Plain language | n/a |

Yes only when it has

| published  Yes/No | Yes | No | No | exactly 10 questions n/a (BR4) |
| --- | --- | --- | --- | --- |
| created_at Date-time | Yes | Now | No | none | n/a |

A topic with quiz attempts cannot be deleted; unpublish it instead.

Question: one quiz question.

| Field | Type | Required? Default Unique? Rules | If linked deleted |
| --- | --- | --- | --- |
| id | ID | Yes | Auto | Yes | none | n/a |

Block the delete Link to

| topic_id | Yes | none  No | none | if the topic has Topic attempts |
| --- | --- | --- | --- | --- |

Long text

| question_text | Yes | none  No | none | n/a (300) |
| --- | --- | --- | --- | --- |

option_1 to

| Text (150) Yes | none  No | Four options | n/a option_4 |
| --- | --- | --- | --- |
| Field | Type | Required? Default Unique? Rules | If linked deleted |

Never sent to the Choice

| correct_option | Yes | none  No | learner before | n/a (1, 2, 3, 4) submitting |
| --- | --- | --- | --- | --- |

QuizAttempt: one submitted quiz.

If linked

| Field | Type | Required? Default | Unique? Rules deleted |
| --- | --- | --- | --- |
| id | ID | Yes | Auto | Yes | none | n/a |
| Created by | Prevents |
| submission_id ID | Yes | Yes | n/a |
| the app | duplicates (BR14) |
| Link to | Delete this |
| learner_id | Yes | none | No | none |
| Learner | too |
| Link to | Block the |
| topic_id | Yes | none | No | none |
| Topic | delete |
| Whole | 0 to 100 in steps of |
| score | Yes | none | No | n/a |
| number | 10 (BR4) |

Whole

| correct_count | Yes | none | No | 0 to 10 | n/a number |
| --- | --- | --- | --- | --- | --- |
| created_at | Date-time  Yes | Now | No | none | n/a |

Lesson: study material for one topic.

If linked

| Field | Type | Required? Default Unique? Rules deleted |
| --- | --- | --- |
| id | ID | Yes | Auto | Yes | none | n/a |
| Link to | One lesson per | Block the |
| topic_id | Yes | none | Yes |
| Topic | topic | delete |
| title | Text (100) | Yes | none  No | none | n/a |
| Long text | Approved content |
| content | Yes | none  No | n/a |
| (5,000) | only (BR15) |

Long text

| example | Yes | none  No | Worked example | n/a (1,000) |
| --- | --- | --- | --- | --- |
| practice_question Text (300) | Yes | none  No | none | n/a |
| practice_answer  Text (300) | Yes | none  No | none | n/a |

If linked

| Field | Type | Required? Default Unique? Rules deleted |
| --- | --- | --- |
| published | Yes/No | Yes | No | No | none | n/a |
| updated_at | Date-time  Yes | Now | No | none | n/a |

LessonCompletion: one learner finishing one lesson.

If linked

| Field | Type | Required? Default Unique? Rules deleted |
| --- | --- | --- |
| id | ID | Yes | Auto | Yes | none | n/a |
| Link to | Unique with lesson_id Delete this |
| learner_id | Yes | none  No |
| Learner | (BR7) | too |
| Link to | Block the |
| lesson_id | Yes | none  No | Must be published |
| Lesson | delete |
| completed_at Date-time | Yes | Now | No | none | n/a |

Goal: a target score on one topic.

If linked

| Field | Type | Required? Default Unique? Rules deleted |
| --- | --- | --- |
| id | ID | Yes | Auto | Yes | none | n/a |

Delete this

| learner_id | Link to Learner | Yes | none  No | none too |
| --- | --- | --- | --- | --- |
| Topic for the | Block the |
| topic_id | Link to Topic | Yes | none  No |
| learner’s grade | delete |

Set when created  Clear the

| career_id | Link to Career | No | none  No |
| --- | --- | --- | --- |
| from S12 | field |
| title | Text (100) | Yes | none  No | 1–100 characters | n/a |

## 10 to 100 in steps

| target_score Whole number | Yes | none  No | n/a of 10 (BR9) |
| --- | --- | --- | --- |

Today to 365 days

| target_date Date | Yes | none  No | ahead when | n/a created |
| --- | --- | --- | --- | --- |

Choice (Active, At most 5 Active

| status | Completed, | Yes | Active  No | n/a per learner Cancelled) |
| --- | --- | --- | --- | --- |
| created_at  Date-time | Yes | Now | No | none | n/a |

Career: one job page.

If linked

| Field | Type | Required? Default Unique? Rules deleted |
| --- | --- | --- |
| id | ID | Yes | Auto | Yes | none | n/a |
| title | Text (80) | Yes | none | Yes | none | n/a |
| field | Text (40) | Yes | none  No | e.g. Technology | n/a |

Long text

| description | Yes | none  No | none | n/a (500) |
| --- | --- | --- | --- | --- |

Long text

| responsibilities | Yes | none  No | none | n/a (800) |
| --- | --- | --- | --- | --- |

List separated by

| relevant_subjects Text (200)  Yes | none  No | n/a semicolons |
| --- | --- | --- |

Long text

| qualifications | Yes | none  No | Typical study routes  n/a (800) |
| --- | --- | --- | --- |

Long text

| alternative_routes | No | none  No | Only verified routes  n/a (500) |
| --- | --- | --- | --- |

Link to the source

| source_url | Text (300)  Yes | none  No | n/a (BR10) |
| --- | --- | --- | --- |
| last_verified_at | Date | Yes | none  No | BR10 | n/a |
| published | Yes/No | Yes | No | No | none | n/a |

**v0.3 additions (C8):** Add `lesson_sessions` and `login_attempts`; add `consent_requests.decision` and `lessons.min_study_seconds`. Learners cannot read `token_hash` or `practice_answer` (column-level grants). Lesson completions can be written only through `complete_lesson`. Add server functions `sign-up`, `log-in`, `get-consent-request` and `get-quiz`. `IMPLEMENTATION_PLAN.md` replaces `MASTER.md`; add `docs/MANUAL_TESTS.md`.

### 10.2 Relationships

•  One Learner has many ConsentRequests, QuizAttempts, LessonCompletions and Goals.

•  One Topic has many Questions, QuizAttempts and Goals, and one Lesson.

•  One Lesson has many LessonCompletions.

•  One Career has many Goals (optional link).

### 10.3 Status values and changes

| Entity.field | From | To | Who or what causes it |
| --- | --- | --- | --- |
| Learner.consent_status Pending | Approved  Guardian taps “Give consent” (S5) |
| Learner.consent_status Pending | Declined | Guardian taps “Decline” (S5) |
| Entity.field | From | To | Who or what causes it |

Daily scheduled job after expires_at

| Learner.consent_status Pending | Expired (BR2) |
| --- | --- |

Declined or

| Learner.consent_status | Pending | Learner sends a new request (M3) Expired |
| --- | --- | --- |

Automatic after a quiz at or above the

| Goal.status | Active | Completed target (BR9) |
| --- | --- | --- |
| Goal.status | Active | Cancelled Learner taps “Cancel goal” (S10) |

### 10.4 Reference and seed data

•  Reference data (must exist before the first learner signs up): at least 2 published Grade 10 topics (Mathematics · Solving linear equations; Life Sciences · Cells: structure and function), each with exactly 10 questions and 1 published lesson, and at least 5 published careers with sources. The author maintains these in the Supabase dashboard and sets published to Yes only after reviewing them (BR15).

•  Seed data: the 3 learners, attempts, lesson completion and goal from Section 8.4, plus a consent request for Sipho’s guardian. Test accounts: naledi.k@example.com, sipho.d@example.com and thando.m@example.com. Test-only passwords are in the seed script’s README, never in this document or on GitHub. Guardians have no account and admin uses the Supabase dashboard, so no test accounts exist for those roles.

## 11. Tech stack and architecture

### 11.1 Stack

| Layer | Choice (with version) | Why |
| --- | --- | --- |

Reusable screens and

| Frontend | React with TypeScript, React Router routes |
| --- | --- |
| Build tool | Vite | Fast to run and build |
| Styling | Tailwind CSS | Applies the design tokens |

Server logic for scoring,

| Backend / API | Supabase Edge Functions consent and deletion |
| --- | --- |
| Supabase PostgreSQL, region South Africa | Keeps learner data in South Database |
| (Cape Town) | Africa |

Email verification, password

| Log-in | Supabase Auth reset, password storage |
| --- | --- |
| File / image storage None | The app stores no files |
| Layer | Choice (with version) | Why |

Supabase Cron, daily at 02:00 SAST (00:00

| Scheduled jobs | UTC): mark overdue Pending consents as | BR2 Expired |
| --- | --- | --- |

Vercel (static files only; no personal

| Hosting / demo | Free and simple information stored) |
| --- | --- |

Language and

| TypeScript, npm, Node.js (current LTS) | Fewer bugs package manager |
| --- | --- |
| Vitest for business rules; manual checklist | Scoring and permissions are Testing |
| for T- criteria | the riskiest |

GitHub; PRD in docs/PRD.md; build plan in

| Version control | Tracks changes MASTER.md |
| --- | --- |

Exact versions are fixed at project setup (Phase 1) and recorded in package.json and MASTER.md. All tools use the current stable major version at that time.

### 11.2 Third-party services

Needs a

| Service | What it does in the app | Free tier enough? key? |
| --- | --- | --- |
| Resend | Sends verification, password reset and | Yes (about 150 emails Yes (11.5) |
| (email) | guardian consent emails | for the pilot) |

Supabase is the core platform. The app uses no paid or AI service in v1.

### 11.3 How the parts connect

The React app uses Supabase Auth to log learners in and reads permitted data directly from the database. Server functions handle anything sensitive: sending guardian emails, recording the guardian’s response, scoring quizzes, and deleting accounts. When a learner submits a quiz, a function checks the answers against the stored correct answers, calculates the score (BR4), saves one attempt (BR14) and returns the result. Database rules enforce who can read and change what, not just the screens.

### 11.4 Permissions

Rows marked “learner access” apply only when the learner’s consent_status is Approved or Not needed (BR2, BR12).

| Entity | Action | Who is allowed | Extra rule |
| --- | --- | --- | --- |
| Learner | Read | Owner only | Own row only |

Sign-up server

| Learner | Create | Not directly from the browser function |
| --- | --- | --- |
| Entity | Action | Who is allowed | Extra rule |
| Learner | Update | Owner only | Only the grade field |
| Delete-account | Owner only; deletes all related |
| Learner | Delete |
| server function | rows |

Through a view that hides

| ConsentRequest | Read | Owner only token_hash |
| --- | --- | --- |
| Create / | Server functions |
| ConsentRequest | BR2 limits |
| update | only |

Published topics for the learner’s

| Topic | Read | Learner access grade |
| --- | --- | --- |

Create /

| Topic, Question, | Admin (Supabase |
| --- | --- |
| update / | none |
| Lesson, Career | dashboard) delete |
| Quiz server | Correct answers never sent |
| Question | Read |
| function only | before submitting |
| QuizAttempt | Read | Owner only | Own attempts only |
| Quiz server | BR4, BR14, BR16; score |
| QuizAttempt | Create |
| function only | calculated on the server |
| Lesson | Read | Learner access | Published only |

Lesson must be published; one

| LessonCompletion | Read / create Owner only per lesson (BR7) |
| --- | --- |
| Goal | Read / create Owner only | BR9 |

Only from Active to Cancelled;

| Goal | Update | Owner only Completed is set automatically |
| --- | --- | --- |
| Career | Read | Learner access | Published only |

### 11.5 Environment variables and secrets

| Name | What it is | Where to get it | Public or secret? |
| --- | --- | --- | --- |

Supabase

| VITE_SUPABASE_URL | Project address | dashboard → | Public Project Settings |
| --- | --- | --- | --- |
| Public; safe onlyVITE_SUPABASE_ANON_KEY | Public (anon) key  Same because database |
| Name | What it is | Where to get it | Public or secret? |

rules are on for every table

Secret; server Admin (service

| SUPABASE_SERVICE_ROLE_KEY | Same | functions and seed role) key script only |
| --- | --- | --- |
| Resend | Secret; server |
| RESEND_API_KEY | Email service key |
| dashboard | functions only |

Sender address for Resend

| EMAIL_FROM | Public (not a secret) |
| --- | --- |
| emails | dashboard |

Address of the

| APP_BASE_URL | deployed app, | Vercel | Public used in email links |
| --- | --- | --- | --- |

Real values go in a .env file that is never uploaded to GitHub. A .env.example file with the same names and placeholder values is committed.

### 11.6 Folder structure

text

smarter-buddy/

├── docs/PRD.md

├── MASTER.md

├── public/

├── src/

| │ ├── components/ | (Header, TabBar, Cards, Toast, Banners, Modals) |
| --- | --- |
| │ ├── pages/ | (one file per S#) |
| │ ├── features/ | (auth, consent, quizzes, lessons, progress, careers) |
| │ ├── lib/ | (Supabase client, scoring and level helpers) |

│ ├── types/

│ ├── App.tsx

│ └── main.tsx

├── supabase/

| │ ├── migrations/ | (tables, rules, triggers) |
| --- | --- |
| │ ├── functions/ | (submit-quiz, send-consent, record-consent, delete-account) |
| │ └── seed/ | (seed script, README) |

├── tests/

├── .env.example

├── .gitignore

├── package.json

└── README.md

### 11.7 Testing plan

| • | Every T- criterion in Section 6 is tested manually in Chrome on a phone-sized screen and in Edge on a desktop, using the checklist in MASTER.md. |
| --- | --- |
| • | Vitest automated tests cover BR4 (scores 0, 50, 80 and 100%), BR5 (every threshold), BR9 (goal limits and dates), BR14 (duplicate submissions) and the consent rules in BR2. |
| • | Permission tests use two learner accounts to check that one cannot read the other’s attempts or goals, and that correct answers are never returned before submitting. |

•  Account deletion is tested by checking that every related row is gone.

| • | Test accounts are from 10.4. |
| --- | --- |

•  5-minute demo script:

## 1.  Log in as naledi.k and show S6.

## 2.  Take the Mathematics quiz and show the score and topic level on S8.

## 3. Open the lesson, mark it complete and retake the quiz.

## 4. Show the previous and latest scores on S10 and save a goal.

## 5. Open a career, tap “Create goal”, then log in as sipho.d to show the “Waiting for

your guardian” state.

**Privacy Notice (C13; exact text for M5 and Section 12.4):**

- **What we collect:** “Your email address, display name, grade, age group, your guardian's name and email if you are under 18, your guardian's consent record, your quiz results, your lesson progress and study times, your goals and the times you sign in. We also keep a short security record of failed sign-in attempts, with your email in scrambled form, for 24 hours.”
- **Why we collect it:** “To run your account, show your progress and ask your guardian for consent.”
- **Who can see it:** “You, and the administrator only for support or deletion requests.”
- **Where it is stored:** “Supabase, South Africa (Cape Town). Emails pass through our email service outside South Africa.”
- **How long we keep it:** “Until you delete your account, or 12 months after your last log-in. If our hosting service keeps short-term backups, they are deleted automatically when they expire.”
- **Children:** “Learners aged 13 to 17 need guardian consent.”
- **How to delete your data:** “Open the account menu and choose ‘Delete account’. A guardian can ask the administrator through the contact address below.”
- **No ads, no selling:** “We never sell or share your data.”
- **Contact:** “privacy@smarterbuddy.example”

## 12. Quality, errors, security and privacy

### 12.1 Quality requirements

| Area | Requirement |
| --- | --- |

Every screen shows content or grey placeholders within 3 seconds on mobile

| Speed | data, tested on my phone. The result appears within 3 seconds after “Submit quiz” |
| --- | --- |

No auto-playing video; no photos; no screen downloads more than 1 MB Data usage (checked in the browser’s Network tab)

| Area | Requirement |
| --- | --- |

There is no offline mode. Loaded content stays visible, the banner “You are

| Offline | offline. Check your connection and try again.” shows, and save and submit actions are disabled |
| --- | --- |

Latest Chrome and Edge; phone screens from 360 px wide. Firefox and Safari Devices are not tested in v1

Language and  English (South Africa); dates written “12 Oct 2026”; 24-hour time; SAST. No

| region | prices are shown in v1 |
| --- | --- |
| Scale | 50 pilot learners without a redesign |
| Accessibility | As in Section 9.4 |

BR16 (20 quizzes a day); BR2 (3 consent emails a day); 5 wrong passwords Abuse limits lock log-in for 15 minutes

### 12.2 Error messages used everywhere

Raw error codes are never shown to learners.

| Situation | Exact message | What happens next |
| --- | --- | --- |

“You are offline. Check your

| No internet | Save actions disabled connection and try again.” |
| --- | --- |

Server or unknown

| “Something went wrong. Try again.” | “Try again” button; form data kept error |
| --- | --- |

“Your session has expired. Please

| Session expired | Opens S3 sign in again.” |
| --- | --- |

“You do not have permission to view

| Not allowed | “Back to home” button this information.” |
| --- | --- |

Red border and message under the The message for that field in Section

| Form field error | field; the field keeps the learner’s 8 text |
| --- | --- |
| Unanswered quiz  “Please answer the remaining | Unanswered numbers shown as |
| questions | questions before submitting.” | links |

“We could not submit your quiz. Try

| Quiz submit fails | “Try again” button; answers kept again.” |
| --- | --- |

“We could not save your goal. Try

| Goal save fails | Entered values kept again.” |
| --- | --- |
| Situation | Exact message | What happens next |

“We could not save your changes.

| Save fails (other)  Check your connection and try | Stays on the screen again.” |
| --- | --- |

**v0.3 messages (C14):**

| ID / location | Exact text or behaviour |
| --- | --- |
| N4, S7 locked | “Study the lesson before taking this quiz.” Button: “Go to lesson”. |
| N5, S9 practice | Field label “Your answer”; placeholder “Type your answer here”; helper “Type your answer first, then check it.” |
| N6, S9 finish helpers (in order) | “Read to the end of the lesson to finish.” / “Try the practice question to finish.” / “You can finish this lesson in [m:ss].” |
| N7, server | “Take a little more time with this lesson before you finish.” / “Try the practice question first.” |
| N8, first completion | “Lesson completed. Now take the quiz to see what you have learnt.” |
| N16, consent email limit | “This guardian email has received too many requests today. Try again tomorrow.” |
| S6 empty Up next | “Your learning journey starts here. Pick a topic below and start with its lesson.” |
| S9 after completion | Button “Start quiz” when there are no attempts; otherwise “Retake quiz”. |
| S6 study-state cards | Use the exact text and buttons listed in C7. |

### 12.3 Security

•  Passwords are handled only by Supabase Auth and are never stored by the app’s own code.

| • | Secret keys never go in the browser code or on GitHub (Section 11.5). |
| --- | --- |
| • | Every “Cannot do” in 2.4 and every rule in 11.4 is enforced by the database or a server function. |

•  Quiz scores are calculated on the server. The browser cannot send a score.

•  Guardian consent links use a random one-time token. Only a fingerprint (hash) of it is stored. The link works once and expires after 7 days.

| • | All traffic uses HTTPS. |
| --- | --- |

•  Only the data needed for the MVP is collected.

•  No camera, microphone, precise location, facial data or mental-health information is collected.

### 12.4 Privacy and POPIA

| Personal | Who can | How the user |
| --- | --- | --- |
| Why | Where stored  How long |
| information | see it | deletes it |

Supabase Auth, Until the

| The | South Africa account is learner; the (Cape Town); |
| --- | --- |
| Log-in, verification, | deleted, or |
| Email address | admin for | the email | M2 |
| password reset | 12 months |
| support | service sees it after the |
| only | when sending last log-in emails |

The Display name, Show the right topics learner; the Supabase, M2 (grade:

| grade, age | and know whether | admin for  South Africa | Same M1) |
| --- | --- | --- | --- |
| group | consent is needed | support | (Cape Town) only |
| M2; a | Admin for |
| Guardian | Until the | guardian can | support |
| name and | Ask for consent | Same | account is | ask the | only; server |
| email | deleted | admin via the | functions Privacy |
| Personal | Who can | How the user |
| Why | Where stored  How long |
| information | see it | deletes it |

Notice contact

| Consent | Admin for | Until the |
| --- | --- | --- |
| record (status, Prove consent | support | Same | account is  M2 |
| date and time) | only | deleted |

The Quiz attempts,

| learner; the | Until the | M2; goals can |
| --- | --- | --- |
| lesson | Show progress and |
| admin for  Same | account is  be cancelled completions,  recommendations |
| support | deleted | on S10 goals only |
| Sign-in times | Until the Security and |
| (Supabase | Admin | Same | account is  M2 inactivity deletion |
| Auth) | deleted |

•  Consent: on S2, the checkbox “I have read the Privacy Notice and agree to the processing of my personal information as described in it.” is unticked by default, with a link to M5. A guardian gives separate consent on S5 with the wording in the S5 spec.

| • | Privacy Notice: M5, reachable from S1, S2, S5 and M1. It says what we collect, why, who can see it, where it is stored, how long we keep it and how to delete it. |
| --- | --- |

•  Under-18 learners: POPIA requires a guardian’s consent to process a child’s personal information. Learners aged 13 to 17 can use the app only after their guardian gives consent (BR2). Under-13s cannot sign up.

•  Data outside South Africa: the database is in South Africa (Cape Town). Emails pass through the email service (Resend), which processes email addresses and names outside South Africa. The Privacy Notice says so.

•  Admin deletion: during the pilot, the admin deletes accounts with no log-in for 12 months, checking every 3 months.

## 13. Assumptions, risks, open questions and milestones

### 13.1 Assumptions

| Assumption | How it will be checked |
| --- | --- |

Learners want targeted practice, not only general Interview at least 10 Grade 8–12 learners study material

Watch learners take a quiz and ask for A 10-question quiz is enough to find a weak topic feedback

| Assumption | How it will be checked |
| --- | --- |

Learners are interested in exploring unfamiliar Test S11 and S12 with the same learners careers

Guardians will respond to a consent email within Count how many consent requests are

## 7 days                                    approved in the pilot

The starting lessons, questions and careers can Check each item’s source and accuracy

| be verified | before publishing |
| --- | --- |

### 13.2 Risks

| Risk | Likelihood Impact Plan |
| --- | --- |

Use only approved content, record Incorrect lesson, question or

| Medium | High | sources and verification dates, and career information review before publishing (BR10, BR15) |
| --- | --- | --- |

Collect minimal data, enforce database A learner’s personal information

| Medium | High | rules, and test permissions with two is exposed accounts |
| --- | --- | --- |

Show clear status on S6, allow resending Guardians do not respond, so

| High | Medium (3 a day) and tell testers to warn learners cannot use the app guardians first |
| --- | --- |

The email service needs a Set up a verified domain before the pilot;

| verified sending domain before Medium | High until then, test with addresses I control it can email guardians |
| --- | --- |
| Scope grows beyond what can | Build only the Must features first, then |
| High | High |
| be built | F5; defer everything in 4.3 |

Keep pages light, no images or video

| Learners have little mobile data High | Medium (Section 12.1) |
| --- | --- |
| Retaking the same 10 questions | Questions appear in random order (BR4); Medium  Medium |
| lets learners memorise answers | more questions are a future feature |

### 13.3 Open questions

None. These decisions were made on 28 Oct 2026: consent is given by emailed guardian link (BR2); the database region is South Africa (Cape Town); the email service is Resend; and AI content is out of scope (BR15). Exact package versions are recorded in Phase 1 (Section 11.1).

### 13.4 Milestones

Target

| Milestone | What is finished | Where to find it date |
| --- | --- | --- |

M0: Idea

| The app concept document | Submitted | Done submitted |
| --- | --- | --- |
| This PRD, Status = Approved, signed off by | 28 Oct |
| M1: PRD approved | docs/PRD.md |
| the facilitator | 2026 |
| Style guide and all 12 screens and 5 pop- | 30 Oct |
| M2: Design ready | Design file |
| ups generated and checked | 2026 |
| M3: MASTER.md | 31 Oct Generated and checked against this PRD  MASTER.md |
| ready | 2026 |

## 6 Nov

| M4: MVP built | F1–F4 working in a browser, then F5 | Deployed web link 2026 |
| --- | --- | --- |
| M5: Tested and | Every T- test passed; demo script | Test checklist in | 8 Nov |
| demoed | presented | MASTER.md | 2026 |

## Change log

| Version | Date | Changes |
| --- | --- | --- |
| v0.3 | 1 Dec 2026 | Applied C1–C14 from Section 18 of IMPLEMENTATION_PLAN.md. |

## 14. Using this PRD with AI

Section 14 (the AI prompts) and Section 16 (the glossary) are the same in every PRD and are not repeated here. They will be used as follows once the PRD is approved:

•  Step 0: Paste Section 9 and Section 8.3 into the design tool to create the style guide for “Smarter Buddy”.

•  Step 1: Generate screens S1–S12 and M1–M5 one at a time. Paste only 2.1, 8.1, 8.4, 9 and that screen’s spec. Every TODO the tool reports is fixed in the PRD, with a change log row, before regenerating.

•  Step 2: Attach this PRD and the final screens to a chat AI to generate MASTER.md, then run the five checks before building.

•  Step 3: Build phase by phase, testing the T- items and committing “Phase [N] complete” each time.

•  Step 4: Compare the finished app against Sections 6, 8 and 9 and fix the gaps.

## 15. Checklist sign-off

All boxes in Section 15 of the template were ticked before submission.

Traceability check

| Feature | Stories  Screens | Rules |
| --- | --- | --- |
| F1 Account, consent and  US1– | S1–S6, M1, M2, M3, BR1, BR2, BR3, BR12, BR13 |
| profile | US5 | M5 |
| US6, | BR1, BR4, BR5, BR6, BR7, BR14, |
| F2 Quizzes and lessons | S6–S9, M4 |
| US7 | BR15, BR16 |

US8,

| F3 Progress and goals | S6, S10 | BR1, BR5, BR8, BR9 US9 |
| --- | --- | --- |
| F4 Career explorer | US10 | S11, S12 | BR10, BR11, BR15 |
| F5 Career-linked goals | US11 | S10, S12 | BR9, BR10 |

Peer review

| Reviewer | Date | Their one-sentence summary of the app |
| --- | --- | --- |

____________________ ____________________ ____________________

Approval

Facilitator: ____________________ Date: ____________________ Status: In review
