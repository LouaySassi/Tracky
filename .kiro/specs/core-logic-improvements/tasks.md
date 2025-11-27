# Implementation Plan

- [x] 1. Update data models and implement migrations



  - Extend GlobalSettings interface with new fields (payday, onboardingCompleted, recurringBillTemplates, archivedGoals, quickAddAmounts)
  - Create BillTemplate interface
  - Create ArchivedGoal interface  
  - Extend MonthlyBillItem with new fields (paidManually, isRecurring, templateId)
  - Extend Transaction with isLocked field
  - Create UndoAction interface
  - Implement data migration system with version tracking
  - Write migration functions for each version
  - Test migrations with sample data
  - _Requirements: 1.1-1.10, 2.1-2.5, 3.1-3.7, 4.1-4.8, 16.1-16.7_

- [x] 1.1 Write property test for onboarding completion persistence


  - **Property 1: Onboarding Completion Persistence**
  - **Validates: Requirements 1.9, 16.1, 16.2**

- [ ] 2. Implement BillTemplateManager service
  - Create BillTemplateManager class
  - Implement createTemplate method
  - Implement updateTemplate method
  - Implement deleteTemplate method
  - Implement pauseTemplate and resumeTemplate methods
  - Implement getActiveTemplates method
  - Implement generateBillsFromTemplates method
  - Add template validation logic
  - _Requirements: 3.1-3.7, 13.1-13.8_

- [ ] 2.1 Write property test for recurring bill propagation
  - **Property 3: Recurring Bill Propagation**
  - **Validates: Requirements 3.3, 3.4**

- [ ] 3. Implement GoalManager service
  - Create GoalManager class
  - Implement createGoal method
  - Implement updateGoalProgress method
  - Implement checkGoalCompletion method
  - Implement archiveGoal method with completion date
  - Implement allocateSavingsToGoal method
  - Implement getActiveGoals and getArchivedGoals methods
  - Add goal validation logic
  - _Requirements: 2.1-2.5, 4.1-4.8, 7.1-7.7, 12.1-12.8_

- [ ] 3.1 Write property test for goal-bill consistency
  - **Property 2: Goal-Bill Consistency**
  - **Validates: Requirements 2.1, 2.2, 2.3**

- [ ] 3.2 Write property test for goal completion archival
  - **Property 4: Goal Completion Archival**
  - **Validates: Requirements 4.1, 4.3, 4.4**

- [ ] 3.3 Write property test for savings allocation validity
  - **Property 11: Savings Allocation Validity**
  - **Validates: Requirements 7.3, 7.5**

- [ ] 4. Implement TransactionManager with undo functionality
  - Create TransactionManager class
  - Implement undo stack with max 10 actions
  - Implement addTransaction method
  - Implement deleteTransaction with confirmation
  - Implement undo method
  - Implement canUndo method
  - Implement lockOldTransactions method (60 day cutoff)
  - Implement isTransactionLocked method
  - Add keyboard shortcut handler (Ctrl+Z)
  - _Requirements: 8.1-8.10, 11.1-11.8_

- [ ] 4.1 Write property test for transaction deletion confirmation
  - **Property 7: Transaction Deletion Confirmation**
  - **Validates: Requirements 8.1, 8.2**

- [ ] 4.2 Write property test for undo stack bounds
  - **Property 8: Undo Stack Bounds**
  - **Validates: Requirements 8.4**

- [ ] 4.3 Write property test for transaction lock enforcement
  - **Property 9: Transaction Lock Enforcement**
  - **Validates: Requirements 8.7, 8.8**

- [ ] 5. Implement MonthNavigationController
  - Create MonthNavigationController class
  - Implement getCurrentMonthKey method
  - Implement canNavigateNext method (always returns false)
  - Implement canNavigatePrevious method (always returns true)
  - Implement navigatePrevious method
  - Implement isCurrentMonth method
  - Implement initializeMonth method with template and goal bill generation
  - _Requirements: 9.1-9.7, 20.1-20.8_

- [ ] 5.1 Write property test for future month prevention
  - **Property 10: Future Month Prevention**
  - **Validates: Requirements 9.1, 9.2**

- [ ] 5.2 Write property test for month initialization completeness
  - **Property 13: Month Initialization Completeness**
  - **Validates: Requirements 20.1, 20.2**

- [ ] 6. Implement BillPaymentManager service
  - Create BillPaymentManager class
  - Implement addPayment method
  - Implement payFully method (calculates budget - spent)
  - Implement markAsPaid method (manual and auto)
  - Implement checkAutoPaid method (spent >= budget)
  - Implement calculateRemaining method
  - Add payment validation logic
  - _Requirements: 5.1-5.8, 17.1-17.7_

- [ ] 6.1 Write property test for auto-paid status
  - **Property 5: Auto-Paid Status**
  - **Validates: Requirements 5.1**

- [ ] 6.2 Write property test for pay fully calculation
  - **Property 6: Pay Fully Calculation**
  - **Validates: Requirements 5.3, 17.3**

- [ ] 7. Create OnboardingWizard component
  - Create OnboardingWizard component with modal overlay
  - Create step indicator component
  - Create progress bar component
  - Implement step navigation (back, next, skip)
  - Add form validation for each step
  - Implement data collection state management
  - Add completion summary screen
  - _Requirements: 1.1-1.10_

- [ ] 8. Create onboarding step components
  - Create WelcomeStep component (informational)
  - Create SalaryStep component with input validation
  - Create PaydayStep component with day selector (1-31)
  - Create GoalsSetupStep component with multi-goal form
  - Create BillsSetupStep component with multi-bill form
  - Create SummaryStep component showing all entered data
  - Add skip functionality for optional steps
  - _Requirements: 1.2-1.7_

- [ ] 9. Implement onboarding completion logic
  - Add onboarding check on app load
  - Implement onboarding data save to settings
  - Set onboardingCompleted flag on completion
  - Initialize first month with onboarding data
  - Create recurring bill templates from onboarding bills
  - Create goals and linked templates from onboarding goals
  - _Requirements: 1.8-1.10, 16.1-16.7_

- [ ] 10. Update BillCard component
  - Add "Pay Fully" button
  - Implement Pay Fully click handler
  - Add manual "Mark as Paid" checkbox/button
  - Update isPaid visual indicator (checkmark badge)
  - Change overage display from red to positive colors
  - Update progress bar to allow >100% visually
  - Show "+$X.XX over budget" in positive tone for goal-linked bills
  - Add locked transaction indicators
  - _Requirements: 5.1-5.8, 10.1-10.7, 17.1-17.7_

- [ ] 10.1 Write property test for bill overage display
  - **Property 12: Bill Overage Display**
  - **Validates: Requirements 10.1, 10.3, 10.4**

- [ ] 11. Create ConfirmationDialog component
  - Create reusable ConfirmationDialog component
  - Add transaction details display
  - Add confirm and cancel buttons
  - Implement focus trap
  - Add escape key handler
  - Add screen reader announcements
  - Style with modal overlay
  - _Requirements: 8.1-8.3_

- [ ] 12. Implement transaction deletion with confirmation
  - Update deleteTransaction calls to show confirmation
  - Display transaction details in confirmation dialog
  - Handle confirm action (delete and update state)
  - Handle cancel action (close dialog)
  - Add to undo stack on successful deletion
  - Show success toast notification
  - _Requirements: 8.1-8.3_

- [ ] 13. Add undo functionality to UI
  - Create Undo button component
  - Add undo button to dashboard header
  - Implement Ctrl+Z keyboard shortcut
  - Show undo button only when canUndo is true
  - Display action description on hover
  - Show success toast on undo
  - Update UI after undo action
  - _Requirements: 8.4-8.6_

- [ ] 14. Update month navigation UI
  - Disable "Next Month" button when viewing current month
  - Add tooltip "Cannot view future months" on disabled button
  - Add "Current Month" badge when viewing current month
  - Add "Past Month" badge when viewing historical months
  - Update navigation button styles for disabled state
  - Ensure keyboard accessibility
  - _Requirements: 9.1-9.7_

- [ ] 15. Implement goal completion detection and archival
  - Add goal completion check after each payment
  - Trigger archival when currentAmount >= totalAmount
  - Create ArchivedGoal with completion date and final amount
  - Remove goal from active goals list
  - Remove linked bill from current month
  - Mark linked template as inactive
  - Show celebration animation/notification
  - _Requirements: 4.1-4.8_

- [ ] 16. Create goal celebration animation
  - Design celebration animation (confetti, trophy, etc.)
  - Implement animation component
  - Trigger on goal completion
  - Add sound effect (optional)
  - Show completion message with goal details
  - Auto-dismiss after 5 seconds
  - _Requirements: 4.2_

- [ ] 17. Create ArchivedGoalsView component
  - Create ArchivedGoalsView component
  - Display list of archived goals
  - Show goal name, total amount, completion date
  - Add filter by completion date
  - Show total amount saved across all archived goals
  - Allow viewing payment history for archived goals
  - Add delete archived goal with confirmation
  - Style with success/achievement theme
  - _Requirements: 4.6-4.8, 19.1-19.8_

- [ ] 18. Implement savings-to-goal allocation
  - Add "Allocate Savings" button in GoalsSection
  - Create allocation modal with goal selector and amount input
  - Validate amount <= totalSavings
  - Validate goal is not complete
  - Reduce totalSavings by allocation amount
  - Increase goal currentAmount by allocation amount
  - Create 'savings-to-goal' transaction
  - Show success animation
  - Update both savings and goal displays
  - _Requirements: 7.1-7.7_

- [ ] 19. Update GoalsSection component
  - Update goal progress display with percentage
  - Add estimated completion date calculation
  - Show "ahead of schedule" or "behind schedule" indicators
  - Update progress bar styling
  - Add allocation button for each goal
  - Show payment history for each goal
  - Update goal completion celebration trigger
  - _Requirements: 12.1-12.8_

- [ ] 20. Create RecurringBillsManager component
  - Create RecurringBillsManager component for settings
  - Display list of recurring bill templates
  - Add create template form
  - Add edit template functionality
  - Add delete template with confirmation
  - Add pause/resume template toggle
  - Show template status (active/paused)
  - Ask about removing existing bills when deleting template
  - _Requirements: 13.1-13.8_

- [ ] 21. Create Settings page
  - Create Settings page component
  - Add navigation link to settings
  - Add default salary editor
  - Add payday selector (1-31)
  - Add recurring bills management section
  - Add quick-add amounts customization
  - Add data export button
  - Add data import button
  - Add reset onboarding button with confirmation
  - Add app version and storage info display
  - _Requirements: 15.1-15.9_

- [ ] 22. Implement payday configuration
  - Add payday field to GlobalSettings
  - Create payday selector component (1-31)
  - Update pay period calculation to use configured payday
  - Handle months with fewer days (use last day)
  - Update payday prompt timing
  - Update pay period display labels
  - Save payday changes immediately
  - _Requirements: 6.1-6.7_

- [ ] 23. Update month initialization logic
  - Remove hardcoded bills from getEmptyMonthData
  - Call BillTemplateManager.generateBillsFromTemplates
  - Call GoalManager to create goal-linked bills
  - Initialize with default salary from settings
  - Initialize with zero extra funds
  - Initialize with empty expenses and transactions
  - Ensure no data is copied from previous months
  - _Requirements: 20.1-20.8_

- [ ] 24. Implement transaction locking
  - Add lockOldTransactions call on app load
  - Calculate 60-day cutoff date
  - Set isLocked flag for old transactions
  - Add visual indicator for locked transactions (lock icon)
  - Prevent deletion of locked transactions
  - Show informational message when attempting to delete locked transaction
  - Update transaction list styling for locked items
  - _Requirements: 8.7-8.9_

- [ ] 25. Add data validation service
  - Create ValidationService class
  - Implement validateMonetaryAmount (non-negative)
  - Implement validateDate (not in future)
  - Implement validateGoalPayment (not exceeding total)
  - Implement validateSavingsAllocation (not exceeding available)
  - Add validation to all input forms
  - Display clear error messages
  - Prevent submission on validation failure
  - _Requirements: 14.1-14.8_

- [ ] 25.1 Write property test for data validation consistency
  - **Property 14: Data Validation Consistency**
  - **Validates: Requirements 14.1**

- [ ] 26. Implement visual feedback system
  - Create toast notification component
  - Add success toasts for actions (payment added, goal completed, etc.)
  - Add error toasts for failures
  - Add info toasts for informational messages
  - Implement auto-dismiss after 3-5 seconds
  - Add manual dismiss button
  - Stack multiple toasts
  - Add animations for toast appearance/disappearance
  - _Requirements: 18.1-18.8_

- [ ] 27. Add loading states
  - Add loading spinner component
  - Show loading during data save operations
  - Show loading during month initialization
  - Show loading during goal archival
  - Add skeleton screens for data loading
  - Prevent user actions during loading
  - _Requirements: 18.8_

- [ ] 28. Implement data export functionality
  - Create export service
  - Export all data to JSON format
  - Include settings, all months, archived goals
  - Add timestamp to export filename
  - Trigger browser download
  - Show success message
  - Add CSV export option for transactions
  - _Requirements: 11.8, 15.5_

- [ ] 29. Implement data import functionality
  - Create import service
  - Validate imported data structure
  - Merge imported data with existing data
  - Handle conflicts (ask user)
  - Show import summary
  - Add rollback option
  - Show success/error messages
  - _Requirements: 15.6_

- [ ] 30. Add quick-add amount customization
  - Add quick-add amounts to GlobalSettings
  - Create customization UI in settings
  - Allow adding/removing/editing amounts
  - Update BillCard to use custom amounts
  - Validate amounts are positive
  - Save changes immediately
  - _Requirements: 17.5_

- [ ] 31. Implement "Repeat Last Payment" feature
  - Store last payment amount for each bill
  - Add "Repeat Last" button to BillCard
  - Show last payment amount on button
  - Implement click handler
  - Update last payment on each new payment
  - _Requirements: 17.7_

- [ ] 32. Update transaction history display
  - Add transaction type filter dropdown
  - Add date range filter
  - Add search by category/note
  - Show running totals for filtered sets
  - Add goal name for goal-linked transactions
  - Add locked indicator for old transactions
  - Improve mobile responsiveness
  - _Requirements: 11.1-11.7_

- [ ] 33. Add bill due dates (optional future feature)
  - Add dueDate field to MonthlyBillItem
  - Create due date selector component
  - Sort bills by due date
  - Add overdue indicator
  - Add upcoming due date warnings
  - _Requirements: Future enhancement_

- [ ] 34. Write unit tests for services
  - Test BillTemplateManager CRUD operations
  - Test GoalManager lifecycle methods
  - Test TransactionManager undo functionality
  - Test MonthNavigationController navigation rules
  - Test BillPaymentManager payment calculations
  - Test ValidationService validation rules
  - _Requirements: All_

- [ ] 35. Write unit tests for components
  - Test OnboardingWizard step navigation
  - Test BillCard payment actions
  - Test GoalsSection goal management
  - Test ConfirmationDialog interactions
  - Test ArchivedGoalsView display
  - Test Settings page functionality
  - _Requirements: All_

- [ ] 36. Write integration tests
  - Test complete onboarding flow
  - Test goal creation to archival flow
  - Test month navigation and initialization
  - Test transaction deletion and undo
  - Test savings allocation to goal
  - Test recurring bill propagation across months
  - _Requirements: All_

- [ ] 37. Perform data migration testing
  - Test each migration version independently
  - Test sequential migrations
  - Test with various data states
  - Verify data integrity after migration
  - Test rollback scenarios
  - _Requirements: 1.1-1.10_

- [ ] 38. Conduct accessibility audit
  - Test keyboard navigation throughout app
  - Test screen reader compatibility
  - Verify focus management in modals
  - Test color contrast ratios
  - Verify ARIA labels and roles
  - Test with zoom up to 200%
  - _Requirements: All_

- [ ] 39. Optimize performance
  - Profile data loading times
  - Optimize month initialization
  - Implement lazy loading for archived goals
  - Add transaction indexing
  - Optimize undo stack memory usage
  - Test with large datasets
  - _Requirements: All_

- [ ] 40. Final checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.
