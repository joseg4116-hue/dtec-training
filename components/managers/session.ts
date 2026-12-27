/** Kept in memory only, so the results open with the manager sign-in on test links too, where the live app
    doesn't accept the sign-in cookie for results yet. The live app itself goes by the cookie. */
let typed = "";
export const rememberSignIn = (password: string) => { typed = password; };
export const resultsKey = () => typed || "signed-in";
