const etatInitial = {
  isAuthenticated: false,
  user: null,
  users: [{ nom: "Admin", prenom: "Arena", username: "admin", email: "admin@fifaarena.com", password: "admin123" }]
};

export function authReducer(state = etatInitial, action) {
  switch (action.type) {
    case "REGISTER":
      return { ...state, users: [...state.users, action.payload] };
    case "LOGIN": {
      const trouve = state.users.find(u => u.username === action.payload.username && u.password === action.payload.password);
      return trouve ? { ...state, isAuthenticated: true, user: trouve } : state;
    }
    case "LOGOUT":
      return { ...state, isAuthenticated: false, user: null };
    default:
      return state;
  }
}
