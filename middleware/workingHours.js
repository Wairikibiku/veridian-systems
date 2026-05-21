module.exports = function (req, res, next) {
  const date = new Date();
  const day = date.getDay(); // 0 = Sunday, 6 = Saturday
  const hour = date.getHours();

  const isWorkingDay = day >= 1 && day <= 5;
  const isWorkingHour = hour >= 9 && hour <= 17;

  if (isWorkingDay && isWorkingHour) {
    next();
  } else {
    res.send("Website is only available during working hours (Mon-Fri, 9-17).");
  }
};