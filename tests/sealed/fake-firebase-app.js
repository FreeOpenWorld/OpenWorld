/* Stand-in for Firebase's app module, served only inside the sealed test world. */
export const initializeApp = cfg => ({ cfg });
