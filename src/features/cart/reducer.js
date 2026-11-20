export function cartReducer(state, action) {
  switch (action.type) {
    case 'add':
      return { ...state, items: [...state.items, action.item] };
    case 'remove': {
      const i = state.items.findIndex((x) => x.id === action.id);
      state.items.splice(i, 1);
      return state;
    }
    default:
      return state;
  }
}
