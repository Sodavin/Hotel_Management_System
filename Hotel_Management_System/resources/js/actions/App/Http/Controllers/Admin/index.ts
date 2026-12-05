import AdminDashboardController from './AdminDashboardController'
import AdminBranchController from './AdminBranchController'
import AdminCalendarController from './AdminCalendarController'
import AdminRoomController from './AdminRoomController'
import AdminBookingController from './AdminBookingController'
import AdminPaymentController from './AdminPaymentController'
import AdminReviewController from './AdminReviewController'
import AdminUserController from './AdminUserController'
const Admin = {
    AdminDashboardController: Object.assign(AdminDashboardController, AdminDashboardController),
AdminBranchController: Object.assign(AdminBranchController, AdminBranchController),
AdminCalendarController: Object.assign(AdminCalendarController, AdminCalendarController),
AdminRoomController: Object.assign(AdminRoomController, AdminRoomController),
AdminBookingController: Object.assign(AdminBookingController, AdminBookingController),
AdminPaymentController: Object.assign(AdminPaymentController, AdminPaymentController),
AdminReviewController: Object.assign(AdminReviewController, AdminReviewController),
AdminUserController: Object.assign(AdminUserController, AdminUserController),
}

export default Admin