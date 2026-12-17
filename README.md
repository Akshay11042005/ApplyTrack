## Application Architecture

ApplyTrack follows a client-server architecture using the MERN stack.

```text
React Frontend
      |
      | Axios HTTP Requests
      |
Express.js REST API
      |
      | Mongoose
      |
MongoDB Atlas
```

### Main Backend Components

- **Routes:** Define application API endpoints.
- **Controllers:** Handle application-related operations.
- **Models:** Define the MongoDB application schema.
- **Middleware:** Handle errors and API responses.
- **Database Configuration:** Establish the MongoDB Atlas connection.

### Frontend Components

- Dashboard statistics
- Application management form
- Applications table
- Search and status filters
- Edit and delete functionality

## Screenshots and Demonstration

Screenshots of the application are available in the `screenshots/` directory.

| Screenshot | Description |
|---|---|
| `dashboard.png` | Main dashboard and statistics |
| `applications.png` | Job applications table |
| `add-application.png` | Add application form |
| `edit-application.png` | Edit application form |

## AI Development Experience – Code0

Code0 VS Code Extension was used as an AI-assisted development tool during the ApplyTrack project.

The following activities document the actual Code0 assistance, independent verification, and outcomes.

### Code0 Development Activities

| No. | Development task | Code0 contribution | Independent verification |
|---|---|---|---|
| 1 | Express.js API review | To be documented from actual Code0 usage | Compare routes with controller functions |
| 2 | React component review | To be documented from actual Code0 usage | Test dashboard and frontend workflows |
| 3 | MongoDB integration review | To be documented from actual Code0 usage | Verify database connection and persistence |
| 4 | API error handling review | To be documented from actual Code0 usage | Test validation and error responses |
| 5 | Code quality and testing review | To be documented from actual Code0 usage | Run the application and test its features |

**Note:** The Code0 contributions, prompts, results, and verification evidence will be updated after completing each activity. Only activities actually performed using Code0 will be included in the final submission.

## Testing

The following application workflows are included in the testing checklist:

- Creating job applications.
- Viewing saved applications.
- Editing application information.
- Updating application statuses.
- Searching and filtering applications.
- Deleting applications.
- Checking persistence after refreshing the page.

Known limitations and test results will be documented after final testing.


## Application Screenshots

### 1. Dashboard
![ApplyTrack Dashboard](dashboard.png)

### 2. Applications List
![Applications List](applications.png)

### 3. Add Application
![Add Application](add-application.png)

### 4. Edit Application
![Edit Application](edit-application.png)
