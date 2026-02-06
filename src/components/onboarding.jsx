import { useEffect, useState } from 'react'
import FoodList from './foodlist';

function OnBoarding({ formData, setFormData, setUserData, showPref, setShowPref}){

  useEffect(() => {
    const checkData = sessionStorage.getItem("user_data");
    if(checkData === null){
      setShowPref(true);
    }
    
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    sessionStorage.setItem("user_data", JSON.stringify(formData));
    setUserData(formData);
    handleClose();
  };

function handleClose(){
    const userForm = document.querySelector(".user-form");

    if(userForm.classList.contains("hidden")){
        userForm.classList.remove("hidden");
        setShowPref(true);
    }else{
        userForm.classList.add("hidden");
        setShowPref(false);
    }
}

  return (
    <div className={`user-form w-full bg-[#e6e6e6] text-[1.2rem] lg:text-[1.4rem] border border-[#f4f4f4] rounded-2xl shadow-xl/30 p-5 lg:p-10 mb-10 z-100 ${!showPref ? "hidden" : ""}`}>
      <h2 className="mb-4 relative text-[#0E6642]">PERSONAL DETAILS<span className={`close-icon absolute top-0 right-0 ${formData.length == undefined ? "opacity-0" : ""}`} onClick={() => handleClose}></span></h2>
      <p className='mb-10'>Enter your details to get your daily calories.</p>
      <form onSubmit={handleSubmit} className={`w-full min-w-[200px] relative flex flex-row flex-wrap gap-5`}>
        <label className="flex flex-col gap-2 w-full">
          <span className='font-bold text-[1.2rem]'>AGE:</span>
          <input
            type="number"
            name="age"
            value={formData.age || ""}
            onChange={handleChange}
            className="border p-2 w-full"
            required
          />
        </label>

        <label className="flex flex-col gap-2 w-full">
          <span className='font-bold text-[1.2rem]'>GENDER:</span>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="border p-1 w-full"
            required
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </label>

        <label className="flex flex-col gap-2 w-full">
          <span className='font-bold text-[1.2rem]'>WEIGHT (kg):</span>
          <input
            type="number"
            name="weight"
            value={formData.weight || ""}
            onChange={handleChange}
            className="border p-1 w-full"
            required
          />
        </label>

        <label className="flex flex-col gap-2 w-full">
          <span className='font-bold text-[1.2rem]'>HEIGHT (cm):</span>
          <input
            type="number"
            name="height"
            value={formData.height || ""}
            onChange={handleChange}
            className="border p-1 w-full"
            required
          />
        </label>

        <label className="flex flex-col gap-2 w-full">
          <span className='font-bold text-[1.2rem]'>ACTIVITY LEVEL:</span>
          <select
            name="activity"
            value={formData.activity}
            onChange={handleChange}
            className="border p-1 w-full"
            required
          >
            <option value="1.2">Sedentary (little or no exercise)</option>
            <option value="1.375">Lightly active (1-3 days/week)</option>
            <option value="1.55">Moderately active (3-5 days/week)</option>
            <option value="1.725">Very active (6-7 days/week)</option>
            <option value="1.9">Extra active (intense daily exercise)</option>
          </select>
        </label>

        <button
          type="submit"
          className="rounded w-full text-[1em] mt-15"
        >
          SAVE
        </button>
      </form>
    </div>
    
  );
}

export default OnBoarding;