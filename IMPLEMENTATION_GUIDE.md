# 📚 Implementation Explanation - Multi-Tab Form

## Overview: How It All Works Together

This form application follows a **simple architecture**:

1. **Configuration (JSON)** → Defines what the form looks like
2. **State Management (Redux)** → Stores form data
3. **Validation (Custom)** → Checks if data is valid
4. **Components** → Displays the form to users

---

## 🗂️ File Structure & Purpose

```
lib/
├── formConfig.ts       ← JSON: What fields to show
├── features/
│   └── formSlice.ts    ← Redux: Where data is stored
├── validation.ts       ← Custom: How to validate data
├── store.ts            ← Redux: Connect everything
└── hooks.ts            ← TypeScript: Type-safe hooks
```

---

## 1️⃣ formConfig.ts - The Blueprint

### **Purpose**: Define the entire form using JSON

**Think of it as**: A recipe that tells React what ingredients (fields) you need and how to prepare them (validation).

### How It Works:

```typescript
// 1. Define what a field looks like
interface FormField {
  name: string; // ID for Redux storage
  label: string; // Display text for user
  type: string; // text, email, dropdown, file, etc.
  required: boolean; // Must fill before proceeding?
  condition?: {
    // When to show this field?
    field: "purpose";
    values: ["Overfly"]; // Show only if purpose = Overfly
  };
}

// 2. Group fields into tabs
interface FormTab {
  id: number; // Tab index (0-3)
  title: string; // Tab name
  fields: FormField[]; // All fields in this tab
}
```

### Real Example:

```typescript
{
  name: "emailAddress",
  label: "Email address",
  type: "email",
  required: true,
  validation: {
    pattern: "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$",  // Regex for email
    message: "Please enter a valid email address"
  }
}
```

**What happens**:

1. Component reads this
2. Renders email input
3. Validates with regex when user clicks Next
4. Shows error message if invalid

### The Conditional Magic:

```typescript
{
  name: "filedRoutePlan",
  label: "Filed Route Plan",
  type: "file-multi",
  required: true,
  condition: {
    field: "purpose",      // Check the "purpose" field
    values: ["Overfly"]    // Show only if purpose = "Overfly"
  }
}
```

**Flow**:

1. User selects Purpose dropdown
2. If they choose "Overfly" → This field appears
3. If they choose "Cargo" → This field hides
4. Validation only runs on visible fields

---

## 2️⃣ formSlice.ts - The Data Storage

### **Purpose**: Store all form data in Redux

**Think of it as**: A big JavaScript object that holds all your answers. When you type in a field, it updates this object.

### The State Structure:

```typescript
{
  data: {
    name: "",           // What user typed
    email: "",
    purpose: "",
    // ... all other fields
  },
  currentTab: 0,        // Which tab user is on (0-3)
  completedTabs: []     // Which tabs are finished [0, 1]
}
```

### The Actions (What You Can Do):

#### 1. **updateField** - Change one field

```typescript
// User types "John" in name field
dispatch(updateField({
  field: "name",
  value: "John"
}))

// Redux state becomes:
{ data: { name: "John", ... } }
```

#### 2. **setCurrentTab** - Change active tab

```typescript
// User clicks Next, move to tab 1
dispatch(setCurrentTab(1))

// Redux state becomes:
{ currentTab: 1, ... }
```

#### 3. **markTabCompleted** - Mark tab as done

```typescript
// User finishes tab 0
dispatch(markTabCompleted(0))

// Redux state becomes:
{ completedTabs: [0], ... }
```

### Why Redux?

- ✅ **Requirement**: "Store form data in Redux"
- ✅ **Centralized**: All data in one place
- ✅ **Persistent**: Data doesn't disappear when switching tabs
- ✅ **Accessible**: Any component can read/write

---

## 3️⃣ validation.ts - The Gatekeeper

### **Purpose**: Check if data is correct before moving forward

**Think of it as**: A security guard that checks your ID before letting you through.

### Three Key Functions:

#### 1. **isFieldVisible** - Should we show this field?

```typescript
// Field config
{
  name: "filedRoutePlan",
  condition: { field: "purpose", values: ["Overfly"] }
}

// Check visibility
isFieldVisible(field, formData)

// Logic:
if (formData.purpose === "Overfly") {
  return true  // Show field
} else {
  return false // Hide field
}
```

#### 2. **validateField** - Is this field's value valid?

```typescript
// Email field validation
const error = validateField(
  {
    name: "email",
    required: true,
    validation: {
      pattern: "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$",
    },
  },
  "invalid-email", // User's input
  formData,
);

// Returns: "Please enter a valid email address"
```

**Validation Steps**:

1. ✅ Is field visible? (skip if hidden)
2. ✅ Is field required and empty?
3. ✅ Does value match regex pattern?

#### 3. **validateTab** - Are all fields in tab valid?

```typescript
// User clicks Next on Tab 1
const errors = validateTab(tab1Fields, formData)

// Returns object:
{
  "name": "Name is required",
  "email": "Email is invalid"
}

// If empty object {} → All valid, proceed
// If has keys → Show errors, block progression
```

### Why Custom Validation?

- ✅ **Requirement**: "Do not use third-party dependencies for validation"
- ✅ **Simple**: Just if/else statements and regex
- ✅ **Flexible**: Full control over error messages
- ✅ **No dependencies**: No Zod, Yup, or react-hook-form

---

## 🔄 The Complete Flow

### Scenario: User Fills Tab 1 (Application Information)

```
┌─────────────────────────────────────────────────────┐
│ 1. User opens app                                   │
│    → Redux: currentTab = 0                          │
│    → FormTab component renders Tab 1 fields         │
└─────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────┐
│ 2. User types "John" in Name field                  │
│    → Component calls: onChange("John")              │
│    → Dispatches: updateField({ field: "name",      │
│                               value: "John" })       │
│    → Redux state updates: data.name = "John"        │
└─────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────┐
│ 3. User types "invalid" in Email field              │
│    → Redux: data.emailAddress = "invalid"           │
└─────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────┐
│ 4. User clicks "Next" button                        │
│    → FormTab calls: validateTab(tab0Fields, data)   │
│    → Validation checks each field:                  │
│      ✅ name: "John" - Valid                        │
│      ❌ emailAddress: "invalid" - FAIL (regex)      │
│    → Returns: { emailAddress: "Invalid email" }     │
│    → Component sets: errors state                   │
│    → Shows red error under email field              │
│    → Blocks navigation to Tab 2                     │
└─────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────┐
│ 5. User fixes email to "john@test.com"              │
│    → Redux: data.emailAddress = "john@test.com"     │
│    → Error clears automatically                     │
└─────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────┐
│ 6. User clicks "Next" again                         │
│    → Validation runs again                          │
│    → All fields pass ✅                             │
│    → Dispatch: markTabCompleted(0)                  │
│    → Dispatch: setCurrentTab(1)                     │
│    → Redux: completedTabs = [0], currentTab = 1     │
│    → User moves to Tab 2                            │
└─────────────────────────────────────────────────────┘
```

### Scenario: Conditional Fields (Tab 2)

```
┌─────────────────────────────────────────────────────┐
│ 1. User on Tab 2                                    │
│    → Only Purpose dropdown visible                  │
└─────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────┐
│ 2. User selects "Overfly" from Purpose dropdown     │
│    → Dispatch: updateField({ field: "purpose",     │
│                             value: "Overfly" })      │
│    → Redux: data.purpose = "Overfly"                │
└─────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────┐
│ 3. Component re-renders                             │
│    → Loops through all Tab 2 fields                 │
│    → For each field, calls: isFieldVisible(field)   │
│                                                      │
│    Field: "filedRoutePlan"                          │
│    Condition: { field: "purpose",                   │
│                 values: ["Overfly"] }                │
│    Check: data.purpose === "Overfly" ✅             │
│    Result: Show this field                          │
│                                                      │
│    Field: "receivingContactReferenceBusiness"       │
│    Condition: { field: "purpose",                   │
│                 values: ["Business"] }               │
│    Check: data.purpose === "Business" ❌            │
│    Result: Hide this field                          │
└─────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────┐
│ 4. User sees 8 Overfly-specific fields              │
│    → Filed Route Plan, Operating Crew Profile, etc. │
│    → All Business/Cargo/Technical fields hidden     │
└─────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────┐
│ 5. User changes purpose to "Cargo"                  │
│    → Redux: data.purpose = "Cargo"                  │
│    → Re-render: Overfly fields hide ❌              │
│    → Cargo fields show ✅                           │
│    → User sees 17 different Cargo fields            │
└─────────────────────────────────────────────────────┘
```

---

## 🎯 Key Concepts to Explain

### 1. **JSON-Driven Form**

Instead of writing 50+ input components manually:

```typescript
// ❌ BAD: Hardcoded
<input name="name" />
<input name="email" type="email" />
<input name="city" />
// ... 50 more fields

// ✅ GOOD: JSON-driven
formConfig.fields.map(field => (
  <DynamicField field={field} />
))
```

**Benefit**: Add new fields by just editing JSON, no code changes!

### 2. **Conditional Rendering**

Same component, different fields based on dropdown:

```typescript
// One dropdown changes entire form
<Dropdown
  name="purpose"
  options={["Overfly", "Business", "Cargo"]}
/>

// Renders different fields automatically
{fields.map(field =>
  isFieldVisible(field, formData) && <Field {...field} />
)}
```

### 3. **Custom Validation**

No libraries needed, just JavaScript:

```typescript
// Required check
if (!value) return "Field is required";

// Email check
if (!/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(value)) {
  return "Invalid email";
}

// Numbers only check
if (!/^[0-9]+$/.test(value)) {
  return "Numbers only";
}
```

### 4. **Redux for State**

All data in one place:

```typescript
// Component A updates name
dispatch(updateField({ field: "name", value: "John" }));

// Component B can read it
const name = useAppSelector((state) => state.form.data.name);
// Returns: "John"

// Summary tab can display everything
const allData = useAppSelector((state) => state.form.data);
```

---

## 🚀 Why This Architecture?

1. **Scalable**: Add 100 more fields? Just update JSON
2. **Maintainable**: All logic in 3 files (config, slice, validation)
3. **Reusable**: Same components work for any field type
4. **Type-Safe**: TypeScript catches errors before runtime
5. **No Dependencies**: Follows requirements exactly

---

## 💡 Quick Reference

### **Add a New Field**

Edit: `formConfig.ts`

```typescript
{
  name: "newField",
  label: "New Field",
  type: "text",
  required: true
}
```

### **Make Field Conditional**

Add condition:

```typescript
{
  name: "conditionalField",
  condition: { field: "purpose", values: ["Overfly"] }
}
```

### **Add Validation**

Add pattern:

```typescript
{
  validation: {
    pattern: "^[A-Z]{3}$",  // 3 uppercase letters
    message: "Must be 3 capital letters"
  }
}
```

### **Read Form Data in Component**

```typescript
const formData = useAppSelector((state) => state.form.data);
const name = formData.name; // Get specific field
```

### **Update Form Data**

```typescript
dispatch(
  updateField({
    field: "name",
    value: "New Value",
  }),
);
```

---

**That's the complete implementation! Simple, clean, and easy to explain.** ✨
