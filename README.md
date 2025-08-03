# Project Documentation: Healthlink App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## 1. Set Up Instructions

Frontend:

* Clone the repository or copy the code files.

* Navigate to the frontend root:

    ### `cd healthlink-app`

* Install dependencies:

    ### `npm install`

* Run the React application:

    ### `npm start`

Backend (Optional - for API serving):

* Navigate to the server folder (where the server.js file is located).

* Run:

    ### `node server.js`

* Ensure doctors.json data is statically served or pulled into the frontend.

##  2. Testing Instructions

* All routes work:

    * / → Doctor list
    * /doctor/:id → Doctor profile
    * /doctor/:id/book → Booking form

* Confirm booking form accepts name, email, datetime and shows success message.

* Confirm static doctor data is loading from either JSON or API.

## 3. Functionality Added

* Doctor Search by name/specialization.

* Profile Page with details, availability, schedule.

* Appointment Booking Form.

* Confirmation upon successful form submission.

* Responsive card-based UI layout.

* Styled using styled-components.

## 4. API Requests & Responses

* GET /api/doctors

    * Response:

    ```
    [
        {
            "id": 1,
            "name": "Dr. Sarah Lee",
            "specialization": "Cardiologist",
            "image": "/images/doctor_woman.jpg",
            "availability": "Available Today",
            "schedule": ["2025-08-01T09:00", "2025-08-01T11:00"]
        }
    ]

    ```

* GET /api/doctors/:id

    * Response:

    ```
    {
        "id": 2,
        "name": "Dr. Mark Smith",
        "specialization": "Dermatologist",
        "image": "/images/doctor_man.jpg",
        "availability": "Fully Booked",
        "schedule": ["2025-08-02T09:30", "2025-08-02T14:00"]
    }
    ```
## 5. Resources

* JSON Data: public/data/doctors.json

* Doctor Images: Stored in /public/images/ Used in the JSON as:

    * /images/doctor_man.jpg
    * /images/doctor_woman.jpg

##  6. Algorithm

The main logic flow includes:

* Filtering doctors using:
    ```
    doctors.filter(doc => doc.name.includes(search) || doc.specialization.includes(search))
    ```
* Routing logic using React Router DOM.

* Form validation using basic checks:
    ```
    if (!name || !email || !datetime) alert('Please fill in all fields');
    ```

## 7. Technical Approach

* Modular folder structure.

* Reusable styled-components.

* React Router for navigation.

* State managed via this.state in class components.

* Clean and semantic JSX structure.

## 8. Tools/Libraries Used

React, React Router DOM, Styled-Components, Bootstrap (via classes), Node.js for API mock server, JSON for static doctor data


## 9. Improvements (If More Time Were Given)

* Store appointment submissions in localStorage or backend.

* Add form field validations (email format, time conflict).

* Integrate a real database (e.g., MongoDB).

* Replace window.location with useParams and useNavigate.

* Convert to functional components with hooks.

* Add pagination or infinite scroll for large doctor lists.

* Add doctor profile editing (admin interface).

* Show confirmation via modal instead of replacing the form.

## 10. Challenges Faced & Improvised

| Challenge                            | Solution                                                                |
| ------------------------------------ | ----------------------------------------------------------------------- |
| Managing state with class components | Used concise syntax and minimal state logic                             |
| Navigating without `useParams`       | Used `window.location.pathname.split()` to extract dynamic route params |
| Keeping layout responsive            | Combined Bootstrap columns with custom flex containers                  |
| Data availability in different pages | Centralized all doctor data in a static JSON for simplicity             |
| Preventing empty form submission     | Used simple `if (!field)` checks before submission                      |
