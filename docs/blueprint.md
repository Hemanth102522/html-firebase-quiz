# **App Name**: QuizWhiz Pro

## Core Features:

- Start Exam: Input student name, generate 30 random questions, start timer, check attempts, implement copy and tab-switch prevention.
- Question Display: Display one question at a time with shuffled options, track time, enforce one-way navigation.
- Attempt Limit: Restrict the number of quiz attempts per student, based on data stored in Firebase.
- Cheating Detection: Automatically end the test and mark it as failed if tab is switched or copying is attempted.
- Result Submission: On completion (or cheating failure), submit detailed results to Firestore including student name, attempt number, answers, scores, timestamps and potential reason of failure
- Winner Calculation: Calculate the winner across all attempts and highlight if there is any winner with the highhest score across all attempts or if tied winners present then all of them.
- Admin Dashboard: Shows all student's attempts and result summaries, with full answer details. Include csv export.

## Style Guidelines:

- Primary color: Strong teal (#008080) to convey trust and reliability.
- Background color: Very light gray (#F0F0F0), creating a clean, neutral backdrop.
- Accent color: Vibrant orange (#FFA500) to highlight key actions and important information.
- Headline font: 'Space Grotesk', sans-serif, to draw attention. Body font: 'Inter', also sans-serif, for a clean reading experience.
- Code font: 'Source Code Pro' for clear display of any code snippets or technical terms.
- Simple, clear icons to represent different question categories, or exam status (e.g., completed, failed).
- Subtle animations during transitions between questions or upon submitting an answer to improve user experience.