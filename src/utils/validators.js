export function validateLogin({ email, password }) {
  const errors = {};
  if (!email) errors.email = "Email is required.";
  if (!password) errors.password = "Password is required.";
  if (password && password.length < 6) errors.password = "Password must be at least 6 characters.";
  return errors;
}

export function validateItem(values) {
  const errors = {};

  if (!values.category) errors.category = "Category is required.";
  if (!values.goldPurity) errors.goldPurity = "Gold purity is required.";
  if (!values.goldWeight) errors.goldWeight = "Gold weight is required.";

  const goldWeight = Number(values.goldWeight);
  if (Number.isNaN(goldWeight) || goldWeight <= 0) {
    errors.goldWeight = "Gold weight must be greater than 0.";
  }

  if (values.hasDiamond) {
    if (!values.diamonds.length) {
      errors.diamonds = "Add at least one diamond.";
    }

    values.diamonds.forEach((diamond, index) => {
      if (!diamond.type) errors[`diamondType-${index}`] = "Diamond type is required.";
      if (!diamond.source) errors[`diamondSource-${index}`] = "Classification is required.";
      const carat = Number(diamond.caratWeight);
      if (!diamond.caratWeight) errors[`diamondCarat-${index}`] = "Carat weight is required.";
      else if (Number.isNaN(carat) || carat <= 0 || carat > 50) {
        errors[`diamondCarat-${index}`] = "Carat weight must be between 0 and 50.";
      }
    });
  }

  return errors;
}

export function validateRates(values, item = null) {
  const errors = {};
  if (!values.goldRate || Number(values.goldRate) <= 0) {
    errors.goldRate = "Gold rate must be a positive number.";
  }

  const hasRealDiamond = item?.diamonds?.some((diamond) => diamond.source === "Real");
  const hasCvdDiamond = item?.diamonds?.some((diamond) => diamond.source === "CVD");

  if (hasRealDiamond && (!values.realDiamondRate || Number(values.realDiamondRate) <= 0)) {
    errors.realDiamondRate = "Real diamond rate must be positive.";
  }

  if (hasCvdDiamond && (!values.cvdDiamondRate || Number(values.cvdDiamondRate) <= 0)) {
    errors.cvdDiamondRate = "CVD diamond rate must be positive.";
  }

  return errors;
}
