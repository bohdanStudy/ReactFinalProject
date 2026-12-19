const savedReducer = (state, action) => {
  switch (action.type) {
    case 'post_saved':
      return state.some((post) => post.id === action.data.id)
        ? state
        : [...state, action.data]
    case 'post_unsaved':
      return state.filter((post) => post.id !== action.data)
    default:
      throw new Error('Unknown action: ' + action.type)
  }
}

export default savedReducer
