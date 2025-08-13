import { combineReducers } from "@reduxjs/toolkit";
import dailyPriceReducer from "./features/priceAdd/dailyPriceSlice";
import monthlyPriceReducer from "./features/priceAdd/monthlyPriceSlice";
import divisionPriceReducer from "./features/priceAdd/divisionPriceSlice";
import bookingReducer from "./features/bookingSlice";
import carReducer from "./features/carSlice";
import carTypeReducer from "./features/carTypeSlice";
import { dailyPriceApi } from "./service/dailyService";
import { monthlyPriceApi } from "./service/monthlyService";
import { divisionPriceApi } from "./service/divisionService";
import { dashboardApi } from "./service/dashboardService";
import { contactUsApi } from "./service/contactUsService";
import { bookingApi } from "./service/bookingService";
import { packageApi } from "./service/packageService";
import { carApi } from "./service/carService";
import { dailyBookingApi } from "./service/dailyBookingService";
import { monthlyBookingApi } from "./service/monthlyBookingService";
import { divisionBookingApi } from "./service/divisionBookingService";
import { packageBookingApi } from "./service/packageBookingService";
import { userApi } from "./service/userService";
import { authApi } from "./service/authService";
import { airportApi } from "./service/airportService";
import { airportBookingApi } from "./service/airportBookingService";
import { carTypeApi } from "./service/carTypeService";
import { ourClientsApi } from "./service/ourClientService";
import { heroSliderApi } from "./service/heroSliderService";

const rootReducer = combineReducers({
  dailyPrice: dailyPriceReducer,
  monthlyPrice: monthlyPriceReducer,
  divisionPrice: divisionPriceReducer,
  booking: bookingReducer,
  cars: carReducer,
  carType: carTypeReducer,
  [dailyPriceApi.reducerPath]: dailyPriceApi.reducer,
  [monthlyPriceApi.reducerPath]: monthlyPriceApi.reducer,
  [divisionPriceApi.reducerPath]: divisionPriceApi.reducer,
  [dashboardApi.reducerPath]: dashboardApi.reducer,
  [contactUsApi.reducerPath]: contactUsApi.reducer,
  [bookingApi.reducerPath]: bookingApi.reducer,
  [packageApi.reducerPath]: packageApi.reducer,
  [carApi.reducerPath]: carApi.reducer,
  [dailyBookingApi.reducerPath]: dailyBookingApi.reducer,
  [monthlyBookingApi.reducerPath]: monthlyBookingApi.reducer,
  [divisionBookingApi.reducerPath]: divisionBookingApi.reducer,
  [packageBookingApi.reducerPath]: packageBookingApi.reducer,
  [userApi.reducerPath]: userApi.reducer,
  [authApi.reducerPath]: authApi.reducer,
  [airportApi.reducerPath]: airportApi.reducer,
  [airportBookingApi.reducerPath]: airportBookingApi.reducer,
  [carTypeApi.reducerPath]: carTypeApi.reducer,
  [ourClientsApi.reducerPath]: ourClientsApi.reducer,
  [heroSliderApi.reducerPath]: heroSliderApi.reducer,
});

export default rootReducer;
