# Requirements Document

## Introduction

This document outlines the requirements for improving the core business logic of Tracky, a local-first personal finance tracker. The improvements focus on fixing critical logic gaps, enhancing user onboarding, improving goal and bill management, adding safety features for data integrity, and creating a more intuitive user experience. These changes address fundamental workflow issues that affect the app's usability and reliability.

## Glossary

- **Tracky**: The personal finance tracking application
- **Pay Period**: A monthly period starting from the user's payday
- **Goal**: A long-term financial target with a total amount and monthly payment plan
- **Bill**: A recurring monthly expense with a budget allocation
- **Goal-Linked Bill**: A monthly bill that contributes to a specific financial goal
- **Recurring Bill Template**: A bill configuration that automatically appears in new months
- **Transaction**: A record of money movement (bill payment, expense, savings, etc.)
- **Archived Goal**: A completed goal that is no longer active but preserved for history
- **First-Time Setup**: The onboarding flow for new users
- **Transaction Lock**: A safety feature preventing modification of old transactions
- **Undo Stack**: A temporary history of recent actions that can be reversed

## Requirements

### Requirement 1: First-Time User Onboarding

**User Story:** As a new user, I want a guided setup process when I first open the app, so that I can configure my financial settings correctly from the start.

#### Acceptance Criteria

1. WHEN a user opens the app for the first time THEN the system SHALL display a multi-step onboarding modal
2. WHEN the onboarding starts THEN the system SHALL collect the user's monthly salary amount
3. WHEN the salary is collected THEN the system SHALL ask for the user's payday (day of month, 1-31)
4. WHEN the payday is collected THEN the system SHALL ask if the user wants to set up initial goals
5. WHEN the user chooses to set up goals THEN the system SHALL provide a form to add goals with name, total amount, and monthly payment
6. WHEN the user completes or skips goal setup THEN the system SHALL ask if the user wants to add recurring monthly bills
7. WHEN the user chooses to add bills THEN the system SHALL provide a form to add bills with name and budget
8. WHEN the onboarding is complete THEN the system SHALL save all settings and initialize the first pay period
9. WHEN the onboarding is complete THEN the system SHALL never show the onboarding flow again unless data is reset
10. THE system SHALL allow users to skip optional steps during onboarding

### Requirement 2: Goal-Linked Bill Propagation

**User Story:** As a user with financial goals, I want goal-linked bills to automatically appear in each new month, so that I can consistently work toward my goals without manual setup.

#### Acceptance Criteria

1. WHEN a new pay period is created THEN the system SHALL automatically create bills for all active goals
2. WHEN a goal-linked bill is created THEN the system SHALL use the goal's monthly payment as the bill budget
3. WHEN a goal-linked bill is created THEN the system SHALL link it to the corresponding goal
4. WHEN a user updates a goal's monthly payment THEN the system SHALL update the current month's linked bill budget
5. WHEN a goal is archived THEN the system SHALL not create bills for it in future months

### Requirement 3: Recurring Bill Templates

**User Story:** As a user with regular monthly expenses, I want my recurring bills to automatically appear each month, so that I don't have to recreate them manually.

#### Acceptance Criteria

1. WHEN a user creates a bill THEN the system SHALL ask if it should recur monthly
2. WHEN a bill is marked as recurring THEN the system SHALL save it as a template
3. WHEN a new pay period is created THEN the system SHALL create bills from all recurring templates
4. WHEN a recurring bill is created from a template THEN the system SHALL use the template's budget as the initial budget
5. WHEN a user updates a recurring bill's budget THEN the system SHALL ask if the template should be updated
6. WHEN a user deletes a recurring bill THEN the system SHALL ask if it should be removed from future months
7. THE system SHALL allow users to view and manage their recurring bill templates

### Requirement 4: Goal Completion and Archiving

**User Story:** As a user who completes a financial goal, I want the goal to be automatically archived and celebrated, so that I can track my achievements and keep my active goals list clean.

#### Acceptance Criteria

1. WHEN a goal's current amount reaches or exceeds its total amount THEN the system SHALL mark the goal as complete
2. WHEN a goal is marked as complete THEN the system SHALL display a celebration animation or message
3. WHEN a goal is marked as complete THEN the system SHALL automatically archive it
4. WHEN a goal is archived THEN the system SHALL remove its linked bill from the current month
5. WHEN a goal is archived THEN the system SHALL not create bills for it in future months
6. THE system SHALL maintain a separate archived goals section for viewing completed goals
7. WHEN a user views archived goals THEN the system SHALL display completion date and final amount
8. THE system SHALL allow users to manually archive goals before completion

### Requirement 5: Bill Payment Status Management

**User Story:** As a user tracking bill payments, I want clear visual indicators of payment status, so that I know which bills are paid and which need attention.

#### Acceptance Criteria

1. WHEN a bill's spent amount reaches or exceeds its budget THEN the system SHALL automatically mark it as paid
2. THE system SHALL provide a "Pay Fully" button for each bill
3. WHEN a user clicks "Pay Fully" THEN the system SHALL add a payment for the remaining budget amount
4. WHEN a bill is marked as paid THEN the system SHALL display a visual indicator (checkmark, badge, or color)
5. THE system SHALL allow users to manually mark a bill as paid regardless of spent amount
6. WHEN a bill is marked as paid manually THEN the system SHALL record this in the transaction history
7. WHEN a bill's spent amount exceeds its budget THEN the system SHALL display the overage as positive progress toward the goal
8. THE system SHALL not display bills that exceed budget in red or as errors

### Requirement 6: Configurable Payday Settings

**User Story:** As a user with a specific payday, I want to configure when my pay period starts, so that the app aligns with my actual financial cycle.

#### Acceptance Criteria

1. THE system SHALL store the user's payday as a day of the month (1-31)
2. WHEN calculating the current pay period THEN the system SHALL use the configured payday
3. WHEN the configured payday is greater than the days in a month THEN the system SHALL use the last day of that month
4. THE system SHALL allow users to change their payday in settings
5. WHEN a user changes their payday THEN the system SHALL recalculate the current pay period
6. WHEN the payday prompt appears THEN the system SHALL use the configured payday to determine timing
7. THE system SHALL display the pay period range based on the configured payday

### Requirement 7: Savings to Goal Allocation

**User Story:** As a user with both general savings and specific goals, I want to move money from my savings to a goal, so that I can accelerate goal progress with saved funds.

#### Acceptance Criteria

1. THE system SHALL provide an option to allocate savings to a specific goal
2. WHEN a user allocates savings to a goal THEN the system SHALL reduce total savings by the allocated amount
3. WHEN a user allocates savings to a goal THEN the system SHALL increase the goal's current amount by the allocated amount
4. WHEN savings are allocated to a goal THEN the system SHALL create a transaction record
5. THE system SHALL prevent allocating more savings than available
6. THE system SHALL display the allocation transaction in both savings and goal history
7. WHEN a goal is complete THEN the system SHALL not allow further allocations to it

### Requirement 8: Transaction Safety and Undo

**User Story:** As a user managing financial data, I want safeguards against accidental deletions and the ability to undo recent actions, so that I can maintain data integrity.

#### Acceptance Criteria

1. WHEN a user attempts to delete a transaction THEN the system SHALL display a confirmation dialog
2. THE confirmation dialog SHALL display the transaction details and amount
3. WHEN a user confirms deletion THEN the system SHALL delete the transaction and reverse its effects
4. THE system SHALL maintain an undo stack for the last 10 actions
5. WHEN a user triggers undo THEN the system SHALL reverse the most recent action
6. THE system SHALL provide an undo button or keyboard shortcut (Ctrl+Z)
7. WHEN a transaction is older than 60 days THEN the system SHALL lock it from deletion
8. WHEN a user attempts to delete a locked transaction THEN the system SHALL display an informational message
9. THE system SHALL allow administrators to unlock old transactions if needed
10. WHEN a user undoes an action THEN the system SHALL display a confirmation message

### Requirement 9: Month Navigation Restrictions

**User Story:** As a user navigating between pay periods, I want to be prevented from going into future months, so that I focus on current and historical financial data.

#### Acceptance Criteria

1. WHEN a user is viewing the current pay period THEN the system SHALL disable the "next month" navigation button
2. WHEN a user attempts to navigate to a future month THEN the system SHALL prevent the navigation
3. THE system SHALL allow unlimited backward navigation to previous months
4. WHEN a user navigates backward THEN the system SHALL load or create historical data
5. THE system SHALL visually indicate when the user is viewing the current month
6. THE system SHALL visually indicate when the user is viewing a past month
7. WHEN the calendar advances to a new month THEN the system SHALL automatically update the current month indicator

### Requirement 10: Bill Budget Overage Handling

**User Story:** As a user making extra payments toward goals, I want bill overages to be displayed positively, so that I'm encouraged to pay more than the minimum.

#### Acceptance Criteria

1. WHEN a bill's spent amount exceeds its budget THEN the system SHALL display it as positive progress
2. WHEN a goal-linked bill is over budget THEN the system SHALL show the extra amount as bonus progress
3. THE system SHALL not use red or error colors for bills that exceed budget
4. THE system SHALL use success or positive colors for goal-linked bills that exceed budget
5. WHEN a bill exceeds budget THEN the system SHALL display "X over budget" in a neutral or positive tone
6. THE system SHALL calculate remaining funds accounting for bill overages
7. WHEN displaying bill progress bars THEN the system SHALL allow them to exceed 100% visually

### Requirement 11: Enhanced Transaction History

**User Story:** As a user reviewing my financial history, I want comprehensive transaction details and filtering, so that I can understand my spending patterns.

#### Acceptance Criteria

1. THE system SHALL display all transactions in chronological order
2. WHEN displaying transactions THEN the system SHALL show date, type, category, amount, and notes
3. THE system SHALL allow filtering transactions by type (bill, expense, savings, goal)
4. THE system SHALL allow filtering transactions by date range
5. THE system SHALL allow searching transactions by category or note
6. WHEN a transaction is linked to a goal THEN the system SHALL display the goal name
7. THE system SHALL display running totals for filtered transaction sets
8. THE system SHALL allow exporting transaction history to CSV

### Requirement 12: Goal Progress Tracking

**User Story:** As a user working toward financial goals, I want detailed progress tracking, so that I can see how my payments contribute to goal completion.

#### Acceptance Criteria

1. WHEN displaying a goal THEN the system SHALL show current amount, total amount, and percentage complete
2. WHEN displaying a goal THEN the system SHALL show estimated completion date based on monthly payment
3. WHEN a payment is made to a goal-linked bill THEN the system SHALL immediately update goal progress
4. THE system SHALL display a progress bar for each goal
5. WHEN a goal reaches 100% THEN the system SHALL display a completion celebration
6. THE system SHALL show payment history for each goal
7. WHEN a goal is ahead of schedule THEN the system SHALL display this positively
8. WHEN a goal is behind schedule THEN the system SHALL display the shortfall amount

### Requirement 13: Recurring Bill Management

**User Story:** As a user with changing financial needs, I want to manage my recurring bill templates, so that I can add, edit, or remove bills that auto-populate each month.

#### Acceptance Criteria

1. THE system SHALL provide a recurring bills management interface
2. WHEN viewing recurring bills THEN the system SHALL display all templates with their budgets
3. THE system SHALL allow users to add new recurring bill templates
4. THE system SHALL allow users to edit recurring bill template names and budgets
5. THE system SHALL allow users to delete recurring bill templates
6. WHEN a template is deleted THEN the system SHALL ask if existing bills should be removed
7. THE system SHALL allow users to temporarily pause recurring bills
8. WHEN a recurring bill is paused THEN the system SHALL not create it in new months until unpaused

### Requirement 14: Data Integrity and Validation

**User Story:** As a user entering financial data, I want validation and error prevention, so that my data remains accurate and consistent.

#### Acceptance Criteria

1. THE system SHALL validate that all monetary amounts are non-negative
2. THE system SHALL validate that dates are not in the future
3. THE system SHALL prevent creating duplicate transactions
4. THE system SHALL validate that goal monthly payments do not exceed total amounts
5. THE system SHALL prevent deleting transactions that would create negative balances
6. WHEN data validation fails THEN the system SHALL display clear error messages
7. THE system SHALL automatically save data after each change
8. THE system SHALL provide data backup and restore functionality

### Requirement 15: Settings Management

**User Story:** As a user who wants to customize the app, I want a centralized settings interface, so that I can manage all my preferences in one place.

#### Acceptance Criteria

1. THE system SHALL provide a settings page accessible from the navigation
2. THE settings page SHALL allow editing default salary
3. THE settings page SHALL allow editing payday
4. THE settings page SHALL display and allow management of recurring bill templates
5. THE settings page SHALL provide data export functionality
6. THE settings page SHALL provide data import functionality
7. THE settings page SHALL provide a reset option with confirmation
8. WHEN settings are changed THEN the system SHALL save them immediately
9. THE settings page SHALL display app version and storage usage information

### Requirement 16: Onboarding Completion Tracking

**User Story:** As a returning user, I want the app to remember that I've completed onboarding, so that I'm not prompted again on subsequent visits.

#### Acceptance Criteria

1. THE system SHALL store an onboarding completion flag in settings
2. WHEN onboarding is completed THEN the system SHALL set the completion flag to true
3. WHEN the app loads THEN the system SHALL check the onboarding completion flag
4. WHEN the flag is false or missing THEN the system SHALL show the onboarding flow
5. WHEN the flag is true THEN the system SHALL skip onboarding and load the dashboard
6. THE system SHALL allow users to manually reset onboarding from settings
7. WHEN onboarding is reset THEN the system SHALL clear the completion flag

### Requirement 17: Bill Payment Shortcuts

**User Story:** As a user making frequent bill payments, I want quick payment options, so that I can record payments efficiently.

#### Acceptance Criteria

1. THE system SHALL provide quick-add buttons for common payment amounts
2. THE system SHALL provide a "Pay Fully" button that pays the remaining budget
3. WHEN "Pay Fully" is clicked THEN the system SHALL calculate remaining amount (budget - spent)
4. WHEN "Pay Fully" is clicked and bill is already paid THEN the system SHALL display a message
5. THE system SHALL allow customizing quick-add button amounts
6. THE system SHALL remember the last payment amount for each bill
7. THE system SHALL provide a "Repeat Last Payment" option

### Requirement 18: Visual Feedback for Actions

**User Story:** As a user performing actions in the app, I want clear visual feedback, so that I know my actions were successful.

#### Acceptance Criteria

1. WHEN a transaction is added THEN the system SHALL display a success message
2. WHEN a transaction is deleted THEN the system SHALL display a confirmation message
3. WHEN a goal is completed THEN the system SHALL display a celebration animation
4. WHEN a bill is marked as paid THEN the system SHALL display a visual indicator
5. WHEN an error occurs THEN the system SHALL display a clear error message
6. THE system SHALL use toast notifications for temporary feedback
7. THE system SHALL use animations for state changes
8. WHEN data is saving THEN the system SHALL display a saving indicator

### Requirement 19: Archived Goals Management

**User Story:** As a user who has completed goals, I want to view my archived goals, so that I can celebrate past achievements and track my financial progress over time.

#### Acceptance Criteria

1. THE system SHALL provide an archived goals section
2. WHEN viewing archived goals THEN the system SHALL display goal name, total amount, and completion date
3. THE system SHALL allow filtering archived goals by completion date
4. THE system SHALL display total amount saved across all archived goals
5. THE system SHALL allow viewing payment history for archived goals
6. THE system SHALL prevent editing archived goals
7. THE system SHALL allow permanently deleting archived goals with confirmation
8. WHEN an archived goal is deleted THEN the system SHALL preserve its transaction history

### Requirement 20: Month Initialization Logic

**User Story:** As a user starting a new pay period, I want the system to automatically set up my recurring bills and goal payments, so that I can start tracking immediately.

#### Acceptance Criteria

1. WHEN a new pay period is created THEN the system SHALL initialize it with recurring bill templates
2. WHEN a new pay period is created THEN the system SHALL create bills for all active goals
3. WHEN a new pay period is created THEN the system SHALL use the default salary
4. WHEN a new pay period is created THEN the system SHALL initialize with zero extra funds
5. WHEN a new pay period is created THEN the system SHALL initialize with an empty expenses list
6. WHEN a new pay period is created THEN the system SHALL initialize with an empty transactions list
7. THE system SHALL not copy one-time expenses to new periods
8. THE system SHALL not copy transaction history to new periods
