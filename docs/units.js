// Keep the forecast and its aggregation in metric units. Only round for display.
export function unitSystem(imperial=false){
  const convert=fn=>value=>Number.isFinite(value)?(imperial?fn(value):value):null;
  return {
    snow:convert(cm=>cm/2.54),
    wind:convert(kmh=>kmh/1.609344),
    temp:convert(celsius=>celsius*9/5+32),
    height:convert(m=>m/0.3048),
    snowUnit:imperial?'in':'cm',
    windUnit:imperial?'mph':'km/h',
    tempUnit:imperial?'°F':'°C',
    heightUnit:imperial?'ft':'m'
  };
}
