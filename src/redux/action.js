


export const getMatches = () => async (dispatch) => {
  dispatch({ type: "FETCH_REQ" });

  try {
    const res = await fetch(
      "https://jsonmock.hackerrank.com/api/football_matches?page=2"
    );
    const data = await res.json();

    dispatch({ type: "FETCH_SUCCESS", payload: data.data });
  } catch (error) {
    dispatch({ type: "FETCH_FAIL" });
  }
};

export let  loginUser = () => ({ type: "LOGIN_SUCCESS" });

export let  addFavorite = (match) => ({ type: "ADD_FAV", payload: match });

export let  removeFavorite = (id) => ({ type: "REMOVE_FAV", payload: id });
