# Testing Guide for Multi-Tab Form Application

## Manual Testing Checklist

### Tab 1: Application Information

1. **Field Validation**
   - [ ] Try submitting with empty fields - should show error messages
   - [ ] Enter invalid email format - should show validation error
   - [ ] Enter letters in Mobile Number - should show "numbers only" error
   - [ ] Enter letters in PIN - should show "numbers only" error
   - [ ] Fill all fields correctly - Next button should work

2. **Expected Behavior**
   - All fields are mandatory
   - Email validation works correctly
   - Mobile and PIN accept only numbers
   - Next button disabled until all fields are valid

### Tab 2: Purpose and Documents

1. **Purpose Selection - Overfly**
   - [ ] Select "Overfly" from Purpose dropdown
   - [ ] Verify these fields appear:
     - Filed Route Plan (multi-file)
     - Operating Crew Profile (multi-file)
     - Traveler Manifest (multi-file)
     - Receiving Contact Reference (multi-file)
     - Authorized Signatory Record (single file)
     - Connecting Sector Confirmation (single file)
     - Ground Handling Confirmation (text)
     - Registration Document Copy (single file)
   - [ ] Upload files to each field
   - [ ] Verify file preview and remove functionality
   - [ ] Try proceeding without files - should show validation errors

2. **Purpose Selection - Business**
   - [ ] Select "Business" from Purpose dropdown
   - [ ] Verify only these fields appear:
     - Receiving Contact Reference (multi-file)
   - [ ] Other purpose-specific fields should be hidden

3. **Purpose Selection - Cargo**
   - [ ] Select "Cargo" from Purpose dropdown
   - [ ] Verify extensive cargo fields appear (14+ fields)
   - [ ] Test file uploads
   - [ ] Test text field inputs

4. **Purpose Selection - Technical**
   - [ ] Select "Technical" from Purpose dropdown
   - [ ] Verify technical-specific fields appear
   - [ ] Test checkbox for Accommodation Booking Proof
   - [ ] Test conditional Hotel Confirmation field

5. **Purpose Selection - Medical**
   - [ ] Select "Medical" from Purpose dropdown
   - [ ] Verify medical-specific fields appear

6. **Purpose Selection - Training**
   - [ ] Select "Training" from Purpose dropdown
   - [ ] Verify training-specific fields appear
   - [ ] Test text inputs for ATS Route, Circuit Landing Count, etc.

### Tab 3: Additional Information

1. **Optional Fields**
   - [ ] Leave Additional Details empty - should allow progression
   - [ ] Enter text in Additional Details
   - [ ] Upload files to Additional Attachment
   - [ ] Try proceeding without checking Agreement - should show error
   - [ ] Check Agreement checkbox - should allow progression

### Tab 4: Summary

1. **Data Display**
   - [ ] Verify all entered data is displayed correctly
   - [ ] Verify file names are shown for uploaded files
   - [ ] Verify conditional fields that weren't shown are not displayed
   - [ ] Verify empty optional fields show "-"
   - [ ] Verify checkbox values show "Yes" or "No"

2. **Navigation**
   - [ ] Click Previous to go back to Tab 3
   - [ ] Navigate to any previous tab using tab navigation
   - [ ] Return to Summary
   - [ ] Click Submit button

3. **Submission**
   - [ ] Click Submit - should show success alert
   - [ ] Check browser console for logged form data

### Tab Navigation Testing

1. **Forward Navigation**
   - [ ] Start at Tab 1 with empty form
   - [ ] Try clicking Tab 2 indicator - should not work
   - [ ] Fill Tab 1 and click Next
   - [ ] Should move to Tab 2
   - [ ] Tab 1 should show green checkmark

2. **Backward Navigation**
   - [ ] From any tab, click Previous button
   - [ ] Should go back one tab
   - [ ] Previous button should always work (except on Tab 1)
   - [ ] Click on completed tab indicators
   - [ ] Should jump to that tab

3. **Visual Indicators**
   - [ ] Current tab should have blue background
   - [ ] Completed tabs should have green checkmark
   - [ ] Uncompleted tabs should be gray
   - [ ] Progress line should connect tabs

### File Upload Testing

1. **Single File Upload**
   - [ ] Click "Choose file" button
   - [ ] Select a file
   - [ ] Verify loading state appears
   - [ ] Verify file appears in preview
   - [ ] Click remove (✕) button
   - [ ] Verify file is removed

2. **Multi-File Upload**
   - [ ] Upload multiple files one by one
   - [ ] Verify each file appears in list
   - [ ] Remove individual files
   - [ ] Upload different file types (.pdf, .doc, .png, .jpeg)

### Responsive Design Testing

1. **Desktop (>768px)**
   - [ ] Form fields in 2-column grid
   - [ ] Tab navigation shows all tabs in row
   - [ ] Buttons aligned properly

2. **Mobile (<768px)**
   - [ ] Form fields in single column
   - [ ] Tab navigation remains visible
   - [ ] Touch targets are large enough
   - [ ] File upload buttons are accessible

### Error Handling Testing

1. **Validation Errors**
   - [ ] Errors appear below fields in red
   - [ ] Errors clear when field is corrected
   - [ ] Multiple errors can show at once
   - [ ] Error messages are descriptive

2. **Edge Cases**
   - [ ] Switch purpose after filling fields
   - [ ] Verify previous purpose fields are cleared
   - [ ] Fill form, go back, change values
   - [ ] Verify Summary updates correctly

## Test Scenarios

### Scenario 1: Complete Overfly Application

1. Fill Application Information with valid data
2. Select "Overfly" purpose
3. Upload all required documents
4. Fill Ground Handling Confirmation text
5. Add optional additional information
6. Check agreement
7. Review summary
8. Submit form

### Scenario 2: Switch Purpose Mid-Form

1. Fill Application Information
2. Select "Cargo" purpose
3. Upload some cargo documents
4. Change purpose to "Business"
5. Verify only business fields show
6. Complete business requirements
7. Proceed to summary

### Scenario 3: Validation Failure Recovery

1. Fill Application Information
2. Try to proceed to Tab 2 without email
3. See validation errors
4. Fix errors one by one
5. Successfully proceed

### Scenario 4: Back and Forth Navigation

1. Complete Tab 1
2. Complete Tab 2
3. Go back to Tab 1
4. Modify a field
5. Navigate to Tab 3
6. Go back to Tab 2
7. Verify data persists

## Browser Compatibility

Test in the following browsers:

- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Chrome
- [ ] Mobile Safari

## Performance Checks

- [ ] Form loads quickly
- [ ] Tab switching is smooth
- [ ] File upload shows loading state
- [ ] No console errors
- [ ] Redux DevTools shows proper state updates

## Accessibility

- [ ] Tab navigation with keyboard
- [ ] Form fields have proper labels
- [ ] Error messages are associated with fields
- [ ] Focus indicators are visible

## Expected Console Output

On form submission, you should see:

```
Form data submitted
```

And an alert:

```
Form submitted successfully!
```

## Known Limitations

1. File uploads are simulated (no actual backend upload)
2. Form data is not persisted on page refresh
3. No backend API integration yet
4. No email sending functionality

## Bug Reporting Template

If you find a bug, report it with:

- **Steps to Reproduce**: List exact steps
- **Expected Behavior**: What should happen
- **Actual Behavior**: What actually happens
- **Browser/Device**: Which browser and device
- **Screenshots**: If applicable
- **Console Errors**: Any JavaScript errors

---

**Happy Testing! 🧪**
