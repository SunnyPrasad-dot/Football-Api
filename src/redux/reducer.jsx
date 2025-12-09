const initialState = {
  isLoading: false,
  isError: false,
  footballMatches: [],
  favorites: [],
  isAuth: false,
  user: null,
};

export const reducer = (state = initialState, action) => {
  switch (action.type) {
    case "FETCH_REQ":
      return { ...state, isLoading: true };

    case "FETCH_SUCCESS":
      return { ...state, isLoading: false, footballMatches: action.payload };

    case "FETCH_FAIL":
      return { ...state, isError: true, isLoading: false };

    case "LOGIN_SUCCESS":
      return { ...state, isAuth: true, user: action.payload };

    case "LOAD_FAV":
      return { ...state, favorites: action.payload };

    case "ADD_FAV":
      const exists = state.favorites.some(
        (m) => m.match_id === action.payload.match_id
      );
      if (exists) return state;
      return { ...state, favorites: [...state.favorites, action.payload] };

    case "REMOVE_FAV":
      return {
        ...state,
        favorites: state.favorites.filter((m) => m.match_id !== action.payload),
      };

    default:
      return state;
  }
};
