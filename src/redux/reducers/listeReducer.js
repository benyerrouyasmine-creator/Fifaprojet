// Fabrique un reducer CRUD (ajout / modification / suppression) pour une entité.
const prochainId = liste => liste.reduce((max, x) => Math.max(max, x.id), 0) + 1;

export const creerListeReducer = (cle, etatInitial, extra = {}) => (state = etatInitial, action) => {
  if (extra[action.type]) return extra[action.type](state, action);
  switch (action.type) {
    case `ADD_${cle}`:
      return [...state, { ...action.payload, id: prochainId(state) }];
    case `UPDATE_${cle}`:
      return state.map(item => (item.id === Number(action.payload.id) ? { ...item, ...action.payload } : item));
    case `DELETE_${cle}`:
      return state.filter(item => item.id !== Number(action.payload));
    default:
      return state;
  }
};
