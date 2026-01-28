module.exports = {
  // Backend files
  'backend/**/*.{ts,js,json}': ['prettier --write'],
  'backend/**/*.ts': [
    // Check for forbidden patterns - use bash -c to properly handle shell operators
    () => 'npx tsc --noEmit --project backend',
  ],

  // Frontend files
  'frontend/**/*.{ts,tsx,js,jsx,json}': ['prettier --write'],
  'frontend/**/*.{ts,tsx}': [
    // Check for forbidden patterns - use bash -c to properly handle shell operators
    () => 'npx tsc --noEmit --project frontend',
    // Frontend tests not yet configured, will be added later
  ],

  // Common files
  '*.{md,yml,yaml}': ['prettier --write'],
};
