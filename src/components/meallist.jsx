import { useEffect } from "react";

function MealList({ foodList, setFoodList, setShowSearchList, setError }){

    function handleDeleteItem(id, food_name){
        setFoodList(prev =>
            prev.filter(item => item.food_id !== id)
        );

        setError({type: "success_delete", message: `${food_name} has been removed.`})
    }

    function clearList(){
        setFoodList([]);
        sessionStorage.removeItem("nutritions");

        setError({type: "success_delete", message: `All items have been removed.`})
    }

    return (
        <div className="meal-list w-[95%] max-w-[1000px] mb-10">
            <h2 className="mb-5">WHAT I HAD TODAY...</h2>
            <button className={`w-full mb-10 ${foodList.length !== 0 ? "" : "hidden"}`} onClick={clearList}>CLEAR LIST</button>
            {
                foodList.length != 0 ? (
                    foodList.map((item, index) => (
                    <div key={index} id={`food-item-${item.food_id}`} className="meal-item w-full max-w-[1000px] h-fit relative flex gap-2 bg-[#f4f4f4] text-[1.2rem] text-wrap rounded-lg hover:outline hover:outline-[var(--accent)] p-[20px] mb-5" onClick={() => handleDeleteItem(item.food_id, item.food_name)}>
                        <div className="grow">
                            <h3>{item.food_name}</h3>
                            <p><span>Calories: {item.parsed_food_details.calories}</span> | Fat: {item.parsed_food_details.fat} | Carbs: {item.parsed_food_details.carbs} | Protein: {item.parsed_food_details.protein}</p>
                        </div>
                        <div className="flex justify-center items-center">
                            <i className="trash-item-icon select-none"></i>
                        </div>
                    </div>
                ))

                ) : (
                
                <div className="text-[1.4rem] flex flex-col gap-5 select-none">
                    <h2>NOTHING... (,,•᷄‎ࡇ•᷅ ,,)?</h2>
                    <p><span className="link underline cursor-pointer" onClick={() => setShowSearchList(true)}>Search</span> for an item to be added to the list.</p>
                </div>
                )

            }
        </div>
    )
}

export default MealList;