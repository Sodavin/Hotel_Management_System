import HomeController from './HomeController'
import HotelPageController from './HotelPageController'
import ConciergeController from './ConciergeController'
import BookingController from './BookingController'
import UserDashboardController from './UserDashboardController'
import UserBookingController from './UserBookingController'
const Hotel = {
    HomeController: Object.assign(HomeController, HomeController),
HotelPageController: Object.assign(HotelPageController, HotelPageController),
ConciergeController: Object.assign(ConciergeController, ConciergeController),
BookingController: Object.assign(BookingController, BookingController),
UserDashboardController: Object.assign(UserDashboardController, UserDashboardController),
UserBookingController: Object.assign(UserBookingController, UserBookingController),
}

export default Hotel