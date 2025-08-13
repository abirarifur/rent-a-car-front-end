import { configureStore } from "@reduxjs/toolkit";
import { dailyPriceApi } from "./service/dailyService";
import rootReducer from "./rootReducer";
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

export const makeStore = () => {
  return configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware()
        .concat(dailyPriceApi.middleware)
        .concat(monthlyPriceApi.middleware)
        .concat(divisionPriceApi.middleware)
        .concat(dashboardApi.middleware)
        .concat(contactUsApi.middleware)
        .concat(bookingApi.middleware)
        .concat(packageApi.middleware)
        .concat(carApi.middleware)
        .concat(dailyBookingApi.middleware)
        .concat(monthlyBookingApi.middleware)
        .concat(divisionBookingApi.middleware)
        .concat(packageBookingApi.middleware)
        .concat(userApi.middleware)
        .concat(authApi.middleware)
        .concat(airportApi.middleware)
        .concat(airportBookingApi.middleware)
        .concat(carTypeApi.middleware)
        .concat(ourClientsApi.middleware)
        .concat(heroSliderApi.middleware),
  });
};
