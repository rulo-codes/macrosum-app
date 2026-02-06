import { useState, useEffect } from 'react';
import { getTDEE } from '../hooks/getTDEE';


function Dashboard({ foodList, showSearchList, setShowSearchList, setShowPref, userData, formData}) {
  const [calNeed, setCalNeed] = useState(0);

  useEffect(() => {
    setCalNeed(getTDEE);
  }, [userData])

  function handleSettings(){
    const userForm = document.querySelector(".user-form");
    sessionStorage.setItem("nutritions", JSON.stringify([]));

    if(userForm.classList.contains("hidden")){
        userForm.classList.remove("hidden");
        setShowPref(true);
    }else{
        userForm.classList.add("hidden");
        setShowPref(false);
    }
  }

  function handleSearchList(){
    if(showSearchList){
      setShowSearchList(false);
    }else{
      setShowSearchList(true);
    }
  }

  const totalCalories = foodList.reduce(
    (sum, item) => sum + Number(item.parsed_food_details.calories || 0),
    0
  );

  const totalProteins = foodList.reduce(
    (sum, item) => sum + Number(item.parsed_food_details.protein || 0),
    0
  ).toFixed(2);

  const totalCarbs = foodList.reduce(
    (sum, item) => sum + Number(item.parsed_food_details.carbs || 0),
    0
  ).toFixed(2);

  const totalFat = foodList.reduce(
    (sum, item) => sum + Number(item.parsed_food_details.fat || 0),
    0
  ).toFixed(2);

  return (
    <div className="dashboard w-full h-fit text-[1.5rem] grid grid-cols-0 grid-rows-7 lg:grid-cols-3 lg:grid-rows-4 gap-3 mb-10 z-1">
      <div className="totalCalories lg:col-span-2 row-span-3 flex flex-col justify-center gap-5 p-10 rounded-3xl border border-[#fcfcfc] text-[2rem] text-[#0E6642] shadow-[0px_0px_5px_#04040444] ">
        <div className='flex flex-col lg:flex-row lg:items-end md:w-fit text-[#fcfcfc]'><span className='font-[Fugaz_One] text-[5rem] text-shadow-[8px_8px_0px_#0E6642] lg:mr-4'>{calNeed ? calNeed : "0"}</span><span className='lg:mb-5'>DAILY CALORIES</span></div>
        <div className={`w-full text-left lg:text-end ${Math.round(totalCalories) > calNeed ? "text-[#EB3434]" : ""}`}>{Math.round(totalCalories)} Total Intake</div>
      </div>
      <div className='nutritions flex flex-col row-span-2 p-8 rounded-2xl border border-[#fcfcfc] shadow-[0px_0px_5px_#04040444]'>
        <div className='flex gap-2 mb-2'><span className='font-bold'>{totalProteins}</span><span>PROTEINS</span></div>
        <div className='flex gap-2 mb-2'><span className='font-bold'>{totalCarbs}</span><span>CARBS</span></div>
        <div className='flex gap-2 mb-2'><span className='font-bold'>{totalFat}</span><span>FATS</span></div>
      </div>

      <div className='control flex justify-center items-center gap-2'>
          <div className='control-btn shadow-[0px_0px_5px_#04040444]' onClick={handleSearchList}><a className={`control-icon ${showSearchList ? "list-icon" : "search-icon"}`} title={showSearchList ? "FOOD ENTRY LIST" : "SEARCH FOR FOOD ITEM"}></a></div>
          <div className='control-btn shadow-[0px_0px_5px_#04040444]' onClick={handleSettings}><a className='control-icon settings-icon relative' title="EDIT YOUR DETAILS"></a></div>
      </div>

      <div className='other-details flex gap-5 row-start-7 lg:row-start-4 col-span-full flex justify-around items-center rounded-2xl text-[#264F45] border border-[#fcfcfc] shadow-[0px_0px_5px_#04040444] bg-[#4fac8d]'>
          <span>Height: {formData.height || "---"} cm</span>
          <span>Weight: {formData.weight || "---"} kg</span>
      </div>
    </div>
  );
}

export default Dashboard;
