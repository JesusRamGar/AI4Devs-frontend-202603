# LTI - Talent Tracking System | Frontend Documentation

## Project Overview

**LTI (Talent Tracking System)** is a full-stack recruitment platform for managing candidates, positions, interviews, and the hiring workflow. This is the **React frontend** part of the application.

**Domain**: Recruitment/HR Technology
**Purpose**: Web-based recruiter dashboard to manage job candidates, their qualifications (education, experience), CV uploads, and position tracking.
**Frontend Stack**: React 18, TypeScript, React Bootstrap, React Router, React DatePicker
**Backend Stack**: Express.js, TypeScript, Prisma ORM, PostgreSQL
**API Port**: 3010
**Frontend Dev Port**: 3000
**Version**: 0.0.0.001

## Directory Structure

"""
frontend/
├── public/                      # Static assets served by Create React App
│   ├── index.html              # HTML entry point (single-page app)
│   ├── manifest.json           # PWA manifest
│   ├── favicon.ico
│   ├── logo192.png
│   └── robots.txt
├── src/
│   ├── components/             # React components
│   │   ├── RecruiterDashboard.js    # Main landing page (home route)
│   │   ├── AddCandidateForm.js      # Form to create/add candidates
│   │   ├── Positions.tsx            # View and filter job positions
│   │   └── FileUploader.js          # CV file upload component
│   ├── services/               # API integration layer
│   │   └── candidateService.js      # Axios-based API calls for candidates
│   ├── assets/                 # Images and static content
│   │   └── lti-logo.png
│   ├── App.tsx                 # Main app wrapper with routing
│   ├── App.js                  # Backup/alternate app file (legacy)
│   ├── index.tsx               # React DOM entry point (renders to #root)
│   ├── index.css               # Global styles
│   ├── App.css                 # App component styles
│   ├── react-app-env.d.ts      # TypeScript definitions for CRA
│   └── reportWebVitals.ts      # Performance monitoring utility
├── package.json
├── tsconfig.json
└── README.md
"""

## Configuration Files

### package.json
- **React**: ^18.3.1 with React DOM
- **UI Framework**: React Bootstrap 2.10.2 (Bootstrap 5.3.3)
- **Icons**: react-bootstrap-icons 1.11.4
- **Routing**: react-router-dom 6.23.1
- **Date Picker**: react-datepicker 6.9.0
- **TypeScript**: ^4.9.5
- **Build Tool**: Create React App (react-scripts 5.0.1)
- **Testing**: Jest with @testing-library/react 13.4.0
- **Scripts**:
  - 
pm start - Development server (port 3000)
  - 
pm run build - Production build
  - 
pm test - Run Jest tests
  - 
pm run eject - Eject from CRA (one-way)

### tsconfig.json
- **Target**: ES5 (broad browser compatibility)
- **Strict Mode**: Enabled
- **JSX**: "react-jsx" (React 17+ new transform)
- **Module Resolution**: Node
- **Lib**: DOM, DOM.Iterable, ESNext
- **allowJs**: true (mixed JS/TS support)

### Public HTML Entry Point
- Standard Create React App structure
- Single entry point: <div id="root"></div>
- Supports PWA (manifest.json)
- Meta tags for viewport and theme color

## Routing Architecture

**Framework**: React Router DOM v6
**Pattern**: BrowserRouter with declarative Routes

### Routes (from App.js):

/ -> RecruiterDashboard (home/dashboard)
/add-candidate -> AddCandidateForm (create new candidate)
/positions -> Positions (view jobs)


## Component Architecture

### 1. RecruiterDashboard.js
**Type**: Page component (functional)
**Purpose**: Landing page and main navigation hub
**State**: None (stateless)
**Key Features**:
- Logo display (lti-logo.png)
- Two main navigation cards using React Bootstrap
- Links to "/add-candidate" and "/positions" routes
- Uses Bootstrap grid (Container, Row, Col)
- Shadow effects for visual hierarchy

**Styling**: Uses Bootstrap utility classes (mt-5, text-center, etc.)

### 2. AddCandidateForm.js
**Type**: Page component (functional)
**Purpose**: Comprehensive form to add new job candidates
**State**: Complex form state using single candidate object

Key State:
"""
const [candidate, setCandidate] = useState({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  address: '',
  educations: [],      // Array of education records
  workExperiences: [], // Array of work experience records
  cv: null             // File upload data
});
const [error, setError] = useState('');
const [successMessage, setSuccessMessage] = useState('');
"""

**Key Features**:
- **Personal Info Section**:
  - firstName, lastName (required, text)
  - email (required, email type)
  - phone (optional, tel type)
  - address (optional, text)
- **Dynamic Education Section**:
  - Add/remove buttons for multiple education entries
  - Fields: institution, title, startDate, endDate
  - Uses react-datepicker for date selection
  - Dates converted to ISO string format (YYYY-MM-DD) before API submission
- **Dynamic Work Experience Section**:
  - Add/remove buttons for multiple work entries
  - Fields: company, position, description, startDate, endDate
  - Same date handling as education
- **CV Upload**:
  - Uses FileUploader child component
  - Expects file metadata: {filePath, fileType}
- **Form Submission**:
  - POST to http://localhost:3010/candidates
  - Formats dates via .toISOString().slice(0, 10)
  - Handles status codes: 201 (success), 400 (validation), 500 (server error)
  - Shows success/error alerts after submission

**Styling**: React Bootstrap (Form, Button, Alert, InputGroup, Card, Row, Col)

### 3. Positions.tsx
**Type**: Page component (functional with TypeScript)
**Purpose**: Display and filter job positions
**State**: None (currently uses mock data only)

Type Definition:
"""
type Position = {
  title: string;
  manager: string;
  deadline: string;
  status: 'Abierto' | 'Contratado' | 'Cerrado' | 'Borrador';
};
"""

**Mock Data**:
- 3 hardcoded positions (Senior Backend Engineer, Junior Android Engineer, Product Manager)
- Status values: "Abierto" (Open), "Contratado" (Hired), "Borrador" (Draft), "Cerrado" (Closed)

**Key Features**:
- Search/filter controls (title, date, status, manager)
- Card-based layout (3 columns on md breakpoint)
- Badge styling for status (bg-warning, bg-success, bg-secondary)
- "Ver proceso" (View Process) and "Editar" (Edit) buttons (non-functional)
- Bootstrap grid and spacing utilities

**Styling**: React Bootstrap (Card, Container, Row, Col, Form, Button)

### 4. FileUploader.js
**Type**: Reusable component (functional)
**Purpose**: Upload CV files to backend
**State**:
"""
const [file, setFile] = useState(null);
const [fileName, setFileName] = useState('');
const [fileData, setFileData] = useState(null);
const [loading, setLoading] = useState(false);
"""

**Key Features**:
- File input with change handler
- Upload button with loading spinner (Bootstrap Spinner)
- POST to http://localhost:3010/upload
- Calls onUpload callback with returned file metadata
- Error handling and console logging
- Displays success message when upload completes

**Props**:
- onChange: Callback on file selection
- onUpload: Callback with file metadata after successful upload

**Styling**: React Bootstrap input and button components

## Services / API Integration

### candidateService.js
**Type**: Axios-based HTTP client module
**Location**: src/services/candidateService.js
**API Base**: http://localhost:3010

**Exported Functions**:
1. **uploadCV(file: File)** - POST /upload
   - Takes File object, returns {filePath, fileType}
   - Multipart form-data encoding
   - Throws on error

2. **sendCandidateData(candidateData: Object)** - POST /candidates
   - Sends full candidate profile
   - Throws on error

**Note**: The FileUploader component also implements its own fetch-based upload (not using this service), showing some code duplication.

## Data Models & Key Entities

### Frontend Candidate Object
"""
{
  firstName: string,
  lastName: string,
  email: string,
  phone?: string,
  address?: string,
  educations: Array<{
    institution: string,
    title: string,
    startDate: Date,
    endDate?: Date
  }>,
  workExperiences: Array<{
    company: string,
    position: string,
    description?: string,
    startDate: Date,
    endDate?: Date
  }>,
  cv: {
    filePath: string,
    fileType: string
  }?
}
"""

### Backend Data Models (via Prisma)
- **Candidate**: firstName, lastName, email (unique), phone, address
- **Education**: institution, title, startDate, endDate, candidateId (FK)
- **WorkExperience**: company, position, description, startDate, endDate, candidateId (FK)
- **Resume**: filePath, fileType, uploadDate, candidateId (FK)
- **Position**: title, description, status, location, jobDescription, requirements, salary range, deadline, etc.
- **Company**, **Employee**, **Interview**, **InterviewType**, **InterviewFlow**, **InterviewStep**, **Application**: Supporting models for recruitment workflow

## Styling & UI Framework

### Bootstrap Integration
- **Version**: Bootstrap 5.3.3 (via bootstrap npm package)
- **Import**: import 'bootstrap/dist/css/bootstrap.min.css' in App.js
- **React Bootstrap**: react-bootstrap 2.10.2 components (Button, Card, Form, etc.)
- **Icons**: react-bootstrap-icons 1.11.4 (Trash icon used in form)

### Custom CSS Files
- **App.css**: Minimal (unused CRA boilerplate - logo spin animation, dark header styles)
- **index.css**: Global font stack and code element styling

### CSS Classes Used
- Bootstrap utilities: mt-5, mb-4, text-center, shadow, p-4, form-control, shadow-sm, btn-block, btn-sm, mt-2, mt-3, mt-4, d-flex, justify-content-between, bg-warning, bg-success, bg-secondary, text-white
- Custom: Minimal (mostly Bootstrap-based styling)

## Code Patterns & Conventions

### Naming Conventions
- **Components**: PascalCase (RecruiterDashboard, AddCandidateForm, FileUploader, Positions)
- **Functions**: camelCase (handleInputChange, handleDateChange, handleAddSection, handleRemoveSection, handleCVUpload, handleSubmit, handleFileChange, handleFileUpload)
- **Event handlers**: handle<Action> prefix (handleInputChange, handleSubmit)
- **State variables**: camelCase

### State Management Pattern
- **Local State Only**: No Redux, Context, or other state management library
- **useState Hook**: All component state managed via React hooks
- **Compound State**: Form data uses single nested object state (not separate state variables per field)
- **Error/Success Messages**: Separate state variables for user feedback

### Form Handling Pattern
1. **Array State for Dynamic Sections**: educations and workExperiences are arrays
2. **Helper Functions for Array Mutations**:
   - handleAddSection(section): Push new item to array
   - handleRemoveSection(index, section): Remove item by index
   - handleInputChange(e, index, section): Update array item field
   - handleDateChange(date, index, section, field): Update date field in array
3. **Date Format Conversion**: .toISOString().slice(0, 10) for YYYY-MM-DD format before submission
4. **Status Codes**: Explicit handling of 201, 400, 500 HTTP responses

### Component Structure
- **Functional Components**: All components use functional component pattern with hooks
- **Props Pattern**: Child components receive callbacks (onChange, onUpload)
- **Bootstrap Components**: Heavy reliance on react-bootstrap (Container, Row, Col, Card, Form, Button, Alert, InputGroup, FormControl, Spinner)

### File Organization
- **Flat Structure**: Components, services, and assets are flat directories (no further subdivision)
- **No Pages/Views Directory**: Routes directly import components
- **Colocation**: CSS files next to their components (App.css with App.js)

## API Endpoints Called

From Frontend:
1. **POST /candidates** - Submit new candidate (AddCandidateForm)
2. **POST /upload** - Upload CV file (FileUploader)

Expected Backend Endpoints (inferred):
- GET /candidates/:id - Fetch candidate by ID
- GET /positions - List all positions
- Other position management endpoints

## Technical Decisions & Constraints

### Non-Obvious Technical Decisions

1. **Mixed JS/TS Codebase**:
   - App.js (JS) is the actual entry point routing logic
   - App.tsx (TS) is an unused stub from CRA
   - Some components are .js, others are .tsx (inconsistent)
   - This suggests migration to TypeScript is in progress but incomplete

2. **Dual Service Patterns**:
   - candidateService.js uses axios (but axios not in package.json!)
   - FileUploader uses native fetch API
   - Code duplication: both handle file upload but with different approaches
   - **ISSUE**: axios imported but not declared in dependencies - module not found at runtime

3. **Form State as Single Object**:
   - Not ideal for scale (future refactoring could use useReducer)
   - Works for current form complexity but verbose event handlers

4. **Hardcoded Backend URL**:
   - http://localhost:3010 hardcoded in fetch/axios calls
   - No environment variable configuration (no .env usage despite dotenv in dependencies)
   - Breaks in production without code changes

5. **No Error Boundaries**:
   - Async errors not handled at component tree level
   - Only try-catch in form submission

6. **Bootstrap Date Formatting**:
   - Date objects from react-datepicker stored in state as JS Date
   - Converted to ISO string only at submission
   - Potential timezone issues if dates persist in state across form interactions

7. **No Form Validation Library**:
   - Only HTML5 validation (required attribute)
   - No custom field-level validation
   - Backend validation is source of truth

### Known Constraints

1. **No Environment Configuration**:
   - API base URL hardcoded
   - dotenv imported but not used
   - Would need code changes to deploy to different server

2. **No State Persistence**:
   - Form data lost on page refresh (no localStorage)
   - No back/forward browser history handling

3. **Limited Error Information**:
   - Generic error messages to user
   - Some console.error calls but no logging system

4. **Mock Data Only on Positions Page**:
   - Positions.tsx doesn't connect to backend
   - No actual position data loading or API integration
   - Filter controls non-functional

5. **No Loading States for API Calls**:
   - AddCandidateForm shows no loading spinner during submission
   - User has no feedback during network request

6. **File Upload Limitations**:
   - No file type validation on frontend
   - No file size limits enforced
   - Backend must validate

## Testing Setup

### Test Configuration
- **Test Runner**: Jest (configured in package.json)
- **React Testing Library**: @testing-library/react 13.4.0
- **Test Script**: npm test
- **Test File Pattern**: Inferred as *.test.js/ts (Create React App default)

### Current Status
- No test files found in frontend/src
- Backend has test files (candidateService.test.ts, positionService.test.ts, etc.)
- Frontend testing infrastructure present but unused

## Environment & Dependencies

### Key Dependencies
- react: ^18.3.1
- react-dom: ^18.3.1
- react-router-dom: ^6.23.1
- react-bootstrap: ^2.10.2
- bootstrap: ^5.3.3
- react-bootstrap-icons: ^1.11.4
- react-datepicker: ^6.9.0
- typescript: ^4.9.5
- react-scripts: 5.0.1
- @testing-library/react: ^13.4.0

### Missing/Inconsistent Dependencies
- **axios**: Used in candidateService.js but not declared in package.json
- **dotenv**: Imported in entry but not actually used for configuration

### Environment Variables (Unused)
- dotenv package present but not integrated
- Backend uses .env file for database connection
- Frontend has no .env file or environment setup

## Known Issues

1. **Module Not Found**: axios imported but not in dependencies - runtime error
2. **Unused App.tsx**: Stub TypeScript file that's not used (App.js is the real entry point)
3. **Non-functional Positions Page**: No backend integration, mock data only
4. **No Loading/Error UX**: AddCandidateForm submission has no loading indicator
5. **Hardcoded API URLs**: Must change code to deploy to different server
6. **Duplicate File Upload Logic**: candidateService.js and FileUploader.js both implement upload differently
7. **No TypeScript for Services**: Services remain in JavaScript despite TS being the standard
8. **Bootstrap Grid Spacing**: Some cols use md={6} which could be responsive improvements

## Recent Activity

- **Git Status**: Single commit (Initial commit afd1f7d)
- **Version**: 0.0.0.001
- **Last Modified**: June 14, 2024, 01:01

## Quick Start (Development)

"""
# Install dependencies
npm install

# Start dev server (http://localhost:3000)
npm start

# Build for production
npm run build

# Run tests (if added)
npm test
"""

## Key Files by Purpose

| Purpose | File |
|---------|------|
| Main routing/entry | App.js |
| Component exports | index.tsx |
| Service/API calls | services/candidateService.js |
| Candidate form | components/AddCandidateForm.js |
| File upload | components/FileUploader.js |
| Positions page | components/Positions.tsx |
| Dashboard/nav | components/RecruiterDashboard.js |
| Build config | tsconfig.json, package.json |
| Styles | src/App.css, src/index.css |

## Recommendations for Future Development

1. **Fix axios dependency**: Add axios to package.json or refactor to use fetch API throughout
2. **Implement .env configuration**: Use dotenv for API base URL and environment-specific settings
3. **Add TypeScript throughout**: Convert all .js files to .tsx for type safety
4. **Implement Positions backend**: Connect Positions page to actual position data
5. **Add form validation library**: Consider react-hook-form + zod for robust validation
6. **Error boundaries**: Implement React Error Boundary for better error handling
7. **Add loading states**: Show spinners during async operations
8. **Add tests**: Create test files for components and services
9. **Refactor form state**: Use useReducer or a form library for complex forms
10. **Implement localStorage**: Persist form state to prevent data loss on refresh