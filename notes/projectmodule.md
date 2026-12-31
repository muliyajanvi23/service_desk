1\. Admin

\- Manage Receptionist

\- Manage Technician

\- Manage Customers

\- Manage Services

\- Manage Spare Parts

\- View Reports

\- Dashboard Management









2\. Receptionist

\- Customer Registration

\- Mobile Registration

\- Create Repair Request

\- Assign Technician

\- Check Repair Status

\- Generate Invoice

\- Receive Payment









3\. Technician

\- View Assigned Repairs

\- Check Mobile Problems

\- Update Repair Status

\- Add Repair Notes

\- Add Used Spare Parts

\- Update Repair Cost

\- Mark Repair Completed









4\. Customer

\- Customer Registration/Login

\- View Profile

\- Submit Repair Request

\- Track Repair Status

\- View Repair History

\- View Invoice

\- Payment Details



==========================================================================================================

=> Project Modules



No.	Module Name	            Description



1	Authentication		Login, Registration, Logout

2	Admin Dashboard		Total customers, repairs, staff

3	User Management		Admin, Receptionist, Technician

4	Customer Management	Add, Edit, Delete, View

5	Mobile Management	Brand, Model, IMEI, Device

6	Repair Management	Create and manage repair jobs

7	Technician Management	Assign and manage technicians

8	Service Management	Display repair services

9	Spare Parts Management	Manage parts and stock

10	Repair Tracking		Track repair progress

11	Payment Management	Payment and transaction

12	Invoice Management	Generate customer invoice

13	Feedback Management	Customer ratings and reviews

14	Reports			Daily, Monthly, Yearly reports



===================================================================================================================

MongoDB Database Collections



Collection	               Fields



users	              name, email, password, role

customers	      name, phone, address

technicians	      name, phone, specialization

mobiles	              customerId, brand, model, imei

repairs	              customerId, mobileId, technicianId, problem, status

services	      serviceName, description, price

spareparts	      partName, quantity, price

repairparts	      repairId, partId, quantity

payments	      repairId, amount, paymentMethod

invoices	      repairId, invoiceNumber, total

feedbacks	      customerId, repairId, rating, comment



=====================================================================================================================



1\. User Collection

\[

&#x20; {

&#x20;   "name": "Admin",

&#x20;   "email": "admin@gmail.com",

&#x20;   "password": "Admin@123",

&#x20;   "role": "admin"

&#x20; },

&#x20; {

&#x20;   "name": "Rahul Patel",

&#x20;   "email": "rahul@gmail.com",

&#x20;   "password": "Rahul@123",

&#x20;   "role": "receptionist"

&#x20; },

&#x20; {

&#x20;   "name": "Amit Shah",

&#x20;   "email": "amit@gmail.com",

&#x20;   "password": "Amit@123",

&#x20;   "role": "technician"

&#x20; },

&#x20; {

&#x20;   "name": "Raj Patel",

&#x20;   "email": "raj@gmail.com",

&#x20;   "password": "Raj@123",

&#x20;   "role": "customer"

&#x20; },

&#x20; {

&#x20;   "name": "Priya Shah",

&#x20;   "email": "priya@gmail.com",

&#x20;   "password": "Priya@123",

&#x20;   "role": "customer"

&#x20; }

]

2\. Customer Collection

\[

&#x20; {

&#x20;   "name": "Raj Patel",

&#x20;   "phone": "9876543210",

&#x20;   "email": "raj@gmail.com",

&#x20;   "address": "Mundra, Gujarat"

&#x20; },

&#x20; {

&#x20;   "name": "Priya Shah",

&#x20;   "phone": "9876543211",

&#x20;   "email": "priya@gmail.com",

&#x20;   "address": "Bhuj, Gujarat"

&#x20; },

&#x20; {

&#x20;   "name": "Meet Joshi",

&#x20;   "phone": "9876543212",

&#x20;   "email": "meet@gmail.com",

&#x20;   "address": "Gandhidham, Gujarat"

&#x20; }

]



3\. Technician Collection

\[

&#x20; {

&#x20;   "name": "Amit Shah",

&#x20;   "phone": "9876543214",

&#x20;   "specialization": "Display Repair",

&#x20;   "experience": 3

&#x20; },

&#x20; {

&#x20;   "name": "Ravi Patel",

&#x20;   "phone": "9876543215",

&#x20;   "specialization": "Battery Repair",

&#x20;   "experience": 2

&#x20; },

&#x20; {

&#x20;   "name": "Karan Joshi",

&#x20;   "phone": "9876543216",

&#x20;   "specialization": "Software Repair",

&#x20;   "experience": 4

&#x20; }

]

4\. Mobile Collection

\[

&#x20; {

&#x20;   "customerId": "CUSTOMER\_ID\_1",

&#x20;   "brand": "Samsung",

&#x20;   "model": "Galaxy A15",

&#x20;   "imei": "123456789012345"

&#x20; },

&#x20; {

&#x20;   "customerId": "CUSTOMER\_ID\_2",

&#x20;   "brand": "Apple",

&#x20;   "model": "iPhone 13",

&#x20;   "imei": "234567890123456"

&#x20; },

&#x20; {

&#x20;   "customerId": "CUSTOMER\_ID\_3",

&#x20;   "brand": "Vivo",

&#x20;   "model": "V29",

&#x20;   "imei": "345678901234567"

&#x20; }

]

5\. Repair Collection

\[

&#x20; {

&#x20;   "customerId": "CUSTOMER\_ID\_1",

&#x20;   "mobileId": "MOBILE\_ID\_1",

&#x20;   "technicianId": "TECHNICIAN\_ID\_1",

&#x20;   "problem": "Display Broken",

&#x20;   "status": "Pending"

&#x20; },

&#x20; {

&#x20;   "customerId": "CUSTOMER\_ID\_2",

&#x20;   "mobileId": "MOBILE\_ID\_2",

&#x20;   "technicianId": "TECHNICIAN\_ID\_2",

&#x20;   "problem": "Battery Draining",

&#x20;   "status": "In Progress"

&#x20; },

&#x20; {

&#x20;   "customerId": "CUSTOMER\_ID\_3",

&#x20;   "mobileId": "MOBILE\_ID\_3",

&#x20;   "technicianId": "TECHNICIAN\_ID\_3",

&#x20;   "problem": "Software Problem",

&#x20;   "status": "Completed"

&#x20; }

]



6\. Category Collection

\[

&#x20; {

&#x20;   "categoryName": "Display Repair",

&#x20;   "description": "Mobile screen replacement"

&#x20; },

&#x20; {

&#x20;   "categoryName": "Battery Repair",

&#x20;   "description": "Mobile battery replacement"

&#x20; },

&#x20; {

&#x20;   "categoryName": "Software Repair",

&#x20;   "description": "Software update and troubleshooting"

&#x20; },

&#x20; {

&#x20;   "categoryName": "Charging Repair",

&#x20;   "description": "Charging port repairing"

&#x20; },

&#x20; {

&#x20;   "categoryName": "Speaker Repair",

&#x20;   "description": "Mobile speaker repairing"

&#x20; }

]

7\. Service Collection

\[

&#x20; {

&#x20;   "serviceName": "Display Replacement",

&#x20;   "description": "Mobile screen replacement",

&#x20;   "price": 2500

&#x20; },

&#x20; {

&#x20;   "serviceName": "Battery Replacement",

&#x20;   "description": "Mobile battery replacement",

&#x20;   "price": 1200

&#x20; },

&#x20; {

&#x20;   "serviceName": "Software Update",

&#x20;   "description": "Mobile software update",

&#x20;   "price": 500

&#x20; },

&#x20; {

&#x20;   "serviceName": "Charging Port Repair",

&#x20;   "description": "Charging port repairing",

&#x20;   "price": 800

&#x20; }

]

8\. SparePart Collection

\[

&#x20; {

&#x20;   "partName": "Samsung Display",

&#x20;   "quantity": 10,

&#x20;   "price": 1800

&#x20; },

&#x20; {

&#x20;   "partName": "iPhone Battery",

&#x20;   "quantity": 5,

&#x20;   "price": 2500

&#x20; },

&#x20; {

&#x20;   "partName": "Charging Port",

&#x20;   "quantity": 15,

&#x20;   "price": 300

&#x20; },

&#x20; {

&#x20;   "partName": "Mobile Speaker",

&#x20;   "quantity": 8,

&#x20;   "price": 500

&#x20; }

]



9\. RepairPart Collection

\[

&#x20; {

&#x20;   "repairId": "REPAIR\_ID\_1",

&#x20;   "sparePartId": "SPAREPART\_ID\_1",

&#x20;   "quantity": 1,

&#x20;   "totalPrice": 1800

&#x20; },

&#x20; {

&#x20;   "repairId": "REPAIR\_ID\_2",

&#x20;   "sparePartId": "SPAREPART\_ID\_2",

&#x20;   "quantity": 1,

&#x20;   "totalPrice": 2500

&#x20; }

]

10\. Payment Collection

\[

&#x20; {

&#x20;   "repairId": "REPAIR\_ID\_1",

&#x20;   "customerId": "CUSTOMER\_ID\_1",

&#x20;   "paymentMethod": "Cash",

&#x20;   "amount": 2500,

&#x20;   "status": "Paid"

&#x20; },

&#x20; {

&#x20;   "repairId": "REPAIR\_ID\_2",

&#x20;   "customerId": "CUSTOMER\_ID\_2",

&#x20;   "paymentMethod": "UPI",

&#x20;   "amount": 1200,

&#x20;   "status": "Pending"

&#x20; }

]

11\. Invoice Collection

\[

&#x20; {

&#x20;   "invoiceNumber": "INV001",

&#x20;   "repairId": "REPAIR\_ID\_1",

&#x20;   "customerId": "CUSTOMER\_ID\_1",

&#x20;   "totalAmount": 2500,

&#x20;   "paymentStatus": "Paid"

&#x20; },

&#x20; {

&#x20;   "invoiceNumber": "INV002",

&#x20;   "repairId": "REPAIR\_ID\_2",

&#x20;   "customerId": "CUSTOMER\_ID\_2",

&#x20;   "totalAmount": 1200,

&#x20;   "paymentStatus": "Pending"

&#x20; }

]

12\. Feedback Collection

\[

&#x20; {

&#x20;   "customerId": "CUSTOMER\_ID\_1",

&#x20;   "repairId": "REPAIR\_ID\_1",

&#x20;   "rating": 5,

&#x20;   "comment": "Excellent Service"

&#x20; },

&#x20; {

&#x20;   "customerId": "CUSTOMER\_ID\_2",

&#x20;   "repairId": "REPAIR\_ID\_2",

&#x20;   "rating": 4,

&#x20;   "comment": "Good Service"

&#x20; }

]

13\. Notification Collection

\[

&#x20; {

&#x20;   "userId": "USER\_ID\_1",

&#x20;   "title": "Repair Started",

&#x20;   "message": "Your mobile repair has started.",

&#x20;   "status": "Unread"

&#x20; },

&#x20; {

&#x20;   "userId": "USER\_ID\_2",

&#x20;   "title": "Payment Received",

&#x20;   "message": "Your payment has been received.",

&#x20;   "status": "Read"

&#x20; }

]

=======================================================================================

Role-Wise Distribution Functionality



Functionality	  	Admin	Receptionist  Technician       Customer

Dashboard		✓	✓	       ✓	        ✓

Manage Staff		✓	—	       —	        —

Manage Customers	✓	✓	       —	        —

Manage Mobiles		✓	✓	       View Assigned	Own

Create Repair		✓	✓	       —	         ✓

Assign Technician	✓	✓	       —	         —

Update Repair Status	✓	✓	       ✓	         —

Manage Services		✓	-	       —	         —

Manage Spare Parts	✓	—	       View/Request	 —

Payment Management	✓	✓	       —	        Own

Invoice Management	✓	✓	       —	        Own

Feedback	        View	—	       —	        Add

Reports	                ✓	Limited        Own Jobs 	Own History



==============================================================================================================

Mobile-Repair-ServiceDesk/

│

├── frontend/

│   │

│   ├── public/

│   │   ├── logo.png

│   │   └── favicon.ico

│   │

│   ├── src/

│   │   │

│   │   ├── assets/

│   │   │   ├── images/

│   │   │   ├── icons/

│   │   │   └── logo/

│   │   │

│   │   ├── components/

│   │   │   ├── Header.jsx

│   │   │   ├── Footer.jsx

│   │   │   ├── Sidebar.jsx

│   │   │   ├── Navbar.jsx

│   │   │   ├── Loader.jsx

│   │   │   ├── ProtectedRoute.jsx

│   │   │   ├── RoleRoute.jsx

│   │   │   ├── CommonTable.jsx

│   │   │   ├── SearchBar.jsx

│   │   │   ├── Pagination.jsx

│   │   │   ├── ConfirmDelete.jsx

│   │   │   ├── StatusBadge.jsx

│   │   │   └── FormInput.jsx

│   │   │

│   │   ├── layouts/

│   │   │   ├── AdminLayout.jsx

│   │   │   ├── ReceptionistLayout.jsx

│   │   │   ├── TechnicianLayout.jsx

│   │   │   └── CustomerLayout.jsx

│   │   │

│   │   ├── pages/

│   │   │   │

│   │   │   ├── auth/

│   │   │   │   ├── Login.jsx

│   │   │   │   ├── Register.jsx

│   │   │   │   ├── ForgotPassword.jsx

│   │   │   │   └── ResetPassword.jsx

│   │   │   │

│   │   │   ├── admin/

│   │   │   │   ├── AdminDashboard.jsx

│   │   │   │   │

│   │   │   │   ├── users/

│   │   │   │   │   ├── UserList.jsx

│   │   │   │   │   ├── AddUser.jsx

│   │   │   │   │   ├── EditUser.jsx

│   │   │   │   │   └── ViewUser.jsx

│   │   │   │   │

│   │   │   │   ├── customers/

│   │   │   │   │   ├── CustomerList.jsx

│   │   │   │   │   ├── AddCustomer.jsx

│   │   │   │   │   ├── EditCustomer.jsx

│   │   │   │   │   └── ViewCustomer.jsx

│   │   │   │   │

│   │   │   │   ├── technicians/

│   │   │   │   │   ├── TechnicianList.jsx

│   │   │   │   │   ├── AddTechnician.jsx

│   │   │   │   │   ├── EditTechnician.jsx

│   │   │   │   │   └── ViewTechnician.jsx

│   │   │   │   │

│   │   │   │   ├── receptionists/

│   │   │   │   │   ├── ReceptionistList.jsx

│   │   │   │   │   ├── AddReceptionist.jsx

│   │   │   │   │   ├── EditReceptionist.jsx

│   │   │   │   │   └── ViewReceptionist.jsx

│   │   │   │   │

│   │   │   │   ├── categories/

│   │   │   │   │   ├── CategoryList.jsx

│   │   │   │   │   ├── AddCategory.jsx

│   │   │   │   │   ├── EditCategory.jsx

│   │   │   │   │   └── ViewCategory.jsx

│   │   │   │   │

│   │   │   │   ├── services/

│   │   │   │   │   ├── ServiceList.jsx

│   │   │   │   │   ├── AddService.jsx

│   │   │   │   │   ├── EditService.jsx

│   │   │   │   │   └── ViewService.jsx

│   │   │   │   │

│   │   │   │   ├── spareparts/

│   │   │   │   │   ├── SparePartList.jsx

│   │   │   │   │   ├── AddSparePart.jsx

│   │   │   │   │   ├── EditSparePart.jsx

│   │   │   │   │   └── ViewSparePart.jsx

│   │   │   │   │

│   │   │   │   ├── repairs/

│   │   │   │   │   ├── RepairList.jsx

│   │   │   │   │   ├── ViewRepair.jsx

│   │   │   │   │   ├── AssignTechnician.jsx

│   │   │   │   │   └── UpdateRepair.jsx

│   │   │   │   │

│   │   │   │   ├── payments/

│   │   │   │   │   ├── PaymentList.jsx

│   │   │   │   │   └── ViewPayment.jsx

│   │   │   │   │

│   │   │   │   ├── invoices/

│   │   │   │   │   ├── InvoiceList.jsx

│   │   │   │   │   ├── CreateInvoice.jsx

│   │   │   │   │   └── ViewInvoice.jsx

│   │   │   │   │

│   │   │   │   ├── feedback/

│   │   │   │   │   ├── FeedbackList.jsx

│   │   │   │   │   └── ViewFeedback.jsx

│   │   │   │   │

│   │   │   ├── reports/

│   │   │   │   ├── DailyReport.jsx

│   │   │   │   ├── MonthlyReport.jsx

│   │   │   │   └── YearlyReport.jsx

│   │   │   │

│   │   │   └── profile/

│   │   │       └── AdminProfile.jsx

│   │   │

│   │   ├── receptionist/

│   │   │   ├── ReceptionistDashboard.jsx

│   │   │   ├── customers/

│   │   │   │   ├── CustomerList.jsx

│   │   │   │   ├── AddCustomer.jsx

│   │   │   │   ├── EditCustomer.jsx

│   │   │   │   └── ViewCustomer.jsx

│   │   │   │

│   │   │   ├── mobiles/

│   │   │   │   ├── MobileList.jsx

│   │   │   │   ├── AddMobile.jsx

│   │   │   │   ├── EditMobile.jsx

│   │   │   │   └── ViewMobile.jsx

│   │   │   │

│   │   │   ├── repairs/

│   │   │   │   ├── RepairList.jsx

│   │   │   │   ├── AddRepair.jsx

│   │   │   │   ├── EditRepair.jsx

│   │   │   │   ├── ViewRepair.jsx

│   │   │   │   ├── AssignTechnician.jsx

│   │   │   │   └── UpdateRepair.jsx

│   │   │   │

│   │   │   ├── payments/

│   │   │   │   ├── PaymentList.jsx

│   │   │   │   └── AddPayment.jsx

│   │   │   │

│   │   │   ├── invoices/

│   │   │   │   ├── InvoiceList.jsx

│   │   │   │   ├── CreateInvoice.jsx

│   │   │   │   └── ViewInvoice.jsx

│   │   │   │

│   │   │   └── profile/

│   │   │       └── ReceptionistProfile.jsx

│   │   │

│   │   ├── technician/

│   │   │   ├── TechnicianDashboard.jsx

│   │   │   ├── repairs/

│   │   │   │   ├── MyRepairs.jsx

│   │   │   │   ├── ViewRepair.jsx

│   │   │   │   ├── Inspection.jsx

│   │   │   │   ├── RepairNotes.jsx

│   │   │   │   ├── UpdateStatus.jsx

│   │   │   │   └── RepairHistory.jsx

│   │   │   │

│   │   │   ├── spareparts/

│   │   │   │   ├── SparePartList.jsx

│   │   │   │   └── RequestSparePart.jsx

│   │   │   │

│   │   │   └── profile/

│   │   │       └── TechnicianProfile.jsx

│   │   │

│   │   ├── customer/

│   │   │   ├── CustomerDashboard.jsx

│   │   │   ├── mobiles/

│   │   │   │   ├── MyMobiles.jsx

│   │   │   │   ├── AddMobile.jsx

│   │   │   │   └── EditMobile.jsx

│   │   │   │

│   │   │   ├── repairs/

│   │   │   │   ├── NewRepairRequest.jsx

│   │   │   │   ├── MyRepairRequests.jsx

│   │   │   │   ├── TrackRepair.jsx

│   │   │   │   └── RepairHistory.jsx

│   │   │   │

│   │   │   ├── services/

│   │   │   │   └── ServiceList.jsx

│   │   │   │

│   │   │   ├── payments/

│   │   │   │   └── MyPayments.jsx

│   │   │   │

│   │   │   ├── invoices/

│   │   │   │   └── MyInvoices.jsx

│   │   │   │

│   │   │   ├── feedback/

│   │   │   │   ├── AddFeedback.jsx

│   │   │   │   └── MyFeedback.jsx

│   │   │   │

│   │   │   └── profile/

│   │   │       └── CustomerProfile.jsx

│   │   │

│   │   ├── routes/

│   │   │   └── AppRoutes.jsx

│   │   │

│   │   ├── context/

│   │   │   └── AuthContext.jsx

│   │   │

│   │   ├── services/

│   │   │   ├── api.js

│   │   │   ├── authService.js

│   │   │   ├── userService.js

│   │   │   ├── customerService.js

│   │   │   ├── mobileService.js

│   │   │   ├── repairService.js

│   │   │   ├── technicianService.js

│   │   │   ├── serviceService.js

│   │   │   ├── sparePartService.js

│   │   │   ├── paymentService.js

│   │   │   ├── invoiceService.js

│   │   │   ├── feedbackService.js

│   │   │   └── reportService.js

│   │   │

│   │   ├── styles/

│   │   │   ├── global.css

│   │   │   ├── auth.css

│   │   │   ├── dashboard.css

│   │   │   ├── sidebar.css

│   │   │   ├── forms.css

│   │   │   └── responsive.css

│   │   │

│   │   ├── App.jsx

│   │   └── main.jsx

│   │

│   └── package.json

│

├── backend/

│   │

│   ├── config/

│   │   ├── db.js

│   │   └── cloudinary.js

│   │

│   ├── models/

│   │   ├── User.js

│   │   ├── Customer.js

│   │   ├── Technician.js

│   │   ├── Mobile.js

│   │   ├── Repair.js

│   │   ├── Category.js

│   │   ├── Service.js

│   │   ├── SparePart.js

│   │   ├── RepairPart.js

│   │   ├── Payment.js

│   │   ├── Invoice.js

│   │   ├── Feedback.js

│   │   └── Notification.js

│   │

│   ├── controllers/

│   │   ├── authController.js

│   │   ├── userController.js

│   │   ├── adminController.js

│   │   ├── receptionistController.js

│   │   ├── technicianController.js

│   │   ├── customerController.js

│   │   ├── mobileController.js

│   │   ├── repairController.js

│   │   ├── categoryController.js

│   │   ├── serviceController.js

│   │   ├── sparePartController.js

│   │   ├── repairPartController.js

│   │   ├── paymentController.js

│   │   ├── invoiceController.js

│   │   ├── feedbackController.js

│   │   ├── notificationController.js

│   │   └── reportController.js

│   │

│   ├── routes/

│   │   ├── authRoutes.js

│   │   ├── userRoutes.js

│   │   ├── adminRoutes.js

│   │   ├── receptionistRoutes.js

│   │   ├── technicianRoutes.js

│   │   ├── customerRoutes.js

│   │   ├── mobileRoutes.js

│   │   ├── repairRoutes.js

│   │   ├── categoryRoutes.js

│   │   ├── serviceRoutes.js

│   │   ├── sparePartRoutes.js

│   │   ├── repairPartRoutes.js

│   │   ├── paymentRoutes.js

│   │   ├── invoiceRoutes.js

│   │   ├── feedbackRoutes.js

│   │   ├── notificationRoutes.js

│   │   └── reportRoutes.js

│   │

│   ├── middleware/

│   │   ├── authMiddleware.js

│   │   ├── roleMiddleware.js

│   │   ├── errorMiddleware.js

│   │   └── uploadMiddleware.js

│   │

│   ├── utils/

│   │   ├── generateInvoice.js

│   │   ├── generateToken.js

│   │   └── sendNotification.js

│   │

│   ├── seeders/

│   │   ├── userSeeder.js

│   │   ├── customerSeeder.js

│   │   ├── technicianSeeder.js

│   │   ├── mobileSeeder.js

│   │   ├── repairSeeder.js

│   │   ├── categorySeeder.js

│   │   ├── serviceSeeder.js

│   │   ├── sparePartSeeder.js

│   │   ├── repairPartSeeder.js

│   │   ├── paymentSeeder.js

│   │   ├── invoiceSeeder.js

│   │   ├── feedbackSeeder.js

│   │   ├── notificationSeeder.js

│   │   └── seed.js

│   │

│   ├── uploads/

│   │   ├── mobiles/

│   │   └── profiles/

│   │

│   ├── .env

│   ├── .gitignore

│   ├── server.js

│   └── package.json

│

└── README.md



























