export const initialState = [];

export const favoriteReducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      if (state.find((item) => item.url === action.payload.url)) {
        return state;
      }
      return [...state, action.payload];

    case "REMOVE":
      return state.filter((item) => item.url !== action.payload);

    case "CLEAR":
      return [];

    default:
      return state;
  }
};
