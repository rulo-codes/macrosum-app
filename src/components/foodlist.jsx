import { useState, useEffect } from "react";
import { callApi } from "../hooks/callApi"
import { parseData } from "../hooks/parseData"
import { formatDataToString } from "../hooks/formatDataToString"
import { handlePageNumber } from "../hooks/handlePageNumber"
import testapi from '../assets/test.json'
import testapirecipe from '../assets/test_2.json'

const styleModeBtn = 'h-10 w-fit py-[10px] px-[8px] text-[1rem] bg-[#f4f4f4] hover:outline hover:outline-[#1e1e1e] rounded-md select-none';

function FoodList({foodList, setFoodList, setError}){

  const [query, setQuery] = useState("");
  const [pageNum, setPageNum] = useState(0);
  const [searchMode, setSearchMode] = useState("foods");
  const [searchResult, setSearchResult] = useState([]);
  const [searchData, setSearchData] = useState([]);

  const searchFood = async (search_query, search_pagenum) => {
    try {
      if(!query) return setError({type: "failure", message: "Search need input"});
      const result = await callApi(`${searchMode}/search?query=${search_query}&page_number=${search_pagenum || 0}`);

      const data = await result.json();
      const searchResult = data.foods?.food ?? data.recipes?.recipe ?? [];
      const searchData = data.foods ?? data.recipes ?? [];
      
      setSearchResult(searchResult);
      setSearchData(searchData);
    } catch (error) {
      console.error("Error:", error.message);
      setError({type: "failure", message: "Server not responding"})
    }
  };

  const handleSearchMode = (e) => {

    const mode = e.currentTarget.dataset.mode;
    const selectedSearchMode = document.querySelector(`.search-${mode}`);
    const modeBtns = document.querySelectorAll('.mode-btn');
    const styleBtnSelected = ['text-[var(--accent)]', 'outline', 'outline-[var(--accent)]'];

    modeBtns.forEach(btn => {btn.classList.remove(...styleBtnSelected)});
    setSearchMode(e.currentTarget.dataset.mode);

    selectedSearchMode.classList.add(...styleBtnSelected);
  };

  function handleAddToList(food_id, food_name, food_details){
    const parsed_food_details = parseData(food_details);
    setError({type: "success", message: `${food_name} has been added.`})

    setFoodList(prev => [...prev, {food_id, food_name, parsed_food_details}]);
  }


  return (
        <div className="w-full max-w-[1000px] flex flex-col items-center justify-center mb-10">
            <div className="search flex flex-col w-full h-fit md:flex-row justify-start items-start gap-5 mb-10">
              <div className="search-mode h-full flex items-center gap-2">
                <div className={`${styleModeBtn} mode-btn search-foods text-[var(--accent)] outline outline-[var(--accent)]`} data-mode="foods" onClick={handleSearchMode}>BY ITEM</div>
                <div className={`${styleModeBtn} mode-btn search-recipes`} data-mode="recipes" onClick={handleSearchMode}>BY RECIPE</div>
              </div>
              <div className="search-input w-full md:w-fit grow flex gap-5 bg-red">
                <input type="text" className="grow p-2 bg-[#f4f4f4] rounded-lg" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search"></input>
                <button onClick={() => searchFood(query, 0)}>SEARCH</button>
              </div>
            </div>
            <div className="search-result mb-5 min-w-[60%] lg:min-w-[90%]">
              {searchResult.length == 0 ? <p className="w-full text-[1.8rem] font-bold text-center mb-10">What did you have today?</p> : ""}
              {
                searchResult.map((item, index) => {
                  const item_name = item.food_name || item.recipe_name;
                  const item_id = item.food_id || item.recipe_id;
                  const item_desc = item.food_description || formatDataToString(item.recipe_nutrition);

                  return(
                  <div key={index} className="search-item w-full max-w-[1000px] h-fit relative flex gap-2 bg-[#f4f4f4] text-[1.2rem] text-wrap rounded-lg hover:outline hover:outline-[var(--accent)] p-[20px] mb-5" onClick={() => handleAddToList(item_id, item_name, item_desc)}>
                      <div className="grow">
                        <h3>{item_name}</h3>
                        <p>{item_desc}</p>
                      </div>
                      <div className="flex justify-center items-center">
                        <i className="add-item-icon select-none"></i>
                      </div>
                  </div>
                  );
                })}


              <div className={`text-[1.2rem] mb-5 ${searchResult.length == 0 ? "hidden" : ""}`}>Total results: {searchData.total_results}</div>



              {
                <div className={`search-result-control relative flex items-center gap-2 mb-10 ${searchResult.length == 0 ? "hidden" : ""}`} >
                  <div className={`prev-skip-icon page-control-btn ${searchData.page_number > 0 ? "block" : "hidden"}`} data-value="prev-start" onClick={() => searchFood(query, handlePageNumber("prev-start", searchData.page_number, searchData.max_results, searchData.total_results))}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      width="30"
                      height="30"
                      className="icon"
                    >
                      <path
                        d="M17 4.252c0-1-1.116-1.595-1.947-1.038L6.554 8.921a1.25 1.25 0 0 0-.007 2.071l8.5 5.793A1.25 1.25 0 0 0 17 15.752zM3 3.5a.5.5 0 0 1 1 0v13a.5.5 0 0 1-1 0z"
                        fill="currentColor"
                      />
                    </svg>
                  </div>
                  <div className={`prev-icon page-control-btn ${searchData.page_number > 0 ? "block" : "hidden"}`} data-value="prev" onClick={() => searchFood(query, handlePageNumber("prev", searchData.page_number, searchData.max_results, searchData.total_results))}>
                    <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    width="30"
                    height="30"
                    className="icon"
                    >
                      <path
                        d="M15.5 3a.5.5 0 0 0-.5.5v13a.5.5 0 0 0 1 0v-13a.5.5 0 0 0-.5-.5m-5.447.214A1.25 1.25 0 0 1 12 4.252v11.5a1.25 1.25 0 0 1-1.954 1.033l-8.499-5.793a1.25 1.25 0 0 1 .007-2.07z"
                        fill="currentColor"
                      />
                    </svg>


                  </div>
                  <div className="page-number">
                    <h3>Page #:{Number(searchData.page_number) + 1}</h3>
                  </div>
                  <div className={`next-icon page-control-btn ${searchData.total_results < 20 ? "hidden" : "block"}`} data-value="next" onClick={() => searchFood(query, handlePageNumber("next", searchData.page_number, searchData.max_results, searchData.total_results))}>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        width="30"
                        height="30"
                        className="icon"
                      >
                        <path
                          d="M4.5 3a.5.5 0 0 1 .5.5v13a.5.5 0 0 1-1 0v-13a.5.5 0 0 1 .5-.5m5.447.214A1.25 1.25 0 0 0 8 4.252v11.5a1.25 1.25 0 0 0 1.954 1.033l8.5-5.793a1.25 1.25 0 0 0-.008-2.07z"
                          fill="currentColor"
                        />
                      </svg>
                  </div>
                  <div className={`next-skip-icon page-control-btn ${searchData.total_results < 20 ? "hidden" : "block"}`} data-value="next-last" onClick={() => searchFood(query, handlePageNumber("next-last", searchData.page_number, searchData.max_results, searchData.total_results))}>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        width="30"
                        height="30"
                        className="icon"
                      >
                        <path
                          d="M3 4.252c0-1 1.116-1.595 1.947-1.038l8.499 5.707a1.25 1.25 0 0 1 .007 2.071l-8.5 5.793A1.25 1.25 0 0 1 3 15.752zM17 3.5a.5.5 0 0 0-1 0v13a.5.5 0 1 0 1 0z"
                          fill="currentColor"
                        />
                      </svg>
                  </div>
                </div>
               }

            </div>
        </div>
  )
}

export default FoodList;