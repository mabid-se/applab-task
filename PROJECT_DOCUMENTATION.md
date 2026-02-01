# Multi-Tab Form Application

A comprehensive React 19 form application built with TypeScript, Redux Toolkit, Next.js, and Tailwind CSS. Features a four-tab structure with enforced progression, conditional fields, and form validation.

## 🚀 Tech Stack

- **React 19** - Latest React version with enhanced performance
- **TypeScript** - Type-safe development
- **Next.js 16** - React framework with App Router
- **Redux Toolkit** - State management
- **Tailwind CSS** - Utility-first styling
- **Bun** - Fast JavaScript runtime and package manager

## ✨ Features

### Core Functionality

1. **Four-Tab Structure**
   - Tab 1: Application Information
   - Tab 2: Purpose and Documents
   - Tab 3: Additional Information
   - Tab 4: Summary (read-only)

2. **Tab Navigation Rules**
   - Next button disabled until all mandatory fields are completed
   - Previous button always enabled
   - Visual indicators for current, completed, and upcoming tabs
   - Can navigate back to previously completed tabs

3. **Conditional Field Logic**
   - Purpose dropdown triggers different field sets
   - Fields appear/hide based on purpose selection:
     - **Overfly**: Filed Route Plan, Operating Crew Profile, etc.
     - **Business**: Receiving Contact Reference
     - **Cargo**: Medical Fitness Document, Insurance Details, etc.
     - **Technical**: Accommodation Booking, Hotel Confirmation, etc.
     - **Medical**: Ground Handling Confirmation
     - **Training**: ATS Route, Circuit Landing Count, etc.

4. **Form Validation**
   - Real-time validation on field changes
   - Tab-level validation before progression
   - Email format validation
   - Number-only validation for mobile and PIN
   - Required field validation
   - Conditional field validation (only validates visible fields)

5. **File Upload**
   - Single and multi-file upload support
   - Loading states during upload
   - File preview with remove functionality
   - Simulated upload delay for UX

6. **Summary Tab**
   - Read-only display of all form data
   - Organized by sections
   - Only shows filled fields and visible conditional fields
   - File uploads displayed with file names

## 📁 Project Structure

```
applab-task/
├── app/
│   ├── _components/
│   │   ├── form/
│   │   │   ├── Checkbox.tsx          # Checkbox component
│   │   │   ├── Dropdown.tsx          # Dropdown component
│   │   │   ├── FileUpload.tsx        # File upload with preview
│   │   │   ├── FormTab.tsx           # Dynamic form tab renderer
│   │   │   ├── MultiTabForm.tsx      # Main form container
│   │   │   ├── SummaryTab.tsx        # Summary display tab
│   │   │   ├── TabNavigation.tsx     # Tab navigation component
│   │   │   ├── TextArea.tsx          # Textarea component
│   │   │   └── TextInput.tsx         # Text input component
│   │   └── ui/
│   │       ├── button.tsx
│   │       ├── form.tsx
│   │       └── label.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   └── providers.tsx                  # Redux Provider wrapper
├── lib/
│   ├── features/
│   │   └── formSlice.ts              # Redux slice for form state
│   ├── formConfig.ts                 # JSON-based form configuration
│   ├── hooks.ts                      # Typed Redux hooks
│   ├── store.ts                      # Redux store setup
│   ├── utils.ts
│   └── validation.ts                 # Form validation logic
└── package.json
```

## 🎨 Form Configuration (JSON-based)

The form is built from a JSON configuration in `lib/formConfig.ts`:

```typescript
{
  id: number,
  title: string,
  fields: [
    {
      name: string,
      label: string,
      type: 'text' | 'email' | 'dropdown' | 'file' | 'file-multi' | 'checkbox' | 'textarea',
      required: boolean,
      options?: string[],
      condition?: {
        field: string,
        values: string[]
      },
      validation?: {
        pattern: string,
        message: string
      }
    }
  ]
}
```

## 🔄 State Management

Redux Toolkit manages the entire form state:

- **Form Data**: All field values stored in normalized structure
- **Current Tab**: Active tab index
- **Completed Tabs**: Array of completed tab indices

### Actions:

- `updateField`: Update single field value
- `updateMultipleFields`: Update multiple fields at once
- `setCurrentTab`: Navigate to specific tab
- `markTabCompleted`: Mark tab as completed
- `resetForm`: Reset entire form to initial state

## 🎯 Validation System

Custom validation system without third-party libraries:

1. **Field-level validation**: Validates each field based on type and rules
2. **Tab-level validation**: Validates all visible fields before progression
3. **Conditional validation**: Only validates fields that meet their visibility conditions
4. **Pattern matching**: Uses RegEx for email and numeric validation

## 📱 Responsive Design

- Mobile-first approach with Tailwind CSS
- Responsive grid layouts (1 column on mobile, 2 on desktop)
- Touch-friendly file upload interface
- Optimized tab navigation for small screens

## 🛠️ Installation & Setup

1. **Install dependencies**:

   ```bash
   bun install
   ```

2. **Run development server**:

   ```bash
   bun run dev
   ```

3. **Build for production**:

   ```bash
   bun run build
   ```

4. **Start production server**:
   ```bash
   bun run start
   ```

## 🌐 Accessing the Application

- Development: http://localhost:3000
- Production: Deploy to Vercel or any Next.js hosting platform

## 📋 Form Fields Reference

### Application Information

- Name (text, required)
- Email Address (email, required, validated)
- City (text, required)
- Country (dropdown, required)
- Mobile Number (text, required, numbers only)
- Address (text, required)
- PIN (text, required, numbers only)

### Purpose and Documents

- Purpose (dropdown, required) - triggers conditional fields
- Dynamic fields based on purpose selection (see Features section)

### Additional Information

- Additional Details (textarea, optional)
- Additional Attachment (multi-file, optional)
- Agreement (checkbox, required)

### Summary

- Read-only display of all form data organized by sections

## 🎨 Design Features

- Clean, modern UI matching Figma design specifications
- Blue accent color (#3B82F6) for primary actions
- Gray scale for neutral elements
- Clear visual feedback for form states
- Loading indicators for file uploads
- Error messages in red
- Success indicators in green

## 🔒 Type Safety

- Full TypeScript implementation
- Typed Redux state and actions
- Type-safe form configuration
- Typed validation functions
- No runtime type errors

## 🚫 No Third-Party Form Libraries

As per requirements, the form is built without third-party form libraries:

- Custom validation logic
- Custom form components
- Custom state management with Redux
- No react-hook-form (installed but not used for form building)
- No formik, yup, or similar libraries

## 📝 Key Implementation Details

1. **Form Building**: Completely driven by JSON configuration
2. **Validation**: Custom validation system with pattern matching
3. **File Uploads**: Simulated with loading states (ready for backend integration)
4. **Conditional Logic**: Fields show/hide based on purpose selection
5. **Tab Progression**: Enforced by validation before moving forward
6. **Mobile Responsive**: Tailwind CSS breakpoints for all screen sizes

## 🔄 Future Enhancements

- Backend API integration for file uploads
- Form data persistence to database
- PDF generation from summary
- Email notifications on submission
- Form analytics and tracking
- Multi-language support
- Dark mode support

## 👤 Developer Notes

- Built following React 19 best practices
- Uses Next.js App Router (not Pages Router)
- Client components marked with 'use client'
- Server components used where possible
- TypeScript strict mode enabled
- ESLint configured for code quality

## 📄 License

This project is created as an assessment task.

---

**Built with ❤️ using React 19, TypeScript, and Next.js**
