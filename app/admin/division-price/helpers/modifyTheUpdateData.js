import dayjs from "dayjs";

export function formatCarModelsToDate(data) {
  return data.map((car) => {
    const formattedModels = car.model.map((year) => dayjs(`${year}`));

    return {
      ...car,
      model: formattedModels, // Convert the model array of years into Date objects
    };
  });
}
