const savedReducer = (state = [], action) => {
  switch (action.type) {
    case 'post_saved':
      return state.some((post) => post.id === action.data.id)
        ? state
        : [...state, action.data]
    case 'post_unsaved':
      return state.filter((post) => post.id !== action.data)
    default:
      return state
  }
};

export default savedReducer;
